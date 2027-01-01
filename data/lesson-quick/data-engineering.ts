import type { LessonQuick } from '@/lib/lesson-quick'

const E = '/learn/data-engineering'

// SQL examples run on FreshCart and Python examples with python3 (scripts/quick-results.ts);
// shell, Airflow, Terraform and dbt snippets are shown as code.
export const DE_QUICK: Record<string, LessonQuick> = {
  [`${E}/what-is-data`]: {
    answer: 'Data is a recorded representation, such as an observation, a measurement, a plan or a fictional example. Digital systems commonly represent it as binary bits grouped into bytes; an encoding or data type determines how those bytes are interpreted.',
    points: [
      'A recorded observation is not automatically accurate; preserve its context and source.',
      'One byte is 8 bits and holds 256 values.',
      'The data type decides size and correctness: int32 vs int64, float vs decimal.',
    ],
    example: {
      label: 'The same text and numbers as bytes',
      lang: 'python',
      code: `text = "Hi"
print(list(text.encode("utf-8")), [format(b, "08b") for b in text.encode("utf-8")])
print("int32 max:", 2**31 - 1)
print(0.1 + 0.2 == 0.3)`,
    },
    check: {
      question: 'How many distinct values can one byte hold?',
      options: ['8', '128', '256', '1024'],
      answer: 2,
      explanation: 'A byte is 8 bits, and 2⁸ = 256 combinations.',
    },
  },

  [`${E}/what-is-data-engineering`]: {
    answer: 'Data engineering builds and operates systems that make data useful and reliable. Generation, ingestion, storage, transformation, serving and operations are useful activities, but their order and ownership depend on the architecture.',
    points: [
      'Data engineers often build pipelines and platforms alongside analysts, scientists and other engineers; responsibilities can overlap.',
      'Maintaining existing pipelines is a large part of the job.',
      'SQL and Python are the core skills.',
    ],
    example: {
      label: 'A pipeline in miniature: extract, transform, load',
      lang: 'python',
      code: `from decimal import Decimal

raw = ["2024-03-01,milk,3.50", "2024-03-01,bread,", "2024-03-02,milk,3.50"]   # extract

rows = []
for line in raw:                                   # transform
    date, item, price = line.split(",")
    if price:
        rows.append({"date": date, "item": item, "price": Decimal(price)})

warehouse = {}                                     # load
for r in rows:
    warehouse[r["date"]] = warehouse.get(r["date"], Decimal("0")) + r["price"]
print({day: str(total) for day, total in warehouse.items()}, "| dropped", len(raw) - len(rows), "bad row")`,
    },
    check: {
      question: 'Which activity coordinates dependencies and monitors pipeline runs?',
      options: ['Serving', 'Storage', 'Generation', 'Orchestration and operations'],
      answer: 3,
      explanation: 'Orchestration coordinates dependencies; operations also monitors and responds to failures across the pipeline. The order of storage and transformation depends on the design.',
    },
  },

  [`${E}/how-data-moves`]: {
    answer: 'Trace data through source, ingestion, validated storage, modeled outputs and consumers. Landing and Bronze/Silver/Gold are one useful design, not a mandatory path. Define and reconcile the boundaries actually operated.',
    points: [
      'Respect each source’s access rules and workload limits, whether it serves operations or publishes analytical data.',
      'Retain landing-zone data only for an approved replay window; define access and deletion rules.',
      'Each layer has a contract consumers can rely on.',
    ],
    example: {
      label: 'From raw orders to a gold-layer daily revenue figure',
      lang: 'sql',
      code: `SELECT order_date,
       COUNT(*) AS delivered_orders,
       ROUND(SUM(total_amount), 2) AS revenue
FROM orders
WHERE order_status = 'Delivered'
GROUP BY order_date
ORDER BY order_date
LIMIT 5;`,
    },
    check: {
      question: 'Why keep the raw landing-zone copy after it has been cleaned?',
      options: ['Regulators always require it', 'Retained inputs can support replay within the approved window', 'It always makes queries faster', 'A copy is always needed'],
      answer: 1,
      explanation: 'Retained inputs can support replay after a logic change if the required data and metadata remain available. Snapshots, source history or backups may also support recovery; follow retention and deletion policies.',
    },
  },

  [`${E}/de-ecosystem`]: {
    answer: 'Data engineering tools span languages, source systems, ingestion, message brokers, storage, table formats, warehouses, processing, orchestration, serving and quality/observability. Categories overlap and evolve; understand the problem before choosing a tool.',
    points: [
      'Category knowledge transfers, but learning time and hands-on requirements vary.',
      'Python and SQL are useful foundations; stacks differ.',
      'Pick tools to fit the company stack, not the hype.',
    ],
    example: {
      label: 'One typical stack, category by category',
      lang: 'text',
      code: `Ingestion        Fivetran / Airbyte / custom Python
Message broker   Apache Kafka
Object storage   Amazon S3
Table format     Delta Lake / Apache Iceberg
Warehouse        Snowflake / BigQuery
Processing       Spark / dbt (SQL)
Orchestration    Airflow / Dagster
Serving          BI tools / data APIs
Quality          dbt tests / Great Expectations`,
      static: true,
    },
    check: {
      question: 'Which category does Apache Airflow belong to?',
      options: ['Warehouse', 'Orchestration', 'Message broker', 'Table format'],
      answer: 1,
      explanation: 'Airflow schedules and coordinates tasks. Operators may run code or invoke other systems; task execution and data storage depend on the deployment.',
    },
  },

  [`${E}/de-vs-other-roles`]: {
    answer: 'The four roles emphasize different questions: data engineers ask whether data is available and reliable; analysts examine what happened and why; data scientists investigate patterns, predictions, and experiments; ML engineers operationalize models. These are common emphases, not fixed boundaries; pipeline ownership may be shared or combined.',
    points: [
      'Pipeline, dashboard, and model ownership can overlap; confirm team boundaries and expected deliverables.',
      'Analysts often work with SQL and BI tools, but responsibilities vary by organization.',
      'ML engineers turn models into reliable production services.',
    ],
    example: {
      label: 'The same orders data, four roles\' questions',
      lang: 'text',
      code: `Data engineer   Did last night's orders load completely and on time?
Data analyst    Which store had the most revenue in March?
Data scientist  How many orders will each store get next week?
ML engineer     How do we serve that forecast to the app in 50 ms?`,
      static: true,
    },
    check: {
      question: 'Who typically owns the pipeline that loads raw orders into the warehouse?',
      options: ['Data analyst', 'Data engineer', 'Data scientist', 'ML engineer'],
      answer: 1,
      explanation: 'Data engineers commonly own ingestion, although analysts, platform engineers or other roles may share that responsibility on a particular team.',
    },
  },

  [`${E}/de-usa-job-market`]: {
    answer: 'There is no reliable universal list of required skills or degree alternatives for a Data Engineer title. Compare dated postings for a defined role, location, and level; separate required from preferred skills and report missing compensation data. A portfolio can show capability, but cannot guarantee that an employer will waive a degree requirement.',
    points: [
      'A deep project can show end-to-end decisions more clearly than several unconnected clones.',
      'Read job descriptions for the skills they list, not the title.',
      'Education and experience requirements vary; assess each posting and present verifiable project evidence.',
    ],
    example: {
      label: 'Fictional posting excerpts—not a representative sample',
      lang: 'text',
      code: `"3+ years with Python and SQL"        → must-have
"Experience with Airflow or Dagster"  → orchestration
"Snowflake, dbt"                      → warehouse + transformation
"Kafka a plus"                        → nice to have
"Build reliable, tested pipelines"    → idempotency, tests, monitoring`,
      static: true,
    },
    check: {
      question: 'Which item provides direct, reviewable evidence of your engineering decisions?',
      options: ['Many short tutorial projects', 'One deep, well-documented project', 'A long list of tools on the résumé', 'A higher GPA'],
      answer: 1,
      explanation: 'A well-documented project can show design choices, validation and limitations; it does not guarantee a hiring outcome or replace an employer\'s stated requirements.',
    },
  },

  [`${E}/data-types-structured`]: {
    answer: 'Structured data uses an explicit schema for its modeled records; semi-structured data carries labels or nested fields whose shape may vary; “unstructured” describes content not organized into a fixed tabular model, though files and metadata still have structure. Choose handling from the contract and task.',
    points: [
      'Structured data can be easy to query, but incompatible schema changes can break consumers.',
      'CSV looks structured but does not enforce types or consistent fields; validate it.',
      'Flatten nested data only when the engine or downstream contract needs tabular rows.',
    ],
    example: {
      label: 'Flattening semi-structured JSON into rows',
      lang: 'python',
      code: `import json

event = json.loads('{"order": 1042, "customer": {"id": 7, "city": "Austin"}, "items": [{"sku": "A1", "qty": 2}, {"sku": "B4", "qty": 1}]}')
for item in event["items"]:
    print(event["order"], event["customer"]["city"], item["sku"], item["qty"])`,
    },
    check: {
      question: 'Which example is commonly described as semi-structured because it has named, potentially varying fields?',
      options: ['A PostgreSQL table', 'A JSON API response', 'A product photo', 'A scanned PDF'],
      answer: 1,
      explanation: 'A JSON response can carry named fields and varying nested shapes. These categories describe how data is modeled and can overlap; a particular JSON contract can also enforce a fixed schema.',
    },
  },

  [`${E}/data-formats`]: {
    answer: 'CSV, JSON and Avro often represent data as records, while Parquet and ORC organize data by column. A compatible engine can use column projection and, when supported and useful, metadata to skip data. Actual performance depends on the query, data layout and reader.',
    points: [
      'Choose formats for the workload; converting CSV to Parquet can help repeated analytical queries but has a conversion cost.',
      'Avro carries a schema and is common on Kafka.',
      'Column encodings and compression can reduce storage; savings depend on the data and settings.',
    ],
    example: {
      label: 'Row-oriented vs column-oriented layout of the same table',
      lang: 'python',
      code: `rows = [("1001", "Austin", 59.69), ("1002", "Denver", 27.97), ("1003", "Austin", 17.95)]

row_layout = [value for row in rows for value in row]
column_layout = {name: [row[i] for row in rows] for i, name in enumerate(["order_id", "city", "total"])}
print("row file:   ", row_layout)
print("column file:", column_layout)
print("SUM(total) reads only:", column_layout["total"])`,
    },
    check: {
      question: 'How can a Parquet reader reduce data reads for SELECT SUM(amount)?',
      options: ['It is always cached', 'It can read the amount column without reading other data columns', 'It automatically sorts the data', 'It skips all metadata'],
      answer: 1,
      explanation: 'Column projection lets a compatible reader select the amount column; metadata is also read, and speed depends on the engine, file layout, and workload.',
    },
  },

  [`${E}/databases-internals`]: {
    answer: 'Database engines vary. PostgreSQL stores data and indexes in pages, caches pages in memory, and uses WAL for recovery. WAL must be flushed before its changed page is written to disk; the page may already have changed in memory. MVCC usually lets ordinary reads and writes proceed without blocking each other, but locks and conflicts still occur.',
    points: [
      'A B-tree search navigates logarithmic tree levels; matching entries, table fetches and caching affect total work. Other index types differ.',
      'LSM-tree designs buffer writes and compact sorted files; evaluate write, read and space trade-offs for the workload.',
      'PostgreSQL WAL supports crash recovery, but backups and tested restores are still essential.',
    ],
    example: {
      label: 'A query plan: index search vs full scan',
      lang: 'sql',
      code: `EXPLAIN QUERY PLAN
SELECT first_name FROM customers WHERE customer_id = 7;`,
    },
    check: {
      question: 'How does PostgreSQL WAL support crash recovery?',
      options: ['It makes every read faster', 'It records changes so recovery can redo them', 'It makes every table smaller', 'It automatically creates indexes'],
      answer: 1,
      explanation: 'WAL must reach durable storage before its changed data page is written to disk. A synchronous commit normally flushes its commit WAL before acknowledgement; settings and reliable storage affect durability.',
    },
  },

  [`${E}/sql-vs-nosql`]: {
    answer: 'Choose a database by access pattern, transaction scope, consistency, operations and cost, not by "SQL vs NoSQL". Relational, key-value, document, wide-column and graph models overlap in capabilities; guarantees depend on the product and configuration.',
    points: [
      'Relational databases can be useful for related data and flexible queries; other models can also support these needs.',
      'Redis can be used as a cache or primary store; assess persistence, failover, recovery and the data-loss budget.',
      'Cassandra tables are often designed around important queries; indexes and other access paths have different costs.',
    ],
    example: {
      label: 'An order as a document; a relational model could use orders, items and customers tables',
      lang: 'json',
      code: `{
  "order_id": 1002,
  "customer": { "id": 2, "name": "Liam Williams" },
  "items": [
    { "product": "Jasmine Rice", "qty": 1, "price": 8.99 },
    { "product": "Large Eggs", "qty": 1, "price": 5.99 }
  ]
}`,
      static: true,
    },
    check: {
      question: 'Which store fits rate limiting with counters per user per minute?',
      options: ['A document database', 'A key-value store like Redis', 'A graph database', 'A data warehouse'],
      answer: 1,
      explanation: 'A Redis counter with expiry is one possible fit. Atomic update and expiry, enforcement, failure behavior and operational guarantees still need design and testing.',
    },
  },

  [`${E}/warehouse-lake-lakehouse`]: {
    answer: 'A warehouse is an analytical system commonly used for modeled data and SQL. A lake often holds varied data in object storage. A lakehouse combines lake storage with analytical table capabilities; transactions, governance and performance depend on the format, engine and configuration.',
    points: [
      'Warehouse and lake costs depend on storage, compute, access, maintenance and the workload.',
      'A lake needs ownership, discovery, validation and access controls; file layout and partitioning should fit its queries.',
      'A lakehouse can support BI and ML on shared tables, but additional copies or serving layers may still be needed.',
    ],
    example: {
      label: 'A lakehouse table: Parquet files plus a transaction log',
      lang: 'text',
      code: `s3://lake/silver/orders/
  _delta_log/00000000000000000041.json   ← commits make files visible atomically
  order_date=2024-03-14/part-0001.parquet
  order_date=2024-03-15/part-0001.parquet`,
      static: true,
    },
    check: {
      question: 'What can a compatible transactional table format add to a data lake?',
      options: ['Guaranteed lower total cost', 'Coordinated table snapshots and transactions', 'Automatic governance', 'A BI tool'],
      answer: 1,
      explanation: 'Delta Lake, Iceberg and Hudi use different metadata designs to manage table state. Transaction guarantees depend on supported operations, readers, writers and configuration.',
    },
  },

  [`${E}/schemas-tables-keys`]: {
    answer: 'A database schema can be a namespace for objects; a table schema describes columns, types and constraints. Tables may declare keys and indexes, but their presence, enforcement and effect depend on the engine and design.',
    points: [
      'Choose identifier types for the expected range, source contract and interoperability; a signed 32-bit INTEGER tops out at about 2.1 billion.',
      'For exact monetary amounts, choose DECIMAL or integer minor units with suitable range, scale and rounding rules.',
      'For PostgreSQL event instants, TIMESTAMPTZ represents an instant; preserve the original named zone separately if needed.',
    ],
    example: {
      label: 'Keys that tie two tables together',
      lang: 'sql',
      code: `SELECT o.order_id, o.customer_id, c.first_name
FROM orders AS o
JOIN customers AS c ON c.customer_id = o.customer_id   -- matching columns; enforcement depends on schema
LIMIT 4;`,
    },
    check: {
      question: 'Why can FLOAT be unsuitable for exact monetary calculations?',
      options: ['It uses too much space', 'It cannot represent most decimal fractions exactly', 'It cannot be indexed', 'It is slow to sum'],
      answer: 1,
      explanation: 'Binary floating point approximates many decimal fractions. Decimal arithmetic can represent appropriate finite decimal values exactly, but precision, scale, division and rounding rules still matter.',
    },
  },

  [`${E}/acid-transactions`]: {
    answer: 'ACID describes atomicity, consistency, isolation and durability. Their practical guarantees depend on the database, transaction boundary, isolation, configuration and failure model.',
    points: [
      'PostgreSQL uses WAL and transaction state for recovery; settings and reliable storage matter. Other engines can use different mechanisms.',
      'Isolation levels trade anomalies against concurrency.',
      'Business rules beyond constraints must be checked by your pipeline.',
    ],
    example: {
      label: 'Rollback discards these transactional changes',
      lang: 'sql',
      code: `BEGIN;
UPDATE products SET unit_price = unit_price * 2;
ROLLBACK;

SELECT product_name, unit_price FROM products LIMIT 3;`,
    },
    check: {
      question: 'Which property governs whether concurrent transactions can see uncommitted changes?',
      options: ['Atomicity', 'Consistency', 'Isolation', 'Durability'],
      answer: 2,
      explanation: 'Isolation governs concurrent visibility and anomalies. Some databases or isolation levels allow dirty reads; PostgreSQL maps READ UNCOMMITTED to READ COMMITTED.',
    },
  },

  [`${E}/python-for-de`]: {
    answer: 'Python for data engineering is about reliable plumbing: streaming large files in chunks, calling APIs with auth, pagination and rate limits, retrying only transient errors, logging in a structured way, and writing small functions you can test.',
    points: [
      'Process large files incrementally; measure memory across readers, transformations and sinks.',
      'Retry transient errors with backoff; fail fast on permanent ones.',
      'Read configuration and secrets from the environment.',
    ],
    example: {
      label: 'Stream a file in fixed-size chunks with a generator',
      lang: 'python',
      code: `import csv, io

def chunks(reader, size):
    batch = []
    for row in reader:
        batch.append(row)
        if len(batch) == size:
            yield batch
            batch = []
    if batch:
        yield batch

data = io.StringIO("id,amount\\n" + "\\n".join(f"{i},{i * 10}" for i in range(1, 8)))
for n, batch in enumerate(chunks(csv.DictReader(data), size=3), start=1):
    print(f"batch {n}: {len(batch)} rows, total {sum(int(r['amount']) for r in batch)}")`,
    },
    check: {
      question: 'Which error should a pipeline retry?',
      options: ['401 Unauthorized', 'A schema validation failure', 'A 503 Service Unavailable', 'A missing configuration value'],
      answer: 2,
      explanation: '503 may be transient; retry safe operations with bounded backoff. The others generally need a change before retrying.',
    },
  },

  [`${E}/sql-for-de`]: {
    answer: 'Data engineers lean on a few advanced SQL tools daily: window functions (ROW_NUMBER, RANK, LAG, running totals), CTEs to structure multi-step logic, deduplication with ROW_NUMBER, and careful NULL handling.',
    points: [
      'Deduplicate with ROW_NUMBER using a meaningful, stable ordering and unique tie-breaker.',
      'Choose a LAG or LEAD default only when it matches the business rule.',
      'COALESCE turns NULLs into explicit defaults.',
    ],
    example: {
      label: 'Keep only each customer\'s latest order',
      lang: 'sql',
      code: `WITH ranked AS (
  SELECT customer_id, order_id, order_date,
         ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY order_date DESC, order_id DESC) AS rn
  FROM orders
)
SELECT customer_id, order_id, order_date
FROM ranked
WHERE rn = 1
ORDER BY customer_id
LIMIT 5;`,
    },
    check: {
      question: 'Which window function can select one row per group when you partition and filter to rn = 1?',
      options: ['RANK', 'DENSE_RANK', 'ROW_NUMBER', 'COUNT'],
      answer: 2,
      explanation: 'ROW_NUMBER assigns a unique sequence within each partition. Filtering to rn = 1 keeps one row; use a stable unique tie-breaker in ORDER BY when the chosen row must be reproducible.',
    },
  },

  [`${E}/linux-shell`]: {
    answer: 'Data engineers use the shell daily to inspect servers and files: check disk space (df -h, du -sh), read logs (tail, grep), count and rank values (cut | sort | uniq -c), manage permissions (chmod) and schedule jobs (cron).',
    points: [
      'Investigate available disk space, inodes and quotas when appropriate.',
      'cut | sort | uniq -c works for simple delimiters, not arbitrary quoted CSV.',
      'Choose permissions using least privilege, including directory permissions and ACLs.',
    ],
    example: {
      label: 'Rank the most frequent error codes in a log',
      lang: 'bash',
      code: `df -h /data                       # is the disk full?
grep ERROR pipeline.log | cut -d' ' -f4 | sort | uniq -c | sort -rn | head -5
ls -l ~/.secrets/warehouse.env    # inspect permissions; do not print the secret
crontab -l                        # inspect scheduled jobs`,
      static: true,
    },
    check: {
      question: 'Which permission fits a file that holds credentials?',
      options: ['777', '755', '644', '600'],
      answer: 3,
      explanation: '600 grants owner read/write through the Unix mode bits, but privileged access, ACLs and other controls also matter.',
    },
  },

  [`${E}/git-for-data`]: {
    answer: 'Git records committed versions of pipeline code, SQL models and configuration. Teams can stage and commit changes, then use branches, pull requests and configured checks to review them before deployment.',
    points: [
      'GitHub Flow uses short-lived branches; protection and checks require configuration.',
      'Keep secrets and sensitive data out of Git; reviewed synthetic fixtures may be appropriate.',
      'A revert preserves history but may conflict or require separate data repair.',
    ],
    example: {
      label: 'A feature branch from start to pull request',
      lang: 'bash',
      code: `git switch -c fix/orders-dedup
git add models/silver/orders.sql
git commit -m "Deduplicate orders by latest updated_at"
git push -u origin fix/orders-dedup     # open a pull request; configured checks may run`,
      static: true,
    },
    check: {
      question: 'Which file should never be committed?',
      options: ['models/orders.sql', 'dbt_project.yml', '.env with database passwords', 'README.md'],
      answer: 2,
      explanation: 'Secrets in history are exposed to everyone with access, even after deletion. Keep .env in .gitignore.',
    },
  },

  [`${E}/working-with-apis`]: {
    answer: 'API ingestion uses authenticated requests, provider-specific pagination and rate limits, and bounded retries for documented transient failures. Completion and safe retries depend on the provider contract; a checkpoint alone does not guarantee completeness.',
    points: [
      'Some 4xx responses, including 429, can be retryable; not every 5xx operation is safe to retry.',
      'Cursor stability and expiry depend on the provider; reconcile changing data.',
      'Persist checkpoints after durable writes and design for safe replay.',
    ],
    example: {
      label: 'Follow a cursor until there are no more pages',
      lang: 'python',
      code: `PAGES = {None: (["p1", "p2"], "c1"), "c1": (["p3", "p4"], "c2"), "c2": (["p5"], None)}

def fetch(cursor):              # stands in for an HTTP GET with ?cursor=
    return PAGES[cursor]

cursor, collected = None, []
while True:
    items, cursor = fetch(cursor)
    collected += items
    print(f"got {len(items)}, next cursor = {cursor}")
    if cursor is None:
        break
print("total", len(collected))`,
    },
    check: {
      question: 'An API answers 429 with Retry-After: 30. What should the pipeline do?',
      options: ['Retry immediately', 'Wait 30 seconds, then retry', 'Fail the run', 'Switch API keys'],
      answer: 1,
      explanation: '429 means too many requests; the server tells you exactly how long to back off.',
    },
  },

  [`${E}/files-at-scale`]: {
    answer: 'File layout affects speed and cost. Traceable names, partitioning and compaction can help when they fit the workload; pruning, parallel reads and compression depend on the format, engine and configuration.',
    points: [
      'Choose partition keys using query filters, cardinality and bytes per partition; measure catalog and listing overhead.',
      'Many small files can increase overhead. Test table-aware compaction and preserve active snapshots.',
      'ISO dates in names sort chronologically.',
    ],
    example: {
      label: 'A partitioned layout a query engine can prune',
      lang: 'text',
      code: `s3://lake/bronze/orders/
  date=2024-03-14/orders_20240314_run-8f2c.parquet
  date=2024-03-15/orders_20240315_run-91ab.parquet

WHERE date = '2024-03-15'  →  may prune other partitions if the engine recognizes the filter`,
      static: true,
    },
    check: {
      question: 'What risk can a high-cardinality customer_id partition key create?',
      options: ['It is not allowed', 'Many small partitions and increased metadata overhead', 'It always breaks compression', 'Queries cannot filter on it'],
      answer: 1,
      explanation: 'A high-cardinality key can create many small partitions and increase metadata overhead. Measure the data distribution and workload rather than treating it as universally prohibited.',
    },
  },

  [`${E}/what-is-a-pipeline`]: {
    answer: 'A data pipeline moves data from sources to destinations through stages: extract, transform, load, with orchestration and monitoring around them. Extraction is full or incremental, and loading is full replace, append or upsert.',
    points: [
      'Incremental extraction may use a reliable change position, CDC or a watermark with a documented reconciliation policy.',
      'Upserts need enforced keys, source-version ordering and conflict handling; they do not capture deletes by themselves.',
      'Every pipeline should be safe to re-run.',
    ],
    example: {
      label: 'A bounded timestamp window, with reconciliation still required',
      lang: 'sql',
      code: `-- Offline fixture; overlap and reconciliation depend on the source contract.
WITH changes(order_id, updated_at, order_status) AS (
  VALUES (1, '2024-03-20T08:00:00Z', 'placed'),
         (2, '2024-03-21T08:00:00Z', 'paid')
)
SELECT order_id, updated_at, order_status
FROM changes
WHERE updated_at >= '2024-03-20'
  AND updated_at < '2024-03-21'
ORDER BY updated_at, order_id;
-- Tied timestamps, late commits and deletes need additional handling.`,
    },
    check: {
      question: 'What supports reliable incremental extraction?',
      options: ['A full table scan each run', 'A suitable source change position and recovery policy', 'A message broker in every case', 'Parquet files in every case'],
      answer: 1,
      explanation: 'A source-provided change position or suitable watermark needs durable checkpointing, replay and reconciliation. Timestamp queries can miss late commits and deletes.',
    },
  },

  [`${E}/batch-vs-streaming`]: {
    answer: 'Batch processing runs to completion on bounded input; stream processing keeps a computation active over unbounded input and can process records continuously or in micro-batches. Micro-batching trades trigger interval for latency. Batch is often simpler, so choose a streaming design only when its latency or event-time behavior is needed.',
    points: [
      'Compare batch with existing streaming infrastructure against freshness, recovery, workload and cost.',
      'Streaming suits fraud detection, live tracking and alerting.',
      'Spark Structured Streaming defaults to micro-batch; its separate Continuous Processing mode is constrained and at-least-once.',
    ],
    example: {
      label: 'Matching latency needs to a processing model',
      lang: 'text',
      code: `Daily revenue dashboard        → batch, nightly
Inventory sync every 5 minutes → micro-batch
Card fraud check per swipe     → streaming, milliseconds`,
      static: true,
    },
    check: {
      question: 'A finance report is read once each morning. Which model fits?',
      options: ['Streaming', 'Batch', 'Micro-batch every second', 'Change data capture'],
      answer: 1,
      explanation: 'A scheduled batch is a reasonable candidate if it completes before the deadline and source completeness is verified; compare actual costs and alternatives.',
    },
  },

  [`${E}/etl-vs-elt`]: {
    answer: 'ETL transforms data before the target write. ELT loads an approved source-faithful representation into an analytical destination, then transforms it there. Neither pattern guarantees source retention or is universally cheaper; choose by data policy, recovery, workload, latency, and cost.',
    points: [
      'ELT can support a rebuild only while required inputs and metadata remain retained and accessible.',
      'ETL can minimize fields before a broad destination; ELT can use a separately governed landing layer.',
      'Compare end-to-end movement, storage, compute, operations, and governance costs for the actual workload.',
    ],
    example: {
      label: 'ELT: raw rows are loaded, then transformed in SQL',
      lang: 'sql',
      code: `-- the T in ELT: a clean view built inside the warehouse from raw data
SELECT order_id,
       UPPER(TRIM(payment_method)) AS payment_method,
       ROUND(total_amount, 2) AS total_usd
FROM orders
WHERE order_status <> 'Cancelled'
LIMIT 4;`,
    },
    check: {
      question: 'What is needed to rebuild an ELT model from earlier inputs?',
      options: ['A larger warehouse', 'The required inputs and metadata must remain retained and accessible', 'ELT must be real-time', 'The loader must discard source values'],
      answer: 1,
      explanation: 'ELT can simplify reprocessing only when the necessary source-faithful inputs and metadata still exist and are accessible.',
    },
  },

  [`${E}/ingestion-patterns`]: {
    answer: 'For relational tables, full loads refresh a snapshot, incremental extraction follows a reliable source cursor, and CDC consumes configured log/change events. None is universal; choose from source semantics, freshness, source cost and recovery needs.',
    points: [
      'A full snapshot can reconcile current state at its snapshot point; measure scan, consistency, publish and freshness.',
      'Incremental requires a complete change signal and replay-safe sink; a current-row query alone cannot reveal hard deletes.',
      'CDC is asynchronous and configured; delete events, before images and recovery depend on source support, identity, offsets and retention.',
    ],
    example: {
      label: 'An incremental run with a commit-ordered cursor',
      lang: 'python',
      code: `source = [
    {"id": 1, "change_seq": 101},
    {"id": 2, "change_seq": 104},
    {"id": 3, "change_seq": 109},
]
watermark = 103  # saved by the previous run
# Assumption: this source cursor is monotonic with commit visibility.
changed = [row for row in source if row["change_seq"] > watermark]
destination = {}
for row in changed:
    destination[row["id"]] = row  # idempotent current-state merge by key
next_watermark = max((row["change_seq"] for row in changed), default=watermark)
print("loaded ids", sorted(destination), "| next checkpoint", next_watermark)
# In production, persist next_watermark only after the sink transaction commits.`,
    },
    check: {
      question: 'Which mechanism can emit a log-derived hard-delete event when the source and connector support it?',
      options: ['A current-row query alone', 'Configured change data capture', 'A created_at watermark', 'A full snapshot only'],
      answer: 1,
      explanation: 'Configured CDC can emit a delete event from supported change logs. A full snapshot can reconcile current state later, but a query over surviving rows alone cannot identify the deleted key.',
    },
  },

  [`${E}/change-data-capture`]: {
    answer: 'Configured change data capture (CDC) turns supported committed source changes into events. PostgreSQL logical decoding and Debezium can publish selected row changes to Kafka; available operations and before/after values depend on publications, table filters, source identity, connector settings, and snapshot mode.',
    points: [
      'A logical slot can retain WAL and consume source disk; configured limits can invalidate the slot and require resynchronization.',
      'Events carry an operation and key; full before/after values are not guaranteed and depend on source identity and connector settings.',
      'The outbox pattern atomically stores business state and an event row; relays and consumers still need replay-safe handling.',
    ],
    example: {
      label: 'A simplified update event; before values depend on source settings',
      lang: 'json',
      code: `{
  "op": "u",
  "before": { "order_id": 1003 },
  "after":  { "order_id": 1003, "order_status": "Delivered" },
  "source": { "table": "orders", "lsn": 24023128 }
}`,
      static: true,
    },
    check: {
      question: 'What can happen if a PostgreSQL logical replication slot stops advancing?',
      options: ['Nothing; slots do not retain WAL', 'Required WAL can consume disk, or a configured limit can invalidate the slot', 'PostgreSQL always deletes the slot immediately', 'All source writes stop immediately'],
      answer: 1,
      explanation: 'A logical slot retains WAL/resources needed for decoding, subject to server/provider limits. Monitor disk headroom and slot health; a limit can invalidate the slot and require a recovery plan.',
    },
  },

  [`${E}/batch-pipeline-from-scratch`]: {
    answer: 'Validate config, read the checkpoint, extract chunks, validate and transform, merge accepted rows, quarantine rejects, then checkpoint only after both writes succeed. Atomic replacement protects the local file, not a distributed Snowflake transaction. Replays need idempotent destination keys; DLQ consumers should deduplicate source keys. Timestamp overlap covers only measured lateness.',
    points: [
      'Fail at startup on missing configuration; advance only after destination merges and DLQ appends succeed.',
      'Use same-filesystem atomic checkpoint replacement; use CDC or reconciliation when timestamp lateness is not bounded.',
      'Reject duplicate source keys before MERGE and measure rejected rows against all extracted rows, including all-invalid batches.',
    ],
    example: {
      label: 'An atomic checkpoint: write, then rename',
      lang: 'python',
      code: `import json, os

def save_checkpoint(path, value):
    tmp = path + ".tmp"
    with open(tmp, "w") as f:
        json.dump({"watermark": value}, f)
    os.replace(tmp, path)            # atomic: readers see old or new, never half

save_checkpoint("checkpoint.json", "2024-03-15")
with open("checkpoint.json") as f:
    print(json.load(f))`,
    },
    check: {
      question: 'When should a batch pipeline save its checkpoint?',
      options: ['Before extracting', 'Right after extracting', 'After destination writes and required quarantine writes succeed', 'Only on failure'],
      answer: 2,
      explanation: 'Advancing before either required write succeeds can skip data. Quarantined rows still need a separate replay process, and timestamp overlap has limits.',
    },
  },

  [`${E}/idempotency-atomicity`]: {
    answer: 'For the same logical input and source version, idempotency preserves business state across repeats. Atomicity is all-or-nothing only within a defined commit boundary; safe recovery also needs durable checkpoints and replay-safe external effects.',
    points: [
      'Use an upsert with an enforced unique key and a version guard where stale replay is possible.',
      'Persist fixed interval bounds and a stable composite cursor; fixed bounds do not freeze mutable source data.',
      'Commit output before advancing a checkpoint, and make replay safe across separate stores and external effects.',
    ],
    example: {
      label: 'Running the same upsert twice changes nothing the second time',
      lang: 'sql',
      code: `CREATE TABLE daily_revenue (day TEXT PRIMARY KEY, revenue REAL);

INSERT INTO daily_revenue
SELECT order_date, ROUND(SUM(total_amount), 2) FROM orders
WHERE order_status = 'Delivered' AND order_date = '2024-03-01' GROUP BY order_date
ON CONFLICT(day) DO UPDATE SET revenue = excluded.revenue;

INSERT INTO daily_revenue
SELECT order_date, ROUND(SUM(total_amount), 2) FROM orders
WHERE order_status = 'Delivered' AND order_date = '2024-03-01' GROUP BY order_date
ON CONFLICT(day) DO UPDATE SET revenue = excluded.revenue;

SELECT * FROM daily_revenue;`,
    },
    check: {
      question: 'Which load can preserve business state when the same input is replayed?',
      options: ['INSERT every extracted row', 'Upsert the same values on an enforced unique key', 'Append with a new run ID', 'COPY into a table with no keys'],
      answer: 1,
      explanation: 'A deterministic same-value upsert with an enforced key can preserve business state. Updates that increment counters or accept stale versions need additional controls.',
    },
  },

  [`${E}/error-handling-retries`]: {
    answer: 'Reliable pipelines classify failures using the operation and data contract, then retry only safe, transient work within an attempt and deadline budget. They honor HTTP Retry-After, restart whole PostgreSQL transactions for serialization failures/deadlocks, quarantine explicit row-contract violations, and block publication when required cohorts are incomplete.',
    points: [
      'Retry only classified, repeatable work within attempt, time, per-call timeout, and load budgets; reconcile ambiguous writes or use stable idempotency.',
      'Use capped backoff with jitter, honor Retry-After delay-seconds/HTTP-date, and restart the entire transaction for PostgreSQL 40001/40P01.',
      'Persist explicit row-contract failures to a governed DLQ; redrive idempotently and block publication when a required cohort is incomplete.',
    ],
    example: {
      label: 'Capped exponential retry windows; full jitter samples within each cap',
      lang: 'python',
      code: `base, cap = 1.0, 30.0
retry_caps = [min(base * 2 ** (retry - 1), cap) for retry in range(1, 6)]
print(retry_caps)  # [1, 2, 4, 8, 16]
# Each retry delay is randomized within its cap; stop when the deadline is reached.`,
    },
    check: {
      question: 'A write request times out after it may have committed. What should happen before replay?',
      options: ['Retry immediately with a new request ID', 'Use a stable idempotency key or reconcile the write outcome', 'Treat the timeout as a bad row', 'Return an empty successful result'],
      answer: 1,
      explanation: 'A timeout does not prove that the remote write failed. A stable idempotency contract or reconciliation prevents duplicate side effects.',
    },
  },

  [`${E}/pipeline-orchestration`]: {
    answer: 'Airflow orchestrates workflow state, dependencies, retries and recovery. In Airflow 3.4.1, timetables define scheduled runs and intervals: bare cron uses a trigger timetable with a zero-width interval; CronDataIntervalTimetable represents completed windows. Backfills explicitly select historical runs, reprocessing behavior and concurrency.',
    points: [
      'Choose an orchestrator when dependencies, recovery, operations, and service needs justify its cost; cron can still suit a small independent job.',
      'Airflow 3.4.1 logical dates and intervals depend on the timetable and trigger type; use data_interval_start/end and validate manual-run configuration.',
      'Catchup is distinct from backfill; make the reprocessing policy, bundle version, and concurrency bounds explicit for historical repairs.',
    ],
    example: {
      label: 'Airflow 3.4.1 DAG processing an explicit daily interval',
      lang: 'python',
      code: `import pendulum
from airflow.sdk import CronDataIntervalTimetable, DAG, get_current_context, task

@task
def extract_orders():
    context = get_current_context()
    start = context["data_interval_start"]
    end = context["data_interval_end"]
    print(f"Read orders in [{start}, {end})")

@task
def load_orders():
    print("Validate and publish the staged order data")

with DAG(
    dag_id="orders_daily",
    start_date=pendulum.datetime(2026, 1, 1, tz="UTC"),
    schedule=CronDataIntervalTimetable("0 6 * * *"),
    catchup=False,
):
    extract_orders() >> load_orders()`,
      static: true,
    },
    check: {
      question: 'In Airflow 3.4.1, a DAG runs at 06:00 UTC on March 17. How do a bare cron schedule and CronDataIntervalTimetable differ?',
      options: [
        'Bare cron defaults to a trigger timetable with a zero-width March 17 06:00 interval; CronDataIntervalTimetable can process [March 16 06:00, March 17 06:00) with the interval start as logical date.',
        'Both schedules always process March 16 because every Airflow run is one day behind.',
        'Both schedules use the worker clock and ignore their timetable.',
        'The timetable changes the date only for backfills, not scheduled runs.',
      ],
      answer: 0,
      explanation: 'Airflow 3.4.1 uses CronTriggerTimetable by default for a bare cron expression; its default interval is zero-width. An explicit CronDataIntervalTimetable represents the previous completed window. Always verify the actual timetable and run context.',
    },
  },

  [`${E}/data-lake-architecture`]: {
    answer: 'A data lake is an architecture for storing and making varied datasets available to workloads. It may use object storage and separate compute; schema contracts, zones, catalogs and table formats are design choices whose guarantees depend on the deployed tools.',
    points: [
      'Preserve approved inputs under explicit classification, quality, access, retention and recovery rules; catalog ownership and lineage.',
      'Use zones as contracts if they fit, and choose schemas, formats and partition layouts from consumer needs, query patterns and compatible tools.',
      'Compare storage, requests, retrieval, transfer, compute and maintenance; object consistency does not make multi-object publication atomic, and no lake is universally cheaper or faster.',
    ],
    example: {
      label: 'Zones in an S3-based lake',
      lang: 'text',
      code: `s3://lake/landing/orders/2024-03-15/export.csv      raw, as received
s3://lake/bronze/orders/date=2024-03-15/*.parquet   typed, Parquet
s3://lake/silver/orders/                            cleaned, deduplicated (Delta)
s3://lake/gold/daily_revenue/                       business-ready`,
      static: true,
    },
    check: {
      question: 'What does schema-on-read mean?',
      options: ['Schemas are checked when data is written', 'Structure is applied when data is queried', 'There is never a schema', 'Only JSON is allowed'],
      answer: 1,
      explanation: 'Schema-on-read means a consumer applies an interpretation at query time. It does not mean schema-free data: pipelines, catalogs and table formats can validate or document contracts at other boundaries.',
    },
  },

  [`${E}/medallion-architecture`]: {
    answer: 'Medallion is a design pattern for documenting datasets with different contracts. Bronze commonly retains captured source records, Silver publishes validated models at a declared grain, and Gold serves named consumers. Capture, history, quality and retention guarantees depend on each implementation.',
    points: [
      'Append-oriented Bronze can support replay, but retries, corrections, deletes and retention need explicit policies.',
      'State each table’s grain, quality checks, access rules and retained history independently of its layer name.',
      'Gold products need named consumers and documented metric, currency and restatement definitions.',
    ],
    example: {
      label: 'A simple Silver-to-Gold order-value aggregation',
      lang: 'sql',
      code: `SELECT s.store_name,
       COUNT(*) AS delivered_orders,
       ROUND(SUM(o.total_amount), 2) AS revenue
FROM orders AS o
JOIN stores AS s ON s.store_id = o.store_id
WHERE o.order_status = 'Delivered'
GROUP BY s.store_name
ORDER BY revenue DESC
LIMIT 4;

-- Example assumes one current row per delivered order and a single currency.
-- For multiple currencies, group/filter by currency before adding amounts.
-- Define whether total_amount includes tax, discounts, refunds or fees.`,
    },
    check: {
      question: 'In which layer do deduplication and type casting belong?',
      options: ['Bronze', 'Silver', 'Gold', 'Landing'],
      answer: 1,
      explanation: 'In this common design, Silver applies its declared type and quality rules. The correct layer depends on the data contract; rejected records need an auditable disposition.',
    },
  },

  [`${E}/warehouse-concepts`]: {
    answer: 'Columnar warehouses can reduce analytical scan work by reading referenced columns and pruning eligible storage units, but bytes, latency, and cost depend on the data, engine, and workload. Compare query profiles and billed metrics; distinguish persisted-result reuse from a running data cache.',
    points: [
      'Three of 200 equal-width columns is 1.5% of modeled logical payload, not a measured I/O, latency, or billing guarantee.',
      'Snowflake pruning, clustering, persisted-result reuse, and a running warehouse data cache are distinct; measure before tuning.',
      'BigQuery supports bytes-processed or capacity/slot pricing; Redshift AUTO distribution and automatic maintenance are defaults, not universal tuning prescriptions.',
    ],
    example: {
      label: 'An analytic query that touches only two columns',
      lang: 'sql',
      code: `-- FreshCart's practice fixture uses USD; one row represents one order.
SELECT payment_method, ROUND(SUM(total_amount), 2) AS order_value
FROM orders
GROUP BY payment_method
ORDER BY order_value DESC;
-- For multiple currencies, group separately. Define statuses, refunds, discounts
-- and tax before calling this revenue.`,
    },
    check: {
      question: 'Why does columnar storage compress well?',
      options: ['It deletes old data', 'Values in one column share a type and repeat often', 'It stores less precision', 'It only keeps indexes'],
      answer: 1,
      explanation: 'Grouping values by column can help some encodings, but the file format, data distribution, codec, and engine determine the actual result.',
    },
  },

  [`${E}/lakehouse-architecture`]: {
    answer: 'A lakehouse combines object storage, table-format metadata, catalogs/governance, and compute engines. ACID and interoperability depend on storage configuration, table features, and compatible readers and writers.',
    points: [
      'Compatible engines can share governed tables, but some workloads still need copies or materializations.',
      'Delta commits rely on a supported storage-specific coordination path; table commits do not deduplicate business events.',
      'Time travel needs retained metadata and data files; VACUUM and log cleanup are separate.',
    ],
    example: {
      label: 'Delta Lake: write, then read an older version',
      lang: 'python',
      code: `df.write.format("delta").mode("append").save("s3://lake/silver/orders")

latest = spark.read.format("delta").load("s3://lake/silver/orders")
yesterday = (spark.read.format("delta")
             .option("versionAsOf", 41)
             .load("s3://lake/silver/orders"))`,
      static: true,
    },
    check: {
      question: 'What must Delta Lake storage coordination provide for safe transactional writes?',
      options: ['Any successful S3 PUT is sufficient', 'A supported commit path with atomic visibility, mutual exclusion, and consistent listing', 'All writers must use the same table path', 'S3 bucket versioning makes writes transactional'],
      answer: 1,
      explanation: 'Delta relies on a compatible LogStore/commit implementation and storage guarantees. S3 multi-cluster writes require the documented coordination configuration.',
    },
  },

  [`${E}/nosql-stores-data-engineers`]: {
    answer: 'NoSQL includes different, sometimes overlapping data models. Choose by access pattern and correctness needs; keys, consistency, transaction scope, TTL, and CDC behavior are product-specific.',
    points: [
      'Document stores can suit bounded aggregates; key-value stores exact-key lookups; wide-column systems partition-first queries.',
      'Do not transfer key terminology or consistency claims between MongoDB, DynamoDB, Cassandra, and Bigtable.',
      'Analytics extraction needs a safe snapshot/CDC boundary, durable progress, idempotent replay, delete handling, and retention.',
    ],
    example: {
      label: 'A Cassandra-style partition-first primary key',
      lang: 'text',
      code: 'PRIMARY KEY ((region, event_date), event_time, order_id, event_id)',
      static: true,
    },
    check: {
      question: 'When is an expired DynamoDB TTL item guaranteed to be physically absent?',
      options: [
        'At the exact expiration timestamp',
        'Within one second',
        'After asynchronous background deletion; filter it if it must be unusable immediately',
        'Only after a manual table scan',
      ],
      answer: 2,
      explanation: 'TTL cleanup is asynchronous. An expired item may still be returned before deletion, so enforce application validity separately when timing matters.',
    },
  },

  [`${E}/data-modelling`]: {
    answer: 'Dimensional modelling organizes declared-grain facts and descriptive dimensions. A star schema is one common analytical shape, not a universal performance guarantee; choose and test the model against its measures, history, and query workload.',
    points: [
      'Declare the grain first: exactly what one fact row represents. Facts hold measures or record events without measures; dimensions provide descriptive context. Keep every measure and relationship true to the grain.',
      'A surrogate key can identify a dimension version, but is optional and may be an integer or hash; a hash is not encryption or collision-proof. For SCD Type 2 event-time joins, use a stored version key or validated half-open time range, not a current-row filter. Conformed dimensions align shared meanings; aggregate facts to a compatible grain before joining when raw rows can multiply.',
      'dbt snapshots record observed states, not every source change. Incremental merge keys do not recover late rows filtered by a high-water mark. Ratios need their numerator, denominator, population, and grain; do not sum or average them without a defined aggregation rule.',
    ],
    example: {
      label: 'A star query: a fact table joined to two dimensions',
      lang: 'sql',
      code: `SELECT p.category, s.city, SUM(oi.line_total) AS sales   -- fact: order_items
FROM order_items AS oi
JOIN products AS p ON p.product_id = oi.product_id        -- product dimension
JOIN orders   AS o ON o.order_id = oi.order_id
JOIN stores   AS s ON s.store_id = o.store_id             -- store dimension
GROUP BY p.category, s.city
ORDER BY sales DESC
LIMIT 5;`,
    },
    check: {
      question: 'What is the grain of a fact table?',
      options: ['Its number of columns', 'Exactly what one row represents', 'Its storage format', 'Its refresh schedule'],
      answer: 1,
      explanation: 'For example "one row per order line". Every measure and key in the table must fit that grain.',
    },
  },

  [`${E}/slowly-changing-dimensions`]: {
    answer: 'Slowly changing dimensions define how modeled attribute changes affect history. Types 0–7 cover original-value retention, overwrite, version rows, bounded previous-value columns, mini-dimensions and hybrid/current-state access. Type 2 preserves captured versions when its source and retention process record them; snapshots do not guarantee every source transition.',
    points: [
      'Choose a policy per attribute: current state, event-time history, original value, or a combination.',
      'For Type 2, close the old interval and add the new version atomically at one defined boundary.',
      'Join by the stored version key or a tested half-open event-time range; do not use the current row for historical attribution.',
    ],
    example: {
      label: 'A Type 2 history: a customer moves cities',
      lang: 'sql',
      code: `CREATE TABLE dim_customer (
  customer_sk INT PRIMARY KEY,
  customer_id INT NOT NULL,
  city TEXT NOT NULL,
  valid_from TEXT NOT NULL, -- ISO-8601 dates sort chronologically as text
  valid_to TEXT,
  is_current BOOLEAN NOT NULL,
  CHECK (valid_to IS NULL OR valid_to > valid_from)
);
INSERT INTO dim_customer VALUES (1, 7, 'Austin', '2023-01-01', NULL, 1);

BEGIN;
UPDATE dim_customer SET valid_to = '2024-03-01', is_current = 0
WHERE customer_id = 7 AND is_current = 1;
INSERT INTO dim_customer
  (customer_sk, customer_id, city, valid_from, valid_to, is_current)
VALUES (2, 7, 'Denver', '2024-03-01', NULL, 1);
COMMIT;

-- The end boundary is exclusive: 2024-03-01 matches Denver, not Austin.
SELECT city
FROM dim_customer
WHERE customer_id = 7
  AND '2024-03-01' >= valid_from
  AND (valid_to IS NULL OR '2024-03-01' < valid_to);`,
    },
    check: {
      question: 'Which SCD type represents captured attribute changes with a new row per version?',
      options: ['Type 0', 'Type 1', 'Type 2', 'Type 3'],
      answer: 2,
      explanation: 'Type 2 adds a row for each captured version. Type 1 overwrites, while Type 3 stores bounded previous-value history in another column.',
    },
  },

  [`${E}/data-vault`]: {
    answer: 'Data Vault 2.0 separates declared business-key identities (Hubs), relationships (Links) and payload history (Satellites). Deterministic hashes can support independent key computation, but identity scope, canonical encoding, temporal semantics and loading constraints still need explicit design.',
    points: [
      'Define whether keys are source-local or enterprise-wide before hashing; hash encoding must preserve meaningful distinctions.',
      'Choose append-only or end-dated satellite history, and separate warehouse load time from optional business-effective time.',
      'PIT structures and dimensional marts are optional design choices; benchmark query trade-offs and govern source reconciliation.',
    ],
    example: {
      label: 'Source-qualified, unambiguous deterministic hash keys',
      lang: 'python',
      code: `import hashlib
import json

def hash_key(source_namespace, business_key):
    payload = json.dumps(
        ["hub-v1", source_namespace, business_key],
        ensure_ascii=False,
        separators=(",", ":"),
    ).encode("utf-8")
    return hashlib.sha256(payload).hexdigest()

print("same_source_same_key:", hash_key("crm", "42") == hash_key("crm", "42"))
print("different_sources_differ:", hash_key("crm", "42") != hash_key("erp", "42"))
print("null_differs_from_empty:", hash_key("crm", None) != hash_key("crm", ""))`,
    },
    check: {
      question: 'What does a Data Vault hub store?',
      options: ['Descriptive attributes', 'Business keys', 'Aggregated metrics', 'Relationships'],
      answer: 1,
      explanation: 'Hubs record declared business-key identities; Links model relationships; Satellites hold related payload and history.',
    },
  },

  [`${E}/data-quality`]: {
    answer: 'Data quality covers completeness, accuracy, consistency, timeliness, uniqueness at the declared grain and validity. Tests and monitors provide evidence about specific properties; a separate publication decision records the run, owner, failures, exception scope and held, partial or published result.',
    points: [
      'Test explicit invariants at source, transformation and serving boundaries, and reconcile independently.',
      'A dbt test, runtime error and publication decision are different states with different responses.',
      'Persist exception scope and recovery evidence so held or partial publication can be reproduced.',
    ],
    example: {
      label: 'A few concrete quality checks over the FreshCart orders fixture',
      lang: 'sql',
      code: `SELECT 'missing order_id' AS check_name, COUNT(*) AS failures FROM orders WHERE order_id IS NULL
UNION ALL
SELECT 'duplicate order_id', COUNT(*) FROM (
  SELECT order_id FROM orders WHERE order_id IS NOT NULL GROUP BY order_id HAVING COUNT(*) > 1
) duplicate_keys
UNION ALL
SELECT 'null customer', COUNT(*) FROM orders WHERE customer_id IS NULL
UNION ALL
SELECT 'negative total', COUNT(*) FROM orders WHERE total_amount < 0
UNION ALL
SELECT 'unknown status', COUNT(*) FROM orders
WHERE order_status IS NULL
   OR order_status NOT IN ('Delivered', 'Processing', 'Cancelled', 'Returned');`,
    },
    check: {
      question: 'Which dbt test checks that non-null orders.customer_id values exist in customers?',
      options: ['unique', 'not_null', 'accepted_values', 'relationships'],
      answer: 3,
      explanation: 'relationships checks non-null values against another model\'s key. Add not_null separately if customer_id is required.',
    },
  },

  [`${E}/data-contracts-schema-evolution`]: {
    answer: 'A data contract records semantic meaning, units, quality, delivery, replay, ownership and change policy. Compatibility is a reader/writer and format-specific guarantee; dbt contracts, registry checks and application fixtures validate different parts of the rollout.',
    points: [
      'Test old/new writer-reader pairs and retained replay data; registry compatibility alone does not prove every consumer is safe.',
      'Avro defaults, Protobuf field numbers and JSON Schema closed-object rules are different format mechanics.',
      'Expand, migrate, reconcile and retire only after dbt/warehouse constraints, backfill, mixed-version and rollback evidence are verified.',
    ],
    example: {
      label: 'Check exact INR paise-to-rupees backfill parity with decimal SQL',
      lang: 'sql',
      code: `WITH payment_versions(payment_id, old_amount_paise, new_amount_rupees) AS (
  VALUES
    ('p-17', 12500, CAST(125.00 AS DECIMAL(12, 2))),
    ('p-18', 500, CAST(5.00 AS DECIMAL(12, 2))),
    ('p-19', 300, CAST(4.00 AS DECIMAL(12, 2)))
),
checks AS (
  SELECT payment_id,
         old_amount_paise IS NULL OR new_amount_rupees IS NULL AS missing,
         CASE WHEN old_amount_paise IS NOT NULL AND new_amount_rupees IS NOT NULL
              THEN CAST(old_amount_paise AS DECIMAL(12, 2)) / 100 <> new_amount_rupees
              ELSE FALSE END AS mismatched
  FROM payment_versions
)
SELECT COUNT(*) AS compared,
       SUM(CASE WHEN missing THEN 1 ELSE 0 END) AS missing,
       SUM(CASE WHEN mismatched THEN 1 ELSE 0 END) AS mismatched
FROM checks;`,
    },
    check: {
      question: 'Under the usual Schema Registry terminology, what does BACKWARD compatibility check?',
      options: [
        'Whether a new reader can read data written with the previous schema',
        'Whether an old reader can read data written with the new schema',
        'Whether producer and consumer deployments happen at the same time',
        'Whether all semantic business rules are true',
      ],
      answer: 0,
      explanation: 'BACKWARD checks new-reader/old-writer resolution. Confirm the exact mode semantics and history scope for the registry you use.',
    },
  },

  [`${E}/monitoring-observability`]: {
    answer: 'Data observability monitors consumer-visible freshness and completeness using expected intervals, source progress, committed publication and quality results. Missing intervals need run-aware identity, while retries and alerts need deduplicated incident state. Logs, bounded metrics and appropriately scoped traces support diagnosis.',
    points: [
      'Persist expected intervals before execution so missed schedules remain detectable; run_id may remain null until a run starts.',
      'Correlate stable orchestration run IDs with task attempts; do not treat run IDs as trace IDs.',
      'Deduplicate alerts by pipeline interval and fault boundary, and resolve after verified publication.',
    ],
    example: {
      label: 'Find expected pipeline intervals that were not published',
      lang: 'python',
      code: `expected = {
    ("silver_orders", "2026-03-17T06:00:00Z"),
    ("silver_orders", "2026-03-17T07:00:00Z"),
}
published = {
    ("silver_orders", "2026-03-17T06:00:00Z"),
}
missing = sorted(expected - published)
print(f"expected={len(expected)} published={len(published)} missing={len(missing)}")
for pipeline, interval_end in missing:
    print(f"MISSING {pipeline} interval_end={interval_end}")`,
    },
    check: {
      question: 'What should a scheduled pipeline SLO denominator include?',
      options: [
        'Every expected due interval, including runs that never started',
        'Only successful task runs',
        'Only intervals containing at least one row',
        'The number of tasks in the DAG',
      ],
      answer: 0,
      explanation: 'Record the expected schedule before execution, then count each due consumer interval against the agreed completion and publication criteria.',
    },
  },

  [`${E}/data-governance`]: {
    answer: 'Data governance makes data findable, traceable, protected and compliant: a catalogue so people can discover datasets, lineage to trace each column back to its source, access control (with PII masking) so the right people see the right data, and policies for regulations such as GDPR.',
    points: [
      'Column-level lineage shows the impact of a schema change before you make it.',
      'Use synthetic or appropriately de-identified non-production data. Masking and tokenization must fit the consumer and threat model; stable hashes remain linkable pseudonymous data, and a scan with no matches does not prove a column is non-personal.',
      'Tools such as DataHub ingest metadata from dbt, warehouses and Airflow.',
    ],
    example: {
      label: 'Illustrative display masking — not an access-control policy',
      lang: 'sql',
      code: `SELECT SUBSTR(first_name, 1, 1) || '***' AS first_name_masked,
       '***' AS email_masked
FROM customers
LIMIT 3;
-- A query expression is not an access-control boundary.
-- City or a stable customer key may still be identifying.`,
    },
    check: {
      question: 'What does column-level lineage tell you?',
      options: ['Who owns the table', 'Which source columns feed each downstream column', 'The table\'s size', 'Its refresh schedule'],
      answer: 1,
      explanation: 'It traces each column back to its sources, so you can see what a change upstream would break.',
    },
  },

  [`${E}/security-compliance`]: {
    answer: 'Data engineers use least-privilege identities, protect personal data in transit and at rest, and implement approved privacy-request workflows. GDPR and CCPA scope, rights, exceptions, and deadlines differ, so technical controls must follow the responsible privacy owner’s decision.',
    points: [
      'Test actual permissions with each service and analyst identity; role names alone do not prove least privilege.',
      'Prefer synthetic non-production data; stable hashes and pseudonyms can remain linkable personal data.',
      'Track approved request scope and destination-level verification; a SQL DELETE or scheduled key deletion is not proof of completion.',
    ],
    example: {
      label: 'A transactional deletion is only one step',
      lang: 'sql',
      code: `-- Disposable FreshCart playground data only; this is not a complete rights workflow.
-- Run only after the responsible privacy owner approves the request and scope.
BEGIN;
DELETE FROM orders WHERE customer_id = 20;
DELETE FROM customers WHERE customer_id = 20;
COMMIT;

-- This verifies only the customers table in this in-memory example.
SELECT COUNT(*) AS remaining
FROM customers
WHERE customer_id = 20;`,
    },
    check: {
      question: 'Which right lets a person ask a company to delete their personal data?',
      options: ['Right to portability', 'Right to erasure', 'Right to object', 'Purpose limitation'],
      answer: 1,
      explanation: 'The right and response depend on the applicable law, request verification, scope, conditions, and exceptions. A completed SQL transaction is only one destination’s evidence.',
    },
  },

  [`${E}/streaming-data`]: {
    answer: 'A stream can process a sequence of records without a known final boundary; sources can also stop or provide bounded ranges. A durable partitioned log adds partition append order and replay within retention or compaction, while consumer groups track independent positions. Ordering, delivery and replay depend on the source, configuration and sink.',
    points: [
      'Broker append order is partition-scoped; consumer completion and business-event order need separate handling.',
      'Retention/compaction and checkpoints bound replay; external sinks need idempotency or reconciliation.',
      'Event time differs from ingestion and processing time; watermarks and allowed lateness are engine-specific.',
    ],
    example: {
      label: 'Two consumers reading the same log at their own offsets',
      lang: 'python',
      code: `log = ["order_created:1001", "order_paid:1001", "order_created:1002", "order_shipped:1001"]
offsets = {"billing": 0, "analytics": 0}

def poll(consumer, n):
    start = offsets[consumer]
    batch = log[start:start + n]
    offsets[consumer] += len(batch)
    return batch

print("billing  ", poll("billing", 3))
print("analytics", poll("analytics", 1))
print("offsets  ", offsets)`,
    },
    check: {
      question: 'In an append-oriented audit design, how can a mistake be corrected without overwriting the original retained event?',
      options: ['Edit the event in place', 'Append a new correcting event', 'Delete the partition', 'Restart the producer'],
      answer: 1,
      explanation: 'A correction event can preserve an audit trail while the original remains retained. Other designs and retention or deletion policies may behave differently.',
    },
  },

  [`${E}/stream-processing-spark-flink`]: {
    answer: 'A stream processor incrementally computes results over potentially unbounded or bounded input. Event-time windows use the time carried by each event; watermarks let the engine advance event-time state, but do not prove later arrivals are impossible. Spark and Flink expose different lateness, execution, recovery and sink contracts.',
    points: [
      'Spark Structured Streaming defaults to micro-batch; its separate Continuous Processing mode has restricted support and at-least-once guarantees.',
      'Flink DataStream window allowed lateness defaults to zero; configure late firings or a side output when the product needs them.',
      'A checkpoint is not automatically exactly-once delivery to an arbitrary external sink.',
    ],
    example: {
      label: 'Assign synthetic delivery events to five-minute event-time windows',
      lang: 'python',
      code: `events = [("order-a", 305), ("order-b", 301), ("late-order", 200)]
window_seconds = 300

for event_id, event_time in events:
    start = (event_time // window_seconds) * window_seconds
    print(f"{event_id}: [{start}, {start + window_seconds})")`,
    },
    check: {
      question: 'What is the default allowed lateness for a Flink DataStream window?',
      options: ['Zero; late records after the window watermark are dropped', 'The window duration', 'Unlimited', 'It automatically writes late records to a side output'],
      answer: 0,
      explanation: 'Flink window operators default allowed lateness to zero. A positive value retains state for late firings; a side output for late records must be configured separately.',
    },
  },

  [`${E}/message-brokers-queues`]: {
    answer: 'A message broker decouples producers and consumers while preserving product-specific work distribution, acknowledgement, replay and ordering rules. A queue competes workers for work; a topic or subscription model can fan out retained or independently consumed event data.',
    points: [
      'Ack/visibility, retry, redrive and delete behavior differ across RabbitMQ, SQS, Pub/Sub, Service Bus, NATS and Kafka.',
      'A stable inbox/effect or outbox relay separates broker acknowledgement from database or external-sink completion.',
      'Kafka exact-once is scoped; external APIs and databases need idempotency or reconciliation.',
    ],
    example: {
      label: 'A queue competes workers; independent subscriptions preserve separate positions',
      lang: 'python',
      code: `events = ["evt-1", "evt-2", "evt-3"]
workers = {"w1": [], "w2": []}
for i, event in enumerate(events):
    workers["w1" if i % 2 == 0 else "w2"].append(event)

print("queue work:", workers)
print("billing subscription:", events)
print("analytics subscription:", events)`,
    },
    check: {
      question: 'Several services must each receive every order event. Which fits?',
      options: ['A work queue', 'A topic with one subscription per service', 'A cron job', 'A shared database table'],
      answer: 1,
      explanation: 'Independent subscriptions or consumer groups let separate services observe the feed. A competing work queue divides deliveries instead.',
    },
  },

  [`${E}/distributed-systems`]: {
    answer: 'Distributed data systems spread data and work across machines, so guarantees must be stated per operation and failure state. CAP, replica lag, quorum intersection, partition skew, and retry semantics create different trade-offs rather than one universal label.',
    points: [
      'Consistency ranges from linearizable to eventual; the exact operation and failure state determine the guarantee.',
      'Fixed quorums use W + R > N for overlap, but reconciliation and concurrent versions still matter.',
      'Wall-clock skew, partition hot spots, and data skew affect ordering, load balance, and correctness differently.',
    ],
    example: {
      label: 'Hash partitioning spreads keys across shards',
      lang: 'python',
      code: `import hashlib

def shard(key, shards=3):
    return int(hashlib.md5(key.encode()).hexdigest(), 16) % shards

placement = {}
for customer in ["cust-1", "cust-2", "cust-3", "cust-4", "cust-5", "cust-6"]:
    placement.setdefault(shard(customer), []).append(customer)
print(dict(sorted(placement.items())))`,
    },
    check: {
      question: 'During a network partition, what does the CAP theorem say you must choose between?',
      options: ['Speed and cost', 'Consistency and availability', 'Durability and isolation', 'Reads and writes'],
      answer: 1,
      explanation: 'During a partition, a distributed service cannot guarantee both linearizability and a non-error response to every request at every non-failed node. Actual behavior depends on the operation and configuration.',
    },
  },

  [`${E}/performance-tuning`]: {
    answer: 'Tune performance by benchmarking a representative workload and identifying the critical path: too much data read (I/O), heavy computation (CPU), spill (memory), or large movement (network). Apply and verify the smallest change that improves validated end-to-end latency or cost.',
    points: [
      'Preserve exact results and recovery behavior before treating an optimization as successful.',
      'AQE and broadcast thresholds are runtime/version-dependent; verify the physical plan and measured memory.',
      'Report cost per accepted record or interval, not only elapsed time.',
    ],
    example: {
      label: 'Broadcasting a small dimension in Spark',
      lang: 'python',
      code: `from pyspark.sql.functions import broadcast

orders = spark.read.parquet("s3://lake/silver/orders").where("order_date = '2024-03-15'")
stores = spark.read.parquet("s3://lake/silver/stores")          # 10 rows

daily = orders.join(broadcast(stores), "store_id").groupBy("city").sum("total_amount")`,
      static: true,
    },
    check: {
      question: 'Which strategy can avoid shuffling the large side when the join and memory budget permit it?',
      options: ['Sort-merge join', 'Broadcast join of the small table', 'Cartesian join', 'A full outer join'],
      answer: 1,
      explanation: 'A supported broadcast join can avoid repartitioning the large side for that join, but broadcasting moves data and other stages may still shuffle. Verify the plan and memory.',
    },
  },

  [`${E}/cicd-pipelines`]: {
    answer: 'CI/CD for data tests pipeline changes before they reach production: each pull request builds and tests the changed models in an isolated environment (often a zero-copy clone of production), and merges deploy automatically. Data bugs look like valid numbers, so the testing has to be thorough.',
    points: [
      'Use separate dev, CI and production environments.',
      'Slim CI builds only the changed models and their dependents.',
      'Block a merge when tests fail.',
    ],
    example: {
      label: 'A pull-request job that tests only what changed',
      lang: 'yaml',
      code: `on: pull_request
jobs:
  dbt-ci:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: pip install dbt-snowflake
      - run: dbt build --select state:modified+ --defer --state prod-artifacts/`,
      static: true,
    },
    check: {
      question: 'What does dbt build --select state:modified+ run?',
      options: ['Every model', 'Changed models and everything downstream of them', 'Only tests', 'Only seeds'],
      answer: 1,
      explanation: 'state:modified picks changed models; the + adds their dependents, which is what slim CI needs.',
    },
  },

  [`${E}/infrastructure-as-code`]: {
    answer: 'Infrastructure as code defines cloud resources (buckets, warehouses, roles) in version-controlled files and applies them with a tool such as Terraform: init, then plan to preview changes, then apply. State maps the code to real resources and is shared remotely with locking.',
    points: [
      'Always read the plan before applying.',
      'Use protected remote state and backend locking supported by the pinned Terraform version.',
      'Changes go through pull requests like any other code.',
    ],
    example: {
      label: 'A Terraform resource for a data bucket',
      lang: 'text',
      code: `resource "aws_s3_bucket" "lake" {
  bucket = "acme-data-lake-prod"
  tags   = { team = "data", env = "prod" }
}

$ terraform plan     # + aws_s3_bucket.lake will be created
$ terraform apply`,
      static: true,
    },
    check: {
      question: 'Which Terraform command shows what will change without changing anything?',
      options: ['terraform init', 'terraform plan', 'terraform apply', 'terraform state rm'],
      answer: 1,
      explanation: 'plan compares code with state and real resources and prints the changes; apply makes them.',
    },
  },

  [`${E}/system-design-de`]: {
    answer: 'Data system design follows a framework: clarify requirements (volume, velocity, latency, consistency, cost), estimate capacity, define the data model, sketch the architecture, choose and justify components, then address the hard problems and failure modes.',
    points: [
      'Ask about requirements before drawing anything.',
      'Back tool choices with capacity numbers.',
      'Explain how the design fails and how you would know.',
    ],
    example: {
      label: 'A back-of-the-envelope capacity estimate',
      lang: 'python',
      code: `events_per_day = 50_000_000
bytes_per_event = 500
per_day_gb = events_per_day * bytes_per_event / 1e9
peak_per_sec = events_per_day / 86_400 * 3          # assume 3x the average at peak
print(f"{per_day_gb:.0f} GB/day raw, {per_day_gb * 365 / 1000:.1f} TB/year")
print(f"peak about {peak_per_sec:,.0f} events/second")`,
    },
    check: {
      question: 'What should come first in a system design interview?',
      options: ['Pick Kafka and Spark', 'Clarify requirements such as volume and latency', 'Draw the architecture', 'Estimate cloud cost'],
      answer: 1,
      explanation: 'Every later choice depends on the requirements; a design for 10 thousand events a day differs from one for 10 million.',
    },
  },

  [`${E}/de-interview-questions`]: {
    answer: 'Data engineering interviews cover Python (generators, error handling), SQL (window functions, deduplication), pipeline design (idempotency, incremental loads, backfills), modelling (star schema, SCD Type 2), Spark and Kafka internals, and system design, plus how you handled real incidents.',
    points: [
      'Name the mechanism that makes a pipeline idempotent.',
      'Know RANK vs DENSE_RANK vs ROW_NUMBER cold.',
      'Tell incident stories with impact, cause, fix and prevention.',
    ],
    example: {
      label: 'A favourite pattern: keys that repeat (customers with 2+ orders)',
      lang: 'sql',
      code: `SELECT customer_id, COUNT(*) AS orders
FROM orders
GROUP BY customer_id
HAVING COUNT(*) > 1
ORDER BY orders DESC, customer_id
LIMIT 5;`,
    },
    check: {
      question: 'A pipeline sometimes runs twice for the same day. What design keeps the result correct?',
      options: ['Add more logging', 'Make the load idempotent, for example an upsert on a natural key', 'Run it less often', 'Use a bigger cluster'],
      answer: 1,
      explanation: 'An idempotent write produces the same final state no matter how many times it runs.',
    },
  },
}
