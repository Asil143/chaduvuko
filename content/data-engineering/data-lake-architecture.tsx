import type { Metadata } from 'next'
import { LearnLayout } from '@/components/content/LearnLayout'
import Link from 'next/link'
import { Callout } from '@/components/content/Callout'
import { KeyTakeaways } from '@/components/content/KeyTakeaways'
import { DEWorkshop, WorkshopCode, WorkshopAnswer } from '@/components/content/DEWorkshop'

export const metadata: Metadata = {
  title: 'Data Lake Architecture — Data Engineering | Chaduvuko',
  description:
    'Data lake architecture, zone contracts, object-storage behavior, compute and cost trade-offs, governance, and how table formats support lakehouse patterns.',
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

export default function DataLakeArchitectureModule() {
  return (
    <LearnLayout
      title="Data Lake Architecture"
      description="Understand data-lake contracts, object storage, cost and performance trade-offs, governance, and table-format compatibility."
      section="Data Engineering — Lesson 32"
      readTime="55 min"
    >

      {/* ── Part 01 — What a Data Lake Actually Is ────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 01 — The Precise Definition" />
        <SectionTitle>What a Data Lake Actually Is — Beyond the Buzzword</SectionTitle>

        <Para>
          "Data lake" is one of the most overloaded terms in data engineering.
          It has been used to mean a dump of raw files on S3, a governed analytical
          platform, a Hadoop cluster, and a marketing term for whatever a vendor
          is selling. This lesson gives a precise, technical definition and the
          historical context that explains why data lakes were invented, what
          problems they solve, and where they fall short.
        </Para>

        <Para>
          A data lake is a logical data platform or architecture for storing and
          making diverse datasets available for analysis, machine learning, and
          other workloads. Many modern lakes use object storage and separate
          storage from query compute, but there is no universal physical layout
          or checklist that every lake must satisfy. A lake can span accounts,
          storage systems, and catalogs; it can also contain curated tables,
          not only untouched source files.
        </Para>

        <Para>
          Schema-on-read describes one choice about when a consumer interprets
          data; it does not mean that data has no schema, validation, or
          contracts. CSV, JSON, and columnar files may carry or rely on schema
          metadata, and governed pipelines often validate data before publishing
          tables. Distinguish the storage layer, the table format/catalog, the
          query engine, and the rules a data product promises to consumers.
        </Para>

        <HighlightBox>
          <div style={{
            fontSize: 14, fontWeight: 800, color: 'var(--text)',
            fontFamily: 'var(--font-display)', marginBottom: 16,
          }}>
            Four common architectural characteristics
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
            {[
              {
                prop: 'Any data format',
                color: '#4285f4',
                desc: 'A lake can retain tabular, semi-structured, and binary objects. A dataset still needs documented interpretation, validation, and access rules for its consumers.',
              },
              {
                prop: 'Any scale',
                color: '#00e676',
                desc: 'Object storage can hold very large datasets, subject to service quotas, request patterns, catalog limits, security controls, and operating design.',
              },
              {
                prop: 'Schema-on-read',
                color: '#7b61ff',
                desc: 'Consumers may apply a schema while reading flexible files; curated tables commonly enforce contracts during ingestion or publication.',
              },
              {
                prop: 'Compute-storage separation',
                color: '#f97316',
                desc: 'In many cloud designs, object storage and query compute scale separately. Requests, metadata, networking, and compute still contribute to cost.',
              },
            ].map((item) => (
              <div key={item.prop} style={{
                borderLeft: `3px solid ${item.color}`, paddingLeft: 14,
              }}>
                <div style={{
                  fontSize: 13, fontWeight: 800, color: item.color,
                  fontFamily: 'var(--font-display)', marginBottom: 4,
                }}>{item.prop}</div>
                <div style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 1.6 }}>
                  {item.desc}
                </div>
              </div>
            ))}
          </div>
        </HighlightBox>
      </section>

      <Divider />

      {/* ── Part 02 — Why Data Lakes Were Invented ────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 02 — The Problem That Created Data Lakes" />
        <SectionTitle>Why Data Lakes Were Invented — The Problem They Solved</SectionTitle>

        <Para>
          Data lakes gained momentum as organizations needed to retain diverse
          data at scale and run distributed processing without first modeling
          every source as a warehouse table. Lower-cost object storage and
          independently managed compute made one common design practical, but
          they did not make warehouses unable to store semi-structured data or
          make a lake cheaper for every workload.
        </Para>

        <SubTitle>The three warehouse limitations that created demand for lakes</SubTitle>

        <SubSubTitle>Limitation 1 — the cost of storing unstructured and semi-structured data</SubSubTitle>
        <CodeBox label="Why object storage changed the economics — a unit-aware planning example">{`WAREHOUSE AND LAKE COSTS ARE NOT A SINGLE PRICE PER TERABYTE
  A warehouse may charge for storage, provisioned/consumed compute, or both.
  An object-store design adds storage, requests, retrieval, transfer, catalog,
  table maintenance, and the compute engine that scans or transforms files.
  A warehouse can also store or query semi-structured data; support and pricing
  depend on the product and workload.

WORKED CAPACITY EXAMPLE — ASSUMPTIONS, NOT A COMPANY MEASUREMENT
  Ingest:             10 TB/day
  Retention:          365 days
  Compression/dedup:  ignored for this deliberately simple upper-bound model
  Year-end capacity:  10 TB/day × 365 days = 3,650 TB

If a planning exercise assumes $23 per TB-month, then the year-end storage
component is 3,650 TB × $23/TB-month = $83,950 per month, not per year.
That is not a current AWS quote: check region, storage class, object sizes,
requests, retrieval, transfer, and minimum-duration charges before budgeting.
First-year spend is not year-end capacity multiplied by twelve; calculate the
actual retained capacity for each billing period and sum the periods.`}</CodeBox>

        <SubSubTitle>Limitations 2 and 3 — schema-on-write rigidity, and coupled compute/storage</SubSubTitle>
        <CodeBox label="Why schema-on-write and coupled scaling forced the lake into existence">{`        LIMITATION 2: Model changes can create ingestion and coordination work
          A tightly governed table contract may require schema review, compatible
          migrations, producer changes, and consumer testing before publication.
          The effort depends on the data platform and change; ALTER TABLE is not
          necessarily blocking or slow, and warehouses may support nested/variant data.

          A flexible landing area can preserve a new JSON event before every consumer
          is ready to model it. That does not make it safe or immediately queryable:
          record the source version, classify sensitive fields, validate the payload,
          and publish a documented contract before downstream use.

LIMITATION 3: Scaling dimensions can be coupled in some platforms
  In a fixed-size cluster, adding nodes for storage can also add compute,
  and sizing for peak compute can leave capacity idle off-peak.
  Managed warehouses and cloud services use different scaling and billing
  models; some separate compute and storage without requiring a user-managed
  Spark cluster.

  A common lake design stores files on object storage and runs Spark or SQL
  compute separately. Storage can remain available while a compute cluster
  stops, but reads, requests, network transfer, metadata, and maintenance are
  still billable or operational concerns.

These are recurring design pressures, not a complete historical explanation
or proof that one architecture is always cheaper.`}</CodeBox>

        <SubTitle>The evolution: Hadoop → Cloud data lake</SubTitle>

        <SubSubTitle>Generation 1 and 2 — on-premise Hadoop, then cloud object storage + Spark</SubSubTitle>
        <CodeBox label="Data lake evolution — Hadoop era and cloud object storage era">{`        GENERATION 1: HADOOP + HDFS (illustrative period, late 2000s onward)
          Storage: HDFS on clusters of commodity servers; replication factor was
                   configurable and commonly set to three, not a universal guarantee
  Compute: MapReduce → Hive → Spark (2014 onward)
  Format:  Text files (CSV, JSON), then Parquet and ORC
          Trade-offs: distributed storage/compute required cluster operations, and
            capacity and workload scaling depended on cluster design and utilization

        GENERATION 2: CLOUD OBJECT STORAGE + SEPARATE COMPUTE (illustrative pattern)
  Storage: S3 (AWS), ADLS Gen2 (Azure), GCS (Google Cloud)
            - Service limits, availability, durability, and pricing are provider- and
              storage-class-specific; verify current contracts and region configuration
          Compute: managed or self-managed Spark and SQL services
            - Compute can scale independently, but idle, startup, and data-read costs
              depend on the chosen service and workload
  Format:  Parquet and ORC are columnar; Avro uses row-oriented records.
           Compression and split behavior depend on the format and codec.
          Plain object storage does not provide a multi-object table transaction.
          Catalogs, file formats, permissions, and pipeline checks can still enforce
          schemas or governance; those properties are not absent by definition.`}</CodeBox>

        <SubSubTitle>Generation 3 — open table formats bring back what Gen 2 lost</SubSubTitle>
        <CodeBox label="Open table formats and the lakehouse generation">{`GENERATION 3: OPEN TABLE FORMATS + LAKEHOUSE (2020-present)
  Storage: S3 / ADLS / GCS (same as Gen 2)
  Format:  Parquet files + transaction log layer
    - Delta Lake (Databricks): _delta_log/ JSON transaction log
    - Apache Iceberg (Netflix): metadata tree + manifest files
    - Apache Hudi (Uber): timeline-based record-level upserts
  Compute: Spark, Trino, Flink, Athena, Snowflake (via external tables)

  Table formats add transactional metadata and table semantics on object storage.
  The exact capabilities and guarantees depend on the format version, enabled
  table features, catalog/commit protocol, storage system, and query engine.
  Row-level DML may rewrite data files; it is not necessarily an in-place edit.
  Time travel is limited by retained snapshots and data files. Schema and
  partition evolution behavior differs among formats and engines. Concurrent
  writers use format-specific conflict checks; retry only after re-reading and
  recomputing when the operation is safe to replay.`}</CodeBox>
      </section>

      <Divider />

      {/* ── Part 03 — Data Lake vs Data Warehouse ────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 03 — Lake vs Warehouse" />
        <SectionTitle>Data Lake vs Data Warehouse — The Real Technical Differences</SectionTitle>

        <Para>
          The lake vs warehouse comparison is one of the most commonly discussed
          topics in data engineering interviews and architecture reviews. The
          differences are not just cost — they are architectural choices about
          schema management, query patterns, data types, and governance that
          compound over time.
        </Para>

        <CompareTable
          headers={[
            { label: 'Dimension' },
            { label: 'Data Lake', color: '#4285f4' },
            { label: 'Data Warehouse', color: '#7b61ff' },
          ]}
          keys={['dim', 'lake', 'warehouse']}
          rows={[
            { dim: 'Schema model', lake: 'May be interpreted at query time, registered in a catalog, or enforced at a table-publication boundary', warehouse: 'Usually provides managed table schemas; semi-structured and external data support varies by product' },
            { dim: 'Data formats', lake: 'Can retain files and tables in several formats; a query engine still needs a supported reader and schema', warehouse: 'Managed tables plus product-specific nested, semi-structured, external, or object-backed data features' },
            { dim: 'Storage cost', lake: 'Often separates object storage from compute; compare storage, requests, retrieval, transfer, catalog and maintenance charges', warehouse: 'Compare storage, compute, caching, concurrency, retention and network charges for the chosen service' },
            { dim: 'Query performance', lake: 'Depends on file/table format, metadata, layout, pruning, engine, network and cache state', warehouse: 'Depends on service architecture, workload, capacity, statistics, cache, queueing and data layout' },
            { dim: 'Transactions', lake: 'Plain objects do not form a table transaction; table formats add defined commit semantics when supported by the storage/catalog/engine combination', warehouse: 'Transaction and isolation behavior is service-specific; read the selected product’s documented limits' },
            { dim: 'Updates and deletes', lake: 'Plain files are immutable objects; table formats and engines implement DML with format-specific rewrites, delete files or merge behavior', warehouse: 'Managed tables commonly expose DML, subject to service-specific semantics, cost and constraints' },
            { dim: 'Schema enforcement', lake: 'Can be enforced in a catalog, table format, ingestion pipeline or publication contract; raw landing can remain flexible', warehouse: 'Managed schemas are common, but validation and semi-structured behavior vary by engine and table type' },
            { dim: 'Data types', lake: 'Can retain binary and semi-structured objects; those objects are not automatically queryable as relational rows', warehouse: 'Strong relational analytics plus product-specific nested, semi-structured and external data support' },
            { dim: 'Access patterns', lake: 'Useful for retained source data, batch processing, data science, and multi-engine access when designed for those workloads', warehouse: 'Useful for managed SQL analytics and BI where its concurrency and service model fit' },
            { dim: 'Governance', lake: 'Requires explicit ownership, metadata, lineage, quality, classification and access controls; tools can provide these capabilities', warehouse: 'Managed governance features vary; still requires ownership, classification, policies and operational controls' },
            { dim: 'Scaling model', lake: 'Object storage and compute are often billed/scaled separately, with service quotas and data-movement trade-offs', warehouse: 'Some services couple or abstract capacity; others separate storage and compute or support external tables' },
            { dim: 'Example technologies', lake: 'S3, ADLS, GCS, Parquet, Delta Lake, Iceberg, Hudi and multiple compute engines (check compatibility)', warehouse: 'Snowflake, BigQuery, Redshift, ClickHouse and other managed or self-managed SQL systems' },
          ]}
        />

        <Callout type="tip">
          <strong>There is no universal lake-versus-warehouse rule.</strong> A
          platform may use one, both, or a managed service that combines pieces
          of each. Decide from the actual data contract, access pattern,
          concurrency, latency, governance, portability and total operating cost.
          A lakehouse table format can provide table-level features over object
          storage, but does not make every engine or deployment behave like every
          warehouse.
        </Callout>
      </section>

      <Divider />

      {/* ── Part 04 — Zone-Based Organisation ────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 04 — Zone-Based Organisation" />
        <SectionTitle>Zones — How a Data Lake Is Organised Into Layers</SectionTitle>

        <Para>
          A raw dump of files can become difficult to discover, trust and govern.
          A zone model is one useful way to communicate data contracts, but it is
          not mandatory and the names are not a standard enforced by storage.
          Some platforms use landing/raw/curated zones; others organize around
          products, domains, table formats or access boundaries. Choose labels
          that make ownership, transformations and consumer guarantees explicit.
        </Para>

        <SubTitle>The standard four-zone model</SubTitle>
        <Callout type="tip">
          Landing/Bronze/Silver/Gold is a common teaching pattern, not a rule that
          every organization or product must follow. The contract matters more
          than the label: describe the data grain, source/version, validations,
          privacy classification, owner, readers, writers, freshness and
          retention for each published dataset.
        </Callout>

        <SubSubTitle>The bucket layout — one prefix per zone, entity, and partition</SubSubTitle>
        <CodeBox label="Data lake zone organisation — the bucket layout">{`DATA LAKE ZONES (S3 bucket organisation for FreshCart):

s3://freshcart-data-lake/
├── landing/              ← ZONE 1: Landing / Raw Ingestion
│   ├── stripe/
│   │   └── payments_20260317.json       (as received from API)
│   ├── shipfast/
│   │   └── deliveries_week_20260317.csv (as received from vendor SFTP)
│   └── postgres_cdc/
│       └── orders/
│           └── 2026/03/17/              (raw CDC events from Debezium)
│
├── bronze/               ← ZONE 2: Bronze / Raw Standardised
│   ├── payments/
│   │   └── year=2026/month=03/day=17/   (Parquet, Hive-partitioned)
│   ├── deliveries/
│   │   └── year=2026/month=03/week=11/
│   └── orders_cdc/
│       └── date=2026-03-17/
│
├── silver/               ← ZONE 3: Silver / Cleaned and Typed
│   ├── orders/
│   │   └── date=2026-03-17/             (validated, typed, deduped)
│   ├── customers/                       (cleaned, PII masked)
│   └── payments/                        (reconciled with bank data)
│
└── gold/                 ← ZONE 4: Gold / Business-Ready
    ├── daily_revenue/
    │   └── date=2026-03-17/
    ├── customer_ltv/
    │   └── date=2026-03-17/
    └── store_performance/
        └── date=2026-03-17/`}</CodeBox>

        <Para>
          In this example, the prefixes communicate intended contracts; a path
          name alone does not enforce them. Before relying on Bronze conversion
          or partitioning, verify the dataset's published contract and checks.
          Landing may still have intake validation, classification and controls
          even where the captured payload is preserved as received. The rules
          below describe this example's intended zone contracts.
        </Para>

        <SubSubTitle>Landing and Bronze — what belongs there, and the rules that keep them trustworthy</SubSubTitle>
        <CodeBox label="Zone characteristics — Landing and Bronze">{`ZONE 1 — LANDING (Raw Ingestion)
  Purpose:     Exact copy of data as received from source
  Transform:   None — file written exactly as received
  Format:      Whatever the source sends (JSON, CSV, XML)
  Retention:   Set per source, replay need, privacy policy and approved schedule
  Access:      Limit by data classification and operational need
  Key rule:    Preserve the captured source version and record corrections;
               immutability needs versioning/retention controls, not a prefix name

ZONE 2 — BRONZE (Raw Standardised)
  Purpose:     Landed data converted to standard format (Parquet)
               with transformations and type coercion recorded explicitly
  Transform:   Often format conversion, partitioning and ingestion metadata;
               preserve enough source/version detail to replay or reconcile
  Format:      Select Parquet or another supported format for the workload
  Retention:   Govern per dataset; raw history is not automatically permanent
  Access:      Grant only the classified fields and operations each role needs
  Key rule:    Append, version, merge or replace according to the source contract;
               do not assume every bronze dataset is append-only`}</CodeBox>

        <SubSubTitle>Silver and Gold — where trust and business logic get added</SubSubTitle>
        <CodeBox label="Zone characteristics — Silver and Gold">{`ZONE 3 — SILVER (Cleaned and Typed)
  Purpose:     Trusted, clean, validated data for analytical use
  Transform:   Type casting, deduplication, validation, NULL handling,
               normalisation, approved privacy transformations and business rules
  Format:      A supported table/file format chosen for the readers and workload
  Retention:   Set from product, recovery, privacy and business requirements
  Access:      Grant to named roles according to classification and purpose
  Key rule:    Define the grain and replay/correction semantics; MERGE is one
               possible write strategy, not a universal rule

ZONE 4 — GOLD (Business-Ready Aggregates)
  Purpose:     Pre-computed metrics and aggregates for dashboards and APIs
  Transform:   Aggregation, joining, business metric computation
  Format:      Choose table or serving technology for the consumer SLA
  Retention:   Retain according to consumer, audit and correction contracts
  Access:      Analysts, BI tools, downstream APIs
  Key rule:    Document lineage and rebuild/reconciliation behavior; Gold may
               be persisted and operationally important to its consumers`}</CodeBox>

        <SubTitle>Access control by zone</SubTitle>

        <SubSubTitle>AWS IAM roles per zone, and why landing/bronze must stay locked down</SubSubTitle>
        <CodeBox label="IAM role structure per zone">{`# S3 bucket policy zones — principle of least privilege
# Landing zone: write by ingestion pipelines only, read by bronze conversion
# Bronze zone: write by format conversion, read by silver pipelines and data scientists
# Silver zone: write by transformation pipelines, read by analysts and BI tools
# Gold zone:   write by aggregation pipelines, read by approved consumers

# AWS IAM role structure:
# role/pipeline-ingestion: s3:PutObject on landing/*
# role/pipeline-bronze:    s3:GetObject on landing/*, s3:PutObject on bronze/*
# role/pipeline-silver:    s3:GetObject on bronze/*, s3:PutObject on silver/*
# role/pipeline-gold:      s3:GetObject on silver/*, s3:PutObject on gold/*
# role/analyst:            s3:GetObject on silver/*, s3:GetObject on gold/*
#                          (NO access to landing — raw PII)
# role/data-scientist:     s3:GetObject on bronze/*, silver/*, gold/*
#                          (bronze for raw ML training data)

# Example policy, not a universal role definition: raw zones may contain
# personal or confidential fields, so classification and approved purpose drive
# access. Analysts normally receive only the fields and datasets they need.
# Masking or pseudonymizing data does not automatically make it anonymous.
# These action sketches omit bucket listing, KMS, session, and organization
# policy details; test the effective permissions in the deployed account.`}</CodeBox>

        <SubSubTitle>The same principle on Azure and in the warehouse layer</SubSubTitle>
        <CodeBox label="Cross-platform access control — ADLS and Snowflake">{`# Azure ADLS Gen2, for identities authorized through Entra ID:
# Restrict role assignments and their conditions to the required scope.
# Use ACLs for finer-grained directory and file access where appropriate:
# traversal needs execute on ancestors; directory listing needs read + execute;
# reading a file needs read on the file. Verify inherited/default ACLs.
# An ACL cannot revoke access already granted by an applicable RBAC assignment.
# Shared Key and account/service SAS use different authorization paths: their
# requests do not enforce Entra RBAC or ACLs. Restrict those credentials too.
#
# Snowflake example: grant only the approved table, not all schema tables.
# GRANT USAGE ON DATABASE analytics TO ROLE analyst;
# GRANT USAGE ON SCHEMA analytics.silver TO ROLE analyst;
# GRANT SELECT ON TABLE analytics.silver.orders TO ROLE analyst;
# Grant warehouse usage separately when required. Do not grant the raw table;
# review inherited roles, ownership and other effective grants as well.
# Test with representative identities and sensitive and non-sensitive objects.`}</CodeBox>

        <TryThis>
          Sketch the four zones for a dataset you work with, even loosely. For each
          zone, write down who should be able to read it and who should be able to
          write to it. Investigate every raw-data grant against its approved
          purpose and classification; job title alone does not establish access.
        </TryThis>
      </section>

      <Divider />

      {/* ── Part 05 — Object Storage Deep Dive ───────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 05 — Object Storage" />
        <SectionTitle>Object Storage — The Foundation Everything Else Sits On</SectionTitle>

        <Para>
          Many modern data lakes use object storage — S3, Azure Data
          Lake Storage Gen2, or Google Cloud Storage. Understanding how object
          storage works at a level below the API is what lets a data engineer
          make correct decisions about file sizes, naming, access patterns,
          and cost optimisation.
        </Para>

        <SubTitle>How S3 works internally — what every DE must know</SubTitle>

        <SubSubTitle>The object model, and what slash-delimited prefixes mean</SubSubTitle>
        <CodeBox label="S3 object model and the listing implication">{`S3 OBJECT MODEL:
  In a general purpose S3 bucket, data is addressed by object keys. An object has:
    - Key:        the "path" — "bronze/orders/date=2026-03-17/part-001.parquet"
    - Value:      the bytes of the file
    - Metadata:   content-type, user-defined key-value pairs, system metadata
    - ETag:       an entity tag; do not assume it is a whole-object MD5 checksum
    - Version ID: if versioning is enabled

  General purpose buckets do not use filesystem directories to interpret keys.
  A console may display slash-delimited prefixes as folders; a client may also
  create a zero-byte folder-marker object, but that marker is optional.
  S3 Express One Zone directory buckets are a distinct bucket type with
  different supported operations and constraints.

  IMPLICATION FOR LISTING:
    ListObjectsV2 returns a page of up to 1,000 matching objects.
    Enumerating 1,000,000 keys takes at least 1,000 pages, plus request latency.
    A table catalog, manifest, or partition filter may avoid a full bucket scan;
    do not assume every query engine lists every object for every query.`}</CodeBox>

        <Para>
          In general purpose buckets, a prefix is a string filter over object
          keys, not a filesystem directory. S3 documents strong consistency for
          object operations, while high request rates are served by partitions
          that scale as traffic grows. These are separate properties: consistency
          does not make a multi-object dataset publication atomic, and a prefix
          does not guarantee a fixed throughput ceiling.
        </Para>

        <SubSubTitle>Consistency guarantees and the request-rate behavior to design for</SubSubTitle>
        <CodeBox label="S3 consistency model and performance limits">{`S3 CONSISTENCY MODEL (since Dec 2020):
  Amazon S3 documents strong read-after-write consistency for object PUT, GET,
  DELETE, and LIST operations, including overwrites and metadata reads.
  After a successful PUT, a subsequent read/list observes the documented change.
  After a successful DELETE, a subsequent read/list observes the deletion.
  This is not a transaction across several independent object writes.

S3 PERFORMANCE:
  AWS documents at least 3,500 PUT/COPY/POST/DELETE or 11,000 GET/HEAD
  requests per second per partitioned prefix, with automatic scaling as
  request patterns grow. These figures are guidance, not a promise that every
  newly hot prefix immediately sustains that rate.
  Scaling is gradual; temporary 503 Slow Down responses can occur during ramp-up.
  A prefix is any leading character sequence; slash is not special. Merely
  adding date=... after a shared key prefix does not guarantee independent
  partitions or unlimited throughput. Load-test the actual key distribution.

  Multipart upload:
    Consider multipart upload for objects around 100 MB or larger; SDK behavior
    and thresholds depend on the client and configuration.
    Parts can upload independently and in parallel, improving throughput and
    retry efficiency for large transfers.
    Part size: 5 MiB to 5 GiB (last part has no minimum); maximum 10,000 parts.
    Current documented maximum object size: 48.8 TiB. Check AWS limits before
    designing around a service maximum.`}</CodeBox>

        <SubSubTitle>Storage classes, lifecycle transitions, and key-naming rules</SubSubTitle>
        <CodeBox label="S3 storage classes, cost, and naming best practices">{`S3 STORAGE CLASS CHOICE — COMPARE THE WHOLE ACCESS PATTERN:
  Standard / Express One Zone: frequent access, with different latency,
    availability-zone and pricing characteristics.
  Intelligent-Tiering: may suit changing or unknown access patterns; monitoring
    and optional archive tiers have their own behavior and charges.
  Standard-IA / One Zone-IA: infrequent access; minimum billable object size,
    minimum storage duration and retrieval charges can change the result.
  Glacier classes: archive retrieval latency, restore requests, minimum
    duration and early-transition/deletion charges matter.

  Monthly cost model:
    stored GB-months × regional class rate
    + requests + retrieval + transfer + lifecycle requests
    + minimum-duration / minimum-object-size charges where applicable
  Confirm current regional rates and service terms with AWS pricing tools.

  Lifecycle rules can transition or expire matching objects, but a rule is not
  a retention policy by itself. Base age, class transition, legal hold, object
  versioning, deletion behavior, minimum duration and recovery needs must agree.
  Do not transition a short-lived landing file to an archive tier if it will be
  deleted before that tier's minimum-duration period has elapsed.

S3 NAMING BEST PRACTICES:
  Object keys are case-sensitive. Use a documented, stable naming convention
  and test how SDKs, URLs, query engines and logging tools encode it.
  Bucket names and object keys have different naming rules; do not apply bucket
  naming restrictions to object keys.
  Avoid secrets and sensitive personal data in keys: names can appear in logs,
  monitoring, audit records, and support tools.
  Treat partition columns and key layout as workload/catalog design choices;
  adding path segments does not itself guarantee faster queries.`}</CodeBox>

        <SubTitle>ADLS Gen2 — how it differs from S3</SubTitle>

        <SubSubTitle>Hierarchical namespace operations, and finer-grained POSIX access control</SubSubTitle>
        <CodeBox label="ADLS Gen2 — hierarchical namespace and access control">{`HIERARCHICAL NAMESPACE (HNS):
          ADLS Gen2 can enable a hierarchical namespace, where directories are
          first-class namespace entries rather than only slash-delimited key prefixes.
          Azure documents atomic directory manipulation for rename/delete operations;
          flat object-store workflows may need to copy or process many objects.
          This does not make directory listing universally O(1): listing still returns
          entries and may require pagination. Benchmark the operation the workload uses.
          Check HNS enablement, account compatibility, API, tool support and cost before
          migrating an existing storage account or assuming filesystem semantics.

ACCESS CONTROL:
  ADLS supports POSIX-style ACLs on files and directories:
            - Owner, owning group and other permissions can be configured
            - Default ACLs can apply to newly created children
            - Directory traversal and effective permissions matter for nested paths
          ACLs interact with Azure RBAC, default ACLs, directory traversal and the
          identity used by each client; test effective access on nested paths.
          Use Microsoft Entra ID groups/service identities and grant only required
          read/write/execute permissions.`}</CodeBox>

        <SubSubTitle>Protocol choice, cost tiers, authentication, and how GCS compares</SubSubTitle>
        <CodeBox label="ADLS protocol, cost, authentication, and GCS comparison">{`PROTOCOL:
  ADLS Gen2 supports both:
    - Blob storage API (https://account.blob.core.windows.net/container/blob)
    - DFS API (https://account.dfs.core.windows.net/filesystem/path)
  Use DFS API for hierarchical operations (rename, directory delete).
  In Spark: spark.read.parquet('abfss://container@account.dfs.core.windows.net/path')

COST MODEL:
  Price varies by region, redundancy, access tier, transaction type, capacity,
  retrieval and data transfer. Compare the selected redundancy/tier in the
  current Azure pricing calculator rather than memorizing one GB-month number.
  A fair comparison uses the same region, availability/recovery target,
  retention, request volume, retrieval pattern and transfer assumptions.

AUTHENTICATION:
  Managed Identity/workload federation: prefer where the workload and service
    support it; avoid distributing long-lived credentials.
  Service Principal: use a supported credential flow; if a secret is required,
    store and rotate it with an approved secret-management service.
  Shared Access Signature (SAS): scope permissions and lifetime narrowly;
    protect the URL as a credential and revoke/rotate it when appropriate.

GCS (Google Cloud Storage):
  - Google documents strong global consistency for supported object and bucket
    read-after-write, metadata, deletion and listing operations.
  - Check operation-specific consistency notes, caches and product integrations;
    do not infer guarantees from another provider's history.
  - gs:// objects, request patterns, storage classes and BigQuery integrations
    have provider-specific limits and pricing. Validate the chosen path.`}</CodeBox>
      </section>

      <Divider />

      {/* ── Part 06 — Compute-Storage Separation ─────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 06 — Compute-Storage Separation" />
        <SectionTitle>Compute-Storage Separation — Why It Changes Everything</SectionTitle>

        <Para>
          Separating compute from storage is one architectural choice that can
          make cloud data platforms more flexible to scale and operate. It sounds
          like an infrastructure detail but has important consequences for how
          a platform is designed, measured and costed.
        </Para>

        <SubSubTitle>Coupled hardware vs decoupled storage and compute</SubSubTitle>
        <CodeBox label="Traditional coupled warehouse vs a decoupled cloud data lake">{`TRADITIONAL WAREHOUSE (one possible coupled deployment):
  Some appliances/deployments couple storage capacity and compute capacity.
  Adding nodes can add both resources, depending on the architecture.
  IMPLICATIONS:
    Storage expansion may require capacity changes that also affect compute.
    Peak workloads may influence provisioned capacity and off-peak utilization.
    These outcomes depend on the platform's scaling and billing model.

CLOUD DATA LAKE (one common decoupled design):
  Data is stored on object storage; query engines can be separate resources.
  IMPLICATIONS:
    Storage capacity and cluster size can be managed independently.
    A temporary cluster can be stopped after a batch, when the service permits.
    Stored data, requests, catalogs, serverless queries and other services can
    still incur charges when a particular cluster is stopped.`}</CodeBox>
        <Output>{`ILLUSTRATIVE MONTHLY COST MODEL — NOT A PROVIDER QUOTE:
  Storage: 100 TB × assumed $23/TB-month = $2,300/month
  Compute: 20 jobs/day × 10 instances × assumed $1/instance-hour × 1 hour
           = $200/day; at 30 days, $6,000/month
  Subtotal: $2,300 + $6,000 = $8,300/month

  The assumptions are placeholders, not current S3 or compute rates. This
  subtotal omits requests, retrieval, transfer, catalog, table maintenance,
  discounts, idle time and operational effort.

  Compare against a warehouse quote for the same region, retention, concurrency,
  query mix, availability target, performance SLA and data movement. Do not
  compare storage capacity alone or infer a universal lake/warehouse ratio.`}</Output>

        <Para>
          Separation gives teams independent scaling choices, not a guaranteed
          cost reduction. Total cost and latency depend on the selected services,
          storage layout, workload, network, cache state and operating model. A
          benchmark should measure those trade-offs instead of relying on one
          provider-independent lake-versus-warehouse multiplier.
        </Para>

        <SubSubTitle>The trade-off: the network hop, and how modern warehouses hide it</SubSubTitle>
        <CodeBox label="The trade-off, caching, and measuring object-storage performance">{`THE TRADE-OFF:
  Coupled or co-located designs may reduce some data movement for a workload.
  Decoupled designs can scale storage and compute separately, subject to
  service-specific network, metadata, request and billing behavior.

  Modern cloud warehouses (Snowflake, BigQuery) use a hybrid approach:
    - Storage and compute architectures differ by product and deployment.
    - Caching may reduce repeated reads, but cache scope, eligibility,
      invalidation and cold-query behavior are product-specific.

OBJECT STORAGE PERFORMANCE IS A MEASUREMENT, NOT A FIXED RATIO:
  Results depend on object size/count, concurrent requests, key distribution,
  client/network limits, region, format, compression, query pruning, engine,
  retries and cache state. Do not quote a universal S3-versus-HDFS throughput.
  Benchmark representative data and queries with cold and warm cache runs.

  MITIGATION:
    1. Use Parquet with predicate pushdown — read only needed columns/rows
    2. Use columnar formats — minimise bytes transferred per query
    3. Partition data — read only relevant partitions
    4. Use supported table metadata/data skipping where available, and verify
       that the chosen engine actually uses it.
    5. Choose a storage class/service for the latency and availability target;
       S3 Express One Zone has directory-bucket requirements and distinct
       behavior/pricing, so validate compatibility before selecting it.
    6. Compare engines with the actual interactive and batch workload; do not
       assume every query is cached or that cache behavior is transparent.`}</CodeBox>

        <TryThis>
          For a table you work with, estimate object-storage and compute costs
          separately, then add requests, retrieval, transfer and maintenance.
          Compare that model with a warehouse quote under the same workload and
          service-level assumptions. Record the region, rates and date used so
          the estimate can be updated instead of treated as a permanent price.
        </TryThis>
      </section>

      <Divider />

      {/* ── Part 07 — Data Lake Governance ───────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 07 — Governance and the Data Swamp Problem" />
        <SectionTitle>Governance — How Data Lakes Become Data Swamps</SectionTitle>

        <Para>
          A data lake without ownership and governance can accumulate files that
          are difficult to discover, interpret, trust or query. At sufficient
          scale, unclear ownership, quality and access rules can turn useful
          storage into an expensive operational burden. The exact symptoms and
          scale depend on the organization and its controls.
        </Para>

        <Para>
          Governance is not a single tool or policy — it is the ongoing practice
          of maintaining discoverability, quality, lineage, classification and
          access control. A warehouse may provide managed schema, catalog and
          policy features, but those features still need configuration and
          operations; a lake can use catalogs and publication contracts too.
        </Para>

        <SubTitle>The four governance pillars</SubTitle>

        {[
          {
            pillar: 'Data Catalogue',
            color: '#00e676',
            problem: 'Nobody knows what data exists in the lake or what it means.',
            solution: 'A searchable inventory of datasets with descriptions, owners, schemas, approved safe samples, and usage statistics. AWS Glue Data Catalog, Apache Atlas, Amundsen, DataHub.',
            practice: 'Every new table added to the lake must have: owner, description, update frequency, and schema documented in the catalog. Enforce this as a pull request requirement.',
          },
          {
            pillar: 'Data Lineage',
            color: '#7b61ff',
            problem: 'A metric is wrong. Nobody knows which pipeline produced it or what source data it came from.',
            solution: 'Track the transformation history of every dataset — where it came from, what transformed it, what datasets depend on it. dbt lineage graph, OpenLineage, Marquez, DataHub.',
            practice: 'Configure dbt artifacts and Spark OpenLineage instrumentation, then verify that expected events are emitted and retained. Analysts should be able to trace supported metrics through the recorded source and transformation chain.',
          },
          {
            pillar: 'Data Quality',
            color: '#f97316',
            problem: 'Data quality degrades silently. Analysts make decisions on wrong data weeks before anyone notices.',
            solution: 'Automated checks on every pipeline run: row counts, null rates, value distributions, referential integrity. dbt tests, Great Expectations, Soda.',
            practice: 'Every Silver and Gold table has: not_null tests on required columns, unique tests on primary keys, accepted_values on categoricals, freshness checks, and anomaly detection on row counts.',
          },
          {
            pillar: 'Access Control',
            color: '#4285f4',
            problem: 'Analysts access raw PII. Engineers accidentally overwrite production data. No audit trail.',
            solution: 'Zone-based IAM: landing/bronze read-restricted, silver/gold analyst-readable. Column-level and row-level security in the warehouse layer. Audit logs for all access.',
            practice: 'Principle of least privilege: grant analysts only the approved Silver/Gold data they need and pipelines write access only to intended outputs. Enable and configure the provider data-access events/resource diagnostics required for audits; verify coverage, retention, permissions and logging cost.',
          },
        ].map((item, i) => (
          <div key={i} style={{
            background: 'var(--surface)', border: '1px solid var(--border)',
            borderRadius: 12, overflow: 'hidden', marginBottom: 14,
          }}>
            <div style={{ height: 3, background: item.color, opacity: 0.8 }} />
            <div style={{ padding: '18px 20px' }}>
              <div style={{
                fontSize: 14, fontWeight: 800, color: item.color,
                fontFamily: 'var(--font-display)', marginBottom: 10,
              }}>{item.pillar}</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 14 }}>
                <div>
                  <div style={{
                    fontSize: 9, fontWeight: 700, color: '#ff4757',
                    fontFamily: 'var(--font-mono)', letterSpacing: '.1em',
                    textTransform: 'uppercase', marginBottom: 4,
                  }}>Problem</div>
                  <div style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 1.6 }}>{item.problem}</div>
                </div>
                <div>
                  <div style={{
                    fontSize: 9, fontWeight: 700, color: item.color,
                    fontFamily: 'var(--font-mono)', letterSpacing: '.1em',
                    textTransform: 'uppercase', marginBottom: 4,
                  }}>Solution</div>
                  <div style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 1.6 }}>{item.solution}</div>
                </div>
                <div>
                  <div style={{
                    fontSize: 9, fontWeight: 700, color: '#00e676',
                    fontFamily: 'var(--font-mono)', letterSpacing: '.1em',
                    textTransform: 'uppercase', marginBottom: 4,
                  }}>Practice</div>
                  <div style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 1.6 }}>{item.practice}</div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>

      <Divider />

      {/* ── Part 08 — The Lakehouse ───────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 08 — The Lakehouse" />
        <SectionTitle>The Lakehouse — Converging Lakes and Warehouses</SectionTitle>

        <Para>
          The lakehouse is an architectural pattern that uses table metadata
          and commit protocols to provide capabilities such as snapshot reads,
          schema rules, row-level DML and time travel over data files. Open table
          formats are one way to implement it. The guarantees depend on format
          version, storage and catalog behavior, engine support, configuration
          and retained metadata/data files; they are not automatic properties
          of object storage.
        </Para>

        <Para>
          The three open table formats — Delta Lake, Apache Iceberg, and Apache
          Hudi — implement table metadata and write/read behavior differently.
          Plain files alone do not provide a shared table snapshot or coordinated
          multi-file commit protocol. A format and compatible engine can add
          these semantics; available DML, schema validation, concurrency and
          maintenance behavior still differ across implementations.
        </Para>

        <SubTitle>Delta Lake — transaction-log table semantics</SubTitle>

        <SubSubTitle>The table on disk — Parquet files plus a JSON transaction log</SubSubTitle>
        <CodeBox label="Delta Lake table structure and a transaction log entry">{`DELTA LAKE TABLE STRUCTURE:
  s3://freshcart-lake/silver/orders/
  ├── _delta_log/
  │   ├── 00000000000000000000.json   ← commit 0 (table creation)
  │   ├── 00000000000000000001.json   ← commit 1 (first write)
  │   ├── 00000000000000000042.json   ← commit 42 (latest)
  │   └── 00000000000000000010.checkpoint.parquet  ← periodic checkpoint
  ├── date=2026-03-15/
  │   └── part-00001.parquet
  ├── date=2026-03-16/
  │   └── part-00001.parquet
  └── date=2026-03-17/
      ├── part-00001.parquet           ← written in commit 41
      └── part-00002.parquet           ← written in commit 42

ILLUSTRATIVE ACTIONS from commit 42 (formatted for teaching, not a literal
JSON-lines log file; the real log encodes each action on a separate line):
  {
    "commitInfo": {
      "timestamp": 1773759272000,
      "operation": "MERGE",
      "operationParameters": {"predicate": "target.order_id = source.order_id"}
    }
  }
  {
    "add": {
      "path": "date=2026-03-17/part-00002.parquet",
      "partitionValues": {"date": "2026-03-17"},
      "size": 52428800,
      "stats": "{\\"numRecords\\":50000,\\"minValues\\":{\\"order_id\\":9200000},\\"maxValues\\":{\\"order_id\\":9250000}}"
    }
  }
  {
    "remove": {
      "path": "date=2026-03-17/part-00001.parquet",
      "deletionTimestamp": 1773759272000
    }
  }`}</CodeBox>

        <SubSubTitle>How the log delivers ACID, and how time travel reads an old version</SubSubTitle>
        <CodeBox label="How Delta achieves ACID, and time travel">{`HOW DELTA ACHIEVES ACID:
          Atomicity: a table reader follows a committed snapshot; staged data files
                     are not part of that snapshot until the transaction commits.
                     A raw object listing may still see staged/orphaned files.
          Consistency: table and schema rules depend on the writer, table features,
                       constraints and enabled schema-evolution behavior.
          Isolation:  optimistic concurrency reads a snapshot, stages files, then
                      validates/commits. Supported storage/commit configurations can
                      serialize non-conflicting writes; conflicting writes can fail.
                      Retry only after re-reading and recomputing when safe.
  Durability: follow the object store's documented durability model;
              retention, deletion protection, availability, and backup
              remain separate design and policy decisions

TIME TRAVEL:
  Every commit in the log represents a version of the table.
  Read version 40 (before commit 41 and 42):
    spark.read.format('delta').option('versionAsOf', 40).load(path)
    spark.read.format('delta').option('timestampAsOf', '2026-03-16').load(path)
  Useful for: debugging, auditing, recovering from bad writes
  Retention is not a single "version lifetime":
    - Open-source Delta's default data-file VACUUM threshold is 7 days.
    - Its default transaction-log retention is 30 days.
    - VACUUM is not automatic; older time travel can fail after needed data
      files or log history are removed. Platforms may change defaults.`}</CodeBox>

        <SubSubTitle>The maintenance operations every Delta table needs</SubSubTitle>
        <CodeBox label="Delta operations — OPTIMIZE, VACUUM, Z-ORDER, RESTORE">{`DELTA OPERATIONS (availability and syntax depend on runtime):
  OPTIMIZE:   compact small files; consumes compute and writes new files
  VACUUM:     remove eligible unreferenced data files; not automatic
  Z-ORDER:    a supported-runtime layout optimization; benefit depends on
              data, file statistics, predicates and engine support
  RESTORE:    create a new table version based on a prior retained version

-- Z-ORDER example (Databricks / Spark):
OPTIMIZE silver.orders ZORDER BY (store_id, order_date);
-- Re-check the runtime documentation for syntax and supported table features.
-- Layout benefits must be measured against representative filters.`}</CodeBox>
        <Output>{`Measure files and bytes scanned for representative queries before and
after the layout change. The result varies with data distribution, file
statistics, engine support, cache state and other table optimizations.`}</Output>

        <SubTitle>Delta Lake vs Iceberg vs Hudi — choosing between the three</SubTitle>

        <CompareTable
          headers={[
            { label: 'Dimension' },
            { label: 'Delta Lake', color: '#00add4' },
            { label: 'Apache Iceberg', color: '#f97316' },
            { label: 'Apache Hudi', color: '#7b61ff' },
          ]}
          keys={['dim', 'delta', 'iceberg', 'hudi']}
          rows={[
            { dim: 'Origins', delta: 'Open-sourced by Databricks', iceberg: 'Created at Netflix; Apache project', hudi: 'Created at Uber; Apache project' },
            { dim: 'Design emphasis', delta: 'Transaction log and broad Spark/runtime ecosystem', iceberg: 'Table metadata, snapshots and partition evolution', hudi: 'Record-level upserts and incremental processing' },
            { dim: 'Transactions', delta: 'Optimistic concurrency; support depends on storage and commit configuration', iceberg: 'Atomic table commits; catalog and engine integration matter', hudi: 'Transactional table services; engine and deployment support matter' },
            { dim: 'Row-level changes', delta: 'DML support varies by engine/runtime and may rewrite files', iceberg: 'Delete/update semantics depend on spec version and engine', hudi: 'CoW rewrites base files; MoR uses log files and compaction' },
            { dim: 'Partition/layout change', delta: 'Classic partition changes may require data rewrite; runtime alternatives vary', iceberg: 'Partition spec can evolve while old and new layouts coexist', hudi: 'Capabilities and migration paths depend on table/version' },
            { dim: 'Engine support', delta: 'Check the exact Delta version, reader/writer features and catalog', iceberg: 'Check the exact spec version, catalog and supported features', hudi: 'Check the exact Hudi version, query mode and engine integration' },
            { dim: 'Selection question', delta: 'Does the target runtime meet the workload and portability needs?', iceberg: 'Can every required engine read/write the required features?', hudi: 'Do CoW/MoR and table services fit the read/write pattern?' },
            { dim: 'Validation', delta: 'Test commit protocol, DML, schema changes and maintenance', iceberg: 'Test catalog commits, format version and feature matrix', hudi: 'Test query type, compaction, concurrency and incremental reads' },
          ]}
        />

        <Callout type="info">
          No format is universally the most portable or the safest default.
          Compare the exact engines, catalogs, format versions and enabled
          features you will operate. A portability test should include reads,
          writes, schema/partition evolution, deletes, concurrent commits,
          maintenance and recovery—not just whether each engine can list a table.
        </Callout>
      </section>

      <Divider />

      {/* ── Misconceptions ────────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="myth">
        <SectionTag text="// Misconceptions" />
        <SectionTitle>Five Misconceptions About Data Lakes</SectionTitle>

        {[
          {
            wrong: '"A data lake is just an S3 bucket you dump files into"',
            right: 'A lake can use zones, domains, products, or another organization model. The risk is not the absence of four prescribed folders; it is the absence of dataset ownership, discoverability, quality contracts, lineage, classification, access control and lifecycle rules.',
          },
          {
            wrong: '"Since a data lake is schema-on-read, you don\'t need to worry about schema at all"',
            right: 'Schema-on-read describes when a consumer applies an interpretation; it does not remove schemas, data contracts or quality requirements. Validate and document data at boundaries that match the source, privacy and consumer requirements. Table-format schema checks and evolution are configuration- and engine-dependent.',
          },
          {
            wrong: '"A data lake is always cheaper than a warehouse, so just put everything there"',
            right: 'Compare the complete workload: storage, compute, requests, retrieval, transfer, concurrency, latency, availability, maintenance and operations. Neither cost nor query speed has a universal lake-versus-warehouse ratio; benchmark representative cold and warm queries.',
          },
          {
            wrong: '"Delta Lake, Iceberg, and Hudi are basically the same thing with different names"',
            right: 'The formats differ in metadata, write protocols, supported operations and engine integrations. Iceberg supports partition-spec evolution while prior and new layouts coexist; actual reads/writes still require compatible engine/catalog support. Hudi CoW and MoR have distinct read/write trade-offs. Verify the deployment matrix before choosing.',
          },
          {
            wrong: '"Once you adopt an open table format, ACID transactions mean you never have to think about concurrent writers again"',
            right: 'A table format coordinates commits under a supported storage/catalog protocol, but write conflicts remain possible and behavior depends on operation and files read or modified. A conflicting transaction may fail; retry only when the operation is safe to replay, after rereading the latest state and recomputing.',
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
        <SectionTitle>Designing FreshCart's Data Lake From Scratch</SectionTitle>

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
            Scenario — FreshCart · New data lake design
          </div>

          <Para>
            FreshCart is migrating from an on-premise Hadoop cluster to a cloud
            data lake on AWS. You are asked to design the architecture. Here is
            one possible design decision process. Production choices require
            workload, security, cost, recovery and engine-compatibility review.
          </Para>

          <CodeBox label="FreshCart data lake design — decisions and rationale">{`DECISION 1: Storage choice
  Options: S3 Standard vs ADLS Gen2 vs GCS
  FreshCart is AWS-native (EC2, RDS, Lambda already on AWS).
  Decision: S3 — reduces integration friction with existing AWS services;
  confirm required security, networking, catalog and runtime integrations.
  Bucket structure: one bucket per environment (dev/staging/prod).
  prod: s3://freshcart-data-lake-prod/  (versioning on, default encryption)

DECISION 2: Zone naming and organisation
  landing/ bronze/ silver/ gold/   — clear, industry-standard names
  Within each zone: {entity}/{partition_cols}/
  Partition only where query patterns and table size justify it; avoid
  high-cardinality partitions that create excessive small files/directories.

DECISION 3: File format
  Landing: as-received (JSON from APIs, CSV from vendors)
  Bronze: Parquet + ZSTD, Hive-partitioned by date
  Silver: Delta Lake (ACID, time travel, row-level updates needed for CDC)
  Gold:   Delta Lake (small tables, need MERGE semantics from dbt incremental)
  Validate Databricks writes, Glue registration and Athena reads against the
  exact Delta/table versions and operations required by this design.

DECISION 4: Compute engine
  Batch transformation: Spark on Databricks (existing team expertise)
  Interactive queries: Athena (analyst self-service, serverless, no clusters)
  dbt (Silver→Gold transformations): runs against Databricks SQL Warehouse
  ML training: Spark on Databricks + SageMaker for model training

DECISION 5: Catalog
  AWS Glue Data Catalog — integrated with S3, Athena, EMR, Glue ETL.
  Landing and Bronze tables registered manually by pipelines.
  Silver and Gold registration and dbt/DataHub metadata synchronization must be
  configured and tested for the selected engines and table formats.
  DataHub is an optional business-facing catalog for lineage and ownership.

DECISION 6: Access control
  landing/: only ingestion Lambda + Spark ingestion roles
  bronze/:  ingestion roles + data engineers + data scientists
  silver/:  transformation roles + analysts (read-only) + Athena
  gold/:    transformation roles + analysts + Metabase BI service account
  Sensitive columns: classify individually; mask, tokenize or restrict them
  according to approved purposes and the consumers' actual access needs.

DECISION 7: Cost, lifecycle and table maintenance
  Select storage transitions from measured access, retrieval needs and the full
  class pricing model—not zone names alone.
  Check minimum object sizes, minimum storage durations, transition/request
  charges, retrieval time and deletion timing before enabling lifecycle rules.
  Delta VACUUM: schedule only after setting an approved retention window that
  covers the longest transaction, stream lag and recovery objective.
  Delta OPTIMIZE: run based on small-file and query metrics; avoid a fixed
  daily rewrite schedule unless measurements justify its compute and write cost.

DECISION 8: Governance baseline (phase 1)
  Data catalog: required for all new Silver/Gold tables before merge
  dbt tests: not_null + unique on all primary keys, freshness checks
  Row count anomaly detection: alert if count deviates > 20% from 7-day avg
  Access audit: CloudTrail → Athena table → weekly access report

RESULTING ARCHITECTURE:
  PostgreSQL → Debezium → Kafka topics → configured sink → landing/
  Vendor APIs → Lambda polling → s3://freshcart-data-lake-prod/landing/

  landing/ → Spark (Databricks) → s3://freshcart-data-lake-prod/bronze/
           (format conversion, minimal typing, Hive partitioning)

  bronze/ → dbt on Databricks SQL → s3://freshcart-data-lake-prod/silver/
           (Delta Lake, ACID, typed, validated, PII-masked)

  silver/ → dbt on Databricks SQL → s3://freshcart-data-lake-prod/gold/
           (Delta Lake, pre-computed metrics, business-ready)

  gold/ → Athena (self-service SQL) + Metabase (dashboards)`}</CodeBox>
        </div>
      </section>

      <Divider />

      {/* ── Part 10 — Interview Prep ─────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="prep">
        <SectionTag text="// Part 10 — Interview Prep" />
        <SectionTitle>5 Interview Questions — With Complete Answers</SectionTitle>

        {[
          {
            q: 'Q1. What is a data lake and how does it differ from a data warehouse?',
            a: `A data lake is a data-platform architecture for storing and making varied datasets available to analytical and other workloads. It often uses object storage, may separate storage from compute, and may preserve source data alongside curated tables. Schema handling can range from flexible interpretation at read time to strict validation at publication; no single rule defines every lake.

The key differences are architectural tendencies, not absolutes. First, schema model: managed warehouse tables commonly have defined schemas, while lake pipelines can preserve flexible source data and apply contracts at later publication boundaries. Product behavior varies, and both environments can validate data.

Second, data types: a lake can retain tabular, semi-structured and binary objects, though a query engine still needs a supported reader and an interpretation. Warehouses also support product-specific semi-structured and external data.

Third, cost model: compare total cost for the actual region, retention, storage class, request volume, retrieval, transfer, compute, concurrency, caching and operational needs. Object-storage rates alone do not prove a lake will be cheaper than a warehouse.

Fourth, update semantics: plain data files are not a shared transactional table and do not expose universal row-level DML. Table formats and engines can implement updates/deletes using file rewrites or delete metadata; supported operations and costs vary.

In practice, a platform may use a lake, a warehouse, a lakehouse, or several together. Select the architecture from workload, governance, latency, portability and total operating cost.`,
          },
          {
            q: 'Q2. What is schema-on-read and what are its advantages and risks?',
            a: `Schema-on-read means a consumer applies an interpretation — such as column names and data types — when the data is queried. Files may also contain schema metadata, and intake or publication checks can apply earlier. A query engine's interpretation does not necessarily enforce every nullable or business constraint.

Potential advantages are three. First, a landing process may capture an approved source payload before all downstream models are ready; actual delivery time still depends on source access, validation and operations. Second, flexibility: when the contract permits preserving the original payload, it may be reprocessed with a new understanding while the required source and history remain available. Warehouse schema changes also vary by product and change. Third, multiple interpretations: the same raw data can be queried with different schemas by different consumers — one team flattens nested JSON one way, another team flattens it differently.

The risks are also three. First, quality degradation: without schema enforcement at write time, bad data enters the lake silently. A field that should be a decimal arrives as a string and passes through to the Bronze zone without error. Second, discoverability failure: schema-on-read requires someone to know what schema to apply. Undocumented data in a lake is effectively unusable. Third, query-time errors: type mismatches that would have been caught at write time surface at query time, often in the middle of analyst work.

The practical resolution is to make schema expectations explicit at each publication boundary. A landing area may preserve source payloads for replay; downstream tables can validate types, required fields and business rules before consumers depend on them. Delta schema validation and schema evolution depend on table configuration and engine behavior, so verify those settings rather than assuming a MERGE enforces every business constraint.`,
          },
          {
            q: 'Q3. What is the data swamp problem and how do you prevent it?',
            a: `A data swamp is a lake or shared data platform whose growing datasets are difficult to discover, interpret, trust, relate to other assets or govern. The scale and symptoms vary; the practical result is that teams spend time searching, reconciling or validating data before they can use it.

The causes can include missing ownership, metadata, lineage, quality checks and access policies. Managed warehouses may offer inventory and governance features, but those features still require configuration and operation. A file-oriented lake can also have catalogs and enforce publication contracts.

Prevention includes four explicit practices. Data catalog: record useful owner, description, schema, update expectation and classification metadata. Data quality: test the contract with checks such as required fields, uniqueness where appropriate, valid ranges and freshness. Data lineage: track source and transformations so issues can be traced. Access control: grant access based on classification and purpose; raw personal data should not be exposed to a role that has no approved need for it.

The governance practices must be enforced as part of the deployment process, not added after the lake is already a swamp. A code review requirement that blocks merging any pipeline that produces a new Silver or Gold table without catalog registration and quality tests is more effective than any retroactive cleanup effort.`,
          },
          {
            q: 'Q4. What problem does Delta Lake solve that plain Parquet on S3 does not?',
            a: `Plain Parquet on S3 has four significant limitations that Delta Lake addresses.

First, plain Parquet files do not coordinate a multi-file table commit. A reader that enumerates an output location while a job is publishing files can observe an incomplete file set. Delta readers follow a committed table snapshot, so staged files are not included until the commit succeeds; raw object listings can still see them, and orphan cleanup is a separate retention-governed operation.

Second, a Parquet file is not edited in place. A table format and engine may implement UPDATE/DELETE/MERGE by rewriting affected files or using supported delete metadata; actual work and efficiency depend on file layout, runtime and format version.

Third, a plain file layout has no universal table-level conflict detection. Concurrent jobs can publish incomplete, duplicate or conflicting file sets depending on paths and write mode. Delta uses optimistic concurrency on supported configurations: it reads a snapshot, stages files and validates before commit. Conflicting operations may fail; retry requires re-reading and recomputing when safe.

Fourth, plain Parquet does not itself maintain table snapshots or time travel. Delta log history can support versioned reads and restore operations while the needed log and data files remain available and the runtime supports the operation. Retention and VACUUM can remove older versions' required files.

Together, these capabilities provide table-level snapshot and commit semantics over files. They do not make a Delta table a general-purpose relational database or remove the need to plan retention, compatibility, concurrency and recovery.`,
          },
          {
            q: 'Q5. Compare Delta Lake, Apache Iceberg, and Apache Hudi. When would you choose each?',
            a: `All three are open table formats that can provide transactional snapshots, row-level changes and version history over object storage when the deployed format, catalog, engine and configuration support those operations. They differ in their metadata models, write/read trade-offs, ecosystem integrations and specific strengths.

Delta Lake originated at Databricks and has strong integration with its Spark-based platform. Its transaction log includes JSON commits and checkpoints. Reader/writer support and DML vary by engine, runtime and table features. Choose it when the tested platform and operations fit your workload; if other engines must access the same table, verify their exact read/write compatibility and commit behavior first.

Apache Iceberg originated at Netflix and specifies table metadata designed for use by multiple engines. Its metadata includes snapshots, manifests and data-file references. It supports schema and partition evolution as metadata changes; old and new partition layouts can coexist, but engine and catalog compatibility must be tested. Choose it when those capabilities and the actual target engines meet portability needs.

Apache Hudi originated at Uber and supports record-level updates and incremental processing. Copy-on-Write creates new base files for updates, while Merge-on-Read writes log files that are merged with base files at query/compaction time. These modes trade write latency, read work and maintenance differently. Choose based on measured workload needs and supported query modes.

There is no generally future-proof format choice. Run a compatibility and recovery proof of concept with the exact engines, catalogs, versions, DML, schema changes and maintenance operations planned for production.`,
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
            q: 'Publishing unowned, unclassified files with no discovery or lifecycle plan — "we\'ll organise it later"',
            a: 'A four-zone layout is optional, but leaving datasets without ownership, discoverability, classification, quality expectations, readers/writers and retention creates costly recovery and governance work. Define those contracts before consumers depend on the files; choose zone names only if they make the contracts clearer.',
          },
          {
            q: 'Giving analysts read access to the bronze or landing zone because "they need the raw data sometimes"',
            a: 'Landing and Bronze may contain personal or confidential data, depending on their actual contracts. Review classification and the approved purpose, grant only the needed datasets and fields, and test effective permissions. Masking alone does not guarantee anonymity; a justified raw-data grant requires appropriate controls regardless of the user’s job title.',
          },
          {
            q: 'Treating Delta Lake\'s ACID guarantees as eliminating the need to think about concurrent writers',
            a: 'Delta Lake uses optimistic concurrency on supported configurations. Conflicts depend on the files and predicates involved; a transaction can fail rather than silently corrupting the table. Serialize writers where appropriate, make write predicates disjoint when the design supports it, and retry only after re-reading and recomputing a safely repeatable operation.',
          },
          {
            q: 'Running Delta VACUUM with a shortened or disabled retention window to save storage cost',
            a: 'VACUUM can remove data files needed by older snapshots, concurrent readers or lagging streams. Delta documentation recommends retaining at least seven days, but the correct interval must exceed the longest relevant transaction and stream lag. Do not disable the safety check without verifying those windows and the platform-specific behavior; time travel can be lost after required files are removed.',
          },
          {
            q: 'Forgetting partition metadata after a pipeline writes new data, then wondering why queries miss data or scan too much',
            a: 'A stale catalog can make newly written partitions invisible to a catalog-backed query, causing missing results; it does not always cause a full scan. Verify the table definition, partition metadata and query plan. Depending on the table and engine, register partitions, use partition projection, or use a supported catalog/table format rather than assuming one repair command fits every layout.',
          },
        ].map((item, i) => (
          <div key={i} style={{
            background: 'var(--surface)', border: '1px solid var(--border)',
            borderRadius: 12, padding: '24px 28px', marginBottom: 20,
          }}>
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
            error: `Athena query scans 4.2 TB and takes 18 minutes — the table has a partition filter but partition pruning is not working`,
            cause: 'First confirm the query plan, table type and bytes scanned. For a catalog-backed Hive-style table, a new partition missing from the Glue Catalog is commonly omitted from results rather than causing Athena to scan every object. High scans can instead come from a missing/ineffective partition predicate, an unexpected table layout, or a query expression the selected engine cannot use for pruning.',
            fix: 'Compare the query plan and scanned bytes with the intended partitions. For a Hive-style table, register missing partitions using an approach supported by that table: MSCK REPAIR TABLE for supported layouts, explicit partition registration, or a Glue crawler. Partition projection may fit certain predictable layouts. Use the exact partition-column predicate, then verify the plan and returned row coverage; avoid assuming a function always disables pruning or that one registration method fits every table type.',
          },
          {
            error: `Delta Lake concurrent write error: ConcurrentModificationException — concurrent writers both attempted to commit to version 47`,
            cause: 'A writer read a table snapshot and staged changes, then the commit validation found a conflicting transaction. Whether operations conflict depends on the table protocol, storage/commit configuration, operation type, files read or changed, and predicates. It is not generally explained as S3 last-writer-wins.',
            fix: 'Inspect the exception and concurrent operations. Serialize conflicting writers or make operation predicates disjoint when the table design supports it. Retry only after refreshing the table snapshot and recomputing the operation from current inputs; blindly replaying a stale MERGE or overwrite can produce incorrect results. Streaming checkpoint behavior is engine- and sink-specific—verify the deployed integration.',
          },
          {
            error: `S3 ListObjectsV2 returns empty for a prefix that definitely has objects — Spark job reports zero input files`,
            cause: 'The request may use the wrong bucket, endpoint, region, case-sensitive key prefix, or run path; the caller may also lack list permission or be looking at an unpublished/staging prefix. Prefix matching is literal, so bronze/orders can also match bronze/orders-old; a trailing slash narrows the match but does not create a directory.',
            fix: 'Verify the bucket, endpoint, identity permissions, exact key prefix and run manifest. Use a client that understands S3 URIs rather than os.path.join, which can introduce platform-specific separators. Inspect a bounded list and pagination state with the same credentials and endpoint as the Spark job. Add an explicit input count/manifest check before processing and fail clearly when the expected dataset version is absent.',
          },
          {
            error: `Delta VACUUM removes files that are still needed — downstream query fails with FileNotFoundException after VACUUM was run with retention 0`,
            cause: 'VACUUM removed data files needed by an older snapshot, time-travel query, concurrent reader or lagging stream. Delta documentation gives a seven-day default/recommendation and a safety check, but the safe retention window must exceed the longest relevant transaction and stream lag. Disabling the check without validating those windows risks failed reads and loss of older time travel.',
            fix: 'Stop dependent jobs and assess whether required files remain in a backup, object version or provider snapshot; a Delta restore cannot reconstruct data files that have been permanently deleted. Set retention from measured maximum query/transaction duration, stream lag, recovery objectives and the selected runtime guidance. Keep the safety check enabled unless the operational risks have been explicitly evaluated and approved.',
          },
          {
            error: `An analyst accidentally writes test data to s3://freshcart-data-lake-prod/silver/orders/ overwriting production data`,
            cause: 'The analyst\'s IAM role or service account has write permissions on the Silver zone. This violates the principle of least privilege — analysts should have read-only access to Silver and Gold. The accidental write was possible because the access control policy was not enforced correctly when the analyst role was created.',
            fix: 'Contain further writes and identify the affected table version and objects. If the table format/runtime supports restore and the prior snapshot files are still retained, restore to an explicit known version (for example, RESTORE TABLE silver.orders TO VERSION AS OF 47); otherwise recover from a verified backup. Review least-privilege IAM, KMS and catalog grants, and audit access. S3 Object Lock protects retained object versions under its configured mode; it does not make a prefix immutable or replace write restrictions. Use CloudTrail alerts as detection, not as the preventive control.',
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

      <DEWorkshop title="Publish a file set through a manifest"
        objective="Make a multi-file dataset complete and discoverable without assuming that a directory listing is a transaction."
        prerequisites="File formats, object storage paths, pipeline staging and atomic publication.">
        <p>A daily extract produces three files. A reader that lists the output prefix while the third file is still uploading may read a partial dataset even when each individual object write is consistent. The dataset needs a publication boundary above the individual object level.</p>
        <WorkshopCode>{`1. Allocate an immutable run prefix: orders/run=R17/
2. Write part-000, part-001 and part-002 there.
3. Validate schema, row counts, business keys and expected source coverage.
4. Write manifest-R17.json naming exact object versions, validated counts and
   checksums produced with a documented algorithm (do not assume ETag is MD5).
5. Publish the validated manifest through a single-writer or supported
   conditional/version-checked pointer update; alternatively commit a table
   snapshot using a compatible transactional table protocol.
6. Readers resolve the published version; they do not guess from file listings.
7. Retire older versions according to the approved retention/recovery policy.`}</WorkshopCode>
        <p>S3 provides strong consistency for its documented object operations. That does not turn a sequence of writes to several objects into one database transaction. Likewise, renaming a prefix may be implemented as copy/delete rather than a filesystem atomic rename. Use the storage and table protocol you actually deploy.</p>
        <p>Make the manifest and referenced files immutable or version-addressable for the retention period, and validate their availability before publishing. Coordinate competing publishers: an unconditional pointer overwrite can allow an older or incomplete run to replace a newer one. A conditional update must detect a changed pointer, then re-read and apply the product's ordering and replay policy rather than blindly overwriting it.</p>
        <h3>Practice: recover two different failures</h3>
        <p>The writer crashes after two files, before the manifest. On a different run it crashes after publishing the manifest but before sending a notification. Explain what readers see and how recovery works.</p>
        <WorkshopAnswer>
          <p>Before publication, readers continue using the previous complete version; unreferenced staged files can be investigated and cleaned later. After publication, the dataset is committed even if notification failed. Retry the notification with the same version ID, and let consumers deduplicate it. Do not create another business dataset solely because the acknowledgement was lost.</p>
          <p>Assessment: define the owner, classification, allowed readers, retention, deletion propagation and restore test for every zone. A folder name is not an access-control policy.</p>
        </WorkshopAnswer>
        <p>References: <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html#ConsistencyModel">S3 consistency model</a>, <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/optimizing-performance.html">S3 performance guidance</a>, <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/qfacts.html">S3 multipart limits</a>, <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity-upload.html">S3 object integrity checks</a>, <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html">S3 storage classes</a>, <a href="https://aws.amazon.com/s3/pricing/">S3 pricing</a>, <a href="https://learn.microsoft.com/en-us/azure/storage/blobs/data-lake-storage-namespace">Azure hierarchical namespace</a>, <a href="https://learn.microsoft.com/en-us/azure/storage/blobs/data-lake-storage-access-control-model">Azure access evaluation</a>, <a href="https://docs.snowflake.com/en/sql-reference/sql/grant-privilege">Snowflake grants</a>, <a href="https://avro.apache.org/docs/1.12.0/specification/">Avro specification</a>, <a href="https://cloud.google.com/storage/docs/consistency">Cloud Storage consistency</a>, <a href="https://docs.delta.io/concurrency-control/">Delta concurrency</a>, <a href="https://docs.delta.io/delta-utility/">Delta retention and VACUUM</a>, <a href="https://docs.delta.io/versioning/">Delta compatibility</a>, <a href="https://iceberg.apache.org/docs/latest/evolution/">Iceberg evolution</a>, and <a href="https://hudi.apache.org/docs/table_types/">Hudi table types</a>. Provider and project documentation may change; verify the selected versions and deployment.</p>
      </DEWorkshop>

      <KeyTakeaways items={[
        'A data lake is a logical data-platform architecture, not one storage product or required folder layout. It can retain varied source data and curated tables; schema handling and compute/storage separation are design choices, not universal defining guarantees.',
        'Data lakes gained momentum as teams needed to retain varied data and process it without modeling every source as a warehouse table first. Object storage and independently managed compute changed common cost and scaling options, but do not make a lake cheaper for every workload.',
        'Landing/Bronze/Silver/Gold is a useful teaching pattern, not a mandatory standard. Define each dataset contract: grain, source/version, validation, privacy classification, owner, readers/writers, freshness, retention and recovery.',
        'In S3 general purpose buckets, slash-delimited paths are key prefixes, not filesystem directories. S3 documents strong consistency for supported object operations, but that does not make a sequence of object writes one atomic dataset publication. Use a manifest or supported table protocol.',
        'S3 request rates scale as traffic grows and can temporarily return 503 Slow Down during ramp-up. Prefixes are leading key characters; slash and date partitions do not guarantee separate partitions or unlimited throughput. Measure the actual workload.',
        'Compute/storage separation can let each dimension scale independently, but total cost and latency include requests, retrieval, transfer, compute, metadata, cache behavior, maintenance and operations. Compare current regional rates and benchmark representative queries.',
        'Governance includes catalog/discovery, lineage, quality, classification and access controls. Zone labels help communicate contracts but do not themselves enforce permissions, retention or data quality.',
        'Delta Lake provides snapshot and commit semantics through its transaction log on supported storage/commit configurations. Conflicting writes may fail, and retry must follow a fresh read/recomputation when safe. Time travel depends on retained log history and data files.',
        'Delta Lake, Iceberg and Hudi differ in metadata, concurrency, DML and engine support. Iceberg supports metadata-based partition evolution; Hudi Copy-on-Write and Merge-on-Read have different read/write costs. Verify the precise format, engine, catalog and feature versions.',
        'Delta VACUUM is not automatic. Its documented default data-file retention is 7 days and log retention is 30 days, but select retention based on longest transactions, stream lag, recovery needs and runtime guidance. OPTIMIZE/Z-ORDER cadence and benefits should be measured.',
      ]} />


      {/* ── Next Module CTA ──────────────────────────────────────────────── */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '24px', marginTop: 40 }}>
        <p style={{ fontSize: 10, color: 'var(--muted)', letterSpacing: '.12em', textTransform: 'uppercase', fontFamily: 'var(--font-mono)', fontWeight: 700, margin: '0 0 10px' }}>
          What comes next
        </p>
        <p style={{ fontSize: 15, color: 'var(--text)', lineHeight: 1.85, margin: '0 0 20px' }}>
          Lesson 33 covers the Medallion Architecture — why it became the dominant data lake design pattern, what each layer does, and the decisions that determine what data belongs where.
        </p>
        <Link href="/learn/data-engineering/medallion-architecture" style={{ background: '#00e676', color: '#000', padding: '11px 24px', borderRadius: 7, fontWeight: 700, fontSize: 13, textDecoration: 'none', display: 'inline-block' }}>
          Lesson 33 → Medallion Architecture — Bronze, Silver, Gold
        </Link>
      </div>
    </LearnLayout>
  )
}
