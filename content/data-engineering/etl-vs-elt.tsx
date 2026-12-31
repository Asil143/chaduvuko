import type { Metadata } from 'next'
import { LearnLayout } from '@/components/content/LearnLayout'
import Link from 'next/link'
import { Callout } from '@/components/content/Callout'
import { KeyTakeaways } from '@/components/content/KeyTakeaways'
import { DEWorkshop, WorkshopCode, WorkshopAnswer } from '@/components/content/DEWorkshop'

export const metadata: Metadata = {
  title: 'ETL vs ELT — History, Difference, When to Use Each — Data Engineering | Chaduvuko',
  description:
    'Why ETL was common, how cloud platforms enabled ELT, the technical differences between them, and how to choose a pattern for each workload.',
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

export default function ETLvsELTModule() {
  return (
    <LearnLayout
      title="ETL vs ELT — History, Difference, When to Use Each"
      description="Why ETL was common, how cloud platforms enabled ELT, and how to choose the right pattern for each workload."
      section="Data Engineering — Lesson 25"
      readTime="50 min"
    >

      {/* ── Part 01 — Why This Distinction Matters ───────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 01 — Why This Distinction Still Matters" />
        <SectionTitle>ETL vs ELT — More Than a Letter Swap</SectionTitle>

        <Para>
          The difference between ETL and ELT is not which letters appear in what
          order. It is a fundamental difference in where transformation logic lives,
          who can see and change it, what happens to the raw data, how the pipeline
          fails, and what tools are used to build and maintain it. Two teams that
          choose different patterns for the same data problem end up with architectures
          that look and behave completely differently five years later.
        </Para>

        <Para>
          Understanding this distinction deeply matters for three reasons. First, you
          will be asked about it in every data engineering interview. Second, you will
          inherit codebases built on both patterns and need to extend them intelligently.
          Third, you will make the choice yourself for new projects and the decision
          will compound in importance as the platform scales.
        </Para>

        <HighlightBox>
          <div style={{
            fontSize: 14, fontWeight: 800, color: 'var(--text)',
            fontFamily: 'var(--font-display)', marginBottom: 16,
          }}>
            The one-sentence distinction
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
            <div style={{ borderLeft: '3px solid #00e676', paddingLeft: 16 }}>
              <div style={{
                fontSize: 12, fontWeight: 700, color: '#00e676',
                fontFamily: 'var(--font-mono)', letterSpacing: '.1em',
                textTransform: 'uppercase', marginBottom: 6,
              }}>ETL</div>
              <div style={{ fontSize: 14, color: 'var(--text)', lineHeight: 1.7, marginBottom: 6 }}>
                Transform <strong>before</strong> loading — the pipeline shapes and cleans data
                in a processing engine, then writes ready-to-use data to the destination.
              </div>
              <div style={{ fontSize: 12, color: 'var(--muted)', fontStyle: 'italic' }}>
                In this example, the final target receives clean, typed, validated rows; an archive or reject path may hold other data under separate controls.
              </div>
            </div>
            <div style={{ borderLeft: '3px solid #7b61ff', paddingLeft: 16 }}>
              <div style={{
                fontSize: 12, fontWeight: 700, color: '#7b61ff',
                fontFamily: 'var(--font-mono)', letterSpacing: '.1em',
                textTransform: 'uppercase', marginBottom: 6,
              }}>ELT</div>
              <div style={{ fontSize: 14, color: 'var(--text)', lineHeight: 1.7, marginBottom: 6 }}>
                Load <strong>before</strong> transforming — source-faithful data lands in a
                controlled destination layer first, then downstream models transform it.
              </div>
              <div style={{ fontSize: 12, color: 'var(--muted)', fontStyle: 'italic' }}>
                A destination may retain source-faithful and transformed data, subject to
                data contracts, access, retention, cost, and deletion policies.
              </div>
            </div>
          </div>
        </HighlightBox>
      </section>

      <Divider />

      {/* ── Part 02 — History ─────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 02 — History" />
        <SectionTitle>Why ETL Was Common — And What Made ELT Practical</SectionTitle>

        <Para>
          Cost and capacity influenced many early warehouse designs, but ETL was not
          caused by one universal storage constraint. Organizations also used ETL to
          enforce schemas, isolate workloads, control what data entered a warehouse,
          and work within the tools and operating models available at the time. ELT
          became more practical as inexpensive object storage, scalable analytical
          compute, and SQL-based transformation tooling became widely available.
        </Para>

        <SubTitle>The 1990s–2000s: warehouse capacity was costly and tightly managed</SubTitle>

        <SubSubTitle>Why teams often curated data before loading it into a warehouse</SubSubTitle>
        <CodeBox label="Historical pressures — not one universal price or architecture">{`FACTORS THAT MADE WAREHOUSE CAPACITY VALUABLE:

  On-premises warehouse hardware (Teradata, IBM Netezza, Oracle Exadata):
    Capacity, appliances, licenses, support, and expansion carried substantial
    costs, but there was no single per-terabyte price applicable to every system.
    Vendor, configuration, contract, redundancy, and whether costs were capital
    or operating expenses all changed the comparison.

  COMMON DESIGN RESPONSE:
    Warehouse capacity was planned and governed carefully.
    Teams often loaded curated, structured data instead of every source record.
    Some organizations kept extracts or archives outside the warehouse; others
    retained raw data when audit, recovery, or business requirements justified it.

  ETL WAS ONE PRACTICAL PATTERN:
    Extract from source systems (nightly, during off-peak hours)
    Transform on a separate processing server (ETL server)
      → clean, type, deduplicate, join, validate
      → retain or discard source extracts according to policy and cost
    Load the prepared result into the warehouse

  Other factors also mattered:
    Schema control, security boundaries, source and destination capabilities,
    batch windows, licensing, and the skills and tools available to each team.`}</CodeBox>

        <SubSubTitle>ETL tools of the era and the workflows they enabled</SubSubTitle>
        <CodeBox label="Examples of established enterprise ETL tools">{`Tools used in many enterprise environments:
    IBM DataStage, Informatica PowerCenter, Oracle Data Integrator,
    Microsoft SSIS (SQL Server Integration Services), Talend
    → Many were commercial, GUI-oriented products with vendor-specific workflows.
    → Version control and code review varied by product, configuration, and team.
    → Specialist ETL developer roles became common in some organizations.

  These are broad historical patterns, not universal properties of every product
  or team. ETL can also be built with code, and modern ETL tools can support
  version control and collaborative development.`}</CodeBox>

        <SubTitle>The 2010s: cloud storage and elastic compute changed the trade-offs</SubTitle>

        <SubSubTitle>What changed — object storage and managed analytical compute broadened the options</SubSubTitle>
        <CodeBox label="What changed in the 2010s">{`Amazon S3 launched 2006:
  Object storage made it practical to retain large datasets outside a warehouse.
  Its price depends on region and storage class, and storage is only one part of
  total cost: requests, retrieval, transfer, replication, and lifecycle choices
  can also matter. Check the current AWS pricing page for a workload estimate.

Cloud data warehouses (Redshift 2012, BigQuery 2012, Snowflake 2014):
  Offered managed, scalable analytical compute and storage options.
  Pricing and execution models differ by provider, region, edition, workload,
  concurrency, data scanned, and configuration; compute is not automatically cheap.
  → Teams gained more ways to scale storage and transformation independently.`}</CodeBox>

        <SubSubTitle>The consequence — ELT became practical for more workloads</SubSubTitle>
        <CodeBox label="The consequence — ELT becomes practical for more workloads">{`CONSEQUENCE: trade-offs shifted; no universal constraint disappeared
  Object storage can make retention economical for some workloads, but it is not
  free and does not remove access, privacy, retention, or deletion obligations.
  Managed warehouse compute can run transformations at scale, but cost and speed
  depend on the workload and require measurement and governance.
  A separate processing engine may still be preferable or required.

THEREFORE: transformation can happen AFTER loading (ELT)
  Extract and load source-faithful data to an approved landing or staging layer
  Transform inside the warehouse with SQL
  → Retain source-faithful inputs for a defined, justified replay window
  → A separate transformation server may not be needed for some workloads
  → SQL models offer another option alongside GUI-based ETL tools
  → dbt (data build tool, launched 2016) codifies this with SQL + Git

THE RESULT: the design space broadened
  ELT can simplify iteration when the destination is suitable and the inputs may
  safely be retained there. ETL and other pre-load controls remain useful when
  policy, latency, cost, transformation needs, or destination constraints call
  for them.`}</CodeBox>

        <Para>
          This is not "ETL is dead" or "ELT is always cheaper." Cloud platforms
          made ELT practical for many analytical workloads, while ETL and hybrid
          designs remain useful where they better fit the trust boundary, latency,
          processing, governance, or destination requirements.
        </Para>
      </section>

      <Divider />

      {/* ── Part 03 — ETL In Depth ────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 03 — ETL In Depth" />
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18 }}>
          <div style={{
            background: 'rgba(0,230,118,0.12)', border: '2px solid #00e676',
            borderRadius: 10, padding: '6px 14px',
            fontSize: 13, fontWeight: 900, color: '#00e676',
            fontFamily: 'var(--font-mono)',
          }}>ETL</div>
          <h2 style={{
            fontSize: 'clamp(20px,2.5vw,26px)', fontWeight: 900,
            letterSpacing: '-1px', color: 'var(--text)', margin: 0,
            fontFamily: 'var(--font-display)',
          }}>ETL — Extract, Transform, Load</h2>
        </div>

        <Para>
          In ETL, the transformation engine sits between the source and the destination.
          Data is extracted from the source, flows through a pipeline that applies
          all transformations, and the output — clean, typed, ready-to-use data —
          is loaded into the final target. In this example, raw inputs remain outside
          that target; ETL does not prohibit a separate landing archive, staging area,
          or reject store. Define those boundaries and controls explicitly.
        </Para>

        <SubTitle>ETL data flow</SubTitle>

        <SubSubTitle>Extract, transform, and load — all before the destination sees a single row</SubSubTitle>
        <CodeBox label="ETL flow — the pipeline stages">{`ETL DATA FLOW:

  SOURCE              ETL ENGINE (Python/Spark/Informatica)    DESTINATION
  ─────────────────────────────────────────────────────────────────────────
  PostgreSQL     →    [Extract]                                Snowflake
  orders table        SELECT * FROM orders                     silver.orders
                      WHERE updated_at > checkpoint  [illustrative only]

                      [Transform — all in pipeline code]
                      ├── Cast types (string → decimal)
                      ├── Deduplicate (ROW_NUMBER window)
                      ├── Normalise status (lowercase/trim)
                      ├── Join to customers (enrichment)
                      ├── Validate (amount > 0, status in set)
                      ├── Reject invalid rows to DLQ
                      └── Add ingested_at, pipeline_run_id

                      [Load]
                      MERGE INTO silver.orders ...    [Snowflake; schematic]`}</CodeBox>
        <Para>
          The extraction predicate is not a generally safe checkpoint: timestamp
          ties, delayed commits, updates to old timestamps and hard deletes can
          be missed. Use a source-supported ordered cursor or change log when
          available; otherwise document overlap, deduplication and reconciliation
          limits. The load is schematic: Snowflake uses <code>MERGE</code>, not
          PostgreSQL&apos;s <code>ON CONFLICT</code>, and duplicate source keys
          must be resolved before a deterministic merge.
        </Para>
        <Output>{`IN THIS EXAMPLE, THE TARGET RECEIVES: typed, validated, deduplicated,
enriched rows. Invalid rows are routed to a reject path before the target write.
This is one ETL design, not a guarantee of every ETL system: a pipeline may also
retain source extracts, audit records, or rejected rows under separate controls.`}</Output>

        <SubSubTitle>What this ETL design loses if it keeps no separate input copy</SubSubTitle>
        <CodeBox label="Recovery implications in this example, and common ETL tool choices">{`RECOVERY LIMITATION IN THIS EXAMPLE:
  If the original input is discarded after transformation and no other archive
  or audit record is retained, a later transformation bug cannot be replayed from
  this destination alone.
  The team may need to:
    → re-extract from the source if the required history is still available
    → restore an approved archive or backup, if one exists
    → document any period that cannot be reconstructed

TYPICAL ETL TOOLS AND WHEN USED:
  Python + Pandas/PySpark:  Most common in modern pipelines
  Apache Spark:             Large-scale transformations
  Apache Flink:             Streaming transformations
  Informatica PowerCenter:  Legacy enterprise pipelines
  IBM DataStage:            Legacy enterprise, banking/finance
  Microsoft SSIS:           SQL Server ecosystem
  Talend:                   Open-source ETL alternative
  AWS Glue:                 Managed data integration and ETL options on AWS

Tool capabilities and deployment options change over time; select by workload,
operational model, data policy, and current product documentation.`}</CodeBox>

        <SubTitle>When ETL is genuinely the right choice</SubTitle>

        {[
          {
            scenario: 'Applying data minimization or pseudonymization before a broad-access destination',
            detail: 'A policy, contract, risk assessment, or applicable legal requirement may prohibit copying particular identifiers into a general analytics environment. In that case, transform or exclude the fields at an approved boundary before loading to that destination. ETL is one option; source-side filtering, a tokenization service, or a separately governed restricted landing zone may also fit. Masking or hashing alone does not prove that data is anonymous or compliant.',
            example: 'A healthcare platform keeps direct identifiers in a restricted system and uses an approved tokenization service before loading a limited analytics dataset.',
          },
          {
            scenario: 'Complex Python/ML transformations unavailable in SQL',
            detail: 'Some transformations are better performed in a separate processing environment: running a specific ML model, applying a specialized NLP library, or parsing a format unsupported by the destination. A warehouse may also offer SQL functions, user-defined functions, or integrations that can meet the need, so compare operational, privacy, latency, and cost trade-offs before choosing where the work runs.',
            example: 'Running a sentiment classifier on customer reviews before loading the sentiment scores into the warehouse.',
          },
          {
            scenario: 'Connecting two systems with incompatible schemas',
            detail: 'When the destination cannot accept a source representation, or the contract requires a specific output schema, transforming before the final load may be practical. But many analytical destinations can land semi-structured data or files first; schema incompatibility is a destination- and format-specific constraint, not an automatic reason that ELT is impossible.',
            example: 'Flattening nested XML from a legacy ERP system before loading into a modern warehouse that only accepts tabular data.',
          },
          {
            scenario: 'Strict destination schema with no staging tables allowed',
            detail: 'Some destinations, such as tightly controlled operational systems or legacy marts, may not permit staging tables or schema evolution. They can require a validated, contract-compliant payload before the final write. This requirement concerns that target boundary; a separate approved landing zone may still be possible.',
            example: 'Loading into a bank\'s core reporting system that has strict schema enforcement and no concept of a staging layer.',
          },
        ].map((item, i) => (
          <div key={i} style={{
            background: 'var(--surface)', border: '1px solid rgba(0,230,118,0.2)',
            borderRadius: 10, padding: '16px 20px', marginBottom: 10,
            borderLeft: '3px solid #00e676',
          }}>
            <div style={{
              fontSize: 13, fontWeight: 800, color: '#00e676',
              fontFamily: 'var(--font-display)', marginBottom: 6,
            }}>{item.scenario}</div>
            <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.7, marginBottom: 6 }}>
              {item.detail}
            </div>
            <div style={{
              fontSize: 12, color: '#00e676', fontStyle: 'italic',
              borderLeft: '2px solid rgba(0,230,118,0.3)', paddingLeft: 8,
            }}>Example: {item.example}</div>
          </div>
        ))}

        <TryThis>
          For a pipeline you maintain, check whether raw source data survives anywhere
          after transformation — a staging table, a landing zone, an S3 prefix, or a
          source archive. If it does not, record the recovery implications: a bug found
          later may require a source re-extract, and the source may no longer retain the
          needed history. Any retained copy still needs an owner, access controls, and
          a retention/deletion policy.
        </TryThis>
      </section>

      <Divider />

      {/* ── Part 04 — ELT In Depth ────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 04 — ELT In Depth" />
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18 }}>
          <div style={{
            background: 'rgba(123,97,255,0.12)', border: '2px solid #7b61ff',
            borderRadius: 10, padding: '6px 14px',
            fontSize: 13, fontWeight: 900, color: '#7b61ff',
            fontFamily: 'var(--font-mono)',
          }}>ELT</div>
          <h2 style={{
            fontSize: 'clamp(20px,2.5vw,26px)', fontWeight: 900,
            letterSpacing: '-1px', color: 'var(--text)', margin: 0,
            fontFamily: 'var(--font-display)',
          }}>ELT — Extract, Load, Transform</h2>
        </div>

        <Para>
          In ELT, the extraction layer does as little as possible — it reads from the
          source and lands the data in the destination with minimal transformation.
          Downstream transformations happen after the initial load, often inside the
          destination using SQL and tools such as dbt. ELT systems commonly retain
          source-faithful inputs separately from transformed analytical tables, but
          exactly what is retained depends on the data contract, access policy,
          retention limits, deletion obligations, and cost controls.
        </Para>

        <SubTitle>ELT data flow</SubTitle>

        <SubSubTitle>Land an approved source-faithful representation, then transform it with dbt</SubSubTitle>
        <CodeBox label="ELT flow — extract and load, then transform inside the warehouse">{`ELT DATA FLOW:

  SOURCE              EL LAYER (thin Python loader)     DESTINATION (warehouse/lake)
  ──────────────────────────────────────────────────────────────────────────────────
  PostgreSQL     →    [Extract]                          Snowflake
  orders table        SELECT * FROM orders               ├── raw.orders      (staging)
                      WHERE updated_at > checkpoint     ├── silver.orders   (cleaned)
                                                         └── gold.daily_rev  (aggregated)
                      [Load — minimal transformation]
                      INSERT INTO raw.orders             ← approved input lands here
                      (preserve source values; add ingestion metadata)

                      ↓  (separate step, runs after load)
  The timestamp predicate is illustrative, not a complete change-capture
  contract; account for ties, commit order, deletes and reconciliation.

  dbt TRANSFORMS INSIDE THE WAREHOUSE:
  ├── silver/orders.sql:
  │     WITH source AS (SELECT * FROM raw.orders),
  │     deduped AS (... ROW_NUMBER ...),
  │     cleaned AS (... LOWER(status), DECIMAL cast, validated ...)
  │     SELECT * FROM cleaned
  │
  ├── gold/daily_revenue.sql:
  │     WITH orders AS (SELECT * FROM silver.orders)
  │     SELECT DATE(created_at), store_id, SUM(amount) ...
  │     FROM orders GROUP BY 1, 2
  │
  └── schema.yml (tests):
        - name: silver_orders
          columns:
            - name: order_id
              data_tests: [not_null, unique]
            - name: amount
              data_tests:
                - dbt_utils.accepted_range:
                    arguments: {min_value: 0}
          (accepted_range is from the separately installed dbt_utils package)`}</CodeBox>

        <SubSubTitle>What survives a bug, and what each schema in the warehouse holds</SubSubTitle>
        <CodeBox label="What ELT can preserve, and the conditions for replay">{`WHAT MAY BE PRESERVED:
  A governed landing layer can retain source-faithful inputs for a defined period.
  Retention is a design decision, not a guarantee built into the ELT label.

IF A BUG IS FOUND IN silver.orders LATER:
  → Correct the model and select the model by its dbt name, for example:
      dbt run --select stg_orders --full-refresh
  → For an incremental model, --full-refresh asks dbt to rebuild it as a table.
  → Confirm the model is incremental, required inputs still exist, and rebuild
    cost, permissions, downstream dependencies, and replacement behavior are safe.
  → Use dbt build when the selected model's configured tests should run as part
    of the same invocation; a plain dbt run does not run data tests.

This only reprocesses data represented in the available inputs. It cannot restore
source history that was never retained, was deleted, or changed upstream.

WHAT THE DESTINATION CONTAINS:
  raw schema:    approved source-faithful fields plus ingestion metadata
  silver schema: cleaned, validated, deduplicated
  gold schema:   aggregated, business-ready metrics`}</CodeBox>

        <SubTitle>Why raw data preservation is ELT's most underappreciated advantage</SubTitle>

        <Para>
          The ability to reprocess from raw data without re-extracting from the
          source is transformative. In ETL, if a bug is discovered in a six-month-old
          transformation and the raw data was discarded, you need the source system
          to provide historical data again — which may be impossible if the source
          has deleted it, changed its schema, or has rate limits that make a six-month
          re-extraction impractical.
        </Para>

        <Para>
          In ELT, source-faithful inputs may be available in a warehouse or object
          store. If the relevant inputs and metadata have been retained and remain
          accessible, you can correct the model and rebuild affected outputs without
          querying the source again. For dbt incremental models,
          <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}> dbt run --select model_name --full-refresh</code>
          requests a full rebuild; it does not guarantee a particular runtime, and
          a plain <code>dbt run</code> does not execute data tests.
        </Para>

        <SubTitle>dbt — the tool that operationalises ELT</SubTitle>

        <Para>
          dbt takes SQL SELECT statements and manages running models in dependency
          order against the configured target. Tests and documentation are distinct
          capabilities: define and run tests explicitly, and configure CI/CD if they
          should be enforced on pull requests. Model SQL commonly executes in the
          warehouse, while dbt itself orchestrates the work from its configured
          runtime.
        </Para>

        <SubSubTitle>How a dbt project is laid out, and what one staging model looks like</SubSubTitle>
        <CodeBox label="dbt project structure and a staging model">{`PROJECT STRUCTURE:
  freshcart_dbt/
  ├── models/
  │   ├── staging/         # stg_ models: raw → typed (thin layer)
  │   │   ├── stg_orders.sql
  │   │   └── _sources.yml    # define source tables here
  │   ├── intermediate/    # int_ models: joins, complex logic
  │   │   └── int_orders_with_customer.sql
  │   └── marts/
  │       ├── core/        # dim_ and fct_ models
  │       │   └── fct_orders.sql
  │       └── finance/     # domain-specific Gold models
  │           └── daily_revenue.sql
  ├── tests/
  ├── macros/
  └── dbt_project.yml

A SIMPLE dbt MODEL (models/staging/stg_orders.sql):
  -- Materialised as a table in staging schema
  -- {{ config(materialized='table') }}

  WITH source AS (
      SELECT * FROM {{ source('raw', 'orders') }}
  ),
  renamed AS (
      SELECT
          order_id::BIGINT                  AS order_id,
          customer_id::BIGINT               AS customer_id,
          amount::DECIMAL(10,2)             AS order_amount,
          LOWER(TRIM(status))               AS status,
          created_at::TIMESTAMPTZ           AS created_at
      FROM source
      WHERE order_id IS NOT NULL
  )
  SELECT * FROM renamed`}</CodeBox>

        <SubSubTitle>Common dbt commands, data tests, and where execution happens</SubSubTitle>
        <CodeBox label="dbt commands, tests, and how it fits into ELT">{`dbt COMMANDS:
  dbt run                    # run selected/all models; does not run tests
  dbt run --select stg_orders # run one model by its dbt node name
  dbt build --select stg_orders
                              # build the selected model and its selected tests
  dbt run --select stg_orders --full-refresh
                              # fully rebuild an incremental model
  dbt test                    # run selected/all configured data tests
  dbt docs generate          # generate documentation
  dbt docs serve             # view documentation in browser

dbt TESTS (schema.yml; dbt 1.10.5+ argument syntax):
  models:
    - name: stg_orders
      columns:
        - name: order_id
          data_tests: [not_null, unique]
        - name: order_amount
          data_tests:
            - not_null
            - dbt_utils.accepted_range:
                arguments:
                  min_value: 0
        - name: status
          data_tests:
            - accepted_values:
                arguments:
                  values: [placed, confirmed, delivering, delivered, cancelled]

HOW dbt FITS INTO ELT:
  1. Python/Fivetran/Airbyte: Extract + Load approved source data
  2. dbt: Transform available inputs → staging → intermediate → Gold
  3. BI tools (Metabase, Superset): Query Gold tables
  dbt coordinates model execution; warehouse-side SQL is common, but adapters,
  Python models, and external orchestration can change where work runs.
  The dbt_utils.accepted_range example requires the separately configured package.
  Tests run only when invoked or included in a configured workflow.`}</CodeBox>

        <TryThis>
          Pick any Gold-layer model in a dbt project (yours, or the sample above) and
          trace its ref() chain back to a raw source table. That lineage — visible,
          version-controlled, and testable at every step — is the concrete thing ELT
          can provide when configured. GUI-based ETL platforms can also expose
          lineage and support versioning and tests, depending on the product and setup.
        </TryThis>
      </section>

      <Divider />

      {/* ── Part 05 — Full Comparison ─────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 05 — Complete Comparison" />
        <SectionTitle>ETL vs ELT — Every Dimension</SectionTitle>

        <CompareTable
          headers={[
            { label: 'Dimension' },
            { label: 'ETL', color: '#00e676' },
            { label: 'ELT', color: '#7b61ff' },
          ]}
          keys={['dim', 'etl', 'elt']}
          rows={[
            { dim: 'Where transform happens', etl: 'In a separate processing engine before the destination', elt: 'Inside the destination (warehouse/lake) after loading' },
            { dim: 'Raw data preserved?', etl: 'Depends on the pipeline; ETL can retain a separate source archive', elt: 'Often retained in a controlled landing layer, subject to policy and retention' },
            { dim: 'Reprocessing on bug fix', etl: 'Use retained inputs or re-extract if available', elt: 'Rebuild from retained inputs; a full refresh cannot recreate missing history' },
            { dim: 'Transformation language', etl: 'Python, Java, Scala, SQL, GUI tools', elt: 'SQL, Python and other destination-supported operations' },
            { dim: 'Version control', etl: 'Depends on product and team workflow', elt: 'Depends on tooling and workflow; dbt files can be kept in git' },
            { dim: 'Testability', etl: 'Test coverage depends on the tools and workflow', elt: 'dbt supports built-in and custom tests; CI execution must be configured' },
            { dim: 'Compute location', etl: 'Separate ETL server/cluster', elt: 'Warehouse itself (Snowflake, BigQuery, Spark)' },
            { dim: 'Sensitive data controls', etl: 'Can filter or transform before a destination boundary', elt: 'Can use a restricted landing zone or minimize fields before loading' },
            { dim: 'Schema flexibility at load', etl: 'Depends on the destination and ETL implementation', elt: 'Can defer some modeling; the destination still has format and schema limits' },
            { dim: 'Analyst access to logic', etl: 'Depends on language, access and team skills', elt: 'Depends on tooling, access and team skills' },
            { dim: 'Suitable for semi-structured', etl: 'Yes — Python handles JSON natively', elt: 'Yes (Snowflake VARIANT, BigQuery JSON) but SQL is awkward for deep nesting' },
            { dim: 'Cost model', etl: 'Separate processing, movement, and destination costs vary by design', elt: 'Landing, storage, compute, movement, and governance costs vary by design' },
            { dim: 'Example tools', etl: 'PySpark, Python, AWS Glue, Flink, and commercial ETL platforms', elt: 'dbt, managed or self-managed connectors, warehouses, and lakehouse engines' },
            { dim: 'Adoption', etl: 'Still used where it fits technical or governance constraints', elt: 'Common in cloud analytics; not a universal replacement for ETL' },
          ]}
        />
      </section>

      <Divider />

      {/* ── Part 06 — The Modern Hybrid ───────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 06 — The Modern Hybrid" />
        <SectionTitle>A Modern Hybrid — Choose ETL or ELT at Each Data Boundary</SectionTitle>

        <Para>
          The framing of "ETL vs ELT" implies a binary choice. In practice, mature
          data platforms use both, each handling the workloads it is best suited for.
          Evaluate ELT when the destination is appropriate for the data and workload,
          then place pre-load processing where a documented requirement calls for it.
          Neither pattern overrides policy, recovery, performance, or cost needs.
        </Para>

        <SubSubTitle>Sources, ingestion, and the boundary for pre-load processing</SubSubTitle>
        <CodeBox label="Modern hybrid architecture — sources and governed processing boundaries">{`SOURCES
  PostgreSQL (orders, customers)
  Stripe API (payments)
  ShipFast API (deliveries)
  Internal customer review data (contains PII)
  ML pipeline (model predictions)

INGESTION LAYER (thin EL — Python scripts / Fivetran / Airbyte)
  PostgreSQL CDC → raw.orders (EL — no transformation)
  Stripe API  → raw.payments (EL — minimal typing for load)
  ShipFast API  → raw.deliveries (EL — minimal typing for load)

PRE-LOAD PROCESSING — when policy and design call for it:
  Customer reviews → [approved tokenization/filtering boundary; derive sentiment]
                   → raw.reviews (limited fields; access and retention controlled)
  ML predictions   → [Python ETL: parse model output, apply business rules]
                   → raw.risk_scores`}</CodeBox>

        <SubSubTitle>The dbt transformation chain, the serving layer, and the decision rule that picks a pattern per source</SubSubTitle>
        <CodeBox label="Transformation layer, serving layer, and the ELT-or-ETL decision rule">{`TRANSFORMATION LAYER (dbt — ELT inside Snowflake)
  raw.orders     → stg_orders (typed, deduplicated)
  raw.payments   → stg_payments (typed, validated)
  raw.deliveries → stg_deliveries (typed, validated)
  raw.reviews    → stg_reviews (already cleaned by ETL)

  stg_orders + stg_customers → int_orders_enriched (join)
  int_orders_enriched → fct_orders (Gold fact table)
  fct_orders          → daily_revenue (Gold aggregate)
  fct_orders          → customer_ltv (Gold aggregate)

SERVING LAYER
  Metabase / Power BI → queries Gold tables in Snowflake
  FastAPI / GraphQL   → queries Silver tables for product features
  ML training         → reads raw.* tables in S3 directly (Spark)

DECISION RULE: choose the processing boundary for each source and field
  Ask: where may source-faithful data be stored, processed, and accessed?
    If it may be retained in the destination with suitable controls, ELT may fit.
    If fields must be excluded/transformed before that destination, or processing,
    latency, format, or cost favors another engine, process before load or use a
    separately governed landing zone.
  Record the policy, owner, retention, recovery plan, and cost either way.`}</CodeBox>

        <SubSubTitle>Push vs pull: who initiates ingestion?</SubSubTitle>
        <Para>
          Push and pull describe how data reaches the pipeline, not where
          transformations happen. In a pull design, the consumer polls a source
          using a cursor or time window; it controls the schedule but must handle
          rate limits, missed windows and source-specific delete behavior. In a
          push design, a producer sends events or webhooks; latency can be lower,
          but delivery, retry and replay guarantees depend on the provider.
        </Para>
        <CodeBox label="Choose a recovery plan as well as a delivery direction">{`PULL
  Pipeline → requests records after saved cursor
  Plan for: rate limits, cursor durability, overlapping windows, backfills

PUSH
  Source → webhook/event endpoint → durable queue or landing table
  Plan for: signature verification, retries, duplicate event IDs, replay

Either direction can feed ETL or ELT. Do not assume a webhook is delivered
exactly once or that polling alone detects hard deletes; confirm the source's
contract and define reconciliation.`}</CodeBox>

        <SubTitle>Commercial ELT tools — Fivetran, Airbyte, and the data movement layer</SubTitle>

        <Para>
          The EL part of ELT — extraction and loading — can use managed connector
          tools to reduce custom integration work. Exact source support, sync modes,
          delete handling, schema-change behavior, regional availability, support
          tiers, and pricing differ by connector and plan. Confirm current product
          documentation and test failure and replay behavior for the specific source.
        </Para>

        <CompareTable
          headers={[
            { label: 'Tool' },
            { label: 'Type', color: '#00e676' },
            { label: 'Best for', color: '#7b61ff' },
            { label: 'Trade-off', color: '#f97316' },
          ]}
          keys={['tool', 'type', 'best', 'tradeoff']}
          rows={[
            { tool: 'Fivetran', type: 'Managed connector platform', best: 'Sources with a maintained connector and supported sync requirements', tradeoff: 'Review connector behavior, data residency, support tier, and current usage-based pricing for your workload.' },
            { tool: 'Airbyte', type: 'Managed and self-managed options', best: 'Teams comparing hosted services, self-managed deployment, or connector customization', tradeoff: 'Operations, feature availability, and pricing depend on the deployment and plan; validate upgrade and support requirements.' },
            { tool: 'Stitch', type: 'Managed connector service', best: 'Teams evaluating its supported sources and sync behavior', tradeoff: 'Connector coverage and product limits can change; check current documentation and pricing.' },
            { tool: 'dlt (data load tool)', type: 'Python library (open-source)', best: 'Custom API sources where you write the extraction code but want automatic schema management and loading', tradeoff: 'Requires Python code. No UI. More engineering than Fivetran.' },
            { tool: 'Custom Python', type: 'Hand-built', best: 'Sources with unusual auth, pagination, or data structures that managed tools cannot handle', tradeoff: 'Full maintenance burden — schema changes, auth refresh, pagination bugs are yours to fix.' },
          ]}
        />

        <Callout type="tip">
          <strong>The practical decision:</strong> use a managed connector when its
          supported source and sync behavior meet the requirements and measured total
          cost is acceptable. Build or extend a connector for proprietary APIs,
          internal databases, and sources where a managed option is inadequate.
          Use dbt where its supported model types, adapters, and deployment workflow
          fit the transformation workload.
        </Callout>
      </section>

      <Divider />

      {/* ── Part 07 — ELT Anti-Patterns ──────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 07 — Anti-Patterns" />
        <SectionTitle>ELT Anti-Patterns — Mistakes That Look Like ELT But Are Not</SectionTitle>

        <Para>
          ELT has specific failure modes that appear regularly in teams transitioning
          from ETL. These anti-patterns adopt the form of ELT — raw data in staging,
          dbt transformations — without the substance, producing platforms that are
          fragile despite looking modern.
        </Para>

        {[
          {
            antipattern: 'Transforming in the EL layer (secretly doing ETL)',
            description: 'The Python loader that is supposed to perform extraction and loading also applies undocumented business rules—filtering rows, computing derived fields, or joining lookups. When a rule has a bug, the retained landing data may no longer contain the inputs needed to investigate or replay it.',
            fix: 'Keep analytical business rules downstream when the platform and policy allow it, so reviewers can see them in versioned models and tests. Ingestion may still need source-contract handling, format conversion, validation, field minimization, or security controls. Document those transformations and preserve permitted original values or reject records when the recovery plan requires them.',
          },
          {
            antipattern: 'Calling a landing table “raw” when it cannot support the promised replay',
            description: 'The team uses dbt for transformations but has already filtered, overwritten, or normalized the only retained copy in the loader. A correction to downstream logic may still be impossible to replay because the source values or version context were lost. Conversely, retaining every sensitive field indefinitely is not a safe default either.',
            fix: 'Define source fidelity and replay requirements per source. Preserve the fields and metadata needed for approved recovery, but exclude or transform data that must not enter that environment. Record intentional changes, retain rejects when permitted, and make sure the retention and deletion schedule matches the documented recovery window.',
          },
          {
            antipattern: 'Monolithic dbt models (one 300-line SQL file)',
            description: 'A single dbt model performs extraction logic, joins five tables, applies 20 business rules, and computes three aggregations. When this model fails, it is impossible to determine which step failed. When the logic needs to change, every change risks breaking adjacent logic.',
            fix: 'Apply the single responsibility principle to dbt models. Each model should do one conceptual thing: stg_orders types and validates, int_orders_with_customers joins, fct_orders applies order-level business rules, daily_revenue aggregates. The CTE chain within one model is fine for related steps. Separate models for conceptually separate concerns.',
          },
          {
            antipattern: 'No tests or reconciliations on raw or staging models',
            description: 'Teams add checks on Gold models but skip ingestion and staging. A source change or unexpected batch can introduce duplicates, missing keys, or nulls that flow into downstream tables and are detected only after reports use the result.',
            fix: 'Choose checks from the source contract and business rules rather than applying the same tests blindly at every layer. Examples include freshness, expected schema, key uniqueness, required-field nullability, accepted values, relationship integrity, and row/key reconciliation across a documented filter. Set the response for each failure: warn, quarantine, block, or route to review.',
          },
        ].map((item, i) => (
          <div key={i} style={{
            background: 'var(--surface)', border: '1px solid rgba(255,71,87,0.2)',
            borderRadius: 10, padding: '18px 20px', marginBottom: 14,
            borderLeft: '3px solid #ff4757',
          }}>
            <div style={{
              fontSize: 13, fontWeight: 800, color: '#ff4757',
              fontFamily: 'var(--font-display)', marginBottom: 8,
            }}>⚠ Anti-pattern: {item.antipattern}</div>
            <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.7, marginBottom: 10 }}>
              {item.description}
            </div>
            <div style={{
              fontSize: 12, color: 'var(--accent)', lineHeight: 1.6,
              borderTop: '1px solid var(--border)', paddingTop: 8,
            }}>
              <strong style={{ color: 'var(--accent)' }}>Fix:</strong> {item.fix}
            </div>
          </div>
        ))}

        <TryThis>
          Audit one dbt project (yours, or a public one) against these four
          anti-patterns: business logic in the loader, a "raw" table that's already
          cleaned, one giant model doing everything, and untested raw/staging layers.
          Most projects that "feel like ELT" have at least one of these hiding in them.
        </TryThis>
      </section>

      <Divider />

      {/* ── Misconceptions ────────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="myth">
        <SectionTag text="// Misconceptions" />
        <SectionTitle>Five Misconceptions About ETL and ELT</SectionTitle>

        {[
          {
            wrong: '"ETL is obsolete — nobody should use it"',
            right: 'ETL remains useful when its processing boundary, destination contract, latency, or operational model fits the workload. ELT is common for cloud analytics, but adoption does not prove it is always cheaper, safer, or more reliable. Compare both against explicit requirements rather than choosing by slogan.',
          },
          {
            wrong: '"Since ELT preserves raw data, you don\'t need to test data quality as carefully"',
            right: 'Part 07\'s anti-patterns and this lesson\'s Error Library both show the opposite: untested staging models let bad data flow silently into Gold, where it gets used in reports before anyone notices. Raw preservation only helps you fix the problem after the fact — it does nothing to stop bad data from reaching business users first.',
          },
          {
            wrong: '"The EL layer should do as much cleanup as possible to make dbt\'s job easier"',
            right: 'Part 07 warns against undocumented business rules in the loader when the retained input no longer supports the promised replay. Required validation and security controls can still belong before loading; neither ELT nor ETL automatically guarantees reprocessing.',
          },
          {
            wrong: '"dbt is just SQL, so it doesn\'t need the rigor of software engineering practices"',
            right: 'dbt can bring software-engineering practices to analytical transformations through version-controlled models, declared dependencies, tests, and generated documentation. These benefits depend on how the project and CI/CD workflows are configured; a SQL file alone does not automatically receive review, testing, or deployment safeguards.',
          },
          {
            wrong: '"ELT lands raw data first, so it is fine to load every field, including identifiers, into a warehouse and mask it later"',
            right: 'Decide which fields may enter each environment before designing the pipeline. If policy or applicable requirements prohibit copying a field to a broad analytics destination, exclude or transform it before that boundary, or use a separately governed restricted landing zone. Hashing or masking alone does not establish anonymity or compliance; pseudonymized data may remain identifiable when combined with other information. See the source guidance below and check the rules that apply to your jurisdiction and contract.',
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
        <SectionTitle>Migrating a Legacy ETL Pipeline to ELT — A Realistic Scenario</SectionTitle>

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
            Scenario — FreshCart · Modernising the data platform
          </div>

          <Para>
            FreshCart's original data platform was built in 2019. It uses a 500-line
            Informatica workflow that extracts from PostgreSQL, applies 40 transformation
            steps in a GUI-based ETL tool, and loads clean data into Redshift. The data
            team hates it: changes require opening the GUI, transformation logic is
            invisible to git, and when a bug is found, re-extraction from PostgreSQL
            takes 8 hours.
          </Para>

          <Para>
            You are asked to migrate this to a modern ELT architecture. Here is the
            approach a senior data engineer uses.
          </Para>

          <Para>
            <strong>Step 1 — Audit the existing ETL transformations.</strong> Export
            the Informatica workflow documentation and categorise every transformation:
          </Para>

          <CodeBox label="Transformation audit — categorise each step for migration">{`TRANSFORMATION AUDIT (from Informatica workflow):

Step 1:  Extract orders from PostgreSQL WHERE updated_at > checkpoint
         → Category: EXTRACTION — keep in Python EL layer

Step 2:  Cast amount from VARCHAR to DECIMAL
         → Category: TYPE CAST — move to stg_orders.sql (dbt staging model)

Step 3:  Lowercase and trim status field
         → Category: NORMALISE — move to stg_orders.sql

Step 4:  Filter rows where status = 'test_order'
         → Category: BUSINESS FILTER — move to stg_orders.sql

Step 5:  Join to customer lookup table for city enrichment
         → Category: ENRICHMENT JOIN — move to int_orders_with_customer.sql

Step 6:  Compute order_tier (high/mid/low) based on amount thresholds
         → Category: BUSINESS RULE — move to fct_orders.sql

Step 7:  Pseudonymize customer_phone for a restricted analytics use case
         → Category: SENSITIVE-DATA CONTROL — decide whether to exclude,
           tokenize, or otherwise transform before the approved destination.
           A plain hash of a phone number is not proof of anonymisation.

Step 8:  Compute daily revenue aggregates
         → Category: AGGREGATION — move to gold/daily_revenue.sql

Step 9:  Reject rows with NULL order_id to error file
         → Category: VALIDATION — add dbt test not_null on order_id in staging
                                   add Python DLQ for load-time rejections

Summary:
  Keep extraction and load-time rejection handling in the ingestion path.
  Evaluate analytical transformations for dbt and make the sensitive-data
  decision at the approved boundary. These responsibilities can overlap;
  this is an illustrative migration, not a universal count or rule.`}</CodeBox>

          <Para>
            <strong>Step 2 — Build the EL layer.</strong> Write a thin loader
            that extracts from PostgreSQL with a source-appropriate incremental
            cursor and reconciliation plan, applies the
            approved field minimization or tokenization at the designated boundary,
            and loads only permitted fields to the appropriate Snowflake schema.
            Keep token maps or other re-identification material separately controlled.
          </Para>

          <Para>
            <strong>Step 3 — Build the dbt models.</strong> Create stg_orders.sql
            (documented type handling, normalisation, business filter), int_orders_with_customer.sql
            (enrichment join), fct_orders.sql (business rules), and daily_revenue.sql
            (aggregation). Add schema.yml tests at each layer.
          </Para>

          <Para>
            <strong>Step 4 — Run both in parallel and compare outputs.</strong> For
            a defined validation window, run the old and new paths against aligned
            source snapshots where feasible. Compare row counts and SUM(revenue), then
            compare keyed rows, null/type distributions, late updates, deletes, and
            business segments. Before parallel processing sensitive data, verify that
            both paths and their access controls are approved. Retire the old path only
            after owners review differences, rollback criteria, and operational evidence.
          </Para>

          <Para>
            <strong>Illustrative outcome:</strong> moving transformations into reviewed SQL
            models can make logic easier to inspect and test. A full refresh can rebuild outputs
            only when the necessary source-faithful inputs and metadata are still available and
            retained. Measure runtime and recovery time in the actual environment; this example
            makes no timing or cost guarantee.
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
            q: 'Q1. What is the difference between ETL and ELT, and which pattern should a team prefer?',
            a: `ETL stands for Extract, Transform, Load. The main transformation step happens before the prepared output is written to its target. The processing may run in a separate engine, an integration platform, or another system; ETL does not inherently mean that no source extract or reject record is retained elsewhere.

ELT stands for Extract, Load, Transform. Data is first loaded into an approved landing or staging destination, then transformed downstream, often with SQL in a warehouse or lakehouse. ELT does not require every source field to be copied, nor does it guarantee that raw data is kept forever. A team should define what “raw” means for its source contract, trust boundary, replay needs, and retention policy.

There is no single industry-wide preference that makes ELT the right answer for every workload. Cloud analytical platforms and SQL transformation tools have made ELT a common and practical choice for many analytics teams. It can make transformation logic easier to review and replay when the inputs are retained. ETL or a hybrid design can better fit a workload that must filter or transform data before a particular destination, needs specialized processing, has latency or cost constraints, or targets a system that cannot accept the source representation.

Compare both designs using the same requirements: source and destination capabilities, data classification and access, transformation needs, failure and replay behavior, data deletion, operational ownership, runtime, and total cost. SQL and dbt can make logic accessible to analysts, while code-based ETL can also be version-controlled and tested. Tooling and team practice—not the acronym alone—determine those benefits.`,
          },
          {
            q: 'Q2. Why was ETL common in earlier warehouse architectures, and what changed?',
            a: `ETL became common for a combination of reasons, not one universal price threshold. On-premises enterprise warehouses had planned capacity, appliance and licensing costs, and workload constraints. Teams often curated data before loading it to control schemas, storage, security, and downstream access. ETL products also provided managed workflows for moving and transforming data. The cost of a specific system depended on its hardware, contract, support, capacity, and operating model; a single per-terabyte figure cannot represent all Teradata, Netezza, or Exadata installations.

Cloud object storage and managed analytical services changed the trade-offs over time. Object storage can provide economical retention for suitable data, but current prices vary by region and storage class, and storage is only one cost component: requests, retrieval, transfer, replication, management, and data lifecycle choices can also matter. A comparison between appliance purchase cost and monthly object-storage price is not an apples-to-apples estimate.

Cloud warehouses and lakehouse platforms also offered managed, scalable compute and different ways to separate storage from processing. That can make loading first and transforming later attractive, but it does not make compute free or guarantee that it will be faster or cheaper than a separate engine. Workload size, query design, concurrency, data movement, and platform configuration determine the result; measure them in the target environment.

These changes made ELT feasible for more analytics workloads, rather than making the earlier constraints irrelevant for every organization. dbt, first released as an open-source project in 2016, helped teams organize SQL transformations as version-controlled models with dependency management, tests, and documentation. Its tests and CI behavior still need to be configured and run by the project.`,
          },
          {
            q: 'Q3. What is the purpose of a staging layer, and which transformations belong there?',
            a: `A staging or landing layer holds data received from a source in a form that supports the platform's trust boundary, replay needs, and downstream transformations. It can include source columns, ingestion metadata (such as ingested_at, pipeline_run_id, and source_system), and documented compatibility changes. It is not automatically a complete or permanent copy of the source system.

Define source fidelity explicitly. If a value is cast, normalized, truncated, filtered, or deduplicated during loading, keep the original value or an auditable reject record when recovery, reconciliation, or audit requirements depend on it. If policy prohibits retaining a field, do not copy it merely to satisfy an idealized definition of raw. Document exclusions and their consequences for replay.

Teams often keep business rules and analytical calculations in downstream models so reviewers can find them in version control, tests, and lineage. This separation makes changes easier to inspect and helps prevent loader changes from silently changing business meaning. It is a design principle, not a ban on all pre-load processing: access controls, field exclusion, tokenization, format conversion, validation, and required source-contract handling may need to happen at the ingestion boundary.

The recovery benefit depends on preserving the inputs needed to reproduce a result. If business logic is applied before the retained landing layer, downstream replay will reproduce that prior logic unless the original inputs are also available. Record which component owns each rule, how it is tested, and whether its output is reversible.`,
          },
          {
            q: 'Q4. How does dbt fit into an ELT architecture and what problem does it solve?',
            a: `dbt (data build tool) is commonly used as the transformation and project-management layer in an ELT architecture. It compiles and runs model SQL against a configured target in dependency order. The SQL commonly executes in the warehouse, while dbt's commands and project orchestration run in the configured environment. dbt also supports tests and documentation, but these are explicit project capabilities rather than automatic outcomes of writing a model.

The problem dbt can help solve is the operational mess of disconnected SQL transformations. Teams may otherwise maintain stored procedures, scheduled SQL scripts, or Python scripts that run SQL against a warehouse. Depending on the surrounding tooling, these can be difficult to version, test, document, or connect through explicit dependencies; they are not inherently untestable, but require a deliberate workflow.

dbt models are commonly SQL files that can live in git and be reviewed like other code. Dependencies declared with ref() form a graph that dbt uses to order selected resources. Generic tests such as not_null, unique, accepted_values, and relationships are defined in project YAML; run dbt test or use dbt build to execute selected tests with models. CI must be configured to run the desired commands and enforce their results. Documentation can be generated from project metadata and served for browsing.

In practical terms: a data engineer writes a model such as fct_orders.sql, commits it to git, and opens a PR. A configured CI workflow might run dbt compile and dbt build against a safe development target with representative data and credentials. After review, a deployment workflow builds the selected production resources under the platform's release and rollback controls. The exact steps depend on the team's dbt version, adapter, CI system, and environment.`,
          },
          {
            q: 'Q5. A data engineer tells you "we should use ETL instead of ELT because ETL is more reliable — data in the warehouse is always clean." Is this correct?',
            a: `The claim assumes that a warehouse only receives clean data under ETL and that ELT necessarily retains replayable data. Neither is guaranteed by the pattern name. Both ETL and ELT can validate inputs, route bad records, fail a batch, or allow defects through if checks are absent or misconfigured.

ETL may make a prepared output the first data written to a particular target, but the pipeline can still preserve source extracts elsewhere. ELT may make reprocessing easier if it retains suitable inputs, schema context, and metadata for long enough. A full refresh is not a universal recovery operation: dbt documents it for rebuilding incremental models, and it cannot recover deleted or never-retained source history. Runtime and output-replacement behavior also depend on the model and adapter.

Compare reliability across the whole pipeline: validation coverage, quarantine and reject handling, source contracts, idempotency, checkpoints, retention, access control, replay procedures, downstream impact, and recovery objectives. A useful design can combine pre-load checks with a governed replay layer and tested downstream models.

The better interview answer is not that one pattern is categorically more reliable. Explain which failure modes each design addresses, what evidence is retained for correction, and how the team proves a recovery works. Then choose the pattern that meets the workload's measurable data-quality, governance, performance, cost, and operational requirements.`,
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
            q: 'Letting a dbt staging model silently drop rows via a WHERE clause or INNER JOIN with no test or reconciliation to catch it',
            a: 'This lesson\'s Error Library shows a possible discrepancy: raw.orders at 48,234 rows and stg_orders at 31,847 rows. A row-count difference can be intentional—for example, deduplication or a documented filter—so do not apply a universal percentage threshold. Define expected inclusion and exclusion rules, then test or reconcile the relevant keys and counts so an unexpected drop is investigated before data reaches Gold.',
          },
          {
            q: 'Calling a table "raw" when the EL loader already cleaned or filtered it',
            a: 'Part 07\'s "half-ELT" anti-pattern describes the recovery risk: if the retained table already has business rules applied, replay may reproduce the earlier logic. Compare the landing schema and values with the source contract, record intentionally excluded fields, and preserve original values when recovery requirements depend on them.',
          },
          {
            q: 'Writing one dbt model that extracts, joins five tables, and computes three aggregations',
            a: 'Part 07\'s monolithic-model anti-pattern flags this directly: when a 300-line model fails, there\'s no way to isolate which step broke. Split into stg_ (type/clean), int_ (joins), and fct_/gold (business rules, aggregation) as shown in Part 04\'s project structure — each model does one conceptual thing.',
          },
          {
            q: 'Running dbt on a schedule with no dependency check on whether the EL load actually succeeded',
            a: 'This lesson\'s Error Library shows dbt failing with "relation raw.orders does not exist" after an EL failure went unnoticed. Add an explicit task dependency (for example, make the Airflow dbt task depend on the EL task) and configure a source-freshness check in the orchestrator or dbt workflow. Freshness checks do not run or block a job merely because they are defined; schedule the check and make its result a gate.',
          },
          {
            q: 'Treating a migration from ETL to ELT as automatically fixing existing data-quality problems',
            a: 'This lesson\'s Error Library is explicit that migrating architecture does not add tests by itself — an untested metric that was wrong for 6 months under ETL stays wrong under ELT unless tests are added as part of the migration, not just raw-data preservation. Part 07\'s "no tests on raw or staging" anti-pattern applies just as much to a freshly-migrated ELT pipeline as to an old ETL one.',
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
            error: `dbt run failed: Compilation Error in model stg_orders — Database error: column "order_amount" does not exist — the source table has "amount" not "order_amount"`,
            cause: 'The source or landing-table column changed, but the model still references the old name. Depending on the adapter and when the SQL is parsed, the failure may appear during compilation, relation inspection, or query execution; not every source schema change produces an immediate dbt compilation error.',
            fix: 'Update the model to use the actual source field, for example amount AS order_amount. Before deploying, inspect the source relation and add appropriate schema or contract checks in the integration workflow. Source freshness checks measure update timing; they do not by themselves assert that every expected column exists. Coordinate schema-change notices with the source owner when possible.',
          },
          {
            error: `ELT pipeline: raw.orders row count = 48,234 but stg_orders row count = 31,847 — 16,387 rows missing with no error`,
            cause: 'The dbt staging model has a filter that is silently excluding rows. Common culprits: a WHERE clause that excludes rows with NULL in a column that recently started receiving NULLs, an INNER JOIN that drops unmatched rows when a LEFT JOIN was intended, or a QUALIFY/ROW_NUMBER deduplication that is over-aggressive.',
            fix: 'Reconcile the missing keys and classify each exclusion: intended filter, duplicate resolution, late/deleted record, or defect. Write tests around the documented rule—such as uniqueness, relationships, accepted values, or an approved filter—and alert on unexpected changes. Do not set a generic raw-to-staging percentage threshold unless the source contract justifies it. For required fields, test nullability and choose an explicit quarantine, reject, or fail policy rather than silently filtering rows. Inspect join key coverage and unmatched records with an anti-join or an appropriate relationships test.',
          },
          {
            error: `Informatica ETL job: TRANSFORMATION ERROR row 47,291 — cannot cast "N/A" to DECIMAL — entire job aborted, zero rows loaded`,
            cause: 'This job is configured to fail the batch when a cast error occurs. Some ETL systems and workflows can instead route invalid rows, continue within a configured threshold, or fail only a partition; failure behavior depends on the tool and job settings.',
            fix: 'For Informatica and similar tools, choose an explicit reject or error-handling policy and verify it with a test row. For Python ETL, catch and route record-level failures only when continuing is safe; otherwise fail the batch and preserve the input for replay. For ELT, retain the original value where permitted and use the target warehouse\'s safe-cast behavior in a tested staging model. A bad record does not automatically become harmless just because it was loaded as text.',
          },
          {
            error: `dbt Cloud scheduled run failed: Runtime Error — relation "raw.orders" does not exist — tables in the raw schema were dropped during a warehouse maintenance window`,
            cause: 'The EL pipeline that populates the raw schema failed or was not run, and the dbt transformation ran against an empty raw schema. In ELT, dbt depends on the raw tables being present and populated. If the upstream EL step fails, dbt has nothing to transform.',
            fix: 'Add explicit dependency management between the EL pipeline and dbt runs. In Airflow, make the dbt task depend on the successful EL extraction task. Configure and schedule a source-freshness check (or an equivalent source-specific validation) and make its result a gate before transformation; defining a freshness threshold alone does not schedule a check. Also verify that the relation exists and contains the expected load, since freshness is not a row-count or completeness guarantee.',
          },
          {
            error: `After migrating from ETL to ELT, a data quality issue was found that existed in the ETL pipeline for 6 months — the ETL had silently been incorrectly computing a metric with no tests to catch it`,
            cause: 'The ETL pipeline had no automated tests on transformation outputs. The incorrect computation passed through the ETL transformation, loaded into the warehouse, and was used in reports for 6 months. This is the classic ETL reliability risk: a bug in the transformation layer silently corrupts the warehouse, and without tests, nobody knows.',
            fix: 'First establish whether source-faithful inputs, transformation versions, and required metadata still exist. If they do, correct the model and plan a bounded rebuild; dbt --full-refresh rebuilds selected incremental models and does not restore missing history. If inputs are unavailable, negotiate a source re-extract or document the unrecoverable period. The stated six-month and eight-hour figures are scenario details, not general guarantees. Add tests that encode the metric owner\'s rules and run them in the migration workflow.',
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

      <DEWorkshop title="Place each transformation at the right trust boundary"
        objective="Design a hybrid ETL/ELT pipeline and prove a migration preserves business meaning."
        prerequisites="Data flow, validation, warehouse/lake storage and basic SQL transformations.">
        <p>A source record includes a payment token, customer email, timestamp text and item amounts. “Load everything first” is not a substitute for access policy. Decide which fields may enter each destination, which require tokenization or exclusion, and which transformations benefit from warehouse execution.</p>
        <WorkshopCode>{`Transformation                   Placement and reason
Reject malformed record          Ingestion boundary; preserve a safe rejection reason
Exclude prohibited sensitive field Before destination; do not copy it to broad raw access
Normalize source timestamp       Ingestion or staging; preserve the original and contract
Deduplicate ordered updates      Staging/Silver; test the winner and business key
Compute revenue by business day  Governed transformation; finance owns metric semantics
Publish consumer mart            Serving layer; apply least-privilege access`}</WorkshopCode>
        <p>“Raw” means source-faithful within an approved boundary. It does not mean unencrypted, accessible to everyone or retained forever. A full refresh can only reconstruct history if the required source versions and metadata remain available.</p>
        <h3>Practice: compare the old and new pipeline</h3>
        <p>The two versions have identical row counts and revenue totals. List three remaining checks before you switch consumers to the new version.</p>
        <WorkshopAnswer>
          <p>Compare keyed row contents, NULL/type distributions and results at important business segments and dates. Check late updates, deletes, duplicate retries and timezone boundaries. Two mistakes can cancel in an aggregate. Run both paths against the same input snapshot and record intentional differences with the metric owner.</p>
          <p>Completion evidence: a transformation-placement table, input manifest, keyed comparison and rollback/replay plan. Also measure warehouse compute and source load so a successful migration does not create an operational regression.</p>
        </WorkshopAnswer>
        <p>Continue with <a href="/learn/dbt">dbt transformations and testing</a>.</p>
      </DEWorkshop>

      <section style={{ marginBottom: 48 }}>
        <SectionTag text="// Sources and Further Reading" />
        <SectionTitle>Verify Product Behavior and Current Pricing</SectionTitle>
        <Para>
          Pricing, product capabilities, and compliance rules change. These official
          references support the command, cost-component, connector-pricing, and
          pseudonymization guidance in this lesson. The ICO link describes UK
          guidance; apply the law and contractual requirements relevant to your
          organization and data.
        </Para>
        <ul style={{ color: 'var(--text)', fontSize: 14, lineHeight: 1.9, paddingLeft: 24 }}>
          <li>
            <a href="https://aws.amazon.com/s3/pricing/" target="_blank" rel="noreferrer">
              Amazon S3 pricing
            </a>
            {' '}— storage-class rates and other cost components such as requests,
            retrieval, transfer, replication, and management.
          </li>
          <li>
            <a href="https://docs.getdbt.com/reference/commands/run" target="_blank" rel="noreferrer">
              dbt run
            </a>
            {' '}— model execution and the scope of <code>--full-refresh</code>.
          </li>
          <li>
            <a href="https://docs.getdbt.com/reference/commands/build" target="_blank" rel="noreferrer">
              dbt build
            </a>
            {' '}— running selected models, tests, snapshots, and seeds in DAG order.
          </li>
          <li>
            <a href="https://docs.getdbt.com/reference/resource-properties/data-tests" target="_blank" rel="noreferrer">
              dbt data tests
            </a>
            {' '}— built-in generic tests and version-aware test argument syntax.
          </li>
          <li>
            <a href="https://www.fivetran.com/pricing" target="_blank" rel="noreferrer">
              Fivetran pricing
            </a>
            {' '}and{' '}
            <a href="https://airbyte.com/pricing" target="_blank" rel="noreferrer">
              Airbyte pricing
            </a>
            {' '}— check current plan, deployment, and usage costs before selection.
          </li>
          <li>
            <a href="https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/data-sharing/anonymisation/pseudonymisation" target="_blank" rel="noreferrer">
              UK Information Commissioner&apos;s Office: Pseudonymisation
            </a>
            {' '}— pseudonymization can reduce risk but does not by itself make
            personal data anonymous.
          </li>
        </ul>
      </section>

      <KeyTakeaways items={[
        'ETL transforms before writing its prepared output to the target; ELT loads into an approved destination layer before downstream transformation. These terms describe transformation placement, not whether every source field is copied, whether an archive exists, or how long data is retained.',
        'ETL was shaped by multiple historical pressures, including capacity planning, licensing, schema control, and operational constraints. Comparing an appliance purchase estimate with a monthly object-storage rate is not apples to apples. Current object-storage and warehouse costs depend on region, service tier, workload, requests, retrieval, transfer, compute, and governance.',
        'ELT can make replay easier when the required source-faithful inputs, schema context, and metadata are retained and accessible. A dbt full refresh rebuilds selected incremental models; it cannot restore data that was never retained or has been deleted, and its runtime and cost depend on the workload.',
        'Choose a sensitive-data boundary from policy, contracts, risk, and applicable law. Exclude or transform fields before a destination when required, or use a separately governed landing environment. Hashing or masking alone does not prove data is anonymous or compliant.',
        'dbt manages model dependencies and can run configured data tests and generate documentation. A plain dbt run executes models, not tests. Use dbt test or dbt build as appropriate, and configure CI/CD explicitly if checks must gate a pull request or deployment.',
        'There is no universal rule that ELT should be the default for every source. Consider ELT when the destination and controls fit; use ETL or a hybrid path when governance, processing, latency, format, recovery, or measured cost makes it a better fit.',
        'Define source fidelity and replay requirements for the landing layer. Preserve permitted inputs needed for recovery, document intentional transformations and exclusions, and avoid both undocumented loader-side business rules and indefinite collection of every source field.',
        'Managed connector platforms can reduce custom integration work, but connector support, deletion behavior, schema handling, deployment choices, pricing, and support vary. Verify the current connector contract and test replay and failure behavior for your exact source.',
        'Important failure modes include undocumented transformation in the loader, a landing table that cannot support the promised recovery, monolithic models, and missing checks or reconciliations. Apply tests based on source contracts and business rules rather than arbitrary universal thresholds.',
        'Neither ETL nor ELT is categorically more reliable. Compare validation, quarantine, idempotency, source history, retention, replay, access, downstream impact, and recovery objectives. Verify the chosen recovery procedure with representative data before relying on it.',
      ]} />


      {/* ── Next Module CTA ──────────────────────────────────────────────── */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '24px', marginTop: 40 }}>
        <p style={{ fontSize: 10, color: 'var(--muted)', letterSpacing: '.12em', textTransform: 'uppercase', fontFamily: 'var(--font-mono)', fontWeight: 700, margin: '0 0 10px' }}>
          What comes next
        </p>
        <p style={{ fontSize: 15, color: 'var(--text)', lineHeight: 1.85, margin: '0 0 20px' }}>
          Lesson 26 covers the three ingestion patterns — full load, incremental load, and CDC — including the watermark patterns that make incremental loads reliable and the common ways each one silently fails.
        </p>
        <Link href="/learn/data-engineering/ingestion-patterns" style={{ background: '#00e676', color: '#000', padding: '11px 24px', borderRadius: 7, fontWeight: 700, fontSize: 13, textDecoration: 'none', display: 'inline-block' }}>
          Lesson 26 → Data Ingestion Patterns — Full Load, Incremental, CDC
        </Link>
      </div>
    </LearnLayout>
  )
}
