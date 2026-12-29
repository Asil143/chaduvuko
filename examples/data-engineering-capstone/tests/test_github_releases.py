from __future__ import annotations

import json
import unittest
from email.message import Message
from urllib.error import HTTPError
from unittest.mock import patch

from github_releases import (
    API_URL,
    GitHubAPIError,
    ReleaseMetadata,
    fetch_public_releases,
    parse_releases,
    store_release_metadata,
)
from pipeline import connect


def release_payload(
    *,
    release_id: int = 101,
    tag_name: str = "v1.0.0",
    published_at: str = "2026-01-02T03:04:05Z",
    updated_at: str = "2026-01-03T03:04:05Z",
    prerelease: bool = False,
) -> bytes:
    return json.dumps(
        [
            {
                "id": release_id,
                "tag_name": tag_name,
                "published_at": published_at,
                "updated_at": updated_at,
                "prerelease": prerelease,
                "body": "Release notes are intentionally ignored.",
                "author": {"id": 9001, "login": "public-user"},
            }
        ]
    ).encode("utf-8")


class FakeResponse:
    status = 200
    headers = {"Content-Type": "application/json; charset=utf-8"}

    def __init__(self, payload: bytes) -> None:
        self.payload = payload

    def __enter__(self) -> FakeResponse:
        return self

    def __exit__(self, *_: object) -> None:
        return None

    def read(self, size: int = -1) -> bytes:
        return self.payload[:size]


class GitHubReleaseTests(unittest.TestCase):
    def test_parser_keeps_only_release_metadata_and_normalizes_timestamps(self) -> None:
        release = parse_releases(release_payload())[0]

        self.assertEqual(release.release_id, 101)
        self.assertEqual(release.tag_name, "v1.0.0")
        self.assertEqual(release.published_at, "2026-01-02T03:04:05.000Z")
        self.assertEqual(release.updated_at, "2026-01-03T03:04:05.000Z")
        self.assertFalse(release.prerelease)
        self.assertFalse(hasattr(release, "body"))
        self.assertFalse(hasattr(release, "author"))

    def test_single_request_has_no_token_and_uses_documented_headers(self) -> None:
        with patch(
            "github_releases.urlopen",
            return_value=FakeResponse(release_payload()),
        ) as open_url:
            releases = fetch_public_releases()

        self.assertEqual(len(releases), 1)
        open_url.assert_called_once()
        request = open_url.call_args.args[0]
        timeout = open_url.call_args.kwargs["timeout"]
        self.assertEqual(request.full_url, API_URL)
        self.assertEqual(timeout, 10)
        headers = {key.lower(): value for key, value in request.header_items()}
        self.assertEqual(headers["accept"], "application/vnd.github+json")
        self.assertEqual(headers["x-github-api-version"], "2026-03-10")
        self.assertEqual(headers["user-agent"], "Chaduvuko-Data-Engineering-Capstone")
        self.assertNotIn("authorization", headers)

    def test_rate_limit_error_is_explicit_and_not_retried(self) -> None:
        headers = Message()
        headers["Retry-After"] = "30"
        headers["X-RateLimit-Remaining"] = "0"
        headers["X-RateLimit-Reset"] = "1790000000"
        error = HTTPError(API_URL, 429, "Too Many Requests", headers, None)

        with patch("github_releases.urlopen", side_effect=error) as open_url:
            with self.assertRaisesRegex(GitHubAPIError, "retry-after=30s"):
                fetch_public_releases()

        open_url.assert_called_once()

    def test_upsert_is_idempotent_and_rejects_stale_metadata(self) -> None:
        connection = connect()
        initial = ReleaseMetadata(
            release_id=101,
            tag_name="v1.0.0",
            published_at="2026-01-02T03:04:05.000Z",
            updated_at="2026-01-03T03:04:05.000Z",
            prerelease=False,
        )
        self.assertEqual(store_release_metadata(connection, [initial]), (1, 0))
        self.assertEqual(store_release_metadata(connection, [initial]), (0, 0))

        revised = ReleaseMetadata(
            release_id=101,
            tag_name="v1.0.1",
            published_at=initial.published_at,
            updated_at="2026-01-04T03:04:05.000Z",
            prerelease=True,
        )
        self.assertEqual(store_release_metadata(connection, [revised]), (0, 1))

        stale = ReleaseMetadata(
            release_id=101,
            tag_name="stale-tag",
            published_at=initial.published_at,
            updated_at=initial.updated_at,
            prerelease=False,
        )
        self.assertEqual(store_release_metadata(connection, [stale]), (0, 0))

        row = connection.execute(
            "SELECT tag_name, updated_at, prerelease FROM github_releases "
            "WHERE repository = 'microsoft/vscode' AND release_id = 101"
        ).fetchone()
        self.assertEqual(
            (row["tag_name"], row["updated_at"], row["prerelease"]),
            ("v1.0.1", "2026-01-04T03:04:05.000Z", 1),
        )
        columns = {
            row["name"]
            for row in connection.execute("PRAGMA table_info(github_releases)")
        }
        self.assertEqual(
            columns,
            {"repository", "release_id", "tag_name", "published_at", "updated_at", "prerelease"},
        )
        connection.close()

    def test_invalid_payload_fails_without_writing(self) -> None:
        connection = connect()
        with self.assertRaisesRegex(GitHubAPIError, "JSON array"):
            parse_releases(b'{"not": "an array"}')

        self.assertEqual(
            connection.execute("SELECT COUNT(*) FROM github_releases").fetchone()[0],
            0,
        )
        connection.close()


if __name__ == "__main__":
    unittest.main()
