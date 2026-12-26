"""Test the lesson's micro-batch loop with deterministic local adapters."""
import sys
from datetime import datetime, timedelta, timezone
from types import SimpleNamespace


namespace = {}
exec(compile(sys.stdin.read(), "lesson-micro-batch", "exec"), namespace)
run = namespace["run_micro_batch"]
start = datetime(2026, 3, 17, 10, 0, tzinfo=timezone.utc)


class Clock(datetime):
    @classmethod
    def now(cls, tz=None):
        return datetime(2026, 3, 17, 10, 11, tzinfo=tz)


class StopRun(Exception):
    pass


namespace["datetime"] = Clock
namespace["time"] = SimpleNamespace(sleep=lambda _: (_ for _ in ()).throw(StopRun()))
namespace["print"] = lambda *args: None
state = {"checkpoint": None, "windows": [], "writes": {}, "fail": None}


def extract(begin, end):
    state["windows"].append((begin, end))
    if len(state["windows"]) > 2:
        raise StopRun()
    if state["fail"] == "extract":
        raise RuntimeError("extract failed")
    return [{"id": begin.isoformat()}]


def write(rows):
    if state["fail"] == "write":
        raise RuntimeError("write failed")
    for row in rows:
        state["writes"][row["id"]] = row


def checkpoint(end):
    if state["fail"] == "checkpoint":
        raise RuntimeError("checkpoint failed")
    state["checkpoint"] = end


namespace.update(
    load_checkpoint=lambda: state["checkpoint"],
    extract_from_source=extract,
    transform=lambda rows: rows,
    upsert_to_destination=write,
    save_checkpoint=checkpoint,
)

for failure in ("extract", "write", "checkpoint"):
    state.update(checkpoint=None, windows=[], writes={}, fail=failure)
    try:
        run(start)
        raise AssertionError(f"{failure} failure was not raised")
    except RuntimeError as error:
        assert str(error) == f"{failure} failed"
    assert state["checkpoint"] is None
    first_window = state["windows"][0]
    state.update(windows=[], fail=None)
    try:
        run(start)
    except StopRun:
        pass
    assert state["windows"][:2] == [
        first_window,
        (start + timedelta(minutes=5), start + timedelta(minutes=10)),
    ]
    assert state["checkpoint"] == start + timedelta(minutes=10)
    assert len(state["writes"]) == 2

state.update(checkpoint=start + timedelta(minutes=5), windows=[], writes={}, fail=None)
try:
    run(start)
except StopRun:
    pass
assert state["windows"][0] == (start + timedelta(minutes=5), start + timedelta(minutes=10))

for invalid_start, interval in ((start, 0), (start.replace(tzinfo=None), 300)):
    try:
        run(invalid_start, interval)
        raise AssertionError("Invalid input was accepted")
    except ValueError:
        pass

print("Micro-batch tutorial: extraction, sink and checkpoint failures replay safely")
