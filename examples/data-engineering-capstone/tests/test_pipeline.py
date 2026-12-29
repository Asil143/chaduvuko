from __future__ import annotations

import json
import sqlite3
import tempfile
import unittest
from pathlib import Path
from typing import Any

from pipeline import (
    EventConflictError,
    connect,
    daily_net_revenue,
    get_checkpoint,
    process_records,
    reconcile,
)

ROOT = Path(__file__).resolve().parents[1]
FIXTURES = ROOT / "fixtures"


def read_json_lines(path: Path) -> list[dict[str, Any]]:
    with path.open(encoding="utf-8") as source:
        return [json.loads(line) for line in source if line.strip()]


def read_manifest(path: Path) -> dict[tuple[str, str, str], int]:
    with path.open(encoding="utf-8") as source:
        rows = json.load(source)
    return {
        (row["business_date"], row["store_id"], row["currency"]): row["net_minor"]
        for row in rows
    }


class CapstonePipelineTests(unittest.TestCase):
    def test_replay_restart_late_correction_and_reconciliation(self) -> None:
        with tempfile.TemporaryDirectory() as directory:
            database = Path(directory) / "capstone.sqlite3"
            connection = connect(database)
            batch_records = read_json_lines(FIXTURES / "events.jsonl")
            late_records = read_json_lines(FIXTURES / "late_events.jsonl")

            first = process_records(connection, batch_records)
            self.assertEqual((first.accepted, first.duplicates, first.quarantined), (4, 1, 1))
            self.assertEqual(first.last_offset, 6)
            quarantined = connection.execute(
                "SELECT source_offset, reason, raw_json FROM quarantine"
            ).fetchone()
            self.assertEqual(quarantined["source_offset"], 6)
            self.assertEqual(quarantined["reason"], "amount_minor must be a non-negative integer")
            self.assertIn('"amount_minor":-50', quarantined["raw_json"])
            reconcile(
                daily_net_revenue(connection),
                read_manifest(FIXTURES / "baseline_manifest.json"),
            )
            connection.close()

            restarted = connect(database)
            replay = process_records(restarted, batch_records)
            self.assertEqual((replay.accepted, replay.duplicates, replay.quarantined), (0, 0, 0))
            self.assertEqual(get_checkpoint(restarted), 6)

            late = process_records(restarted, late_records)
            self.assertEqual((late.accepted, late.last_offset), (1, 7))
            corrected = daily_net_revenue(restarted)
            reconcile(corrected, read_manifest(FIXTURES / "corrected_manifest.json"))

            full_replay = process_records(restarted, batch_records + late_records)
            self.assertEqual(
                (full_replay.accepted, full_replay.duplicates, full_replay.quarantined),
                (0, 0, 0),
            )
            self.assertEqual(daily_net_revenue(restarted), corrected)
            restarted.close()

    def test_conflicting_event_id_rolls_back_and_keeps_checkpoint(self) -> None:
        connection = connect()
        batch_records = read_json_lines(FIXTURES / "events.jsonl")
        process_records(connection, batch_records)
        before = daily_net_revenue(connection)
        conflicting = {
            "offset": 7,
            "event_id": "pay-1",
            "order_id": "order-1",
            "kind": "payment",
            "store_id": "S1",
            "currency": "USD",
            "amount_minor": 1201,
            "business_date": "2026-05-01",
            "schema_version": 1,
        }

        with self.assertRaises(EventConflictError):
            process_records(connection, [conflicting])

        self.assertEqual(get_checkpoint(connection), 6)
        self.assertEqual(daily_net_revenue(connection), before)
        connection.close()

    def test_transaction_failure_rolls_back_events_quarantine_and_checkpoint(self) -> None:
        connection = connect()
        connection.execute(
            """
            CREATE TRIGGER inject_failure_before_commit
            AFTER INSERT ON events
            WHEN NEW.event_id = 'pay-2'
            BEGIN
                SELECT RAISE(ABORT, 'injected failure');
            END;
            """
        )

        with self.assertRaises(sqlite3.IntegrityError):
            process_records(connection, read_json_lines(FIXTURES / "events.jsonl"))

        self.assertEqual(connection.execute("SELECT COUNT(*) FROM events").fetchone()[0], 0)
        self.assertEqual(connection.execute("SELECT COUNT(*) FROM quarantine").fetchone()[0], 0)
        self.assertEqual(get_checkpoint(connection), 0)

        connection.execute("DROP TRIGGER inject_failure_before_commit")
        retry = process_records(connection, read_json_lines(FIXTURES / "events.jsonl"))
        self.assertEqual((retry.accepted, retry.quarantined, retry.last_offset), (4, 1, 6))
        connection.close()

    def test_offset_gap_fails_without_advancing_checkpoint(self) -> None:
        connection = connect()
        record = read_json_lines(FIXTURES / "events.jsonl")[1]

        with self.assertRaisesRegex(ValueError, "offset gap"):
            process_records(connection, [record])

        self.assertEqual(get_checkpoint(connection), 0)
        self.assertEqual(connection.execute("SELECT COUNT(*) FROM events").fetchone()[0], 0)
        connection.close()


if __name__ == "__main__":
    unittest.main()
