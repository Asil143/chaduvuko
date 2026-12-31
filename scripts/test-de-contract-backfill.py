"""Exercise the lesson's backfill scope and reconciliation with SQLite fixtures."""
import pathlib
import re
import sqlite3


source = pathlib.Path("content/data-engineering/data-contracts-schema-evolution.tsx").read_text()
match = re.search(r'<CodeBox language="sql">\{`(.*?)`\}</CodeBox>', source, re.DOTALL)
if not match:
    raise AssertionError("Backfill example not found")
sql = match.group(1).replace("::numeric", "").replace("/ 100", "/ 100.0")
db = sqlite3.connect(":memory:")
db.execute("ATTACH DATABASE ':memory:' AS analytics")
db.execute(
    "CREATE TABLE analytics.payment_events "
    "(id TEXT, currency TEXT, legacy_amount_paise INTEGER)"
)
db.executemany(
    "INSERT INTO analytics.payment_events VALUES (?, ?, ?)",
    [("inr", "INR", 12500), ("usd", "USD", 12500), ("unknown", None, 100),
     ("missing", "INR", None), ("conflict", "INR", 100)],
)
ddl = re.search(r"ALTER TABLE .*?;", sql, re.DOTALL).group()
update = re.search(r"UPDATE analytics\.payment_events.*?;", sql, re.DOTALL).group()
check = re.search(r"SELECT COUNT\(\*\).*?;", sql, re.DOTALL).group()
db.execute(ddl)
db.execute("UPDATE analytics.payment_events SET amount_rupees=9 WHERE id='conflict'")
db.execute(update)
db.execute(update)
rows = dict(db.execute("SELECT id, amount_rupees FROM analytics.payment_events"))
assert rows == {"inr": 125.0, "usd": None, "unknown": None, "missing": None, "conflict": 9}
assert db.execute(check).fetchone() == (1, 1, 1)
print("Contract backfill: INR scope, missing data, mismatch and retry checks passed")
