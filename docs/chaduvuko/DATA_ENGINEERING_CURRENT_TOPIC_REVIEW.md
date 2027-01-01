# Data Engineering current curriculum topic review

This is the current-curriculum review, separate from the historical
`DATA_ENGINEERING_TOPIC_AUDIT.csv`. On December 30, 2026 the curriculum contained
seven phases, 56 live lessons, and 361 advertised tags. A topic disposition
means the cited teaching exists; it does not certify every sentence or any
external integration. Only reviewed lessons are listed below.

## Lesson 01: What is Data? How Computers Store Information

Source: [`what-is-data.tsx`](../../content/data-engineering/what-is-data.tsx).
The following locators are named lesson sections, not keyword-only matches.

| Current advertised tag | Disposition | Teaching evidence and limits |
| --- | --- | --- |
| Bits & bytes | Substantive | Parts 02–04 explain binary place values, the 256 byte patterns, decimal/binary storage units, and representations. “Investigate the bytes behind an order” runs a UTF-8/decimal example. |
| Files vs databases | Substantive | Part 07 compares unindexed files with transactional databases for lookup, coordination, transactions and validation, including file-based systems' possible guarantees. |
| How memory works | Substantive | Part 05 contrasts volatile RAM, persistent storage, illustrative latency, working sets and bounded processing. It is an introductory comparison, not a complete hardware architecture. |
| Why data needs engineers | Substantive | Part 08 discusses workload isolation, event volume, different source formats and conflicting records; Part 09 applies the idea to a fictional startup. |

Review and fixes, December 30, 2026: corrected the CSV description and added a
local quoted-multiline-record example to the runnable workshop; clarified data
versus verified facts, source encodings, exact money and rounding, object-store
performance, point-in-time history, and generated integer limits. Relabeled
uncited company-specific scale figures and the startup as fictional scenarios.
The quick answer and takeaway now distinguish recorded representations from
verified facts. Existing lesson detail and examples were retained.

