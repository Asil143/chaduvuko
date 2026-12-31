import type { Metadata } from 'next'
import { LearnLayout } from '@/components/content/LearnLayout'
import Link from 'next/link'
import { Callout } from '@/components/content/Callout'
import { KeyTakeaways } from '@/components/content/KeyTakeaways'
import { DEWorkshop, WorkshopCode, WorkshopAnswer } from '@/components/content/DEWorkshop'

export const metadata: Metadata = {
  title: 'What is a Data Pipeline? Anatomy and Design Principles — Data Engineering | Chaduvuko',
  description:
    'What a data pipeline actually is, its anatomy from source to sink, the design principles that separate reliable pipelines from fragile ones, and the patterns every senior engineer applies.',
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

export default function WhatIsAPipelineModule() {
  return (
    <LearnLayout
      title="What is a Data Pipeline? Anatomy and Design Principles"
      description="The anatomy of every pipeline, the design principles that make them reliable, and the patterns that separate good from fragile."
      section="Data Engineering — Lesson 20"
      readTime="65 min"
    >

      {/* ── Part 01 — The Precise Definition ─────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 01 — The Precise Definition" />
        <SectionTitle>What a Data Pipeline Actually Is</SectionTitle>

        <Para>
          The term &ldquo;data pipeline&rdquo; gets used loosely — sometimes to mean a single
          Python script, sometimes to mean an entire data platform, sometimes to
          mean a Kafka stream. Before building pipelines professionally, you need
          a precise mental model of what a pipeline is, what it consists of, and
          what distinguishes a well-designed pipeline from a fragile one.
        </Para>

        <Para>
          A data pipeline is a system that moves data from one or more sources to
          one or more destinations, performing transformations along the way.
          That definition has three parts: <strong>sources</strong> (where data
          originates), <strong>transformations</strong> (operations applied to
          data in transit), and <strong>sinks</strong> (where data lands).
          Everything else — orchestration, monitoring, error handling, retries —
          exists to make this movement reliable, repeatable, and observable.
        </Para>

        <HighlightBox>
          <div style={{
            fontSize: 14, fontWeight: 800, color: 'var(--text)',
            fontFamily: 'var(--font-display)', marginBottom: 16,
          }}>
            The complete anatomy of a data pipeline
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 14 }}>
            {[
              { layer: 'Source', color: '#4285f4', desc: 'Where data originates — databases, APIs, files, streams, SaaS tools.' },
              { layer: 'Extraction', color: '#7b61ff', desc: 'The mechanism that reads data from the source — SQL query, API call, file read, CDC stream.' },
              { layer: 'Transformation', color: '#f97316', desc: 'Operations that change data — cleaning, typing, joining, aggregating, enriching.' },
              { layer: 'Loading', color: '#00e676', desc: 'Writing data to the destination — INSERT, upsert, file write, stream publish.' },
              { layer: 'Sink', color: '#facc15', desc: 'Where data lands — data warehouse, data lake, another database, a message queue.' },
              { layer: 'Orchestration', color: '#ff4757', desc: 'What runs the pipeline on a schedule and in the right order — Airflow, cron, dbt Cloud.' },
              { layer: 'Monitoring', color: '#00add4', desc: 'What tells you the pipeline ran, how long it took, and whether it succeeded.' },
            ].map((item) => (
              <div key={item.layer} style={{
                borderLeft: `3px solid ${item.color}`,
                paddingLeft: 12,
              }}>
                <div style={{
                  fontSize: 12, fontWeight: 800, color: item.color,
                  fontFamily: 'var(--font-display)', marginBottom: 4,
                }}>{item.layer}</div>
                <div style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 1.6 }}>
                  {item.desc}
                </div>
              </div>
            ))}
          </div>
        </HighlightBox>

        <Para>
          A pipeline is not defined by its technology. A 50-line Python script that
          reads from a PostgreSQL table and writes to S3 is a pipeline. A Spark job
          processing 10 TB of Kafka events is a pipeline. A dbt model that
          transforms Silver tables into a Gold aggregate is a pipeline. What makes
          all of them pipelines is the same structure: source → extract → transform
          → load → sink, with orchestration and monitoring around it.
        </Para>

        <TryThis>
          Pick any script or job you&rsquo;ve written that touches data, even a small
          one. Name its source, its sink, and every transformation in between —
          if you can&rsquo;t name all three cleanly, that&rsquo;s worth noticing before you
          read Part 03&rsquo;s design principles.
        </TryThis>
      </section>

      <Divider />

      {/* ── Part 02 — Pipeline Anatomy in Depth ──────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 02 — Anatomy in Depth" />
        <SectionTitle>Each Layer of the Pipeline — In Depth</SectionTitle>

        <SubTitle>Sources — where data comes from</SubTitle>

        <Para>
          Every pipeline starts with a source. The source determines what extraction
          approach is possible, what change detection mechanism is available, and
          what data quality guarantees you can rely on.
        </Para>

        <CodeBox label="The source taxonomy — what kinds of sources exist">{`SOURCE TYPE          EXAMPLES                    EXTRACTION APPROACH
Relational DB        PostgreSQL, MySQL, Oracle   CDC (Debezium) or SQL incremental
Document DB          MongoDB, Firestore          Change Streams or scheduled export
REST API             Stripe, Salesforce          HTTP pagination with cursor
Event Stream         Kafka, Kinesis, Pub/Sub     Kafka Consumer Group (streaming)
File Drop            SFTP, S3 landing zone       File event trigger or scheduled scan
Webhook              Payment events, IoT         HTTP endpoint + Kafka/DB write

WHAT TO UNDERSTAND ABOUT EACH SOURCE:
  Schema, cardinality, change rate, latency need, quality, access, and
  history — before designing any pipeline, know all seven for its source.`}</CodeBox>

        <SubSubTitle>Extraction — full vs incremental</SubSubTitle>

        <Para>
          The two fundamental extraction patterns are <strong>full extraction</strong>{' '}
          (read everything every time) and <strong>incremental extraction</strong>{' '}
          (read only what changed since the last run). The choice has enormous
          consequences for pipeline performance and source system load.
        </Para>

        <CodeBox label="Full extraction — simple, correct, expensive at scale">{`SELECT * FROM orders;   -- every row, every time

# Use for: suitably sized reference/dimension tables,
#          tables with no reliable "changed at" timestamp
# Avoid for: large transaction tables, high-velocity sources,
#            sources with rate limits or shared connection pools`}</CodeBox>

        <CodeBox label="Incremental extraction — a checkpoint-driven watermark">{`# Conceptual interfaces: implement these for your source and destination.
# Assume a reliable UTC source updated_at and a documented overlap policy.
last_run = destination.load_checkpoint('orders')
current_run = source.current_timestamp()
overlap_start = last_run - overlap_interval
rows = source.query(
    "SELECT * FROM orders WHERE updated_at >= %s AND updated_at < %s",
    (overlap_start, current_run),
)

# Commit both output and checkpoint in the SAME destination transaction.
with destination.transaction() as tx:
    tx.upsert_versioned_orders(rows)
    tx.save_checkpoint('orders', current_run)
# If commit fails, both changes roll back. Coordinate concurrent runs.`}</CodeBox>

        <Output>{`# four pitfalls this pattern has to account for:
1. Late-arriving data past the window       → measured overlap + reconciliation
2. Deletes are invisible to incremental SQL → use CDC (Lesson 27)
3. Clock skew between pipeline and source   → source time helps, but isn't a commit boundary
4. No updated_at column at all              → evaluate CDC, snapshots or full extract
# A max(id) watermark misses updates/deletes and requires monotonic IDs.`}</Output>
        <Para>
          Source timestamps can precede commit time; a transaction that becomes
          visible after the query may fall behind the saved watermark. Overlap
          reduces but cannot eliminate that risk without a proven lateness bound.
          Prefer a commit-ordered CDC position or snapshot protocol where available,
          and reconcile late changes. Handle tied timestamps with a stable key,
          persist checkpoints durably, and account for source/destination failures.
        </Para>

        <SubTitle>Transformation — the heart of the pipeline</SubTitle>

        <Para>
          Every transformation in a pipeline is a business decision encoded in
          code — and every transformation is a potential source of bugs.
        </Para>

        <CodeBox label="The transformation taxonomy — every operation type">{`TYPE              EXAMPLE
Type casting      "380.00" → DECIMAL
Null handling     COALESCE(amount, 0)
Deduplication     ROW_NUMBER() OVER (PARTITION BY id)
Filtering         WHERE status != 'test'
Normalisation     LOWER(status), TRIM(name)
Enrichment        JOIN to customers table
Aggregation       SUM, COUNT, AVG, PERCENTILE
Pseudonymisation  keyed transformation or tokenisation under an approved policy
Window calc       SUM OVER (PARTITION BY ... ORDER BY ...)

CAUTION — hashing an email does not automatically anonymise it.
Keyed pseudonyms and tokens can still be personal data; manage keys,
access, retention and re-identification risks under the applicable policy.

WHERE IT HAPPENS: Python/Pandas (general-purpose, easy to test) ·
SQL/dbt (set-based, best for tabular data) · Spark (distributed, complex) ·
Flink/Spark Streaming (real-time)`}</CodeBox>

        <SubSubTitle>Loading — full replace, append, and upsert</SubSubTitle>

        <CodeBox label="Full replace — validate staging, then use a transaction">{`-- PostgreSQL illustration: prepare and validate staging before publication.
-- Confirm permissions, constraints, dependencies, locks and recovery first.
BEGIN;
TRUNCATE TABLE silver.store_master;
INSERT INTO silver.store_master (store_id, store_name)
SELECT store_id, store_name FROM silver.store_master_staging;
COMMIT;
-- On failure before COMMIT, ROLLBACK instead.
-- TRUNCATE takes an exclusive lock; readers may wait during this transaction.
-- A rename swap is platform-specific and can change object identity and dependencies.`}</CodeBox>

        <Para>
          Full replace only works for tables you can afford to fully overwrite
          on every run. For an append-only event stream, replacing anything
          would destroy history — you only ever add new rows, and the risk
          shifts from &ldquo;the table went empty&rdquo; to &ldquo;a rerun inserted the same
          event twice.&rdquo;
        </Para>

        <CodeBox label="Append-only — for immutable events, with a duplicate guard">{`INSERT INTO silver.events (event_id, user_id, event_type, ts)
SELECT event_id, user_id, event_type, ts FROM staging.events
WHERE TRUE
ON CONFLICT (event_id) DO NOTHING;
-- Requires a UNIQUE constraint on event_id.
-- A max(ts) filter can lose late events and rows tied at the boundary.
-- Detect conflicting payloads for the same event ID separately.`}</CodeBox>

        <Para>
          Most tables are neither purely overwritten nor purely appended —
          rows get created and later updated (an order&rsquo;s status changes
          repeatedly before it&rsquo;s final). That&rsquo;s what upsert is for: insert a
          row if it&rsquo;s new, update it in place if it already exists, and never
          let a late, stale record overwrite a newer one.
        </Para>

        <CodeBox label="Upsert — the workhorse of incremental loading">{`INSERT INTO silver.orders (order_id, status, amount, updated_at)
VALUES (%s, %s, %s, %s)
ON CONFLICT (order_id) DO UPDATE SET
    status = EXCLUDED.status, amount = EXCLUDED.amount, updated_at = EXCLUDED.updated_at
WHERE silver.orders.updated_at < EXCLUDED.updated_at;
-- the WHERE clause stops a replayed OLD record from overwriting a newer one

-- Snowflake MERGE — same idea:
MERGE INTO silver.orders AS target USING staging.orders AS source
ON target.order_id = source.order_id
WHEN MATCHED AND target.updated_at < source.updated_at THEN UPDATE SET
    status = source.status, amount = source.amount, updated_at = source.updated_at
WHEN NOT MATCHED THEN INSERT (order_id, status, amount, updated_at)
    VALUES (source.order_id, source.status, source.amount, source.updated_at);`}</CodeBox>

        <Output>{`-- a replayed record with an OLDER updated_at than what's already in the table:
INSERT 0 0
-- the WHERE clause silently skipped it — exactly the intended, idempotent behavior`}</Output>
        <Para>
          The version comparison assumes non-null, trustworthy source timestamps.
          Equal timestamps with different payloads need an explicit tie-breaker or
          conflict alert; multiple source rows for one key must be deduplicated
          deterministically before a bulk upsert or MERGE.
        </Para>
      </section>

      <Divider />

      {/* ── Part 03 — The Eight Design Principles ────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 03 — Design Principles" />
        <SectionTitle>The Eight Design Principles of Reliable Pipelines</SectionTitle>

        <Para>
          Two pipelines can be functionally identical — they move the same data
          from the same source to the same destination — but have dramatically
          different reliability profiles. One fails once a month and recovers
          automatically in 15 minutes. The other fails weekly, requires manual
          intervention, and sometimes produces wrong data.
        </Para>

        <Para>
          The difference is design principles. These eight are what senior data
          engineers apply when designing pipelines and what they look for when
          reviewing pipeline code.
        </Para>

        {[
          {
            num: '01',
            name: 'Idempotency',
            color: '#00e676',
            def: 'Running the pipeline multiple times with the same input produces the same result. No duplicates, no data loss, no different outcomes based on how many times it ran.',
            impl: 'Use unique business keys and deliberate conflict/version handling; fixed run windows help reproduce bounds but do not freeze changing source data. Account for side effects, concurrent runs and partial publication.',
            violated: 'A pipeline reruns after a failure and inserts duplicate rows because it uses plain INSERT without a conflict handler.',
          },
          {
            num: '02',
            name: 'Resumability',
            color: '#7b61ff',
            def: 'A pipeline that fails partway through can restart from where it stopped, not from the beginning. For a 10-hour pipeline, this means a failure after 9 hours retries the last hour, not all 10.',
            impl: 'Commit output and checkpoint together where possible; otherwise write output first and allow safe replay. Organise work into independently retryable units and coordinate overlapping runs.',
            violated: 'A pipeline that processes 100 files restarts from file 1 if file 73 fails — wasting 72 files of work and potentially double-processing them if output was not idempotent.',
          },
          {
            num: '03',
            name: 'Observability',
            color: '#f97316',
            def: 'The pipeline\'s state is visible. You can answer: is it running? did it succeed? how many rows did it process? how long did it take? what failed and why?',
            impl: 'Structured logging with run_id, row counts, duration, and stage-level metrics. Write pipeline run metadata to a runs table. Emit metrics to a monitoring system. Alert on failure, SLA miss, and anomalous row counts.',
            violated: 'The pipeline writes "done" to a log file when finished. When it fails silently at row 50,000, no one knows for 6 hours until an analyst notices the dashboard is stale.',
          },
          {
            num: '04',
            name: 'Isolation',
            color: '#4285f4',
            def: 'One pipeline\'s failure does not affect other pipelines. One pipeline\'s heavy resource usage does not degrade others. Pipelines are independent units.',
            impl: 'Use appropriate resource isolation or quotas. Stage output and publish using a tested transaction or table-format protocol; separate work-in-progress where appropriate.',
            violated: 'A heavy Spark job and a lightweight Python script share a single Airflow worker. The Spark job exhausts memory, the Python script fails with OOMKilled.',
          },
          {
            num: '05',
            name: 'Data Quality Enforcement',
            color: '#facc15',
            def: 'The pipeline validates data before writing it to the destination. Invalid data is rejected, quarantined, or flagged — never silently written to production tables where it corrupts downstream analysis.',
            impl: 'Schema validation (correct types, no unexpected nulls). Value range checks (amounts must be positive, dates must be in reasonable range). Row count checks (output row count within expected range of input). Write failures to a dead letter queue, not the destination.',
            violated: 'A vendor CSV with a corrupted column is loaded directly to the warehouse. The SUM(revenue) metric is wrong for the next 3 months before anyone notices.',
          },
          {
            num: '06',
            name: 'Source Isolation',
            color: '#00add4',
            def: 'The pipeline does not harm the source system. Analytical workloads run against replicas, not production databases. API calls respect rate limits. Batch extractions run during off-peak hours.',
            impl: 'Read from read replicas for relational databases. Stay within API rate limits with proactive throttling. Schedule heavy extractions during low-traffic hours (2–5 AM). Use incremental extraction to minimise source load.',
            violated: 'A data engineer runs a full table scan on a production PostgreSQL database during peak hours, polluting the buffer pool and slowing the application for 30 minutes.',
          },
          {
            num: '07',
            name: 'Atomicity at the Right Granularity',
            color: '#8b5cf6',
            def: 'Writes succeed completely or not at all for each logical unit. Partial writes that leave the destination in an inconsistent state are prevented.',
            impl: 'Wrap each batch in a suitable transaction. A same-filesystem rename may be atomic; object-store renames generally are not. Use a table-format transaction or publication protocol and define the visibility boundary.',
            violated: 'A pipeline writes 50,000 rows in a loop with one INSERT per row and auto-commit. A failure after row 23,000 leaves 23,000 rows in the destination — a partial state that is hard to detect and clean.',
          },
          {
            num: '08',
            name: 'Minimal Footprint',
            color: '#ff4757',
            def: 'The pipeline reads only the data it needs, writes only what is required, and holds resources only as long as necessary. It does not hold database transactions open while doing external work.',
            impl: 'Use column projection (SELECT only needed columns, not SELECT *). Use incremental extraction instead of full extraction. Close database connections when not in use. Release locks promptly.',
            violated: 'A pipeline opens a database transaction, calls an external API that takes 45 seconds, then tries to commit. The open transaction held row locks for 45 seconds, blocking other queries.',
          },
        ].map((item) => (
          <div key={item.num} style={{
            background: 'var(--surface)', border: '1px solid var(--border)',
            borderRadius: 12, overflow: 'hidden', marginBottom: 16,
          }}>
            <div style={{ height: 3, background: item.color, opacity: 0.8 }} />
            <div style={{ padding: '20px 24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                <div style={{
                  fontSize: 10, fontWeight: 700, color: item.color,
                  fontFamily: 'var(--font-mono)', letterSpacing: '.1em',
                  background: `${item.color}15`, border: `1px solid ${item.color}40`,
                  borderRadius: 4, padding: '2px 8px',
                }}>{item.num}</div>
                <div style={{
                  fontSize: 15, fontWeight: 800, color: item.color,
                  fontFamily: 'var(--font-display)',
                }}>{item.name}</div>
              </div>
              <div style={{ fontSize: 13, color: 'var(--text)', lineHeight: 1.7, marginBottom: 12 }}>
                {item.def}
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                <div style={{
                  background: 'var(--bg2)', borderRadius: 8, padding: '10px 14px',
                }}>
                  <div style={{
                    fontSize: 10, fontWeight: 700, color: item.color,
                    fontFamily: 'var(--font-mono)', letterSpacing: '.1em',
                    textTransform: 'uppercase', marginBottom: 4,
                  }}>How to implement</div>
                  <div style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 1.6 }}>{item.impl}</div>
                </div>
                <div style={{
                  background: 'var(--bg2)', borderRadius: 8, padding: '10px 14px',
                  borderLeft: '2px solid rgba(255,71,87,0.4)',
                }}>
                  <div style={{
                    fontSize: 10, fontWeight: 700, color: '#ff4757',
                    fontFamily: 'var(--font-mono)', letterSpacing: '.1em',
                    textTransform: 'uppercase', marginBottom: 4,
                  }}>What happens when violated</div>
                  <div style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 1.6 }}>{item.violated}</div>
                </div>
              </div>
            </div>
          </div>
        ))}

        <TryThis>
          Take the fragile pipeline in this lesson&rsquo;s Real World section below
          before you get there — just the five-line snippet — and name which of
          these eight principles each of its five problems violates. Then check
          your answers against the actual breakdown.
        </TryThis>
      </section>

      <Divider />

      {/* ── Part 04 — Pipeline Topologies ────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 04 — Pipeline Topologies" />
        <SectionTitle>Pipeline Topologies — The Shapes Data Flows Take</SectionTitle>

        <Para>
          Real data platforms are not single linear pipelines. They are networks
          of pipelines with different shapes. Recognising the topology of a data
          flow immediately tells you its failure modes, its parallelism
          opportunities, and its monitoring requirements.
        </Para>

        <SubSubTitle>Linear, fan-out, and fan-in</SubSubTitle>

        <CodeBox label="Three basic shapes">{`LINEAR — one input, one output, sequential stages
  [PostgreSQL orders] → [Python cleaner] → [S3 Bronze Parquet]
  Simple failure model. No parallelism between stages.

FAN-OUT — one source, multiple sinks (may partially fail)
                        ┌→ [S3 data lake (Parquet)]
  [Kafka payments] ─────┤→ [PostgreSQL (OLTP write-through)]
                        └→ [Elasticsearch (search index)]
  Must decide: fail all if any fail, or allow partial success?

FAN-IN — multiple sources merged into one sink
  [Stripe payments] ─┐
  [Square payments]  ─┤→ [UNION ALL] → [silver.all_payments]
  [Venmo payments]   ─┘
  Must dedup after union — same transaction ID from multiple sources?`}</CodeBox>

        <SubSubTitle>DAGs, streaming, and Lambda architecture</SubSubTitle>

        <CodeBox label="More complex shapes — dependencies, continuous flow, and dual paths">{`DAG — stages with dependencies, some run in parallel (no cycles)
  [Extract orders] ─────┬──────────────────┐
  [Extract customers] ──┤→ [Silver orders] →┤→ [Gold daily revenue]
  [Extract restaurants] ─┘                  └→ [Gold customer LTV]
  Upstream failure affects downstream tasks according to their trigger rules.

STREAMING — continuous or micro-batched, event-driven
  [Kafka: orders] → [Flink/Spark Streaming] → [Kafka: enriched_orders]
                                             → [Cassandra (real-time store)]
  Failures can cause lag, retries, restarts or complete stoppage.

LAMBDA — batch path for accuracy + streaming path for low latency
  [Source] ──┬─ [Batch, nightly] ─────→ [Batch layer (accurate)]
             └─ [Streaming, real-time] → [Speed layer (fast)] → [Serving: merge both]
  Two codebases for the same logic — Kappa (streaming-only) is the modern alternative.`}</CodeBox>
      </section>

      <Divider />

      {/* ── Part 05 — ETL vs ELT vs EL ───────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 05 — ETL vs ELT vs EL" />
        <SectionTitle>ETL vs ELT vs EL — Why the Order Matters</SectionTitle>

        <Para>
          The three acronyms describe where transformation happens in the
          pipeline — not a trivial naming distinction. The position of the
          transformation step determines what tools you use, who can see and
          change the logic, and how you debug when data is wrong.
        </Para>

        <CompareTable
          headers={[
            { label: 'Pattern' },
            { label: 'Full name', color: '#00e676' },
            { label: 'Where transform happens', color: '#7b61ff' },
            { label: 'When to use', color: '#f97316' },
          ]}
          keys={['pattern', 'name', 'where', 'when']}
          rows={[
            { pattern: 'ETL', name: 'Extract → Transform → Load', where: 'Before loading — a Python/Spark pipeline does the transformation.', when: 'Sensitive source data (PII masking before landing), strict destination schema, transformation needs Python/ML.' },
            { pattern: 'ELT', name: 'Extract → Load → Transform', where: 'After loading — raw data lands first, THEN SQL/dbt transforms it in place.', when: 'A modern warehouse (Snowflake/BigQuery) is the compute engine. Logic is primarily SQL. Analysts need raw data access.' },
            { pattern: 'EL', name: 'Extract → Load (no transform)', where: 'No transformation — raw data lands exactly as received.', when: 'Landing zone / Bronze ingestion. Preserve the exact original data for audit, debugging, or reprocessing.' },
          ]}
        />

        <CodeBox label="ETL — transform BEFORE loading, in Python">{`def etl_orders(source_conn, dest_conn, watermark):
    raw = pd.read_sql("SELECT * FROM orders WHERE updated_at > %s", source_conn, params=(watermark,))
    raw = raw.drop_duplicates(subset=['order_id'])
    raw = raw[raw['amount'] > 0]
    raw['status'] = raw['status'].str.lower().str.strip()
    raw['customer_city'] = raw['customer'].apply(lambda x: x.get('city'))  # flatten JSON
    raw.to_sql('silver_orders', dest_conn, if_exists='append', index=False)`}</CodeBox>

        <CodeBox label="ELT — load raw, THEN transform with dbt inside the warehouse">{`# Step 1: EL — load raw data as-is
def extract_load_orders(source_conn, warehouse_conn, watermark):
    raw = pd.read_sql("SELECT * FROM orders WHERE updated_at > %s", source_conn, params=(watermark,))
    raw.to_sql('raw_orders', warehouse_conn, if_exists='append', index=False)

# Step 2: models/silver/orders.sql — dbt transforms the raw table in place
# SELECT order_id, amount::DECIMAL(10,2), LOWER(TRIM(status)) AS status
# FROM {{ source('raw', 'orders') }}
# WHERE amount > 0 AND LOWER(status) IN ('placed','confirmed','delivered','cancelled')
# QUALIFY ROW_NUMBER() OVER (PARTITION BY order_id ORDER BY updated_at DESC) = 1

# Illustrative only: append alone does not provide idempotency or checkpointing.
# Choose ETL or ELT for the source contract, governance and workload.`}</CodeBox>
        <Para>
          These two short examples illustrate ordering, not a complete production
          ingestion design: define tie-breaking, late-data handling, durable
          checkpoints, retry behavior, privacy controls and a safe write strategy.
          Either ETL or ELT can retain a protected source copy when permitted.
        </Para>
      </section>

      <Divider />

      {/* ── Part 06 — Pipeline Failure Modes ─────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 06 — Failure Modes" />
        <SectionTitle>How Pipelines Fail — The Complete Taxonomy</SectionTitle>

        <Para>
          Every pipeline will fail. The question is not whether but when and how
          badly. Understanding the complete taxonomy of pipeline failures is what
          lets a data engineer design pipelines that fail gracefully, recover
          automatically, and alert clearly when human intervention is needed.
        </Para>

        <CompareTable
          headers={[
            { label: 'Category' },
            { label: 'Example', color: '#f97316' },
            { label: 'Default (bad) behavior', color: '#ff4757' },
            { label: 'Correct behavior', color: '#00e676' },
          ]}
          keys={['cat', 'example', 'bad', 'good']}
          rows={[
            { cat: 'Source unavailable', example: 'DB timeout, API 503, SFTP unreachable', bad: 'Crash with error', good: 'Retry with backoff, alert if > N retries' },
            { cat: 'Source data changed', example: 'New/renamed column, type change', bad: 'Wrong data written silently', good: 'Schema validation, alert + DLQ' },
            { cat: 'Source data quality', example: 'NULL in required field, duplicate PKs', bad: 'Wrong aggregations (silent!)', good: 'Row-level validation, DLQ invalid rows' },
            { cat: 'Transformation bug', example: 'Wrong SQL logic, off-by-one date range', bad: 'Wrong data, no error', good: 'dbt tests before deploy, code review' },
            { cat: 'Resource exhaustion', example: 'OOM, disk full, API rate limit', bad: 'Crash or corrupt output', good: 'Chunked processing, proactive throttling' },
            { cat: 'Infrastructure', example: 'Network partition, pod eviction', bad: 'Timeout, mid-run failure', good: 'Backoff retry, resumable from checkpoint' },
            { cat: 'Orchestration', example: 'Dependency failed, timezone bug', bad: 'Downstream skipped silently', good: 'Explicit failure propagation, fixed UTC schedule' },
            { cat: 'SLA breach', example: 'Pipeline takes 4h instead of 1h', bad: 'Late data in dashboards', good: 'Timeout + SLA monitoring, not just failure alerts' },
          ]}
        />

        <SubSubTitle>Metrics every pipeline should record on every run</SubSubTitle>

        <CodeBox label="monitoring.pipeline_runs — the table every alert reads from">{`CREATE TABLE monitoring.pipeline_runs (
    run_id UUID PRIMARY KEY, pipeline_name VARCHAR(100) NOT NULL, run_date DATE NOT NULL,
    started_at TIMESTAMPTZ NOT NULL, finished_at TIMESTAMPTZ,
    status VARCHAR(20) NOT NULL,   -- 'running', 'success', 'failed', 'partial'
    rows_extracted BIGINT, rows_written BIGINT, rows_rejected BIGINT,
    duration_seconds DECIMAL(10,2), error_message TEXT, dlq_count INTEGER DEFAULT 0
);

-- day-over-day row count check, run after every load:
WITH ranked AS (
    SELECT *, ROW_NUMBER() OVER (
        PARTITION BY run_date ORDER BY finished_at DESC NULLS LAST, run_id DESC
    ) AS rn
    FROM monitoring.pipeline_runs
    WHERE pipeline_name = 'orders_ingestion' AND status = 'success'
), daily AS (
    SELECT run_date, rows_written,
           LAG(rows_written) OVER (ORDER BY run_date) AS prev_day_rows
    FROM ranked WHERE rn = 1
)
SELECT run_date, rows_written, prev_day_rows,
       ABS(rows_written - prev_day_rows)::numeric / NULLIF(prev_day_rows, 0) AS pct_change
FROM daily
ORDER BY run_date DESC LIMIT 30;`}</CodeBox>
        <Para>
          This compares the latest successful run per date, not necessarily
          consecutive calendar days. Zero or missing previous counts return NULL;
          monitor missing, failed and partial runs separately.
        </Para>

        <Output>{`ALERT CONDITIONS:
status = 'failed'                     → immediate alert
duration_seconds > expected * 2       → SLA warning
rows_written < expected * 0.8         → data quality alert
rows_rejected > total_rows * 0.05     → data quality alert
No row inserted for today by 8 AM    → pipeline did not run at all`}</Output>
      </section>

      <Divider />

      {/* ── Part 07 — Pipeline vs Workflow vs DAG ────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 07 — Terminology Clarity" />
        <SectionTitle>Pipeline vs Workflow vs DAG vs Job — Precise Terminology</SectionTitle>

        <Para>
          These terms are often used interchangeably but have distinct meanings
          in professional data engineering. Using them precisely in conversations,
          documentation, and code makes communication clearer.
        </Para>

        <CompareTable
          headers={[
            { label: 'Term' },
            { label: 'Precise meaning', color: '#00e676' },
            { label: 'Example', color: '#7b61ff' },
          ]}
          keys={['term', 'meaning', 'example']}
          rows={[
            { term: 'Task', meaning: 'A scheduled unit of work; external writes are not necessarily atomic if it fails.', example: 'Run dbt model fct_orders. Extract one day of orders from API.' },
            { term: 'Job', meaning: 'A single executable unit — a script, a Spark application, a dbt model run.', example: 'orders_ingestion.py — a Python script that runs once and exits.' },
            { term: 'Pipeline', meaning: 'A sequence of tasks or jobs that move data from source to sink.', example: 'Extract orders → Bronze Parquet → Silver cleaning → Gold aggregation.' },
            { term: 'Workflow', meaning: 'A coordinated set of pipelines with dependencies, schedules, and error handling.', example: 'The daily FreshCart workflow: ingest orders + customers + products, then Silver, then Gold.' },
            { term: 'DAG', meaning: 'Directed Acyclic Graph — the graph representation of a workflow, used in Airflow.', example: 'An Airflow DAG with 12 tasks: 3 extraction → 2 validation → 4 dbt → 3 alert.' },
            { term: 'Orchestrator', meaning: 'The system that schedules and executes workflows.', example: 'Apache Airflow, Prefect, Dagster, dbt Cloud, GitHub Actions.' },
          ]}
        />
      </section>

      <Divider />

      {/* ── Part 08 — Pipeline Code Quality ──────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 08 — Writing Pipeline Code" />
        <SectionTitle>What Good Pipeline Code Looks Like</SectionTitle>

        <Para>
          A pipeline that is correct but unreadable, untestable, and unmaintainable
          is a liability. Production pipelines run for years, and the person who
          wrote a particular branch condition three years ago is rarely around to
          explain it. Good pipeline code is self-documenting, testable at every
          layer, and structured so changes can be made safely.
        </Para>

        <SubSubTitle>Setup — imports, constants, and validated config</SubSubTitle>

        <Para>
          The docstring at the top states the schedule, the owner, and —
          explicitly — what guarantees the example does and does not provide.
          Config reads required environment variables at
          import time, so a missing variable fails immediately on startup
          rather than partway through a run.
        </Para>

        <CodeBox label="orders_ingestion_pipeline.py — header and configuration">{`"""
Daily orders ingestion: PostgreSQL source → S3 Bronze Parquet
Schedule: 00:30 UTC daily, previous day. Owner: data-team@freshcart.com
Output: isolated staging files; no automatic publication or checkpoints.
Rerun: writes a new run prefix; reconcile and publish explicitly.
"""
import os, json, logging, uuid
from datetime import date, datetime, timedelta, timezone
from pathlib import Path
from typing import Iterator
import psycopg2
import pyarrow as pa
import pyarrow.parquet as pq
import pyarrow.fs as pafs

BATCH_SIZE     = 100_000
DLQ_DIR        = Path('/data/dlq')

class Config:
    db_url:  str = os.environ['SOURCE_DB_URL']
    s3_path: str = os.environ['S3_OUTPUT_PATH']

ORDER_SCHEMA = pa.schema([
    pa.field('order_id', pa.int64(), nullable=False),
    pa.field('amount', pa.decimal128(18, 2), nullable=False),
    pa.field('status', pa.string(), nullable=False),
    pa.field('created_at', pa.timestamp('us', tz='UTC'), nullable=False),
])`}</CodeBox>

        <SubSubTitle>Extraction and validation — small, single-purpose functions</SubSubTitle>

        <Para>
          Each function does exactly one job and can be tested in isolation.{' '}
          <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>extract_orders</code>{' '}
          is the only place that touches a database connection; <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>validate_row</code>{' '}
          is a pure function with no I/O at all, so its rejection logic can be
          unit-tested with plain dictionaries — no database or mock connection
          required.
        </Para>

        <CodeBox label="Each function does one thing and has a clear name">{`def extract_orders(conn, run_date: date) -> Iterator[dict]:
    """Extract a fixed UTC window; the source can change between runs."""
    start_ts = datetime(run_date.year, run_date.month, run_date.day, tzinfo=timezone.utc)
    end_ts   = start_ts + timedelta(days=1)
    with conn.cursor('orders_cursor') as cur:   # server-side cursor: streams rows
        cur.execute("SELECT order_id, amount, status, created_at FROM orders WHERE created_at >= %s AND created_at < %s",
                     (start_ts, end_ts))
        for row in cur:
            yield dict(zip([d[0] for d in cur.description], row))

def validate_row(row: dict) -> tuple[dict | None, str | None]:
    """Pure function — no I/O, fully unit-testable."""
    from decimal import Decimal
    if type(row.get('order_id')) is not int or row['order_id'] <= 0:
        return None, 'missing_order_id'
    amount = row.get('amount')
    if not isinstance(amount, Decimal) or not amount.is_finite() or amount <= 0:
        return None, 'invalid_amount'
    if row.get('status') not in ('placed', 'confirmed', 'delivered', 'cancelled'):
        return None, 'invalid_status'
    created = row.get('created_at')
    if not isinstance(created, datetime) or created.tzinfo is None or created.utcoffset() is None:
        return None, 'invalid_created_at'
    return row, None

def write_parquet_batch(rows: list[dict], path: str, filesystem) -> None:
    table = pa.Table.from_pylist(rows, schema=ORDER_SCHEMA)
    pq.write_table(table, path, filesystem=filesystem, compression='zstd')`}</CodeBox>

        <SubSubTitle>Orchestration — wiring extract, validate, and load together</SubSubTitle>

        <Para>
          <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>run()</code> is
          the only function that calls the other three — it streams rows
          through extraction and validation, batches the valid ones into
          Parquet staging writes, and records rejection categories locally. This is
          not a published, checkpointed or automatically idempotent pipeline:
          a failed or repeated run has a separate staging prefix.
        </Para>

        <CodeBox label="run() — the main function, and its entry point">{`def run(run_date: date) -> dict:
    run_id, log = str(uuid.uuid4()), logging.getLogger('orders_ingestion')
    stats = {'run_id': run_id, 'rows_extracted': 0, 'rows_written': 0, 'rows_rejected': 0}
    log.info('Pipeline started: run_date=%s run_id=%s', run_date, run_id)

    filesystem, root = pafs.FileSystem.from_uri(Config.s3_path)
    staging = f'{root.rstrip("/")}/date={run_date}/run-{run_id}'
    filesystem.create_dir(staging, recursive=True)
    DLQ_DIR.mkdir(parents=True, exist_ok=True)
    conn, batch, chunk = psycopg2.connect(Config.db_url), [], 0
    try:
        for row in extract_orders(conn, run_date):
            stats['rows_extracted'] += 1
            clean, error = validate_row(row)
            if error:
                stats['rows_rejected'] += 1
                with open(DLQ_DIR / f'orders_{run_date}_{run_id}.ndjson', 'a') as f:
                    f.write(json.dumps({'error': error}) + '\\n')
                continue
            batch.append(clean)
            if len(batch) >= BATCH_SIZE:
                chunk += 1
                write_parquet_batch(batch, f'{staging}/part-{chunk:05d}.parquet', filesystem)
                stats['rows_written'] += len(batch)
                batch = []
        if batch:
            chunk += 1
            write_parquet_batch(batch, f'{staging}/part-{chunk:05d}.parquet', filesystem)
            stats['rows_written'] += len(batch)
    finally:
        conn.close()

    stats['staging_path'] = staging
    if stats['rows_rejected']:
        raise RuntimeError(f"Run incomplete: {stats['rows_rejected']} rejected rows; run_id={run_id}")
    log.info('Pipeline staged: %s', stats)
    return stats

if __name__ == '__main__':
    import sys
    logging.basicConfig(level=logging.INFO, format='%(message)s')
    run_date = date.fromisoformat(sys.argv[1]) if len(sys.argv) > 1 else datetime.now(timezone.utc).date() - timedelta(days=1)
    run(run_date)`}</CodeBox>

        <Output>{`Pipeline started
...
RuntimeError: Run incomplete: 420 rejected rows; run_id=a1f9-...
$ echo $?
1   # the staged output must not be published as a complete run`}</Output>
        <Para>
          Validate counts, keys and file inventory before an explicitly coordinated
          publish. A new run prefix does not deduplicate data if readers scan all
          prefixes; use a manifest or transactional table format. This local file
          records error categories only and cannot replay a rejected record. A
          production quarantine needs approved durable payloads or references,
          access controls, retention and a remediation process.
          The server-side cursor holds a source transaction while processing; size
          batches and source isolation must be reviewed with the database owner.
        </Para>
      </section>

      <Divider />

      {/* ── Part 09 — Misconceptions ──────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="myth">
        <SectionTag text="// Part 09 — Misconceptions" />
        <SectionTitle>Five Misconceptions About Data Pipelines</SectionTitle>

        {[
          {
            wrong: '"A pipeline that runs without errors is a working pipeline"',
            right: 'This lesson\'s Real World fragile pipeline and its Error Library both show the opposite: dropna() silently deletes rows, a bad filter silently excludes a category, and the run still reports success. The most dangerous failure mode in a pipeline produces no error at all — Part 06\'s row-count and value-range monitoring exists specifically to catch what "no error" doesn\'t.',
          },
          {
            wrong: '"ETL and ELT are basically the same thing with the letters reordered"',
            right: 'The order changes where transformation runs and what lands in the destination. ELT often retains raw data, but ETL can also preserve an authorized raw copy. Reprocessing depends on actual retention, source versions and permissions.',
          },
          {
            wrong: '"A DAG and a pipeline are interchangeable terms — everyone knows what you mean"',
            right: 'Part 07 exists because they answer different questions — "the pipeline is slow" is about data processing logic, "the DAG failed" is usually about one specific task inside an orchestrator. A single Airflow DAG commonly wraps several distinct pipelines; conflating the terms makes incident communication genuinely ambiguous, not just informally imprecise.',
          },
          {
            wrong: '"Idempotency and resumability are two names for the same property"',
            right: 'They solve different failure moments — idempotency (Part 03, Principle 01) is about what happens when the SAME work runs twice; resumability (Principle 02) is about not having to redo work that already succeeded before a crash. A pipeline can be idempotent but not resumable (safe to rerun from scratch, but slow to do so) or resumable but not idempotent (picks up from a checkpoint, but duplicates rows if the checkpoint save itself failed).',
          },
          {
            wrong: '"Full extraction is just the simple/beginner version of incremental extraction"',
            right: 'Full extraction is the CORRECT choice for small reference tables and sources with no reliable changed-at column — Part 02 lists it as a legitimate pattern, not a shortcut to graduate out of. The mistake is using it by default on tables large enough that incremental extraction is the only thing that keeps source load and pipeline duration reasonable.',
          },
        ].map((item, i) => (
          <div key={i} style={{
            background: 'var(--surface)', border: '1px solid var(--border)',
            borderRadius: 10, padding: '20px 24px', marginBottom: 16,
          }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--red)', marginBottom: 8, fontFamily: 'var(--font-mono)' }}>
              ✕ &quot;{item.wrong}&quot;
            </div>
            <div style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.7 }}>{item.right}</div>
          </div>
        ))}
      </section>

      <Divider />

      {/* ── Part 10 — Real World ──────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="story">
        <SectionTag text="// Part 10 — Real World" />
        <div style={{
          fontSize: 10, fontWeight: 700, letterSpacing: '.12em',
          textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 12,
          fontFamily: 'var(--font-mono)',
        }}>
          💼 What This Looks Like at Work
        </div>
        <SectionTitle>Auditing a Fragile Pipeline and Redesigning It</SectionTitle>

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
            Scenario — FreshCart · Pipeline audit task
          </div>

          <Para>
            You are asked to audit the existing orders pipeline and identify what
            is fragile about it. Here is the original pipeline code you inherit:
          </Para>

          <CodeBox label="Original fragile pipeline — find all the violations">{`# ORIGINAL PIPELINE (from a junior engineer two years ago)
import psycopg2
import pandas as pd

conn = psycopg2.connect("postgresql://admin:password123@prod-db-01:5432/orders")

df = pd.read_sql("SELECT * FROM orders", conn)        # PROBLEM 1
df['amount'] = df['amount'].astype(float)              # PROBLEM 2
df = df.dropna()                                       # PROBLEM 3
df.to_sql('silver_orders', warehouse_conn, if_exists='replace')  # PROBLEM 4
print("done")                                          # PROBLEM 5`}</CodeBox>

          <Para>
            <strong>Problem 1 — Full extraction every run:</strong> reads all 180
            million rows every morning, taking 4 hours and slowing production.
            No incremental pattern (violates Source Isolation).
          </Para>
          <Para>
            <strong>Problem 2 — Silent type casting failure:</strong>{' '}
            <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>astype(float)</code>{' '}
            crashes the entire pipeline the moment one vendor sends a non-numeric
            amount, which happens weekly (violates Data Quality Enforcement).
          </Para>
          <Para>
            <strong>Problem 3 — Silent data deletion:</strong>{' '}
            <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>dropna()</code>{' '}
            drops every row with any null — orders missing a promo_code (the
            majority) vanish, and revenue metrics are quietly wrong.
          </Para>
          <Para>
            <strong>Problem 4 — Truncate-and-replace every run:</strong>{' '}
            <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>if_exists=&apos;replace&apos;</code>{' '}
            drops and recreates the table. The timing and reader impact depend on
            the database and transaction behavior; the operation can also affect
            grants, indexes and dependencies.
          </Para>
          <Para>
            <strong>Problem 5 — No observability:</strong> the only output is
            &ldquo;done&rdquo; — no row counts, no timing, no run ID to debug with.
          </Para>

          <Para>
            The Part 08 example improves structure, uses a fixed daily window,
            validates records and stages batches with run-level metrics. It does
            not implement database upserts, durable checkpoints or automatic
            publication. A real redesign must add those guarantees where needed,
            measure source load and validate recovery before claiming an improvement.
          </Para>
        </div>
      </section>

      <Divider />

      {/* ── Part 11 — Interview Prep ──────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="prep">
        <SectionTag text="// Part 11 — Interview Prep" />
        <SectionTitle>5 Interview Questions — With Complete Answers</SectionTitle>

        {[
          {
            q: 'Q1. What is a data pipeline and what are its key components?',
            a: `A data pipeline is a system that moves data from one or more sources to one or more destinations, applying transformations along the way. The pipeline reliably, repeatably, and observably executes this movement.

Every pipeline has the same core components regardless of complexity. The source is where data originates — a relational database, an API, a file drop, a message stream. Extraction is the mechanism that reads data from the source, which might be a SQL query, an HTTP request, a file read, or a CDC stream subscription. Transformation is any operation that changes the data — type casting, deduplication, filtering, joining to other tables, aggregating, or applying business logic. Loading is the write operation that places transformed data into the destination. The sink is the destination — a data warehouse, a data lake, another database, a Kafka topic.

Around these core components sit the operational layers that make the pipeline reliable: orchestration (what schedules and runs the pipeline and manages dependencies between pipelines), monitoring (what tells you the pipeline ran, how long it took, and whether the output is correct), error handling (what captures and routes failures without crashing the entire pipeline), and checkpointing (what allows the pipeline to resume from where it left off after a failure).

A mature pipeline is not just correct — it is also idempotent (safe to rerun), resumable (survives failures mid-run), observable (state is visible at all times), and respectful of its source system (does not harm production databases with analytical queries).`,
          },
          {
            q: 'Q2. What is the difference between ETL and ELT? Which is preferred in modern data engineering?',
            a: `ETL (Extract, Transform, Load) performs transformation before data reaches the destination. A Python or Spark pipeline reads from the source, cleans and reshapes the data in memory, and writes clean, typed data to the destination. The destination receives already-transformed data.

ELT (Extract, Load, Transform) lands raw data in the destination first, then performs transformation inside the destination using SQL. The data warehouse or data lake receives raw data, and a separate transformation step (typically dbt models) applies cleaning, typing, and business logic to produce clean tables within the same system.

ELT can use warehouse compute and make SQL transformations accessible to analytics teams; dbt can version, test and document those transformations. Performance depends on data, architecture and cost. Either pattern can retain a protected source copy when allowed; reprocessing requires retained inputs, compatible schemas and dependencies.

ETL remains appropriate when transformation must happen before data can be safely loaded — PII masking before raw data touches the warehouse, ML feature engineering that requires Python, complex JSON flattening, or transformations that require libraries unavailable in SQL.`,
          },
          {
            q: 'Q3. What does it mean for a pipeline to be idempotent and why is this property critical?',
            a: `            An idempotent operation has the same intended effect when repeated with the same input. A fixed date parameter does not make the source immutable, and idempotency alone does not guarantee deterministic ordering, concurrency safety or complete recovery.

Idempotency is critical because pipeline failures and reruns are not exceptions — they are routine operational events. Network timeouts, database connection failures, API rate limits, infrastructure restarts, and bugs that require reprocessing all result in pipelines being re-executed. A pipeline that is not idempotent turns each of these routine events into a data quality incident: duplicate records inflate metrics, partial states cause inconsistencies, and manual cleanup is required before normal operation can resume.

Unique business keys, version-aware upserts and fixed extraction bounds are useful building blocks. Define conflict and tie handling, external side effects, late-arriving records, and how checkpoints and published data commit together. A rerun for the same bounds can see different records.

In practice, validate the retry and concurrency policy before rerunning, including whether partial data or external side effects already exist. Reconcile results after recovery.`,
          },
          {
            q: 'Q4. A pipeline has been running successfully for six months and suddenly starts producing incorrect aggregation results. No code was changed. How would you diagnose this?',
            a: `Silent data correctness failures — no error, pipeline reports success, but the output is wrong — are the hardest class of pipeline problems to diagnose. When no code changed, the issue is almost certainly in the data itself or the environment around the pipeline.

My diagnostic sequence would be the following.

First, identify when the problem started. Compare the current wrong output to historical correct output to find the first date where the values diverge. This narrows the possible causes to events that occurred around that date.

Second, check for source schema changes on or before that date. A new column added upstream, a column renamed, or a data type changed — any of these can silently change pipeline behaviour. Query information_schema.columns or ask the source team for their schema change log around that date.

Third, check for data volume anomalies. Run the pipeline's row count against the source for the affected date range and compare to a known-good reference period. A sudden drop in row count (rows being filtered that previously were not) or a sudden increase (rows being duplicated that previously were not) points to a filtering or join condition change.

Fourth, check the distribution of key columns. If the pipeline aggregates by status, check whether a new status value appeared that the pipeline's WHERE clause excludes. If there are new NULL values in a column previously free of NULLs, check how NULLs affect the aggregation.

Fifth, check for infrastructure changes — database version upgrades, library version changes in the pipeline environment, timezone configuration changes on the server. These can silently change how date arithmetic, string comparison, or numeric precision works.

The common root causes: a source team added a new category value that existing filters silently excluded, a null appeared in a column used in a non-null-safe aggregation, or a timezone configuration change shifted date boundaries.`,
          },
          {
            q: 'Q5. What is the difference between a pipeline and a DAG?',
            a: `A pipeline is a logical concept — a system that moves data from a source to a destination through a sequence of transformations. It describes what the data flow does.

A DAG (Directed Acyclic Graph) is a mathematical structure used to represent the dependencies between tasks in a workflow. Each node in the DAG is a task, and each directed edge represents a dependency — this task must complete before that task can start. "Acyclic" means there are no circular dependencies: no task depends on itself, directly or indirectly.

In Apache Airflow — the dominant workflow orchestration tool in data engineering — a DAG is the code representation of a workflow. Each Airflow DAG defines a set of tasks and their dependencies, a schedule for when to run, and configuration for retries, timeouts, and alerting. A single Airflow DAG often orchestrates multiple pipelines — for example, the daily FreshCart DAG might contain tasks for extracting orders, extracting customers, running dbt Silver models, running dbt Gold models, and sending a completion notification. Each of these tasks is a pipeline (or part of one), and the DAG defines their execution order and dependency relationships.

The distinction matters practically: a pipeline can exist without a DAG (a cron job running a Python script has no DAG representation), and a DAG can contain many pipelines. When engineers say "the DAG failed," they usually mean a specific task within the Airflow DAG failed, not the entire data flow. When they say "the pipeline is slow," they usually mean the data processing logic is slow, independent of how it is scheduled. Using the terms precisely prevents confusion during incident response.`,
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
            q: 'Reaching for dropna() as a general-purpose cleaning step',
            a: 'dropna() with no subset argument removes a row if ANY column is null, not just the ones that matter — Part 10\'s fragile pipeline example loses most of its orders this way because promo_code is legitimately null on most rows. Always scope it: dropna(subset=["order_id", "amount"]).',
          },
          {
            q: 'Using if_exists="replace" on a table anything else depends on',
            a: 'Replace can drop and recreate a table, impacting readers, grants, indexes and dependencies. Visibility and locking vary by database. Validate staged data and use a tested publication strategy suited to the platform.',
          },
          {
            q: 'Treating "the pipeline finished without an exception" as proof it worked correctly',
            a: 'This lesson\'s Real World and Error Library both show pipelines that ran cleanly to completion while silently deleting or filtering out rows. Absence of an exception is not evidence of correctness — a row-count check comparing output to source is.',
          },
          {
            q: 'Picking ETL or ELT by habit rather than by where the transformation actually needs to happen',
            a: 'Part 05 isn\'t a stylistic choice — PII masking has to happen in ETL before data lands anywhere it shouldn\'t, while most business logic belongs in ELT/dbt so raw data stays available for reprocessing. Check which constraint actually applies before defaulting to whichever pattern you used last time.',
          },
          {
            q: 'Assuming a pipeline is done being designed once it moves data correctly on the happy path',
            a: 'Part 03\'s eight principles are not features to add later — Resumability, Isolation, and Minimal Footprint in particular are structural decisions that are expensive to retrofit once a pipeline is already in production and other systems depend on its current behavior.',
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
            error: `Pipeline succeeds but row count in destination is 30% lower than source — no error raised, no rows in DLQ`,
            cause: 'A silent filter is removing rows. The most common culprit is a dropna() call or a WHERE clause condition that filters out rows with NULL in a column that recently started receiving NULLs. The pipeline reports success because technically it ran without errors — it just filtered more rows than expected. This is why row count validation is part of every production pipeline.',
            fix: 'Reconcile extracted, intentionally filtered, rejected and written counts against the business contract; handle a valid zero-row input separately. Audit filters and null handling. A fixed 5% threshold is only an example and can miss serious errors.',
          },
          {
            error: `Pipeline fails with "relation silver_orders does not exist" after running successfully in development — production uses a different schema`,
            cause: 'The pipeline hardcodes the table name without a schema qualifier, and the default search_path differs between the development and production database users. In development, the pipeline user\'s default schema is silver. In production, the default schema is public, and silver is a separate schema that must be explicitly qualified.',
            fix: 'Always use fully-qualified table names in pipeline code: silver.orders not orders. This is explicit, portable, and fails clearly if the schema does not exist. Set the search_path explicitly in the database connection: connection.cursor().execute("SET search_path = silver, public") immediately after connecting. Add a startup check that verifies the required schemas and tables exist before processing any data.',
          },
          {
            error: `Two pipeline instances ran simultaneously and produced duplicate rows — the pipeline does not have concurrency protection`,
            cause: 'The Airflow DAG did not have max_active_runs=1 set, or a manual backfill triggered while the scheduled run was already executing. Both instances extracted the same data, both wrote it with INSERT (not upsert), and both committed successfully — creating duplicates that now exist in the destination.',
            fix: 'Limit overlapping scheduled DAG runs where appropriate and enforce a unique business key in the destination. Design transaction, ordering and side-effect policies for concurrent writers; an upsert or scheduler setting alone does not guarantee correct results.',
          },
          {
            error: `Checkpoint file is corrupt — pipeline fails with JSON decode error on startup and cannot resume`,
            cause: 'The pipeline was killed (SIGKILL or OOMKilled by Kubernetes) while writing the checkpoint file, leaving a partial JSON write on disk. The next run tries to load the checkpoint, fails to parse the incomplete JSON, and crashes before processing any data.',
            fix: 'Stop and alert on a corrupt checkpoint; restore a verified checkpoint or follow an approved replay procedure. A same-filesystem atomic replace can prevent partial visibility but is not atomic with a remote database write and has durability requirements. Starting from scratch is safe only when replay and all side effects have been verified as idempotent.',
          },
          {
            error: `dbt run succeeds but the Gold model has wrong totals — a Silver model it depends on also ran successfully`,
            cause: 'A transformation bug in the Silver model produces wrong intermediate values that do not trigger any test failures because the tests only check for nulls and uniqueness, not value correctness. The Gold model aggregates the wrong Silver data, producing wrong totals. This is the "pipeline succeeds but data is wrong" scenario — the most dangerous failure mode because no alert fires.',
            fix: 'Add value-correctness tests to dbt models, not just structural tests. For financial models: dbt_utils.accepted_range on revenue columns (must be positive), custom test that total Silver revenue matches total source revenue within 1%, row count test that Silver row count is within 5% of last 7 days average. For the immediate incident: identify the first date where the Silver values are wrong, revert the model change that caused it (git revert), run dbt for the affected date range to reprocess. Add the missing tests before re-merging the feature that caused the bug.',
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

      <DEWorkshop title="Define what success means at every stage"
        objective="Specify observable input/output contracts and prevent a successful task from publishing incomplete data."
        prerequisites="Python/SQL basics and full versus incremental extraction.">
        <p>Imagine a five-stage orders pipeline. Extraction returns zero rows because the source is genuinely quiet—or because an exception was swallowed. Both cases can produce an empty file. A useful pipeline records why it is empty and whether the source interval was successfully checked.</p>
        <WorkshopCode>{`Stage        Required evidence before advancing
Extract      fixed interval, source snapshot/cursor, request succeeded
Land         manifest, record count, object version or checksum
Validate     accepted + quarantined = extracted; required fields checked
Transform    declared output grain and deterministic business rules
Publish      reconciled staged output becomes visible as one version
Complete     run ID, code/input versions, counts, freshness and outcome`}</WorkshopCode>
        <p>A manifest says which inputs belong to this run. It prevents a listing operation from accidentally including an in-progress file or a file from another interval. Publication should depend on successful validation, not merely on a file appearing at a path.</p>
        <h3>Practice: classify three outcomes</h3>
        <p>For a valid empty day, a partial source response and a run with quarantined records, decide whether consumers may receive a new dataset version. Name the status each should carry.</p>
        <WorkshopAnswer>
          <p>A verified empty day can publish a complete empty result. A partial response cannot claim completeness. Quarantined records require an explicit consumer policy: finance may block publication while a less critical exploratory dataset may publish a visibly degraded result. All three need different operational signals.</p>
          <p>Assessment: draw the boundary where staged work becomes consumer-visible, identify the idempotency key and show how a failure just before and just after publication is recovered.</p>
        </WorkshopAnswer>
        <h3>Practice: trace a failure across the checkpoint boundary</h3>
        <p>Suppose the source provides records A and B in a fixed interval. The
          destination writes A, then the worker crashes before B and before saving
          the checkpoint. List what a consumer can see, what the next run reads,
          and whether retrying can duplicate A. Repeat the exercise for a crash
          immediately after the destination commits both records and the checkpoint.
          Include a late-committing source transaction whose update timestamp is
          earlier than the saved upper bound.</p>
        <WorkshopAnswer>
          <p>With one destination transaction covering both records and the
            checkpoint, a failure before commit rolls back that unit; a failure
            after commit resumes from the committed checkpoint. With separate
            commits, A can already be visible while the checkpoint is old, so a
            retry must safely replay A. A timestamp assigned before source commit
            can still be missed despite using the source clock. Use a documented
            source change position or bounded overlap plus reconciliation, and
            treat out-of-bound late changes as a recovery scenario.</p>
          <p>Also identify who can see staging files. A unique run path avoids
            overwriting a previous run, but it does not stop a broad prefix scan
            from reading incomplete or duplicate runs. Publication needs a
            validated manifest or table transaction and an explicit consumer
            policy. Keep rejected records protected and alert on partial results.</p>
        </WorkshopAnswer>
        <p>References: <a href="https://www.postgresql.org/docs/current/sql-insert.html">PostgreSQL INSERT and conflict handling</a>, <a href="https://www.postgresql.org/docs/current/transaction-iso.html">transaction isolation</a>, and <a href="https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dag-run.html">Airflow DAG runs</a>. Next implementation: <a href="/learn/data-engineering/batch-pipeline-from-scratch">build and test a complete local pipeline</a>.</p>
      </DEWorkshop>

      <KeyTakeaways items={[
        'A data pipeline moves data from sources to sinks through transformations. Every pipeline has the same anatomy: Source → Extraction → Transformation → Loading → Sink, with Orchestration and Monitoring around it. The technology changes; the anatomy does not.',
        'Full extraction and incremental extraction have different source-load, correctness and recovery tradeoffs. Choose using the source contract, workload and available change history rather than a fixed row-count threshold.',
        'Full replace, append and upsert require different publication and conflict policies. Validate transaction boundaries, locks, keys, late records and concurrent writers.',
        'ETL transforms before loading; ELT transforms after loading. Both require governance and may retain a protected source copy when permitted.',
        'The eight design principles: Idempotency, Resumability, Observability, Isolation, Data Quality Enforcement, Source Isolation, Atomicity at the right granularity, Minimal Footprint. Apply all eight and pipelines become reliable infrastructure. Ignore them and they become fragile scripts.',
        'Idempotency requires explicit keys, version ordering, side-effect handling and safe publication. Fixed windows reproduce bounds, not necessarily the changing source data.',
        'The most dangerous pipeline failure is silent data incorrectness — the pipeline reports success but the data is wrong. Prevent it with row count validation after every run, value range checks in dbt tests, and comparing output row counts to source row counts.',
        'Pipeline topologies: linear (one source, one sink), fan-out (one source, multiple sinks), fan-in (multiple sources, one sink), DAG (multiple stages with dependencies). Each topology has different failure modes and parallelism opportunities.',
        'Write pipeline runs metadata to a monitoring table: run_id, pipeline_name, started_at, finished_at, status, rows_extracted, rows_written, rows_rejected, duration_seconds. Alert on failures, SLA breaches, and anomalous row counts — not just outright failures.',
        'A pipeline and a DAG are not the same thing. A pipeline is a data flow. A DAG is the dependency graph that orchestrates multiple pipelines or tasks. An Airflow DAG for the morning data platform may contain 15 tasks across 6 pipelines.',
      ]} />


      {/* ── Next Module CTA ──────────────────────────────────────────────── */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '24px', marginTop: 40 }}>
        <p style={{ fontSize: 10, color: 'var(--muted)', letterSpacing: '.12em', textTransform: 'uppercase', fontFamily: 'var(--font-mono)', fontWeight: 700, margin: '0 0 10px' }}>
          What comes next
        </p>
        <p style={{ fontSize: 15, color: 'var(--text)', lineHeight: 1.85, margin: '0 0 20px' }}>
          Lesson 21 covers the three processing models — batch, streaming, and micro-batch — with real latency and throughput numbers so you can match the right model to any business requirement.
        </p>
        <Link href="/learn/data-engineering/batch-vs-streaming" style={{ background: '#00e676', color: '#000', padding: '11px 24px', borderRadius: 7, fontWeight: 700, fontSize: 13, textDecoration: 'none', display: 'inline-block' }}>
          Lesson 21 → Batch vs Streaming vs Micro-Batch
        </Link>
      </div>
    </LearnLayout>
  )
}
