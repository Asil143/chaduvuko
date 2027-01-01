"""Check the lesson's illustrative merge watermark with SQLite fixtures."""
import pathlib
import re
import sqlite3


source = pathlib.Path("content/data-engineering/performance-tuning.tsx").read_text()
match = re.search(
    r"WHERE updated_at >= \(\s*SELECT COALESCE\(MAX\(updated_at\) - "
    r"INTERVAL '30 minutes',\s*TIMESTAMP '1900-01-01 00:00:00'\) "
    r"FROM \{\{ this \}\}\s*\)",
    source,
)
if not match:
    raise AssertionError("Expected null-safe inclusive merge watermark not found")

predicate = match.group().replace(
    "MAX(updated_at) - INTERVAL '30 minutes'", "datetime(MAX(updated_at), '-30 minutes')"
).replace("TIMESTAMP '1900-01-01 00:00:00'", "'1900-01-01 00:00:00'").replace(
    "{{ this }}", "target"
)
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE target (updated_at TEXT)")
db.execute("CREATE TABLE source (name TEXT, updated_at TEXT)")
db.executemany(
    "INSERT INTO source VALUES (?, ?)",
    [
        ("old", "2026-03-01 11:29:59"),
        ("boundary", "2026-03-01 11:30:00"),
        ("new", "2026-03-01 12:01:00"),
        ("null", None),
    ],
)
query = "SELECT name FROM source " + predicate + " ORDER BY name"
assert db.execute(query).fetchall() == [("boundary",), ("new",), ("old",)]
db.execute("INSERT INTO target VALUES ('2026-03-01 12:00:00')")
assert db.execute(query).fetchall() == [("boundary",), ("new",)]
print("Merge watermark: empty target, inclusive boundary and late/null exclusions passed")

correlated = re.search(
    r"SELECT o\.order_id, o\.order_amount,\s*\(SELECT AVG\(order_amount\).*?"
    r"FROM silver\.orders o;",
    source,
    re.DOTALL,
)
window = re.search(
    r"SELECT order_id, order_amount,\s*CASE WHEN store_id IS NULL.*?"
    r"FROM silver\.orders;",
    source,
    re.DOTALL,
)
if not correlated or not window:
    raise AssertionError("Expected correlated and window query examples not found")
db.execute("ATTACH DATABASE ':memory:' AS silver")
db.execute("CREATE TABLE silver.orders (order_id INTEGER, order_amount INTEGER, store_id TEXT, date TEXT)")
db.executemany(
    "INSERT INTO silver.orders VALUES (?, ?, ?, ?)",
    [(1, 10, "a", "2026-03-01"), (2, 20, "a", "2026-03-01"),
     (3, 5, None, "2026-03-01"), (4, 9, "a", None),
     (5, 6, "b", "2026-03-01")],
)
assert sorted(db.execute(correlated.group()).fetchall()) == sorted(
    db.execute(window.group()).fetchall()
)
print("Correlated and window queries: matching groups and null keys agree")
