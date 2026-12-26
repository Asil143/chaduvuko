"""Exercise the streaming lesson's exact SQLite transaction example."""
import sqlite3
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from tempfile import TemporaryDirectory


namespace = {}
exec(compile(sys.stdin.read(), "streaming-idempotency", "exec"), namespace)
process = namespace["process_order"]
event = {"event_id": "event-1", "date": "2026-03-17", "total_cents": 500}

with TemporaryDirectory() as directory:
    database = str(Path(directory) / "events.sqlite")
    with sqlite3.connect(database) as db:
        db.executescript("""
            CREATE TABLE processed_events(event_id TEXT PRIMARY KEY);
            CREATE TABLE daily_revenue(day TEXT PRIMARY KEY, total_cents INTEGER NOT NULL);
        """)

    def run():
        with sqlite3.connect(database, timeout=5) as db:
            process(db, event)

    with ThreadPoolExecutor(max_workers=2) as pool:
        list(pool.map(lambda _: run(), range(2)))
    run()
    with sqlite3.connect(database) as db:
        assert db.execute("SELECT COUNT(*) FROM processed_events").fetchone()[0] == 1
        assert db.execute("SELECT total_cents FROM daily_revenue").fetchone()[0] == 500
        db.executescript("""
            CREATE TRIGGER reject_revenue BEFORE UPDATE ON daily_revenue
            BEGIN SELECT RAISE(ABORT, 'injected failure'); END;
        """)
        try:
            process(db, {**event, "event_id": "event-2"})
            raise AssertionError("Sink failure was not raised")
        except sqlite3.IntegrityError:
            pass
        assert db.execute("SELECT COUNT(*) FROM processed_events").fetchone()[0] == 1
        assert db.execute("SELECT total_cents FROM daily_revenue").fetchone()[0] == 500
        db.execute("DROP TRIGGER reject_revenue")
        process(db, {**event, "event_id": "event-2"})
        assert db.execute("SELECT total_cents FROM daily_revenue").fetchone()[0] == 1000

print("Streaming tutorial: duplicate, concurrent and rollback checks passed")
