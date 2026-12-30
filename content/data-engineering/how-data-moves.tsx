import type { Metadata } from 'next'
import { LearnLayout } from '@/components/content/LearnLayout'
import Link from 'next/link'
import { Callout } from '@/components/content/Callout'
import { KeyTakeaways } from '@/components/content/KeyTakeaways'
import { DEWorkshop, WorkshopCode, WorkshopAnswer } from '@/components/content/DEWorkshop'

export const metadata: Metadata = {
  title: 'How Data Moves Through a Company — Data Engineering | Chaduvuko',
  description:
    'The complete end-to-end story of data — from the moment it is created at a source system, through every layer of the platform, to the dashboard a business leader reads every morning.',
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

// ── Page ────────────────────────────────────────────────────────────────────

export default function HowDataMovesModule() {
  return (
    <LearnLayout
      title="How Data Moves Through a Company"
      description="An illustrative end-to-end journey from data creation to business decisions."
      section="Data Engineering — Lesson 03"
      readTime="55 min"
    >

      {/* ── Part 01 — The Journey of a Single Data Point ─────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 01 — One Data Point, Its Entire Life" />
        <SectionTitle>Follow One Data Point From Birth to Dashboard</SectionTitle>

        <Para>
          The best way to understand how data moves is to follow an example from creation
          to a decision. The FreshCart example below is a fictional teaching scenario, not
          a description of any named company's production architecture.
        </Para>

        <Para>
          In this hypothetical scenario, a FreshCart customer places an order at 8:14 PM on
          a Tuesday evening. The fictional order is one Butter Chicken and two Garlic Naan
          from a restaurant in Capitol Hill, Seattle, for a total of $38.
        </Para>

        <Para>
          The example traces one hypothetical order across representative services, formats,
          and transformations. Real architectures vary by company and are not established
          by this teaching scenario.
        </Para>

        <SubSubTitle>The first 90 seconds — order placed, written, and fanned out to consumers</SubSubTitle>
        <CodeBox label="Illustrative order flow — the first 90 seconds">{`8:14:32 PM  → Customer taps "Place Order" in the FreshCart app

8:14:32 PM  → Mobile app sends HTTP POST request to FreshCart's
               Order Service API with order details as JSON

8:14:33 PM  → Order Service validates the request, assigns
               order ID #ZMT-9284751, writes a row to the
               Orders table in the production PostgreSQL database

8:14:33 PM  → PostgreSQL records the change in its Write-Ahead Log
               (WAL); the order transaction commits

8:14:34 PM  → A Change Data Capture (CDC) agent reads the WAL,
               detects the new order row, and publishes an event
               to a Kafka topic called "order.created"

8:14:34 PM  → Multiple services consume from "order.created":
               - Notification service → sends SMS to customer
               - Restaurant service  → sends order to restaurant tablet
               - Analytics service   → forwards event to data platform

8:14:35 PM  → Analytics service writes the raw event as JSON
               to Azure Data Lake Storage (the landing zone)
               Path: /raw/orders/2026/03/17/20/ZMT-9284751.json`}</CodeBox>

        <SubSubTitle>The overnight batch pipeline — from landing zone to the dashboard at 9 AM</SubSubTitle>
        <CodeBox label="Illustrative order flow — overnight to the dashboard">{`11:00 PM    → Scheduled batch pipeline runs:
               Reads all new JSON files from the landing zone
               Validates, deduplicates, converts to Parquet format
               Writes to: /bronze/orders/date=2026-03-17/

2:00 AM     → dbt transformation runs:
               Queries bronze Parquet through a compatible engine
               or external table
               Cleans, standardises, joins with restaurant and
               customer reference data
               Writes to silver layer: orders_cleaned table

4:00 AM     → Aggregation pipeline runs:
               Reads silver orders_cleaned
               Computes daily metrics: GMV by city, by cuisine,
               by hour, repeat customer rate, average order value
               Writes to gold layer: daily_order_metrics table

6:00 AM     → Power BI dashboard refreshes
               Reads from gold layer
               Dashboard now shows last night's order data
               including our $38 Capitol Hill order

9:00 AM     → A FreshCart growth manager opens the dashboard
               Sees: Seattle GMV last night: $420,000
               Our order contributed $38 to that number`}</CodeBox>

        <Para>
          That is the journey. From 8:14:32 PM to the 6 AM refresh is about 9 hours and
          45 minutes; to the manager's 9 AM view is about 12 hours and 45 minutes. The
          illustrative journey touches around eight systems, depending on how components are
          counted, and those systems may be owned by different teams.
          A data engineer may design, build, or maintain parts of it. PostgreSQL's WAL
          supports recovery and replication; old segments can be recycled or removed
          unless retained or archived. See the <a href="https://www.postgresql.org/docs/17/wal-configuration.html">PostgreSQL WAL documentation</a>
          {' '}and <a href="https://docs.getdbt.com/reference/resource-properties/external">dbt external sources</a>.
        </Para>
      </section>

      <Divider />

      {/* ── Part 02 — Source Systems ─────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 02 — Where Data Is Born" />
        <SectionTitle>Source Systems — Where Every Data Journey Begins</SectionTitle>

        <Para>
          A source system provides data consumed by another system. Some sources primarily
          run business operations, while others are explicitly designed to publish analytical
          data. Understand each source's intended use, access rules, and load limits before
          extracting from it.
        </Para>

        <Para>
          Understanding source systems is the first thing a data engineer does when joining
          a company or starting a new project. You cannot build a pipeline to move data
          without knowing exactly what you are moving, where it lives, how it is structured,
          and how it changes over time.
        </Para>

        <Para>
          Start with a source owner and a data contract: identify permitted fields, expected
          update and deletion behavior, access limits, and how long changes remain available.
          A read replica can reduce load on a primary database, but may lag or need its own
          capacity safeguards. Monitor extraction impact rather than assuming it is harmless.
        </Para>

        <SubTitle>The six types of source systems</SubTitle>

        {[
          {
            type: 'Operational Databases (OLTP)',
            color: '#00e676',
            examples: 'PostgreSQL, MySQL, SQL Server, Oracle',
            what: `The databases that run applications — order management, user accounts, inventory, payments. Many use row-oriented storage and support individual record reads and writes. Their throughput, schema and transaction guarantees vary. Analytical queries can compete with application traffic, so assess the plan, capacity and access policy; a replica or separate analytical store may help.`,
            characteristics: 'Often row-oriented · Workload-specific throughput · Constraints and transaction guarantees vary · Updates may overwrite history unless it is captured',
          },
          {
            type: 'Event Streams',
            color: '#7b61ff',
            examples: 'Apache Kafka, AWS Kinesis, Azure Event Hubs',
            what: `Applications emit events as things happen — user clicked a button, payment was processed, delivery agent crossed a geofence. These events can flow into a message broker as a continuous stream, with multiple consumer groups reading independently. In Kafka, log order is defined within a partition, not across all partitions. Retention and delivery behavior depend on configuration and the source, broker, and consumers; duplicate or missing events still require careful handling. Streams are a common source for real-time data pipelines.`,
            characteristics: 'Append-oriented log · Ordering within a partition · High velocity · Configurable retention · Multiple consumer groups',
          },
          {
            type: 'Files and Batch Exports',
            color: '#f97316',
            examples: 'CSV on SFTP, Excel via email, JSON from API export, XML from ERP',
            what: `Many systems — especially older enterprise software, vendor systems, and government data sources — do not have real-time APIs. They export data as files on a schedule: a daily CSV of transactions, a weekly Excel report from the finance system, a monthly XML dump from an ERP. Data engineers build ingestion pipelines that pick up these files, validate them, and load them into the data platform.`,
            characteristics: 'Batch delivery · Various formats · Often poorly documented · Schema changes break pipelines · No real-time',
          },
          {
            type: 'REST APIs',
            color: '#facc15',
            examples: 'Salesforce API, Google Analytics API, Stripe API, social media APIs',
            what: `Many SaaS applications expose some data through APIs, including REST APIs. Data engineers handle the provider's authentication, pagination and rate limits when applicable, and checkpoint progress for recovery. Page size and response format depend on the endpoint; some fields or history may require extra permissions.`,
            characteristics: 'Endpoint-specific authentication and pagination · Rate limits may apply · Data access may be incomplete',
          },
          {
            type: 'Log Files',
            color: '#4285f4',
            examples: 'Application logs, web server logs, database query logs, security audit logs',
            what: `Applications may emit structured or unstructured logs about system behavior, errors and user activity. Logging configuration determines which events are recorded; logs can contain sensitive information, arrive late or be lost. Parsing requires handling the actual format, volume and schema changes.`,
            characteristics: 'Structured or unstructured · Volume varies · May contain sensitive data · Ordering and completeness are not guaranteed',
          },
          {
            type: 'IoT and Sensor Data',
            color: '#ff4757',
            examples: 'GPS trackers, temperature sensors, payment terminals, smart meters',
            what: `Physical devices can emit readings periodically or on events — for example, a delivery agent's phone may send GPS coordinates or a warehouse sensor may report temperature. Volume, payload size and freshness requirements depend on the device fleet and use case; some workloads need real-time processing and others can use batches.`,
            characteristics: 'Volume and reporting frequency vary · Device identity may be sensitive · Out-of-order delivery possible',
          },
        ].map((item) => (
          <div key={item.type} style={{
            background: 'var(--surface)', border: '1px solid var(--border)',
            borderRadius: 12, overflow: 'hidden', marginBottom: 14,
          }}>
            <div style={{ height: 3, background: item.color, opacity: 0.75 }} />
            <div style={{ padding: '20px 24px' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16, flexWrap: 'wrap' }}>
                <div style={{ flex: 1, minWidth: 220 }}>
                  <div style={{
                    fontSize: 11, fontWeight: 700, color: item.color,
                    fontFamily: 'var(--font-mono)', letterSpacing: '.1em',
                    textTransform: 'uppercase', marginBottom: 4,
                  }}>{item.type}</div>
                  <div style={{
                    fontSize: 12, color: 'var(--muted)', fontFamily: 'var(--font-mono)',
                    marginBottom: 10,
                  }}>{item.examples}</div>
                  <div style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.8, marginBottom: 10 }}>
                    {item.what}
                  </div>
                  <div style={{
                    fontSize: 11, color: item.color, fontFamily: 'var(--font-mono)',
                    background: `${item.color}10`, border: `1px solid ${item.color}25`,
                    borderRadius: 6, padding: '6px 10px', lineHeight: 1.7,
                  }}>
                    {item.characteristics}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}

        <Callout type="info">
          <strong>A company can have multiple source systems.</strong> A hypothetical startup
          might use a PostgreSQL database, an event stream, a CRM, an analytics service,
          a payment API, vendor files, and application logs. Select the sources needed for
          each use case and account for their access patterns and failure modes; their number
          and ownership vary by organization.
        </Callout>
      </section>

      <Divider />

      {/* ── Part 03 — Ingestion ──────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 03 — Moving Data Into the Platform" />
        <SectionTitle>Ingestion — The First Engineering Problem</SectionTitle>

        <Para>
          Ingestion is the act of reading data from a source system and writing it into the
          data platform. It sounds simple, but ingestion can be complex: source capabilities,
          permissions, workload limits and change history all affect what can be captured.
          Operational sources may prioritize applications, so coordinate extraction to
          protect their primary workload.
        </Para>

        <SubTitle>The two fundamental approaches to ingestion</SubTitle>

        <Para>
          Batch and streaming are two common ingestion approaches, and systems can combine
          them. Freshness is important, but source capabilities, reliability, recovery,
          operating cost, and team requirements also affect the choice.
        </Para>

        <HighlightBox>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: 28 }}>
            <div>
              <div style={{
                fontSize: 12, fontWeight: 700, color: '#00e676',
                fontFamily: 'var(--font-mono)', letterSpacing: '.1em',
                textTransform: 'uppercase', marginBottom: 10,
              }}>Batch Ingestion</div>
              <div style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.8, marginBottom: 10 }}>
                Data is collected over a period and moved all at once on a schedule.
                Every night at 2 AM, pull all orders from the last 24 hours.
              </div>
              <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.7 }}>
                <div style={{ marginBottom: 4 }}>✓ Can be simpler to build and debug</div>
                <div style={{ marginBottom: 4 }}>✓ Scheduled compute can reduce idle cost</div>
                <div style={{ marginBottom: 4 }}>✓ Retained inputs can support reprocessing</div>
                <div style={{ marginBottom: 4 }}>✗ Freshness depends on schedule and runtime</div>
                <div>✗ Large jobs can fail partway and be hard to restart</div>
              </div>
              <div style={{
                fontSize: 12, color: '#00e676', fontFamily: 'var(--font-mono)',
                marginTop: 10, fontStyle: 'italic',
              }}>
                Use when: data freshness of hours is acceptable
              </div>
            </div>
            <div>
              <div style={{
                fontSize: 12, fontWeight: 700, color: '#7b61ff',
                fontFamily: 'var(--font-mono)', letterSpacing: '.1em',
                textTransform: 'uppercase', marginBottom: 10,
              }}>Streaming Ingestion</div>
              <div style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.8, marginBottom: 10 }}>
                Data is captured and moved as it is generated, event by event,
                with latency that can be measured in seconds when the system meets its target.
              </div>
              <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.7 }}>
                <div style={{ marginBottom: 4 }}>✓ Can deliver data within seconds</div>
                <div style={{ marginBottom: 4 }}>✓ Handles continuous high-volume sources</div>
                <div style={{ marginBottom: 4 }}>✗ Complex to build, deploy, and monitor</div>
                <div style={{ marginBottom: 4 }}>✗ Continuous operation can add cost</div>
                <div>✗ Harder to debug — errors appear in live traffic</div>
              </div>
              <div style={{
                fontSize: 12, color: '#7b61ff', fontFamily: 'var(--font-mono)',
                marginTop: 10, fontStyle: 'italic',
              }}>
                Use when: decisions depend on data that is minutes old or less
              </div>
            </div>
          </div>
        </HighlightBox>

        <SubTitle>Full load vs incremental load</SubTitle>

        <Para>
          Beyond batch vs streaming, there is a second axis: do you pull all the data every
          time (full load) or only the data that is new or changed since the last run
          (incremental load)?
        </Para>

        <Para>
          A full load reads the whole source. One simple approach truncates the destination
          table and reloads it, but a failed or concurrent reload can expose empty or partial
          results. It can work well for a small table, such as one under a few million rows,
          when the cost of re-reading is acceptable; row count alone is not a universal cutoff.
          For safer publication, read a consistent source snapshot where supported, load and
          validate a staging table, then publish atomically if the destination supports it.
          Reconcile the snapshot and destination rather than assuming they always match.
        </Para>

        <Para>
          Incremental load can be useful when the source table is large or full loads are costly.
          Identifying changes requires a source-specific strategy. A reliable
          {' '}<code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>updated_at</code>
          {' '}can identify updates only when it advances for them; an increasing ID usually
          detects inserts, not changes to existing rows. Neither detects hard deletes by itself.
          CDC can capture inserts, updates, and deletes when supported and configured; otherwise
          plan reconciliation or another source-supported delete mechanism.
        </Para>

        <CodeBox label="The core ingestion decision tree">{`Question 1: How fresh does the data need to be?
  Within seconds → Streaming ingestion (Kafka, Event Hubs)
  Within hours   → Batch ingestion (scheduled pipeline)
  Within days    → Batch ingestion (daily or less frequent)

Question 2: How large is the source, and what does a full refresh cost?
  Small (< 1M rows, stable) → Consider a full load and safe publication
  Large (> 1M rows)         → Consider incremental loading
  These sizes are examples, not mandatory thresholds.

Question 3: How do you identify what has changed?
  Reliable updated_at → Use bounded windows; handle ties and late commits
  Auto-increment ID   → New inserts only, subject to source ordering
  CDC available       → Capture changes, including supported deletes
  No reliable marker  → Reconcile snapshots or use another source mechanism
  File-based source   → Track file identity and versions or modifications`}</CodeBox>
        <Output>{`Fictional example — FreshCart orders ingestion decision:
  Freshness needed: hourly for ops dashboards
  Source size: 3M+ rows per day, growing
  Initial idea: filter WHERE order_time > last_checkpoint
  Problem: a later status update retains the original order_time
  Decision: use a reliable updated_at window, if the source provides it,
            or supported CDC; reconcile hard deletes separately if polling
  Process an overlap for late arrivals, handle timestamp ties, and upsert
  idempotently by stable order ID and source version.
  Advance the checkpoint only after durable, validated publication.
  Late changes beyond the overlap still need reconciliation or backfill.`}</Output>

        <Para>
          For the source-specific limits of watermark and CDC approaches, see
          {' '}<a href="https://learn.microsoft.com/en-us/fabric/data-factory/incremental-copy-job">Microsoft's incremental-copy guidance</a>
          {' '}and <a href="https://debezium.io/documentation/reference/stable/features.html">Debezium's CDC documentation</a>.
          For Kafka ordering and consumer groups, see the
          {' '}<a href="https://kafka.apache.org/40/javadoc/org/apache/kafka/clients/consumer/KafkaConsumer.html">Kafka consumer documentation</a>.
        </Para>

        <TryThis>
          For a pipeline you maintain (or one you're designing), answer this Part's three
          decision-tree questions explicitly: required freshness, source size, and change-detection
          method. If the pipeline's actual design doesn't match what those answers imply — say
          it's a full load against a 50M-row table — that mismatch is worth investigating.
        </TryThis>
      </section>

      <Divider />

      {/* ── Part 04 — The Landing Zone ───────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 04 — The First Stop" />
        <SectionTitle>The Landing Zone — Where Raw Data First Arrives</SectionTitle>

        <Para>
          In this example, a landing zone is an initial holding area in the data platform.
          A design may preserve source files for replay, but access controls, privacy checks,
          validation or required transformations can apply before or during landing. Not
          every architecture needs a separate landing zone.
        </Para>

        <Para>
          Think of it like the receiving dock of a warehouse. Every delivery arrives here
          first, with receiving checks and access rules appropriate to the contents.
          Further processing can happen later, in a different area.
        </Para>

        <SubTitle>Why the landing zone exists</SubTitle>

        <Para>
          The landing zone serves a critical purpose that beginners often do not appreciate
          until they have worked without one: it decouples ingestion from processing.
        </Para>

        <Para>
          Without a separate landing zone, a pipeline may write directly to a processing
          layer. Recovery depends on available source history, snapshots, logs, checkpoints,
          and the destination's publication guarantees; a replay does not necessarily require
          re-ingesting all data. If a source does not retain history, failed extraction may
          be impossible to reconstruct. Confirm recovery options before choosing a strategy.
        </Para>

        <Para>
          A landing zone can support replay when the required files and metadata are still
          retained and accessible. Define retention, deletion, access-control, and recovery
          policies explicitly; a landing zone does not preserve data permanently by itself.
        </Para>

        <CodeBox label="Illustrative landing zone file organisation">{`Landing zone: Azure Data Lake Storage (ADLS Gen2)
Container: raw-landing

/orders/
  2026/03/17/08/     ← hour-partitioned
    batch_001.json
    batch_002.json
  2026/03/17/09/
    batch_001.json

/payments/
  2026/03/17/
    stripe_export_20260317.csv

/user_events/
  2026/03/17/09/15/  ← minute-partitioned (high volume)
    events_1710664500.parquet

Key rules for landing zones:
  ✓ Preserve raw files for the approved replay window; enforce retention and deletion policies
  ✓ Partition by date and time for efficient downstream reads
  ✓ Preserve original format where appropriate and permitted by the data contract
  ✓ Add metadata: source name, ingestion timestamp, pipeline run ID
  ✓ An example replay window might be 30–90 days; actual retention
    and deletion requirements depend on the data and approved policy`}</CodeBox>

        <Para>
          Retention is a design decision, not a universal compliance duration. For an example
          of configurable expiration and archival, see
          {' '}<a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html">Amazon S3 Lifecycle</a>.
        </Para>
      </section>

      <Divider />

      {/* ── Part 05 — The Medallion Architecture ────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 05 — The Three Layers" />
        <SectionTitle>Bronze, Silver, Gold — The Medallion Architecture</SectionTitle>

        <Para>
          Once data has landed in the platform, it moves through a series of processing
          layers. One pattern for organising these layers is called the
          {' '}<strong>Medallion Architecture</strong> — named for its three tiers: Bronze,
          Silver, and Gold. It is useful to understand, but other valid architectures
          combine or omit layers according to their requirements.
        </Para>

        <Para>
          The key insight behind the Medallion Architecture is this: each layer has a
          defined purpose and quality expectations. Data can become cleaner, more structured,
          and more business-specific as it moves from Bronze to Gold. Teams must document
          their own layer contracts, grain, ownership, and checks; names alone are not guarantees.
          See <a href="https://docs.databricks.com/aws/en/lakehouse/medallion">Databricks' medallion guide</a>.
        </Para>

        {[
          {
            layer: 'Bronze',
            color: '#cd7f32',
            subtitle: 'Raw or minimally transformed data',
            purpose: `Bronze retains raw or minimally transformed data for an approved replay window. A design may standardise format (for example, converting JSON to Parquet for storage efficiency) and partition by date for query efficiency. Such conversion changes the representation, so preserve original files or metadata separately when exact byte-level replay is required.

Bronze data may contain duplicates, nulls, encoding issues, and inconsistencies. That is expected. Its purpose is to record what was received and when, subject to completeness checks and retention and deletion policies; it is not automatically a permanent archive.`,
            rules: [
              'Retain Bronze for the documented replay window, subject to deletion and retention policies',
              'Add ingestion metadata: source, pipeline run ID, ingested_at timestamp',
              'Convert to Parquet or Delta Lake format for efficient storage',
              'Partition by date for fast time-range queries',
              'Do not apply business logic — store what arrived, not what you think it should be',
            ],
            example: 'Bronze orders table: contains all raw order records including duplicates, orders with NULL customer IDs, orders from test accounts, cancelled orders — everything. 500M rows.',
          },
          {
            layer: 'Silver',
            color: '#aaa9ad',
            subtitle: 'Cleaned and conformed data',
            purpose: `Silver is where the data engineering work happens. Silver takes Bronze data and applies a defined set of cleaning and conforming transformations: remove duplicates, standardise column names and data types, fill or flag nulls according to business rules, filter out test and invalid records, resolve encoding issues, and join with reference tables to enrich IDs with human-readable values.

Silver aims for trustworthy, validated data at a declared grain — for example, one row per order, order line, or event. Validation and deduplication follow that contract and are checked rather than assumed. Silver can also contain joined or otherwise shaped data; exact responsibilities differ by platform.`,
            rules: [
              'Define and validate the grain (for example, one row per order or event)',
              'Standardised column names (snake_case, consistent naming)',
              'Validated data types (dates as DATE, amounts as DECIMAL)',
              'Business rules applied (test accounts removed, valid status codes only)',
              'Joined with dimension tables (restaurant_id resolved to restaurant_name, city)',
            ],
            example: 'Silver orders table: 487M rows (13M duplicates and invalid records removed from Bronze). Every row has a valid customer ID, restaurant ID, timestamp, and amount. Test account orders excluded.',
          },
          {
            layer: 'Gold',
            color: '#facc15',
            subtitle: 'Aggregated, business-ready data',
            purpose: `Gold is the serving layer. It contains data shaped specifically for the business questions that stakeholders actually ask. Gold tables are often aggregated — daily totals, cohort metrics, rolling averages — and are denormalised for query performance: instead of requiring analysts to write six-table joins, the Gold table has all the relevant dimensions pre-joined.

Gold tables are what Power BI dashboards, data science notebooks, and business reports read from. They are the final output of the data engineering process. There are often many Gold tables, each optimised for a specific consumer or use case.`,
            rules: [
              'Designed around business questions, not source system schemas',
              'Aggregated at the right grain (daily, weekly, monthly)',
              'Denormalised — pre-joined for query performance',
              'Named in business terms (daily_gmv_by_city, not fact_order_agg)',
              'SLA-bound — must be refreshed by a specific time each morning',
            ],
            example: 'Gold daily_order_metrics table: one row per restaurant per day. Pre-aggregated GMV, order count, average order value, and repeat customer rate. 180 days of history. Refreshed by 6 AM daily.',
          },
        ].map((item) => (
          <div key={item.layer} style={{
            background: 'var(--surface)', border: `1px solid ${item.color}44`,
            borderRadius: 12, overflow: 'hidden', marginBottom: 20,
          }}>
            <div style={{ height: 4, background: item.color }} />
            <div style={{ padding: '24px 28px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 14 }}>
                <div style={{
                  fontSize: 22, fontWeight: 900, color: item.color,
                  fontFamily: 'var(--font-display)', letterSpacing: '-1px',
                }}>
                  {item.layer}
                </div>
                <div style={{
                  fontSize: 12, color: 'var(--muted)', fontStyle: 'italic',
                }}>
                  — {item.subtitle}
                </div>
              </div>
              <div style={{
                fontSize: 14, color: 'var(--muted)', lineHeight: 1.85,
                marginBottom: 16, whiteSpace: 'pre-line',
              }}>
                {item.purpose}
              </div>
              <div style={{ marginBottom: 14 }}>
                <div style={{
                  fontSize: 10, fontWeight: 700, color: item.color,
                  fontFamily: 'var(--font-mono)', letterSpacing: '.12em',
                  textTransform: 'uppercase', marginBottom: 8,
                }}>Rules for this layer</div>
                {item.rules.map((r, i) => (
                  <div key={i} style={{
                    fontSize: 13, color: 'var(--muted)', lineHeight: 1.7,
                    paddingLeft: 12, borderLeft: `2px solid ${item.color}44`,
                    marginBottom: 4,
                  }}>
                    {r}
                  </div>
                ))}
              </div>
              <div style={{
                fontSize: 12, color: item.color, fontFamily: 'var(--font-mono)',
                background: `${item.color}10`, border: `1px solid ${item.color}25`,
                borderRadius: 6, padding: '8px 12px', lineHeight: 1.6,
              }}>
                Example: {item.example}
              </div>
            </div>
          </div>
        ))}

        <CodeBox label="The Medallion Architecture — full data flow">{`SOURCE SYSTEMS
   PostgreSQL (orders) ──┐
   Kafka (user events)  ──┤
   Stripe API         ──┤──→  LANDING ZONE (raw files, any format)
   CSV from vendors     ──┤                    │
   Google Analytics API ──┘                    │
                                               ▼
                                    ┌─────── BRONZE ────────┐
                                    │ Raw Parquet files     │
                                    │ Partitioned by date   │
                                    │ Retained per policy   │
                                    │ Ingestion metadata    │
                                    └──────────┬────────────┘
                                               │ clean + conform
                                               ▼
                                    ┌─────── SILVER ────────┐
                                    │ Deduplicated          │
                                    │ Validated types       │
                                    │ Standardised schema   │
                                    │ Business rules applied│
                                    └──────────┬────────────┘
                                               │ aggregate + shape
                                               ▼
                                    ┌─────── GOLD ──────────┐
                                    │ Business metrics      │
                                    │ Pre-aggregated        │
                                    │ Denormalised          │
                                    │ Dashboard-ready       │
                                    └──────────┬────────────┘
                                               │
                         ┌─────────────────────┼──────────────────────┐
                         ▼                     ▼                      ▼
                   Power BI /           Data Science           ML Feature
                   Tableau              Notebooks              Store
                   Dashboards           Model Training         Real-time
                                                               Serving`}</CodeBox>

        <TryThis>
          Pick one Gold table you use regularly and trace its lineage backward: which Silver
          table(s) feed it, and which Bronze table(s) feed those? If you can't answer within
          a minute, that's a documentation or catalog gap — one worth flagging before you
          need it during an incident.
        </TryThis>
      </section>

      <Divider />

      {/* ── Part 06 — The Data Warehouse ────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 06 — The Query Layer" />
        <SectionTitle>The Data Warehouse — Where Data Becomes Queryable</SectionTitle>

        <Para>
          A data warehouse is a database designed specifically for analytical queries — fast
          aggregations and scans over large amounts of data using SQL. Gold layer tables
          typically live in a data warehouse, because the warehouse is what business analysts
          and dashboards connect to.
        </Para>

        <Para>
          Storage orientation is one important difference between many analytical and
          operational systems. Indexes, query plans, compression, caching, parallelism,
          and hardware also affect analytical performance.
        </Para>

        <HighlightBox>
          <SubSubTitle>Row storage vs columnar storage</SubSubTitle>
          <Para>
            In a regular row-oriented database, all the values for one row are stored together
            on disk. Reading a row is fast. But analytical queries typically need to scan one
            or two columns across millions of rows — like summing the <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>order_amount</code> column
            across 100 million orders. A row-store table scan may read blocks containing other
            columns too. It does not always read every column of every row: indexes, filters,
            visibility, and the chosen query plan can change the work required.
          </Para>
          <CodeBox label="Row storage vs columnar storage — how data is laid out on disk">{`ROW-ORIENTED STORAGE (PostgreSQL, MySQL):
  Disk block 1: [order_id=1, customer="Emily", city="New York", amount=380, status="delivered"]
  Disk block 2: [order_id=2, customer="Marcus", city="Seattle", amount=220, status="cancelled"]
  Disk block 3: [order_id=3, customer="Sofia", city="Austin", amount=540, status="delivered"]

  Query: SELECT SUM(amount) FROM orders
  A table scan can read blocks containing other columns.
  An applicable covering index may enable an index-only scan.

COLUMNAR STORAGE (Snowflake, BigQuery, Redshift):
  Column "order_id":  [1, 2, 3, 4, 5, 6, 7, 8 ...]
  Column "customer":  ["Emily", "Marcus", "Sofia" ...]
  Column "city":      ["New York", "Seattle", "Austin" ...]
  Column "amount":    [380, 220, 540, 180, 760, 320, 450, 290 ...]
  Column "status":    ["delivered", "cancelled", "delivered" ...]

  Query: SELECT SUM(amount) FROM orders
  Can read the needed "amount" column and relevant metadata.
  10–100× less I/O is an illustrative possibility, not a guarantee.
  Bonus: similar values in a column compress extremely well
         [380, 380, 380, 380] → stored as "380 × 4"
         → further reduces storage and read time`}</CodeBox>
          <Para>
            An illustrative comparison might show 45 minutes on a PostgreSQL table of 100 million
            rows versus 4 seconds on Snowflake or BigQuery; those numbers are not a measured
            benchmark or a guaranteed result. Column pruning can reduce I/O, but compare
            equivalent queries, data, indexes, plans, resources, and caches before drawing
            conclusions. See <a href="https://www.postgresql.org/docs/17/indexes-index-only-scans.html">PostgreSQL's index-only scan documentation</a>.
          </Para>
        </HighlightBox>
      </section>

      <Divider />

      {/* ── Part 07 — Serving Layer ──────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 07 — The Last Mile" />
        <SectionTitle>The Serving Layer — Getting Data to the People Who Need It</SectionTitle>

        <Para>
          The serving layer is everything between the warehouse and the final consumer of
          the data. Even perfectly engineered Gold tables are useless if the people who
          need the data cannot access it easily, quickly, and in the right format.
        </Para>

        <SubTitle>Who consumes data and how</SubTitle>

        {[
          {
            consumer: 'Business Analysts',
            tool: 'Power BI, Tableau, Metabase, Looker',
            need: 'Depending on the question, analysts may use pre-aggregated Gold tables or detailed records. Clear definitions, stable schemas and suitable query performance support both.',
            what: 'DE builds well-structured Gold tables and optimises them for the most common query patterns.',
          },
          {
            consumer: 'Data Scientists',
            tool: 'Python notebooks (Databricks, Jupyter), Spark',
            need: 'Training data may include individual records, aggregates and feature tables, depending on the model. Historical feature values must be aligned with the prediction time to avoid leakage.',
            what: 'DE builds feature pipelines that produce training datasets and feature stores on a regular schedule.',
          },
          {
            consumer: 'ML Engineers',
            tool: 'Feature stores, real-time inference APIs',
            need: 'Where online inference requires it, low-latency access to features consistent with training. Batch inference can have different latency and serving needs.',
            what: 'DE may collaborate on feature pipelines or stores; ownership and latency objectives depend on the team and use case.',
          },
          {
            consumer: 'Business Teams',
            tool: 'Email reports, scheduled exports, ad-hoc CSV downloads',
            need: 'Scheduled reports or self-service access to appropriately filtered data; some business users also write SQL.',
            what: 'DE builds scheduled export pipelines and ensures the BI tools have appropriate row-level security so people only see the data they are permitted to see.',
          },
          {
            consumer: 'Other Applications',
            tool: 'Data APIs, reverse ETL, webhooks',
            need: 'Processed data fed back into operational systems — enriched customer records synced back to the CRM, fraud scores pushed to the payment system, recommendation outputs loaded into the app database.',
            what: 'DE builds reverse ETL pipelines that take warehouse output and write it back to operational systems.',
          },
        ].map((item, i) => (
          <div key={i} style={{
            display: 'flex', gap: 16, marginBottom: 14,
            background: 'var(--surface)', border: '1px solid var(--border)',
            borderRadius: 10, padding: '16px 20px', flexWrap: 'wrap',
          }}>
            <div style={{ flex: 1, minWidth: 180 }}>
              <div style={{
                fontSize: 13, fontWeight: 800, color: 'var(--text)',
                fontFamily: 'var(--font-display)', marginBottom: 4,
              }}>{item.consumer}</div>
              <div style={{
                fontSize: 11, color: 'var(--muted)', fontFamily: 'var(--font-mono)',
                marginBottom: 8,
              }}>{item.tool}</div>
              <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.7, marginBottom: 6 }}>
                <strong style={{ color: 'var(--text)' }}>Needs:</strong> {item.need}
              </div>
              <div style={{
                fontSize: 12, color: 'var(--accent)', lineHeight: 1.6,
                borderLeft: '2px solid rgba(0,230,118,0.3)', paddingLeft: 8,
              }}>
                <strong>DE builds:</strong> {item.what}
              </div>
            </div>
          </div>
        ))}
      </section>

      <Divider />

      {/* ── Part 08 — Real Time vs Batch ────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 08 — Two Different Journeys" />
        <SectionTitle>Batch vs Real-Time — Two Completely Different Paths</SectionTitle>

        <Para>
          The FreshCart journey above uses a batch path: data moves in scheduled waves.
          Landing, Bronze, Silver, and Gold are not limited to batch; a medallion design can
          also use streaming. Some business decisions cannot wait hours, so a team may add
          a real-time streaming path.
        </Para>

        <Para>
          Both paths often exist simultaneously at the same company, serving different
          consumers with different freshness requirements.
        </Para>

        <CodeBox label="Batch path vs streaming path — same source, different destinations">{`SOURCE: FreshCart order events

BATCH PATH (runs every hour):
  Kafka → S3 landing zone → Bronze (Parquet) → Silver (cleaned) → Gold (aggregated)
  Illustrative latency: 1–3 hours
  Consumers: Business dashboards, weekly reports, model training
  Cost and complexity: workload-dependent; scheduled compute can stop

STREAMING PATH (always running):
  Kafka → Stream processor (Flink/Spark Streaming) → Real-time store (Redis/DynamoDB)
  Illustrative latency: 1–10 seconds
  Consumers: Live order tracking, fraud detection, real-time driver dispatch
  Cost and complexity: workload-dependent; consider state, backpressure,
  duplicate handling, and source-to-sink delivery guarantees

DECISION RULE:
  "Does a bad decision made on 1-hour-old data cost more
   than the cost and complexity of a streaming pipeline?"
  If YES → consider streaming
  If NO  → consider batch
  Compare actual freshness, cost, recovery, and source capabilities.`}</CodeBox>
        <Output>{`Illustrative, unverified workload mix: 80% batch, 20% streaming
Possible streaming use cases: fraud detection, live inventory,
  real-time recommendations, operational dashboards
Actual proportions, latency, cost, and guarantees vary by system.`}</Output>

        <Callout type="tip">
          <strong>The most common beginner mistake:</strong> choosing streaming when batch is
          sufficient. Streaming can introduce additional build, deployment, and operational
          costs, though the comparison depends on the workload and services used. "Real-time"
          sounds impressive, but some business questions do not need data that is seconds old.
          Establish the freshness requirement and compare costs and reliability before choosing.
          Delivery guarantees also depend on the complete system; see
          {' '}<a href="https://docs.aws.amazon.com/streams/latest/dev/kinesis-record-processor-duplicates.html">AWS duplicate-handling guidance</a>.
        </Callout>

        <TryThis>
          For a pipeline someone has proposed making "real-time," write down the specific
          business decision that depends on sub-hour freshness. If nobody in the conversation
          can name one, that's this Part's Callout playing out in real time — the "beginner
          mistake" of choosing streaming for a preference, not a requirement.
        </TryThis>
      </section>

      <Divider />

      {/* ── Part 09 — The Full Picture ───────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 09 — Everything Together" />
        <SectionTitle>The Complete Data Platform — All Layers in One View</SectionTitle>

        <Para>
          Now that you understand each individual layer, here is the complete picture —
          one illustrative modern data platform, from source to consumer, in one view.
          Teams in 2026 may use this pattern or a different architecture based on their
          workload, requirements, and existing systems.
        </Para>

        <SubSubTitle>Source through consumers — the box diagram</SubSubTitle>
        <CodeBox label="Complete modern data platform architecture — the pipeline">{`┌─────────────────────────────────────────────────────────────────┐
│                     SOURCE SYSTEMS                              │
│  PostgreSQL  │  Kafka streams  │  REST APIs  │  Files  │  Logs │
└──────────────────────────┬──────────────────────────────────────┘
                           │ ingestion (batch + streaming)
                           ▼
┌─────────────────────────────────────────────────────────────────┐
│                     LANDING ZONE                                │
│        Raw files, original format, governed retention           │
│        Azure ADLS / Amazon S3 / Google Cloud Storage           │
└──────────────────────────┬──────────────────────────────────────┘
                           │ format standardisation + partitioning
                           ▼
┌─────────────────────────────────────────────────────────────────┐
│                     BRONZE LAYER                                │
│     Parquet / Delta Lake · Partitioned · Metadata added        │
│     Retained per policy · No business logic applied            │
└──────────────────────────┬──────────────────────────────────────┘
                           │ cleaning + conforming (dbt / Spark)
                           ▼
┌─────────────────────────────────────────────────────────────────┐
│                     SILVER LAYER                                │
│    Deduplicated · Validated · Standardised · Business rules    │
│    Declared grain · Joined with reference data                 │
└──────────────────────────┬──────────────────────────────────────┘
                           │ aggregation + business shaping
                           ▼
┌─────────────────────────────────────────────────────────────────┐
│                     GOLD LAYER                                  │
│    Business metrics · Pre-aggregated · Denormalised            │
│    Named in business terms · SLA-bound refresh                 │
└──────────────────────────┬──────────────────────────────────────┘
                           │
          ┌────────────────┼────────────────┬────────────────┐
          ▼                ▼                ▼                ▼
   BI Dashboards    Data Science      ML Feature         Reverse ETL
   Power BI         Notebooks         Store              → CRM
   Tableau          Model Training    Real-time          → App DB
   Metabase         Experiments       Predictions        → Marketing`}</CodeBox>

        <SubSubTitle>The cross-cutting concerns that wrap around every layer</SubSubTitle>
        <CodeBox label="Cross-cutting concerns — orchestration, quality, observability, governance">{`CROSS-CUTTING:
  Orchestration (Airflow)   → schedules and monitors every step
  Data Quality (dbt tests)  → validates each layer's output
  Observability (alerts)    → notifies when pipelines fail or data degrades
  Governance (catalogue)    → documents what exists and who can access it`}</CodeBox>

        <Para>
          This is one possible data platform pattern. The specific tools and layers differ —
          one company uses Airflow, another uses Prefect; one uses Snowflake, another uses
          BigQuery. When joining a team, use its documentation, data contracts, and owners
          to learn where data lives and how its actual boundaries work.
        </Para>
      </section>

      <Divider />

      {/* ── Misconceptions ────────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="myth">
        <SectionTag text="// Misconceptions" />
        <SectionTitle>Five Misconceptions About How Data Moves</SectionTitle>

        {[
          {
            wrong: '"The landing zone and the Bronze layer are basically redundant — just pick one"',
            right: 'Part 04 and Interview Prep Q2 illustrate a landing zone for original files and a Bronze layer that can standardise format and add partitions. Some systems combine these layers. Partition pruning can help, but the 2-minute versus 3-second comparison is illustrative, not a guaranteed result.',
          },
          {
            wrong: '"Streaming is strictly better than batch, since it\'s more real-time"',
            right: 'Part 08 compares the decisions supported by batch and streaming. A 3-5× engineering-effort difference is an unverified hypothetical, not an industry rule. Choose based on freshness, recovery, source capabilities, cost, and operating needs rather than assuming one is always better.',
          },
          {
            wrong: '"Gold tables are just Bronze data with some aggregation on top"',
            right: 'Part 05 and Interview Prep Q4 illustrate Gold built from validated Silver. Aggregating unvalidated Bronze data can propagate duplicates and errors, but other designs can apply the necessary validation in a different path. Document the contract and checks rather than assuming layer names guarantee quality.',
          },
          {
            wrong: '"Once Silver is built and stable, Bronze can be deleted to save storage cost"',
            right: 'Part 04 and Part 05 explain why retained raw inputs help reprocess a Silver transformation bug, as in Part 10. Do not delete them without checking the approved replay, backup, retention, and deletion policies. Bronze is not necessarily the only recovery source, and indefinite retention is not automatic.',
          },
          {
            wrong: '"A data discrepancy on a dashboard almost always means the source system has bad data"',
            right: 'Part 10 and Interview Prep Q5 trace the discrepancy across boundaries without presuming where the bug is. In the example, an upstream status-tagging defect interacts with a Silver filter to exclude genuine orders. The investigation needs both the source owner and the transformation owner.',
          },
        ].map((item, i) => (
          <div key={i} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '20px 24px', marginBottom: 16 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--red)', marginBottom: 8, fontFamily: 'var(--font-mono)' }}>✕ &quot;{item.wrong}&quot;</div>
            <div style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.7 }}>{item.right}</div>
          </div>
        ))}
      </section>

      <Divider />

      {/* ── Part 10 — Real World ─────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="story">
        <SectionTag text="// Part 10 — Real World" />
        <div style={{
          fontSize: 10, fontWeight: 700, letterSpacing: '.12em',
          textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 12,
          fontFamily: 'var(--font-mono)',
        }}>
          💼 What This Looks Like at Work
        </div>
        <SectionTitle>Tracing a Data Quality Bug Through All the Layers</SectionTitle>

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
            Scenario — Food Delivery Company · Monday Morning
          </div>

          <Para>
            It is 9:30 AM. The Head of Growth opens the weekly GMV dashboard and immediately
            sends a Slack message to the data team: "Weekend GMV looks 18% lower than last
            weekend. Is this real or a data issue?" You are the on-call data engineer.
          </Para>

          <SubSubTitle>Step 1 — Check the Gold layer</SubSubTitle>
          <Para>
            You query the Gold <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>daily_order_metrics</code> table.
            Saturday shows $377,200. Last Saturday showed $460,000. The drop is there. But
            is it real business data or a pipeline problem?
          </Para>

          <SubSubTitle>Step 2 — Check the Silver layer</SubSubTitle>
          <Para>
            You count rows in the Silver <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>orders_cleaned</code> table
            for Saturday. You find 4,200 orders. That is significantly lower than the typical
            5,200 on a Saturday. This is a signal, not proof of missing records: compare the
            same snapshot and order IDs before concluding where a discrepancy arose.
          </Para>

          <SubSubTitle>Step 3 — Check the Bronze layer</SubSubTitle>
          <Para>
            You count rows in the Bronze <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>orders_raw</code> table
            for Saturday. 5,200 rows. After reconciling IDs and time windows, you find
            1,000 legitimate orders in Bronze but not Silver. Investigate that boundary.
          </Para>

          <SubSubTitle>Step 4 — Find the transformation bug</SubSubTitle>
          <Para>
            You look at the dbt model that transforms Bronze to Silver. You find a filter:
            <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}> WHERE order_status != 'test'</code>.
            You check the Bronze data for Saturday — 1,000 orders have
            <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}> order_status = 'test'</code>.
            Last week it was 20. The engineering team deployed a change on Friday that
            accidentally tagged all restaurant-side orders as 'test'. 1,000 real orders
            were silently excluded from Silver and never made it to Gold.
            Also inspect NULL statuses: SQL's <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>!= 'test'</code>
            {' '}does not include NULL values. Decide explicitly, with the source owner,
            whether to retain, quarantine, or exclude those records.
          </Para>

          <SubSubTitle>The resolution</SubSubTitle>
          <Para>
            You raise an incident, notify the Head of Growth that a data issue affects the
            reported number, and coordinate with engineering to fix the status tagging
            bug in production, then backfill the Silver and Gold layers for Saturday and
            Sunday once corrected source records are available. Confirm that historical
            corrections reach Bronze before replaying; otherwise arrange a supported recovery.
            Total resolution time: 3 hours.
          </Para>

          <Para>
            The discrepancy does not prove whether the underlying business also changed;
            compare the corrected metrics before drawing that conclusion.
            This is why understanding the layers matters. Without knowing the architecture,
            you cannot systematically trace where data was lost. With it, you bisect the
            problem systematically. Four queries and three hours are illustrative results,
            not guarantees; reconcile identifiers and totals at the same grain and time window.
          </Para>
        </div>
      </section>

      <Divider />

      {/* ── Part 11 — Interview Prep ─────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="prep">
        <SectionTag text="// Part 11 — Interview Prep" />
        <SectionTitle>5 Interview Questions — With Complete Answers</SectionTitle>

        {[
          {
            q: 'Q1. Walk me through how data moves from a production database to a business dashboard.',
            a: `In this example, data starts in an application database such as PostgreSQL or MySQL. An ingestion pipeline extracts new or changed records on a schedule, using a reliable change timestamp or supported Change Data Capture from the database transaction log. The source and extraction method depend on the actual system.

In this example, the extracted data lands in object storage — Amazon S3, Azure Data Lake, or Google Cloud Storage — in its raw form. A landing zone can decouple ingestion from processing for the approved retention and replay window; it is not automatically permanent. A processing pipeline can convert raw files to Parquet or a Delta Lake table and write a Bronze layer. Some systems combine stages or use other designs.

A transformation layer then reads Bronze data, applies cleaning logic (deduplication, type validation, business rule filtering), and writes to the Silver layer — clean, record-level data. Finally, an aggregation pipeline reads Silver data, computes the business metrics the dashboard needs (daily totals, cohort rates, rolling averages), and writes to the Gold layer in the data warehouse. The dashboard tool connects to the warehouse and reads from the Gold tables.

Each step is orchestrated by a scheduler like Airflow, which ensures they run in sequence, handles failures with retries, and alerts the team if any step fails to complete before the morning SLA.`,
          },
          {
            q: 'Q2. Why do we need a Bronze layer if we already have the data in the landing zone?',
            a: `In this example, the landing zone and Bronze serve different purposes. The landing zone receives source data under the team's access, privacy and validation rules. Files might be JSON, CSV, XML, or binary formats from different sources, with conventions defined by their contracts.

In this example, Bronze converts the heterogeneous collection into a consistent, queryable format. It may use Parquet or Delta Lake, add metadata (ingestion timestamp, source identifier, pipeline run ID), and organise data into date partitions. Conversion changes representation and may affect metadata; preserve originals if exact byte-level replay is needed. Other designs keep the original format or combine landing and Bronze.

The practical difference: a compatible query engine can use partition filters and columnar formats to skip irrelevant data where supported. Landing data may also be partitioned or queryable. On 100 million events, a 2-minute versus 3-second comparison is an illustrative possibility, not a benchmark; measure the actual query and storage layout.`,
          },
          {
            q: 'Q3. When would you choose streaming ingestion over batch ingestion?',
            a: `I would choose streaming when there is a concrete business requirement that depends on data being available within seconds to a few minutes — not based on a general preference for "real-time."

Use cases that can justify streaming include fraud detection (where a fraudulent transaction must be identified and blocked before it completes), operational dashboards that drive live decision-making (like a delivery dispatch system that routes drivers based on current order density), inventory management where out-of-stock status must be reflected quickly, and user-facing features that show live data (such as an illustrative live ride count in a Lyft-like app). The actual implementation depends on the required response time and guarantees.

Some analytical use cases do not require streaming. A dashboard showing yesterday's sales performance, a weekly cohort analysis, and a monthly financial report may be well-served by batch ingestion. Streaming can involve continuous infrastructure, state, out-of-order events, backpressure, and duplicate handling. Delivery guarantees depend on the source, processor, sink, and configuration. A 3–5× engineering-effort difference is an unverified hypothetical, not a universal estimate.

I would ask what decision needs which freshness, then compare source capabilities, operating cost, recovery, and correctness. Batch can be a sensible default, but an arbitrary one-hour threshold is not a universal rule.`,
          },
          {
            q: 'Q4. What is the difference between the Silver and Gold layers in the Medallion Architecture?',
            a: `Silver and Gold serve fundamentally different purposes even though both contain clean data.

In this example, Silver is record-oriented and source-faithful. Its declared grain might be one validated row per order, payment, or user session. A Silver orders table can retain order attributes and provide a foundation for downstream use cases. Other implementations may join or aggregate data in Silver; quality depends on the documented checks and grain.

Gold is question-oriented and consumer-shaped. Gold tables are designed around specific business questions and specific consumers. A daily_restaurant_performance Gold table aggregates Silver orders by restaurant and day, pre-computes the metrics the business team needs, and denormalises by pre-joining with the restaurant dimension table so analysts do not need to write joins. One Gold table might exist for the operations team and a completely different Gold table might exist for the finance team, both built from the same Silver data.

When business requirements change — say finance wants a new metric — the existing Silver data may be sufficient for a Gold change without re-ingestion. If needed fields or history are missing, Silver or the source ingestion may also need to change.`,
          },
          {
            q: 'Q5. A data discrepancy is found in a dashboard. How do you systematically investigate it?',
            a: `I approach data discrepancies as a bisection problem — the goal is to identify the exact layer where data diverged from what was expected.

Starting from the dashboard, I first verify the query the dashboard is running and confirm it is reading from the correct table and applying the correct filters. This eliminates dashboard misconfiguration as a cause.

Next I query the Gold table directly and compare it to the dashboard using the same definitions, filters, timezone, and grain. A difference points to the dashboard or serving path; matching totals alone do not prove either is correct.

Assuming the Gold data is wrong, I count rows and sum key metrics in the Silver layer for the same time period. If Silver matches what Gold should be, the aggregation logic transforming Silver to Gold has a bug. If Silver also shows wrong numbers, I go to Bronze.

Comparing Bronze to Silver usually reveals the transformation that introduced the problem: a filter that incorrectly excluded valid records, a join that introduced duplicates, a NULL handling rule that dropped records it should not have.

If Bronze also shows wrong numbers, I check the landing zone and the source system directly for the same snapshot and time window. Compare identifiers and relevant values as well as totals: equal counts alone cannot prove ingestion is correct. A mismatch helps narrow the investigation, but timing, corrections, and incomplete snapshots must also be considered.

This systematic approach narrows the search. Finding the affected layer may take 15–20 minutes in a simple case or longer in a complex incident; there is no universal time guarantee.`,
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
            q: 'Scheduling a downstream pipeline by a fixed time gap instead of an explicit dependency on the upstream job finishing',
            a: 'The Error Library shows a Bronze processing job that may start before ingestion finishes. In Airflow, declare an actual dependency such as ingest >> bronze; trigger_rule="all_success" checks the declared upstream tasks but does not create that dependency. Check input completeness as well as task success instead of relying on a fixed time gap.',
          },
          {
            q: 'Using an INNER JOIN in a Silver transformation where rows without a match should still be kept',
            a: 'This lesson\'s Error Library shows a Silver row-count validation catching exactly this — a join to a dimension table with an unmatched key silently drops the row entirely. Part 05\'s Silver rules describe joining with reference data as enrichment, not filtering; use LEFT JOIN when a missing match shouldn\'t remove the row.',
          },
          {
            q: 'Joining to a table that can have multiple rows per key without deduplicating or aggregating it first',
            a: 'The Error Library shows an order-grain input to Gold appearing 2.3× on average when an order joins to several promotions. Aggregate according to the business rule or preserve the many-to-many relationship in a bridge. STRING_AGG, MAX, or ROW_NUMBER can be appropriate for a defined rule, but choosing one arbitrarily can discard valid promotions.',
          },
          {
            q: 'Assuming a pipeline\'s runtime stays constant as data volume grows, with no schedule buffer',
            a: 'This lesson\'s Error Library shows an SLA breach from exactly this assumption — a pipeline that used to finish comfortably before 6 AM starts finishing at 8:47 AM once volume grew. Profile which step scales worst, and schedule pipelines with a buffer rather than assuming yesterday\'s runtime holds forever.',
          },
          {
            q: 'Letting two runs of the same scheduled pipeline execute concurrently against the same partition',
            a: 'This lesson\'s Error Library shows a locked-partition error when a previous run is still writing. Limit concurrency or coordinate writes, and queue and reconcile every required interval. A "latest only" or "skip if running" policy can omit intervals, so use it only when the data contract explicitly permits skipping them.',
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
            error: `FileNotFoundError: No files found matching pattern: /raw/orders/2026-03-17/*.parquet`,
            cause: 'The Bronze processing task may have run before ingestion finished, or the path, date layout, or format may be wrong. The FreshCart landing example uses /raw/orders/2026/03/17/20/ and JSON files, while this error searches a differently structured date path for Parquet.',
            fix: 'Check the source manifest, date partition, file format, and expected pattern first. Declare the actual orchestration dependency, for example ingest >> bronze in an Airflow DAG, and verify input completeness before processing. trigger_rule="all_success" checks the declared upstream tasks; it does not create a dependency by itself.',
          },
          {
            error: `Row count validation failed: Silver orders expected ~520000 rows for 2026-03-15, got 312847`,
            cause: 'A significant portion of rows from Bronze were dropped during the Silver transformation. Common causes: a filter condition is too aggressive, a JOIN with a dimension table is dropping rows where the join key has no match (inner join instead of left join), or a new value appeared in a column that a CASE statement does not handle, producing NULL and causing a NOT NULL constraint failure.',
            fix: 'Run the Silver transformation query with the filter and join conditions removed one by one to identify which one is responsible for the row drop. Check the dimension table for missing join keys. If the root cause is a new category value not handled in a CASE statement, add it to the transformation and backfill the affected partition.',
          },
          {
            error: `Duplicate rows detected in order-grain input to Gold daily_order_metrics: order_id appears 2.3x on average`,
            cause: 'A JOIN in the Silver-to-Gold transformation is producing fan-out — the right-side table of the join has multiple rows per join key, multiplying rows in the result. This commonly happens when joining orders to a promotions or tags table where one order can have multiple promotions applied.',
            fix: 'Check uniqueness at the order-grain input before aggregating daily_order_metrics, whose grain is restaurant and day. Aggregate promotions according to the metric definition or preserve the relationship in a bridge. STRING_AGG for tags, MAX for a discount, or ROW_NUMBER for a selected record is suitable only when the business rule permits it; an arbitrary choice can lose legitimate promotions.',
          },
          {
            error: `Pipeline SLA breach: daily_order_metrics Gold table was not refreshed by 06:00 AM SLA (completed at 08:47 AM)`,
            cause: 'The pipeline ran longer than expected. Common causes: data volume grew and processing time scaled non-linearly; an upstream pipeline ran late and pushed the entire chain past the SLA; a slow query in the transformation layer due to a missing partition filter causing a full table scan; or a resource contention issue (the pipeline ran during peak warehouse load).',
            fix: 'Profile which step in the pipeline consumed the most time. Check whether partition pruning is working in the transformation queries (look at the query execution plan for full scans). Add a buffer to the schedule — if the pipeline normally takes 90 minutes, schedule it to start at 3 AM, not 4:30 AM. Consider adding incremental processing to the slowest transformation step.',
          },
          {
            error: `DataLakeException: Cannot overwrite partition date=2026-03-17 — partition is locked by another writer`,
            cause: 'Two pipeline runs are attempting to write to the same partition simultaneously. This happens when a scheduled pipeline is still running from the previous trigger when the next trigger fires — typically because data volume increased and the pipeline now takes longer than its schedule interval.',
            fix: 'Add concurrency protection: limit concurrent runs or coordinate writes to the same partition. Queue and reconcile every required interval; a "latest only" or skip policy may omit intervals and should be used only when the data contract permits it. For the immediate issue, wait for the running pipeline to complete, then verify partition consistency and schedule any required backfill.',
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
            }}>
              {item.error}
            </div>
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

      <DEWorkshop title="Find the first boundary that loses an order"
        objective="Locate a data discrepancy by reconciling identifiers and totals at each pipeline boundary."
        prerequisites="What is Data Engineering? Understand source systems, records and consumers.">
        <p>The operations team sees 180 orders, while the application reports 200. Re-running every task risks duplicating data and destroys useful evidence. Begin by fixing the comparison interval, timezone and record grain. Compare order IDs, not just row counts.</p>
        <WorkshopCode>{`Boundary             Rows   Distinct order IDs   Paid amount
Source snapshot       200          200              10000
Landing manifest      200          200              10000
Cleaned orders        180          180               9000
Published daily mart    1          n/a               9000`}</WorkshopCode>
        <p>The first divergence is between landing and cleaning. Inspect rejected records and transformation predicates there. If the cleaning stage deliberately quarantines 20 malformed records, 200 = 180 accepted + 20 quarantined is a useful accounting identity. If those records are legitimate, the rule needs correction before replay.</p>
        <h3>Try it: reconcile order IDs</h3>
        <p>This small, fictional fixture isolates the boundary check. Run it in SQLite or PostgreSQL;
          the missing ID should be 102. In a real incident, filter both sides to the same snapshot,
          time window and grain before comparing, and investigate duplicates separately.</p>
        <WorkshopCode>{`WITH landing(order_id) AS (VALUES (101), (102), (103)),
     cleaned(order_id) AS (VALUES (101), (103))
SELECT landing.order_id
FROM landing
WHERE NOT EXISTS (
  SELECT 1 FROM cleaned
  WHERE cleaned.order_id = landing.order_id
)
ORDER BY landing.order_id;
-- Expected: 102`}</WorkshopCode>
        <h3>Practice: counts can agree while money is wrong</h3>
        <p>A join adds promotions to orders. One order has two promotions, and another order has no match. An inner join duplicates the first order and drops the second, leaving the same total row count. Explain which two checks catch this when a row-count-only check passes.</p>
        <WorkshopAnswer>
          <p>Check uniqueness at the declared order grain and reconcile the set of order IDs against the input. Also compare paid amounts using the same metric definition. Preserve a legitimate many-to-many relationship in a bridge table or aggregate promotions to one row per order before joining; arbitrarily keeping one promotion can lose valid information.</p>
          <p>For a repair, persist the input manifest, transformation version, rejected IDs and affected dates. Replay only the affected interval into staging, reconcile it, then publish atomically. Retain raw inputs according to an explicit retention and deletion policy rather than indefinitely.</p>
        </WorkshopAnswer>
        <p>Architecture note: a small warehouse-first pipeline may use source → staging → mart without a separate landing zone or three lake layers. The invariant is traceability and correct publication, not a mandatory number of layers.</p>
        <p>Related tutorial: <a href="/learn/data-engineering/idempotency-atomicity">Idempotency and restartability</a>.</p>
      </DEWorkshop>

      <Para>
        Orchestration references:
        {' '}<a href="https://airflow.apache.org/docs/apache-airflow/stable/tutorial/fundamentals.html">Airflow task dependencies</a>
        {' '}and <a href="https://airflow.apache.org/docs/apache-airflow-providers-standard/stable/_api/airflow/providers/standard/operators/latest_only/index.html">LatestOnlyOperator</a>.
      </Para>

      <KeyTakeaways items={[
        'The example follows Source → Landing → Bronze → Silver → Gold → Consumer. Other architectures combine or omit layers; define and reconcile every actual boundary.',
        'Some source systems run operational workloads; others publish data for analysis. Capture only approved data while respecting each source’s access rules and workload limits.',
        'Preserve raw data for a documented replay window. Retention, deletion, backup and access policies determine how long it remains available.',
        'In the illustrated medallion pattern, Bronze retains raw or minimally transformed data, Silver validates data at a declared grain, and Gold shapes it for consumers. Contracts and retention vary.',
        'Columnar storage such as Parquet can support column pruning and compression. A 10–100× comparison is illustrative, not guaranteed; indexes, query plans, resources, and workload matter.',
        'Batch and streaming have different freshness, reliability, recovery, and cost trade-offs. Choose for the workload rather than assuming a universal one-hour threshold or price difference.',
        'Medallion is one useful architecture pattern. Warehouse-first and other designs are also valid; choose layers for workload, ownership and recovery requirements.',
        'Investigate discrepancies across actual boundaries, comparing the same grain, time window, identifiers, and totals. Four queries or 15–20 minutes may be possible in an illustrative case, not guaranteed.',
        'The fictional FreshCart order can touch around eight systems, reaching the dashboard refresh about 9 hours 45 minutes after placement and the manager about 12 hours 45 minutes after placement. Ownership can span teams.',
        'Serving depends on consumer needs: analysts may query aggregates or detailed records, model teams may use historical features or online stores, and applications may consume reverse ETL outputs.',
      ]} />


      {/* ── Next Module CTA ──────────────────────────────────────────────── */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '24px', marginTop: 40 }}>
        <p style={{ fontSize: 10, color: 'var(--muted)', letterSpacing: '.12em', textTransform: 'uppercase', fontFamily: 'var(--font-mono)', fontWeight: 700, margin: '0 0 10px' }}>
          What comes next
        </p>
        <p style={{ fontSize: 15, color: 'var(--text)', lineHeight: 1.85, margin: '0 0 20px' }}>
          Lesson 04 maps the entire DE tool ecosystem — ingestion, storage, processing, orchestration, and serving — so every tool you encounter has a context before you study any one of them.
        </p>
        <Link href="/learn/data-engineering/de-ecosystem" style={{ background: '#00e676', color: '#000', padding: '11px 24px', borderRadius: 7, fontWeight: 700, fontSize: 13, textDecoration: 'none', display: 'inline-block' }}>
          Lesson 04 → The Data Engineering Ecosystem
        </Link>
      </div>
    </LearnLayout>
  )
}
