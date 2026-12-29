# Data Engineering Capstone Reference Project

This dependency-free Python and SQLite project is a runnable companion to the
Data Engineering capstone lesson. Its default path uses fictional FreshCart
events and offline fixtures. An opt-in command makes one read-only request for
public release metadata from Microsoft's VS Code repository; it does not
connect to company-internal systems, a message broker, or a cloud account.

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

## Optional: one public company-project snapshot

To fetch the latest ten published releases from the public `microsoft/vscode`
repository once, run:

```bash
python3 main.py --live-releases --database capstone.sqlite3
```

This sends one unauthenticated read-only request to the GitHub REST API per
command invocation. The API documentation permits unauthenticated access to
public releases; the unauthenticated primary limit is 60 requests per hour per
originating IP. Do not put this command in a polling loop. The response is a
snapshot of the latest release page, not a push stream or a guarantee of
real-time delivery. If GitHub returns an HTTP, schema, timeout, or rate-limit
error, the command fails visibly and does not retry automatically.

The adapter stores and prints only the release ID, tag, publication/update
timestamps, and prerelease flag. It discards the raw payload, release notes,
author details, and assets. Public repository content can have repository-
specific licensing; check the source repository's terms before reuse, and do
not republish its release text as course material.

Official references: [GitHub releases API](https://docs.github.com/en/rest/releases/releases),
[REST API rate limits](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api),
[API integration best practices](https://docs.github.com/en/rest/guides/best-practices-for-integrators),
and [GitHub Terms](https://docs.github.com/tos).

## Scope and production boundary

The source offsets, SQLite database, and event fixtures make transaction,
checkpoint, replay, and reconciliation behavior inspectable on one machine.
The fixture intentionally uses contiguous offsets. Real brokers can expose
gaps or partition-specific progress, so their adapters must follow the
provider's checkpoint semantics. This project does not model broker
partitioning, distributed transactions, concurrent consumers, cloud
throughput, or provider-specific delivery guarantees. A real deployment must
select and validate those boundaries for its source and sink. The default
offline path needs no credentials or external services; only the explicitly
selected release-metadata exercise calls an external API.
