import type { Metadata } from 'next'
import { LearnLayout } from '@/components/content/LearnLayout'
import Link from 'next/link'
import { Callout } from '@/components/content/Callout'
import { KeyTakeaways } from '@/components/content/KeyTakeaways'
import { DEWorkshop, WorkshopCode, WorkshopAnswer } from '@/components/content/DEWorkshop'

export const metadata: Metadata = {
  title: 'Lakehouse Architecture — Data Engineering | Chaduvuko',
  description:
    'How lakehouse architectures combine object storage, table formats, catalogs, governance, and compute; explore transaction and interoperability trade-offs, Unity Catalog, Iceberg, and workload-led selection.',
}

const SectionTag = ({ text }: { text: string }) => (
  <div style={{
    fontSize: 10, fontWeight: 700, letterSpacing: '.14em',
    textTransform: 'uppercase', color: 'var(--muted)',
    fontFamily: 'var(--font-mono)', marginBottom: 10,
  }}>{text}</div>
)

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 style={{
    fontSize: 'clamp(20px, 2.5vw, 28px)', fontWeight: 900,
    letterSpacing: '-1px', color: 'var(--text)', marginBottom: 18,
    fontFamily: 'var(--font-display)', lineHeight: 1.2,
  }}>{children}</h2>
)

const SubTitle = ({ children }: { children: React.ReactNode }) => (
  <h3 style={{
    fontSize: 'clamp(16px, 1.8vw, 20px)', fontWeight: 700,
    letterSpacing: '-0.3px', color: 'var(--text)', marginBottom: 12,
    fontFamily: 'var(--font-display)',
  }}>{children}</h3>
)

const SubSubTitle = ({ children }: { children: React.ReactNode }) => (
  <h4 style={{ fontSize: 15, fontWeight: 700, color: 'var(--text)', marginBottom: 10 }}>{children}</h4>
)

const Para = ({ children }: { children: React.ReactNode }) => (
  <p style={{ fontSize: 15, color: 'var(--text)', lineHeight: 1.9, marginBottom: 20 }}>{children}</p>
)

const CodeBox = ({ children, label }: { children: string; label?: string }) => (
  <div style={{ marginBottom: 16 }}>
    {label && (
      <div style={{
        fontSize: 11, fontWeight: 700, color: 'var(--muted)',
        letterSpacing: '.1em', textTransform: 'uppercase',
        marginBottom: 6, fontFamily: 'var(--font-mono)',
      }}>{label}</div>
    )}
    <pre style={{
      background: 'var(--bg2)', border: '1px solid var(--border)',
      borderRadius: 10, padding: '18px 22px', overflowX: 'auto',
      fontSize: 13, lineHeight: 1.9, color: 'var(--text)',
      fontFamily: 'var(--font-mono)', margin: 0, whiteSpace: 'pre-wrap',
    }}>
      <code>{children}</code>
    </pre>
  </div>
)

const Output = ({ children }: { children: string }) => (
  <div style={{ marginBottom: 24 }}>
    <div style={{
      fontSize: 10, fontWeight: 700, color: 'var(--muted)',
      letterSpacing: '.1em', textTransform: 'uppercase',
      marginBottom: 6, fontFamily: 'var(--font-mono)',
      display: 'flex', alignItems: 'center', gap: 6,
    }}>
      <span style={{ opacity: 0.6 }}>▸</span> output
    </div>
    <pre style={{
      background: 'transparent', border: '1px dashed var(--border)',
      borderRadius: 10, padding: '14px 22px', overflowX: 'auto',
      fontSize: 13, lineHeight: 1.8, color: 'var(--muted)',
      fontFamily: 'var(--font-mono)', margin: 0, whiteSpace: 'pre-wrap',
    }}>
      <code>{children}</code>
    </pre>
  </div>
)

const Divider = () => (
  <div style={{ borderTop: '1px solid var(--border)', margin: '52px 0' }} />
)

const HighlightBox = ({ children }: { children: React.ReactNode }) => (
  <div style={{
    background: 'var(--surface)', border: '1px solid var(--border)',
    borderRadius: 12, padding: '24px 28px', marginBottom: 24,
  }}>
    {children}
  </div>
)

const TryThis = ({ children }: { children: React.ReactNode }) => (
  <div style={{
    background: 'rgba(123,97,255,0.06)', border: '1px solid rgba(123,97,255,0.25)',
    borderRadius: 10, padding: '16px 20px', marginBottom: 24,
    display: 'flex', gap: 12, alignItems: 'flex-start',
  }}>
    <span style={{ fontSize: 16, flexShrink: 0, lineHeight: 1.5 }}>⌨️</span>
    <div>
      <div style={{
        fontSize: 10, fontWeight: 700, color: 'var(--accent2)',
        letterSpacing: '.1em', textTransform: 'uppercase', marginBottom: 6,
        fontFamily: 'var(--font-mono)',
      }}>Try this yourself</div>
      <div style={{ fontSize: 14, color: 'var(--text)', lineHeight: 1.75 }}>{children}</div>
    </div>
  </div>
)

interface TableRow { [key: string]: string }
interface CompareTableProps {
  headers: { label: string; color?: string }[]
  rows: TableRow[]
  keys: string[]
}

