from __future__ import annotations

import json
import re
import sqlite3
from dataclasses import dataclass
from datetime import date
from pathlib import Path
from typing import Iterable, Mapping

SOURCE_NAME = "freshcart_orders"
_CURRENCY_PATTERN = re.compile(r"[A-Z]{3}\Z")


class EventValidationError(ValueError):
    """Raised when a source record cannot be normalized."""


class EventConflictError(ValueError):
    """Raised when an existing event ID arrives with different content."""


@dataclass(frozen=True)
class Event:
    event_id: str
    order_id: str
    kind: str
    store_id: str
    currency: str
    amount_minor: int
    business_date: str
    schema_version: int


@dataclass(frozen=True)
class BatchResult:
    accepted: int
    duplicates: int
    quarantined: int
    last_offset: int


RevenueKey = tuple[str, str, str]
RevenueManifest = Mapping[RevenueKey, int]


def connect(database: str | Path = ":memory:") -> sqlite3.Connection:
    connection = sqlite3.connect(str(database))
    connection.row_factory = sqlite3.Row
    initialize(connection)
    return connection


def initialize(connection: sqlite3.Connection) -> None:
    connection.executescript(
        """
        CREATE TABLE IF NOT EXISTS events (
            event_id TEXT PRIMARY KEY,
            order_id TEXT NOT NULL,
            kind TEXT NOT NULL CHECK (kind IN ('payment', 'refund')),
            store_id TEXT NOT NULL,
            currency TEXT NOT NULL,
            amount_minor INTEGER NOT NULL CHECK (amount_minor >= 0),
            business_date TEXT NOT NULL,
            schema_version INTEGER NOT NULL CHECK (schema_version > 0),
            source_offset INTEGER NOT NULL UNIQUE
        );

        CREATE TABLE IF NOT EXISTS quarantine (
            source_offset INTEGER PRIMARY KEY,
            reason TEXT NOT NULL,
            raw_json TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS checkpoints (
            source_name TEXT PRIMARY KEY,
            last_offset INTEGER NOT NULL CHECK (last_offset >= 0)
        );

        CREATE TABLE IF NOT EXISTS github_releases (
            repository TEXT NOT NULL,
            release_id INTEGER NOT NULL,
            tag_name TEXT NOT NULL,
            published_at TEXT,
            updated_at TEXT NOT NULL,
            prerelease INTEGER NOT NULL CHECK (prerelease IN (0, 1)),
            PRIMARY KEY (repository, release_id)
        );
        """
    )
    connection.execute(
        "INSERT OR IGNORE INTO checkpoints (source_name, last_offset) VALUES (?, 0)",
        (SOURCE_NAME,),
    )
    connection.commit()


def _source_offset(record: Mapping[str, object]) -> int:
    offset = record.get("offset")
    if isinstance(offset, bool) or not isinstance(offset, int) or offset < 1:
        raise EventValidationError("offset must be a positive integer")
    return offset


def _required_text(record: Mapping[str, object], field: str) -> str:
    value = record.get(field)
    if not isinstance(value, str) or not value or value != value.strip():
        raise EventValidationError(f"{field} must be a non-empty trimmed string")
    return value


def _normalize(record: Mapping[str, object]) -> Event:
    event_id = _required_text(record, "event_id")
    order_id = _required_text(record, "order_id")
    kind = _required_text(record, "kind")
    if kind not in {"payment", "refund"}:
        raise EventValidationError("kind must be payment or refund")

    store_id = _required_text(record, "store_id")
    currency = _required_text(record, "currency")
    if _CURRENCY_PATTERN.fullmatch(currency) is None:
        raise EventValidationError("currency must be a three-letter uppercase code")

    amount_minor = record.get("amount_minor")
    if (
        isinstance(amount_minor, bool)
        or not isinstance(amount_minor, int)
        or amount_minor < 0
    ):
        raise EventValidationError("amount_minor must be a non-negative integer")

    business_date = _required_text(record, "business_date")
    try:
        parsed_date = date.fromisoformat(business_date)
    except ValueError as error:
        raise EventValidationError("business_date must use YYYY-MM-DD") from error
    if parsed_date.isoformat() != business_date:
        raise EventValidationError("business_date must use YYYY-MM-DD")

    schema_version = record.get("schema_version")
    if (
        isinstance(schema_version, bool)
        or not isinstance(schema_version, int)
        or schema_version < 1
    ):
        raise EventValidationError("schema_version must be a positive integer")

    return Event(
        event_id=event_id,
        order_id=order_id,
        kind=kind,
        store_id=store_id,
        currency=currency,
        amount_minor=amount_minor,
        business_date=business_date,
        schema_version=schema_version,
    )


