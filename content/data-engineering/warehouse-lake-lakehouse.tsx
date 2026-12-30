import type { Metadata } from 'next'
import { LearnLayout } from '@/components/content/LearnLayout'
import Link from 'next/link'
import { Callout } from '@/components/content/Callout'
import { KeyTakeaways } from '@/components/content/KeyTakeaways'
import { DEWorkshop, WorkshopCode, WorkshopAnswer } from '@/components/content/DEWorkshop'

export const metadata: Metadata = {
  title: 'Data Warehouse vs Data Lake vs Lakehouse — Data Engineering | Chaduvuko',
  description:
    'Three different answers to the same question — where do we store all this data? The honest trade-offs, why the industry evolved from warehouse to lake to lakehouse, and how to choose.',
}

// ── Local components ────────────────────────────────────────────────────────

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

// ── Page ────────────────────────────────────────────────────────────────────

export default function WarehouseLakeLakehouseModule() {
  return (
    <LearnLayout
      title="Data Warehouse vs Data Lake vs Lakehouse"
      description="Three answers to where we store data — the honest trade-offs and how to choose."
      section="Data Engineering — Lesson 11"
      readTime="55 min"
    >

      {/* ── Part 01 — The Same Problem, Three Solutions ───────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 01 — One Problem, Three Solutions" />
        <SectionTitle>The Same Problem Solved Three Different Ways</SectionTitle>

        <Para>
          Every company that collects data eventually faces the same problem: the
          operational databases that run the business may compete with analytical
          workloads for resources. They are often optimised for individual operations,
          while reports may scan many rows. Some analysis can run there safely;
          other workloads benefit from a separate analytical system.
        </Para>

        <Para>
          Three distinct architectural answers have emerged over the past 40 years,
          each built on the lessons and failures of the previous one. Understanding
          why each was invented — what problem it solved and what new problems it
          created — is the foundation for making intelligent storage architecture
          decisions.
        </Para>

        <HighlightBox>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 20 }}>
            {[
              {
                era: '1980s–2000s',
                name: 'Data Warehouse',
                color: '#00e676',
                oneline: 'An analytical system for integrated, modelled data and SQL. Modern products can also support semi-structured data and external files; costs depend on the service and workload.',
                inventor: 'Influential contributors and systems: IBM, Teradata, Bill Inmon',
              },
              {
                era: '2010s',
                name: 'Data Lake',
                color: '#7b61ff',
                oneline: 'A repository for varied raw and processed data, often on object storage. Schema-on-read is possible, but validation, cataloguing and governance remain essential.',
                inventor: 'Associated technologies: Hadoop, HDFS and cloud object storage',
              },
              {
                era: '2020s–present',
                name: 'Lakehouse',
                color: '#f97316',
                oneline: 'An architecture combining lake storage with analytical table capabilities. Formats can support snapshots and transactions; governance and total cost depend on the platform.',
                inventor: 'Associated projects: Delta Lake, Apache Iceberg and Apache Hudi',
              },
            ].map((item) => (
              <div key={item.name} style={{
                borderLeft: `3px solid ${item.color}`, paddingLeft: 16,
              }}>
                <div style={{
                  fontSize: 10, fontWeight: 700, color: item.color,
                  fontFamily: 'var(--font-mono)', letterSpacing: '.1em',
                  textTransform: 'uppercase', marginBottom: 4,
                }}>{item.era}</div>
                <div style={{
                  fontSize: 15, fontWeight: 800, color: 'var(--text)',
                  fontFamily: 'var(--font-display)', marginBottom: 8,
                }}>{item.name}</div>
                <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.7, marginBottom: 6 }}>
                  {item.oneline}
                </div>
                <div style={{ fontSize: 11, color: item.color, fontFamily: 'var(--font-mono)' }}>
                  {item.inventor}
                </div>
              </div>
            ))}
          </div>
        </HighlightBox>

        <Para>
          This is not a story of old being replaced by new. All three architectures
          coexist in production today. Many large companies have all three in their
          data platform. Understanding each one deeply — its design, its trade-offs,
          and where it fits in a modern data architecture — is essential knowledge
          for every data engineer.
        </Para>
      </section>

      <Divider />

      {/* ── Part 02 — Data Warehouse ──────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 02 — Architecture One" />
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18 }}>
          <div style={{
            background: 'rgba(0,230,118,0.12)', border: '2px solid #00e676',
            borderRadius: 10, padding: '6px 14px',
            fontSize: 13, fontWeight: 900, color: '#00e676',
            fontFamily: 'var(--font-mono)',
          }}>WAREHOUSE</div>
          <h2 style={{
            fontSize: 'clamp(20px, 2.5vw, 26px)', fontWeight: 900,
            letterSpacing: '-1px', color: 'var(--text)', margin: 0,
            fontFamily: 'var(--font-display)',
          }}>Data Warehouse</h2>
        </div>

        <Para>
          A data warehouse is a centralised relational database designed specifically
          for analytical queries. It is where cleaned, modelled, business-ready data
          lives. Business analysts connect their BI tools to the warehouse. Data
          scientists run training queries against it. Finance teams pull reports from it.
          A warehouse can be an authoritative analytical source when its models,
          ownership and quality checks are designed for that purpose.
        </Para>

        <SubTitle>How a data warehouse is different from an operational database</SubTitle>

        <Para>
          Both are relational databases that accept SQL queries. The differences are
          in storage layout, optimisation target, and design philosophy.
        </Para>

        <Para>
          An operational database (such as PostgreSQL or MySQL) is often row-oriented
          and normalized —
          optimised for fast individual record access with ACID transactions. An
          large analytical scan may compete with application queries; its actual
          impact depends on indexes, workload, hardware and capacity.
        </Para>

        <Para>
          A data warehouse (such as Snowflake, BigQuery or Redshift) often uses columnar
          storage and may use
          denormalized models — often optimized for aggregate queries across many rows.
          Columnar storage, pruning and distributed execution can help, but performance
          depends on the system, query, data layout and resources. Both operational
          databases and warehouses can use multiple modelling approaches.
        </Para>

        <SubSubTitle>The same query, two databases, two very different outcomes</SubSubTitle>
        <CodeBox label="One business question, illustrative PostgreSQL vs Snowflake comparison">{`BUSINESS QUESTION: What was our daily revenue by city and restaurant
                   category for the last 90 days?

ON POSTGRESQL (operational database):
  SELECT DATE(o.created_at), r.city, r.category, SUM(o.amount)
  FROM orders o
  JOIN restaurants r ON o.restaurant_id = r.id
  WHERE o.created_at >= NOW() - INTERVAL '90 days'
  GROUP BY 1, 2, 3
  ORDER BY 1;

  Illustrative result: 4 minutes 23 seconds on an assumed 100M-row table.
  A large scan may compete for application resources or affect cache behavior;
  neither a full scan nor a 30-minute slowdown is guaranteed.

ON SNOWFLAKE (data warehouse):
  Equivalent query, adapted for the engine's SQL dialect.
  Illustrative result: 3.8 seconds. These timings are not a benchmark.
  Column pruning, partition pruning, clustering and parallelism may help;
  joins and grouping also require their referenced columns.`}</CodeBox>

        <SubSubTitle>The five reasons warehouses exist as a separate system at all</SubSubTitle>
        <CodeBox label="Why warehouses exist as a separate architectural layer">{`WHY WAREHOUSES EXIST:
  → Separate analytical compute from operational compute
    Reduce competition with the live app, while considering ingestion load
  → Optimised storage layout for analytical patterns
    Columnar, compressed, partitioned, clustered
  → Scalable compute on demand
    Scale compute nodes up for heavy queries, down when idle
  → Centralised governance and access control
    One place for all business data, one place to manage access
  → Schema and quality controls
    Apply suitable types, validation and business checks at chosen stages`}</CodeBox>

        <SubTitle>The schema-on-write constraint — the warehouse's biggest limitation</SubTitle>

        <Para>
          Warehouse tables commonly apply <strong>schema-on-write</strong> to typed
          columns, but enforcement varies by product and constraint. Some warehouses
          also ingest semi-structured values or query external files. A declared
          foreign key is not necessarily enforced by every analytical engine.
        </Para>

        <Para>
          A known schema can help consumers understand data, but types alone do not
          guarantee correct business values. Validation, lineage, reconciliation,
          access control and ownership also matter. Schema changes can require a
          migration or compatibility review depending on the product and consumers.
        </Para>

        <Para>
          For a company in 2010 that generated structured transactional data from
          known systems, schema-on-write was acceptable. For a company in 2020 that
          was also collecting raw click streams, IoT sensor data, unstructured log
          files, and semi-structured JSON events — schema-on-write became a bottleneck.
          Traditional modelling could add friction for some new sources. Data lakes
          offered another way to retain raw files while deferring some modelling;
          they did not eliminate the need for data contracts and governance.
        </Para>

        <SubTitle>Storage cost — the warehouse's second limitation</SubTitle>

        <Para>
          Traditional on-premises data warehouses (Teradata, IBM Netezza, Oracle Exadata)
          sometimes bundled compute and storage in proprietary hardware. Historical
          purchase and operating costs varied widely; an unsourced $10,000–$50,000
          per TB figure is not a current price or a like-for-like monthly comparison.
          Such costs could discourage retaining large volumes of raw data.
          The warehouse became a highly curated space. Raw data was discarded or stored
          on separate, cheaper but less queryable storage.
        </Para>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 24 }}>
          <div style={{
            background: 'var(--surface)', border: '1px solid rgba(0,230,118,0.2)',
            borderRadius: 10, padding: '16px 18px',
          }}>
            <div style={{
              fontSize: 11, fontWeight: 700, color: '#00e676',
              fontFamily: 'var(--font-mono)', letterSpacing: '.1em',
              textTransform: 'uppercase', marginBottom: 10,
            }}>Warehouse strengths</div>
            {[
              'Fast analytical SQL queries (columnar, distributed)',
              'Typed models and constraints can support data quality checks',
              'ACID transactions on large datasets',
              'Built-in access control and auditing',
              'Analysts and BI tools connect directly with SQL',
              'Time travel and zero-copy cloning (Snowflake)',
            ].map((s, i) => (
              <div key={i} style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.7, marginBottom: 3 }}>
                ✓ {s}
              </div>
            ))}
          </div>
          <div style={{
            background: 'var(--surface)', border: '1px solid rgba(255,71,87,0.2)',
            borderRadius: 10, padding: '16px 18px',
          }}>
            <div style={{
              fontSize: 11, fontWeight: 700, color: '#ff4757',
              fontFamily: 'var(--font-mono)', letterSpacing: '.1em',
              textTransform: 'uppercase', marginBottom: 10,
            }}>Warehouse weaknesses</div>
            {[
              'Storage, compute and ingestion costs depend on product and usage',
              'Typed models and downstream consumers may require schema planning',
              'Unstructured data support differs by product and integration',
              'Some structure changes require migrations or compatibility work',
              'Proprietary features and SQL dialects can create lock-in',
              'Some older appliances coupled compute and storage',
            ].map((s, i) => (
              <div key={i} style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.7, marginBottom: 3 }}>
                ✗ {s}
              </div>
            ))}
          </div>
        </div>
      </section>

      <Divider />

      {/* ── Part 03 — Data Lake ───────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 03 — Architecture Two" />
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18 }}>
          <div style={{
            background: 'rgba(123,97,255,0.12)', border: '2px solid #7b61ff',
            borderRadius: 10, padding: '6px 14px',
            fontSize: 13, fontWeight: 900, color: '#7b61ff',
            fontFamily: 'var(--font-mono)',
          }}>LAKE</div>
          <h2 style={{
            fontSize: 'clamp(20px, 2.5vw, 26px)', fontWeight: 900,
            letterSpacing: '-1px', color: 'var(--text)', margin: 0,
            fontFamily: 'var(--font-display)',
          }}>Data Lake</h2>
        </div>

        <Para>
          The data lake emerged in the early 2010s as a direct reaction to the
          warehouse's limitations. The invention of cheap, scalable cloud object
          storage (Amazon S3 launched in 2006) meant that storing raw data became
          more accessible for many workloads. For illustration, 1,000 GB at an
          assumed $0.023/GB-month is $23/month for storage alone. Actual rates vary
          by region, tier, usage and time; an old appliance purchase price is not
          directly comparable with a monthly cloud bill.
        </Para>

        <Para>
          A common lake pattern is to retain selected raw data and apply some
          structure when it is read (<strong>schema-on-read</strong>). JSON, CSV,
          logs, images and sensor data can land in object storage. Selection,
          validation, privacy, retention and access controls still need attention
          at ingestion; not every source should be retained indefinitely.
        </Para>

        <SubTitle>Schema-on-read — the lake's defining characteristic</SubTitle>

        <Para>
          In a schema-on-read workflow, some structure is applied at read time.
          You can store raw JSON events without
          ever defining their schema. When you need to analyse them, you read the files
          and apply a schema at query time. Apache Spark and query engines like Athena
          and Presto support this pattern natively — they infer or accept an
          externally-defined schema at read time.
        </Para>

        <SubSubTitle>Schema-on-write vs schema-on-read, for the same order data</SubSubTitle>
        <CodeBox label="Schema-on-write (warehouse) vs schema-on-read (data lake)">{`SCHEMA-ON-WRITE (warehouse):
  Before loading order data, you must define:
    CREATE TABLE orders (
      order_id BIGINT NOT NULL,
      customer_id BIGINT NOT NULL,
      amount DECIMAL(10,2) NOT NULL,
      status VARCHAR(20) NOT NULL CHECK (status IN (...)),
      created_at TIMESTAMP NOT NULL
    );
  Invalid types or enforced constraints may reject a row. Enforcement of
  declared constraints varies by warehouse and configuration.

  New field added to source (restaurant_tier)?
    → May require ALTER TABLE and downstream compatibility work.

SCHEMA-ON-READ (data lake):
  Store raw JSON as-is in S3:
    s3://data-lake/orders/2026-03-17/batch_001.json
  No schema definition needed. File lands in seconds.

  Query time (Spark / Athena):
    spark.read.json("s3://data-lake/orders/2026-03-17/")
    → Spark infers schema from the files
    → Returns DataFrame with inferred column types

  New field added to source?
    → New files may contain the field; update or infer the reader schema.
    → Missing fields can become null depending on reader and schema settings.
    → Validate compatibility and downstream expectations.`}</CodeBox>
        <Output>{`Freedom: store ANY format — JSON, CSV, Parquet, images, audio.
Illustrative storage-only assumption: $0.023/GB-month for S3.
Do not compare this monthly rate directly to a hardware purchase price.

The tradeoff: you get flexibility and low cost.
Trade-offs: configure validation, quality, governance and query optimization.`}</Output>

        <SubTitle>Why the data lake became a data swamp</SubTitle>

        <Para>
          The "store everything now, worry later" philosophy sounded liberating. In
          practice, it created a new set of problems that became so pervasive they
          earned their own name: the <strong>data swamp</strong>. A data lake that
          nobody can use effectively is a data swamp.
        </Para>

        {[
          {
            problem: 'Missing validation undermines data quality',
            detail: 'Without validation, files can contain inconsistent or undocumented data. A vendor CSV whose column order changed may sit beside correctly formatted files and produce wrong results. Enforce contracts and record source versions where appropriate.',
          },
          {
            problem: 'Uncoordinated multi-file writes can expose incomplete data',
            detail: 'A plain collection of objects does not automatically provide a multi-file table transaction. A failed batch may leave partial results visible, and concurrent writers need coordination. A manifest-based protocol or a compatible transactional table format can address these risks.',
          },
          {
            problem: 'Row-level deletion requires a coordinated design',
            detail: 'Objects can be replaced or deleted, but removing a row from a Parquet file typically requires rewriting data or using a supported table-level delete mechanism. Copies, backups, versions, access restrictions and retention policies also matter; a table DELETE alone does not establish legal compliance.',
          },
          {
            problem: 'Missing governance means nobody knows what exists',
            detail: 'Without a catalogue, ownership and access policies, a lake can become a directory of poorly documented files. A governed lake can use metadata, validation and fine-grained controls; they must be designed and operated.',
          },
          {
            problem: 'Slow SQL performance without proper organisation',
            detail: 'Querying raw JSON can require substantial parsing and scanning, depending on the engine, file layout, filters and workload. Columnar formats and suitable partitioning can reduce work for some queries, but neither a full scan nor a specific slowdown is inevitable. Measure representative queries.',
          },
        ].map((item, i) => (
          <div key={i} style={{
            background: 'var(--surface)', border: '1px solid rgba(255,71,87,0.15)',
            borderRadius: 10, padding: '16px 20px', marginBottom: 10,
            borderLeft: '3px solid #ff4757',
          }}>
            <div style={{
              fontSize: 13, fontWeight: 800, color: '#ff4757',
              fontFamily: 'var(--font-display)', marginBottom: 6,
            }}>⚠ {item.problem}</div>
            <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.7 }}>
              {item.detail}
            </div>
          </div>
        ))}

        <Callout type="tip">
          <strong>The data swamp diagnosis:</strong> your data lake is a swamp if:
          analysts cannot find what they need without asking a data engineer,
          you cannot answer "is this data current?", pipeline reruns produce
          different results from the original run, or you cannot trace where a
          deletion request must be applied. Improve
          ownership, retention, validation, discoverability and recovery practices;
          file and table formats help but do not solve governance on their own.
        </Callout>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 24 }}>
          <div style={{
            background: 'var(--surface)', border: '1px solid rgba(123,97,255,0.2)',
            borderRadius: 10, padding: '16px 18px',
          }}>
            <div style={{
              fontSize: 11, fontWeight: 700, color: '#7b61ff',
              fontFamily: 'var(--font-mono)', letterSpacing: '.1em',
              textTransform: 'uppercase', marginBottom: 10,
            }}>Lake strengths</div>
            {[
              'Object storage may be economical; rates vary by tier and region',
              'Accepts any format — CSV, JSON, Parquet, images, audio',
              'Schema-on-read can support flexible raw ingestion',
              'New fields can be retained before all models are updated',
              'Scalable storage, subject to quotas and operational design',
              'Raw data can be retained for a defined, governed period',
            ].map((s, i) => (
              <div key={i} style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.7, marginBottom: 3 }}>
                ✓ {s}
              </div>
            ))}
          </div>
          <div style={{
            background: 'var(--surface)', border: '1px solid rgba(255,71,87,0.2)',
            borderRadius: 10, padding: '16px 18px',
          }}>
            <div style={{
              fontSize: 11, fontWeight: 700, color: '#ff4757',
              fontFamily: 'var(--font-mono)', letterSpacing: '.1em',
              textTransform: 'uppercase', marginBottom: 10,
            }}>Lake weaknesses</div>
            {[
              'Without validation, inconsistent data can enter the lake',
              'Plain files need a protocol for atomic multi-file publication',
              'Row-level changes require an appropriate rewrite or table format',
              'Poor file layout and missing pruning can increase SQL scan work',
              'Becomes a swamp without active governance',
              'Fine-grained access control requires suitable services and policies',
            ].map((s, i) => (
              <div key={i} style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.7, marginBottom: 3 }}>
                ✗ {s}
              </div>
            ))}
          </div>
        </div>

        <TryThis>
          Run this Part's data swamp diagnosis (in the Callout above) against a data
          lake you have access to: can you tell if a dataset is current, can analysts
          find what they need without asking an engineer, are reruns reproducible
          under the same inputs, and can you trace all copies for a deletion request?
          Identify the gaps and assign an owner for each.
        </TryThis>
      </section>

      <Divider />

      {/* ── Part 04 — Lakehouse ───────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 04 — Architecture Three" />
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18 }}>
          <div style={{
            background: 'rgba(249,115,22,0.12)', border: '2px solid #f97316',
            borderRadius: 10, padding: '6px 14px',
            fontSize: 13, fontWeight: 900, color: '#f97316',
            fontFamily: 'var(--font-mono)',
          }}>LAKEHOUSE</div>
          <h2 style={{
            fontSize: 'clamp(20px, 2.5vw, 26px)', fontWeight: 900,
            letterSpacing: '-1px', color: 'var(--text)', margin: 0,
            fontFamily: 'var(--font-display)',
          }}>Lakehouse</h2>
        </div>

        <Para>
          The lakehouse is the architecture that combines the low cost and flexibility
          of a data lake with the reliability and governance of a data warehouse.
          It commonly uses an <strong>open table format and metadata layer</strong>
          on object storage to identify committed table snapshots and coordinate
          supported operations. Guarantees and schema features depend on the format,
          engine, catalog and configuration. Governance requires additional controls.
        </Para>

        <Para>
          Databricks introduced Delta Lake in 2019. Apache Iceberg (originally from
          Netflix) and Apache Hudi (originally from Uber) are the other dominant
          table formats. They track table state using different metadata structures:
          Delta's transaction log, Iceberg snapshots and manifests, and Hudi's timeline.
          They commonly use Parquet data files, with supported formats and features
          varying by implementation and version.
        </Para>

        <SubTitle>How the table format layer works</SubTitle>

        <SubSubTitle>Plain S3 vs S3 with a Delta transaction log alongside it</SubSubTitle>
        <CodeBox label="Plain object storage vs the same storage with a Delta transaction log">{`Plain S3 without Delta Lake (data lake):
  s3://data-lake/orders/
    part-00001.parquet  (written Monday)
    part-00002.parquet  (written Tuesday)
    part-00003.parquet  (written Tuesday, overlaps with 00002 — BUG)

  Problems:
    If Tuesday's job failed partway, a subset of files might be visible
    Without a publication protocol, readers cannot identify a complete batch
    Row changes need a file rewrite or another supported mechanism
    Concurrent writers need coordination to avoid conflicts

WITH DELTA LAKE (lakehouse):
  s3://data-lake/orders/
    part-00001.parquet
    part-00002.parquet
    part-00003.parquet
    _delta_log/
      00000000000000000000.json   ← transaction 0: initial table creation
      00000000000000000001.json   ← transaction 1: add part-00001
      00000000000000000002.json   ← transaction 2: add part-00002
      00000000000000000003.json   ← transaction 3: add part-00003
      00000000000000000004.json   ← transaction 4: DELETE WHERE status='test'

Illustrative actions in a Delta JSON commit file (one JSON action per line;
actual fields, checkpoints and file naming depend on the implementation):
{"commitInfo":{"timestamp":1710698072847,"operation":"WRITE"}}
{"add":{"path":"part-00002.parquet","size":8472931,"dataChange":true}}

Files written by a failed job can remain in storage but are not part of a
committed Delta snapshot unless referenced by its metadata.

An add action may also carry file statistics: for example, 100,000 records
with order_id ranging from 9,284,751 to 9,384,750. Compatible engines may
use available statistics to skip files that cannot match a filter. Statistics
availability and serialization depend on the writer and table configuration.`}</CodeBox>

        <SubSubTitle>What the transaction log actually buys you</SubSubTitle>
        <CodeBox label="What the transaction log enables">{`WHAT THE TRANSACTION LOG ENABLES:
  ✓ Transactions: compatible readers see committed table snapshots
  ✓ Time travel: read an available historical version while required files remain
      spark.read.format("delta").option("versionAsOf", 3).load(path)
  ✓ Row-level deletes: DELETE FROM orders WHERE customer_id = 4201938
      (may rewrite files or use deletion vectors, depending on features)
  ✓ Schema evolution: ALTER TABLE orders ADD COLUMN delivery_fee DECIMAL
  ✓ Concurrent writes: optimistic concurrency control, conflict detection
  ✓ Table history: retained operations, subject to configuration and cleanup
  Transaction scope and interoperability depend on the engine and catalog;
  table history is not a permanent audit system or a substitute for backups.`}</CodeBox>

        <TryThis>
          If you have access to a Delta or Iceberg table, check its retention
          configuration — Delta's file and log retention, or Iceberg's snapshot
          expiration policy. Account for the longest reader or writer, streaming
          lag, recovery needs and retained snapshots before cleanup. This lesson's
          Error Library illustrates what can happen when retention is too short.
        </TryThis>

        <SubTitle>The three table formats — Delta Lake, Iceberg, Hudi</SubTitle>

        <Para>
          All three address common table-management problems, including snapshots
          and schema changes, but their metadata, transaction semantics, engine
          support and available operations differ by version and configuration.
        </Para>

        <CompareTable
          headers={[
            { label: 'Feature' },
            { label: 'Delta Lake', color: '#00add4' },
            { label: 'Apache Iceberg', color: '#2672a0' },
            { label: 'Apache Hudi', color: '#f97316' },
          ]}
          keys={['feature', 'delta', 'iceberg', 'hudi']}
          rows={[
            { feature: 'Created by', delta: 'Databricks (2019)', iceberg: 'Netflix → Apache (2018)', hudi: 'Uber → Apache (2019)' },
            { feature: 'Metadata format', delta: 'JSON transaction log in _delta_log/', iceberg: 'Metadata JSON tree + manifest files', hudi: 'Timeline + .hoodie metadata directory' },
            { feature: 'Primary strength', delta: 'Strong Spark ecosystem; supported by additional engines', iceberg: 'Multi-engine ecosystem; supported operations differ by integration', hudi: 'Supports incremental processing and upsert-oriented workloads' },
            { feature: 'Time travel', delta: 'Version or timestamp when required history remains', iceberg: 'Available retained snapshots, depending on engine', hudi: 'Commit timeline and supported query modes, depending on version' },
            { feature: 'Schema evolution', delta: '✓ Add columns, drop columns, rename (with config)', iceberg: '✓ Full evolution with hidden partitioning', hudi: '✓ Add columns, evolve types' },
            { feature: 'Partition evolution', delta: 'Depends on operation and engine; verify rewrite requirements', iceberg: 'Partition specs can evolve without rewriting all existing data', hudi: 'Check the deployed version and engine for supported changes' },
            { feature: 'Example engines', delta: 'Spark, Databricks, Trino and other integrations', iceberg: 'Spark, Flink, Trino and cloud integrations', hudi: 'Spark, Flink, Hive and other integrations' },
            { feature: 'Choose when', delta: 'Features and engine support match the workload', iceberg: 'Multi-engine needs and tested compatibility fit', hudi: 'Incremental and upsert features fit the workload' },
          ]}
        />

        <SubTitle>The separation of compute and storage — the lakehouse advantage</SubTitle>

        <Para>
          Traditional data warehouses bundled compute and storage together — if you
          needed more storage, you also paid for more compute, and vice versa. This
          coupling was economically wasteful: most data is rarely queried, so paying
          for always-on compute to sit next to cold storage made little sense.
        </Para>

        <Para>
          Many lakehouses separate compute from object storage; many cloud warehouses
          do too. An assumed $0.023/GB-month covers only an illustrative storage
          rate. Clusters may continue running when idle, depending on configuration;
          include compute, requests, maintenance, networking, licenses and operations.
        </Para>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 24 }}>
          <div style={{
            background: 'var(--surface)', border: '1px solid rgba(249,115,22,0.2)',
            borderRadius: 10, padding: '16px 18px',
          }}>
            <div style={{
              fontSize: 11, fontWeight: 700, color: '#f97316',
              fontFamily: 'var(--font-mono)', letterSpacing: '.1em',
              textTransform: 'uppercase', marginBottom: 10,
            }}>Lakehouse strengths</div>
            {[
              'Object storage with transactional table capabilities',
              'Transactions for supported engines and operations',
              'Row-level updates and deletes with appropriate support',
              'Time travel while required metadata and data are retained',
              'Some schema evolution can avoid full rewrites, depending on format and engine',
              'Open formats can improve portability; test engine compatibility',
              'Supports ML training (Spark direct access) and SQL (warehouse)',
            ].map((s, i) => (
              <div key={i} style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.7, marginBottom: 3 }}>
                ✓ {s}
              </div>
            ))}
          </div>
          <div style={{
            background: 'var(--surface)', border: '1px solid rgba(255,71,87,0.2)',
            borderRadius: 10, padding: '16px 18px',
          }}>
            <div style={{
              fontSize: 11, fontWeight: 700, color: '#ff4757',
              fontFamily: 'var(--font-mono)', letterSpacing: '.1em',
              textTransform: 'uppercase', marginBottom: 10,
            }}>Lakehouse weaknesses</div>
            {[
              'Setup and operating complexity depend on the platform and team',
              'Compaction and cleanup may be needed; operations differ by format',
              'Small files can degrade performance; measure and manage them',
              'SQL performance depends on workload, engine and configuration',
              'Some features and BI integrations differ between engines',
              'Requires understanding of Spark or another compute engine',
            ].map((s, i) => (
              <div key={i} style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.7, marginBottom: 3 }}>
                ✗ {s}
              </div>
            ))}
          </div>
        </div>
      </section>

      <Divider />

      {/* ── Part 05 — Full Comparison ─────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 05 — Direct Comparison" />
        <SectionTitle>Warehouse vs Lake vs Lakehouse — Every Dimension</SectionTitle>

        <CompareTable
          headers={[
            { label: 'Dimension' },
            { label: 'Data Warehouse', color: '#00e676' },
            { label: 'Data Lake', color: '#7b61ff' },
            { label: 'Lakehouse', color: '#f97316' },
          ]}
          keys={['dim', 'warehouse', 'lake', 'lakehouse']}
          rows={[
            { dim: 'Storage cost', warehouse: 'Product, region, compression and contract dependent', lake: 'Object-storage tier and usage dependent', lakehouse: 'Object storage plus metadata, compute and maintenance' },
            { dim: 'Schema approach', warehouse: 'Typed tables; some products also support semi-structured and external data', lake: 'Raw or curated; schema-on-read and validation can coexist', lakehouse: 'Table schema and evolution depend on format and engine' },
            { dim: 'Data types accepted', warehouse: 'Structured and, in many products, semi-structured or external data', lake: 'Structured, semi-structured and unstructured objects', lakehouse: 'Tables plus other object data; feature support varies' },
            { dim: 'ACID transactions', warehouse: 'Supported scope and isolation vary by product', lake: 'Plain objects do not provide multi-file table transactions', lakehouse: 'Table transactions for compatible operations and engines' },
            { dim: 'Row-level updates', warehouse: 'Often supports UPDATE/DELETE; behavior varies', lake: 'Object replacement or a coordinated rewrite can implement changes', lakehouse: 'Supported operations may rewrite files or use delete metadata' },
            { dim: 'Time travel', warehouse: 'Depends on product and retention', lake: 'Object versioning may retain objects, not a table snapshot', lakehouse: 'Retained snapshots and metadata, subject to cleanup' },
            { dim: 'SQL performance', warehouse: 'Depends on data, query and compute configuration', lake: 'Depends on file layout, catalog and query engine', lakehouse: 'Depends on engine, metadata, data layout and workload' },
            { dim: 'ML / Spark access', warehouse: 'Connectors, exports or product integrations', lake: 'File access subject to permissions and layout', lakehouse: 'Compatible table-format readers and engines' },
            { dim: 'Governance', warehouse: 'Controls depend on product and configuration', lake: 'Catalogues, policies and validation must be configured', lakehouse: 'Table metadata plus catalog, policies and operating practices' },
            { dim: 'Maintenance', warehouse: 'Managed services reduce some tasks; tuning and monitoring remain', lake: 'Lifecycle, organization, quality and permissions', lakehouse: 'May require compaction, snapshot retention and cleanup' },
            { dim: 'Vendor lock-in', warehouse: 'Depends on integrations, features and exit plan', lake: 'File formats, cloud services and transfer costs matter', lakehouse: 'Open formats help; engine features and catalogs still matter' },
            { dim: 'Best for', warehouse: 'Business analytics, BI dashboards, regulated data', lake: 'Raw data archive, ML training data, unstructured data', lakehouse: 'Unified analytics + ML + streaming, modern data platforms' },
          ]}
        />
      </section>

      <Divider />

      {/* ── Part 06 — Modern Architecture ────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 06 — How They Work Together" />
        <SectionTitle>How All Three Coexist in a Modern Data Platform</SectionTitle>

        <Para>
          The choice is not "pick one." Most mature data platforms at top tech
          companies combine several architectural patterns, each serving a different
          purpose. Others deliberately use fewer components. Evaluate the needs
          and operational cost of the combination.
        </Para>

        <SubSubTitle>Which architecture each layer of the platform uses, and why</SubSubTitle>
        <CodeBox label="Modern data platform — which layer uses which architecture">{`LAYER               ARCHITECTURE    PURPOSE
─────────────────────────────────────────────────────────────────────
Landing Zone        Data Lake        Raw files in S3/ADLS exactly
(object storage)                     as received — any format,
                                     no schema enforcement,
                                     retention defined by policy

Bronze Layer        Data Lake        Parquet files, date-partitioned,
(object storage     (organised)      metadata added. Still no ACID
+ Parquet)                           but organised for query efficiency

Silver Layer        Lakehouse        Delta Lake / Iceberg tables.
(object storage     (Delta/Iceberg)  ACID transactions, schema
+ table format)                      enforced, row-level deletes,
                                     time travel enabled.
                                     Cleaned and conformed data.

Gold Layer          Lakehouse +      Delta tables for Spark consumers
(object storage     Warehouse        Snowflake/BigQuery tables for
+ warehouse)                         SQL/BI consumers.
                                     Same data, two serving layers.

ML Feature Store    Lakehouse        Delta tables with low-latency
(object storage)                     access for model training.
                                     Versioned features for reproducibility.

Unstructured Data   Pure Data Lake   Images, audio, PDFs in S3.
(object storage)                     No table format — just organised
                                     object storage with metadata table
                                     tracking what exists.`}</CodeBox>

        <SubSubTitle>All three architectures in one illustrative end-to-end pipeline</SubSubTitle>
        <CodeBox label="Illustrative pipeline touching all three architectures">{`HYPOTHETICAL EXAMPLE — not a claim about DoorDash's current architecture:
  Raw Kafka events (JSON) → S3 landing zone (data lake)
  Landing → Bronze Parquet (data lake, organised)
  Bronze → Silver Delta tables (lakehouse, ACID, deduplicated)
  Silver → Gold Delta tables (lakehouse, aggregated)
  Gold → Snowflake (warehouse, SQL for analysts, Power BI)
  Gold → Spark ML jobs (lakehouse, model training)
  Product images → S3 (pure lake, ML model reads directly)`}</CodeBox>

        <SubTitle>When to use just a warehouse (no lake needed)</SubTitle>

        <Para>
          Not every company needs a data lake or lakehouse. A Series A startup with
          structured data from a few PostgreSQL tables, a Salesforce CRM, and a
          payment processor might not need a separate lake and Spark cluster. A
          pipeline into a managed warehouse with dbt transformations is one
          reasonable option; assess recovery, cost, skills and requirements.
        </Para>

        <Para>
          The trigger points for adding a lake or lakehouse layer: data volume exceeds
          an agreed cost or operational budget, ML teams need a different file-access
          pattern, retention requirements differ, or additional data types and
          engines are useful. No single data-volume threshold determines the answer.
        </Para>

        <SubTitle>The modern warehouse — blurring the line</SubTitle>

        <Para>
          Modern cloud warehouses (Snowflake, BigQuery, Redshift Spectrum) have
          been adding data lake features. Snowflake can query external S3 files
          directly. BigQuery supports external tables over GCS. Redshift Spectrum
          queries S3 Parquet directly, using its own separate, AWS-managed
          compute fleet — it does not route through Amazon Athena, which is a
          distinct, unrelated query service. Spectrum and Athena are independent
          services that happen to share the same AWS Glue Data Catalog for table
          metadata. Simultaneously, the lakehouse (Databricks SQL) has been
          adding warehouse-quality SQL performance. The boundary between
          warehouse and lakehouse is blurring — both are converging on the same
          goal: cheap lake storage with warehouse-quality SQL.
        </Para>
      </section>

      <Divider />

      {/* ── Part 07 — Choosing Guide ──────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 07 — The Choice Guide" />
        <SectionTitle>How to Choose the Right Architecture for Your Company</SectionTitle>

        <SubSubTitle>Small structured-data teams, and growth-stage teams with mixed data</SubSubTitle>
        <CodeBox label="Decision framework, situations 1 and 2 — small teams and growth-stage teams">{`SITUATION 1: Small to mid-size company, mostly structured data
  Team:    1–3 data engineers, 2–5 analysts
  Data:    PostgreSQL, a few SaaS APIs, payment processor
  Volume:  < 500 GB total
  Option:  WAREHOUSE ONLY (Snowflake or BigQuery)
    → Use a suitable ingestion tool, then transform in the warehouse with dbt
    → No lake needed — volume is manageable
    → Analysts use SQL directly, BI tools connect to warehouse
    → Simple, fast to build, low maintenance

SITUATION 2: Growth stage company, mixed structured + semi-structured
  Team:    3–8 data engineers
  Data:    PostgreSQL, MongoDB, Kafka events, vendor files
  Volume:  500 GB – 10 TB
  Option:  LAKE + WAREHOUSE (a possible layered architecture)
    → Bronze: raw Parquet in S3, preserves all data cheaply
    → Silver/Gold: dbt transformations into Snowflake
    → Analysts query Snowflake, raw lake is for reprocessing
    → Add Delta Lake when update/delete requirements emerge`}</CodeBox>

        <SubSubTitle>Scale companies with ML/streaming, and regulated industries</SubSubTitle>
        <CodeBox label="Decision framework, situations 3 and 4 — scale companies and regulated industries">{`SITUATION 3: Scale company, ML platform, streaming data
  Team:    10+ data engineers, ML team, analytics team
  Data:    Multiple DBs, Kafka, IoT, unstructured content
  Volume:  10 TB – PB scale
  Option:  LAKEHOUSE (Delta Lake or Iceberg)
    → Landing zone: raw files in S3/ADLS
    → Bronze: Parquet with date partitioning
    → Silver: Delta/Iceberg tables (ACID, time travel)
    → Gold: Delta/Iceberg + Snowflake serving layer
    → ML: Spark reads directly from Delta tables
    → Analysts: Snowflake or Databricks SQL

SITUATION 4: Regulated industry (banking, healthcare, insurance)
  Requirements: full audit trail, GDPR compliance, data lineage
  Options: WAREHOUSE or LAKEHOUSE with suitable governance controls
    → Warehouses (Snowflake) have mature governance features
    → Lakehouse (Databricks + Unity Catalog) for scale + governance
    → Time travel in both enables point-in-time audit queries
    → Row-level security and column-level masking are distinct controls
    → Retention, deletion, auditing and legal review remain necessary`}</CodeBox>

        <TryThis>
          Match your own team against the four situations above — team size, data
          sources, and volume. If your current architecture doesn't match the
          situation you're actually in, investigate the reasons rather than treating
          these example thresholds as rules.
        </TryThis>
      </section>

      <Divider />

      {/* ── Misconceptions ────────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="myth">
        <SectionTag text="// Misconceptions" />
        <SectionTitle>Five Misconceptions About Warehouses, Lakes, and Lakehouses</SectionTitle>

        {[
          {
            wrong: '"A data lake is basically a free-for-all dumping ground — storage is cheap, so it doesn\'t matter"',
            right: 'Keeping data without ownership, validation, retention or discovery can create a swamp. A lake can be governed; the necessary controls must be designed and operated.',
          },
          {
            wrong: '"The lakehouse replaces the need for a data warehouse entirely"',
            right: 'A lakehouse can coexist with a warehouse, or a team may choose one architecture. The choice depends on workload, interoperability, operating capacity, governance and cost.',
          },
          {
            wrong: '"Delta Lake and Iceberg give you time travel, so you never have to worry about losing old data to cleanup jobs"',
            right: 'This lesson\'s Error Library shows two separate incidents from the opposite assumption — Delta VACUUM deleting files an active job was still reading, and Iceberg expire_snapshots removing a snapshot a downstream pipeline needed. Retention is finite and must be configured deliberately, not assumed safe by default.',
          },
          {
            wrong: '"Schema-on-read means you never have to think about schema"',
            right: 'Deferring some interpretation until read time does not remove the need for contracts, validation and compatibility checks throughout ingestion and consumption.',
          },
          {
            wrong: '"Since object storage is so cheap, moving everything out of the warehouse into the lake is a straightforward cost win"',
            right: 'The tiered-storage example in Interview Prep Q5 is hypothetical. Compare total storage, compute, access, transfer, maintenance and migration costs with freshness and performance requirements.',
          },
        ].map((item, i) => (
          <div key={i} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '20px 24px', marginBottom: 16 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--red)', marginBottom: 8, fontFamily: 'var(--font-mono)' }}>✕ &quot;{item.wrong}&quot;</div>
            <div style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.7 }}>{item.right}</div>
          </div>
        ))}
      </section>

      <Divider />

      {/* ── Part 08 — Real World ─────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="story">
        <SectionTag text="// Part 08 — Real World" />
        <div style={{
          fontSize: 10, fontWeight: 700, letterSpacing: '.12em',
          textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 12,
          fontFamily: 'var(--font-mono)',
        }}>
          💼 What This Looks Like at Work
        </div>
        <SectionTitle>Migrating From a Warehouse-Only Architecture to a Lakehouse</SectionTitle>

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
            Hypothetical Scenario — D2C Startup · Series C · Growing Data Needs
          </div>

          <Para>
            A D2C fashion startup raised its Series C in 2024. They have 2 million
            active customers, 800,000 orders per month, and a data platform built two
            years ago as a simple Snowflake warehouse. Their data engineers run five
            ingestion pipelines that load data from PostgreSQL and Shopify into Snowflake,
            with dbt transformations.
            It works. But three new requirements have arrived simultaneously that
            the team wants to evaluate. The figures below are illustrative assumptions,
            not an actual company, vendor price, or benchmark.
          </Para>

          <Para>
            <strong>Requirement 1 — ML team needs training data:</strong> The ML team
            wants to train a recommendation model on 18 months of user behaviour events
            (200 million rows of click and purchase events). Loading all of this into
            Snowflake for ML training is assumed to cost $800/month in compute.
            The team wants to compare direct file access, including its own compute
            and operating costs, with existing warehouse integrations.
          </Para>

          <Para>
            <strong>Requirement 2 — GDPR deletion requests:</strong> European
            customers are submitting data deletion requests. Deleting a customer from
            Snowflake is straightforward. But the raw PostgreSQL CDC events and Shopify
            export files in S3 still contain their data. The team needs a reviewed
            process covering relevant copies, retention and deletion mechanisms,
            rather than treating one table operation as complete compliance.
          </Para>

          <Para>
            <strong>Requirement 3 — Raw data preservation:</strong> A business
            intelligence query found that Snowflake's computed metrics do not match
            the raw source data for a period six months ago. Someone ran a data
            migration that corrupted three weeks of order metrics. They need to
            reprocess from raw. For the affected historical period, those raw
            records were not preserved; the newer CDC and export files in S3
            do not necessarily recover the missing six-month-old inputs.
          </Para>

          <Para>
            <strong>Your migration plan:</strong> Add a lakehouse layer below the
            existing Snowflake warehouse without disrupting what already works.
          </Para>

          <Para>
            Step 1: land selected raw data from future pipeline runs into S3,
            preserving the source representation where replay requires it and
            using Parquet for suitable analytical copies, subject to privacy
            and retention policy.
            Suppose the landing zone's storage-only cost is $8/month; validate
            retained volume, rates, requests and lifecycle costs for the actual system.
          </Para>

          <Para>
            Step 2: convert the S3 raw layer to Delta Lake tables. GDPR deletion
            requests may include a Delta DELETE for the relevant table. Physical
            deletion can require further maintenance, and historical snapshots,
            raw copies, backups and other systems must be addressed in the approved
            process. A DELETE statement alone is not a compliance determination.
          </Para>

          <Para>
            Step 3: expose the Delta Lake Silver tables to the ML team via
            Databricks. They read training data directly from Delta files on S3 —
            potentially reducing Snowflake compute usage. Databricks compute,
            storage access and model training still cost money; measure the total.
          </Para>

          <Para>
            <strong>The intended result:</strong> address the three requirements
            without replacing the existing Snowflake warehouse, subject to validation.
            Analysts can still use Snowflake for SQL, while the ML team can evaluate
            Databricks against Delta. Operations need to test the deletion process.
            Preserving selected raw data helps future reprocessing but does not restore
            the missing historical inputs. An $80/month additional-cost target is only an unverified
            assumption: include production compute, storage, requests, maintenance,
            networking and licenses before estimating the actual bill.
          </Para>

          <Para>
            This is one possible adoption pattern: add lake and lakehouse layers
            alongside a warehouse after validating their benefits and costs.
          </Para>
        </div>
      </section>

      <Divider />

      {/* ── Part 09 — Interview Prep ─────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="prep">
        <SectionTag text="// Part 09 — Interview Prep" />
        <SectionTitle>5 Interview Questions — With Complete Answers</SectionTitle>

        {[
          {
            q: 'Q1. What is the difference between a data lake and a data warehouse? When would you use each?',
            a: `A data warehouse is an analytical system commonly used for integrated, modelled data and SQL. Columnar storage can help aggregation queries read only relevant columns, and analysts commonly connect BI tools to curated business data. Many products support semi-structured values or external files as well as typed tables. Schema enforcement, governance, performance and cost depend on the product and implementation.

A data lake often uses object storage such as S3, ADLS or GCS for structured, semi-structured and unstructured data, including CSV, JSON, Parquet, images, audio and logs. Some schema may be applied on read, but validation and governance can also be applied earlier. Plain files need coordination for multi-file transactions. Compare total costs rather than assuming a 10–50× saving.

I would consider a warehouse alone when a manageable set of known sources primarily serves SQL analysts and BI tools. A lake may be useful for governed raw-data retention and reprocessing, different access patterns, additional engines, unstructured assets or ML file access. Neither row count nor data size alone determines the right architecture.`,
          },
          {
            q: 'Q2. What is a data swamp and how do you prevent one?',
            a: `A data swamp is a data lake that has become unusable — full of data that nobody can find, understand, or trust. The term captures the state where the original promise of the lake (store everything, query flexibly) has been defeated by poor governance and organisation.

The signs of a data swamp: analysts cannot find the right dataset without asking a data engineer, nobody knows if a dataset is current or stale, the same data exists in multiple inconsistent versions across different directories, schema documentation does not exist, query results are inconsistent between runs, and GDPR deletion requests take days or weeks because nobody knows which files contain a given customer's data.

Prevention requires a coordinated operating model. First, use appropriate formats: retaining original JSON or CSV may be important for replay, while compressed, self-describing Parquet can be useful for analytical reads. Validate formats, schemas and source fidelity.

Second, choose file layout and partitioning from measured access patterns. A date=2026-03-17/ path can support pruning for suitable queries, but unnecessary or overly granular partitions can create small-file problems.

Third, a data catalogue: every dataset in the lake must be registered in a catalogue (AWS Glue Data Catalog, Apache Atlas, Databricks Unity Catalog) with schema definition, owner, freshness expectations, and description. Undocumented datasets become orphaned quickly.

Fourth, consider a table format such as Delta Lake or Iceberg for supported transactional tables and snapshots. It complements, rather than replaces, ownership, access control, quality checks, retention and lineage.`,
          },
          {
            q: 'Q3. What problem does the lakehouse architecture solve that neither the warehouse nor the lake solves alone?',
            a: `Warehouses and lakes have different design priorities, with overlapping capabilities. A lakehouse can combine object storage with transactional table formats and multiple analytical engines, but it does not eliminate every trade-off.

Potential warehouse trade-offs include service costs, data movement, feature portability and workload-specific access patterns. Modern warehouse products can also support semi-structured and external data.

Plain lake files need an explicit publication protocol for multi-file consistency; they can be governed and validated, but those controls require design and operation.

Compatible table formats and engines can provide table transactions, row-level changes, schema evolution and retained snapshots on object storage. SQL engines and Spark can serve different workloads through supported integrations. Capabilities and interoperability vary; a reader must understand the table metadata rather than treating every Parquet file in a directory as live data.

Compare representative SQL and ML workloads, maintenance effort, total costs, access controls and recovery. No architecture automatically guarantees performance, legal compliance or lower cost.`,
          },
          {
            q: 'Q4. How does time travel work in a lakehouse and when is it useful for data engineering?',
            a: `Time travel allows a compatible reader to query an available retained table snapshot by version, snapshot ID or timestamp. Delta's transaction log and Iceberg's snapshot metadata identify the files in a table state. The metadata and referenced data files must still exist.

In a compatible Delta SQL engine: SELECT * FROM orders VERSION AS OF 47 reads an available version, and TIMESTAMP AS OF '2026-03-01' selects by timestamp. Iceberg time-travel syntax depends on the engine; consult its integration documentation. Delta documents a default seven-day threshold for obsolete data files when VACUUM runs and a separate 30-day log-retention default. Actual history availability depends on both settings and maintenance.

Consider four applications. For debugging, compare a table before and after a faulty pipeline run, including row counts and affected keys. For reprocessing, assess whether a retained snapshot can support a controlled restore and rerun; check dependencies and validate the resulting table before publishing. For dimensional history, snapshots can help investigate a change, but they do not automatically model SCD Type 2 effective dates or late-arriving corrections. For an audit, an available snapshot may provide evidence of a past table state, but it does not by itself establish complete business-event history, required retention, access controls or legal compliance.

Snapshots can expire and commit time is not necessarily business effective time. Maintain tested backups, explicit historical models and an audit and retention policy where the workload requires them.`,
          },
          {
            q: 'Q5. A company stores 60 TB of data in Snowflake and pays $2,400/month. The CTO asks if this can be reduced without losing analytical capability. What do you recommend?',
            a: `This is a hypothetical cost optimisation exercise, not a quote or a benchmark. Assume 60 TB costs $2,400/month, or $40/TB-month, in the existing system. Assume object storage costs $23/TB-month and archive storage $4/TB-month. Rates, region, compression and units must be checked for a real deployment; use decimal TB consistently in this illustration.

The question is: how much of that 60 TB needs to be in Snowflake, and how much could move to cheaper object storage without losing analytical capability?

My recommendation: implement a tiered storage architecture with three categories.

First, measure which data is actively queried. For this example, assume 12 TB remains in Snowflake, potentially including frequently queried Gold aggregations and recent Silver data. The often-cited 20%/80% split and a 90-day hot window are not universal workload statistics.

Second, assume 42 TB of historical data moves to object storage for reprocessing or compatible analytical access. Verify the selected engine's table-format integration, permissions, freshness and query behavior; reading Parquet directly does not necessarily preserve Delta table semantics.

Third, assume 6 TB of archive data, such as selected raw landing files for recovery or reprocessing, uses a storage tier priced at $4/TB-month for this calculation. Check real storage-class retrieval, minimum-duration and request charges before choosing it.

Storage-only arithmetic: 12 × $40 = $480; 42 × $23 = $966; 6 × $4 = $24. Total $1,470/month, or $930 (38.75%) less than $2,400 under these assumptions. This is not a total-cost or performance guarantee: include migration, compute, requests, transfers, retained copies, metadata, maintenance and comparable compressed sizes, then test access and recovery.`,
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
            q: 'Running VACUUM (or Iceberg\'s expire_snapshots) with a short or disabled retention window',
            a: 'The Error Library illustrates a Delta VACUUM removing files an active reader needs and an Iceberg snapshot expiring while a pipeline references it. Account for the longest readers and writers, streaming lag, recovery needs and retention policy before changing maintenance settings.',
          },
          {
            q: 'Writing to a plain S3 data lake with no table format and assuming a completed pipeline run wrote everything it should have',
            a: 'A failed multi-file write can expose an incomplete batch unless publication is coordinated. A compatible table format or a validated manifest-based protocol can help; row counts are useful but alone do not prove completeness or correctness.',
          },
          {
            q: 'Running two Spark jobs against the same Delta table at the same time without checking whether their writes could conflict',
            a: 'Optimistic concurrency control can reject conflicting commits. Check the actual operation, engine and isolation rules; serializing or separating workloads may reduce conflicts, but partitioning alone is not a universal guarantee.',
          },
          {
            q: 'Querying a large Snowflake table repeatedly without checking pruning, query patterns and warehouse usage',
            a: 'A large scan can motivate checking Snowflake query profiles and pruning, but automatic micro-partition metadata exists without a clustering key. Clustering has its own cost; assess workload and billing rather than treating bytes scanned as a direct per-query charge.',
          },
          {
            q: 'Treating "storage is cheap" as a reason to skip tiering — leaving cold, rarely-queried data in the warehouse indefinitely',
            a: 'Interview Prep Q5 uses hypothetical rates to compare tiers. Weigh storage savings against compute, retrieval, migration, access patterns, governance and retained-copy requirements before moving data.',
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
            error: `DeltaAnalysisException: Cannot perform MERGE INTO on table because the destination has concurrent writes — transaction conflict detected`,
            cause: 'Two Spark jobs tried to write to the same Delta table at the same time and their changes conflicted. Delta Lake uses optimistic concurrency control — both jobs read the table state, computed their changes, and then attempted to commit. The second commit detected that the table had changed since it read its snapshot and refused to write, preventing data corruption.',
            fix: 'Inspect the specific operation and isolation rules. Retry safely when the operation is idempotent, coordinate or serialize conflicting jobs, and consider separating write ranges where supported. Partitioning can reduce conflicts but does not eliminate all of them.',
          },
          {
            error: `Illustrative Snowflake alert: a query scanned 4.2 TB; investigate warehouse usage and pruning`,
            cause: 'A broad or poorly selective query can read many micro-partitions. Snowflake maintains micro-partition metadata even without an explicit clustering key. A 4.2 TB scan alone does not establish a cost of 847 credits or $1,694.',
            fix: 'Inspect the query profile, actual filters and pruning, warehouse size and runtime, and relevant billing records. Consider query changes, pre-aggregation or clustering only after measuring the workload and automatic-clustering cost.',
          },
          {
            error: `Delta Lake: VACUUM removed files that an active Spark job was reading — FileNotFoundException on part-00147.parquet`,
            cause: 'A VACUUM command was run with the retention threshold set too low (or to 0), and it deleted Parquet files that belong to an earlier table version. A concurrent Spark job that had taken a snapshot of that earlier version was still reading those files when VACUUM deleted them.',
            fix: 'Delta documents a default seven-day data-file retention threshold, not a universal safety guarantee. Choose retention longer than the longest relevant readers and writers and maximum streaming lag, accounting for recovery and policy. Coordinate maintenance and inspect active jobs; do not disable the retention safety check or use zero retention as a routine production shortcut.',
          },
          {
            error: `S3 data lake: query returned 12.4M rows but pipeline originally wrote 14.8M rows — 2.4M rows silently missing`,
            cause: 'In this scenario, a pipeline writing plain Parquet files failed partway through and left an incomplete directory visible. A query engine reading the directory alone cannot infer the intended batch without a separate publication or validation protocol.',
            fix: 'Investigate the affected batch and recover using the approved replay procedure. A compatible transactional table format or a validated publish manifest can prevent readers from treating an incomplete batch as committed. Check counts, keys, expected partitions and source reconciliation; a 1% threshold may hide material errors.',
          },
          {
            error: `Iceberg table: snapshot expired — cannot read table at version requested because snapshot 1710432000 has been removed by expire_snapshots`,
            cause: 'An Iceberg maintenance job expired a snapshot that a downstream pipeline needed for time travel or incremental processing. Expiration can also remove data files no longer needed by retained snapshots.',
            fix: 'Coordinate expiration with readers, writers, streaming lag, recovery and retention policies. For example, Spark Iceberg syntax can include CALL catalog.system.expire_snapshots(table => \'db.orders\', older_than => TIMESTAMP \'2026-02-01 00:00:00\', retain_last => 10). This is an absolute cutoff, not automatically 30 days: do not run it without assessing the actual table and retention policy. Snapshot references also affect what is retained. Protect the snapshot for the whole job, not just at startup, and check version-specific maintenance documentation.',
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

      <DEWorkshop title="Separate storage, table metadata and query execution"
        objective="Evaluate a warehouse, lake or lakehouse by the capabilities the workload actually needs."
        prerequisites="File formats, database internals and SQL versus NoSQL.">
        <p>A team says, “We already have Parquet in object storage, so we have a lakehouse.” Ask what coordinates concurrent writes, identifies committed files and defines a consistent snapshot. A file format answers how one file is encoded; a table format and catalog answer how files form a table; an engine executes queries.</p>
        <WorkshopCode>{`Layer             Example responsibility                 Failure to test
Object storage    Durable objects and access controls     Partial or missing uploads
File format       Columns, types, encoding, statistics    Incompatible reader/schema
Table metadata    Snapshots, commits, schema evolution    Conflicting concurrent writers
Catalog           Table discovery and metadata pointers   Wrong permissions or stale location
Query engine      Planning, joins, aggregation            Full scan or memory pressure
Serving model     Trusted metrics and usable datasets     Wrong grain or stale result`}</WorkshopCode>
        <p>A managed warehouse may package several layers together. A lakehouse can expose them separately. Neither name guarantees lower cost or identical interoperability across engines. Test the exact operation you need, such as updates, deletes, snapshot reads or schema changes, with the selected engine and version.</p>
        <h3>Practice: pick for a constrained team</h3>
        <p>Choose a design for 30 GB of daily tabular data, six analysts, hourly reports and two engineers. Then explain what changes if the organization adds 20 TB of image data for model training.</p>
        <WorkshopAnswer>
          <p>A managed warehouse with incremental loading and tested marts can be a reasonable starting point for the first workload. Keep a measured recovery and cost plan. Large binary assets may live in object storage with a governed metadata table while tabular reporting stays in the warehouse. A new workload need not force migration of every existing table.</p>
          <p>Completion evidence: describe ownership of commits, catalog access, data deletion, cost attribution and restore. Show a proof-of-concept query and recovery test rather than relying on an architecture label.</p>
        </WorkshopAnswer>
        <h3>Practice: reason about retained snapshots</h3>
        <p>Use this small conceptual model, not an actual cleanup command. Which files can be removed after snapshot 1 expires, assuming no other references or retention obligations?</p>
        <WorkshopCode>{`Snapshot 1 references: A, B
Snapshot 2 references: B, C
Retained snapshot:     2
Existing files:        A, B, C`}</WorkshopCode>
        <WorkshopAnswer>
          <p>Only A is no longer referenced by the retained snapshot. B and C are still needed. If a reader still needs snapshot 1, expiring it may break that reader; protect it for the duration of the job. Real maintenance must also consider other snapshots, references, concurrent writes, retention policies and format-specific rules.</p>
        </WorkshopAnswer>
        <p>References: <a href="https://docs.delta.io/latest/concurrency-control.html">Delta concurrency control</a>, <a href="https://iceberg.apache.org/docs/latest/reliability/">Iceberg reliability</a>, <a href="https://hudi.apache.org/docs/concurrency_control/">Hudi concurrency control</a>, <a href="https://docs.snowflake.com/en/sql-reference/constraints-overview">Snowflake constraints</a>, and <a href="https://docs.aws.amazon.com/redshift/latest/dg/c-using-spectrum.html">Redshift Spectrum</a>. Continue with <a href="/learn/data-engineering/lakehouse-architecture">lakehouse transactions and snapshots</a> and <a href="/learn/data-engineering/warehouse-concepts">warehouse execution</a>.</p>
      </DEWorkshop>

      <KeyTakeaways items={[
        'A data warehouse is an analytical system commonly used for modelled data and SQL. Modern products can also support semi-structured values or external files; governance, schema enforcement, performance and costs vary by implementation.',
        'A data lake often stores varied raw and processed data on object storage such as S3, ADLS or GCS. Plain files need coordination for multi-file transactions, and a lake still needs ownership, quality checks, security and retention.',
        'A data swamp is difficult to discover, understand or trust. Cataloguing, ownership, validation and access controls help; suitable file formats, partitioning and table formats may also help depending on the workload.',
        'A lakehouse combines lake storage with analytical table capabilities. Delta Lake, Iceberg and Hudi have different metadata designs and supported operations; transactional scope, governance and total costs depend on the implementation.',
        'Delta Lake tracks table changes using a transaction log alongside data files. Compatible readers use committed snapshots. Historical reads require retained metadata and data; delete behavior depends on the implementation and enabled features.',
        'Compare Delta Lake, Iceberg and Hudi against the actual engines, versions, write patterns, maintenance needs and interoperability requirements rather than assuming one is universally best for a particular workload.',
        'Some platforms combine raw lake storage, transactional Silver/Gold tables and warehouse serving. Choose and operate each layer for a concrete purpose; not every platform requires all three.',
        'Time travel can help compare snapshots and investigate pipeline failures while the required history remains available. It is not a replacement for business-effective SCD history, audit controls or tested backups.',
        'A warehouse, a lakehouse or a combination may be appropriate depending on workloads, team capacity, data types, security, recovery and total cost. Evaluate actual requirements instead of deciding by company size alone.',
        'For a legacy CSV lake, evaluate columnar formats, partitioning and a transactional table format against real queries. Measure migration and operational costs, verify downstream compatibility, and plan deletion across relevant copies; no fixed speedup, saving or legal compliance is guaranteed.',
      ]} />


      {/* ── Next Module CTA ──────────────────────────────────────────────── */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '24px', marginTop: 40 }}>
        <p style={{ fontSize: 10, color: 'var(--muted)', letterSpacing: '.12em', textTransform: 'uppercase', fontFamily: 'var(--font-mono)', fontWeight: 700, margin: '0 0 10px' }}>
          What comes next
        </p>
        <p style={{ fontSize: 15, color: 'var(--text)', lineHeight: 1.85, margin: '0 0 20px' }}>
          Lesson 12 covers the building blocks of every database — schemas, tables, primary keys, foreign keys, and indexes — at the depth that separates engineers who can design from engineers who can only query.
        </p>
        <Link href="/learn/data-engineering/schemas-tables-keys" style={{ background: '#00e676', color: '#000', padding: '11px 24px', borderRadius: 7, fontWeight: 700, fontSize: 13, textDecoration: 'none', display: 'inline-block' }}>
          Lesson 12 → Schemas, Tables, Keys and Indexes
        </Link>
      </div>
    </LearnLayout>
  )
}