const CompareTable = ({ headers, rows, keys }: CompareTableProps) => (
  <div style={{ overflowX: 'auto', marginBottom: 28 }}>
    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, lineHeight: 1.6 }}>
      <thead>
        <tr>
          {headers.map((h, i) => (
            <th key={h.label} style={{
              padding: '10px 16px', textAlign: 'left',
              fontSize: i === 0 ? 10 : 11, fontWeight: 700,
              letterSpacing: i === 0 ? '.12em' : '.06em',
              textTransform: 'uppercase',
              color: h.color ?? 'var(--muted)',
              fontFamily: 'var(--font-mono)',
              borderBottom: h.color ? `2px solid ${h.color}` : '1px solid var(--border)',
              background: h.color ? `${h.color}08` : 'var(--bg2)',
              minWidth: i === 0 ? 130 : 160,
            }}>{h.label}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={i} style={{ background: i % 2 === 0 ? 'var(--surface)' : 'var(--bg2)' }}>
            {keys.map((k, ki) => (
              <td key={k} style={{
                padding: '10px 16px',
                color: ki === 0 ? 'var(--muted)' : 'var(--text)',
                fontSize: ki === 0 ? 11 : 13,
                fontFamily: ki === 0 ? 'var(--font-mono)' : 'inherit',
                fontWeight: ki === 0 ? 700 : 400,
                textTransform: ki === 0 ? 'uppercase' : 'none',
                letterSpacing: ki === 0 ? '.06em' : 'normal',
                borderBottom: '1px solid var(--border)',
                borderLeft: ki > 0 && headers[ki]?.color
                  ? `2px solid ${headers[ki].color}40`
                  : ki > 0 ? '1px solid var(--border)' : 'none',
                verticalAlign: 'top',
              }}>{row[k]}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)

export default function LakehouseArchitectureModule() {
  return (
    <LearnLayout
      title="Lakehouse Architecture"
      description="How lakehouse architectures combine object storage, table formats, catalogs, governance, and compute, with transaction trade-offs, interoperability limits, and workload-led selection."
      section="Data Engineering — Lesson 35"
      readTime="60 min"
    >

      {/* ── Part 01 — The Problem the Lakehouse Solves ────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 01 — The Problem That Created the Lakehouse" />
        <SectionTitle>Why Some Teams Ran Two Systems—and Their Trade-offs</SectionTitle>

        <Para>
          Many organisations have combined a data lake for files, machine-learning
          inputs, or large-scale processing with a separate warehouse for managed
          SQL analytics. That is one common architecture, not a requirement for
          every platform: some teams use a warehouse alone, a lake with query
          engines, or other managed services. A second serving copy can add storage,
          transfer, pipeline, freshness, and reconciliation work, but the actual
          cost and operational burden depend on the workload and the systems used.
        </Para>

        <Para>
          A lakehouse is one architectural approach: object storage is paired with
          a transactional table format, catalog/governance services, and compute
          engines. Supported combinations can provide features such as atomic table
          commits, schema rules, deletes, and historical snapshots over files.
          This can let several consumers share a table, but it does not guarantee
          one physical copy, identical behavior across engines, or that a separate
          warehouse will no longer be useful.
        </Para>

        <HighlightBox>
          <div style={{
            fontSize: 14, fontWeight: 800, color: 'var(--text)',
            fontFamily: 'var(--font-display)', marginBottom: 16,
          }}>
            Illustrative two-system symptoms — measure them in your own platform
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 14 }}>
            {[
              {
                problem: 'Data duplication',
                color: '#ff4757',
                detail: 'When both systems keep serving copies of the same data — for example, lake raw/Silver and warehouse analytics tables — storage and pipeline work can be duplicated. Separately maintained versions then need reconciliation.',
              },
              {
                problem: 'ETL pipeline between systems',
                color: '#f97316',
                detail: 'A scheduled lake-to-warehouse pipeline adds its own failure modes, schedule, and lag. An 8-hour wait is an illustrative freshness measurement, not a default for every platform.',
              },
              {
                problem: 'Schema inconsistency',
                color: '#facc15',
                detail: 'The lake may retain a source-oriented schema while the warehouse exposes a transformed one. When both representations are independently maintained, source changes can require coordinated updates and validation.',
              },
              {
                problem: 'ML and analytics separated',
                color: '#7b61ff',
                detail: 'Some teams use the lake for Spark/Python ML and a warehouse for SQL analytics. Without shared contracts or reusable transformations, feature engineering and metric definitions can diverge.',
              },
              {
                problem: 'Governance complexity',
                color: '#4285f4',
                detail: 'When governance is configured separately, access control, lineage, and data-quality evidence can diverge across systems. For example, PII protections or lineage capture may not be equivalent on both sides of a lake-to-warehouse boundary.',
              },
            ].map((item) => (
              <div key={item.problem} style={{
                background: 'var(--bg2)', border: `1px solid ${item.color}25`,
                borderLeft: `3px solid ${item.color}`, borderRadius: 8, padding: '14px 16px',
              }}>
                <div style={{
                  fontSize: 12, fontWeight: 800, color: item.color,
                  fontFamily: 'var(--font-display)', marginBottom: 6,
                }}>{item.problem}</div>
                <div style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 1.6 }}>{item.detail}</div>
              </div>
            ))}
          </div>
        </HighlightBox>

        <Callout type="info">
          A lakehouse does not eliminate the need for a managed warehouse in every
          organisation. Services such as Snowflake, BigQuery, and Redshift continue
          to be options for structured SQL analytics. A lakehouse may be useful when
          measured requirements justify sharing governed tables across analytics,
          machine learning, and multiple engines. Compare the whole design—including
          storage, compute, transfer, operations, security, and existing commitments—
          rather than assuming that either architecture is cheaper or simpler.
        </Callout>

        <TryThis>
          Think of a platform you know that runs both a warehouse and a lake.
          Ask whether a pipeline copies data between them, how freshness is measured,
          and which consumers need each copy. Part 09 uses a clearly labeled
          synthetic scenario to examine those questions; sharing a lakehouse table
          can reduce one copy path, but does not by itself eliminate all staleness.
        </TryThis>
      </section>

      <Divider />

      {/* ── Part 02 — Lakehouse Architecture ─────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 02 — The Lakehouse Architecture" />
        <SectionTitle>What the Lakehouse Architecture Looks Like</SectionTitle>

        <Para>
          A lakehouse is not a product — it is an architectural pattern. It
          commonly combines object storage, a transactional table format, catalog
          and governance services, and one or more compute engines. An open table
          format can improve interoperability, but engines do not necessarily
          implement the same protocol versions or features.
        </Para>

        <SubSubTitle>The three layers, plus a cross-cutting governance layer</SubSubTitle>

        <CodeBox label="Lakehouse architecture — components and their roles (FreshCart example)">{`┌─────────────────────────────────────────────────────────────────┐
│                    QUERY / COMPUTE LAYER                        │
│  Spark (batch + streaming)   Databricks SQL Warehouse           │
│  Trino / Athena (ad hoc)     dbt (transformations)              │
│  Flink (streaming)           TensorFlow / PyTorch (ML)          │
│  Engine support varies by format, protocol version, and feature │
└──────────────────────────┬──────────────────────────────────────┘
                           │ reads/writes through table format API
┌──────────────────────────▼──────────────────────────────────────┐
│                    OPEN TABLE FORMAT LAYER                      │
│  Delta Lake (Databricks)  │  Apache Iceberg  │  Apache Hudi     │
│  Transaction, schema, delete, and partition features vary by    │
│  table format and protocol version                              │
│  Data files may use Parquet, Avro, or ORC, by format            │
└──────────────────────────┬──────────────────────────────────────┘
                           │ raw files on object storage
┌──────────────────────────▼──────────────────────────────────────┐
│                    OBJECT STORAGE LAYER                         │
│  AWS S3  │  Azure ADLS Gen2  │  Google Cloud Storage            │
│  Object storage durability, cost, retention, and access vary    │
│  Parquet files do not remove catalog or compute dependencies    │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                    GOVERNANCE LAYER (cross-cutting)             │
│  Unity Catalog (Databricks)  │  Apache Polaris (open source)    │
│  AWS Glue Data Catalog       │  Nessie (open source)            │
│  Catalog, access control, lineage, and audit support vary       │
│  by product, version, and engine integration                    │
└─────────────────────────────────────────────────────────────────┘`}</CodeBox>

        <Output>{`KEY INSIGHT: portability is conditional, not automatic.
Changing an engine, table format, catalog, or storage provider can affect
protocol support, transaction semantics, governance, permissions, and operations.
Test the exact versions and workflows you need before claiming interchangeability.`}</Output>

        <SubTitle>Lake vs warehouse vs lakehouse — the three patterns today</SubTitle>

        <CompareTable
          headers={[
            { label: 'Property' },
            { label: 'Plain Lake', color: '#4285f4' },
            { label: 'Data Warehouse', color: '#7b61ff' },
            { label: 'Lakehouse', color: '#00e676' },
          ]}
          keys={['prop', 'lake', 'warehouse', 'lakehouse']}
          rows={[
            { prop: 'Storage cost', lake: 'Provider, storage class, access, and lifecycle dependent', warehouse: 'Service, storage, and contract dependent', lakehouse: 'Storage plus table, catalog, and compute costs' },
            { prop: 'ACID transactions', lake: 'Plain files alone do not provide table transactions', warehouse: 'Service-specific guarantees and scope', lakehouse: 'Supported operations depend on format, engine, catalog, and storage' },
            { prop: 'Row-level updates', lake: 'Requires a table/compute layer or rewriting files', warehouse: 'Service-specific SQL capabilities', lakehouse: 'Depends on format, enabled features, and engine support' },
            { prop: 'SQL analytics', lake: 'Depends on query engine and file/table layout', warehouse: 'Depends on service and workload', lakehouse: 'Depends on engine, table features, and workload' },
            { prop: 'ML training', lake: 'Depends on available compute and data access', warehouse: 'Depends on service and connectors', lakehouse: 'Test the selected engine, format, permissions, and features' },
            { prop: 'Streaming ingestion', lake: 'Depends on ingestion and table services', warehouse: 'Service and ingestion-path dependent', lakehouse: 'Possible when the streaming engine supports the table and sink' },
            { prop: 'Schema enforcement', lake: 'Plain files do not enforce a table schema', warehouse: 'Service-specific write rules', lakehouse: 'Depends on format, writer, and configured validation' },
            { prop: 'Time travel', lake: 'Plain files alone have no table history', warehouse: 'Service-specific historical query/restore features', lakehouse: 'Snapshots/logs and retention are format- and engine-dependent' },
            { prop: 'Open format', lake: 'May use open file formats such as Parquet', warehouse: 'Managed storage and external-table options vary', lakehouse: 'Open table formats do not make all integrations interchangeable' },
            { prop: 'Portability', lake: 'Depends on file formats and catalog', warehouse: 'Depends on APIs and proprietary features', lakehouse: 'Depends on format, catalog, engines, and governance' },
            { prop: 'Data duplication', lake: 'May be one or more copies', warehouse: 'May coexist with a lake copy', lakehouse: 'Can share compatible tables; pipelines and copies may still be needed' },
            { prop: 'Governance', lake: 'Catalog and access-control dependent', warehouse: 'Service-specific capabilities', lakehouse: 'Catalog and engine capabilities vary' },
          ]}
        />
      </section>

      <Divider />

      {/* ── Part 03 — ACID on Object Storage ─────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 03 — ACID on Object Storage" />
        <SectionTitle>How Open Table Formats Implement ACID on Object Storage</SectionTitle>

        <Para>
          Object storage exposes object operations, not a general transaction that
          atomically changes many data files and a table catalog together. Its
          consistency and conditional-write guarantees vary by provider and API.
          Table formats add commit protocols, but those guarantees also depend on
          a compatible storage connector, catalog, and engine configuration. A
          successful object PUT alone is not proof that concurrent table commits
          are safe; validate the supported deployment combination.
        </Para>

        <SubSubTitle>Atomicity and consistency — the commit protocol</SubSubTitle>

        <CodeBox label="How Delta Lake achieves atomicity and schema consistency">{`The transaction log (_delta_log/) is the source of truth for table state.
Parquet data files are just bytes — they have no meaning without the log.
The log determines which files are part of the current table version.

ATOMICITY (all or nothing):
  Writer's steps:
    1. Write new data files to the table's storage location.
       They may exist as objects, but a table-aware reader does not include
       them in a snapshot until a valid table commit references them.
    2. Commit the versioned actions that add the new files and remove old files.
       Delta uses a LogStore/storage-specific commit path to provide the
       required atomic visibility, mutual exclusion, and listing guarantees.
  If data-file writing fails: no complete table commit references those files.
  If the table commit fails: readers continue to use the prior committed version.
  If the commit succeeds: readers can see the new table snapshot atomically.
  Direct object-store readers that bypass the table protocol can see orphan files.

CONSISTENCY (schema enforced at every commit):
  Delta validates writes against the table schema and enabled evolution rules.
  The exact checks and options depend on the writer/runtime and table features.
  A failed validation does not make the attempted data part of a committed
  table snapshot; previously committed data files may still need cleanup.
  A valid schema is only one consistency invariant—business constraints and
  cross-table rules require their own checks.`}</CodeBox>

        <SubSubTitle>Isolation and durability</SubSubTitle>

        <CodeBox label="Optimistic concurrency control, and why committed data survives failures">{`        ISOLATION (concurrent writers do not corrupt each other):
          Delta validates staged writes against the current table version and the
          operations' read/write sets. For example:

            Two insert-only APPEND operations prepare new files from independent input.
            Delta documents INSERT + INSERT as a pair that cannot conflict; on a
            supported storage configuration, both may commit in sequence as v42 and v43.
            This does not deduplicate repeated business keys in the two inputs.

            A different transaction reads files in partition P while another operation
            adds files to P. The first transaction can fail with ConcurrentAppendException
            because the added files affect its read set. Other conflicts depend on the
            operations' read/write sets and the selected table features.

          Recovery: re-read/validate against the latest committed snapshot, then retry
          only if the operation's assumptions still hold. Do not blindly resubmit stale
          results or assume every engine automatically rebases a transaction.
          The LogStore and storage configuration must also support concurrent commits.

DURABILITY (committed data survives failures):
  AWS documents 99.999999999% designed durability for specified S3 storage
  classes; this is provider- and service-specific, not a general object-store
  property or a substitute for backup, recovery testing, or retention controls.
  A table's committed snapshot is reconstructed using its log/metadata and
  checkpoints. Object retention, versioning, deletion, and recovery procedures
  remain deployment responsibilities.`}</CodeBox>

        <SubSubTitle>Iceberg&rsquo;s approach — a metadata tree instead of a sequential log</SubSubTitle>

        <CodeBox label="Iceberg's commit protocol">{`Instead of a sequential JSON log, Iceberg uses a tree of metadata files:
  metadata/
    v1.metadata.json             ← snapshot list, schema history, partition spec
    snap-001-manifest-list.avro  ← list of manifest files for this snapshot
  manifests/
    manifest-001.avro            ← list of data files and their statistics
  data/
    part-00001.parquet, ...

COMMIT PROTOCOL:
  1. Write new data files (Parquet) — invisible until committed
  2. Write new manifest file listing new data files
  3. Write new manifest list referencing new manifest
  4. Ask the configured catalog to commit the new metadata location using the
     catalog's supported atomic commit operation.
     (The exact mechanism and guarantees depend on catalog and storage support.)
  5. If pointer swap succeeds: new snapshot is current state ✓

METADATA PLANNING: Iceberg snapshots reference manifest lists and manifests;
Delta uses a transaction log with checkpoints. Both use metadata and file
statistics to plan reads. Planning cost depends on metadata size, pruning,
checkpoint/manifest maintenance, catalog behavior, and engine implementation.
Do not infer a universal performance winner from the metadata shape alone.`}</CodeBox>

        <SubTitle>Row-level deletes and updates — how MERGE works</SubTitle>

        <Para>
          Parquet files are immutable — you cannot modify bytes inside them.
          UPDATE and DELETE work by writing new files, not modifying existing ones.
        </Para>

        <SubSubTitle>Copy-on-Write — one common update strategy</SubSubTitle>

        <CodeBox label="An UPDATE, traced through a Copy-on-Write implementation">{`UPDATE silver.orders SET status = 'delivered'
WHERE order_id = 9284751 AND order_date = '2026-03-17';

Step 1: Read the data file(s) containing order_id 9284751
        (illustrative file: date=2026-03-17/part-00042.parquet)
Step 2: Apply update in memory: status changed to 'delivered'
Step 3: In a copy-on-write implementation, write replacement file(s)
        containing the affected rows and the update.
Step 4: Commit new log entry:
        REMOVE: date=2026-03-17/part-00042.parquet
        ADD:    date=2026-03-17/part-00043.parquet

RESULT: a table-aware reader uses the files in the new committed snapshot.
The old file may remain until retention and cleanup policies allow removal.

If one 128 MB file must be rewritten, this example writes about 128 MB to
update one row. That is a workload illustration, not a fixed amplification
ratio: file sizes, row-level features, data layout, and the chosen engine
change the actual work. Copy-on-write can make reads simpler while increasing
write work for updates; measure both paths before selecting a strategy.`}</CodeBox>

        <SubSubTitle>Merge-on-Read — cheap writes, more expensive reads</SubSubTitle>

        <CodeBox label="Merge-on-Read concepts and format-specific implementations">{`A merge-on-read design can record updates/deletes separately from base files.
Depending on the format, this may use log files or position/equality delete
files; new data may be written separately from existing base files.

On READ: a compatible engine combines the base data with applicable changes.
Compaction may later materialize a new base-file layout.

Trade-offs: writes can avoid immediately rewriting every affected base file,
while reads or compaction may do more work. The actual write/read paths depend
on the table format, configured table type, engine, and delete-file support.
Apache Hudi exposes Copy-on-Write and Merge-on-Read table types. Iceberg
supports delete files, with behavior depending on the reader and operation.
Do not assume one CoW/MoR mode is the default for every Delta, Iceberg, or
Hudi deployment. Benchmark representative writes, reads, and compaction.`}</CodeBox>

        <SubSubTitle>MERGE INTO — the SQL syntax for upserts</SubSubTitle>

        <CodeBox label="An illustrative Delta Lake MERGE; syntax and execution vary by engine">{`-- Example only: verify syntax and supported clauses for the target engine.
MERGE INTO silver.orders AS target
USING (
    SELECT order_id, status, amount, updated_at
    FROM bronze.orders_cdc WHERE _bronze_date = '2026-03-17'
) AS source
ON target.order_id = source.order_id
WHEN MATCHED AND target.updated_at < source.updated_at
  THEN UPDATE SET status = source.status, amount = source.amount,
                  updated_at = source.updated_at
WHEN NOT MATCHED
  THEN INSERT (order_id, status, amount, updated_at)
       VALUES (source.order_id, source.status, source.amount, source.updated_at);`}</CodeBox>

        <Output>{`A MERGE evaluates the target/source match and commits table changes
through the format and engine's transaction path. The physical plan may use
different joins, file rewrites, deletion vectors, or other supported features.
Validate source uniqueness and ordering first: a table format's atomic commit
does not enforce business-key uniqueness or make an ambiguous source safe.`}</Output>
      </section>

      <Divider />

      {/* ── Part 04 — Time Travel ─────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 04 — Time Travel" />
        <SectionTitle>Time Travel — Querying Historical Table Versions</SectionTitle>

        <Para>
          Time travel is the ability to query a table as it existed at a previous
          point in time or at a specific transaction version. It is one of the
          useful features for debugging (&ldquo;what did the table contain before that
          pipeline change?&rdquo;) and reproducible analysis. Historical queries only
          work while the required table metadata and data files remain available.
          Time travel alone does not prove what an organisation reported, provide
          an immutable audit archive, or satisfy a regulatory retention requirement.
        </Para>

        <SubSubTitle>Delta Lake syntax</SubSubTitle>

        <CodeBox label="Delta Lake/Spark examples; confirm syntax for the selected engine and version">{`-- Query table at a specific version number:
SELECT * FROM silver.orders VERSION AS OF 41;

-- Query table at a specific timestamp:
SELECT * FROM silver.orders TIMESTAMP AS OF '2026-03-16 23:59:59';

-- Using the Spark API:
df = spark.read.format("delta").option("versionAsOf", 41) \\
    .load("s3://freshcart-lake/silver/orders")
df = spark.read.format("delta").option("timestampAsOf", "2026-03-16 23:59:59") \\
    .load("s3://freshcart-lake/silver/orders")

-- View table history:
DESCRIBE HISTORY silver.orders;
-- version 42: MERGE (2026-03-17 06:14:32) — 48,234 rows merged
-- version 41: MERGE (2026-03-16 06:11:47) — 47,892 rows merged
-- version  0: CREATE TABLE (2026-01-01 00:00:00)

-- Restore table to a previous version (non-destructive — creates a new commit):
RESTORE TABLE silver.orders TO VERSION AS OF 41;`}</CodeBox>

        <SubSubTitle>Iceberg syntax, and retention configuration</SubSubTitle>

        <CodeBox label="Iceberg snapshot examples; SQL procedures vary by catalog and engine">{`-- Query at snapshot ID:
SELECT * FROM silver.orders FOR SYSTEM_VERSION AS OF 5765671814693002000;
-- Query at timestamp:
SELECT * FROM silver.orders FOR SYSTEM_TIME AS OF '2026-03-16 23:59:59';
-- View snapshots:
SELECT * FROM silver.orders.snapshots;
-- Rollback to snapshot:
CALL system.rollback_to_snapshot('freshcart.silver.orders', 5765671814693002000);

DELTA RETENTION (defaults documented by Delta Lake; verify the deployed version):
  delta.deletedFileRetentionDuration (commonly 7 days) controls the minimum
  age of unreferenced data files before VACUUM can remove them.
  delta.logRetentionDuration (commonly 30 days) controls transaction-log
  cleanup; log cleanup is separate from VACUUM.

  ALTER TABLE silver.orders SET TBLPROPERTIES (
    delta.deletedFileRetentionDuration = 'interval 30 days',
    delta.logRetentionDuration = 'interval 90 days'
  );

  Time travel requires both the relevant history/metadata and data files.
  VACUUM removes eligible unreferenced data files; it does not delete log
  files. CDF files also follow table retention and may be removed by VACUUM.
  Longer retention can increase storage use, but the actual amount depends
  on write volume, file sizes, cleanup, and the chosen retention policy.
  Retention is not by itself proof of legal compliance or an audit control.`}</CodeBox>

        <SubSubTitle>Four practical use cases</SubSubTitle>

        <CodeBox label="Debugging a pipeline bug, and a regulatory audit query">{`1. DEBUG A PIPELINE BUG:
   A pipeline wrote wrong revenue figures on 2026-03-10, fixed on 2026-03-11.
   SELECT SUM(amount) FROM silver.orders TIMESTAMP AS OF '2026-03-10 23:59:59';
   -- compare to:
   SELECT SUM(amount) FROM silver.orders TIMESTAMP AS OF '2026-03-11 23:59:59';

2. REGULATORY AUDIT:
   Regulator asks for total active customer count as of Q4 end.
   SELECT COUNT(*) FROM silver.customers TIMESTAMP AS OF '2026-03-31 23:59:59';
   -- Reproduces the table snapshot if its required history and files remain.
   -- Preserve separate evidence if an audit requires immutable proof.`}</CodeBox>

        <CodeBox label="ML reproducibility, and recovering from an accidental delete">{`3. ML REPRODUCIBILITY:
   Reproduce the exact training dataset used on March 1 for an audit:
   df = spark.read.format("delta") \\
       .option("timestampAsOf", "2026-03-01 00:00:00") \\
       .load(silver_orders_path)

4. RECOVER FROM AN ACCIDENTAL DELETE:
   Someone ran DELETE FROM silver.orders WHERE store_id = 'ST001' by mistake.
   -- Inspect DESCRIBE HISTORY and select the intended retained version first:
   RESTORE TABLE silver.orders TO VERSION AS OF 41;
   -- Creates a new table version based on an earlier retained snapshot.
   -- Confirm the target version and downstream effects before restoring.`}</CodeBox>
      </section>

      <Divider />

      {/* ── Part 05 — Iceberg In Practice ────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 05 — Apache Iceberg In Practice" />
        <SectionTitle>Apache Iceberg — Portability Features and Trade-offs</SectionTitle>

        <Para>
          Lesson 32 introduced the three open table formats. This lesson goes
          deeper on Apache Iceberg as one option for multi-engine platforms.
          Integrations exist across engines such as Spark, Flink, Trino, Athena,
          Snowflake, BigQuery, and Hive, but the level of support is not identical.
          Read, write, delete-file, schema-evolution, catalog, authentication, and
          table-version support must be checked for the exact product versions.
          Sharing Parquet files does not prove that two engines interpret every
          Iceberg table feature the same way or can safely write to the same table.
        </Para>

        <SubSubTitle>Iceberg&rsquo;s metadata hierarchy, and the catalog</SubSubTitle>

        <CodeBox label="File layout on S3, and the catalog's role">{`s3://freshcart-lake/silver/orders/
├── metadata/
│   ├── v1.metadata.json, v2.metadata.json, v3.metadata.json (current)
│   └── snap-001/002/003-manifest-list.avro (per-snapshot manifest lists)
├── manifests/
│   └── manifest-001/002/003.avro (lists data files for each snapshot)
└── data/
    ├── date=2026-03-15/part-00001-abc123.parquet
    ├── date=2026-03-16/part-00001-def456.parquet
    └── date=2026-03-17/part-00001-ghi789.parquet

CATALOG: a catalog commonly resolves the current table metadata location.
  Examples include Hive Metastore, AWS Glue Data Catalog, Apache Nessie,
  REST-catalog implementations, and JDBC catalogs. Support, transaction
  coordination, authentication, and feature compatibility vary by implementation.
  Path-based workflows and catalog integrations have their own requirements.`}</CodeBox>

        <SubSubTitle>How a query reads an Iceberg table</SubSubTitle>

        <CodeBox label="Five steps, from catalog lookup to Parquet row groups">{`1. CATALOG LOOKUP: client asks catalog for table "silver.orders"
   Catalog returns: metadata file = "v3.metadata.json"
2. READ METADATA FILE: contains current snapshot ID, schema history, spec
3. READ MANIFEST LIST: contains manifest files for this snapshot, each with
   partition range stats — apply partition pruning here
4. READ RELEVANT MANIFESTS: contains data files + per-file stats
   (min/max/null_count) — apply data file pruning
5. READ RELEVANT PARQUET FILES: predicate pushdown at the row group level

PLANNING: catalog and metadata reads happen before data-file reads. Metadata
can itself be large, and planning includes catalog and manifest work. Predicates
and file statistics may prune files, but the number skipped depends on data
layout, selectivity, statistics, deletes, and engine support.

Measure planning time, files considered/read, bytes scanned, and total latency
on the actual table. A high pruning percentage is not guaranteed and does not
by itself predict a proportional wall-clock speedup.`}</CodeBox>

        <SubTitle>Iceberg partition evolution — and how it differs from Delta layouts</SubTitle>

        <CodeBox label="A synthetic layout-change example; not a benchmark or migration estimate">{`EXAMPLE REQUIREMENT:
  An Iceberg table was created with months(order_date). Later, queries also
  filter by store_id. Changing the physical partition columns of an existing
  partitioned Delta table is not the same metadata-only operation as evolving
  an Iceberg partition spec. A migration may require a new/rebuilt table or a
  rewrite, depending on the current layout, Delta/runtime features, and plan.
  Do not infer a fixed runtime, cost, outage, or rewrite size without measuring.

  Databricks liquid clustering can evolve clustering keys without rewriting
  all existing data on supported versions. That is a separate layout feature;
  it is not identical to Iceberg's per-file partition-spec evolution. Check
  the exact runtime, table type, and supported conversion path.

ICEBERG PARTITION EVOLUTION (no data rewrite needed):
  ALTER TABLE silver.orders DROP PARTITION FIELD months(order_date);
  ALTER TABLE silver.orders ADD PARTITION FIELD days(order_date);
  ALTER TABLE silver.orders ADD PARTITION FIELD store_id; -- identity transform
  -- New data written with: partitioned by (day(order_date), store_id)

  Old data files retain their earlier spec; new files use the new spec.
  Metadata records the spec associated with each file, and the
  engine plans against the applicable layouts. Iceberg partition evolution
  is a metadata operation; it does not eagerly rewrite old files. Confirm
  the engine's SQL extensions and verify pruning on old and new data.
  Dynamic partition overwrite behavior changes with the active spec: review
  and test overwrite jobs and metadata-table consumers before the change.`}</CodeBox>

        <SubSubTitle>Hidden partition transforms</SubSubTitle>

        <CodeBox label="Partitioning by a derived value, invisible to the query writer">{`Iceberg partition transforms partition by a derived value, not the raw
column: years(ts), months(ts), days(ts), hours(ts), bucket(N, col),
truncate(W, col).

These are HIDDEN from query writers — a query WHERE order_date =
'2026-03-17' is internally mapped by Iceberg to the days(2026-03-17)
partition. The user never needs to know the partition granularity.

BENEFIT: queries do not have to name the physical partition field. Iceberg
can derive partition predicates from supported filters and apply them to each
spec. The same logical query can remain valid as layouts evolve, but pruning
and performance depend on the data, spec, metadata, and engine.`}</CodeBox>
      </section>

      <Divider />

      {/* ── Part 06 — Unity Catalog ───────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 06 — Unity Catalog and Lakehouse Governance" />
        <SectionTitle>Unity Catalog — Governance for the Lakehouse Era</SectionTitle>

        <Para>
          A lakehouse still needs identity, permissions, lineage, and audit
          controls. Unity Catalog is Databricks' governance service for supported
          data objects and integrations. It uses a catalog.schema.table namespace
          and supports privileges, row filters, column masks, lineage, and audit
          features with product, runtime, compute, and integration limitations.
          Treat the following SQL as a version-sensitive example and test it in
          the target workspace rather than assuming every engine enforces it.
        </Para>

        <SubSubTitle>The three-level namespace, and access control</SubSubTitle>

        <CodeBox label="Catalog/schema usage privileges, inherited SELECT, and table-specific access">{`freshcart_prod.silver.orders               ← production Silver orders
freshcart_prod.gold.daily_revenue          ← production Gold metrics
freshcart_dev.silver.orders                ← dev environment (separate catalog)
freshcart_prod.ml_features.order_features  ← ML feature store tables

GRANT USE CATALOG ON CATALOG freshcart_prod TO analysts;
GRANT USE SCHEMA ON SCHEMA freshcart_prod.silver TO analysts;
GRANT SELECT ON SCHEMA freshcart_prod.silver TO analysts;
GRANT USE SCHEMA ON SCHEMA freshcart_prod.gold TO finance;
GRANT SELECT ON TABLE freshcart_prod.gold.daily_revenue TO finance;

-- In the current inherited-privilege model, schema-level SELECT applies to
-- child tables. A table-level REVOKE removes a direct grant; it is not a
-- deny rule that cancels SELECT inherited from the schema.
-- For least privilege, grant SELECT only to the required tables, or apply
-- supported row filters/column masks when access to a table is appropriate.
-- Reading a table also requires USE CATALOG and USE SCHEMA on its parents.`}</CodeBox>

        <SubSubTitle>Column masking and row-level security</SubSubTitle>

        <CodeBox label="Unity Catalog SQL UDFs applied as a column mask and row filter">{`-- COLUMN MASK: create a SQL UDF, then attach it to one column.
CREATE OR REPLACE FUNCTION freshcart_prod.security.mask_email(email STRING)
RETURNS STRING
RETURN CASE
  WHEN IS_ACCOUNT_GROUP_MEMBER('data_engineers') THEN email
  ELSE SHA2(email, 256)
END;

ALTER TABLE freshcart_prod.bronze.customers
ALTER COLUMN email SET MASK freshcart_prod.security.mask_email;

-- ROW FILTER: this illustrative policy maps a named group to one store.
CREATE OR REPLACE FUNCTION freshcart_prod.security.store_partition_filter(store_id STRING)
RETURNS BOOLEAN
RETURN IS_ACCOUNT_GROUP_MEMBER('all_stores')
  OR (IS_ACCOUNT_GROUP_MEMBER('store_001_managers') AND store_id = 'ST001');

ALTER TABLE freshcart_prod.gold.store_performance
SET ROW FILTER freshcart_prod.security.store_partition_filter ON (store_id);

-- These functions and table bindings require the relevant Unity Catalog
-- privileges and supported compute/runtime. A real deployment should use
-- governed group or mapping data instead of hard-coding user assignments.`}</CodeBox>

        <SubSubTitle>Automatic lineage, and the metastore</SubSubTitle>

        <CodeBox label="Query supported Unity Catalog column-lineage records">{`-- Lineage system tables must be enabled and may contain only a subset
-- of events for which lineage can be inferred.
SELECT *
FROM system.access.column_lineage
WHERE target_table_full_name = 'freshcart_prod.gold.daily_revenue';

-- Inspect the returned source/target table and column fields, entity,
-- and event time. Do not assume every engine, query, or external path
-- emits a lineage record.

METASTORE AND STORAGE:
  Unity Catalog metadata and permissions are separate from table data files.
  Managed tables use the configured managed-storage location; external tables
  use registered external locations. Depending on the deployment, storage can
  be customer-managed or Databricks-managed. Workspace/metastore assignment,
  regions, access paths, and supported integrations determine what is shared.
  Do not assume Databricks never stores or manages table data.`}</CodeBox>

        <SubTitle>Apache Polaris — an Iceberg REST Catalog option</SubTitle>

        <Para>
          Apache Polaris is an open-source implementation of the Iceberg REST Catalog
          specification. Supported authentication, governance, and engine integrations depend
          on the project release and surrounding services; verify the current capability set
          for the exact deployment.
        </Para>

        <CodeBox label="The Iceberg REST Catalog spec, and pointing Spark at Polaris">{`ICEBERG REST CATALOG SPECIFICATION (standard REST API):
  GET  /v1/namespaces                              list all namespaces
  GET  /v1/namespaces/{ns}/tables                  list tables in namespace
  POST /v1/namespaces/{ns}/tables                  create table

  Engines that implement compatible parts of this REST API may connect to
  compatible catalog servers. Validate authentication, authorization,
  feature support, and protocol versions for each engine/catalog combination.
  A shared API does not imply Unity Catalog feature parity.

CONFIGURING SPARK TO USE POLARIS:
  spark.sql.catalog.freshcart = org.apache.iceberg.spark.SparkCatalog
  spark.sql.catalog.freshcart.type = rest
  spark.sql.catalog.freshcart.uri = https://polaris.freshcart.internal/api/catalog
  spark.sql.catalog.freshcart.warehouse = s3://freshcart-lake/iceberg`}</CodeBox>

        <Output>{`APACHE NESSIE — the git-like alternative: adds branching and tagging to
Iceberg catalogs. Create a branch for data experimentation without
touching production, then merge to main once validated. Used by Project
Nessie and Arctic (Dremio's managed Nessie offering).`}</Output>
      </section>

      <Divider />

      {/* ── Part 07 — Streaming into the Lakehouse ────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 07 — Streaming into the Lakehouse" />
        <SectionTitle>Streaming Ingestion Into Lakehouse Tables</SectionTitle>

        <Para>
          A supported table format can let streaming and batch workloads use the
          same table snapshots. For example, a Spark Structured Streaming job can
          append events to Delta Lake while a batch job reads a consistent snapshot.
          This can remove a particular copy pipeline, but does not eliminate all
          materializations, caches, or coordination. Verify engine/table support,
          permissions, schema contracts, freshness objectives, and retention.
        </Para>

        <SubSubTitle>Writing CDC events to Bronze Delta Lake</SubSubTitle>

        <CodeBox label="Micro-batch streaming write, concurrent with batch reads">{`from pyspark.sql import SparkSession
from pyspark.sql.functions import col, from_json, current_timestamp

spark = SparkSession.builder \\
    .config("spark.sql.extensions", "io.delta.sql.DeltaSparkSessionExtension") \\
    .getOrCreate()

orders_cdc = spark.readStream.format("kafka") \\
    .option("kafka.bootstrap.servers", "kafka:9092") \\
    .option("subscribe", "freshcart.cdc.public.orders") \\
    .load()

bronze_rows = orders_cdc.select(
    from_json(col("value").cast("string"), order_schema).alias("e")
).select("e.*").withColumn("_bronze_ts", current_timestamp())

# The native Delta streaming sink uses the table transaction log. Exactly-once
# behavior depends on a supported storage setup and a durable query checkpoint.
query = bronze_rows.writeStream.format("delta").outputMode("append") \\
    .option("checkpointLocation", "s3://freshcart-lake/checkpoints/orders_bronze") \\
    .trigger(processingTime="1 minute") \\
    .start("s3://freshcart-lake/bronze/orders")

# A table-aware batch reader sees a consistent committed snapshot. Readers do
# not need a writer lock, but concurrent writes can still conflict depending on
# their read/write sets and the table features in use.`}</CodeBox>

        <Para>
          The native Delta streaming sink is different from arbitrary side effects
          inside <code>foreachBatch</code>. Spark may rerun a micro-batch after a
          failure; a <code>foreachBatch</code> function is at-least-once unless its
          writes are made idempotent. For Delta batch writes, the documented
          <code> txnAppId</code>/<code>txnVersion</code> mechanism can identify
          duplicate attempts when configured correctly. External side effects need
          their own idempotency and recovery strategy.
        </Para>

        <SubSubTitle>Change Data Feed — merging only what changed</SubSubTitle>

        <CodeBox label="Reading appended CDC events and retaining source-order tombstones">{`changes = spark.readStream.format("delta") \\
    .option("readChangeFeed", "true") \\
    .option("startingVersion", 42) \\
    .load("s3://freshcart-lake/bronze/orders")
# Bronze is append-only event capture. CDF's _change_type describes changes
# to the Bronze TABLE, not the upstream business operation in the event.
# Each event must contain order_id, source_sequence and op ('c', 'u' or 'd').
# Example only: Silver has been bootstrapped through Bronze version 41,
# including retained delete sequences; CDF begins at version 42 (inclusive).
# Choose and verify the actual boundary and ensure its history is still retained.

def merge_to_silver(batch_df, batch_id):
    from delta.tables import DeltaTable
    from pyspark.sql.window import Window
    from pyspark.sql.functions import row_number

    # Unexpected Bronze table updates/deletes need a separate recovery
    # path; do not silently interpret them as upstream order deletes.
    if batch_df.filter(col("_change_type") != "insert").limit(1).count():
        raise ValueError("Bronze is not append-only; reconcile before continuing")
    invalid = batch_df.filter(
        col("order_id").isNull() | col("source_sequence").isNull()
        | col("op").isNull() | ~col("op").isin("c", "u", "d")
    )
    if invalid.limit(1).count():
        raise ValueError("Invalid source event; quarantine before advancing")
    ties = batch_df.groupBy("order_id", "source_sequence").count() \\
        .filter(col("count") > 1)
    if ties.limit(1).count():
        raise ValueError("Duplicate source sequence; reconcile event identity")

    # Resolve by the upstream sequence, not arrival/Delta commit order.
    latest = (
        batch_df.withColumn(
            "rn",
            row_number().over(
                Window.partitionBy("order_id").orderBy(
                    col("source_sequence").desc()
                )
            ),
        )
        .filter(col("rn") == 1)
        .drop("rn")
    )

    target = DeltaTable.forPath(spark, "s3://freshcart-lake/silver/orders")
    (
        target.alias("target")
        .merge(latest.alias("source"), "target.order_id = source.order_id")
        .whenMatchedUpdate(
            condition="source.source_sequence > target.source_sequence",
            set={
                "status": "CASE WHEN source.op = 'd' THEN NULL ELSE source.status END",
                "amount": "CASE WHEN source.op = 'd' THEN NULL ELSE source.amount END",
                "updated_at": "source.updated_at",
                "source_sequence": "source.source_sequence",
                "is_deleted": "source.op = 'd'",
            }
        )
        .whenNotMatchedInsert(
            values={
                "order_id": "source.order_id",
                "status": "CASE WHEN source.op = 'd' THEN NULL ELSE source.status END",
                "amount": "CASE WHEN source.op = 'd' THEN NULL ELSE source.amount END",
                "updated_at": "source.updated_at",
                "source_sequence": "source.source_sequence",
                "is_deleted": "source.op = 'd'",
            }
        )
        .execute()
    )

silver_stream = changes.writeStream.foreachBatch(merge_to_silver) \\
    .option("checkpointLocation", "s3://checkpoints/orders_silver") \\
    .trigger(processingTime="5 minutes").start()`}</CodeBox>

        <Output>{`ENABLING CHANGE DATA FEED ON A DELTA TABLE:
ALTER TABLE bronze.orders SET TBLPROPERTIES (delta.enableChangeDataFeed = true);
Only changes after enablement are available. CDF exposes change type and commit
metadata; some insert-only changes can be derived from the transaction log rather
than separate files. Change records follow table retention and can be removed by
VACUUM. Storage overhead and read cost vary, so measure them for the workload.`}</Output>

        <Para>
          <code>foreachBatch</code> replays and source ordering need explicit
          treatment. The example requires a non-null, strictly increasing per-order source
          sequence, a target table with nullable status/amount and an
          <code> is_deleted</code> flag, and one coordinated writer. Consumers
          must exclude tombstones. A delete keeps the sequence even when its
          order was absent, so a delayed older insert cannot recreate the row.
          Retain that minimal state only as long as approved privacy and replay
          policies permit; removing it requires another durable ordering policy.
          This sample stops on malformed or tied events; production needs a
          governed, idempotent quarantine and an explicit resolution process.
          Equal sequences across batches are ignored as replay, so the upstream
          contract must guarantee they identify the same immutable event; detect
          conflicting duplicates before this merge. Validate the initial
          snapshot/CDF boundary and retention before starting.
        </Para>
      </section>

      <Divider />

      {/* ── Part 08 — When to Choose the Lakehouse ───────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 08 — Decision Framework" />
        <SectionTitle>When the Lakehouse Is the Right Choice — and When It Is Not</SectionTitle>

        <Para>
          The lakehouse is not the right architecture for every team or every
          use case. Compared with a fully managed warehouse, a lakehouse may
          require more platform ownership for compute, table maintenance,
          interoperability, and workload tuning; managed lakehouse services can
          reduce, but do not automatically remove, that work. There is no
          product-independent query-performance winner: compare the same data,
          SQL, concurrency, freshness target, cache state, and cost boundary on
          the exact service configurations under consideration. The decision is
          architectural—based on workload requirements, team capability, and
          the platform being built.
        </Para>

        {[
          {
            condition: 'Choose the lakehouse when',
            color: '#00e676',
            points: [
              'ML and SQL analytics must share governed data — compatible engines can read supported tables, but confirm feature, security, and schema compatibility rather than assuming every engine behaves identically.',
              'Data volume is large enough that storage duplication is material — model storage, compute, maintenance, network/egress, and migration costs; petabyte scale alone does not prove that a lakehouse is cheaper.',
              'Multiple compute engines are a real requirement — for example Spark for batch, Flink for streaming, Trino for ad-hoc queries, and a SQL warehouse for BI. Validate that each engine supports the table-format features the workload needs.',
              'Open formats are a strategic requirement — formats such as Delta Lake, Iceberg, and Hudi can improve data access choices, but catalog, governance, writes, advanced features, and operational tooling can still create service-specific dependencies.',
              'Streaming and batch need to use the same table — this can reduce a separate serving copy when the selected format, engine versions, transaction semantics, and freshness objectives support the access pattern.',
              'You are building a new platform from scratch — there may be no existing warehouse investment to protect, but migration, staffing, service maturity, governance, and operating costs still need evaluation.',
              'The team can own the required platform operations — define responsibility for table maintenance, compaction, schema changes, observability, access control, recovery, and engine compatibility.',
              'Workload isolation and cost attribution can be designed explicitly — separate or govern compute by workload, then measure concurrency, queueing, idle capacity, and storage/compute spend.',
            ],
          },
          {
            condition: 'Stick with a managed warehouse when',
            color: '#ff4757',
            points: [
              'The primary workload is SQL analytics and a managed warehouse meets the measured requirements — compare optimizers, caching, concurrency, freshness, and total operating cost for the actual service tiers instead of relying on a universal product ranking.',
              'The team does not want to own the additional platform work — assess the skills and operational burden for compute, table maintenance, schema evolution, governance, reliability, and support before selecting a lakehouse.',
              'Specific BI tool integration or support is a requirement — validate connector behavior, authentication, query pushdown, semantic-layer features, concurrency, and vendor support for the exact warehouse or lakehouse SQL service.',
              'Sub-second dashboard performance is required — benchmark representative dashboard queries with realistic concurrency, cold and warm cache behavior, refresh cadence, and end-to-end latency; caching and data layout differ by service and configuration.',
              'An existing Snowflake or BigQuery investment is in place — include migration engineering, dual-running, retraining, governance, and contract costs; compare them with a measured benefit rather than assuming migration is worthwhile or never worthwhile.',
              'The warehouse already meets data sharing, ML, governance, and cost requirements — adding a second platform can create more operational surfaces without enough benefit.',
            ],
          },
        ].map((section, i) => (
          <div key={i} style={{
            background: 'var(--surface)', border: `1px solid ${section.color}30`,
            borderLeft: `3px solid ${section.color}`, borderRadius: 10,
            padding: '18px 20px', marginBottom: 16,
          }}>
            <div style={{
              fontSize: 13, fontWeight: 800, color: section.color,
              fontFamily: 'var(--font-display)', marginBottom: 12,
            }}>{section.condition}</div>
            {section.points.map((p, pi) => (
              <div key={pi} style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
                <div style={{ color: section.color, fontSize: 12, marginTop: 2, flexShrink: 0 }}>→</div>
                <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.7 }}>{p}</div>
              </div>
            ))}
          </div>
        ))}
      </section>

      <Divider />

      {/* ── Misconceptions ────────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="myth">
        <SectionTag text="// Misconceptions" />
        <SectionTitle>Five Misconceptions About Lakehouse Architecture</SectionTitle>

        {[
          {
            wrong: '"A lakehouse is a specific product you buy, like Databricks"',
            right: 'A lakehouse is an architectural pattern, not a single product. Implementations combine storage, table formats, catalogs/governance, and compute in different ways. Databricks is one implementation; an Iceberg table with Polaris and compatible Trino/Spark or other engines is another possible design. They are not automatically equivalent in features, operations, governance, or support.',
          },
          {
            wrong: '"Since Parquet is already an open format, a plain data lake already has everything a lakehouse offers"',
            right: 'Parquet is a columnar file format; by itself it does not define a table-wide transaction log, snapshot protocol, or coordinated row-level mutation semantics. A catalog, query engine, or governance service may add schema checks and access controls around plain files, so those capabilities are not categorically absent from every data lake. Open table formats such as Delta Lake, Iceberg, and Hudi add their own metadata and write/read protocols over data files; consumers must use compatible engines and catalogs to honor those semantics.',
          },
          {
            wrong: '"Adopting the lakehouse means giving up sub-second dashboard performance entirely"',
            right: 'A lakehouse can serve interactive dashboards, but performance depends on the SQL service, data layout, cache state, workload concurrency, query shape, and freshness target. Benchmark representative queries on the specific products and configurations; some teams also retain a managed warehouse for a workload where measured latency or existing integrations justify it.',
          },
          {
            wrong: '"Changing a table\'s partitioning strategy always requires a full rewrite, regardless of table format"',
            right: 'Iceberg supports partition evolution: new files can use a new partition spec while existing files retain the spec under which they were written. Queries must account for both layouts, and rewriting old files may still be useful for uniform pruning. Do not equate this metadata evolution with every format\'s clustering or layout features; check the exact format version and engine capabilities.',
          },
          {
            wrong: '"Time travel retention should just be set as long as possible, since storage is cheap"',
            right: 'Retention settings govern when historical metadata and unreferenced files can be cleaned up. If required data files are removed, Delta time travel cannot read them unless an independent storage-level recovery copy exists; log cleanup is separate from VACUUM. Longer retention can increase storage use, so set both policies to the workload, active-reader, CDF, and recovery requirements.',
          },
        ].map((item, i) => (
          <div key={i} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '20px 24px', marginBottom: 16 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--red)', marginBottom: 8, fontFamily: 'var(--font-mono)' }}>✕ &quot;{item.wrong}&quot;</div>
            <div style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.7 }}>{item.right}</div>
          </div>
        ))}
      </section>

      <Divider />

      {/* ── Part 09 — Real World ─────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="story">
        <SectionTag text="// Part 09 — Real World" />
        <div style={{
          fontSize: 10, fontWeight: 700, letterSpacing: '.12em',
          textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 12,
          fontFamily: 'var(--font-mono)',
        }}>
          💼 What This Looks Like at Work
        </div>
        <SectionTitle>Migrating FreshCart From Two Systems to a Lakehouse</SectionTitle>

        <div style={{
          background: 'var(--surface)', border: '1px solid var(--border)',
          borderRadius: 12, padding: '24px 28px', marginBottom: 24,
        }}>
          <div style={{
            fontSize: 11, fontWeight: 700, color: 'var(--accent)',
            background: 'rgba(0,230,118,0.1)', border: '1px solid rgba(0,230,118,0.2)',
            borderRadius: 6, padding: '4px 10px', fontFamily: 'var(--font-mono)',
            display: 'inline-block', marginBottom: 20, letterSpacing: '.1em',
            textTransform: 'uppercase',
          }}>
            Scenario — FreshCart · Consolidating lake + warehouse into lakehouse
          </div>

          <Para>
            This is a deliberately modeled teaching scenario, not published
            FreshCart or vendor billing data. The cost figures and service
            configuration below are assumptions for practicing a migration
            analysis; replace them with measured invoices, workload telemetry,
            contract terms, and a pilot before making a real decision.
          </Para>

          <Para>
            FreshCart runs two separate systems: a Spark + S3 data lake (used by
            ML engineers) and a Snowflake warehouse (used by analysts). The daily
            ETL job that copies Silver tables from S3 to Snowflake costs $1,800/month
            in Snowflake credits and takes 4 hours. A daily schedule can make data
            older than the job duration; freshness depends on the source watermark
            and completion time. ML engineers and analysts have different versions of Silver — each
            team has found discrepancies. The CTO asks you to propose a consolidation.
          </Para>

          <SubSubTitle>Current state vs. target state</SubSubTitle>

          <CodeBox label="What exists today, and what the lakehouse replaces it with">{`          ILLUSTRATIVE CURRENT STATE:
  S3 (lake):    raw/bronze/silver/gold layers, ML team reads silver via Spark
  Snowflake:    silver/gold tables (daily lake copy; freshness varies),
                analyst team queries via Snowflake SQL
  ETL pipeline: copies silver from S3 to Snowflake daily (4h, $1,800/mo)
  Problem:      two copies, inconsistency, stale data, unnecessary cost

ILLUSTRATIVE TARGET STATE:
  S3 (Delta Lake): raw/bronze/silver/gold layers — shared authoritative tables
  Databricks SQL:  queries Silver/Gold Delta tables directly (replaces Snowflake)
  ML team:         reads same Delta tables via Spark (no change)
  Analyst team:    queries via Databricks SQL (SQL and tool compatibility checked)
  ETL pipeline:    the specific lake-to-warehouse copy is removed after validation

The shared table provides a common source of truth, not a guarantee that
independent queries observe the same snapshot at the same instant. Governance,
freshness, and recovery still require explicit design.`}</CodeBox>

          <SubSubTitle>Migration phases 1-2 — enabling Delta Lake, dual-write validation</SubSubTitle>

          <CodeBox label="Converting existing tables, then validating in parallel before cutover">{`PHASE 1 (Weeks 1-4): Enable Delta Lake on existing S3 tables
  - Convert Silver/Gold S3 Parquet tables to Delta Lake format:
    spark.read.parquet("s3://freshcart-lake/silver/orders") \\
        .write.format("delta").save("s3://freshcart-lake/silver_delta/orders")
  - Validate: Delta and Parquet versions produce identical query results
    at the same captured source boundary, including deletes and nulls
  - Set up Unity Catalog: register Delta tables in Unity Catalog
  - Create a Databricks SQL Warehouse for analysts

PHASE 2 (Weeks 5-8): Dual-write period
  - Design independently recoverable writes to both formats. They are NOT
    one atomic transaction: record source offsets, retries and reconciliation.
  - Analysts get Databricks SQL access to Delta tables, run queries in
    parallel against Snowflake (old) and Databricks SQL (new)
  - Compare row counts, keys, aggregates and sampled rows at matching
    watermarks; test permissions, SQL dialect, dbt models and BI connectors.
  - Test ML training and downstream contracts against pinned snapshots`}</CodeBox>

          <SubSubTitle>Migration phases 3-4 — cutover, then optimisation</SubSubTitle>

          <CodeBox label="Decommissioning the old system and tuning the new one">{`PHASE 3 (Weeks 9-12): Cutover
  - Before switching, agree on reconciliation thresholds, owners, rollback
    window, target freshness and a tested cutover watermark. Complete and
    validate dbt model and BI connector migration before redirecting users.
  - Pause or coordinate writers; reconcile at that boundary, switch readers
    and writers, then monitor freshness, quality, permissions and costs.
  - Keep the old path recoverable during the rollback window. Reconcile or
    replay writes made after cutover into it before switching back; merely
    pointing readers at a stale warehouse is not a safe rollback.
  - Retire the copy and old warehouse only after sign-off and retention review

PHASE 4 (Week 13+): Optimise
  - Add CLUSTER BY on Delta tables for analyst query patterns
  - Tune Databricks SQL warehouse sizes (X-Small for dashboards, Medium for ad-hoc)
  - Configure auto-suspend appropriately
  - Enable Unity Catalog lineage and access control`}</CodeBox>

          <Output>{`MODELED MONTHLY RUN-RATE (ASSUMPTIONS, NOT A QUOTE):
Avoided lake-to-warehouse ETL compute:      -$1,800/month
Avoided Snowflake warehouse compute:       -$3,200/month
Avoided Snowflake storage:                   -$800/month
New Databricks SQL compute:                +$1,600/month
Modeled net run-rate difference:           -$4,200/month (-$50,400/year)

Excluded until measured: migration and dual-run costs, engineering/support time,
incremental lake storage and maintenance, network/egress, contract minimums,
and any retained warehouse workload. This is not a guaranteed saving.
Freshness target:                          measure baseline → 15 minutes (if achieved)
Data consistency:                          common governed table, not instant
                                           cross-query snapshot synchronization
Pipeline operations:                       copy pipeline removed; table upkeep
                                           and platform operations remain`}</Output>
        </div>
      </section>

      <Divider />

      {/* ── Part 10 — Interview Prep ─────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="prep">
        <SectionTag text="// Part 10 — Interview Prep" />
        <SectionTitle>5 Interview Questions — With Complete Answers</SectionTitle>

        {[
          {
            q: 'Q1. What is a lakehouse and what problem does it solve compared to having both a data lake and a data warehouse?',
            a: `A lakehouse is an architectural pattern that combines data-lake storage with table-format metadata and protocols intended to support reliable analytical and ML workloads. Formats such as Delta Lake, Iceberg, and Hudi provide different transaction, schema, mutation, snapshot, and interoperability capabilities. The exact guarantees depend on the format version, catalog, storage configuration, and reader/writer engines; an open file format alone does not make every engine behavior identical.

A common problem it can address is maintaining a data lake for ML engineers and a separate warehouse copy for analysts. A scheduled ETL pipeline may introduce staleness, duplicated storage and compute, additional failure/reconciliation paths, and the risk that separately maintained transformations produce different results. These are risks to measure in a specific architecture, not inevitable properties of every lake-and-warehouse design.

When the chosen engines can use the same governed table and required table features, Spark-based processing and SQL analytics can access a shared authoritative representation. A transformation can then be maintained once rather than copied into separate serving systems. Consumers still need clear freshness and snapshot expectations: two queries issued at different times can observe different committed versions, and some workloads may still need materialized views, caches, or purpose-built serving stores.

The trade-off is operational and workload-specific. A managed warehouse may provide the desired SQL operations, integrations, and latency with less platform work; a lakehouse may fit when shared data, ML, multiple engines, or open formats offer measured value. Benchmark actual service configurations and include governance, maintenance, staffing, reliability, migration, and total cost rather than treating either architecture as universally superior.`,
          },
          {
            q: 'Q2. How does Delta Lake achieve ACID transactions on S3, which has no native transaction support?',
            a: `Delta Lake layers a table transaction protocol over data files and a transaction log; it does not turn a generic object-store PUT into a complete table transaction by itself.

The log is the table's committed-state record. A Delta table has a _delta_log/ directory with commit actions and periodic checkpoints. Actions describe files added or removed, metadata, protocol features, and other table state. A reader that understands the Delta protocol uses the log to construct a consistent snapshot rather than treating every Parquet object in the directory as current table data.

Writers commonly prepare new data files before publishing a commit. Files that are not referenced by a successful commit are not part of the table snapshot and may become eligible for later orphan-file cleanup. The commit path must safely coordinate publication of the next log version. Delta's storage-specific LogStore/commit implementation and configuration provide that coordination; an atomic write of one object is not, by itself, proof of correct concurrent table commits. On S3, the supported configuration matters especially for writers running from multiple clusters or drivers. Follow the Delta documentation for the exact runtime and storage setup.

Delta uses optimistic concurrency control: writers plan against a snapshot, then validate their reads and writes when committing. Whether concurrent operations can both commit depends on their predicates, affected files/partitions, operation types, isolation configuration, and protocol implementation. Some compatible appends can both succeed; overlapping operations may conflict and require retry or failure handling. Do not infer that two appends are duplicate-safe: transaction conflict handling does not deduplicate repeated business events.

Schema enforcement and other table checks are performed by compatible writers according to the table protocol and enabled features. A reader that bypasses the table protocol and scans files directly can miss deletes or include files no longer in the current snapshot.

Durability has multiple layers. Amazon S3 Standard is designed for 99.999999999% object durability across multiple Availability Zones, but that storage-level figure is not a guarantee of table correctness, recoverability after VACUUM, cross-system transactions, or availability of every dependent service. Backups, retention, configuration, monitoring, and recovery tests remain necessary.`,
          },
          {
            q: 'Q3. What is Iceberg partition evolution and why is it significant?',
            a: `Partition evolution is Iceberg's ability to add or change a table's partition specification without requiring an immediate rewrite of all existing data files. A partition specification defines how source columns are transformed into partition values; it is separate from the logical schema queried by users.

Iceberg metadata associates data files with the partition spec used when they were written. After a supported spec change, new files use the new spec while existing files retain their original spec and metadata. Readers use the file and manifest metadata to plan against both layouts. This is a metadata evolution capability, not a guarantee that every historical file is physically reorganized or receives the pruning benefits of the new layout.

For example, a table can have historical files partitioned by month and newer files partitioned by day. A date-filtered query remains logically correct when the reader supports Iceberg and its partition evolution; pruning opportunities differ across the two sets of files. Rewriting old data may still improve layout uniformity or performance, and should be evaluated against its compute, concurrency, and operational costs.

This matters because write and query patterns evolve. A partition strategy selected for initial ingestion may no longer suit later query predicates or data volume. Metadata-level evolution can avoid an immediate full-table migration, but teams still need to review file sizes, skew, maintenance, engine support, and whether rewriting selected data is worthwhile.

Iceberg also supports hidden partition transforms such as days(timestamp) or months(timestamp). Users query the source timestamp column while Iceberg derives compatible partition predicates for planning; this reduces dependence on exposing physical partition columns in application SQL. Confirm transform and evolution behavior in the specific engine and Iceberg version, especially when multiple engines write or read the table.`,
          },
          {
            q: 'Q4. What is Unity Catalog and what governance problems does it solve for lakehouse platforms?',
            a: `Unity Catalog is Databricks' governance service for data and AI assets. Its namespace is catalog.schema.object, and it supports centralized discovery, permissions, auditing, and lineage for supported Databricks workloads. The features available to a user depend on workspace configuration, cloud, compute type, object type, and service version; do not assume every engine or external client receives identical governance behavior.

The namespace can help separate environments, for example freshcart_dev and freshcart_prod, while retaining consistent schema and table names. Permissions can be granted at supported hierarchy levels and inherited by child objects. Effective access depends on the actual grants and inheritance: a table-level REVOKE should not be assumed to act as a deny that overrides an inherited schema-level privilege. Inspect the effective permissions and test them with representative principals.

For supported Unity Catalog tables and compute, row filters and column masks can apply SQL UDFs to control visible rows or values without maintaining a separate masked copy. For example, a policy can let a store manager see only authorized store rows or mask customer email for a group. Verify the supported object types, compute modes, function requirements, and policy attachment syntax in current Databricks documentation; avoid relying on generic CREATE MASKING POLICY or CREATE ROW ACCESS POLICY syntax.

Unity Catalog also exposes lineage and audit information. Lineage is inferred for supported events and is not a complete record of every transformation or external action. The system.access.column_lineage system table is useful for supported column-level lineage queries, but coverage is a subset of events for which lineage can be inferred. Use lineage as an operational aid, not as the sole evidence for compliance or impact analysis.

Apache Polaris implements the Iceberg REST Catalog specification, but protocol support does not make it feature-equivalent to Unity Catalog. Compare governance, identity integration, policy enforcement, audit/lineage coverage, catalog behavior, supported engines, and operational responsibilities for the exact deployment.`,
          },
          {
            q: 'Q5. A team asks you whether they should migrate from Snowflake to a Databricks lakehouse. What questions would you ask and how would you evaluate the trade-off?',
            a: `The decision hinges on measurable platform requirements, not on which technology is newer or better marketed. I would structure the evaluation around six questions and validate the answers with workload evidence.

First, what workloads and service levels must be supported? Measure SQL, ML, streaming, concurrency, data freshness, latency, and governance requirements. Workload percentages can help describe the mix, but no fixed SQL-to-ML ratio selects a product by itself. Benchmark representative queries and training/processing jobs on the actual service tiers.

Second, what duplication or operational problem exists today? If a lake and warehouse contain separately maintained copies, quantify copy frequency, lag, reconciliation effort, storage, compute, and failure recovery. A shared lakehouse table may remove a particular copy pipeline if the required engines and governance features are compatible. If the current platform is a warehouse alone, a migration does not automatically eliminate duplication and may add a new platform to operate.

Third, what are the data shape and total costs? Volume matters, but a threshold such as 10 TB or 100 TB cannot determine the answer. Model storage, table maintenance, compute, concurrency, data transfer/egress, support, contracts, migration and dual-run costs, and engineering time using actual usage and price terms.

Fourth, what skills and operating model are available? Assess experience with SQL, Spark, table formats, catalogs, access controls, reliability, observability, cost controls, and incident response. Managed services can reduce infrastructure work but do not remove ownership of data quality, workload design, governance, and recovery.

Fifth, what latency and integration outcomes are required? Benchmark dashboard queries at realistic concurrency with both cold and warm caches, expected freshness, BI connectors, authentication, query pushdown, and end-to-end response time. Do not presume one vendor always wins at sub-second queries; capture the exact workload and configuration.

Sixth, what contractual and compatibility constraints apply? Review committed spend, renewal dates, exit terms, data-transfer costs, migration effort, and SQL/function compatibility. Test the actual models and connectors—some syntax may be supported by multiple engines, while other behavior, data types, security policies, or performance characteristics may differ.

I would recommend a time-boxed pilot with acceptance criteria, a rollback path, and a total-cost comparison. A new platform with shared ML and analytics requirements may be a good lakehouse candidate; an established warehouse that already meets requirements may be better left in place. The decision should follow measured benefits, service capabilities, and operational readiness rather than a blanket rule.`,
          },
        ].map((item, i) => (
          <div key={i} style={{
            background: 'var(--surface)', border: '1px solid var(--border)',
            borderRadius: 12, padding: '24px 28px', marginBottom: 20,
          }}>
            <div style={{ fontSize: 14, fontWeight: 800, color: 'var(--text)', marginBottom: 14, lineHeight: 1.4 }}>
              {item.q}
            </div>
            <div style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.85, whiteSpace: 'pre-line' }}>
              {item.a}
            </div>
          </div>
        ))}
      </section>

      <Divider />

      {/* ── Common Mistakes ───────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="plain">
        <SectionTag text="// Common Mistakes" />
        <SectionTitle>Mistakes Beginners Make Constantly</SectionTitle>

        {[
          {
            q: 'Appending to a Delta or Iceberg table from two concurrent writers without checking whether events could overlap',
            a: 'A successful append is not a uniqueness guarantee. Compatible append transactions can both commit, while a writer that read a partition another transaction changed may instead conflict. Either outcome can leave duplicate business events if the source batches overlap. Define a stable event key and an idempotency/deduplication strategy; MERGE can help, but its concurrency, retry, and source-deduplication behavior must also be tested.',
          },
          {
            q: 'Running VACUUM with a retention window shorter than what your time travel queries actually need',
            a: 'Delta VACUUM removes eligible unreferenced data files; transaction-log cleanup is a separate retention process. If a historical version still needs data files that VACUUM deletes, a time-travel read may no longer be possible. Match deleted-file retention, log retention, CDF consumption, active-reader needs, and recovery policy to the deployed Delta version and configuration before cleanup.',
          },
          {
            q: 'Assuming a REVOKE and a GRANT for the same group at different levels combine additively',
            a: 'Unity Catalog privileges can inherit from parent securables to child objects. A table-level REVOKE is not a universal deny that cancels a privilege inherited from a schema or catalog. Inspect the effective grants, inheritance, principal memberships, ownership, and supported privilege model for the workspace; test using the affected identity rather than assuming the most-specific statement wins.',
          },
          {
            q: 'Migrating a large table\'s partition strategy in Delta Lake the same way you would in Iceberg',
            a: 'Iceberg partition evolution lets new files use a changed partition spec while old files retain their original spec. Other formats and services have different layout features—for example, supported Delta liquid-clustering changes are not the same mechanism as Iceberg partition-spec evolution. Check the exact table format, feature version, engine, and whether existing files need rewriting for the desired query layout.',
          },
          {
            q: 'Expecting a Databricks SQL query to match Snowflake\'s speed on the same data with no additional tuning',
            a: 'Query plans, layout, caching, compute sizing, concurrency, and service features affect both systems. Benchmark the same representative data and queries under controlled cold/warm cache conditions and realistic concurrency. Tune the selected service using its supported features—such as compaction, clustering, or data skipping where appropriate—and compare latency, freshness, and cost rather than presuming a universal performance ranking.',
          },
        ].map((item, i) => (
          <div key={i} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: '24px 28px', marginBottom: 20 }}>
            <div style={{ fontSize: 14, fontWeight: 800, color: 'var(--text)', marginBottom: 14, lineHeight: 1.4 }}>{item.q}</div>
            <div style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.85 }}>{item.a}</div>
          </div>
        ))}
      </section>

      <Divider />

      {/* ── Error Library ────────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="plain">
        <SectionTag text="// Error Library" />
        <SectionTitle>Errors You Will Hit — And Exactly Why They Happen</SectionTitle>

        {[
          {
            error: `Duplicate business events after a successful Delta append, or ConcurrentAppendException after a concurrent write`,
            cause: 'These are distinct outcomes. A compatible append may commit even when another append commits, because table transactions do not enforce uniqueness of event_id; overlapping input batches can therefore create duplicate rows. ConcurrentAppendException is a conflict error that can occur when a transaction adds files in a partition read by another transaction. The exact outcome depends on predicates, operations, isolation, and runtime/storage configuration.',
            fix: 'First identify whether the issue is duplicate source data, a replayed micro-batch, or an optimistic-concurrency conflict. Make writes idempotent using stable event keys and durable source progress; deduplicate each MERGE source on its key and validate concurrent MERGE behavior for the deployed runtime. A native Delta streaming sink uses its checkpoint for progress, but arbitrary foreachBatch side effects are at-least-once unless made idempotent. Retry only conflicts the operation can safely retry, and monitor retries and duplicate rates.',
          },
          {
            error: `Iceberg commit fails: CommitFailedException — cannot commit because the base metadata has changed — after a long-running Spark job`,
            cause: 'Another writer may advance table metadata while a MERGE or overwrite is running. The stale metadata pointer prevents an unconditional commit, but an engine may refresh metadata, validate the operation and retry when safe. A changed snapshot alone does not mean every operation must fail; inspect the exception and the specific operation, engine and retry policy.',
            fix: 'Inspect the full exception and the engine/runtime retry policy before retrying; do not assume every Iceberg engine retries every failed commit automatically. A retry must revalidate the latest snapshot and the intended operation, and should be bounded with backoff. Reduce unnecessary overlap, keep operations appropriately sized, and select a documented isolation level only after checking its semantics for the operation and engine version. Validate output correctness after retries.',
          },
          {
            error: `Time travel query fails: AnalysisException — the version 15 does not exist in the transaction log — after VACUUM was run`,
            cause: 'The requested version may no longer be readable because required transaction-log history was cleaned up, required data files were removed by VACUUM, or both. Delta log retention and deleted-file retention are separate settings and cleanup processes. A longer log-retention setting alone cannot restore data files already removed by VACUUM.',
            fix: 'Check the table history, deployed Delta version, log-retention and deleted-file-retention settings, VACUUM history, and storage-level recovery options. If a required data file was permanently deleted and no independent backup/version remains, Delta time travel cannot recreate it. Set and test both retention policies against recovery objectives and CDF consumers. Do not disable the VACUUM retention safety check or use an extremely short retention in production without a reviewed, documented reason.',
          },
          {
            error: `Unity Catalog error: PERMISSION_DENIED — user priya@freshcart.com does not have SELECT privilege on table freshcart_prod.silver.customers — despite being in the analysts group`,
            cause: 'A missing SELECT can result from absent parent/child privileges, missing `USE CATALOG` or `USE SCHEMA`, principal/group membership, ownership, workspace bindings, or another applicable policy. Unity Catalog supports inherited privileges; a table-level REVOKE should not be treated as a deny that overrides a privilege inherited from a parent securable.',
            fix: 'Inspect grants and inheritance on the catalog, schema, and table, confirm the user’s current group membership and required namespace privileges, and test as that identity. For PII, retain only the table access intended by policy and use supported Unity Catalog row filters or column masks (SQL UDFs attached with the documented ALTER TABLE / ALTER COLUMN syntax) when applicable. Verify the compute and object types support the policy feature.',
          },
          {
            error: `Databricks SQL query against Delta table is 10× slower than the same query in Snowflake — despite both reading the same analytical data`,
            cause: 'A tenfold difference is a symptom to investigate, not proof of a product-wide limitation. Compare query plans, scanned bytes/files, pruning, statistics, file sizes, cache state, warehouse sizing, concurrency/queueing, data freshness, and whether both tests execute equivalent SQL against equivalent snapshots. Engine and service versions and table layout can also change the result.',
            fix: 'Reproduce with representative queries and controlled cold/warm cache runs, then inspect each service’s query profile. On Databricks, evaluate supported statistics, file compaction, data skipping, clustering or Z-ordering for the actual table and workload; these are not interchangeable features and availability varies by table/service configuration. Size compute and concurrency deliberately, and compare end-to-end latency and cost. Retain a second warehouse only when measured workload or integration requirements justify it.',
          },
        ].map((item, i) => (
          <div key={i} style={{
            background: 'var(--bg2)', border: '1px solid var(--border)',
            borderRadius: 10, padding: '20px 24px', marginBottom: 16,
          }}>
            <div style={{
              fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--red)',
              marginBottom: 12, background: 'rgba(255,71,87,0.08)',
              border: '1px solid rgba(255,71,87,0.2)',
              borderRadius: 6, padding: '8px 12px', lineHeight: 1.5,
            }}>{item.error}</div>
            <div style={{ marginBottom: 8 }}>
              <span style={{
                fontSize: 10, fontWeight: 700, color: 'var(--muted)',
                fontFamily: 'var(--font-mono)', letterSpacing: '.1em', textTransform: 'uppercase',
              }}>Cause: </span>
              <span style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.7 }}>{item.cause}</span>
            </div>
            <div>
              <span style={{
                fontSize: 10, fontWeight: 700, color: 'var(--accent)',
                fontFamily: 'var(--font-mono)', letterSpacing: '.1em', textTransform: 'uppercase',
              }}>Fix: </span>
              <span style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.7 }}>{item.fix}</span>
            </div>
          </div>
        ))}
      </section>

      {/* ── Key Takeaways ────────────────────────────────────────────── */}

      <DEWorkshop title="Observe an optimistic commit conflict"
        objective="Explain how table metadata coordinates committed files and why a failed commit needs validation before retry."
        prerequisites="Object storage, manifests, database transactions and file formats.">
        <p>Two writers read snapshot 5 and prepare independent updates. Both must not simply replace the current metadata pointer using their stale view. A table commit protocol checks whether another valid commit occurred and whether the planned write is still safe.</p>
        <WorkshopCode language="python" expectedOutput={"writer_A=True snapshot=6\nwriter_B=False snapshot=6"}>{`snapshot = 5

def commit(expected_snapshot):
    global snapshot
    if snapshot != expected_snapshot:
        return False
    snapshot += 1
    return True

base_a = snapshot
base_b = snapshot
a = commit(base_a)
print(f"writer_A={a} snapshot={snapshot}")
b = commit(base_b)
print(f"writer_B={b} snapshot={snapshot}")`}</WorkshopCode>
        <p>This is a protocol simulation, not an implementation of a lakehouse transaction manager. Real protocols validate conflicts and may allow compatible append operations to retry without recomputing all work. An overlapping update may require re-reading current state. Atomic table commits do not automatically create transactions across several tables and external systems.</p>
        <h3>Practice: test interoperability before selecting an engine</h3>
        <p>One engine writes deletes and another reads the table. List the capabilities that must agree and what happens if a reader supports Parquet but not the table protocol.</p>
        <WorkshopAnswer>
          <p>Check table format version, delete representation, schema/field IDs, partition evolution, catalog authentication and snapshot semantics. Reading all Parquet files directly can include obsolete files or ignore delete metadata. Test reads after updates/deletes, concurrent writes and schema changes with the exact engine versions.</p>
          <p>Snapshot expiration and orphan-file cleanup are separate operations. Retain files needed by active readers and recovery policy; time travel exists only while required metadata and data remain available.</p>
        </WorkshopAnswer>
        <p>References: <a href="https://iceberg.apache.org/docs/latest/reliability/">Iceberg reliability</a> and <a href="https://docs.delta.io/concurrency-control/">Delta Lake concurrency control</a>.</p>
      </DEWorkshop>

      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Open vs. Closed and Future Readiness" />
        <SectionTitle>Evaluate Portability by Layer, Not by Label</SectionTitle>
        <Para>
          “Open” can describe a file format, table-format specification, catalog API, or license;
          it does not mean every service is interchangeable or that governance is portable.
          Define future readiness as an evaluation process: record the versions and capabilities
          your workloads depend on, then retest them when engines or catalogs change.
        </Para>
        <CodeBox label="Portability checklist by layer">{`DATA FILES\n  Which file formats, encryption, and partition layouts are used?\n\nTABLE FORMAT\n  Which specification/version and features are required (deletes,\n  schema evolution, partition evolution, snapshots, change feeds)?\n\nCATALOG\n  Which catalog API, authentication, namespaces, and locking semantics?\n\nCOMPUTE\n  Can each required engine read and write the exact features in use?\n\nGOVERNANCE\n  How are identity, row/column policies, lineage, audit, and secrets handled?\n\nOPERATIONS\n  What are the migration, rollback, restore, retention, and exit procedures?`}</CodeBox>
        <Para>
          For example, Apache Polaris implements the Iceberg REST Catalog specification, while
          Unity Catalog is a broader Databricks governance service. Compare the current supported
          features and integrations for the required workflows; do not assume feature parity.
        </Para>
      </section>

      <section style={{ marginBottom: 64 }} data-toc-kind="plain">
        <SectionTag text="// Official References" />
        <SectionTitle>Primary Documentation for Version-Specific Behavior</SectionTitle>
        <Para>
          These references support the format and service behaviors discussed in
          this lesson. Documentation evolves; check the version and deployment
          that you actually run before applying a configuration or SQL example.
        </Para>
        <ul style={{ color: 'var(--muted)', lineHeight: 1.9, paddingLeft: 22 }}>
          <li>
            Delta Lake:
            {' '}<a href="https://docs.delta.io/concurrency-control/">concurrency control</a>,
            {' '}<a href="https://docs.delta.io/delta-storage/">storage configuration and S3 write modes</a>,
            {' '}<a href="https://docs.delta.io/delta-streaming/">streaming reads and writes</a>,
            {' '}<a href="https://docs.delta.io/delta-change-data-feed/">Change Data Feed</a>,
            {' '}<a href="https://docs.delta.io/delta-utility/">VACUUM and table utilities</a>, and
            {' '}<a href="https://docs.delta.io/delta-batch/">idempotent batch writes</a>.
          </li>
          <li>
            Apache Iceberg:
            {' '}<a href="https://iceberg.apache.org/docs/1.10.0/evolution/">schema and partition evolution</a>
            {' '}and <a href="https://iceberg.apache.org/docs/1.10.2/reliability/">concurrent commit reliability</a>.
          </li>
          <li>
            Apache Hudi:
            {' '}<a href="https://hudi.apache.org/docs/table_types/">Copy-on-Write and Merge-on-Read table types</a>.
          </li>
          <li>
            Databricks Unity Catalog:
            {' '}<a href="https://docs.databricks.com/aws/en/data-governance/unity-catalog/access-control/permissions-concepts">privilege inheritance</a>,
            {' '}<a href="https://docs.databricks.com/aws/en/data-governance/unity-catalog/access-control/privileges-reference">privilege reference</a>,
            {' '}<a href="https://docs.databricks.com/aws/en/data-governance/unity-catalog/filters-and-masks/">row filters and column masks</a>,
            {' '}and <a href="https://docs.databricks.com/aws/en/admin/system-tables/lineage/">lineage system tables</a>.
          </li>
          <li>
            Databricks table layout:
            {' '}<a href="https://docs.databricks.com/aws/en/tables/clustering">liquid clustering</a>
            {' '}and its version-specific behavior.
          </li>
          <li>
            AWS:
            {' '}<a href="https://aws.amazon.com/s3/storage-classes/">Amazon S3 storage classes and durability</a>.
          </li>
        </ul>
      </section>

      <KeyTakeaways items={[
        'A lakehouse can reduce a specific data-copy pipeline when workloads share compatible, governed tables. It does not automatically eliminate materializations, caches, synchronization, or create identical snapshots for independent queries. Define authoritative datasets, freshness, and consumer contracts.',
        'A lakehouse commonly combines object storage, a table format, catalog/governance services, and compute engines. Format versions, catalogs, supported features, permissions, storage coordination, and operational behavior differ across implementations; check exact reader and writer compatibility.',
        'Delta Lake uses the _delta_log transaction protocol to define committed table snapshots. Correct commits depend on a supported storage-specific coordination implementation and configuration; an atomic object PUT alone is not the whole transaction protocol. Optimistic conflict detection does not enforce business-key uniqueness or deduplicate replayed events.',
        'Copy-on-Write and Merge-on-Read describe table/write strategies whose availability and trade-offs depend on format, table type, engine, and features. Hudi exposes CoW and MoR table types; do not generalize identical behavior or a universal read/write winner to Delta, Iceberg, Hudi, and every engine.',
        'Time travel reads historical table state only while required metadata and data files remain available. Delta log cleanup and VACUUM data-file cleanup are separate; retention settings, CDF consumers, active readers, and recovery policy must be planned together. Time travel alone is not an audit or backup guarantee.',
        'Iceberg partition evolution allows new data files to use a new partition spec while existing files retain their original spec. Queries can plan across both layouts when the reader supports them; historical data is not physically rewritten, and pruning or performance may differ. Compare this with each format’s own clustering and layout capabilities.',
        'Unity Catalog is a Databricks governance service; Apache Polaris implements the Iceberg REST Catalog specification. They are not interchangeable feature-for-feature. Compare identity, inherited privileges, row/column policies, lineage coverage, audit, and engine integrations for the required versions.',
        'Streaming and batch can use the same table when format, engine, catalog, permissions, schema, and freshness requirements are compatible. Native sinks and arbitrary foreachBatch code have different delivery semantics; checkpoints, idempotency, retries, deletes, source ordering, and retention are part of the pipeline design.',
        'Delta Change Data Feed exposes row-change metadata for supported changes after enablement. A CDF consumer must choose its starting version, handle the initial snapshot and deletes, deduplicate deterministically, and keep within retention. Storage and read costs vary by workload; measure rather than assuming a fixed overhead.',
        'Choose between a lakehouse and managed warehouse by benchmarking representative workloads and comparing total operating cost, latency, concurrency, governance, interoperability, staffing, service maturity, migration, and contracts. No fixed data-volume or SQL/ML ratio, vendor ranking, or “open” label determines the right architecture.',
      ]} />


      {/* ── Next Module CTA ──────────────────────────────────────────────── */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '24px', marginTop: 40 }}>
        <p style={{ fontSize: 10, color: 'var(--muted)', letterSpacing: '.12em', textTransform: 'uppercase', fontFamily: 'var(--font-mono)', fontWeight: 700, margin: '0 0 10px' }}>
          What comes next
        </p>
        <p style={{ fontSize: 15, color: 'var(--text)', lineHeight: 1.85, margin: '0 0 20px' }}>
          Lesson 36 continues with NoSQL Stores for Data Engineers — document, key-value, and wide-column models, their access patterns, trade-offs, and selection criteria.
        </p>
        <Link href="/learn/data-engineering/nosql-stores-data-engineers" style={{ background: '#00e676', color: '#000', padding: '11px 24px', borderRadius: 7, fontWeight: 700, fontSize: 13, textDecoration: 'none', display: 'inline-block' }}>Lesson 36 → NoSQL Stores for Data Engineers — Document, Key-Value, Wide-Column</Link>
      </div>
    </LearnLayout>
  )
}
