"""Exercise lesson dashboard and incident-identity examples with local fixtures."""
import pathlib
import re
import sqlite3


source = pathlib.Path("content/data-engineering/monitoring-observability.tsx").read_text()


def example(label):
    match = re.search(
        r'<CodeBox label="' + re.escape(label) + r'">\{`(.*?)`\}</CodeBox>',
        source,
        re.DOTALL,
    )
    if not match:
        raise AssertionError(f"Missing example: {label}")
    return match.group(1)


namespace = {}
exec(example("Python: deduplicate and update an alert state record"), namespace)
key = namespace["alert_key"]
assert key("pipe", "2026-03-17T06:00:00Z", "error") == key(
    "pipe", "2026-03-17T11:30:00+05:30", "error"
)
assert key("a:b", "2026-03-17T06:00:00Z", "c") != key(
    "a", "2026-03-17T06:00:00Z", "b:c"
)
try:
    key("pipe", "2026-03-17T06:00:00", "error")
    raise AssertionError("Naive timestamp was accepted")
except ValueError:
    pass

db = sqlite3.connect(":memory:")
db.execute("ATTACH DATABASE ':memory:' AS monitoring")
db.create_function("NOW", 0, lambda: "2026-03-17 12:00:00")
db.executescript(example("PostgreSQL: monitoring.pipeline_runs — feeds every dashboard panel"))
db.executemany(
    "INSERT INTO monitoring.expected_pipeline_intervals VALUES (?, ?, ?, ?)",
    [(name, "2026-03-17 06:00:00", "2026-03-17 07:00:00", "2026-03-17 08:00:00")
     for name in ("missing", "incomplete", "healthy", "late")],
)
db.executemany(
    "INSERT INTO monitoring.pipeline_runs "
    "(run_id,pipeline_name,interval_start,run_date,scheduled_at,started_at,"
    "completed_at,published_at,status,published_interval_end,coverage_status) "
    "VALUES (?, ?, '2026-03-17 06:00:00', '2026-03-17', '2026-03-17 06:00:00',"
    " '2026-03-17 06:00:00', ?, ?, 'success', '2026-03-17 07:00:00', 'complete')",
    [("1", "incomplete", None, "2026-03-17 07:30:00"),
     ("2", "healthy", "2026-03-17 07:30:00", "2026-03-17 07:40:00"),
     ("3", "late", "2026-03-17 07:30:00", "2026-03-17 08:30:00")],
)
query = example("PostgreSQL: expected intervals left-joined to runs")
query = query.replace("DISTINCT ON (pipeline_name, interval_start)", "DISTINCT")
query = query.replace("NOW() - INTERVAL '24 hours'", "datetime(NOW(), '-24 hours')")
results = {row[0]: row[2] for row in db.execute(query)}
assert results == {
    "missing": "MISSING / NOT STARTED",
    "incomplete": "STALE / INCOMPLETE",
    "healthy": "OK",
    "late": "LATE",
}
print("Observability: incident identity and dashboard edge cases passed")
