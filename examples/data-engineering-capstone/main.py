from __future__ import annotations

import argparse
import json
from pathlib import Path
import sqlite3
import sys
from typing import Any

from github_releases import (
    GitHubAPIError,
    fetch_public_releases,
    store_release_metadata,
)
from pipeline import (
    BatchResult,
    connect,
    daily_net_revenue,
    get_checkpoint,
    process_records,
    reconcile,
)

ROOT = Path(__file__).resolve().parent
FIXTURES = ROOT / "fixtures"


def read_json_lines(path: Path) -> list[dict[str, Any]]:
    records: list[dict[str, Any]] = []
    with path.open(encoding="utf-8") as source:
        for line_number, line in enumerate(source, start=1):
            if not line.strip():
                continue
            try:
                value = json.loads(line)
            except json.JSONDecodeError as error:
                raise ValueError(f"{path}:{line_number}: invalid JSON") from error
            if not isinstance(value, dict):
                raise ValueError(f"{path}:{line_number}: expected a JSON object")
            records.append(value)
    return records


def read_manifest(path: Path) -> dict[tuple[str, str, str], int]:
    with path.open(encoding="utf-8") as source:
        rows = json.load(source)
    if not isinstance(rows, list):
        raise ValueError(f"{path}: expected a JSON array")

    manifest: dict[tuple[str, str, str], int] = {}
    for row in rows:
        if not isinstance(row, dict):
            raise ValueError(f"{path}: each manifest row must be an object")
        key = (row["business_date"], row["store_id"], row["currency"])
        if key in manifest:
            raise ValueError(f"{path}: duplicate manifest key {key!r}")
        value = row["net_minor"]
        if isinstance(value, bool) or not isinstance(value, int):
            raise ValueError(f"{path}: net_minor must be an integer")
        manifest[key] = value
    return manifest


def print_result(prefix: str, result: BatchResult) -> None:
    print(
        f"{prefix}_accepted={result.accepted} "
        f"duplicates={result.duplicates} "
        f"quarantined={result.quarantined} "
        f"checkpoint={result.last_offset}"
    )


def run_live_releases(connection: sqlite3.Connection) -> None:
    releases = fetch_public_releases()
    inserted, updated = store_release_metadata(connection, releases)
    print(
        f"github_repository=microsoft/vscode received={len(releases)} "
        f"inserted={inserted} updated={updated}"
    )
    for release in releases[:3]:
        print(
            json.dumps(
                {
                    "release_id": release.release_id,
                    "tag_name": release.tag_name,
                    "published_at": release.published_at,
                    "updated_at": release.updated_at,
                    "prerelease": release.prerelease,
                },
                sort_keys=True,
                separators=(",", ":"),
            )
        )


def main() -> None:
    parser = argparse.ArgumentParser(description="Run the local capstone reference project.")
    parser.add_argument(
        "--database",
        default=":memory:",
        help="SQLite database path; use :memory: for a fresh run (default).",
    )
    parser.add_argument(
        "--live-releases",
        action="store_true",
        help="make one read-only request for public Microsoft VS Code release metadata",
    )
    args = parser.parse_args()

    connection = connect(args.database)
    try:
        if args.live_releases:
            run_live_releases(connection)
            return

        starting_offset = get_checkpoint(connection)
        batch_records = read_json_lines(FIXTURES / "events.jsonl")
        late_records = read_json_lines(FIXTURES / "late_events.jsonl")

        batch_result = process_records(connection, batch_records)
        print_result("batch", batch_result)

        if starting_offset < 6:
            baseline = daily_net_revenue(connection)
            reconcile(
                baseline,
                read_manifest(FIXTURES / "baseline_manifest.json"),
            )
            print(f"baseline_S1_USD_minor={baseline[('2026-05-01', 'S1', 'USD')]}")
            print(f"baseline_S2_INR_minor={baseline[('2026-05-01', 'S2', 'INR')]}")

        late_result = process_records(connection, late_records)
        print_result("late", late_result)

        corrected = daily_net_revenue(connection)
        reconcile(
            corrected,
            read_manifest(FIXTURES / "corrected_manifest.json"),
        )
        print(f"corrected_S1_USD_minor={corrected[('2026-05-01', 'S1', 'USD')]}")
        print(f"corrected_S2_INR_minor={corrected[('2026-05-01', 'S2', 'INR')]}")

        replay_result = process_records(connection, batch_records + late_records)
        if daily_net_revenue(connection) != corrected:
            raise AssertionError("full replay changed the reconciled revenue")
        print_result("full_replay", replay_result)
    finally:
        connection.close()


if __name__ == "__main__":
    try:
        main()
    except GitHubAPIError as error:
        print(f"Live GitHub release request failed: {error}", file=sys.stderr)
        raise SystemExit(1) from error
