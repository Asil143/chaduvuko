import type { Metadata } from 'next'
import Link from 'next/link'
import { LearnLayout } from '@/components/content/LearnLayout'
import { Callout } from '@/components/content/Callout'
import { KeyTakeaways } from '@/components/content/KeyTakeaways'
import { DEWorkshop, WorkshopCode, WorkshopAnswer } from '@/components/content/DEWorkshop'

export const metadata: Metadata = {
  title: 'Data Warehouse vs Data Lake vs Lakehouse — Data Engineering | Chaduvuko',
  description:
    'Compare warehouses, lakes, and lakehouses using practical examples of storage, transactions, governance, and cost.',
}

const sectionStyle = { marginBottom: 56 }
const paragraphStyle = { fontSize: 15, lineHeight: 1.9, marginBottom: 18 }
const headingStyle = { fontSize: 'clamp(20px, 2.5vw, 28px)', fontWeight: 900, marginBottom: 18 }
const subheadingStyle = { fontSize: 18, fontWeight: 800, margin: '28px 0 12px' }
const cardStyle = { background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: '20px 24px', marginBottom: 16 }

export default function WarehouseLakeLakehouseModule() {
  return (
    <LearnLayout
      title="Data Warehouse vs Data Lake vs Lakehouse"
      description="Compare analytical architectures by workload, reliability, governance, and cost."
      section="Data Engineering — Lesson 11"
      readTime="45 min"
    >
      <section style={sectionStyle}>
        <h2 style={headingStyle}>One reporting problem, several architectures</h2>
        <p style={paragraphStyle}>
          A fictional marketplace needs hourly revenue reports, raw events for replay,
          and product images for model training. Its order database serves checkout,
          so heavy analytical queries could compete with customers. The team must
          choose where to store and process each dataset, and how to keep the reports
          trustworthy.
        </p>
        <p style={paragraphStyle}>
          A <strong>data warehouse</strong> organizes data for analytical queries.
          A <strong>data lake</strong> stores datasets in files or objects, often
          including raw and unstructured data. A <strong>lakehouse</strong> combines
          lake storage with table-management and analytical capabilities. These are
          architectural patterns, not mutually exclusive products: a modern warehouse
          can query external files, and a lake can be well governed.
        </p>
        <Callout type="info">
          The architecture name alone does not guarantee performance, transactions,
          access control, data quality, or low cost. Establish the exact behavior of
          the selected service, table format, engine, catalog, and configuration.
        </Callout>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>1. Data warehouses</h2>
        <p style={paragraphStyle}>
          A warehouse typically provides managed tables, SQL, analytical execution,
          access controls, and a place to publish shared metrics. Many use columnar
          storage, compression, and parallel execution. Separating reporting from
          checkout can isolate workloads, but ingestion introduces its own latency,
          costs, and operational responsibilities.
        </p>
        <p style={paragraphStyle}>
          Traditional designs emphasize modeled, typed data. Modern warehouses may
          also ingest semi-structured data or query external files. Declaring a schema
          is not the same as proving data quality: a valid amount can still be wrong,
          and constraint enforcement varies by product and table type. For example,
          Snowflake standard and hybrid tables have different constraint behavior.
        </p>
        <h3 style={subheadingStyle}>An analytical query</h3>
        <p style={paragraphStyle}>
          This PostgreSQL-style SQL assumes one row per order, a UTC timestamp,
          amounts stored as integer cents, and a completed status. The output grain
          is one row per UTC day. Other engines may require different syntax.
        </p>
        <WorkshopCode language="sql">{`SELECT (created_at AT TIME ZONE 'UTC')::date AS order_day_utc,
       COUNT(*) AS order_count,
       SUM(amount_cents) AS revenue_cents
FROM orders
WHERE status = 'completed'
GROUP BY 1
ORDER BY 1;`}</WorkshopCode>
        <p style={paragraphStyle}>
          Define refunds, currencies, late updates, and reporting cutoffs before
          calling this revenue. Query speed depends on data layout, indexes,
          workload, compute, and the execution plan; benchmark rather than assuming
          a warehouse is always faster or that a transactional database cannot
          perform analytics.
        </p>
        <h3 style={subheadingStyle}>Why columnar storage helps analytical scans</h3>
        <p style={paragraphStyle}>
          An order might contain a customer ID, delivery address, status, timestamp,
          and amount. A revenue report needs only the status, timestamp, and amount.
          A column-oriented layout can read the relevant columns without reading
          every other column in full. Compression, partition pruning, and parallel
          execution can reduce or distribute work further, depending on the engine
          and data layout. A selective indexed lookup may favor a different layout.
        </p>
        <WorkshopCode>{`Operational question: "Show order 101 and its delivery details"
  → point lookup, usually a few rows, frequently updated
Analytical question: "Revenue by day for 90 days"
  → aggregate many orders, read a few columns, filter by time

These are workload tendencies, not exclusive database capabilities.
Compare plans and concurrency under representative load.`}</WorkshopCode>
        <h3 style={subheadingStyle}>Strengths and limits to evaluate</h3>
        <p style={paragraphStyle}>
          Warehouses can centralize reporting, use managed compute, offer SQL access
          to BI tools, and provide role-based controls. Costs include ingestion,
          retained data, query compute, and optional services. Check access to raw
          files and ML tools, concurrency limits, service-specific SQL, data export,
          and how quickly upstream changes reach the report. Separating compute
          from storage is also available in many modern warehouses; it is not unique
          to lakehouses.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>2. Data lakes</h2>
        <p style={paragraphStyle}>
          A lake commonly stores source files in object storage or a distributed
          filesystem. JSON, CSV, Parquet, images, and other formats can coexist.
          Keeping a controlled copy of source data can help replay and investigation;
          it does not mean retaining everything indefinitely. Ownership, access,
          retention, and quality checks are still necessary.
        </p>
        <h3 style={subheadingStyle}>Schema on read and schema evolution</h3>
        <p style={paragraphStyle}>
          An object store can accept a file without interpreting its rows. A reader
          can later apply a schema or infer one. Inference is not validation:
          missing fields, incompatible types, changed units, and corrupt records
          need explicit handling. A producer can also validate data before it lands.
          Schema-on-read and schema-on-write can coexist in the same platform.
        </p>
        <WorkshopCode>{`orders/day=2026-03-01/batch-01.json
  {"order_id": 101, "amount_cents": 1200}
orders/day=2026-03-02/batch-02.json
  {"order_id": 102, "amount_cents": "unknown", "channel": "web"}

The second amount is not a valid integer. Decide whether to reject,
quarantine, or correct it using an agreed data contract.
Do not silently treat it as zero.`}</WorkshopCode>
        <p style={paragraphStyle}>
          A <strong>data swamp</strong> is a collection that consumers cannot readily
          find, understand, or trust. Prevent it with dataset ownership, a catalog,
          access policies, documented contracts, freshness checks, and reconciliation.
          Parquet and partitioning can improve particular analytical workloads, but
          neither replaces governance. Choose file sizes and partitions based on
          measured queries, not a universal rule.
        </p>
        <h3 style={subheadingStyle}>A lake ingestion contract</h3>
        <WorkshopCode>{`Dataset: marketplace orders                  Owner: orders team
Input:   JSON batches; event_id and shop_id  Frequency: hourly
Landing: restricted original files            Retention: policy-defined
Checks:  parseability, required fields, valid currency, duplicate IDs
Invalid: quarantine with batch ID and reason; alert owner
Publish: record batch identity and completeness before consumers read
Monitor: freshness, counts, source totals, retries, and access`}</WorkshopCode>
        <p style={paragraphStyle}>
          This is a fictional example contract, not a guarantee of any storage
          service. Object storage can replace and delete objects; changing one
          record in a plain file usually requires producing a replacement file or
          using an additional table mechanism. Schema inference on one batch does
          not prove that earlier or later batches use compatible types.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>3. Lakehouses and table formats</h2>
        <p style={paragraphStyle}>
          In a lakehouse, a table format such as Delta Lake, Apache Iceberg, or
          Apache Hudi maintains table metadata in addition to data files. Compatible
          readers use that metadata to identify a committed table state. The formats,
          engines, catalogs, and supported operations differ; check the versions and
          interoperability you actually deploy.
        </p>
        <WorkshopCode>{`Storage objects  → data and metadata files
File format      → how an individual file encodes rows and columns
Table format     → table metadata, snapshots or timeline, and commit rules
Catalog          → discovery and, depending on design, commit coordination
Query engine     → reads the table and executes SQL or other operations
Governance       → permissions, ownership, monitoring, retention, and audit`}</WorkshopCode>
        <h3 style={subheadingStyle}>Why a committed snapshot matters</h3>
        <p style={paragraphStyle}>
          Imagine a job writing three files. If it fails after writing two, a reader
          that simply lists a directory might see an incomplete batch. A table-format
          writer can stage files, validate the commit, and publish a new table state.
          Compatible readers use the committed snapshot rather than treating every
          file in the directory as live. Uncommitted files may still require cleanup.
        </p>
        <p style={paragraphStyle}>
          S3 provides strong read-after-write consistency for object PUT and DELETE
          operations, but that does not make a set of independently written objects
          a single atomic table transaction. A catalog, table protocol, compatible
          readers and writers, and supported storage configuration matter.
        </p>
        <Callout type="info">
          A table transaction is not automatically an atomic transaction across
          multiple tables, a source system, and an external dashboard. Design
          checkpoints, retries, and reconciliation for the whole pipeline.
        </Callout>
        <h3 style={subheadingStyle}>Concurrent writers and evolution</h3>
        <p style={paragraphStyle}>
          Delta Lake uses optimistic concurrency control: writers stage changes,
          then validate before committing; conflicting operations can fail. Iceberg
          uses atomic metadata commits and validates retries. Hudi offers different
          concurrency modes with configuration requirements. Test the actual
          storage and writer combination, and retry only when the operation is safe.
        </p>
        <p style={paragraphStyle}>
          Table formats can support schema evolution and updates or deletes, but
          feature support and physical implementation differ by engine and version.
          Iceberg can evolve supported schemas and partition layouts without rewriting
          existing data; not every change or reader works identically everywhere.
        </p>
        <h3 style={subheadingStyle}>Delta Lake, Apache Iceberg, and Apache Hudi</h3>
        <div style={{ overflowX: 'auto', marginBottom: 20 }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14, lineHeight: 1.7 }}>
            <thead>
              <tr>
                {['Format', 'Table management', 'Evaluate before choosing'].map((heading) => (
                  <th key={heading} style={{ textAlign: 'left', padding: 12, borderBottom: '1px solid var(--border)', minWidth: 160 }}>{heading}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ['Delta Lake', 'A transaction log records table changes; compatible readers select a snapshot.', 'Writer and storage coordination, supported table features, conflict handling and retention.'],
                ['Apache Iceberg', 'Table metadata and manifests describe snapshots and their files.', 'Catalog configuration, engine support, schema and partition evolution, snapshot expiration.'],
                ['Apache Hudi', 'A timeline tracks table actions; copy-on-write and merge-on-read have different read/write trade-offs.', 'Query mode, writer concurrency configuration, compaction, and engine compatibility.'],
              ].map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, index) => <td key={index} style={{ padding: 12, verticalAlign: 'top', borderBottom: '1px solid var(--border)' }}>{cell}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p style={paragraphStyle}>
          For example, Hudi copy-on-write updates create new base files, whereas
          merge-on-read can combine updates from logs with base files and requires
          compaction. These choices shift work between writes, reads, and maintenance.
          Do not read the data files directly as if every file represented the
          current table: the table-aware reader must honor metadata and delete handling.
        </p>
        <h3 style={subheadingStyle}>Optional hands-on: read two Delta snapshots</h3>
        <p style={paragraphStyle}>
          In a separately configured PySpark session with a compatible Delta Lake
          version, run this local-only example. It writes a new temporary table,
          appends another order, and compares version 0 with the current version.
          Follow the <a href="https://docs.delta.io/latest/quick-start.html">official setup guide</a>;
          this site does not provide Spark or execute this integration.
        </p>
        <WorkshopCode language="python">{`from pathlib import Path
from tempfile import TemporaryDirectory

# Requires an existing Spark session configured with Delta Lake.
with TemporaryDirectory() as workdir:
    path = str(Path(workdir) / "orders")
    spark.createDataFrame([(1, 1200)], ["order_id", "amount_cents"]) \\
        .write.format("delta").save(path)
    spark.createDataFrame([(2, 2000)], ["order_id", "amount_cents"]) \\
        .write.format("delta").mode("append").save(path)

    before = spark.read.format("delta").option("versionAsOf", 0).load(path)
    current = spark.read.format("delta").load(path)
    print("version 0:", before.count())  # 1
    print("current:", current.count())   # 2`}</WorkshopCode>
        <p style={paragraphStyle}>
          This illustrates snapshots, not concurrent writers or production recovery.
          Historical reads require retained metadata and files. The temporary
          directory is removed at the end; never run cleanup against a production table.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>4. Compare the trade-offs</h2>
        <div style={{ overflowX: 'auto', marginBottom: 20 }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14, lineHeight: 1.7 }}>
            <thead>
              <tr>
                {['Question', 'Warehouse', 'Lake', 'Lakehouse'].map((heading) => (
                  <th key={heading} style={{ textAlign: 'left', padding: 12, borderBottom: '1px solid var(--border)', minWidth: 150 }}>{heading}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ['Data and schema', 'Managed tables; often structured and semi-structured', 'Files in various formats; validation can happen before or after landing', 'Files plus table metadata; supported schema changes vary'],
                ['Transactions', 'Check product and transaction scope', 'Object operations alone do not provide multi-file table commits', 'Table-level commit guarantees depend on format and configuration'],
                ['Query and compute', 'Typically managed SQL analytics', 'Engine reads files; performance depends on layout and compute', 'Compatible engine reads a table snapshot; benchmark the workload'],
                ['Governance', 'Configure roles, policies, catalog and audit', 'Configure policies, catalog, ownership and quality checks', 'Same governance work, plus table and catalog permissions'],
                ['Cost', 'Storage, compute, ingestion and service charges', 'Storage, requests, transfer, compute and operations', 'Lake costs plus table maintenance, catalog and compute'],
                ['History', 'Retention and restore depend on the service', 'Object versions or backups may be configured', 'Time travel requires retained metadata and data files'],
              ].map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, index) => (
                    <td key={index} style={{ padding: 12, verticalAlign: 'top', borderBottom: '1px solid var(--border)' }}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p style={paragraphStyle}>
          Open formats can improve portability, but do not eliminate migration
          work, feature incompatibilities, managed-service dependencies, or egress
          charges. Compare a representative end-to-end workload, not storage price alone.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>5. A practical combined architecture</h2>
        <p style={paragraphStyle}>
          In the fictional marketplace, one reasonable starting design is:
        </p>
        <WorkshopCode>{`Order database / events
  → ingestion with durable checkpoints and source change handling
  → restricted raw landing area with a defined retention policy
  → validated order table: one current row per order
  → daily revenue model: one row per UTC day
  → SQL dashboard

Product images → restricted object storage
               → catalog of image IDs, ownership and training eligibility`}</WorkshopCode>
        <p style={paragraphStyle}>
          The validated table could be in a warehouse or a lakehouse. The choice
          depends on requirements, costs, and team skills. If the team uses bronze,
          silver, and gold labels, define what each means locally: these names do
          not force a particular storage format or guarantee a quality level.
          Ingestion tools move source data; dbt can transform data already accessible
          to its configured platform.
        </p>
        <h3 style={subheadingStyle}>A safe delivery checklist</h3>
        <ol style={{ ...paragraphStyle, paddingLeft: 24 }}>
          <li>Record source ownership, dataset grain, schema, freshness, and permitted use.</li>
          <li>Coordinate the initial snapshot and incremental changes, including deletes.</li>
          <li>Make retries idempotent and advance checkpoints only after durable processing.</li>
          <li>Validate counts and business totals against the source; quarantine invalid records.</li>
          <li>Monitor lag, failures, permissions, and cost; test restore and replay.</li>
        </ol>
        <p style={paragraphStyle}>
          Row counts alone cannot prove correctness: a missing order and a duplicated
          order can cancel out. Compare stable keys, totals, and relevant partitions
          as well as counts.
        </p>
        <h3 style={subheadingStyle}>One staged migration, without replacing everything</h3>
        <p style={paragraphStyle}>
          Suppose reporting already works in a warehouse, but the marketplace needs
          reproducible ML training and raw event replay. First establish a retention
          policy and baseline report totals. Next land a restricted event copy and
          build a table-format proof of concept for one dataset. Run the existing
          and new paths in parallel at the same cutoff, compare keys and totals,
          and test a failed run and replay. Only switch a consumer after it meets
          its agreed freshness, quality, cost, and recovery targets; retain a rollback
          plan. The warehouse can continue serving analysts throughout.
        </p>
        <h3 style={subheadingStyle}>Choosing between starting points</h3>
        <ul style={{ ...paragraphStyle, paddingLeft: 24 }}>
          <li><strong>Mostly SQL reports, limited operations capacity:</strong> evaluate a managed warehouse first; establish ingestion and restore.</li>
          <li><strong>Raw files and multiple consumers:</strong> evaluate governed object storage plus compatible query and processing engines.</li>
          <li><strong>Frequent updates and multiple table readers:</strong> test a table format and catalog with the exact engines and failure scenarios.</li>
          <li><strong>Sensitive data:</strong> choose based on required controls, documented ownership, deletion, audit, and independent verification—not the architecture label.</li>
        </ul>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>6. Retention, deletion, and cost</h2>
        <h3 style={subheadingStyle}>Time travel is bounded</h3>
        <p style={paragraphStyle}>
          A historical table version is usable only while the necessary metadata
          and data files remain available. Delta Lake documents a default seven-day
          retention threshold for obsolete data files when VACUUM runs, and a
          separate default log-retention setting; managed deployments may differ.
          Iceberg snapshot expiration removes old snapshots from time travel.
          Set retention using the longest reader, streaming lag, recovery needs, and
          organizational requirements. Test cleanup with the actual configuration.
        </p>
        <p style={paragraphStyle}>
          Time travel is not a substitute for backups, a permanent audit trail, or
          an SCD Type 2 business-history model. Table versions record technical
          changes; business-effective dates and retention requirements may differ.
        </p>
        <h3 style={subheadingStyle}>A delete is a workflow, not a compliance certificate</h3>
        <p style={paragraphStyle}>
          A table DELETE may remove a row from current query results while historical
          snapshots, old files, object versions, replicas, exports, or backups still
          contain it. Identify copies and downstream systems, configure access and
          retention, and verify physical cleanup where applicable. Applicable privacy
          obligations and exceptions depend on the facts and jurisdiction; involve
          qualified counsel rather than treating a SQL statement as proof of compliance.
        </p>
        <h3 style={subheadingStyle}>Estimate total cost</h3>
        <p style={paragraphStyle}>
          Compare equivalent workloads over the same period: retained bytes and
          versions, query and training compute, requests, ingestion, catalogs,
          compaction, transfer, backup, and engineering time. Prices vary by region,
          service, compression, and usage. Moving cold data can save money or increase
          retrieval and operational costs; measure before migrating.
        </p>
        <h3 style={subheadingStyle}>Illustrative monthly comparison</h3>
        <WorkshopCode>{`Fictional assumptions — NOT provider prices:
Option A: storage $120 + compute $180 + operations $50 = $350/month
Option B: storage  $80 + compute $160 + operations $90 = $330/month

Before deciding: does B meet the same freshness and recovery targets?
Include migration cost, backup, transfer, requests, maintenance,
and any change in analyst or engineering time.`}</WorkshopCode>
        <p style={paragraphStyle}>
          The $20 difference is only as useful as the assumptions behind it. Use
          current pricing for your region, measured consumption, and a representative
          observation period. Do not copy fictional numbers into a budget.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>7. Troubleshooting: symptoms, causes, and next steps</h2>
        {[
          {
            q: 'A report shows only part of a newly loaded batch',
            a: 'A writer may have failed before the complete batch was published, or the consumer may be reading a file listing rather than the committed snapshot. Pause publication, inspect run status and commit metadata, compare against the source control totals, and replay using the documented idempotent procedure.',
          },
          {
            q: 'A concurrent table write reports a conflict',
            a: 'Another writer may have changed data the operation read or intended to modify. Inspect the specific error and conflicting operations; retry only with an idempotent operation and current state. Partitioning or scheduling can reduce conflicts but does not guarantee their absence.',
          },
          {
            q: 'A historical version or file is unavailable',
            a: 'The required snapshot, log, or data file may have expired or been cleaned up. Check retention settings, active reader duration, streaming lag, and maintenance history. Use a tested backup or resnapshot procedure; do not assume the old version can be recreated.',
          },
          {
            q: 'A query is slower or more expensive than expected',
            a: 'Inspect the execution profile, scanned data, filter selectivity, file sizes, joins, and compute configuration. Benchmark a targeted change and include its maintenance cost; adding a partition or clustering rule is not automatically beneficial.',
          },
        ].map((item) => (
          <div key={item.q} style={cardStyle}>
            <h3 style={{ fontSize: 15, fontWeight: 800, marginBottom: 10 }}>{item.q}</h3>
            <p style={{ ...paragraphStyle, marginBottom: 0 }}>{item.a}</p>
          </div>
        ))}
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>8. Explore actual public sample data</h2>
        <p style={paragraphStyle}>
          Snowflake publishes the TPC-H sample dataset for analytical practice.
          This is benchmark-generated data, not a live company feed. If you have
          access to the shared sample database and a running Snowflake warehouse,
          try this small aggregation and inspect the query profile:
        </p>
        <WorkshopCode language="sql">{`-- Snowflake SQL; requires access to SNOWFLAKE_SAMPLE_DATA
-- and a running virtual warehouse. Compute charges may apply.
SELECT l_returnflag, COUNT(*) AS line_count
FROM SNOWFLAKE_SAMPLE_DATA.TPCH_SF1.LINEITEM
WHERE l_shipdate >= '1998-01-01'::DATE
  AND l_shipdate < '1999-01-01'::DATE
GROUP BY l_returnflag
ORDER BY l_returnflag;`}</WorkshopCode>
        <p style={paragraphStyle}>
          Check the profile for partitions and bytes scanned, then compare a different
          date range. Results are not a warehouse-versus-lake benchmark: workload,
          compute, caching, and layout must be controlled for a fair comparison.
          Review <a href="https://docs.snowflake.com/en/user-guide/sample-data-tpch">Snowflake's sample-data documentation</a> and pricing before running.
          Google also provides <a href="https://cloud.google.com/bigquery/public-data">BigQuery public datasets</a>; access, billing, and query charges depend on the account and usage.
        </p>
      </section>

      <section style={sectionStyle} data-toc-kind="prep">
        <h2 style={headingStyle}>Interview practice</h2>
        {[
          {
            q: 'When would you choose a warehouse, lake, or both?',
            a: 'Start with query patterns, data types, freshness, security, recovery, cost, and operational skills. A managed warehouse can serve SQL reporting; object storage can hold governed raw files or images. A combined design is useful only when its benefits justify the extra integration.',
          },
          {
            q: 'Does storing Parquet files in S3 automatically provide a lakehouse?',
            a: 'No. Parquet describes files. Determine how the table tracks committed files, coordinates writers, exposes snapshots, and works with the chosen catalog and engine. S3 object consistency does not itself make a multi-object batch atomic.',
          },
          {
            q: 'What happens when two writers conflict?',
            a: 'It depends on the table format, operations, storage, and configuration. A compatible writer may detect a conflict and fail or retry. Verify idempotency before retrying and test concurrent operations with the actual deployment.',
          },
          {
            q: 'How do you prevent a data swamp?',
            a: 'Assign owners; document meaning, grain and freshness; control access; validate and reconcile data; monitor pipelines; and apply retention. A catalog or table format helps but does not replace these practices.',
          },
          {
            q: 'Can time travel replace backups or business history?',
            a: 'Not by itself. Retention and cleanup can make older snapshots unavailable, while technical commit times do not necessarily represent business-effective history. Design backups and historical models for their separate requirements.',
          },
        ].map((item) => (
          <div key={item.q} style={cardStyle}>
            <h3 style={{ fontSize: 15, fontWeight: 800, marginBottom: 10 }}>{item.q}</h3>
            <p style={{ ...paragraphStyle, marginBottom: 0 }}>{item.a}</p>
          </div>
        ))}
      </section>

      <DEWorkshop title="Separate storage, table metadata and query execution"
        objective="Explain committed snapshots, compare architecture choices, and test recovery assumptions."
        prerequisites="File formats, database internals and SQL versus NoSQL.">
        <p>Run this self-contained Python simulation. It models a reader using a committed file list; it is not an implementation of Delta Lake or Iceberg and has no concurrency or durable storage.</p>
        <WorkshopCode language="python" expectedOutput={`before=['part-1']
after_failed_write=['part-1']
after_commit=['part-1', 'part-2', 'part-3']`}>{`committed = ("part-1",)
staged = ("part-2", "part-3")

def read_snapshot():
    return sorted(committed)

print(f"before={read_snapshot()}")
# The writer fails before publishing its new file list.
print(f"after_failed_write={read_snapshot()}")
# A later successful commit publishes both staged files together.
committed = committed + staged
print(f"after_commit={read_snapshot()}")`}</WorkshopCode>
        <p>A real table format needs durable metadata, supported storage and catalog coordination, conflict validation, reader compatibility, and orphan-file cleanup. This example does not test those guarantees.</p>
        <h3>Practice: reconcile a daily report</h3>
        <p>This separate SQLite example uses fictional UTC timestamps and integer cents. Compare the report with the independently stated source total; a failed assertion stops the example rather than publishing an unchecked result.</p>
        <WorkshopCode language="python" expectedOutput={`2026-03-01 orders=2 revenue_cents=3200
reconciliation=passed`}>{`import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE orders (id INTEGER PRIMARY KEY, created_at TEXT, amount_cents INTEGER, status TEXT)")
db.executemany("INSERT INTO orders VALUES (?, ?, ?, ?)", [
    (101, "2026-03-01T10:00:00Z", 1200, "completed"),
    (102, "2026-03-01T11:00:00Z", 2000, "completed"),
    (103, "2026-03-01T12:00:00Z", 500, "cancelled"),
])
day, count, revenue = db.execute("""
    SELECT substr(created_at, 1, 10), COUNT(*), SUM(amount_cents)
    FROM orders WHERE status = 'completed'
    GROUP BY substr(created_at, 1, 10)
""").fetchone()
assert (day, count, revenue) == ("2026-03-01", 2, 3200)
print(f"{day} orders={count} revenue_cents={revenue}")
print("reconciliation=passed")
db.close()`}</WorkshopCode>
        <p>In production, obtain an independently calculated source control total and a consistent reporting cutoff. Count and sum checks are useful but do not detect every missing or duplicated key.</p>
        <h3>Practice: choose and recover</h3>
        <p>Two engineers support six analysts and hourly reports from 30 GB of daily tabular data. Later, the team adds 20 TB of product images. Choose a starting architecture and explain how you would recover from a failed load.</p>
        <WorkshopAnswer>
          <p>A managed warehouse with incremental loading and tested reporting models is a reasonable candidate for the tabular workload. Store images in governed object storage with a metadata catalog if that fits the training workflow. Benchmark costs and queries before committing; other designs may also work.</p>
          <p>Record the last durable checkpoint, replay safely using stable IDs, reconcile source and sink counts and totals, and verify downstream freshness. Preserve a documented recovery procedure and test it before production incidents.</p>
        </WorkshopAnswer>
        <p>Continue with <a href="/learn/data-engineering/lakehouse-architecture">lakehouse transactions and snapshots</a> and <a href="/learn/data-engineering/warehouse-concepts">warehouse execution</a>.</p>
        <h3>Official references</h3>
        <ul>
          <li><a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html">Amazon S3: object storage and consistency</a></li>
          <li><a href="https://docs.delta.io/latest/concurrency-control.html">Delta Lake: concurrency control</a> and <a href="https://docs.delta.io/latest/delta-utility.html">table utilities and retention</a></li>
          <li><a href="https://iceberg.apache.org/docs/latest/reliability/">Apache Iceberg: reliability</a>, <a href="https://iceberg.apache.org/docs/latest/evolution/">evolution</a>, and <a href="https://iceberg.apache.org/docs/latest/maintenance/">maintenance</a></li>
          <li><a href="https://hudi.apache.org/docs/concurrency_control/">Apache Hudi: concurrency control</a></li>
          <li><a href="https://docs.snowflake.com/en/sql-reference/constraints-overview">Snowflake: constraint behavior</a></li>
        </ul>
      </DEWorkshop>

      <KeyTakeaways items={[
        'Warehouses, lakes, and lakehouses are overlapping architectural patterns, not guarantees about cost, quality, or performance.',
        'Separate a file format, table metadata, catalog, query engine, and governance responsibilities.',
        'An object-store operation is not a multi-file table transaction; use a compatible commit protocol and test failures.',
        'Schema validation, ownership, access control, monitoring, and reconciliation are needed in every architecture.',
        'Time travel depends on retained metadata and files; backups, audit records, and business history have separate requirements.',
        'A logical delete does not automatically remove every historical copy or prove legal compliance.',
        'Compare full workload cost and recovery requirements before migrating data.',
      ]} />

      <div style={{ ...cardStyle, marginTop: 40 }}>
        <p style={{ ...paragraphStyle, marginBottom: 20 }}>
          Lesson 12 introduces schemas, tables, primary keys, foreign keys, and indexes.
        </p>
        <Link href="/learn/data-engineering/schemas-tables-keys" style={{ background: '#00e676', color: '#000', padding: '11px 24px', borderRadius: 7, fontWeight: 700, fontSize: 13, textDecoration: 'none', display: 'inline-block' }}>
          Lesson 12 → Schemas, Tables, Keys and Indexes
        </Link>
      </div>
    </LearnLayout>
  )
}