def _canonical_json(record: Mapping[str, object]) -> str:
    return json.dumps(record, ensure_ascii=False, sort_keys=True, separators=(",", ":"))


def process_records(
    connection: sqlite3.Connection,
    records: Iterable[Mapping[str, object]],
) -> BatchResult:
    prepared: list[tuple[int, Mapping[str, object]]] = []
    previous_offset = 0
    for record in records:
        if not isinstance(record, Mapping):
            raise EventValidationError("each source record must be an object")
        offset = _source_offset(record)
        if offset <= previous_offset:
            raise EventValidationError("source offsets must be strictly increasing")
        prepared.append((offset, record))
        previous_offset = offset

    accepted = 0
    duplicates = 0
    quarantined = 0

    try:
        connection.execute("BEGIN IMMEDIATE")
        checkpoint_row = connection.execute(
            "SELECT last_offset FROM checkpoints WHERE source_name = ?",
            (SOURCE_NAME,),
        ).fetchone()
        if checkpoint_row is None:
            raise RuntimeError(f"checkpoint row missing for {SOURCE_NAME}")
        last_offset = int(checkpoint_row["last_offset"])

        for offset, record in prepared:
            if offset <= last_offset:
                continue
            if offset != last_offset + 1:
                raise EventValidationError(
                    f"source offset gap: expected {last_offset + 1}, got {offset}"
                )

            try:
                event = _normalize(record)
            except EventValidationError as error:
                connection.execute(
                    """
                    INSERT INTO quarantine (source_offset, reason, raw_json)
                    VALUES (?, ?, ?)
                    """,
                    (offset, str(error), _canonical_json(record)),
                )
                quarantined += 1
            else:
                existing = connection.execute(
                    """
                    SELECT order_id, kind, store_id, currency, amount_minor,
                           business_date, schema_version
                    FROM events
                    WHERE event_id = ?
                    """,
                    (event.event_id,),
                ).fetchone()
                event_values = (
                    event.order_id,
                    event.kind,
                    event.store_id,
                    event.currency,
                    event.amount_minor,
                    event.business_date,
                    event.schema_version,
                )
                if existing is not None:
                    stored_values = tuple(
                        existing[field]
                        for field in (
                            "order_id",
                            "kind",
                            "store_id",
                            "currency",
                            "amount_minor",
                            "business_date",
                            "schema_version",
                        )
                    )
                    if stored_values != event_values:
                        raise EventConflictError(
                            f"event ID {event.event_id!r} arrived with conflicting content"
                        )
                    duplicates += 1
                else:
                    connection.execute(
                        """
                        INSERT INTO events (
                            event_id, order_id, kind, store_id, currency,
                            amount_minor, business_date, schema_version, source_offset
                        )
                        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
                        """,
                        (
                            event.event_id,
                            event.order_id,
                            event.kind,
                            event.store_id,
                            event.currency,
                            event.amount_minor,
                            event.business_date,
                            event.schema_version,
                            offset,
                        ),
                    )
                    accepted += 1

            last_offset = offset

        connection.execute(
            "UPDATE checkpoints SET last_offset = ? WHERE source_name = ?",
            (last_offset, SOURCE_NAME),
        )
        connection.commit()
    except Exception:
        connection.rollback()
        raise

    return BatchResult(
        accepted=accepted,
        duplicates=duplicates,
        quarantined=quarantined,
        last_offset=last_offset,
    )


def daily_net_revenue(connection: sqlite3.Connection) -> dict[RevenueKey, int]:
    rows = connection.execute(
        """
        SELECT business_date, store_id, currency,
               SUM(CASE WHEN kind = 'refund' THEN -amount_minor ELSE amount_minor END)
                   AS net_minor
        FROM events
        GROUP BY business_date, store_id, currency
        ORDER BY business_date, store_id, currency
        """
    )
    return {
        (row["business_date"], row["store_id"], row["currency"]): int(row["net_minor"])
        for row in rows
    }


def reconcile(actual: RevenueManifest, expected: RevenueManifest) -> None:
    if dict(actual) != dict(expected):
        raise ValueError(
            f"daily revenue does not reconcile: actual={dict(actual)!r}, "
            f"expected={dict(expected)!r}"
        )


def get_checkpoint(connection: sqlite3.Connection) -> int:
    row = connection.execute(
        "SELECT last_offset FROM checkpoints WHERE source_name = ?",
        (SOURCE_NAME,),
    ).fetchone()
    if row is None:
        raise RuntimeError(f"checkpoint row missing for {SOURCE_NAME}")
    return int(row["last_offset"])