The DoorDash Q4 2025 total of 903 million orders was checked against its
[February 18, 2026 financial release](https://ir.doordash.com/news/news-details/2026/DoorDash-Releases-Fourth-Quarter-and-Full-Year-2025-Financial-Results/);
the fetched release confirms the quarterly figure, but a separate direct HTTP
request returned 403, so accessibility may depend on the reader's client.
CSV quoting and dialect behavior were checked against
[Python's CSV documentation](https://docs.python.org/3/library/csv.html) and
[RFC 4180](https://www.rfc-editor.org/rfc/rfc4180). Decimal precision and
rounding were checked against
[Python's decimal documentation](https://docs.python.org/3/library/decimal.html).
The lesson's remaining existing Python, Unicode, MDN and SQLite links returned
HTTP 200 on this review.

The 55-minute label is an unmeasured estimate. The workshop uses local Python
only; no cloud object store or provider integration was exercised. The source
review and examples do not establish that all remaining broad claims are
independently verified.

Validation: `npm run validate:de` passed (56 workshops, 46 executable Python
examples including this workshop, and 266 Python syntax blocks); `npm run lint`
passed with three existing warnings in unrelated components. `npm run build`
and its catalog, SEO, lesson-date, quick-results and Data Engineering checks
passed. Local preview and the official lesson page returned the updated lesson
content; Vercel reported the corresponding deployment successful.

## Lesson 02: What is Data Engineering?

Source: [`what-is-data-engineering.tsx`](../../content/data-engineering/what-is-data-engineering.tsx).

| Current advertised tag | Disposition | Teaching evidence and limits |
| --- | --- | --- |
| The role defined | Substantive | Part 01 defines building and maintaining reliable data systems and explains its terms; the workshop turns a finance request into a delivery contract and tests. |
| Day-in-the-life scenario | Substantive | Part 06 follows a fictional junior engineer through pipeline checks, investigation, integration, review and collaboration; schedules and responsibilities vary. |
| Why it exists | Substantive | Parts 01–03 explain source-to-consumer needs, lifecycle activities, quality, operating responsibilities and stakeholder needs. |
| Career paths | Substantive | Part 07 compares illustrative scope across early, independent and senior work and discusses entry from other backgrounds without promising a salary or job outcome. |
| What DEs actually build | Substantive | Part 03 illustrates pipelines, source integrations, data models, diagnosis and tuning; Part 08 applies these activities to a fictional product scenario. |

Review and fixes, December 30, 2026: corrected claims that lifecycle activities
have one universal order, that storage necessarily precedes processing, that
every engineer owns a fixed number of pipelines, and that particular streaming
tools dominate. Clarified that roles and requirements differ by organization.
The live quick answer is currently supplied by `cloud-tracks.ts`, which
overrides the duplicate `data-engineering.ts` entry in the shared registry;
both were aligned, and the latter's monetary example now uses decimal input.
The two entries still exist and future changes must account for precedence.

All eight external links in the lesson returned HTTP 200 on this review.
Shopify's current [GraphQL order documentation](https://shopify.dev/docs/api/admin-graphql/latest/queries/order)
confirms the default 60-day order-access boundary and the need to request
access for older orders; no Shopify, analytics, Airflow or cloud service was
provisioned. The fictional scenario's delivery times are illustrative, not
learner-duration measurements or evidence of provider integration.

Validation: `npm run lint` passed with three existing unrelated warnings;
`npm run build` passed its catalog, SEO, lesson-date, quick-results and
Data Engineering checks (56 workshops, 46 executable examples, 266 syntax
blocks). The local production-build preview returned the updated lesson and
the active quick answer. The Vercel deployment succeeded and the updated text
was verified on the official lesson page. External provider integrations were
not run.

## Lesson 03: How Data Moves Through a Company

Source: [`how-data-moves.tsx`](../../content/data-engineering/how-data-moves.tsx).
The following maps the five current card tags to teaching; it does not certify
every claim or an external integration.

| Current advertised tag | Disposition | Teaching evidence and limits |
| --- | --- | --- |
| Source systems | Substantive | Part 02 compares operational databases, streams, files, APIs, logs and sensors, with source contracts and workload limits. |
| Data in motion | Substantive | Part 03 explains batch, streaming, full and incremental loads, change capture, late changes and recovery. Part 08 compares example paths. |
| Storage layers | Substantive | Parts 04–06 explain landing, illustrative medallion layers and analytical storage; the architecture note contrasts a warehouse-first path. |
| Who uses the data | Substantive | Part 07 discusses analysts, scientists, ML engineers, business teams and applications; actual needs and ownership vary. |
| Fictional data journey | Substantive | Part 01 traces the fictional FreshCart order through a dashboard; Part 10 and the workshop investigate discrepancies. These are illustrative, not deployed provider integrations. |

Review: corrected universal claims about operational sources,
landing-zone acceptance and replay, consumer roles and feature serving; aligned
the quick answer and quiz with conditional recovery and retention. In the
fictional incident, aligned the stated percentage with the dollar amounts,
made the volumes more realistic, added identifier reconciliation before
concluding where records disappeared, and clarified the need for corrected
historical data before backfill. All eleven external reference URLs returned
HTTP 200 when checked. Link availability does not verify every technical claim.
The follow-up review corrected the incident's attribution: an upstream tagging
defect interacts with the Silver filter, and a reporting discrepancy alone
cannot establish whether actual business performance changed. It also corrected
blanket claims about API and log behavior and added a SQLite-tested SQL
identifier-reconciliation fixture to the workshop.

Validation for this partial batch: `npm run validate:de` passed (56 workshops,
46 executable Python examples, 266 syntax blocks). `npm run lint` passed with
three existing unrelated warnings. `npm run build` and its catalog, SEO,
lesson-date, quick-results and Data Engineering checks passed. The local
production-build preview returned the revised lesson and quick-answer text.
The first correction batch was deployed successfully and its revised text was
seen on the official lesson page. These checks do not verify external platforms.

## Lesson 04: The Data Engineering Ecosystem

Source: [`de-ecosystem.tsx`](../../content/data-engineering/de-ecosystem.tsx).

| Current advertised tag | Disposition | Teaching evidence and limits |
| --- | --- | --- |
| Ingestion tools | Substantive | Part 03, category 3 compares managed connectors and custom ingestion, including source support, maintenance and cost. |
| Storage tools | Substantive | Part 03, categories 5–7 distinguish object storage, table formats and warehouses, including configuration and retention limitations. |
| Processing tools | Substantive | Part 03, category 8 compares Spark, dbt, Pandas, Flink and query engines; dbt submits work to supported platforms rather than being the engine. |
| Orchestration tools | Substantive | Part 03, category 9 explains dependencies and failure handling; interview Q4 compares an orchestrator with a scheduler and the responsibilities left to operators. |
| Serving tools | Substantive | Part 03, category 10 maps BI, APIs and ML consumption to access, freshness and contract requirements. |

Review: corrected claims that category knowledge alone satisfies named-tool
hiring requirements or makes every tool quick to learn, that Python/SQL appear
in every stack, that source systems are never built by data engineers, that
orchestration removes all manual work, and that large-scale teams must use a
specific collection of tools. Distinguished configurable cron-based
observability and backfill from built-in orchestrator capabilities. The
workshop now includes a SQLite-tested duplicate-key query; the active quick
answer includes serving and distinguishes Airflow task execution from storage.
All 17 referenced external URLs and the Kafka, dbt and Snowflake tutorial
links returned HTTP 200 on review. Official dbt Python model documentation
confirms platform-specific support; BigQuery's pricing page confirms the
on-demand free query allowance as of this review, subject to its terms and
other charges. Shopify's cited 2021 case study confirms the historical
65,000 average and 100,000 peak change records per second for a subset of
tables. These references do not validate every product claim or imply a
current provider integration was exercised.

Validation for the lesson 03 follow-up and lesson 04: both new SQL fixtures
were executed against local SQLite and returned their documented results.
`npm run validate:de` passed (56 workshops, 46 executable Python examples,
266 syntax blocks). `npm run lint` passed with three existing unrelated
warnings; `npm run build` passed its catalog, SEO, lesson-date, quick-results
and Data Engineering checks. No external provider integration or PostgreSQL
execution was performed. The follow-up deployment succeeded, and both SQL
exercises were visible on the official lesson pages.

## Lesson 05: Data Engineer vs Analyst vs Scientist vs ML Engineer

Source: [`de-vs-other-roles.tsx`](../../content/data-engineering/de-vs-other-roles.tsx).

| Current advertised tag | Disposition | Teaching evidence and limits |
| --- | --- | --- |
| Data engineer vs data analyst | Substantive | Parts 02–03 compare pipelines and analysis while recognizing that both roles can model data and investigate quality. |
| Data engineer vs data scientist | Substantive | Parts 02 and 04, plus interview Q1 and Q3, compare reliable data systems with modeling and data preparation, including shared ownership. |
| Data engineer vs ML engineer | Substantive | Parts 02 and 05 compare analytical and ML-serving pipelines without using freshness as a fixed role boundary. |
| Who works with whom | Substantive | Parts 06 and 09 illustrate handoffs; the incident workshop assigns evidence collection to owners while allowing roles to be combined. |
| Which role to target | Substantive | Part 08 provides interest questions, alternative learning paths and a project-based comparison; timelines are illustrations, not hiring promises. |

Review: changed an unsupported claim that one career route is universally
most accessible and expanded the self-assessment into a concrete project
comparison. Corrected the workshop's unit-conversion example: a duration in
milliseconds interpreted as seconds is 1,000 times too large, with an explicit
120-second fixture. Updated the quick-answer label to include all four roles
and clarified that pipeline ownership varies. Replaced an AWS least-privilege
link that returned 404 with the accessible official IAM best-practices page.
The Microsoft certification page confirms the Azure Data Engineer credential
retired March 31, 2025. All other checked references returned HTTP 200 except
the BLS Seattle page, which returned HTTP 403 to the reviewing client; its
availability to other readers is unverified. Existing title-specific salary
illustrations lack a source and date and are explicitly marked unverified,
not evidence of current offers. Study durations are unmeasured illustrations.

Validation: the duration conversion fixture was checked locally; `npm run
validate:de`, `npm run lint`, and `npm run build` passed, with three existing
unrelated lint warnings. The local production-build preview showed the revised
exercise, quick answer and AWS reference. The deployment succeeded and the
revised lesson text was visible on the official site. External ML systems were
not run.

## Lesson 06: Researching the US Data Engineering Job Market

Source: [`de-usa-job-market.tsx`](../../content/data-engineering/de-usa-job-market.tsx).

| Current advertised tag | Disposition | Teaching evidence and limits |
| --- | --- | --- |
| Compensation research | Substantive | Part 02 separates base, bonus, equity and missing data; Part 08 practices comparing written offer terms without treating a small sample as a benchmark. |
| Employer vacancy research | Substantive | Part 03 provides a dated employer-posting evidence log and checks for role, location, status and ownership; named employers are research leads, not verified openings. |
| Posting-sample design | Substantive | Parts 03–04 and the workshop define collection scope, unique postings, dates, source links, coding and missing fields. |
| Skill-demand measurement | Substantive | Part 04 distinguishes required, preferred and not-mentioned skills and calculates a fictional sample proportion without generalizing it to the market. |
| Breaking in from non-CS | Substantive | Parts 05–06 and 09 cover alternative learning routes, honest portfolio evidence, job requirements and a clearly fictional transition. No outcome is guaranteed. |

Review: added a worked sample and offline SQL exercise for denominators and
missing salary disclosures, with a SQLite check of the expected result.
Aligned the course-card estimate with the lesson's 75-minute label; neither
estimate is based on measured learner durations. The December 26 DoorDash
posting observation is retained with its source and date, but a direct
December 30 check returned HTTP 403; current availability and terms could not
be verified and it is not represented as a live opening. The BLS link also
returned 403 to the reviewing client; other checked external references
returned HTTP 200. No current market survey, live employer interview or
external integration was conducted. Unsourced historical figures remain
explicitly labeled as illustrative rather than current market evidence.

Validation: the offline posting fixture produced the documented `4, 1, 2`
result in SQLite. `npm run validate:de`, `npm run lint`, and `npm run build`
passed, with three existing unrelated lint warnings. Local production preview
showed the revised lesson and aligned course-card estimate. The deployment
succeeded and the updated lesson was visible on the official site. No
PostgreSQL execution was performed.

## Lesson 07: Structured, Semi-Structured and Unstructured Data

Source: [`data-types-structured.tsx`](../../content/data-engineering/data-types-structured.tsx).

| Current advertised tag | Disposition | Teaching evidence and limits |
| --- | --- | --- |
| Structured (tables) | Substantive | Part 02 compares schema-enforced tables and CSV, including type and row validation; classifications describe modeling rather than exclusive storage technologies. |
| Semi-structured (JSON/XML) | Substantive | Part 03 covers nested JSON, optional values and XML; interview Q2 and the workshop address missing, null and invalid nested fields. |
| Unstructured (images/text) | Substantive | Part 04 covers images, audio, text and documents, metadata and processing trade-offs; the interview includes a review-processing design. |
| Storage implications | Substantive | Part 06 compares storage and query decisions; the workshop addresses grain, array expansion and revenue fan-out. Platform support and performance vary. |

Review: distinguished an explicitly nullable field from an unexpected type,
and absence of a promo field from an established business meaning. Corrected
the OCR mistake to require quality evaluation rather than treating a confidence
score as proof, and made schema monitoring proportional to source and risk.
Added data-minimization, approval, retention and access considerations before
sending customer reviews to an external model, and distinguished score
correlation from evaluation against representative labels. The quick quiz now
recognizes that classification and schema enforcement can overlap.

All eight official reference URLs returned HTTP 200 on review. The linked
DoorDash case study returned HTTP 403 to this client; its contents and current
availability were not independently verified in this review. The company
scenarios are illustrative, not verified internal architectures. The model
pipeline is a design, not an exercised external API integration.

Validation: `npm run validate:de`, `npm run lint`, and `npm run build` passed,
with three existing unrelated lint warnings. The local production preview
showed the external-processing safeguards, OCR correction and revised quick
quiz. No external model or provider integration was exercised.
The deployment succeeded and the revised content was visible on the official
lesson page.

## Lesson 08: Data Formats — CSV, JSON, Parquet, Avro, ORC

Source: [`data-formats.tsx`](../../content/data-engineering/data-formats.tsx).

| Current advertised tag | Disposition | Teaching evidence and limits |
| --- | --- | --- |
| CSV internals | Substantive | Part 02 explains record boundaries, quoting, text and types; the Python workshop parses a multiline record. |
| JSON & nesting | Substantive | Part 03 covers JSON and line-oriented framing; the preceding data-types lesson develops nested-object handling. |
| Parquet columnar | Substantive | Part 04 explains row groups, projection, statistics, encoding and reader-dependent pruning; the workshop illustrates min/max decisions. |
| Avro & schema evolution | Substantive | Part 05 explains writer/reader schema resolution and compatibility directions, with default and removal examples. Registry behavior depends on configuration. |
| ORC for Hive | Substantive | Part 06 compares ORC with Parquet and distinguishes Hive ACID from the file format. |
| Format selection and trade-offs | Substantive | Parts 07–09 compare capabilities, costs and a fictional migration; the workshop asks learners to select formats and test compatibility. Size and cost figures are hypothetical. |

Review: clarified that JSON Lines can contain any JSON value when a contract
allows it, and that an Avro nullable union does not itself supply a default or
make writer fields optional. Removed an unsupported implication that Parquet
is generally superior to Avro, qualified CSV scan behavior and corrected an
overconfident diagnosis of Spark schema-inference errors.

The nine other linked documentation and pricing URLs returned HTTP 200 on
review. The DoorDash article returned HTTP 403 to this client, so its contents
and availability could not be independently verified. The workshop uses local
Python; actual Parquet, ORC, Avro, Spark, Athena and registry integration has
not been executed. The 60-minute label is an unmeasured estimate.

Validation: `npm run validate:de`, `npm run lint`, and `npm run build` passed,
with three existing unrelated lint warnings. Local production preview showed
the revised Avro defaults, JSON Lines and Spark diagnostic explanations. This
does not validate actual provider or format-library integration.
The revised Avro explanation was also visible on the official lesson page.

## Lesson 09: Databases — What They Are and How They Work Internally

Source: [`databases-internals.tsx`](../../content/data-engineering/databases-internals.tsx).

| Current advertised tag | Disposition | Teaching evidence and limits |
| --- | --- | --- |
| Storage engines | Substantive | Part 02 contrasts heap/B-tree and LSM designs, including compaction and workload trade-offs. |
| B-tree indexes | Substantive | Part 03 covers tree navigation, composite and other indexes, plan selection and write costs. The SQLite workshop observes an index plan. |
| Buffer pool | Substantive | Part 04 explains shared buffers, operating-system caching, eviction and interpretation of cumulative table-heap metrics. |
| WAL & durability | Substantive | Part 05 and interview Q2 explain PostgreSQL WAL ordering, synchronous commit, crash recovery, replication and CDC; durability depends on configuration and storage. |
| How reads & writes work | Substantive | Parts 02–07 cover access paths, MVCC, locks and query plans, including a disposable PostgreSQL locking lab. |

Review: corrected the claim that PostgreSQL writers create versions without
locking old rows, and distinguished database atomicity from correct business
logic, savepoint handling and external side effects. The quick answer now
limits logarithmic navigation to B-trees and explains the additional matching
and data-access work; recovery guidance explicitly includes backups.

All eight cited SQLite, PostgreSQL and Debezium documentation URLs returned
HTTP 200 on review. The optional two-session PostgreSQL lab and CDC/replication
integrations were not executed in this review. The 65-minute label is an
unmeasured estimate.

Validation: `npm run validate:de`, `npm run lint`, and `npm run build` passed,
with three existing unrelated lint warnings. The local production preview
showed the revised locking, atomicity and B-tree explanations.
The revised locking explanation was visible on the official lesson page.

## Lesson 10: SQL vs NoSQL — The Real Difference

Source: [`sql-vs-nosql.tsx`](../../content/data-engineering/sql-vs-nosql.tsx).

| Current advertised tag | Disposition | Teaching evidence and limits |
| --- | --- | --- |
| Relational model | Substantive | Part 02 covers relations, joins, schema, constraints and normalization, including variable-data alternatives. |
| Document stores | Substantive | Part 03 compares embedding and references, indexing, validation and MongoDB transactions. |
| Key-value stores | Substantive | Part 03 explains key access and Redis data structures, expiry, persistence and recovery trade-offs. |
| Column-family stores | Substantive | Part 03 demonstrates Cassandra partition and clustering keys, query patterns, duplication and alternative access paths. |
| Workload-led database selection | Substantive | Part 05 and the workshop compare access patterns, consistency, scale and operational requirements; Part 07 is a fictional case study. |

Review: fixed the quick answer's incorrect categorical claim that Redis cannot
be a primary store and qualified its other database-family claims. Replaced an
example that could reset a rate-limit counter per request with an atomic
increment-and-initial-expiry script following the Redis documentation, explained
the fixed-window and operational limits, and removed an unsupported latency
target. Corrected DynamoDB's classification, qualified the Cassandra dashboard
answer and clarified that transactions alone do not ensure correct business
logic or external side effects. The quick example is now valid JSON.

The eight official references in the workshop and the Redis INCR documentation
returned HTTP 200 on review. The local replay example is a simulation, not a
Redis, MongoDB, Cassandra or cloud integration. The Redis script's actual
execution, concurrency and failover behavior have not been tested here. The
55-minute label is an unmeasured estimate.

Validation: `npm run validate:de`, `npm run lint`, and `npm run build` passed,
with three existing unrelated lint warnings. The local production preview
showed the revised fixed-window explanation and quick answer; it did not
execute the Redis script.
The deployment succeeded and the revised counter explanation appeared on the
official lesson page.

## Lesson 11: Data Warehouse vs Data Lake vs Lakehouse

Source: [`warehouse-lake-lakehouse.tsx`](../../content/data-engineering/warehouse-lake-lakehouse.tsx).

| Current advertised tag | Disposition | Teaching evidence and limits |
| --- | --- | --- |
| Warehouse design | Substantive | Part 02 discusses analytical access, modeling, typed schemas, constraints and cost; products differ. |
| Data lake design | Substantive | Part 03 covers object storage, schema-on-read, governance, publication and data quality. |
| Lakehouse evolution | Substantive | Part 04 explains table metadata, snapshots, maintenance and differences among Delta, Iceberg and Hudi; the workshop separates table and storage layers. |
| Cost vs flexibility | Substantive | Parts 05 and 08 and interview Q5 compare workload and cost trade-offs; the figures are hypothetical, not provider quotes. |
| Choosing the right one | Substantive | Parts 06–07 and the workshop assess architecture against workload, security, team and operational requirements. |

Review: qualified overly broad claims about warehouse layouts, schema
enforcement, JSON scans and lakehouse maintenance. Corrected the SQL example
to qualify the order timestamp. The quick answer no longer assumes warehouse
cost, lakehouse single-copy architecture, universal governance or identical
metadata structures across table formats. Added official Delta, Iceberg,
Hudi, Snowflake and Redshift references; all five URLs returned HTTP 200.
The retention exercise is conceptual: no cloud warehouse or table format was
provisioned. The 55-minute label is an unmeasured estimate.

Validation: `npm run validate:de`, `npm run lint`, and `npm run build` passed,
with three existing unrelated lint warnings. The local production preview
showed the revised constraints, shared-table caveat and official references.
The deployment succeeded and the revised quick answer appeared on the official
lesson page.

## Lesson 12: Schemas, Tables, Keys and Indexes

Source: [`schemas-tables-keys.tsx`](../../content/data-engineering/schemas-tables-keys.tsx).

| Current advertised tag | Disposition | Teaching evidence and limits |
| --- | --- | --- |
| What a schema is | Substantive | Part 02 distinguishes database namespaces, table definitions and record schemas, using PostgreSQL examples. |
| Primary & foreign keys | Substantive | Part 04 explains primary, natural, surrogate, composite and foreign keys, including enforcement differences; the SQLite workshop tests tenant-scoped keys. |
| Indexes explained | Substantive | The overview connects indexes to the detailed B-tree and query-plan teaching in lesson 09; index behavior varies by engine and workload. |
| Constraints | Substantive | Part 05 covers common constraints, nullable checks, deferrable enforcement and warehouse limitations; the optional PostgreSQL lab illustrates NULL behavior. |
| Schema design patterns | Substantive | Parts 06–07 cover normalization, audit fields, soft deletion and schema versioning; the workshop addresses grain and safe replay. |

Review: qualified normalization summaries to acknowledge candidate keys and
prime attributes, removed the blanket claim that arrays require a separate
table and clarified that duplicate keys cause fan-out for matching joins.
Corrected the warehouse exercise to describe a read-only validation query.
The quick answer no longer assumes all tables have keys, FKs or indexes, or
that a decimal representation needs no rounding policy.

All four PostgreSQL, Snowflake and BigQuery reference links returned HTTP 200.
The executable workshop uses SQLite; the optional PostgreSQL lab and warehouse
constraints were not exercised in this review. The 50-minute label is an
unmeasured estimate.

Validation: `npm run validate:de`, `npm run lint`, and `npm run build` passed,
with three existing unrelated lint warnings. The local production preview
showed the revised normalization, validation-query and quick-answer text.
Vercel reported deployment successful and the official lesson page contained
the revised candidate-key and validation-query explanations.

## Lesson 13: ACID Properties and Transactions

Source: [`acid-transactions.tsx`](../../content/data-engineering/acid-transactions.tsx).

| Current advertised tag | Disposition | Teaching evidence and limits |
| --- | --- | --- |
| Atomicity | Substantive | Part 02 explains commit, rollback and transaction boundaries; the SQLite workshop demonstrates a failed transfer and retry. |
| Consistency | Substantive | Part 03 discusses constraints and business invariants, including their dependence on application logic. |
| Isolation | Substantive | Part 04 compares concurrency anomalies and isolation levels; actual guarantees depend on the database. |
| Durability | Substantive | Part 05 describes PostgreSQL WAL and configuration, failure models and recovery limitations. |
| Transactions in practice | Substantive | Part 06 covers explicit transactions, savepoints, driver behavior and scope. The optional PostgreSQL lab illustrates a checkpoint transaction. |
| What breaks without ACID | Substantive | Parts 01 and 09, the interview questions and the workshop discuss partial writes, duplicate retries and reconciliation. The incident is illustrative. |

Review: corrected the isolation introduction and quick answer to acknowledge
dirty reads where allowed and to distinguish PostgreSQL's mapping of READ
UNCOMMITTED. Qualified WAL, rollback, and durability claims in the quick
answer. The savepoint example now warns against committing a confirmed order
without required inventory; the bulk-update example uses a scoped predicate,
checks actual affected IDs and explains concurrent changes and external side
effects. Clarified that a psycopg2 connection context does not close the
connection. Six official reference URLs returned HTTP 200 on review.

Validation: `npm run validate:de`, `npm run lint`, and `npm run build` passed,
with three existing unrelated lint warnings. The local production preview
contained the updated savepoint, isolation, bulk-update and psycopg2 guidance.
SQLite examples execute locally; PostgreSQL, psycopg2, BigQuery and DynamoDB
integrations and concurrency were not exercised. The 50-minute label is an
unmeasured estimate. Vercel reported deployment successful and the official
lesson page contained the revised savepoint and isolation guidance.

## Lesson 14: Python for Data Engineering

Source: [`python-for-de.tsx`](../../content/data-engineering/python-for-de.tsx).

| Current advertised tag | Disposition | Teaching evidence and limits |
| --- | --- | --- |
| File I/O at scale | Substantive | Part 02 covers chunked CSV reads, columnar projection, remote streaming and memory limits; the cloud example is not exercised. |
| REST API calls | Substantive | Part 03 covers authentication, cursor pagination and rate-limit responses. The endpoint and output are fictional. |
| Error handling & retries | Substantive | Part 04 classifies errors, shows bounded retries with jitter and discusses quarantine and recovery. |
| Logging patterns | Substantive | Part 05 builds a structured formatter and discusses severity, collection and privacy. |
| Generators | Substantive | Part 06 compares lazy and eager processing, then chains validation, transformation and bounded batches. |
| Writing testable code | Substantive | Part 08 separates transformation from I/O and provides unit and mocked API examples; the workshop executes a local pure transformation. |

Review: fixed the live quick answer's claim that chunking guarantees constant
memory and replaced its binary-float money example with Decimal. Aligned the
duplicate quick entry. Added a page cap and repeated-cursor detection to the
pagination example, and a per-delay wait budget to the HTTP 429 example.
Qualified broad file-processing claims, made the fictional scenario explicit,
and corrected advice suggesting that logging alone is sufficient recovery.
Seven referenced documentation URLs returned HTTP 200.

Validation: `npm run validate:de`, `npm run lint`, and `npm run build` passed,
with three existing unrelated lint warnings. The local production preview
contained the updated examples and active quick answer. An offline mock test of
the exact pagination and retry snippets covered successful pagination, repeated
cursors, the page cap and excessive Retry-After; the host's Python 3.9 needed
postponed annotation evaluation for these Python 3.10+ snippets. The workshop
uses local Python. No live API, cloud storage, PostgreSQL, Pydantic or
provider-specific integration was exercised; the retry example's per-delay
budget and request timeout are not an end-to-end deadline. The 80-minute
label is an unmeasured estimate. Vercel reported deployment successful and
the revised pagination, retry and quick-answer content appeared on the official
lesson page.

## Lesson 15: SQL for Data Engineers — Beyond the Basics

Source: [`sql-for-de.tsx`](../../content/data-engineering/sql-for-de.tsx).

| Current advertised tag | Disposition | Teaching evidence and limits |
| --- | --- | --- |
| Window functions | Substantive | Part 02 covers ranking, LAG, LEAD, frames and distributions; examples use PostgreSQL unless labeled otherwise. |
| Complex CTEs | Substantive | Part 03 develops a multi-stage customer query and recursive hierarchy; the later fictional model combines several CTEs. |
| Deduplication | Substantive | Part 04 and the local SQLite workshop explain business keys, meaningful ordering, ties, versions and deletion events. |
| Running totals | Substantive | Part 02 and the revenue model demonstrate cumulative and month-to-date window sums. |
| Moving averages | Substantive | Part 02 explains row and range frames, missing dates and calendar spines; the revenue model computes an observed-row average. |
| Interview patterns | Substantive | The interview section covers windows, deterministic deduplication, SCD2, NULL handling and set operations; actual interviews vary. |

Review: corrected percentage calculations to use numeric arithmetic for integer
inputs, labeled the moving average as observed rows rather than calendar days,
and described ordering ties. Cast the recursive path anchor to text to match
the concatenation result, clarified BigQuery temporal input types and corrected
blanket UNION performance claims. Both quick-answer entries now acknowledge
meaningful deterministic ordering and appropriate LAG/LEAD defaults. Eight
official PostgreSQL, Snowflake and BigQuery reference URLs returned HTTP 200.

Validation: `npm run validate:de`, `npm run lint`, and `npm run build` passed,
with three existing unrelated lint warnings. The local production preview
contained the updated window, recursive CTE, BigQuery and quick-answer text.
The SQLite workshop executes locally; the PostgreSQL, Snowflake, BigQuery and
dbt examples were not executed against those engines. Link availability and
syntax checks do not establish provider behavior. The 80-minute label is an
unmeasured estimate. Vercel reported deployment successful and the official
lesson page contained the revised window, BigQuery and quick-answer content.

## Lesson 16: Linux and Shell Scripting for Data Engineers

Source: [`linux-shell.tsx`](../../content/data-engineering/linux-shell.tsx).

| Current advertised tag | Disposition | Teaching evidence and limits |
| --- | --- | --- |
| File system navigation | Substantive | Part 02 introduces paths, listings, find, file inspection and disk usage. |
| grep / awk / sed | Substantive | Parts 04–06 introduce searching, text extraction and substitution, with explicit limitations for quoted CSV. |
| Bash scripting | Substantive | Parts 10–13 cover variables, conditions, retries, functions, error handling and an illustrative pipeline wrapper. |
| Cron jobs | Substantive | Parts 09 and 12 explain schedules, environment differences, output and diagnosis. |
| Log processing | Substantive | Parts 04 and 06 show search and aggregation; the fictional incident uses logs alongside process and disk checks. |
| SSH & remote access | Substantive | Part 08 discusses authorized SSH, key and host fingerprint verification, scp and rsync. Remote hosts were not accessed. |

Review: changed the grep example to distinguish no match from operational
failure and noted the limitations of quiet mode. Clarified access, scheduling,
deletion and signal-handling advice, corrected the quick answer's CSV and
permissions generalizations, and replaced a broken GNU find link with an
accessible manual page. Four other lesson reference URLs returned HTTP 200;
the GNU site later timed out, so its availability was not established.

Validation: `npm run validate:de`, `npm run lint`, and `npm run build` passed,
with three existing unrelated lint warnings. An offline test of the actual
grep example covered match, no match and a missing-file error; the local
production preview showed the updated guidance and active quick answer.
No SSH, cron, S3, or shared production host was used. The 70-minute label is
an unmeasured estimate. Vercel reported deployment successful and the official
lesson page contained the revised log-search, quick-answer and reference text.

## Lesson 17: Git and Version Control for Data Projects

Source: [`git-for-data.tsx`](../../content/data-engineering/git-for-data.tsx).

| Current advertised tag | Disposition | Teaching evidence and limits |
| --- | --- | --- |
| Branching strategies | Substantive | Part 03 compares GitHub Flow, trunk-based development and Git Flow; branch protection depends on configuration. |
| git-lfs for data | Substantive | Part 05 explains LFS pointers, tracking, history and cost; sensitive data still needs controlled storage. |
| .gitignore patterns | Substantive | Part 04 explains ignore rules, tracked files, fixture exceptions and response to exposed credentials. |
| Pre-commit hooks | Substantive | Part 04 demonstrates a secret-scanning hook and explains bypass and server-side coverage limitations. |
| PR workflows | Substantive | Parts 06, 07 and 09 cover review, testing, environment isolation and data-project collaboration. |

Review: changed the illustrative secret-bearing warehouse CI workflow to manual
dispatch with an explicitly configured reviewed environment, and clarified that
same-repository PR code can be untrusted. Corrected misleading automatic-rebase
advice after a rejected push and qualified the quick answer's claims about
checks, synthetic fixtures and reverts. The seven official reference URLs
returned HTTP 200 on review.

Validation: `npm run validate:de`, `npm run lint`, and `npm run build` passed,
with three existing unrelated lint warnings. The three combined CI-example
snippets parsed as YAML, including the reviewed environment and six steps;
the local production preview contained the revised guidance and quick answer.
No GitHub Actions workflow, environment approval, pre-commit hook, Snowflake,
dbt or Git LFS service was executed. The 55-minute label is an unmeasured
estimate. Vercel reported deployment successful and the official lesson page
showed the revised CI and revert guidance.

## Lesson 18: Working with APIs

Source: [`working-with-apis.tsx`](../../content/data-engineering/working-with-apis.tsx).

| Current advertised tag | Disposition | Teaching evidence and limits |
| --- | --- | --- |
| REST fundamentals | Substantive | Part 02 covers requests, methods, responses, status handling and REST versus GraphQL and gRPC. Provider behavior must be checked separately. |
| Pagination patterns | Substantive | Part 04 demonstrates offset, cursor and next-URL approaches, bounded requests, loop detection, trusted origins and replay limitations. |
| OAuth 2.0 | Substantive | Part 03 explains client credentials, authorization code, token expiry and secret handling; examples do not establish provider integration. |
| Rate limiting & backoff | Substantive | Part 05 implements Retry-After handling and a per-process token bucket; Part 08 adds bounded retries and jitter. Shared quotas require coordination. |
| Checkpointing | Substantive | Part 04 implements a persistent page checkpoint atomically with local SQLite writes; Part 08 and the workshop explain durable boundaries and replay. The assembled fictional pipeline separately restarts a fixed interval rather than persisting a page checkpoint. |
| Webhooks | Substantive | Part 06 discusses authentication, durable receipt, duplicate handling, replay and reconciliation; provider delivery was not exercised. |

Review: bounded all four pagination examples, explicitly fail incomplete runs,
detect repeated cursors before yielding their pages, and explain short-page and
provider consistency assumptions. Corrected status, OAuth, token-bucket,
logging and quick-answer overstatements. The assembled example now closes its
connection, records only failure types in its minimal local file, reports
rejected records as incomplete, and distinguishes that file from replayable
quarantine. Added a runnable SQLite page-checkpoint fixture and recovery
guidance. The vendor endpoint and response are fictional.

Validation: `npm run validate:de`, `npm run lint`, and `npm run build` passed,
with three existing unrelated lint warnings. Offline tests extracted the actual
four pagination snippets and checked normal completion, invalid caps, page
limits and repeated cursors where applicable. The local SQLite fixture was
tested for page-cap resume, rollback on both page and checkpoint write failure,
completion and rerun. The production preview showed the new checkpoint, limit,
rate and quick-answer guidance. The three official reference links returned
HTTP 200. No live API, OAuth provider, PostgreSQL, distributed
limiter or webhook integration was exercised; the 75-minute label is an
unmeasured estimate. The local checkpoint is not a verified capability of the
assembled example or a distributed integration. Vercel reported deployment
successful and the updated checkpoint practice appeared on the official page.

## Lesson 19: Working with Files at Scale

Source: [`files-at-scale.tsx`](../../content/data-engineering/files-at-scale.tsx).

| Current advertised tag | Disposition | Teaching evidence and limits |
| --- | --- | --- |
| Hive-style partitioning | Substantive | Part 03 covers directory layouts, query predicates, workload-led key choice and pruning; plans and catalog behavior depend on the engine. |
| Compression tradeoffs | Substantive | Part 04 compares codecs, container-level splitting, compatibility and benchmarks; ratios and timings are illustrative. |
| Small file problem | Substantive | Part 05 and the workshop estimate object growth and explain safe staged or table-aware compaction. |
| File size optimisation | Substantive | Parts 05–06 cover sizing estimates, metadata, row groups and workload-based calibration; sizes are not guarantees. |
| Schema evolution | Substantive | The schema evolution section covers additive changes, reader compatibility, Delta-specific merge and expand-and-contract; the workshop includes a review exercise. |

Review: fixed a reproduced nullable-integer conversion that silently rounded
large IDs, using exact string-to-int64 parsing and range validation. Replaced
unsafe coercion advice, qualified codec splitting and partition-pruning claims,
corrected the hypothetical scenario's inconsistent average file size and
partition arithmetic, and bounded the inventory example with an offline
fixture and an explicit incomplete-inventory failure. The quick answer now
reflects workload and engine dependencies.

Validation: `npm run validate:de`, `npm run lint` and `npm run build` passed,
with three existing unrelated lint warnings. The local production preview
showed the ID guidance, offline inventory fixture, schema exercise and quick
answer. The actual conversion snippet was tested locally with
large and nullable IDs, integer bounds and invalid input; the inventory helper
was tested with an offline mock for the exact limit, over-limit, empty input and
invalid limit. The lesson's four external references and the S3 listing API
reference returned HTTP 200. No Spark, PyArrow, S3, Athena, Delta, Terraform or
other provider integration was exercised; the 65-minute label is an unmeasured
estimate. Vercel reported deployment successful and the official lesson page
showed the revised ID guidance, inventory fixture and schema exercise.

## Lesson 20: What is a Data Pipeline?

Source: [`what-is-a-pipeline.tsx`](../../content/data-engineering/what-is-a-pipeline.tsx).

| Current advertised tag | Disposition | Teaching evidence and limits |
| --- | --- | --- |
| Pipeline anatomy | Substantive | Parts 01–02 identify sources, extraction, transformation, sinks, orchestration and monitoring; the workshop defines stage contracts. |
| Stages explained | Substantive | Part 02 demonstrates full and incremental extraction and compares replace, append and upsert; Part 08 stages example output. |
| Design principles | Substantive | Part 03 covers eight principles, including idempotency, checkpoints, quality, isolation and atomicity. |
| What makes a good pipeline | Substantive | Parts 06–08 discuss failures, metrics, code structure, staging and explicit publication; examples need provider-specific implementations. |
| Common anti-patterns | Substantive | Misconceptions, the fictional pipeline audit, mistakes and error library cover silent filtering, replacement, missing metrics and unsafe reruns. |

Review: corrected the quick answer's watermark and upsert generalizations,
added a bounded, runnable SQL fixture, clarified that task failure does not
imply atomic external writes, and removed raw records from the example's local
rejection log. The example fails incomplete runs; a replayable quarantine
still requires an approved durable implementation.

## Lesson 21: Batch vs Streaming vs Micro-Batch

Source: [`batch-vs-streaming.tsx`](../../content/data-engineering/batch-vs-streaming.tsx).

| Current advertised tag | Disposition | Teaching evidence and limits |
| --- | --- | --- |
| Batch processing | Substantive | Part 02 explains bounded input, schedules, corrections and recovery; triggers need not be scheduled. |
| Streaming processing | Substantive | Part 03 covers event time, windows, watermarks, consumer offsets and a Spark/Delta example. |
| Micro-batch | Substantive | Part 04 compares trigger-based processing and persistent state; the workshop examines checkpoint recovery. |
| Latency vs throughput | Substantive | Parts 01, 05 and 07 compare workload and freshness trade-offs; the workshop calculates an event-to-visible budget. |
| Choosing the right model | Substantive | Part 07 and the fictional FreshCart scenario compare requirements, recovery, cost and team capabilities. |

Review: corrected the claim that batch must be scheduled, clarified that a
batch with rejects needs a publication policy, and qualified cost, timing and
processing-model generalizations in the lesson and quick answer.

Validation for lessons 20–21: `npm run validate:de`, `npm run lint`, and
`npm run build` passed,
with three existing unrelated lint warnings. An offline test of the actual
pipeline run function confirmed rejected records are not logged, rejected runs
raise and the connection closes. All seven linked official PostgreSQL, Airflow,
Spark, Delta and Kafka references returned HTTP 200. No external database,
object store, broker, Spark, Delta or scheduler integration was exercised.
The local production preview rendered the rejection-log and task atomicity
guidance, as well as batch trigger and rejection-policy guidance. The 65- and
55-minute labels are unmeasured estimates. Vercel reported success and the
official lesson pages showed the updated rejection-log and batch-trigger text.

## Lesson 22: Streaming Data — What It Is and How It Works

Source: [`streaming-data.tsx`](../../content/data-engineering/streaming-data.tsx).

| Current advertised tag | Disposition | Teaching evidence and limits |
| --- | --- | --- |
| Events & streams | Substantive | Parts 01–02 distinguish bounded scopes, potentially unbounded input, events and correction policies; sources may stop. |
| Producers & consumers | Substantive | Part 04 covers Kafka producers, partitioned topics, consumer groups and independent positions. |
| Offsets, retention and compaction | Substantive | Part 05 and rebuild workshop cover committed positions, offset distance, retention, compaction and archive coverage. |
| Consumer groups and rebalances | Substantive | Part 06 discusses assignments and rebalance protocols; fencing and duplicate handling need the actual client and sink contract. |
| Kafka ISR/acks and transactions | Substantive | Parts 04 and 07 and the acknowledgment exercise distinguish in-sync replicas, `acks=all`, minimum ISR and transaction boundaries. |
| External sink idempotency | Substantive | Part 07 and restart exercise cover atomic database claims and effects, replay and separately handled external side effects. |
| Watermarks and late data | Substantive | Part 08 and state-retention workshop contrast clocks, late corrections and engine-specific watermark and output policies. |
| Event-driven architecture | Substantive | Parts 03 and 10 compare request/event communication and notification, state-transfer and event-sourcing patterns. |

Review: qualified claims about bounded streams, immutable events, latency and
event-driven coupling; corrected the global-order heading and quiz; and
identified the payment and retailer scenarios as illustrative rather than
unverified company architectures. Practical replay, durability, ordering and
recovery caveats remain. Seven linked official references returned HTTP 200,
which does not verify external integrations. `npm run validate:de`, `npm run
lint` and `npm run build` passed; lint reported three existing unrelated
warnings. The local production preview rendered the revised stream definition,
retailer scenario, quiz and ordering heading. No Kafka, Flink, Spark or external
sink integration was exercised; the 55-minute label is an unmeasured estimate.
Vercel reported success and the revised stream definition appeared on the
official lesson page.

## Lesson 23: Message Brokers and Queues — Internal Mechanics

Source: [`message-brokers-queues.tsx`](../../content/data-engineering/message-brokers-queues.tsx).

| Current advertised tag | Disposition | Teaching evidence and limits |
| --- | --- | --- |
| Queues vs topics | Substantive | Part 02 compares competing workers, subscriptions and Kafka groups; the product table distinguishes broker semantics. |
| Ack and visibility timeout | Substantive | Part 02 contrasts manual ack, SQS visibility and other product-specific acknowledgments; the DLQ timeout exercise addresses unconfirmed delivery. |
| RabbitMQ/SQS/Pub/Sub/Service Bus/NATS | Substantive | Part 02 compares distribution, acknowledgments and ordering with official product references; provider integrations were not exercised. |
| Durability and replication | Substantive | Part 04 covers Kafka replicas, ISR, acknowledgments and availability trade-offs; it does not promise survival of every failure. |
| Ordering and requeue behavior | Substantive | Parts 02 and 06 discuss product-specific requeue, partition order, producer retry and consumer completion. |
| Outbox and inbox transactions | Substantive | Inbox/outbox section demonstrates atomic intent, expiring relay leases and atomic database claim/effect; external publication remains separate. |
| DLQ replay | Substantive | Part 08 and the workshop cover confirmed delivery, replay identity, duplicate risk, privacy and subscriber impact. |
| Exactly-once boundaries | Substantive | Part 09 separates Kafka producer sessions, transactions, offsets and external effects; the workshop demonstrates local inbox idempotency. |

Review: fixed an outbox relay claim that could remain stuck after a crash and an
inbox SQL example whose unconditional update could apply duplicate effects.
The outbox now couples event creation to the new payment, uses expiring claims
and fences stale confirmations. The inbox gates the effect on a successful
claim and requires rollback if the account is missing. Qualified assumptions
about broker storage, queue ordering, Avro compatibility and a company example.
The actual PostgreSQL snippets were exercised on an isolated local PostgreSQL
16 instance for duplicate payment, lease expiration and stale confirmation,
duplicate inbox delivery and missing-account rollback. This does not test
concurrent workers, a live broker or an external sink. Eight official reference
links returned HTTP 200; RabbitMQ returned HTTP 403 to the link check, so its
availability was not verified. `npm run validate:de`, `npm run lint`, and
`npm run build` passed; lint reported three existing unrelated warnings. The
first build's unrelated `what-is-data` example timed out during postbuild, but
validation and the full build passed on retry. The local production preview
rendered the corrected lease and inbox checks. The 70-minute label is an
unmeasured estimate. Vercel reported success and the corrected missing-account
rollback guidance appeared on the official lesson page.

## Lesson 24: Stream Processing — Spark Structured Streaming and Flink

Source: [`stream-processing-spark-flink.tsx`](../../content/data-engineering/stream-processing-spark-flink.tsx).

| Current advertised tag | Disposition | Teaching evidence and limits |
| --- | --- | --- |
| Event time | Substantive | Part 02 contrasts event, ingestion and processing clocks and explains time alignment. |
| Windows and watermarks | Substantive | Parts 02–03 and the offline workshop cover tumbling, sliding and session windows, state and watermark progress. |
| Allowed lateness and corrections | Substantive | Part 03 compares Spark thresholds with Flink DataStream allowed lateness and side outputs; the workshop considers output versions. |
| Spark micro-batch and continuous mode | Substantive | Part 04 compares default micro-batch with restricted at-least-once continuous processing. |
| Apache Flink | Substantive | Parts 02–05 show a Flink SQL window shape, event-time progress, idle inputs and checkpoint configuration; no Flink cluster was exercised. |
| Checkpointing and sink guarantees | Substantive | Part 05 and the restart exercise distinguish source progress, state, sink commit and replay-safe output. |

Review: clarified that streaming inputs can be bounded and transformations
stateless, that sliding windows need not overlap, and that calendar alignment
requires explicit timezone and daylight-saving rules. The guided exercise is a
local arithmetic model, not an engine execution. Six linked official references
returned HTTP 200; no Spark, Flink, Kafka or Delta integration was exercised.
The 60-minute label is an unmeasured estimate. Batch validation and deployment
verification: `npm run validate:de`, `npm run lint`, and `npm run build` passed,
with three existing unrelated lint warnings. The first validation attempt timed
out on the broker workshop; a rerun passed. The local production preview
rendered the revised streaming definition and window explanation. Vercel
reported success and the revised heading appeared on the official lesson page.

## Lesson 25: ETL vs ELT — History, Difference, When to Use Each

Source: [`etl-vs-elt.tsx`](../../content/data-engineering/etl-vs-elt.tsx).

| Current advertised tag | Disposition | Teaching evidence and limits |
| --- | --- | --- |
| ETL and ELT fundamentals | Substantive | Parts 01–05 compare transformation placement, historical context and recovery rather than assuming either pattern is superior. |
| Field-level transformation placement | Substantive | Part 06 and the workshop place validation, sensitive fields, timestamps and business rules at explicit boundaries. |
| Governed landing and retention | Substantive | Parts 04, 07 and the workshop explain approved source fidelity, retention, access and replay limits. |
| Hybrid architecture | Substantive | Part 06 presents governed pre-load processing alongside downstream models and contrasts push with pull. |
| Dual-run migration validation | Substantive | Part 08 and the workshop compare aligned inputs, keyed outputs, updates, deletes, business segments and rollback. |

Review: fixed a Snowflake diagram that used PostgreSQL-specific upsert syntax,
qualified the timestamp cursor as an incomplete extraction strategy, and
corrected conflicting claims about GUI lineage, version control and migration
step counts. Six official reference links returned HTTP 200; the UK ICO link
returned HTTP 403 to the link check and remains unverified. No Snowflake, dbt,
connector or cloud integration was executed. The 50-minute label is an
unmeasured estimate. `npm run validate:de`, `npm run lint`, and `npm run build`
passed, with three existing unrelated lint warnings. The local production preview
rendered the corrected merge, extraction warning and lineage comparison.
Vercel reported success and the extraction warning appeared on the official page.

## Lesson 26: Data Ingestion Patterns — Full Load, Incremental, CDC

Source: [`ingestion-patterns.tsx`](../../content/data-engineering/ingestion-patterns.tsx).

| Current advertised tag | Disposition | Teaching evidence and limits |
| --- | --- | --- |
| Full load | Substantive | Part 02 compares transactional reload, staged publication, source impact and PostgreSQL dependency/locking limits. |
| Incremental load | Substantive | Part 03 covers overlap extraction, idempotent writes and checkpoint sequencing; bounded overlap cannot guarantee arbitrary late arrivals. |
| Watermark patterns | Substantive | Part 03 and the workshop discuss cursor ties, commit visibility, hard deletes and a deterministic bounded pagination fixture. |
| CDC overview | Substantive | Part 04 covers PostgreSQL logical decoding, connector configuration, snapshot coordination, replica identity and slot monitoring. |
| Choosing the right pattern | Substantive | Parts 05–06 and the workshop compare source constraints, delete needs, recovery, cost and measurable freshness. |

Review: fixed the extraction log to report the actual overlap bound, corrected
an impossible incident timeline, qualified latency claims, aligned the example
JSON converter configuration with the consumer's expected payload, and linked
the actual Debezium tombstone documentation. An offline mock exercised the
actual extraction function's query parameters and log output. Nine official
references returned HTTP 200; no Debezium, Kafka, PostgreSQL source, cloud or
destination integration was executed. The 65-minute label is an unmeasured
estimate. `npm run validate:de`, `npm run lint`, and `npm run build` passed,
with three existing unrelated lint warnings. The local production preview
rendered the corrected bound, converter configuration, incident time and
reference. Vercel reported deployment successful; the official lesson page
showed the corrected overlap label and extraction log.

## Lesson 27: Change Data Capture — How It Works Under the Hood

Source: [`change-data-capture.tsx`](../../content/data-engineering/change-data-capture.tsx).

| Current advertised tag | Disposition | Teaching evidence and limits |
| --- | --- | --- |
| Log-based CDC | Substantive | Parts 02–03 explain PostgreSQL logical decoding, connector state, snapshot coordination and source limits. |
| Trigger-based CDC | Substantive | CDC alternatives section shows a PostgreSQL audit trigger and explains transactional capture, write overhead and retention. |
| Query-based CDC | Substantive | CDC alternatives section covers overlap and cursor constraints, hard deletes and the difference from a log. |
| Transaction logs | Substantive | Part 02 covers WAL, LSN, logical slots, replica identity and recovery boundaries. |
| Production gotchas | Substantive | Parts 06–10 and the workshop cover ordering, schema evolution, retention, recovery, deletion markers and external sink effects. |

Review: corrected where PostgreSQL logical decoding runs, aligned illustrative
timestamps, checked per-partition consumer commit results, and corrected the
replication-lag runbook so downstream lag is not mistaken for slot lag. The
health check now surfaces HTTP errors, missing connectors and null restart
positions. An offline mock exercised those actual health-check failure paths.
Thirteen linked references returned HTTP 200; EUR-Lex returned HTTP 202 to the
link check, so its body was not verified by that check. No broker, connector,
registry, Delta, cloud or legal-compliance integration was tested. Batch
validation: `npm run validate:de` passed (56 workshops, 46 executable Python
examples and 268 syntax-checked Python blocks); `npm run lint` passed with three
existing unrelated warnings. The build generated its pages and passed catalog,
SEO and lesson-date checks, but its quick-results postbuild check timed out on
an unrelated Python example. Two retries timed out on other examples; a third
retry passed, followed by a passing Data Engineering validation. A subsequent
full `npm run build` passed all postbuild checks. The local
production preview showed the corrected decoding explanation, health check and
lag guidance. Commit `0b28896` was pushed to main; Vercel reported success,
and the official lesson page displayed the corrected decoding explanation and
missing-connector check.

## Lesson 28: Building a Batch Pipeline From Scratch

Source: [`batch-pipeline-from-scratch.tsx`](../../content/data-engineering/batch-pipeline-from-scratch.tsx).

| Current advertised tag | Disposition | Teaching evidence and limits |
| --- | --- | --- |
| Extract phase | Substantive | Part 04 explains chunked PostgreSQL extraction, source time, overlap, lag and source-load considerations. |
| Validation patterns | Substantive | Part 05 separates row validation and quarantine writes; the workshop tests invalid rows and rollback. |
| Transform logic | Substantive | Part 06 demonstrates money calculations, enrichment and destination projection; its rules are illustrative. |
| Load strategies | Substantive | Part 07 presents staging and a version-guarded Snowflake MERGE; the SQLite workshop uses its own local upsert, not Snowflake. |
| Checkpointing | Substantive | Parts 03 and 09 cover atomic replacement, replay and quarantined rows; the workshop demonstrates a single-database transaction. |
| Runnable local pipeline | Substantive | The Python/SQLite workshop runs extraction, validation, upsert, audit, checkpoint, rollback and repeat cases without a cloud account. |

Review fixed false purity claims, malformed IDs and timestamp handling, the
checkpoint retry path after corruption, the practice sequence after an all-rejected
batch, overstatements about replica impact and MERGE guarantees, and misleading
claims about running Snowflake SQL locally. It also clarified connection lifetime,
regular staging-table cleanup, required quarantine writes and contract-verified
source filters. The actual checkpoint and validator snippets passed focused local
cases including repeated corrupt-file retries and malformed IDs, with postponed
annotations under local Python 3.9; the integration snippets require Python 3.10
or later. All ten listed official reference URLs returned HTTP 200; this does not
establish every provider claim. No Snowflake, PostgreSQL or Airflow integration
was run, and the 85-minute reading time is unmeasured.

An earlier batch (`c108909`) passed `npm run validate:de`, `npm run lint` and
`npm run build`; lint reported three existing unrelated warnings. Vercel
reported success and the official lesson page displayed the timestamp check,
Snowflake testing distinction and corrected quick answer. The additional
corrections also passed `npm run validate:de`, `npm run lint`, and
`npm run build`; lint retained the same three unrelated warnings. The local
production preview showed the checkpoint-recovery fix and corrected practice.
Commit `1a4f4e9` was deployed successfully by Vercel; both corrections were
verified on the official lesson page.

## Lesson 29: Idempotency, Atomicity and Pipeline Restartability

Source: [`idempotency-atomicity.tsx`](../../content/data-engineering/idempotency-atomicity.tsx).

| Current advertised tag | Disposition | Teaching evidence and limits |
| --- | --- | --- |
| Idempotency and business state | Substantive | Parts 01–02 and the workshop distinguish repeated business effects from changing attempt metadata and source versions. |
| Atomic transaction boundaries | Substantive | Part 03 compares batch transactions, PostgreSQL staging/renames, Snowflake swaps and file publication. |
| Restartability and checkpoints | Substantive | Part 04 covers output-before-checkpoint, fixed run bounds, composite cursors and mutable-source limits. |
| Unique keys and version guards | Substantive | Parts 02 and 05 explain PostgreSQL arbiters, stale updates and provider-specific constraint semantics. |
| Outbox and inbox patterns | Substantive | Part 06 commits business change and outbox intent together, then describes replay and transactional consumer deduplication. |
| Sagas and external effects | Substantive | Part 06 and interview question 5 discuss durable steps, idempotency keys, ambiguous outcomes and compensation. |
| Table and object-store publication | Substantive | Parts 03–04 compare single-object publication, manifests and supported table-format commits; the integrations are not executed. |

Review fixed PostgreSQL staging names that could exceed the default 63-byte
identifier limit and collide after truncation; staging creation now fails on a
collision rather than dropping an existing table. It also corrected Spark's
partition-overwrite assumptions, Stripe request encoding, the fixed-bound test
fixture and an overbroad quick-answer claim about upserts. An offline mock ran
the actual staging function with two IDs sharing a long prefix, checking
distinct full names, length, create-first behavior, cleanup and invalid UUIDs;
it did not execute PostgreSQL. Official PostgreSQL documentation confirms the
default identifier limit; the linked PostgreSQL, Snowflake, Stripe, Kafka, S3,
Delta, Debezium and Spark pages returned HTTP 200 on this check. HTTP status does
not verify every claim or linked fragment. No Spark, Stripe, PostgreSQL, Kafka,
Snowflake or object-store integration was run. The 70-minute label is an
unmeasured estimate. `npm run validate:de` passed (56 workshops, 46 executable
Python examples, 269 syntax blocks), `npm run lint` passed with three existing
unrelated warnings, and `npm run build` passed its postbuild checks. The local
production preview showed the corrected staging identifier, partition mode and
quick answer. Commit `de60abf` was deployed successfully by Vercel; the
official lesson page displayed the identifier-limit and corrected quick-answer
guidance.

## Lesson 30: Error Handling, Retries and Dead Letter Queues

Source: [`error-handling-retries.tsx`](../../content/data-engineering/error-handling-retries.tsx).

| Current advertised tag | Disposition | Teaching evidence and limits |
| --- | --- | --- |
| Context-aware error classification | Substantive | Part 02 considers operation semantics, endpoint contracts, SQLSTATE and explicit row-contract errors. |
| Retry budgets and deadlines | Substantive | Part 03 and the workshop bound attempts and waits, while distinguishing per-call timeouts from a strict deadline. |
| Exponential backoff and jitter | Substantive | Part 03 implements capped full, equal and decorrelated jitter with per-operation state. |
| HTTP Retry-After | Substantive | Part 03 parses delay-seconds and HTTP dates and refuses to retry before the server's requested delay. |
| Idempotent replay | Substantive | Parts 03 and 05 explain ambiguous writes, stable keys, transactional replay and reconciliation. |
| PostgreSQL transaction retries | Substantive | Parts 02–03 retry the full transaction for serialization failure and deadlock, with bounded attempts. |
| Circuit breakers | Substantive | Part 04 implements process-local closed/open/half-open behavior and bounded probes. |
| DLQ privacy and redrive | Substantive | Part 05 covers governed records, retention, bounded dry runs, row locking and atomic replay/status updates. |
| Cohort-aware quality gates | Substantive | Part 06 checks source totals and required cohorts before reporting publication status. |
| Airflow 3.4.1 callbacks and deadlines | Substantive | Part 07 distinguishes retry/failure callbacks, per-attempt timeout and experimental deadline alerts. |

Review fixed stale in-flight calls incorrectly completing a newer half-open
circuit probe, TLS exception classification, a missing-source-count success
case, misleading pre-commit DLQ counts, and a dry-run example that implied
54 batches were scanned by a one-batch function. It also corrected example
UUIDs and aligned the displayed reading-time estimate with the catalog.
An offline concurrency test exercised the actual breaker with an old call
finishing while a new probe was in flight; an offline gate test covered
complete, missing totals, excess cohort and invalid counts. These tests used
Python 3.9 with postponed annotations and mocks, not real services. The ten
official links returned HTTP 200; their availability alone does not establish
all service claims. No Airflow, PostgreSQL, Stripe or managed queue integration
was run. The 80-minute reading time is unmeasured. Batch validation and
deployment: `npm run validate:de`, `npm run lint`, and `npm run build` passed;
lint had the same three existing unrelated warnings. The local production
preview showed the generation token, source-count gate and transaction-aware DLQ
logging. Commit `c82d02d` was deployed successfully by Vercel; the official
lesson page displayed the generation token and missing-source-count guidance.

## Lesson 31: Pipeline Orchestration

Source: [`pipeline-orchestration.tsx`](../../content/data-engineering/pipeline-orchestration.tsx).

| Current advertised tag | Disposition | Teaching evidence and limits |
| --- | --- | --- |
| What orchestration is | Substantive | Part 01 distinguishes coordination and recovery from scheduling and data processing. |
| DAGs explained | Substantive | Part 03 builds a fictional workflow with task groups and a dependency graph. |
| Dependencies & triggers | Substantive | Parts 03–04 cover task dependencies, scheduled runs, assets and sensors. |
| Backfill concept | Substantive | Part 05 and the workshop describe historical intervals, replay and safe publication. |
| Scheduler internals | Substantive | Part 02 discusses DAG processing, scheduling, execution and configuration-dependent timing. |
| Airflow 3.4.1 architecture | Substantive | Part 02 describes version-specific components and deployment shapes; no Airflow instance was run. |
| Timetables and data intervals | Substantive | Part 02 compares timetable behavior; the workshop computes explicit half-open intervals. |
| Assets and sensors | Substantive | Part 04 shows asset scheduling and sensors with deployment and waiting considerations. |
| Catchup and safe backfills | Substantive | Parts 04–05 distinguish catchup, reprocessing policies, concurrency, manual runs and recovery controls. |
| Dynamic task mapping | Substantive | Part 06 maps bounded store identifiers and discusses scheduler, XCom and capacity limits. |
| XCom and task communication | Substantive | Part 07 demonstrates small metrics and TaskFlow results and recommends durable storage for bulk data. |
| Orchestrator selection | Substantive | Part 08 compares Airflow, Prefect and Dagster by workload and operational trade-offs. |

Review fixed task definitions that were outside the DAG context, propagated
both interval bounds through extraction, dbt, quality checks and notifications,
and kept the inherited environment for the dbt process explicit. It bounded the
store lookup before fetching, rejects missing or invalid XCom metrics and
missing quality results, and corrected the illustrative backfill count and
distinguished the policy illustration from actual CLI output. Mocks exercised
the actual task-definition fragments and metric and store-list edge cases;
they did not run Airflow, dbt, a database or a provider integration. Airflow's
[3.4.1 backfill documentation](https://airflow.apache.org/docs/apache-airflow/3.4.1/core-concepts/backfill.html)
was checked for reprocessing and dry-run semantics; eleven official reference
URLs returned HTTP 200, which does not establish every claim. The 85-minute
reading time is an unmeasured estimate.

`npm run validate:de` passed after an initial unrelated Python example timed
out; `npm run lint` passed with three existing unrelated warnings. `npm run
build` passed. Commit `75a7796` was deployed successfully by Vercel; the
official lesson page displayed the missing-quality-result check and the
clarified illustrative backfill policy review.

## Lesson 32: Data Lake Architecture

Source: [`data-lake-architecture.tsx`](../../content/data-engineering/data-lake-architecture.tsx).

| Current advertised tag | Disposition | Teaching evidence and limits |
| --- | --- | --- |
| Data lake architecture | Substantive | Parts 01–03 compare lake design choices with warehouses; Part 09 illustrates a fictional deployment. |
| Zone contracts | Substantive | Part 04 defines example landing, Bronze, Silver and Gold contracts and explains that names do not enforce them. |
| Object storage | Substantive | Part 05 covers S3 keys, consistency, requests, multipart upload, lifecycle and provider differences. |
| Data governance | Substantive | Parts 04 and 07 address ownership, lineage, quality, classification and effective access. |
| Lakehouse formats | Substantive | Part 08 compares Delta, Iceberg and Hudi metadata, snapshots, maintenance and compatibility. |
| Lifecycle and cost | Substantive | Parts 05–06 and the fictional design consider storage classes, retention, recovery and full workload costs. |

Review corrected the description of Avro versus columnar formats, invalid
Snowflake grant examples and misleading Azure ACL examples, overbroad access
and schema-on-read claims, and the fictional CDC-to-Kafka flow. The manifest
workshop now calls out immutable/versioned files and the need to coordinate or
conditionally update a publication pointer. The Delta example's timestamp and
encoded statistics were corrected; the displayed illustrative actions were
parsed locally as JSON, but not executed by a Delta engine. Official
[Snowflake grants](https://docs.snowflake.com/en/sql-reference/sql/grant-privilege)
and [Azure access evaluation](https://learn.microsoft.com/en-us/azure/storage/blobs/data-lake-storage-access-control-model)
were checked, and the thirteen existing provider-reference URLs returned HTTP
200. Link availability does not validate every claim. No cloud, Snowflake,
Spark or table-format integration was run. The 55-minute reading time is an
unmeasured estimate. The workshop checks passed (56 workshops and 46 executable
examples), but the standard `npm run validate:de` syntax subprocess stalled
twice and was stopped. An equivalent asynchronous check parsed the same 269
Python snippets successfully. `npm run lint` passed with three existing
unrelated warnings; `npx next build` and the catalog, SEO, lesson-date and
quick-results postbuild checks passed separately. The first SEO check ran
while the build was replacing `.next` and failed; it passed after the build.
Commit `59fc82f` was deployed successfully by Vercel; the official lesson
page displayed the Azure access-evaluation and conditional-publication guidance.

## Lesson 33: Medallion Architecture

Source: [`medallion-architecture.tsx`](../../content/data-engineering/medallion-architecture.tsx).

| Current advertised tag | Disposition | Teaching evidence and limits |
| --- | --- | --- |
| Bronze and source capture | Substantive | Part 02 defines source fidelity, capture identity, provenance, retries and retention limits. |
| Silver grain and validation | Substantive | Part 03 covers typed contracts, current-state grain, deduplication, quarantine and domain checks. |
| Gold metric contracts | Substantive | Part 04 defines consumer, grain, currency, metric and historical-state assumptions. |
| CDC and replay | Substantive | Parts 02–03 and 07–08 discuss capture, ordered batches, retries, tombstones and retained-history limits. |
| Schema evolution | Substantive | Parts 02–03 and interview question 5 discuss parser behavior, compatible changes and downstream review. |
| Privacy and retention | Substantive | Parts 02–03 and 05 discuss classification, controlled access, sensitive fields and recovery policy. |
| Late-arriving data | Substantive | Part 07 compares source checkpoints, overlap, reconciliation and Gold restatement. |
| dbt and Spark | Substantive | Parts 02–03 and 06 show illustrative Spark/dbt patterns and adapter-dependent trade-offs. |
| SCD Type 2 | Substantive | Parts 04 and 08 distinguish snapshot-observed history, business-effective time and half-open joins. |

Review replaced a target-derived maximum as a source checkpoint with explicit
bounded source offsets and documented checkpoint, quarantine, replay and
single-writer requirements. The actual interval-selection SQL was exercised
against a local SQLite fixture after substituting its dbt variables; this does
not test dbt or Delta. The Spark example no longer claims a separate re-read
is a committed write count, and a source timestamp was corrected to precede
ingestion. The nine existing official reference URLs returned HTTP 200; dbt's
incremental-model and snapshot documentation was checked. No Spark, dbt,
Delta, cloud or streaming integration was run. The 65-minute reading time is
unmeasured. `npm run validate:de`, `npm run lint`, and `npm run build` passed;
lint had the same three existing unrelated warnings. Commit `051e0c5` was
deployed successfully by Vercel; the official page displayed the checkpoint
warning and batch-recovery illustration.

## Lesson 34: Data Warehouse Concepts

Source: [`warehouse-concepts.tsx`](../../content/data-engineering/warehouse-concepts.tsx).

| Current advertised tag | Disposition | Teaching evidence and limits |
| --- | --- | --- |
| Columnar projection and measured I/O | Substantive | Part 02 estimates logical payload and distinguishes it from measured reads and runtime. |
| Compression and Parquet encodings | Substantive | Part 02 compares run-length, dictionary, delta and bit-packing examples and their limits. |
| Snowflake micro-partitions | Substantive | Part 03 explains metadata ranges, pruning and actual profile measurements. |
| Persisted results vs warehouse cache | Substantive | Part 04 and the workshop distinguish result reuse, warehouse cache and optimizer metadata. |
| Clustering trade-offs | Substantive | Part 03 compares observed pruning gains against maintenance and storage cost. |
| Warehouse credits and scaling | Substantive | Part 05 covers Gen1 credit rates, scaling, suspension and separately measured billing. |
| BigQuery pricing models | Substantive | Part 06 and the error library distinguish on-demand bytes from capacity pricing. |
| Redshift AUTO distribution | Substantive | Part 06 compares AUTO and explicit distribution with plan and skew evidence. |
| Query plans and workload diagnostics | Substantive | Part 07 and the workshop separate scan, join, queue and spill evidence. |

Review fixed SQL comment syntax and placeholder columns in the warehouse and
Redshift examples, clarified that isolation and co-location are workload
hypotheses, and added account/charge warnings for warehouse creation. The
quick example now identifies its USD-only practice fixture and avoids calling
unqualified order value revenue. Official Snowflake warehouse-creation and
AWS distribution documentation was checked; all 19 existing reference URLs
returned HTTP 200. No Snowflake, Redshift or BigQuery integration was run, and
the 60-minute reading time is unmeasured. `npm run validate:de`, `npm run lint`
and `npm run build` passed; lint had the same three existing unrelated warnings.
Commit `479afb1` subsequently received a successful Vercel status, and the
official lesson showed the revised workload-isolation and practice-fixture text.

## Lesson 35: Lakehouse Architecture

Source: [`lakehouse-architecture.tsx`](../../content/data-engineering/lakehouse-architecture.tsx).

| Current advertised tag | Disposition | Teaching evidence and limits |
| --- | --- | --- |
| Why lakehouse emerged | Substantive | Parts 01–02 compare duplicated lake/warehouse paths, shared tables and remaining operational costs. |
| Table formats | Substantive | Parts 02–05 compare Delta, Iceberg and Hudi, snapshots, version-dependent features and partition evolution. |
| ACID on object storage | Substantive | Part 03 and the workshop explain metadata-based commit coordination, conflict checks, supported storage and limits of table transactions. |
| Open vs closed lakehouses | Substantive | The portability section separates file and table formats, catalogs, compute, governance and operations instead of treating openness as one property. |
| Future readiness and portability | Substantive | The portability checklist and workshop identify versioned reader/writer features, deletes, catalogs, permissions, retention and rollback to retest. |

Review corrected the Iceberg partition-field syntax and overwrite caveat, the
Delta restore example and an overbroad Iceberg conflict explanation. The CDF
example now distinguishes changes to the Bronze table from upstream business
events, uses source order, keeps delete tombstones, rejects ambiguous batches,
and states its snapshot boundary and coordination assumptions. The migration
scenario addresses daily freshness, independently recoverable dual writes,
matching watermarks, compatibility and rollback of post-cutover writes.
[Delta CDF](https://docs.delta.io/delta-change-data-feed/) and
[Iceberg Spark DDL](https://iceberg.apache.org/docs/latest/spark-ddl/) were
checked. The changed CDF snippet parsed as Python; a SQLite fixture exercised
the extracted delete expression and analogous ordering and replay behavior,
not Spark or Delta execution. The quick answer and simulation workshop were
reviewed; the 60-minute reading time is unmeasured. No Spark, Delta, Iceberg,
Databricks, Snowflake, Kafka or cloud integration was run.
`npm run validate:de`, `npm run lint`, and `npm run build` passed; lint retained
three unrelated warnings. A local production preview displayed the CDC and
rollback guidance. Commit `b074ccd` was deployed successfully by Vercel; the
official lesson showed the Bronze-table distinction, retained delete sequences,
and cutover rollback guidance.

## Lesson 36: NoSQL Stores for Data Engineers

Source: [`nosql-stores-data-engineers.tsx`](../../content/data-engineering/nosql-stores-data-engineers.tsx).

| Current advertised tag | Disposition | Teaching evidence and limits |
| --- | --- | --- |
| Document stores | Substantive | Part 02 covers nested aggregates, bounded documents, MongoDB write scope and analytical flattening. |
| Key-value stores | Substantive | Part 03 covers key design, DynamoDB access patterns, asynchronous TTL and consistency modes. |
| Wide-column stores | Substantive | Part 04 models Cassandra partitions and clustering, contrasting Bigtable and DynamoDB terminology. |
| Access patterns | Substantive | Parts 01–04 and the workshop map aggregate, exact-key and region-day queries to models, with partition sizing trade-offs. |
| Consistency trade-offs | Substantive | Part 05 distinguishes transaction boundaries and product-specific MongoDB, DynamoDB, Cassandra and Bigtable behavior. |
| Analytics ingestion | Substantive | Part 06 discusses snapshots, change feeds, deletes, source impact, replay, retention and reconciliation. |

Review expanded the snapshot/CDC handoff and recovery guidance, explaining
the prerequisites for an overlap, why stable keys cannot recover unrecorded
changes, why counts alone are insufficient, and why a new snapshot cannot
reconstruct missing history. The modeled example is not a vendor API recipe.
The quick answer and both workshop exercises were reviewed. DynamoDB
[Streams](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Streams.html),
Cassandra [CDC](https://cassandra.apache.org/doc/latest/cassandra/managing/operating/cdc.html)
(the documentation page identified itself as prerelease), and Bigtable
[replication](https://docs.cloud.google.com/bigtable/docs/replication-overview)
documentation were checked. No database or cloud integration was run and
the 60-minute reading time is unmeasured. `npm run validate:de`, `npm run lint`,
and `npm run build` passed; lint retained three unrelated warnings. The local
production preview showed the added handoff guidance. Commit `36b690f` was
deployed successfully by Vercel; the official page showed the snapshot and
change example, count-reconciliation caveat and missing-history warning.

## Lesson 37: Data Modelling

Source: [`data-modelling.tsx`](../../content/data-engineering/data-modelling.tsx).

| Current advertised tag | Disposition | Teaching evidence and limits |
| --- | --- | --- |
| Dimensional modelling | Substantive | Parts 01–02 introduce analytic grain and dimensions; the workshop checks join fan-out and ratio aggregation. |
| Facts & dimensions | Substantive | Parts 03–04 cover transaction, periodic and accumulating facts, factless patterns, dimensions and version keys. |
| Star schema | Substantive | Part 05 models dimension joins and discusses grain, historical attribution and performance trade-offs. |
| Snowflake schema | Substantive | Part 05 contrasts normalized dimension hierarchies with star schemas using governance and workload considerations. |
| Grain definition | Substantive | Part 02 compares order, line-item and delivery-event grains; Part 06 and the workshop address cross-fact joins. |
| Junk dimensions | Substantive | Part 06 models combinations of compatible flags and discusses cardinality and unknown values. |

Review fixed the exclusive end of an SCD2 version to meet the next version,
corrected the date join in the modeled metrics SQL and column names in the
wide-table example, and distinguished the row-count fan-out ratio from the
weighted inflation of a sum. It also clarified snapshot tracked columns and
the need to detect unmatched or overlapping dimension versions and re-resolve
facts after late dimension corrections. The quick answer, workshop and sources
were reviewed. [Kimball's Type 2 guidance](https://www.kimballgroup.com/2008/09/slowly-changing-dimensions-part-2/)
and [dbt snapshots](https://docs.getdbt.com/docs/build/snapshots) were checked.
The actual modeled metrics SQL and half-open boundary example were exercised
with SQLite fixtures; no dbt or warehouse integration was run. The 65-minute
reading time is unmeasured.

`npm run validate:de`, `npm run lint`, and `npm run build` passed; lint retained
three unrelated warnings. The first build's postbuild validation timed out in
an unrelated error-handling workshop; standalone validation and a full build
passed on retry. The local production preview showed the corrected boundary
and snapshot/dimension-match guidance. Commit `149f372` was deployed
successfully by Vercel; the official page showed the corrected boundary and
snapshot/dimension-match guidance.

## Lesson 38: Slowly Changing Dimensions

Source: [`slowly-changing-dimensions.tsx`](../../content/data-engineering/slowly-changing-dimensions.tsx).

| Current advertised tag | Disposition | Teaching evidence and limits |
| --- | --- | --- |
| SCD Types 0–7 | Substantive | Parts 02–08 define the numbered patterns and compare their historical and current-state uses. |
| Type 2 half-open intervals | Substantive | Part 03, the quick answer and workshop show adjacent exclusive-end versions and boundary lookups. |
| Event-time fact joins | Substantive | Parts 03 and 07 compare stored version keys, time-range lookup and current-profile reporting. |
| dbt snapshots | Substantive | Part 04 describes snapshot strategies, configuration, observed-history limits and migration. |
| CDC and late corrections | Substantive | Parts 03–04 and interview question 7 discuss source order, replay, history repair and downstream restatement. |
| Valid time and recorded time | Substantive | Parts 03–04 and interview questions 5 and 7 distinguish source-effective and observed time. |
| Types 4 and 5 mini-dimensions | Substantive | Part 06 compares fact-time profile keys with a separately maintained current-profile outrigger. |
| Types 6 and 7 hybrid reporting | Substantive | Parts 06–07 contrast copied current attributes with dual-key current lookups. |
| Retention and governance | Substantive | Parts 02–04 and interview questions discuss source evidence, correction history, identity and privacy limits. |

Review fixed the loader's missing per-customer progress across Type 1-only and
unchanged events; late and tied events now stop for repair. The example requires
full after-images, an immutable event identity, a trusted existing-state
bootstrap, coordinated writers and durable progress. The actual function was
exercised with a transactional mock for replay, stale Type 1 rejection, rollback
and Type 2 boundaries; no PostgreSQL or Psycopg integration was run. Review
also corrected the Type 0 verification claim, dbt untracked-column behavior,
Type 3 date boundary and Type 4 current-profile lookup, and scoped the modeled
misattribution query to the verified customer without multiplying CDC rows.
[dbt check_cols](https://docs.getdbt.com/reference/resource-configs/check_cols)
and PostgreSQL's [INSERT documentation](https://www.postgresql.org/docs/current/sql-insert.html)
were checked. The quick answer and workshop were reviewed; the 60-minute
reading time is unmeasured.

`npm run validate:de`, `npm run lint`, and `npm run build` passed; lint retained
three unrelated warnings. The local production preview displayed the progress,
late-event and snapshot guidance. Commit `ab9ee7f` was deployed successfully
by Vercel; the official page showed the progress table, late-event rejection
and snapshot-column guidance.

## Lesson 39: Data Vault 2.0

Source: [`data-vault.tsx`](../../content/data-engineering/data-vault.tsx).

| Current advertised tag | Disposition | Teaching evidence and limits |
| --- | --- | --- |
| Hubs, Links and Satellites | Substantive | Part 02 defines identity, relationship and payload-history roles and their contracts. |
| Source-local and enterprise keys | Substantive | Parts 02–03 distinguish namespaces from governed cross-source identities. |
| Canonical hash encoding | Substantive | Part 03 and the workshop discuss tuple, type, field order and normalization contracts. |
| Load and effective time | Substantive | Parts 02 and 04–05 distinguish arrival history from business-effective time. |
| Append-only and end-dated history | Substantive | Part 04 compares stored interval updates with derived append-only timelines. |
| Effectivity and multi-active satellites | Substantive | Parts 02, 04 and 07 describe relationship lifecycle, child keys and product-specific implementations. |
| PIT workload trade-offs | Substantive | Part 05 and interview question 3 address as-of selection, refresh, cost and late-arrival semantics. |
| AutomateDV and dbt | Substantive | Part 07 presents staging and hub/link/satellite macro configurations with version caveats. |
| Governed source reconciliation | Substantive | Parts 05 and 09 cover matching evidence, source precedence, lineage and consumer validation. |

Review fixed the PIT example's mismatched as-of timestamp and made its
shared-identity assumption explicit. It added fail-closed checks for multiple
staged observations, duplicate current satellite rows and non-increasing load
time to the illustrative end-dated transaction. The AutomateDV example no
longer references a newly hashed alias from another hash in the same stage;
it uses a source-stable ingestion timestamp, separates project YAML from SQL
and distinguishes its key contract from the PostgreSQL illustration. The
repair guidance now preserves meaningful A → B → A history. The quick answer
and workshop were reviewed.

[AutomateDV stage scoping](https://automate-dv.readthedocs.io/en/latest/macros/stage_macro_configurations/),
its [staging tutorial](https://automate-dv.readthedocs.io/en/latest/tutorial/tut_staging/)
and PostgreSQL's [date/time documentation](https://www.postgresql.org/docs/current/functions-datetime.html)
were checked. A local date fixture checked the illustrated PIT selections.
No PostgreSQL, dbt, AutomateDV or warehouse integration was run; the 60-minute
reading time is unmeasured. `npm run validate:de`, `npm run lint`, and
`npm run build` passed; lint retained three unrelated warnings. The local
production preview showed the added checks, PIT date and staging caveat.
Commit `6c7c4dc` was deployed successfully by Vercel; the official page showed
the revised AutomateDV same-stage caveat.

## Lesson 40: Data Quality

Source: [`data-quality.tsx`](../../content/data-engineering/data-quality.tsx).

| Current advertised tag | Disposition | Teaching evidence and limits |
| --- | --- | --- |
| Six quality dimensions | Substantive | Part 01 defines each dimension and actionable examples; interview prep contrasts accuracy and validity. |
| Grain-aware uniqueness | Substantive | Parts 01–02, the quick answer and workshop tie keys and duplicate checks to the declared grain. |
| dbt generic and custom tests | Substantive | Part 02 demonstrates generic, package, singular and custom tests, including NULL and selection limitations. |
| Source freshness | Substantive | Parts 02–03 and the error library distinguish freshness configuration, timestamps, cadence and publication policy. |
| Anomaly baselines and seasonality | Substantive | Part 03 illustrates calendar windows, weekday history, missing data and a z-score, with baseline limitations. |
| GX Core and Soda checks | Substantive | Part 04 shows version-scoped validation and explicit failure handling; neither platform was run. |
| Data contracts and enum policy | Substantive | Part 05 models field checks, compatibility and strict versus extensible consumers; the validator implements only its listed checks. |
| Independent reconciliation | Substantive | Part 08 compares source and Gold keys and amounts; the workshop compares a separate cohort manifest. |
| Publication decision ledger | Substantive | Part 08 records decision evidence and demonstrates a conservative decision function, not a production approval service. |
| Monitoring, gates and recovery | Substantive | Parts 06–08 cover results, orchestration, held or partial decisions, incident evidence and repair; the workshop exercises publication policy. |

Review fixed the anomaly example's handling of non-finite inputs, the compatibility
detector's treatment of adding or removing an enum restriction, and the decision
function's missing, duplicate and invalid check outcomes. The Airflow example
now retains a failing leaf so an `all_done` reporting task does not mask upstream
failure. The incident guidance no longer treats a layer comparison as proof of
root cause or blindly discards rows when source keys are reused. The quick
answer now distinguishes dbt `relationships` from `not_null`. The workshop,
references and advertised topics were reviewed.

The [Airflow DAG-run documentation](https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dag-run.html)
describes the `all_done` leaf-task caveat, and Python's
[finite-number documentation](https://docs.python.org/3/library/math.html#math.isfinite)
was checked. `python3 scripts/test-de-data-quality.py` exercises the extracted
lesson functions with deterministic local edge cases; it does not exercise dbt,
Airflow, GX, Soda, PostgreSQL, or any cloud integration. The 75-minute estimate
is unmeasured. `npm run validate:de`, `npm run lint`, and `npm run build`
passed; lint retained three unrelated warnings. The local production preview
showed the revised failure, enum, recovery and quick-answer text. Commit
`f22417c` was deployed successfully by Vercel; the official page showed the
revised check-outcome, enum-restriction and failure-watcher examples.

## Lesson 41: Data Contracts and Schema Evolution

Source: [`data-contracts-schema-evolution.tsx`](../../content/data-engineering/data-contracts-schema-evolution.tsx).

| Current advertised tag | Disposition | Teaching evidence and limits |
| --- | --- | --- |
| Contract semantics and ownership | Substantive | Parts 01–02 and 08 cover meaning, ownership, measurable commitments and change governance. |
| Reader/writer compatibility matrix | Substantive | Parts 03 and 05B compare directional and retained-history pairs; registry and application outcomes remain distinct. |
| Avro defaults and aliases | Substantive | Part 03 illustrates reader defaults and a reader alias, including implementation and directional limits. |
| Protobuf field numbers and reserved names | Substantive | Parts 03 and 07 explain wire identifiers, deleted-field reservations and JSON-facing names. |
| JSON Schema draft-aware unknown-property rules | Substantive | Parts 03 and 07 and the workshop discuss closed objects and composition; actual validators require version-specific testing. |
| dbt model contract and adapter constraints | Substantive | Part 05A distinguishes declared columns/types from adapter-dependent constraint enforcement. |
| Boundary validation | Substantive | Part 05 includes a Python validator and distinguishes row checks from dataset-level reconciliation. |
| Dual-read/write migrations | Substantive | Part 04 and the workshop describe overlap, reader rollout, authority and mismatch handling. |
| Backfill and replay | Substantive | Parts 04 and 08 and the workshop address scoped conversion, retained events, checkpoints and reconciliation. |
| Rollback and retirement evidence | Substantive | Parts 04 and 08, interview prep and the workshop cover rollback windows, consumers and replay. |

Review fixed the sample backfill so it cannot convert non-INR rows using the INR
scale and reports missing source values, corrected Avro's nullable-union
versus reader-default explanation and Protobuf reservation guidance, and
clarified the new-writer/old-reader rollout direction. It added the previously
missing Avro alias explanation and illustrative reader/writer schemas.
The quick answer and workshop were reviewed.

[Avro 1.12's specification](https://avro.apache.org/docs/1.12.0/specification/)
and the [Protobuf proto3 guide](https://protobuf.dev/programming-guides/proto3/)
were consulted. `python3 scripts/test-de-contract-backfill.py` exercises the
extracted backfill's INR scope, missing values, mismatch and retry using SQLite;
its adapted arithmetic is not proof of PostgreSQL decimal behavior. No Avro,
Protobuf, schema registry, dbt or PostgreSQL integration was run. The 75-minute
estimate is unmeasured. `npm run validate:de`, `npm run lint`, and `npm run
build` passed; lint retained three unrelated warnings. The local production
preview showed the INR filter, missing-source check, Avro default and alias
guidance and reservation fix. Commit `1e80b99` was deployed successfully by
Vercel; the official page showed the missing-source check and Avro guidance.

## Lesson 42: Data Observability

Source: [`monitoring-observability.tsx`](../../content/data-engineering/monitoring-observability.tsx).

| Current advertised tag | Disposition | Teaching evidence and limits |
| --- | --- | --- |
| Consumer-visible freshness and completeness | Substantive | Parts 02 and 05 and the workshop distinguish expected intervals from job success and committed publication. |
| SLI, SLO, SLA and error budgets | Substantive | Part 02 and interview prep define the denominator, target and whole-interval budget. |
| Missing-run-safe interval identity | Substantive | Parts 02 and 05 persist expected schedule rows and left-join run records. |
| Stable run and attempt identity | Substantive | Part 03 illustrates orchestration identity and separate task attempts. |
| OpenTelemetry traces and bounded metrics | Substantive | Parts 01 and 07 explain traces, context propagation and metric-label cardinality; no telemetry integration was run. |
| Airflow 2.x SLA vs Airflow 3.4.1 Deadline Alerts | Substantive | Part 04 and error library distinguish callback timing and consumer-data monitoring. |
| CloudWatch field discovery | Substantive | Interview prep and error library explain log class and explicit parsing limits. |
| DLQ depth, age and idempotent replay | Substantive | Part 06 measures pending depth/age and outlines idempotent recovery and typed failures. |
| Alert deduplication and recovery evidence | Substantive | Part 04 models interval/fault identity and a separate resolved state. |
| Seasonal anomaly baselines | Substantive | Anomaly Detection section illustrates same-weekday history and missing/small-baseline states. |
| On-call and runbook design | Substantive | Parts 04 and 09 and interview prep cover routing, escalation, recovery preconditions and post-incident improvement. |

Review fixed the dashboard table definition's missing `published_at` column
and prevented a successful run without a completion timestamp from appearing
healthy. The alert example now derives identity from unambiguous canonical
UTC tuples, targets the database's unique incident tuple, and clears stale
resolution fields when reopening an incident. The fictional runbook no longer
instructs automatic acceptance of a new source value or an unqualified rerun;
it requires owner review, safe replay and verification. The quick answer,
workshop and references were reviewed.

The [Airflow 3.4.1 migration guide](https://airflow.apache.org/docs/apache-airflow/3.4.1/howto/sla-to-deadlines.html),
[CloudWatch field discovery reference](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_AnalyzeLogData-discoverable-fields.html)
and [OpenTelemetry overview](https://opentelemetry.io/docs/specs/otel/overview/)
were accessible. `python3 scripts/test-de-observability.py` checks the extracted
identity function and adapted dashboard query with SQLite fixtures; the
single-run fixtures do not test PostgreSQL's latest-run selection, transactions,
or concurrent upserts. No Airflow, CloudWatch, OpenTelemetry, PostgreSQL, DLQ
or alert-provider integration was run. The card and lesson now both show the
unmeasured 75-minute estimate. `npm run validate:de`, `npm run lint`, and
`npm run build` passed; lint retained three unrelated warnings. The local
production preview showed the corrected table definition, dashboard check,
incident identity guidance and safer runbook. Production deployment and live
verification succeeded for commit `9e76b7b`; the official page showed the
dashboard, identity and runbook corrections.

## Lesson 43: Data Governance

Source: [`data-governance.tsx`](../../content/data-engineering/data-governance.tsx).

| Current advertised tag | Disposition | Teaching evidence and limits |
| --- | --- | --- |
| Data catalogues and dbt artifacts | Substantive | Part 03 covers metadata, artifact roles, ingestion and glossary ownership; connector behavior remains version-specific. |
| Table and column lineage coverage | Substantive | Part 02, interview prep and workshop cover granularity, emitted edges and missing consumers. |
| Data-product contracts and ownership | Substantive | Parts 03 and 06 and the workshop describe ownership, definitions and product expectations. |
| Role-aware access and masking | Substantive | Part 04 and interview prep discuss scoped grants, policy conditions and role testing. |
| Sensitivity inventory and PII triage | Substantive | Part 05 describes context-dependent classification and limited sampled-pattern triage. |
| Privacy-approved erasure workflow | Substantive | Part 05 models privacy decisions, destination tasks and independently verified actions. |
| Retention, snapshots and restore controls | Substantive | Part 05's closeout checklist and workshop discuss historical copies, backups and restoration. |
| Reverse ETL and downstream copies | Substantive | Part 05 and workshop include exports, activation destinations, acknowledgements and gaps. |
| Data mesh readiness | Substantive | Part 06 and interview prep compare domain capability, platform support and shared governance. |

Review replaced broad analyst and BI table grants with illustrative
individually reviewed view grants, and warned that inherited grants and
alternate access paths must be tested. The fictional masking example now
covers its listed address field and warns partial masks do not anonymize.
It corrected the offboarding query's Snowflake user fields, quoted its
illustrative account identifier, corrected fictional AWS account identifier
lengths and distinguished creating a Lake Formation filter from granting it.
The OpenLineage illustration is explicitly a non-submittable fragment, and
the metric-change example treats semantic changes as a versioned migration.
The regex triage example no longer treats a vertical bar as an email TLD
letter. The quick answer and workshop were reviewed.

[Snowflake's USERS view documentation](https://docs.snowflake.com/en/sql-reference/account-usage/users)
and [OpenLineage object model](https://openlineage.io/docs/spec/object-model/)
were accessible. `python3 scripts/test-de-governance-triage.py` checks the
extracted pattern on synthetic valid, malformed and empty inputs; it is not a
validated PII classifier. No Snowflake, DataHub, Lake Formation, OpenLineage or
privacy-destination integration was run, and legal applicability remains an
authorized privacy/legal decision. The 70-minute estimate is unmeasured.
`npm run validate:de`, `npm run lint`, and `npm run build` passed; lint retained
three unrelated warnings. The local production preview showed the narrower
grants, address policy and lineage caveat. Commit `13d3626` was deployed
successfully by Vercel; the official page showed those changes.

## Lesson 44: Security and Compliance

Source: [`security-compliance.tsx`](../../content/data-engineering/security-compliance.tsx).

| Current advertised tag | Disposition | Teaching evidence and limits |
| --- | --- | --- |
| Least-privilege permissions lab | Substantive | Part 04 uses separate disposable PostgreSQL identities and explicit allowed/denied operations. |
| Personal-data classification | Substantive | Part 03 compares identifiers, contextual linkage, sensitive categories and minimization. |
| GDPR scope and request duties | Substantive | Part 05 and interview prep discuss Article 3 scope and owner-approved rights decisions and response. |
| CCPA/CPRA rights and current rules | Substantive | Part 06 compares covered roles, rights and current-source checks; legal applicability requires an owner. |
| California breach-notification scope | Substantive | Part 06 distinguishes the separate statute from CCPA and notes conditions and exceptions. |
| Pseudonymisation versus anonymisation | Substantive | Part 03 and workshop distinguish linkable derived identifiers from an assessed anonymous dataset. |
| Crypto-erasure preconditions | Substantive | Part 05 and interview prep distinguish key scheduling, all-copy coverage, restoration and legal decisions. |
| Destination-level deletion evidence | Substantive | Workshop defines approved destinations, failed/missing work and evidence rather than treating one DELETE as complete. |
| Restore and replay verification | Substantive | Part 05 and workshop require restore isolation and reapplication of approved decisions. |

Review replaced unsafe libpq `require` guidance with certificate and hostname
verification, clarified that storage encryption and masking do not replace
access control or field encryption, and removed blanket claims that names and
cities are not sensitive. The illustrative secrets URI now encodes reserved
characters and configures server verification without logging credentials. The
masking example uses a separately approved unmasking role. The quick answer,
workshop and references were reviewed.

[PostgreSQL libpq TLS guidance](https://www.postgresql.org/docs/current/libpq-ssl.html),
[California Civil Code §1798.82](https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?sectionNum=1798.82.&lawCode=CIV)
and the [California Privacy Protection Agency regulations page](https://cppa.ca.gov/regulations/)
were checked for the corresponding points; this is not a comprehensive or
permanent verification of every legal claim. `python3 scripts/test-de-secret-uri.py`
exercises the extracted URI example with a synthetic local Secrets Manager
stub, including reserved characters and verification parameters. No database,
cloud, key-management, provider or privacy-workflow integration was run.
The 75-minute estimate is unmeasured. `npm run validate:de`, `npm run lint`,
and `npm run build` passed; lint retained three unrelated warnings. The local
production preview showed certificate verification, secret-URI configuration
and personal-data clarifications. Vercel reported the production deployment
ready; the official lesson page showed `sslmode=verify-full` and
`sslrootcert` in the corrected guidance.

## Lesson 45: Distributed Systems

Source: [`distributed-systems.tsx`](../../content/data-engineering/distributed-systems.tsx).
The full lesson, workshop, interview answers, Data Engineering quick answer
and its registry precedence were reviewed.

| Current advertised tag | Disposition | Teaching evidence and limits |
| --- | --- | --- |
| Operation-specific CAP behavior | Substantive | Part 02 defines the formal properties and contrasts operations during partitions; the workshop addresses majority and minority behavior. |
| Linearizable, serializable and eventual consistency | Substantive | Part 03 compares operation, transaction and convergence guarantees without treating them as one universal hierarchy. |
| Quorum overlap and version reconciliation | Substantive | Part 04 and the executable workshop demonstrate intersection and its limits, including concurrent versions. |
| Leader/follower and leaderless replication | Substantive | Part 04 explains stale reads, acknowledgement, conflict resolution and quorum assumptions; actual behavior is configuration-specific. |
| Clock skew versus data skew | Substantive | Parts 06 and 10 distinguish hot join partitions from uncertain timestamps and discuss appropriate ordering scope. |
| Consensus, partitions and ambiguous writes | Substantive | Part 08 and workshop cover consensus, elections and reconciliation after a timeout; no cluster was exercised. |
| Distributed joins and Sagas | Substantive | Parts 06 and 09 compare join strategies, salted joins, local transactions and compensation; the offline simulation checks join multiplicity. |

This partial batch corrects quorum and linearizability claims, distinguishes
PostgreSQL replay timestamps from replica lag, and removes claims that
checkpointing or an arbitrary upsert guarantees exactly-once effects. The
versioned snapshot example now rejects stale retries under its stated
immutable-version precondition; it does not implement conflict detection or
general event deduplication. It also distinguishes a watermark from causal
ordering, fixes salting guidance, qualifies FLP and consensus, and explains
saga compensation and two-phase-commit recovery. Fictional workplace examples
are labeled rather than attributed to actual companies.

The [PostgreSQL replication guide](https://www.postgresql.org/docs/18/warm-standby.html)
distinguishes replay (`remote_apply`) from other acknowledgement settings;
the [INSERT reference](https://www.postgresql.org/docs/18/sql-insert.html)
documents the conflict-update condition. The
[Spark Structured Streaming guide](https://spark.apache.org/docs/latest/streaming/apis-on-dataframes-and-datasets.html)
describes query and sink behavior. `python3 scripts/test-de-distributed-snapshot.py`
exercises the extracted upsert with SQLite for duplicate, newer and stale
snapshots and separate dates. It is not a PostgreSQL concurrency test, does
not test conflicting payload detection, and does not run Spark, Kafka, cloud
storage or a distributed cluster.

Validation for this partial batch: `npm run validate:de`, `npm run lint`, and
`npm run build` passed; lint retained three unrelated warnings. The local
production preview showed the versioned snapshot, watermark and saga
corrections. Commit `f92de12` is on `main`; Vercel reported the production
deployment ready and the official lesson page showed those corrections.

Follow-up review corrected remaining misleading claims about LWW and CRDTs,
physical partition placement, replay, join cost and error diagnosis. The
offline join simulation checks duplicate keys, unmatched keys and null keys;
it does not execute Spark. The
[Spark performance guide](https://spark.apache.org/docs/latest/sql-performance-tuning.html)
describes join strategies, hints and adaptive execution; the
[Cassandra architecture guide](https://cassandra.apache.org/doc/latest/cassandra/architecture/dynamo.html)
describes consistent hashing and timestamp-based reconciliation (the linked
`latest` documentation identified itself as prerelease at review time).
The [Kafka 4.0 KRaft guide](https://kafka.apache.org/40/operations/kraft/)
describes controller metadata quorums. `distributed-systems` appears only in
the Data Engineering quick-answer registry. The 65-minute estimate is unmeasured.
No Spark, Cassandra, Kafka, PostgreSQL or cloud integration was run; version-
specific configuration, behavior under failures and complete correctness of
all provider examples remain unverified.
The follow-up passed `npm run validate:de`, `npm run lint`, `npm run build`,
and `python3 scripts/test-de-distributed-snapshot.py`; lint retained three
unrelated warnings. Local preview showed the new join exercise. Vercel
reported commit `dc1356c` ready and the official lesson displayed the exercise.

## Lesson 46: Performance Tuning — review in progress

Source: [`performance-tuning.tsx`](../../content/data-engineering/performance-tuning.tsx).
The lesson, workshop and quick answer were inspected, but all eight advertised
topics have not yet been assigned finished dispositions. This partial batch
corrects claims about Spark action/job counts, shuffles, pruning, broadcast
memory and diagnostics. The salted join uses separate key and salt columns.
The cache example now executes both consumers before releasing the cache.

The dbt examples now distinguish append-offset assumptions, null-safe
watermarks, complete partition replacement and adapter-specific semantics;
they still require validated source contracts, late-data recovery and concurrent
writer coordination. The SQL comparison preserves NULL-key semantics, and
the Delta maintenance example uses a dry run with explicit retention review.
The [dbt incremental guide](https://docs.getdbt.com/docs/build/incremental-models)
and [strategy reference](https://docs.getdbt.com/docs/build/incremental-strategy)
describe filtering and adapter support; the
[Delta utility documentation](https://docs.delta.io/latest/delta-utility.html)
describes VACUUM retention and concurrent-reader risks. The
[Spark cache API](https://spark.apache.org/docs/latest/api/python/reference/pyspark.sql/api/pyspark.sql.DataFrame.cache.html)
documents its storage level.

`python3 scripts/test-de-performance-watermark.py` adapts the extracted
watermark predicate to SQLite and checks empty targets, inclusive boundaries,
and exclusion of older or null timestamps; it also compares the extracted SQL
queries with duplicate groups and NULL keys. This does not execute dbt,
PostgreSQL, Spark, Delta Lake or a cloud warehouse, and the bounded watermark
does not solve late-data recovery. `npm run validate:de`, `npm run lint` and
`npm run build` passed; lint retained three unrelated warnings. The local
production preview showed the corrected SQL and cache examples. Production
deployment and live verification of this partial batch remain pending.

The follow-up reconciles additional interview answers, error diagnoses and
optimization advice with the examples, corrects the case-study arithmetic,
and adds an executable offline late-data classification exercise. The
[Databricks CLI reference](https://docs.databricks.com/aws/en/dev-tools/cli/reference/jobs-commands)
documents the positional job ID and default wait and timeout. The command has
not been executed against Databricks. The Data Engineering quick answer has no
other matching registry entry. The case study is illustrative, not measured
production data.

For the follow-up, `npm run validate:de`, the SQLite performance test,
`npm run lint`, and `npm run build` passed; lint retained three unrelated
warnings. The local production route displayed the new exercise, positional
CLI command and corrected case-study totals. These checks do not verify any
external integrations. Commit `826bd44` was deployed; Vercel reported it ready
and the official lesson displayed the exercise and CLI command.

The next partial correction qualifies executor-memory, shuffle and spill
diagnostics, warehouse cost and window-function claims. The first validation
attempt stalled in the Python syntax-check subprocess and was stopped; a
subsequent `npm run validate:de`, `npm run lint`, and `npm run build` passed.
Lint retained three unrelated warnings. Commit `bb56664` was deployed; Vercel
reported it ready and the official lesson displayed the diagnostic corrections.

Remaining review: finish checking the complete lesson, exercises and references
and assign all eight topic dispositions with locators and rationales. The new
exercise demonstrates a fixed overlap in a single assumed timezone; it does
not implement a production ingestion or reconciliation system. Provider-specific
integrations and actual learner duration remain unverified.

## Next

Finish lesson 46 and continue sequentially. Eleven lessons and 65 tags remain
without a finished disposition in this ledger. External service integrations
and advertised reading times remain unverified.
