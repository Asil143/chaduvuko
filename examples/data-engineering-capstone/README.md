# Data Engineering Capstone Reference Project

This dependency-free Python and SQLite project is a runnable companion to the
Data Engineering capstone lesson. It uses fictional FreshCart events; it does
not connect to a real company, message broker, cloud account, or live API.

The fixture demonstrates:

- Batch ingestion and replay from a contiguous local fixture offset.
- Validation and durable quarantine of invalid event records.
- Event-ID deduplication and visible rejection of conflicting event IDs.
- One SQLite transaction for accepted events, quarantine records, and checkpoint.
- Currency-aware daily net revenue and reconciliation against independent manifests.
- A late-arriving event that corrects a previously reconciled business date.

Python 3.10 or later is required. The project uses only the Python standard
library.

## Run it

From this directory:

```bash
python3 --version
python3 -m unittest discover -s tests -v
python3 main.py --database :memory:
```

The test suite also reopens a file-backed SQLite database to prove that a
restart and full replay do not change the result. To inspect persistent local
state yourself, use a file path instead of `:memory:`:

```bash
python3 main.py --database capstone.sqlite3
python3 main.py --database capstone.sqlite3
```

The second run should report zero newly accepted, duplicated, or quarantined
records while preserving the reconciled totals.

## Expected output from a fresh in-memory run

```text
batch_accepted=4 duplicates=1 quarantined=1 checkpoint=6
baseline_S1_USD_minor=1700
baseline_S2_INR_minor=5000
late_accepted=1 duplicates=0 quarantined=0 checkpoint=7
corrected_S1_USD_minor=2000
corrected_S2_INR_minor=5000
full_replay_accepted=0 duplicates=0 quarantined=0 checkpoint=7
```

Amounts are integer minor units and are never summed across currencies. The
fixtures and manifests are teaching assumptions, not accounting guidance or
observations from a real business.

## Scope and production boundary

The source offsets, SQLite database, and event fixtures make transaction,
checkpoint, replay, and reconciliation behavior inspectable on one machine.
The fixture intentionally uses contiguous offsets. Real brokers can expose
gaps or partition-specific progress, so their adapters must follow the
provider's checkpoint semantics. This project does not model broker
partitioning, distributed transactions, concurrent consumers, cloud
throughput, or provider-specific delivery guarantees. A real deployment must
select and validate those boundaries for its source and sink. No credentials
or external services are needed for this project.
