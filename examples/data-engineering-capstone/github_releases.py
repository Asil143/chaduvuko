from __future__ import annotations

import json
import sqlite3
from dataclasses import dataclass
from datetime import datetime, timezone
from urllib.error import HTTPError, URLError
from urllib.parse import urlencode
from urllib.request import Request, urlopen

REPOSITORY = "microsoft/vscode"
API_VERSION = "2026-03-10"
API_URL = f"https://api.github.com/repos/{REPOSITORY}/releases?{urlencode({'per_page': 10})}"
REQUEST_TIMEOUT_SECONDS = 10
MAX_RESPONSE_BYTES = 5_000_000


class GitHubAPIError(RuntimeError):
    """Raised when the optional public release request cannot be used safely."""


@dataclass(frozen=True)
class ReleaseMetadata:
    release_id: int
    tag_name: str
    published_at: str | None
    updated_at: str | None
    prerelease: bool


def _normalize_timestamp(value: object, field: str) -> str | None:
    if value is None:
        return None
    if not isinstance(value, str):
        raise GitHubAPIError(f"GitHub response field {field} must be a timestamp or null")

    try:
        parsed = datetime.fromisoformat(value.replace("Z", "+00:00"))
    except ValueError as error:
        raise GitHubAPIError(f"GitHub response field {field} is not a valid timestamp") from error
    if parsed.tzinfo is None or parsed.utcoffset() is None:
        raise GitHubAPIError(f"GitHub response field {field} must include a timezone")
    return parsed.astimezone(timezone.utc).isoformat(timespec="milliseconds").replace(
        "+00:00", "Z"
    )


def parse_releases(payload: bytes) -> list[ReleaseMetadata]:
    try:
        response = json.loads(payload)
    except (json.JSONDecodeError, UnicodeDecodeError) as error:
        raise GitHubAPIError("GitHub response was not valid JSON") from error
    if not isinstance(response, list):
        raise GitHubAPIError("GitHub releases response must be a JSON array")

    releases: list[ReleaseMetadata] = []
    seen_ids: set[int] = set()
    for index, item in enumerate(response):
        if not isinstance(item, dict):
            raise GitHubAPIError(f"GitHub release at index {index} must be an object")

        release_id = item.get("id")
        if isinstance(release_id, bool) or not isinstance(release_id, int) or release_id < 1:
            raise GitHubAPIError(f"GitHub release at index {index} has an invalid id")
        if release_id in seen_ids:
            raise GitHubAPIError(f"GitHub response contains duplicate release id {release_id}")
        seen_ids.add(release_id)

        tag_name = item.get("tag_name")
        if not isinstance(tag_name, str) or not tag_name or tag_name != tag_name.strip():
            raise GitHubAPIError(f"GitHub release {release_id} has an invalid tag_name")
        prerelease = item.get("prerelease")
        if not isinstance(prerelease, bool):
            raise GitHubAPIError(f"GitHub release {release_id} has an invalid prerelease flag")

        published_at = _normalize_timestamp(item.get("published_at"), "published_at")
        updated_at = _normalize_timestamp(item.get("updated_at"), "updated_at")
        if published_at is None and updated_at is None:
            raise GitHubAPIError(
                f"GitHub release {release_id} has neither published_at nor updated_at"
            )

        releases.append(
            ReleaseMetadata(
                release_id=release_id,
                tag_name=tag_name,
                published_at=published_at,
                updated_at=updated_at,
                prerelease=prerelease,
            )
        )
    return releases


def fetch_public_releases() -> list[ReleaseMetadata]:
    request = Request(
        API_URL,
        headers={
            "Accept": "application/vnd.github+json",
            "User-Agent": "Chaduvuko-Data-Engineering-Capstone",
            "X-GitHub-Api-Version": API_VERSION,
        },
    )
    try:
        with urlopen(request, timeout=REQUEST_TIMEOUT_SECONDS) as response:
            if response.status != 200:
                raise GitHubAPIError(f"GitHub API returned unexpected HTTP {response.status}")
            content_type = response.headers.get("Content-Type", "").split(";", 1)[0].strip()
            if content_type != "application/json":
                raise GitHubAPIError(
                    f"GitHub API returned unexpected content type {content_type or '(missing)'}"
                )
            payload = response.read(MAX_RESPONSE_BYTES + 1)
    except HTTPError as error:
        details: list[str] = []
        if error.headers is not None:
            retry_after = error.headers.get("Retry-After")
            remaining = error.headers.get("X-RateLimit-Remaining")
            reset = error.headers.get("X-RateLimit-Reset")
            if retry_after:
                details.append(f"retry-after={retry_after}s")
            if remaining:
                details.append(f"rate-limit-remaining={remaining}")
            if reset:
                details.append(f"rate-limit-reset-epoch={reset}")
        suffix = f" ({', '.join(details)})" if details else ""
        if error.code in {403, 429}:
            raise GitHubAPIError(
                f"GitHub API rate/permission limit returned HTTP {error.code}{suffix}; "
                "no automatic retry was made"
            ) from error
        raise GitHubAPIError(f"GitHub API returned HTTP {error.code}{suffix}") from error
    except (TimeoutError, URLError) as error:
        reason = getattr(error, "reason", error)
        raise GitHubAPIError(f"GitHub API request failed: {reason}") from error

    if len(payload) > MAX_RESPONSE_BYTES:
        raise GitHubAPIError(
            f"GitHub API response exceeded the {MAX_RESPONSE_BYTES}-byte safety limit"
        )
    return parse_releases(payload)


def store_release_metadata(
    connection: sqlite3.Connection,
    releases: list[ReleaseMetadata],
) -> tuple[int, int]:
    inserted = 0
    updated = 0
    try:
        connection.execute("BEGIN IMMEDIATE")
        for release in releases:
            effective_updated_at = release.updated_at or release.published_at
            if effective_updated_at is None:
                raise GitHubAPIError(
                    f"GitHub release {release.release_id} has no usable update timestamp"
                )

            existing = connection.execute(
                """
                SELECT tag_name, published_at, updated_at, prerelease
                FROM github_releases
                WHERE repository = ? AND release_id = ?
                """,
                (REPOSITORY, release.release_id),
            ).fetchone()
            incoming = (
                release.tag_name,
                release.published_at,
                effective_updated_at,
                int(release.prerelease),
            )
            if existing is None:
                connection.execute(
                    """
                    INSERT INTO github_releases (
                        repository, release_id, tag_name, published_at,
                        updated_at, prerelease
                    )
                    VALUES (?, ?, ?, ?, ?, ?)
                    """,
                    (REPOSITORY, release.release_id, *incoming),
                )
                inserted += 1
                continue

            stored = tuple(
                existing[field]
                for field in ("tag_name", "published_at", "updated_at", "prerelease")
            )
            if incoming == stored or effective_updated_at < existing["updated_at"]:
                continue

            connection.execute(
                """
                UPDATE github_releases
                SET tag_name = ?, published_at = ?, updated_at = ?, prerelease = ?
                WHERE repository = ? AND release_id = ?
                """,
                (*incoming, REPOSITORY, release.release_id),
            )
            updated += 1

        connection.commit()
    except Exception:
        connection.rollback()
        raise
    return inserted, updated
