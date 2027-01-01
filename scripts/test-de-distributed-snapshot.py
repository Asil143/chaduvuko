"""Exercise the lesson's versioned snapshot upsert with SQLite fixtures."""
import pathlib
import re
import sqlite3


source = pathlib.Path("content/data-engineering/distributed-systems.tsx").read_text()
match = re.search(
    r"def write_order_count\(date: str, count: int, source_version: int\):"
    r'\s+execute_sql\("""(.*?)"""',
    source,
    re.DOTALL,
)
if not match:
    raise AssertionError("Versioned snapshot example not found")
sql = match.group(1).replace("%s", "?")
db = sqlite3.connect(":memory:")
db.execute(
    "CREATE TABLE daily_stats "
    "(date TEXT PRIMARY KEY, order_count INTEGER NOT NULL, source_version INTEGER NOT NULL)"
)
for values in [
    ("2026-01-01", 10, 1),
    ("2026-01-01", 10, 1),
    ("2026-01-01", 15, 2),
    ("2026-01-01", 10, 1),
    ("2026-01-02", 7, 1),
]:
    db.execute(sql, values)
assert list(db.execute("SELECT * FROM daily_stats ORDER BY date")) == [
    ("2026-01-01", 15, 2),
    ("2026-01-02", 7, 1),
]
print("Snapshot upsert: retry, newer version, old replay and separate dates passed")
