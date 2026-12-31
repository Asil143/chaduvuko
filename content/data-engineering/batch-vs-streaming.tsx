import type { Metadata } from 'next'
import { LearnLayout } from '@/components/content/LearnLayout'
import Link from 'next/link'
import { Callout } from '@/components/content/Callout'
import { KeyTakeaways } from '@/components/content/KeyTakeaways'
import { DEWorkshop, WorkshopCode, WorkshopAnswer } from '@/components/content/DEWorkshop'

export const metadata: Metadata = {
  title: 'Batch vs Streaming vs Micro-Batch — Data Engineering | Chaduvuko',
  description:
    'The real differences between batch, streaming, and micro-batch processing — when each is the right choice, the trade-offs nobody talks about, and how modern systems blend all three.',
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

export default function BatchVsStreamingModule() {
  return (
    <LearnLayout
      title="Batch vs Streaming vs Micro-Batch"
      description="When each processing model is right, the trade-offs nobody talks about, and how modern systems blend all three."
      section="Data Engineering — Lesson 21"
      readTime="55 min"
    >

      {/* ── Part 01 — The Core Question ──────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 01 — The Core Question" />
        <SectionTitle>The Question Is Not Which Is Better — It Is Which Fits the Problem</SectionTitle>

        <Para>
          Streaming is not always better than batch. Batch is not always the safe
          conservative choice. Micro-batch is not a compromise that gets the best
          of both worlds — it has its own distinct trade-offs. The choice between
          these three processing models is a fundamental architectural decision
          that affects everything downstream: infrastructure cost, operational
          complexity, latency guarantees, and failure modes.
        </Para>

        <Para>
          Most real-world data platforms use all three simultaneously. A mature
          FreshCart data platform has: a nightly batch job that reprocesses the
          full day's orders for the finance report (batch), a Kafka consumer that
          updates the real-time delivery tracking dashboard (streaming), and an
          hourly Spark job that updates customer segmentation (micro-batch).
          Understanding when each model is appropriate — not which one to use
          everywhere — is the skill this lesson builds.
        </Para>

        <HighlightBox>
          <div style={{
            fontSize: 14, fontWeight: 800, color: 'var(--text)',
            fontFamily: 'var(--font-display)', marginBottom: 16,
          }}>
            The core trade-off axis
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
            {[
              {
                model: 'Batch',
                color: '#00e676',
                latency: 'Minutes to hours',
                complexity: 'Low',
                cost: 'Low (run occasionally)',
                correctness: 'Depends on data completeness and reruns',
                tagline: 'Bounded work; freshness depends on schedule.',
              },
              {
                model: 'Micro-Batch',
                color: '#7b61ff',
                latency: 'Seconds to minutes',
                complexity: 'Medium',
                cost: 'Medium (runs frequently)',
                correctness: 'Depends on state, replay and late-data policy',
                tagline: 'Frequent bounded work with ongoing state.',
              },
              {
                model: 'Streaming',
                color: '#f97316',
                latency: 'Milliseconds to seconds',
                complexity: 'High',
                cost: 'Depends on workload and deployment',
                correctness: 'Requires explicit ordering and recovery policies',
                tagline: 'Low-latency potential with operational trade-offs.',
              },
            ].map((item) => (
              <div key={item.model} style={{
                background: 'var(--bg2)', border: `1px solid ${item.color}30`,
                borderTop: `3px solid ${item.color}`,
                borderRadius: 10, padding: '16px 18px',
              }}>
                <div style={{
                  fontSize: 14, fontWeight: 800, color: item.color,
                  fontFamily: 'var(--font-display)', marginBottom: 12,
                }}>{item.model}</div>
                {[
                  ['Latency', item.latency],
                  ['Complexity', item.complexity],
                  ['Cost', item.cost],
                  ['Correctness', item.correctness],
                ].map(([k, v]) => (
                  <div key={k} style={{ marginBottom: 6 }}>
                    <div style={{
                      fontSize: 9, fontWeight: 700, color: 'var(--muted)',
                      fontFamily: 'var(--font-mono)', letterSpacing: '.1em',
                      textTransform: 'uppercase', marginBottom: 1,
                    }}>{k}</div>
                    <div style={{ fontSize: 12, color: 'var(--text)', lineHeight: 1.4 }}>{v}</div>
                  </div>
                ))}
                <div style={{
                  fontSize: 11, color: item.color, fontStyle: 'italic',
                  marginTop: 10, borderTop: '1px solid var(--border)', paddingTop: 8,
                }}>{item.tagline}</div>
              </div>
            ))}
          </div>
        </HighlightBox>

        <Para>
          These ranges describe examples, not guarantees. A schedule or trigger is
          not an end-to-end freshness SLA: ingestion delay, queueing, processing,
          retries and serving refresh all contribute. Cost and operational burden
          depend on utilization, workload and the services already in place.
        </Para>

        <TryThis>
          Name a dashboard or report you use regularly and ask: how stale could
          its data be before anyone would actually notice or act differently?
          If the honest answer is &ldquo;a few minutes,&rdquo; it almost certainly doesn&rsquo;t
          need streaming — Part 07&rsquo;s decision framework is built to make that
          call precisely.
        </TryThis>
        <Para>
          FreshCart is a fictional teaching scenario. References to companies
          illustrate possible use cases, not verified claims about their current
          internal architectures or live data.
        </Para>
      </section>

      <Divider />

      {/* ── Part 02 — Batch Processing ───────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 02 — Batch Processing" />
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18 }}>
          <div style={{
            background: 'rgba(0,230,118,0.12)', border: '2px solid #00e676',
            borderRadius: 10, padding: '6px 14px',
            fontSize: 13, fontWeight: 900, color: '#00e676',
            fontFamily: 'var(--font-mono)',
          }}>BATCH</div>
          <h2 style={{
            fontSize: 'clamp(20px,2.5vw,26px)', fontWeight: 900,
            letterSpacing: '-1px', color: 'var(--text)', margin: 0,
            fontFamily: 'var(--font-display)',
          }}>Batch Processing — The Foundation</h2>
        </div>

        <Para>
          Batch processing processes a bounded set of data in one execution.
          A batch can be scheduled, triggered by an event or started manually.
          It reads its defined scope, processes it, writes results and exits;
          later executions have their own bounded inputs and recovery policies.
        </Para>

        <Para>
          Batch processing is often a useful starting point when freshness and
          recovery requirements permit it. A clear start, end and scope can make
          operations easier, but reproducible input versions, safe reruns and
          explicit success criteria still require design.
        </Para>
        <Para>
          A bounded input can be a file, an offset range or a database snapshot;
          its boundary must be specified independently of how the job is triggered.
        </Para>

        <SubSubTitle>How batch processing works internally</SubSubTitle>

        <CodeBox label="One batch pipeline execution, start to finish">{`T=06:00  Pipeline starts (triggered by cron or Airflow)
         Run parameters: run_date = 2026-03-17

T=06:01  Extract phase:
         Read all orders WHERE date = '2026-03-17'
         → 48,234 rows fetched from PostgreSQL replica
         → Written to S3 Bronze as Parquet

T=06:08  Transform phase (dbt):
         dbt run --select models/silver/orders.sql
         → 48,187 rows cleaned and typed, 47 rows rejected (to DLQ)
         → Written to silver.orders partition date=2026-03-17

T=06:14  Aggregate phase (dbt Gold):
         dbt run --select models/gold/daily_revenue.sql
         → Computes SUM, COUNT, AVG per store per category

T=06:17  PIPELINE EXITS — 47 rejected rows require an explicit consumer policy.
         Do not claim a complete dataset until the policy and reconciliation pass.
         Next run: T+24h at 06:00`}</CodeBox>

        <Output>{`WHAT HAPPENS BETWEEN T=06:17 AND T=06:00 NEXT DAY:
The batch process exits; schedulers, storage and other services may still
consume resources. Data written between runs accumulates, waiting for next
batch. A customer who placed an order at 08:00 PM won't see it in
analytics until 06:17 AM the NEXT day (~10 hour latency).

THIS IS FINE when the business question is "what was yesterday's revenue?"
THIS IS NOT FINE when the question is "is there fraud happening RIGHT NOW?"`}</Output>

        <SubTitle>Why batch is often the right answer despite its latency</SubTitle>

        {[
          {
            reason: 'Correctness is easier',
            detail: 'A bounded snapshot makes it easier to inspect inputs and calculate aggregates, but it does not ensure every event has arrived. An order timestamped 11:55 PM might arrive after the midnight batch has run. Define a completeness cutoff, reconcile late data and make corrections reproducible.',
          },
          {
            reason: 'Simplicity reduces operational burden',
            detail: 'A batch job is a script that runs and exits. Debugging a failed batch job means looking at logs and data at a fixed point in time. Debugging a streaming pipeline means reasoning about event order, watermarks, state stores, and what happened across a continuous window — far more complex.',
          },
          {
            reason: 'Cost is proportional to work done',
            detail: 'Illustrative compute-only comparison: at $4/hour, 17 minutes/day costs about $414/year; 24 hours/day costs $35,040/year. This assumes identical rates and perfect minute-level billing. It excludes startup, storage, broker, network, minimum charges and operational costs; an always-on service might also serve multiple workloads. Measure actual utilization and total cost before deciding.',
          },
          {
            reason: 'Reprocessing is natural',
            detail: 'Re-running a batch job for a historical date range is a first-class operation. Need to reprocess all of January because you found a bug? Run the pipeline for each day in January. In streaming, reprocessing historical data requires either replaying the event log (if it was kept) or a separate batch backfill job.',
          },
        ].map((item, i) => (
          <div key={i} style={{
            background: 'var(--surface)', border: '1px solid rgba(0,230,118,0.2)',
            borderRadius: 10, padding: '14px 18px', marginBottom: 10,
            borderLeft: '3px solid #00e676',
          }}>
            <div style={{
              fontSize: 13, fontWeight: 800, color: '#00e676',
              fontFamily: 'var(--font-display)', marginBottom: 6,
            }}>{item.reason}</div>
            <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.7 }}>
              {item.detail}
            </div>
          </div>
        ))}

        <Callout type="tip">
          <strong>The batch latency threshold:</strong> if the business can tolerate
          data being up to 1 hour old, consider an hourly or more frequent batch,
          allowing time for processing and serving. Streaming can also be a good
          fit for integration or existing infrastructure. Compare measured
          end-to-end freshness, recovery, volume, team capability and total cost;
          a 5-minute trigger alone cannot guarantee a 5-minute dashboard SLA.
        </Callout>
      </section>

      <Divider />

      {/* ── Part 03 — Streaming Processing ───────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 03 — Streaming Processing" />
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18 }}>
          <div style={{
            background: 'rgba(249,115,22,0.12)', border: '2px solid #f97316',
            borderRadius: 10, padding: '6px 14px',
            fontSize: 13, fontWeight: 900, color: '#f97316',
            fontFamily: 'var(--font-mono)',
          }}>STREAM</div>
          <h2 style={{
            fontSize: 'clamp(20px,2.5vw,26px)', fontWeight: 900,
            letterSpacing: '-1px', color: 'var(--text)', margin: 0,
            fontFamily: 'var(--font-display)',
          }}>Streaming Processing — Continuous, Event-Driven</h2>
        </div>

        <Para>
          Streaming processes an ongoing, potentially unbounded sequence of events.
          A record-at-a-time engine can process each event without a micro-batch
          boundary; it can still buffer, checkpoint and use windows. Sources include
          Kafka and other logs. Millisecond-to-second latency is possible, not
          guaranteed: load, network, state, failures and the sink affect the result.
        </Para>

        <SubTitle>The streaming data model — events, windows, and watermarks</SubTitle>

        <Para>
          Streaming emphasizes concepts that also matter in batch processing. Every
          data engineer who works with streaming must understand these three concepts
          precisely before writing a single line of streaming code.
        </Para>

        <SubSubTitle>Event time vs. processing time</SubSubTitle>

        <CodeBox label="Why the two timestamps diverge, and why it matters">{`EVENT TIME:      When the event actually happened (timestamp in the payload)
PROCESSING TIME: When the streaming system processed the event

These diverge whenever: the network is slow, the device was offline
(mobile app buffered events, flushed on reconnect), the system was under
load (consumer fell behind), or the event source has retries.

EXAMPLE:
  A FreshCart delivery agent marks an order "delivered" at 11:58 PM on a
  bad network connection. The event reaches Kafka at 12:03 AM.
    Event time:      2026-03-17 23:58:00  (when the tap happened)
    Broker arrival:  2026-03-18 00:03:00
    Processing time: when the processor actually handles it (possibly later)

  If your pipeline counts "deliveries on 2026-03-17":
    Using event time:      counts this delivery correctly for March 17
    Using processing time: counts this delivery for March 18 — WRONG

  Choose event time when the business question is when the delivery occurred.
  Processing time is appropriate for some operational questions; document the
  chosen clock, time zone and how missing or untrusted timestamps are handled.`}</CodeBox>

        <SubSubTitle>Windows — tumbling, sliding, and session</SubSubTitle>

        <CodeBox label="Three ways to bound a streaming aggregation">{`TUMBLING WINDOWS (non-overlapping, fixed size):
  [00:00–01:00] [01:00–02:00] [02:00–03:00]
  Each event belongs to exactly one window.
  Use for: hourly/daily aggregates, session-independent metrics.

SLIDING WINDOWS (overlapping, fixed size, moves by step):
  [00:00–01:00] [00:30–01:30] [01:00–02:00]  (30-min step)
  Each event may belong to multiple windows.
  Use for: moving averages, rolling metrics.

SESSION WINDOWS (variable size, bounded by inactivity gap):
  [events...gap > 30min...][events...gap > 30min...][events...]
  Window closes when no events arrive for the gap duration.
  Use for: user session analysis, visit duration.`}</CodeBox>

        <SubSubTitle>Watermarks — when it&rsquo;s safe to close a window</SubSubTitle>

        <CodeBox label="The formula, and the trade-off it controls">{`A watermark is an estimate of event-time progress, not proof that all
earlier events have arrived. In a simplified single-input Spark example:

  watermark ≈ max_event_time_seen - delay_threshold

Spark's actual watermark may lag further because progress is coordinated
across partitions. Other engines and multi-input policies can differ.
It helps decide when eligible state can be cleaned up or output finalized.

Example:
  delay_threshold = 5 minutes
  max event time seen = 23:58:00 → watermark = 23:53:00

  Window [23:00–24:00] has not passed the watermark.
  Window [22:00–23:00] is eligible for finalization and state cleanup.
  An older event can still arrive; its treatment depends on the engine,
  operation and whether state remains. Final does not mean complete.

  Shorter delay → earlier cleanup, potentially more excluded late events.
  Longer delay → later cleanup, potentially more state and output delay.
  If event time stops advancing, windows may remain open even as wall time passes.`}</CodeBox>

        <SubTitle>Streaming architecture — the components</SubTitle>

        <SubSubTitle>Event source, broker, processor, and sink</SubSubTitle>

        <CodeBox label="The pipeline shape, and Kafka consumer group mechanics">{`EVENT SOURCE          MESSAGE BROKER      STREAM PROCESSOR     SINK
Payment service  →    Kafka topic:    →   Flink/Spark      →  Cassandra
(produces events)     payments.v1         Streaming           (real-time store)
                                                           →  S3 Parquet
                                                              (data lake landing)

KAFKA CONSUMER GROUP MECHANICS:
  - Multiple consumer instances in a group share the topic partitions
  - Under normal group assignment, each partition has at most one owner
  - A committed offset records the next position to resume, not proof of sink delivery
  - Auto-commit offset vs manual commit after successful processing`}</CodeBox>

        <SubSubTitle>Manual offset commit — the safe pattern</SubSubTitle>

        <CodeBox label="Committing only after a successful write">{`# Pseudocode: configure the Kafka consumer with auto-commit disabled.
# The poll result is grouped by topic/partition; process the entire poll
# synchronously and commit only after every sink write succeeds.
records_by_partition = consumer.poll(timeout_ms=1000)
for partition_records in records_by_partition.values():
    for message in partition_records:
        result = process(message.value)
        write_to_sink(result)
if records_by_partition:
    consumer.commit()  # commits the next position for each partition

# If a write fails, stop and restart from committed offsets, or explicitly
# seek to the failed position before polling again. Simply polling again
# does not rewind the consumer's in-memory position.
# A crash after a sink write but before commit can replay the write: use
# idempotency keys or an atomic offset/sink transaction where supported.
# Handle rebalances and max.poll.interval.ms; never commit unfinished records.
# Auto-commit can also be at-least-once if all polled work finishes before
# the next poll or close, but asynchronous processing needs extra care.`}</CodeBox>

        <SubSubTitle>Spark Structured Streaming — reading and parsing</SubSubTitle>

        <CodeBox label="Kafka source, JSON schema, and the watermark">{`from pyspark.sql import SparkSession
from pyspark.sql.functions import col, from_json, window, sum as spark_sum
from pyspark.sql.types import StructType, StringType, DecimalType, TimestampType

spark = SparkSession.builder.appName('payment_stream').getOrCreate()

payment_schema = StructType() \\
    .add('payment_id', StringType()) \\
    .add('amount', DecimalType(10, 2)) \\
    .add('store_id', StringType()) \\
    .add('event_time', TimestampType())

raw_stream = spark.readStream \\
    .format('kafka') \\
    .option('kafka.bootstrap.servers', 'kafka:9092') \\
    .option('subscribe', 'payments.v1') \\
    .option('startingOffsets', 'latest') \\
    .load()

payments = raw_stream \\
    .select(from_json(col('value').cast('string'), payment_schema).alias('data')) \\
    .select('data.*') \\
    .withWatermark('event_time', '5 minutes')`}</CodeBox>

        <SubSubTitle>Aggregating and writing to the sink</SubSubTitle>

        <CodeBox label="A tumbling window aggregation, written with a 30-second trigger">{`# Aggregate: revenue per store per 1-hour tumbling window:
hourly_revenue = payments \\
    .groupBy(window('event_time', '1 hour'), 'store_id') \\
    .agg(spark_sum('amount').alias('hourly_revenue'))

query = hourly_revenue.writeStream \\
    .outputMode('append') \\
    .format('delta') \\
    .option('checkpointLocation', 's3://freshcart-lake/checkpoints/hourly_revenue') \\
    .trigger(processingTime='30 seconds') \\
    .start('s3://freshcart-lake/silver/hourly_revenue')`}</CodeBox>

        <Para>
          This Delta sink appends finalized windows after the watermark passes,
          not live intermediate totals. For update-mode results, use a supported
          sink or <code>foreachBatch</code> with a replay-safe Delta MERGE keyed
          by store and window boundaries. A direct Delta streaming sink does not
          implement update mode. Configure compatible Spark, Kafka and Delta
          packages and durable checkpoints before running the examples.
        </Para>

        <SubTitle>When streaming is actually required</SubTitle>

        {[
          {
            usecase: 'Real-time fraud detection',
            why: 'A risk signal arriving before authorization completes can help block a suspicious transaction; a signal hours later cannot block that completed authorization. End-to-end decision latency, payment-service integration and a timeout/failure policy are essential.',
            companies: 'Example use case: a payment platform detects unusual velocity, such as 5 transactions in 10 seconds from one card.',
          },
          {
            usecase: 'Live delivery tracking',
            why: 'A customer watching delivery progress may need GPS updates every 10–30 seconds. An hourly batch would not satisfy that requirement. Measure the complete path from driver phone to customer map against the actual freshness target.',
            companies: 'Uber Eats, DoorDash, Porter — real-time driver location tracking and ETA updates',
          },
          {
            usecase: 'Real-time inventory management',
            why: 'A flash sale needs timely inventory updates. A delayed analytical view can lag behind orders; preventing overselling also requires a transactional reservation or equivalent authoritative inventory control in the order path.',
            companies: 'Shopify, Amazon during Prime Day/Black Friday — prevent overselling during high-velocity sale events',
          },
          {
            usecase: 'Operational alerting',
            why: 'If 30% of payment transactions start failing on a specific payment gateway, the team needs an alert within 2 minutes. A batch pipeline that produces this metric at 6 AM would miss a 4-hour outage window entirely.',
            companies: 'Any payment platform — monitoring payment success rates, gateway health, and fraud signals in real time',
          },
        ].map((item, i) => (
          <div key={i} style={{
            background: 'var(--surface)', border: '1px solid rgba(249,115,22,0.2)',
            borderRadius: 10, padding: '16px 20px', marginBottom: 10,
          }}>
            <div style={{
              fontSize: 13, fontWeight: 800, color: '#f97316',
              fontFamily: 'var(--font-display)', marginBottom: 6,
            }}>{item.usecase}</div>
            <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.7, marginBottom: 6 }}>
              {item.why}
            </div>
            <div style={{
              fontSize: 11, color: '#f97316', fontFamily: 'var(--font-mono)',
              borderLeft: '2px solid rgba(249,115,22,0.3)', paddingLeft: 8,
            }}>{item.companies}</div>
          </div>
        ))}
      </section>

      <Divider />

      {/* ── Part 04 — Micro-Batch ─────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 04 — Micro-Batch" />
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18 }}>
          <div style={{
            background: 'rgba(123,97,255,0.12)', border: '2px solid #7b61ff',
            borderRadius: 10, padding: '6px 14px',
            fontSize: 13, fontWeight: 900, color: '#7b61ff',
            fontFamily: 'var(--font-mono)',
          }}>MICRO-BATCH</div>
          <h2 style={{
            fontSize: 'clamp(20px,2.5vw,26px)', fontWeight: 900,
            letterSpacing: '-1px', color: 'var(--text)', margin: 0,
            fontFamily: 'var(--font-display)',
          }}>Micro-Batch — Small Batches on a Short Interval</h2>
        </div>

        <Para>
          Micro-batch is batch processing applied to very short time intervals —
          typically 30 seconds to 15 minutes. Instead of processing a full day's
          data once per day, a micro-batch pipeline processes the last N minutes
          of data every N minutes. The result is much lower latency than daily
          batch, although state, recovery and operations still need design.
        </Para>

        <Para>
          Spark Structured Streaming uses micro-batches by default: it processes
          bounded ranges of source data in successive batches while maintaining
          state across them. Spark also offers an experimental continuous mode with
          different guarantees and supported operations. Flink and Kafka Streams
          are examples of record-oriented stream processors.
        </Para>

        <SubTitle>Micro-batch vs true streaming — the important distinction</SubTitle>

        <CodeBox label="Two internal execution models, and how to choose between them">{`MICRO-BATCH (Spark Structured Streaming, default):
  t=0s:   Collect all Kafka messages arrived in last 30 seconds
  t=0.5s: Process as one Spark batch job (bounded)
  t=2.3s: Write results to sink and record progress in the checkpoint
  t=30s:  Collect next batch... repeat

  A 30-second trigger is a scheduling target, not a latency guarantee.
  State persists across batches; source progress is kept in Spark's checkpoint,
  not committed to Kafka by Spark's Kafka source. Processing can overrun.

TRUE STREAMING (Apache Flink):
  Event arrives → Processing can begin without waiting for a batch boundary.

  Low latency is possible but depends on the entire deployment and sink.
  Stateful operators use a configured state backend and checkpoints.
  Complexity and cost depend on the workload and operating model.

CHOOSING:
  Sub-second target?          → Evaluate record-at-a-time processing and benchmark.
  Seconds to minutes?         → Compare micro-batch and streaming against the SLA.
  Longer freshness tolerance? → Consider scheduled batch or an existing stream.
  Dashboard every 5 minutes?  → Budget ingestion, trigger, processing and refresh.`}</CodeBox>

        <SubTitle>Micro-batch implementation patterns</SubTitle>

        <SubSubTitle>Trigger options in Spark Structured Streaming</SubSubTitle>

        <CodeBox label="Fixed interval, once, available-now, and continuous triggers">{`from pyspark.sql import SparkSession

spark = SparkSession.builder.getOrCreate()
stream = spark.readStream.format('kafka') \\
    .option('kafka.bootstrap.servers', 'kafka:9092') \\
    .option('subscribe', 'orders.v1').load()

# Choose ONE trigger for this query, not three concurrent writers.
trigger_options = {'processingTime': '5 minutes'}  # recurring micro-batches
# Alternatives:
# trigger_options = {'once': True}       # deprecated since Spark 3.4
# trigger_options = {'availableNow': True}  # Spark 3.3+, bounded catch-up

query = stream.writeStream \\
    .trigger(**trigger_options) \\
    .format('delta') \\
    .option('checkpointLocation', 's3://freshcart-lake/checkpoints/orders_stream') \\
    .start('s3://freshcart-lake/bronze/orders_stream')

# Separate experimental continuous-mode example, for a compatible query:
# stream.writeStream.trigger(continuous='1 second').format('console').start()
# Continuous mode supports a restricted set of operations and at-least-once
# fault tolerance, unlike the usual micro-batch checkpointing guarantees.`}</CodeBox>

        <SubSubTitle>Micro-batch without Spark — a plain Python loop</SubSubTitle>

        <CodeBox label="For simpler cases where Spark is more than the workload needs">{`import time
from datetime import datetime, timedelta, timezone

def run_micro_batch(initial_start, interval_seconds=300):
    """Illustrative adapters below must be implemented for the deployment."""
    if interval_seconds <= 0 or initial_start.utcoffset() is None:
        raise ValueError('Use a positive interval and timezone-aware start')
    step = timedelta(seconds=interval_seconds)
    batch_start = load_checkpoint() or initial_start
    while True:
        batch_end = batch_start + step
        if datetime.now(timezone.utc) < batch_end:
            time.sleep(max(0.0, min(interval_seconds, (batch_end - datetime.now(timezone.utc)).total_seconds())))
            continue

        # Half-open window; exceptions stop the process without advancing.
        rows = extract_from_source(batch_start, batch_end)
        transformed = transform(rows)
        upsert_to_destination(transformed)
        save_checkpoint(batch_end)  # persist only after a successful sink write
        print(f'Batch [{batch_start.isoformat()} - {batch_end.isoformat()}): {len(rows)} rows')
        batch_start = batch_end

# After a crash between sink write and checkpoint, the window is replayed.
# Upserts must be idempotent and version-aware; use one transaction for sink
# and checkpoint where possible. Timestamp windows alone cannot capture every
# late commit: add source-position tracking or overlap and reconciliation.`}</CodeBox>
      </section>

      <Divider />

      {/* ── Part 05 — Full Comparison ─────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 05 — Complete Comparison" />
        <SectionTitle>Batch vs Micro-Batch vs Streaming — Every Dimension</SectionTitle>

        <CompareTable
          headers={[
            { label: 'Dimension' },
            { label: 'Batch', color: '#00e676' },
            { label: 'Micro-Batch', color: '#7b61ff' },
            { label: 'Streaming', color: '#f97316' },
          ]}
          keys={['dim', 'batch', 'micro', 'stream']}
          rows={[
            { dim: 'Latency', batch: 'Minutes to hours', micro: 'Seconds to minutes', stream: 'Milliseconds to seconds' },
            { dim: 'Trigger', batch: 'Schedule (cron/Airflow)', micro: 'Time interval (every N minutes)', stream: 'Each event arrival' },
            { dim: 'Data model', batch: 'Bounded dataset', micro: 'Bounded micro-dataset', stream: 'Unbounded event sequence' },
            { dim: 'Execution', batch: 'Run, complete, exit', micro: 'Run, complete, wait, repeat', stream: 'Always running' },
            { dim: 'State management', batch: 'May use state or snapshots', micro: 'State can persist across triggers', stream: 'Stateless or stateful operators' },
            { dim: 'Late data handling', batch: 'Cutoff and correction runs', micro: 'Overlap or watermark plus correction', stream: 'Watermark policy and correction' },
            { dim: 'Reprocessing', batch: 'Rerun with fixed inputs and parameters', micro: 'Replay retained source and checkpoint policy', stream: 'Replay retained source and checkpoint policy' },
            { dim: 'Debugging', batch: 'Simple — fixed snapshot in time', micro: 'Moderate', stream: 'Complex — state, order, watermarks' },
            { dim: 'Infrastructure', batch: 'Ephemeral or shared compute', micro: 'Scheduled or long-running compute', stream: 'Long-running or managed compute' },
            { dim: 'Correctness', batch: 'Requires complete inputs and safe reruns', micro: 'Requires replay and late-data policies', stream: 'Requires replay and late-data policies' },
            { dim: 'Best tools', batch: 'Spark, dbt, Python, SQL', micro: 'Spark Structured Streaming', stream: 'Apache Flink, Kafka Streams' },
            { dim: 'Best for', batch: 'Finance reports, daily aggregates, warehouse loads', micro: 'Near-realtime dashboards, hourly metrics, CDC', stream: 'Fraud detection, live tracking, operational alerts' },
          ]}
        />
      </section>

      <Divider />

      {/* ── Part 06 — Late-Arriving Data ─────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 06 — Late-Arriving Data" />
        <SectionTitle>Late-Arriving Data — A Correctness Challenge Across Models</SectionTitle>

        <Para>
          Events can arrive late in every model. A batch delay can accommodate
          expected lateness, but cannot prove completeness. Streaming systems use
          event-time progress and policies for retaining state; both need
          reconciliation and correction when data arrives beyond the chosen cutoff.
        </Para>

        <SubSubTitle>Batch — delayed runs and corrections</SubSubTitle>

        <CodeBox label="A delay, and a correction run for the rare very-late arrivals">{`# Run with a delay to let late data arrive.
# The March 17 batch runs at 6 AM March 18 — 6+ hours after midnight.
# Any order timestamped March 17 but arriving late has 6 hours to arrive.
# Events arriving later still require reconciliation and correction.

# For very late data (hours or days late), run a correction batch:
# 0 10 * * * python3 pipeline.py --date yesterday --mode correction
# This reprocesses yesterday with all data that has arrived since the
# daily run. Stable keys, version handling and replay-safe writes are needed.`}</CodeBox>

        <SubSubTitle>Micro-batch — overlap windows plus upsert</SubSubTitle>

        <CodeBox label="A lookback wider than the trigger interval catches most late events">{`# If micro-batch interval is 5 minutes, query with 10-minute lookback:
def extract_with_overlap(batch_end, overlap_minutes=10):
    batch_start = batch_end - timedelta(minutes=5 + overlap_minutes)
    return db.query(
        "SELECT * FROM events WHERE event_time >= %s AND event_time < %s",
        (batch_start, batch_end),
    )
# This reads events from 15 minutes ago to now. Events that arrived late
# within the overlap may be included if visible at query time. Stable,
# version-aware upserts handle replay; older or late-committing records still
# need reconciliation. An event timestamp is not a commit position.`}</CodeBox>

        <SubSubTitle>Streaming — watermarks and output mode</SubSubTitle>

        <CodeBox label="Configuring allowed lateness, and how output mode affects late updates">{`from pyspark.sql.functions import window, sum as spark_sum

# Define allowed lateness of 10 minutes:
payments_with_watermark = payments.withWatermark('event_time', '10 minutes')
#   ↑ Watermark is derived from observed event time and this delay threshold.
# Events beyond the threshold may or may not be processed; see engine guarantees.

hourly_revenue = payments_with_watermark \\
    .groupBy(window('event_time', '1 hour'), 'store_id') \\
    .agg(spark_sum('amount').alias('revenue'))

# Output mode matters for late data:
# 'append':   Output only when window is finalised (after watermark passes)
#              → Waits for watermark; completeness still depends on lateness policy
# 'update':   Output whenever window data changes (including late updates)
#              → Lower latency, more updates to downstream
# 'complete': Output the entire result table; state is not evicted by watermark

query = hourly_revenue.writeStream \\
    .outputMode('append') \\
    .format('delta') \\
    .option('checkpointLocation', 's3://checkpoints/hourly_revenue') \\
    .trigger(processingTime='1 minute') \\
    .start('s3://freshcart-lake/silver/hourly_revenue_stream')`}</CodeBox>

        <Output>{`This append-mode Delta example publishes finalized windows after the
watermark. For intermediate results, choose a supported update sink or
implement foreachBatch + idempotent Delta MERGE; the direct Delta sink does
not accept update mode. Downstream must handle updates and correction policy.

THE LATE DATA DECISION TREE:
  99th percentile lateness < 5 min:  consider a 10-min threshold, then test
  99th percentile lateness < 30 min: consider a 60-min threshold, then test
  Hours-late mobile events: assess state cost and an explicit correction path

An hour of delay on one-minute tumbling windows can mean roughly 60 windows
per key remain eligible, plus overhead and watermark lag. Actual state size
depends on key cardinality, aggregation, engine and traffic. Measure it; a
correction path can complement streaming instead of replacing it.`}</Output>
      </section>

      <Divider />

      {/* ── Part 07 — Choosing the Right Model ───────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 07 — The Decision Framework" />
        <SectionTitle>How to Choose the Right Processing Model</SectionTitle>

        <Para>
          Avoid choosing streaming solely because it sounds modern. Compare the
          required freshness with operational complexity, existing infrastructure,
          recovery, data volume, correctness and measured cost for each option.
        </Para>

        <SubSubTitle>Questions 1-2 — latency tolerance and transformation complexity</SubSubTitle>

        <CodeBox label="Two questions for choosing a processing model">{`QUESTION 1: What is the maximum acceptable data latency for this use case?
  < 1 second:  Evaluate record-oriented processing; benchmark end-to-end.
  1s – 5 min:  Compare record-oriented and micro-batch processing.
  5 – 60 min:  Compare a frequent batch, micro-batch and an existing stream.
  > 1 hour:    Batch may fit; schedule early enough to meet the deadline.

  COMMON MISTAKE: picking streaming because "real-time" sounds better.
  Ask: what decision or action requires this latency? If the answer is "a
  dashboard refresh" — does the user genuinely need sub-second updates,
  or would 5-minute updates serve equally well?

QUESTION 2: How complex is the transformation logic?
  Simple filtering/typing, no joins:       All three work fine
  Joins to slowly-changing dimensions:     Batch or micro-batch (easier state)
  Aggregations over large time windows:    Compare batch with streaming state cost
  Pattern detection across event sequence: Streaming (Flink CEP)
  ML model inference per event:            Streaming (low-latency requirement)

  RULE: if the transformation requires data from multiple time periods or
  large lookups, streaming state management becomes complex and expensive.
  Batch can simplify some workloads, but still needs complete inputs and testing.`}</CodeBox>

        <SubSubTitle>Questions 3-5, and the practical routing table</SubSubTitle>

        <CodeBox label="Late-arrival tolerance, team readiness, data volume, and worked examples">{`QUESTION 3: How late can source events arrive?
  < 5 minutes late:   Micro-batch with 10-min lookback overlap
  5–60 minutes late:  Streaming with 60-min watermark OR micro-batch + correction
  Hours late (mobile offline data, delayed batch feeds): Plan corrections;
  compare streaming state cost with a separate batch reconciliation path.

QUESTION 4: How complex can the operations model be?
  Small team, no streaming expertise: Consider batch or managed services
  Team familiar with Spark Streaming: Micro-batch
  Dedicated streaming engineers:       True streaming if latency requires it

QUESTION 5: What is the data volume?
  < 1 GB/day:       Batch on a single machine (Pandas, not even Spark needed)
  1 GB – 1 TB/day:  Batch Spark or micro-batch Spark
  > 1 TB/day:       Benchmark partitioning, processing time and cost
  > 10 TB/day:      Distributed batch can also fit; capacity-plan the deadline

PRACTICAL ROUTING TABLE:
  Finance report (daily revenue, costs):    BATCH
  Operations dashboard (last 15 min):       MICRO-BATCH (5 min)
  Real-time fraud detection:                 STREAMING (Flink)
  Customer segmentation (weekly):            BATCH
  Live delivery tracking:                    STREAMING
  Hourly data quality check:                 MICRO-BATCH (10 min)
  Payment gateway health monitoring:         STREAMING`}</CodeBox>

        <SubTitle>The Kappa architecture — why Lambda is falling out of favour</SubTitle>

        <Para>
          Lambda architecture uses separate batch and streaming paths merged at
          serving. Maintaining two implementations of the same business logic can
          increase engineering burden and create correctness differences. Kappa
          and hybrid designs make different trade-offs; no one pattern is a
          universal current standard.
        </Para>

        <CodeBox label="Lambda vs Kappa vs the modern hybrid">{`LAMBDA ARCHITECTURE:
  Source → Batch Layer (Spark, nightly) → Batch views (accurate, slow)
         → Speed Layer (Storm/Flink)    → Real-time views (fast, approximate)
                                         ↓
                               Serving Layer (merge both)
  Problems: two codebases doing the same logic, subtle batch/stream result
  differences, operational complexity of maintaining two stacks.

KAPPA ARCHITECTURE:
  Source → Kafka (persistent event log, replayed for reprocessing)
         → Single streaming pipeline (Flink or Spark Streaming)
         → Serving layer (no separate batch layer)
  Reprocessing: replay retained history into an isolated destination, then
  reconcile and publish. A new consumer group alone does not reset sink state.
  Benefits: one main processing path; source-log replay can aid recovery.
  Limitations: retention, schema evolution, state rebuild and replay cost.

HYBRID:
  Source → Kafka (days of retention for streaming)
         → S3/ADLS (years of retention as Parquet, Delta Lake)
  Streaming path: Kafka → Flink/Spark Streaming → real-time sink (low latency)
  Batch path:     S3 → Spark batch → warehouse (historical accuracy, bulk)
  Shared tables are possible, but require compatible transactions, stable keys,
  explicit conflict/version rules and reconciliation; upsert alone is not enough.`}</CodeBox>
      </section>

      <Divider />

      {/* ── Misconceptions ────────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="myth">
        <SectionTag text="// Misconceptions" />
        <SectionTitle>Five Misconceptions About Processing Models</SectionTitle>

        {[
          {
            wrong: '"Spark Structured Streaming is true streaming, the same way Flink is"',
            right: 'Spark Structured Streaming uses micro-batches by default, with persistent state across triggers. Its experimental continuous mode has different limitations and guarantees. Flink and Kafka Streams are examples of record-oriented processors; buffering, checkpoints and windows still exist.',
          },
          {
            wrong: '"A more real-time architecture is always a better architecture"',
            right: 'Part 01 and Part 07 compare operational complexity, cost and correctness challenges such as watermarks, ordering and state. A genuine business need, integration requirement or existing platform can justify streaming; benchmark rather than assuming it is always better.',
          },
          {
            wrong: '"If data can arrive a few hours late, a large enough watermark solves it"',
            right: 'A watermark is a policy for event-time progress, not proof of completeness. Longer thresholds can increase state, whose cost depends on the number of keys and windows. Measure the workload and plan a correction path for events beyond the policy.',
          },
          {
            wrong: '"Using processing time instead of event time for windowing is a minor implementation detail"',
            right: 'If a metric is defined by when the event occurred, using processing time can assign a late event to the wrong window. Compare against a reconciled total and validate timestamps. Processing time can still be the right choice for a metric explicitly defined by processing activity.',
          },
          {
            wrong: '"The Lambda architecture (separate batch and streaming layers) is still the standard way to get both speed and accuracy"',
            right: 'Separate paths can increase duplicated logic and reconciliation work. Kappa and hybrid designs are alternatives, but their replay, retention, state and shared-table conflicts also need design. Choose based on requirements rather than assuming one pattern is universal.',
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
        <SectionTitle>Designing FreshCart's Three-Layer Processing Architecture</SectionTitle>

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
            Scenario — FreshCart · New data platform architecture design
          </div>

          <Para>
            FreshCart's CTO asks you to design the data processing architecture
            for three specific business requirements. Here is how a senior data
            engineer applies the decision framework to each:
          </Para>

          <Para>
            <strong>Requirement 1 — Finance department needs a daily P&amp;L report
            by 7 AM.</strong> The report covers all transactions from the previous
            day, reconciled against bank settlement data. It needs to be exact —
            finance cannot act on approximate data.
          </Para>

          <Para>
            Decision: <strong>Batch, daily at 4 AM.</strong> Exact financial data
            requires all transactions to have settled before processing. A 4 AM run
            gives up to 4 hours after midnight for transactions to appear before
            extraction. It does not ensure bank settlement is complete: verify
            source cutoffs and reconciliation, alert if inputs are missing and
            publish a provisional report or agreed correction when necessary.
          </Para>

          <Para>
            <strong>Requirement 2 — Operations team needs a dashboard showing
            store performance for the last 30 minutes, refreshed every 5 minutes.</strong>
            Store managers use this to respond to issues mid-day (slow service, high
            order cancellation rate).
          </Para>

          <Para>
            Decision: <strong>Consider micro-batch.</strong> A 5-minute trigger
            alone does not guarantee a 5-minute refresh or event-to-visible SLA.
            A Spark Structured Streaming job reads from Kafka (where order events
            are published as they occur), aggregates the last 30 minutes of data
            every 5 minutes, and writes to a Delta table that the dashboard queries.
            Measure ingestion, processing and dashboard refresh; shorten the trigger
            or use another model if the total misses the target.
          </Para>

          <Para>
            <strong>Requirement 3 — Risk team needs real-time payment fraud
            detection — block suspicious transactions before they complete.</strong>
            A transaction that requires investigation must be flagged within 2 seconds
            of the payment event.
          </Para>

          <Para>
            Decision: <strong>True streaming, Apache Flink.</strong> The 2-second
            latency requirement makes a record-oriented processor worth evaluating.
            Flink is a candidate, but it does not guarantee a two-second decision.
            The Flink job consumes
            from Kafka, computes a velocity score (transactions per card in last
            60 seconds), and publishes a fraud signal back to Kafka where the payment
            service reads it before completing the transaction. Test the complete
            authorization path under peak load, including failure and timeout behavior.
          </Para>

          <Para>
            Three requirements, three different processing models. All three run in
            the same data platform, sharing the same Kafka cluster and the same
            Delta Lake. This is the architecture of a mature, fit-for-purpose
            data platform — not one model for everything, but the right model for
            each need.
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
            q: 'Q1. What is the difference between batch processing and stream processing? When would you choose each?',
            a: `Batch processing collects a bounded set of data and processes it in one execution, often on a schedule. The pipeline starts, processes its defined scope, writes results, and exits. Boundedness makes input inspection easier, but data may still arrive late; exact reports need reconciliation, and reruns need reproducible inputs and safe writes.

Stream processing handles an ongoing sequence of events, often using a long-running job and a source like Kafka. Record-oriented engines can process events without a micro-batch boundary, while streaming APIs can also use micro-batches. Latency can be milliseconds or seconds but must be measured.

I consider batch when the freshness requirement permits it, transformations are naturally bounded, or the team can operate it more reliably. Finance reports, daily aggregates, warehouse loads and customer segmentation are common candidates; a streaming result can also be correct with an appropriate policy.

I consider streaming for low-latency fraud signals, live tracking and operational alerts, or when an existing event-driven platform fits the integration. Evaluate end-to-end delay, reliability, expertise and actual costs; an event processor alone cannot guarantee an authorization decision.

A common mistake is choosing streaming merely because it sounds impressive. Ask what decision needs fresh data. For a dashboard viewed every few minutes, compare a frequent batch, micro-batch and existing stream, including ingestion, processing and refresh time.`,
          },
          {
            q: 'Q2. What is micro-batch and how does Spark Structured Streaming implement it?',
            a: `Micro-batch repeatedly processes bounded ranges, often at intervals such as 30 seconds to 15 minutes. Compared with a daily batch, more frequent triggers can improve freshness, but backlog, rate limits, scheduling and persistent state still matter.

Spark Structured Streaming uses micro-batch execution by default. At each trigger it plans a bounded range of available source data, processes the range, writes results and records progress in its checkpoint. Source rate limits can leave records for later batches; Spark's Kafka source does not commit offsets to Kafka.

This means Spark Structured Streaming is not true record-by-record streaming even though it uses streaming APIs. It is effectively a very frequent batch job with persistent state managed across triggers via checkpointing. The checkpointLocation option tells Spark where to store this state — it records the last committed offset, intermediate aggregation state, and metadata needed to resume if the job restarts.

The trigger interval influences scheduling but does not guarantee end-to-end latency. For example, a 30-second interval adds a variable wait up to the next trigger under ideal conditions, plus ingestion, processing and serving delays; backlog, retries or an overrun can add more. Benchmark the actual workload.

Flink and Kafka Streams are examples of record-oriented processing. Spark also offers experimental continuous processing with restricted operations and at-least-once guarantees. None of these guarantees a particular end-to-end latency without a measured deployment.`,
          },
          {
            q: 'Q3. What is a watermark in stream processing and why is it needed?',
            a: `A watermark represents an engine's estimate or policy for event-time progress. It can determine when eligible state is cleaned up or results are finalized, but it does not prove that earlier events can no longer arrive.

The need for watermarks arises from the gap between event time and processing time. Events do not always arrive at the stream processor in the order they occurred. A GPS event timestamped at 11:58 PM might arrive at the Kafka consumer at 12:03 AM due to network delays, mobile app buffering, or system load. If a streaming pipeline is computing hourly revenue and the 11:00 PM to 12:00 AM window receives this event 3 minutes after midnight, should the window reopen and produce an updated result? Or should it have already been finalised?

A Spark query with a 5-minute delay threshold derives a watermark from observed event-time progress. Once it passes a window's end, the window can be eligible for final output and state cleanup, subject to the query and output mode. The event can still arrive afterward, so finality is relative to the policy.

For a simplified single-input Spark example: watermark ≈ max(event_time_seen) - delay_threshold. The actual watermark may lag further because progress is coordinated. Spark guarantees records less late than the threshold are not dropped for supported watermark operations; more-delayed records may or may not be processed. Other engines and multiple-input policies differ.

The trade-off: a shorter delay can reduce retained state but increase excluded late events; a longer delay can retain more state and delay final output. Measure lateness distribution and state, choose a business policy and reconcile arrivals beyond it. If event time stops advancing, wall-clock waiting alone may not advance the watermark.`,
          },
          {
            q: 'Q4. How do you handle late-arriving data differently in batch vs streaming pipelines?',
            a: `The approaches are fundamentally different because the two models have different mechanisms available.

In batch processing, late-arriving data can be handled by running with a delay and running correction batches. The March 17 pipeline starting at 6 AM on March 18 allows up to 6 hours after midnight for arrivals before extraction. A partner file arriving 48 hours later requires a correction or reconciliation. Stable keys, appropriate version ordering and safe writes are necessary for replay; upsert alone does not prove completeness.

In Spark Structured Streaming, a 10-minute delay threshold is subtracted from observed event-time progress; it is not another 10 minutes behind the watermark. Append mode emits eligible final window rows, update mode emits changed rows while state is retained, and complete mode emits the whole result table and does not evict aggregate state using the watermark. Late-event behavior depends on the operation, progress and state; a direct Delta streaming sink requires append or complete, not update.

For data delayed by hours or days, assess state size and the business correction policy. Streaming and micro-batch can be combined with a batch reconciliation path. An overlap is bounded, and replay-safe upserts need stable keys and version rules; neither makes arbitrarily late records automatically complete.`,
          },
          {
            q: 'Q5. Your team is building a new feature: the operations dashboard should show the last 15 minutes of delivery cancellation rates per store, updated every 2 minutes. What processing model would you use and why?',
            a: `Micro-batch is a candidate for this use case; compare it with a suitable existing stream or frequent scheduled batch.

The dashboard refresh target is every 2 minutes; that is not necessarily a 2-minute event-to-visible SLA. A Spark Structured Streaming job can aggregate 15-minute windows per store, but a 2-minute trigger alone cannot ensure the target after ingestion, processing and dashboard refresh. Measure and budget each component; select a shorter trigger or another design if required.

I would compare team experience and total costs rather than assuming either Spark or Flink is always simpler or cheaper. A shared, already-running streaming service might be economical; a lightweight scheduled batch may also meet the requirement.

One implementation uses window("event_time", "15 minutes", "2 minutes") for overlapping event-time windows. Choose a watermark from measured lateness and correction requirements. Update mode emits changed aggregates; writing them to Delta requires a replay-safe foreachBatch MERGE keyed by store and window, not a direct update-mode Delta sink. A direct append sink instead waits for final windows.

Add freshness, source heartbeat, lag and volume monitoring. A low event count alone cannot distinguish a stalled source from a genuinely quiet period; calibrate alerts to historical activity and confirm with a heartbeat.`,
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
            q: 'Defaulting to Kafka + Flink for a dashboard that only needs to refresh every few minutes',
            a: 'Part 07 and the FreshCart scenario ask for the actual freshness target first. Compare a frequent batch or micro-batch with existing streaming infrastructure; a 5-minute trigger alone does not establish a 5-minute SLA or prove lower cost.',
          },
          {
            q: 'Windowing a streaming aggregation on Kafka\'s message arrival timestamp instead of the event\'s own timestamp field',
            a: 'For a metric defined by when the event occurred, using arrival or processing time can place a late event in the wrong window. Select the timestamp for the business question; processing time may be appropriate for operational metrics.',
          },
          {
            q: 'Using a very large watermark to "solve" data that can be hours late',
            a: 'Part 06 explains that retained windows and keys drive state costs. An hour of delay on one-minute tumbling windows may retain roughly 60 windows per key plus overhead; measure the workload and plan a correction path for later arrivals.',
          },
          {
            q: 'Using NOW() or CURRENT_TIMESTAMP inside a batch pipeline\'s extraction query instead of a fixed run_date parameter',
            a: 'This lesson\'s Error Library shows exactly what breaks: a reprocessing run days later computes a different time window than the original run did, because the "last 24 hours" is relative to whenever the pipeline happens to execute. Parameterize with an explicit date and compute all boundaries from it.',
          },
          {
            q: 'Leaving a streaming job stopped for longer than the source Kafka topic\'s retention period',
            a: 'This lesson\'s Error Library documents the resulting StreamingQueryException — Kafka deletes old log segments on schedule regardless of whether a consumer has read them, so a paused job can come back to find its checkpoint offset points at messages that no longer exist.',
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
            error: `Spark Structured Streaming job: StreamingQueryException — query failed on batch 47 due to checkpoint incompatibility after upgrading Spark version`,
            cause: 'Some Spark upgrades and query changes are incompatible with existing state or checkpoint metadata; other changes are supported. Compatibility depends on Spark version, source, sink and the specific stateful operation. Check the actual exception and the version-specific recovery documentation.',
            fix: 'Do not delete the checkpoint as a first step. Preserve it and the destination, inspect the exception, and test the supported upgrade or rollback path in staging. If a new checkpoint is genuinely required, plan explicit source offsets, retention, state rebuild, isolated or replay-safe output, reconciliation and cutover before starting. startingOffsets applies to a new query, not one resuming from an existing checkpoint.',
          },
          {
            error: `Kafka consumer lag grows continuously — streaming pipeline cannot keep up with the incoming event rate`,
            cause: 'The streaming pipeline\'s processing throughput is lower than the Kafka producer\'s write throughput. Consumer lag is the number of unprocessed messages — when it grows, the pipeline is falling further behind over time. Causes include: under-resourced executors, a slow transformation step, a slow sink (database write bottleneck), or a sudden spike in event volume.',
            fix: 'Diagnose first: check which stage is the bottleneck using Spark UI (for Spark Streaming) or Flink Metrics. If transformation is slow: profile the most expensive operations, add parallelism (increase num partitions). If the sink is slow: batch writes (use executemany not individual inserts), increase write parallelism, switch to async writes. If volume spiked: scale out the executor cluster. Set a consumer lag alert (> 100,000 messages or > 10 minutes of lag) so you catch growing lag before it becomes an hours-long backlog.',
          },
          {
            error: `Streaming aggregation produces incorrect counts — the same event is counted in two different time windows`,
            cause: 'A timestamp that does not match the metric definition can place an event in the wrong window. Duplicate inputs or replay can cause double-counting; sliding windows can intentionally include one event in multiple windows. Kafka record timestamps may be producer or broker assigned depending on topic configuration, and are not necessarily processing time.',
            fix: 'For a metric defined by occurrence time, validate the payload event_time and time zone, then use .withWatermark("event_time", "5 minutes").groupBy(window("event_time", "1 hour"), "store_id"). Check stable event IDs and replay policy separately, and inspect the configured window type and source timestamp semantics.',
          },
          {
            error: `Batch pipeline reprocessing a historical date range produces different results than the original run for the same date`,
            cause: 'The pipeline uses a relative time window ("last 24 hours") or calls NOW() or CURRENT_TIMESTAMP at runtime, making the extraction window different depending on when the pipeline runs. A rerun on March 20 for "March 17 data" using WHERE created_at >= NOW() - INTERVAL \'3 days\' actually captures a different time range than the original run on March 18 using the same expression.',
            fix: 'Parameterise reproducible historical windows with a fixed run_date: python pipeline.py --date 2026-03-17. Compute half-open time boundaries from the parameter and explicit time zone. Fixed boundaries do not freeze mutable source data or transformation versions: retain snapshots/version information and define how late data and corrections affect reruns.',
          },
          {
            error: `StreamingQueryException: Detected a data loss condition — Kafka offsets are no longer available (offsets have been deleted from Kafka)`,
            cause: 'The streaming job was paused or stopped for longer than Kafka\'s configured log retention period. Kafka deleted the old log segments to free disk space. When the job restarted, it tried to resume from the saved checkpoint offset, but those messages no longer exist in Kafka.',
            fix: 'Preserve the checkpoint and determine the exact missing offset ranges. Recover from an authoritative archive if available, then plan an isolated replay, deduplication and reconciliation; starting at latest intentionally skips data and needs explicit approval. Retention time, size limits and compaction can all affect availability. Monitor source offsets, checkpoint progress, lag and retention headroom; Spark tracks Kafka progress in its checkpoint, not a committed Kafka consumer-group offset.',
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

      <DEWorkshop title="Count the same events by two different clocks"
        objective="Explain how event time, arrival time and a late-data policy change the published answer."
        prerequisites="Pipeline stages and timestamps; understand the difference between a business event and its ingestion.">
        <p>Three orders happen before 10:05, but one reaches the platform at 10:12. An operational view at 10:06 sees only two orders. A later reconciled report sees three. Neither processing model removes the need to define which answer a consumer receives and when it can change.</p>
        <WorkshopCode language="python" expectedOutput={"known_by_10:06=2\nevent_window_after_replay=3"}>{`events = [
    {"event_minute": 1, "arrival_minute": 1},
    {"event_minute": 3, "arrival_minute": 12},
    {"event_minute": 4, "arrival_minute": 5},
]
observed = [e for e in events if e["arrival_minute"] <= 6]
window = [e for e in events if 0 <= e["event_minute"] < 5]
print(f"known_by_10:06={len(observed)}")
print(f"event_window_after_replay={len(window)}")`}</WorkshopCode>
        <p>A watermark is an engine's estimate or policy about event-time progress. It is not proof that every earlier event has arrived. Depending on the engine and operation, late events may update results, go to a side output or be excluded after state cleanup. Batch reports also need correction policies for late source data.</p>
        <h3>Practice: spend a 30-second latency budget</h3>
        <p>Ingestion takes 8 seconds, trigger wait takes up to 10, processing takes 7 and serving refresh takes 12. Does the system meet a 30-second event-to-visible target? Which metric would reveal a violation?</p>
        <WorkshopAnswer>
          <p>The worst-case sum is 37 seconds. Reduce a measured component or revise the target with the consumer. Observe event-to-visible delay, not just task duration. A batch or micro-batch schedule is not a latency guarantee, and one fast average does not establish a percentile target under load.</p>
        </WorkshopAnswer>
        <h3>Practice: follow a checkpoint through a crash</h3>
        <p>A five-minute micro-batch reads the half-open interval [10:00, 10:05).
          It successfully writes 100 orders, but the worker crashes before saving
          the 10:05 checkpoint. On restart, the stored checkpoint is still 10:00.
          What interval must run again? What must happen if one order has been
          corrected since the original write? What happens to an order whose event
          time was 10:02 but whose source transaction became visible at 10:15?</p>
        <WorkshopAnswer>
          <p>Retry [10:00, 10:05); do not advance to [10:05, 10:10) just because
            wall-clock time moved on. The first 100 writes may already be visible,
            so use stable identities and replay-safe destination writes. Define
            ordering with a source version or another reliable change position so
            an older replay cannot overwrite a newer correction. If the checkpoint
            and output are in the same transactional system, commit them together
            where supported; otherwise account for the crash gap explicitly.</p>
          <p>The late-committing 10:02 order can be absent from the first source
            read. Replaying only after a failure does not guarantee its discovery;
            a bounded overlap can help but has limits. Use source change positions
            where appropriate, plus reconciliation and a defined correction path.
            Monitor both processing progress and the age of data visible to users.</p>
        </WorkshopAnswer>
        <h3>Practice: commit a Kafka poll safely</h3>
        <p>A poll returns offsets 10 and 11 for one partition. The sink accepts
          offset 10, but writing offset 11 fails. The application previously
          committed offset 10, meaning 10 is the next record to consume. What
          may be replayed, and why is calling poll again without a seek unsafe?</p>
        <WorkshopAnswer>
          <p>Do not commit the polled position past 11 after the failed write.
            Restart from the committed position, or explicitly seek to the
            appropriate unprocessed offset, while handling partition ownership.
            Offset 10 may be delivered again even though its write succeeded, so
            the destination must handle the duplicate. A consumer's in-memory
            position has already advanced after poll; a new poll does not
            automatically return the failed record. Real consumers must also
            handle rebalances and processing that exceeds the poll interval.</p>
        </WorkshopAnswer>
        <p>Official references: <a href="https://spark.apache.org/docs/3.5.8/structured-streaming-programming-guide.html">Spark Structured Streaming programming guide</a>, <a href="https://spark.apache.org/docs/3.5.8/structured-streaming-kafka-integration.html">Spark Kafka integration</a>, <a href="https://docs.delta.io/latest/delta-streaming.html">Delta streaming reads and writes</a>, and <a href="https://kafka.apache.org/38/javadoc/org/apache/kafka/clients/consumer/KafkaConsumer.html">Kafka consumer offset management</a>. Verify the documentation for your deployed versions and connector.</p>
        <p>Further study: <a href="/learn/data-engineering/streaming-data">state, event time and streaming recovery</a>.</p>
      </DEWorkshop>

      <KeyTakeaways items={[
        'Batch processes bounded data, often on a schedule. It can simplify inspection and reruns, but completeness, input versions and replay safety still need explicit design.',
        'Streaming processes an ongoing event sequence; record-oriented processing can have low latency, but actual delay, cost and complexity depend on the complete deployment.',
        'Micro-batch processes bounded ranges repeatedly. Spark Structured Streaming uses it by default and maintains progress and state across triggers; a trigger interval is not a freshness guarantee.',
        'Event time describes when an event happened; processing time describes when the processor handled it. Choose the clock that matches the metric, and validate timestamps and time zones.',
        'A watermark estimates event-time progress rather than proving completeness. A simplified Spark watermark is approximately maximum observed event time minus a delay threshold; late-record and state behavior depend on the operation.',
        'Batch, micro-batch and streaming all need late-data and correction policies. Overlap and version-aware upserts can support replay, but cannot capture arbitrarily late commits without reconciliation.',
        'Choose processing models by measured end-to-end freshness, recovery, workload, expertise and cost; there is no universal latency threshold that selects an engine.',
        'Spark Structured Streaming normally uses micro-batches and also has an experimental continuous mode. Flink and Kafka Streams are record-oriented alternatives; benchmark any candidate against the actual SLA.',
        'Lambda, Kappa and hybrid architectures offer different trade-offs. Replay needs retained inputs, state recovery, safe output and reconciliation; shared tables need explicit conflict rules.',
        'Some platforms combine batch, micro-batch and record-oriented processing. Choose models based on freshness, recovery, cost and team capability rather than assuming every platform needs all three.',
      ]} />


      {/* ── Next Module CTA ──────────────────────────────────────────────── */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '24px', marginTop: 40 }}>
        <p style={{ fontSize: 10, color: 'var(--muted)', letterSpacing: '.12em', textTransform: 'uppercase', fontFamily: 'var(--font-mono)', fontWeight: 700, margin: '0 0 10px' }}>
          What comes next
        </p>
        <p style={{ fontSize: 15, color: 'var(--text)', lineHeight: 1.85, margin: '0 0 20px' }}>
          Lesson 22 explores streaming data, producers, consumers, offsets and
          consumer groups before later lessons examine ETL and ELT.
        </p>
        <Link href="/learn/data-engineering/streaming-data" style={{ background: '#00e676', color: '#000', padding: '11px 24px', borderRadius: 7, fontWeight: 700, fontSize: 13, textDecoration: 'none', display: 'inline-block' }}>Lesson 22 → Streaming Data — What It Is and How It Works</Link>
      </div>
    </LearnLayout>
  )
}
