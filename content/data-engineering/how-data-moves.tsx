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

8:14:33 PM  → PostgreSQL writes the row to its Write-Ahead Log (WAL)
               — used for recovery and, when configured, CDC;
                 retention is managed separately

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
               Reads bronze Parquet files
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
          That is one possible journey from an order to a dashboard. The components, timing,
          and ownership are illustrative, not a requirement for every platform.
        </Para>
      </section>

      <Divider />

      {/* ── Part 02 — Source Systems ─────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 02 — Where Data Is Born" />
        <SectionTitle>Source Systems — Where Every Data Journey Begins</SectionTitle>

        <Para>
          A source system is any system that creates data as a byproduct of doing its primary
          job. Source systems are not built to make data available for analysis — they are
          built to run the business. Data availability for analytics is a side effect that
          data engineers must deliberately capture.
        </Para>

        <Para>
          Understanding source systems is the first thing a data engineer does when joining
          a company or starting a new project. You cannot build a pipeline to move data
          without knowing exactly what you are moving, where it lives, how it is structured,
          and how it changes over time.
        </Para>

        <SubTitle>The six types of source systems</SubTitle>

        {[
          {
            type: 'Operational Databases (OLTP)',
            color: '#00e676',
            examples: 'PostgreSQL, MySQL, SQL Server, Oracle',
            what: `Application databases can store orders, accounts, inventory, and payments. Their capacity, storage layout, transaction guarantees, and history vary. Analytical queries can compete with operational traffic, so assess access and workload before reading a production database.`,
            characteristics: 'Operational workload · Updates possible · History and access depend on design',
          },
          {
            type: 'Event Streams',
            color: '#7b61ff',
            examples: 'Apache Kafka, AWS Kinesis, Azure Event Hubs',
            what: `Applications may publish events such as clicks or payments to a broker. Multiple consumers can process them independently, depending on the system. Ordering, retention, duplicates, replay, and loss behavior depend on the broker and configuration; do not assume a global order or infinite history.`,
            characteristics: 'Event delivery · Configured retention · Ordering and replay depend on the system',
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
            what: `SaaS applications expose their data through REST APIs. Data engineers write ingestion code that calls these APIs, handles authentication (OAuth, API keys), manages pagination (APIs return data in pages of 100–1000 records), respects rate limits (maximum N calls per minute), and checkpoints progress so a failure does not require restarting from the beginning.`,
            characteristics: 'Paginated · Rate-limited · Authenticated · JSON responses · Sometimes incomplete (not all data is exposed)',
          },
          {
            type: 'Log Files',
            color: '#4285f4',
            examples: 'Application logs, web server logs, database query logs, security audit logs',
            what: `Every running application emits logs — text lines recording what happened at what time. Web server logs record every HTTP request. Application logs record errors, warnings, and debug information. These logs are a rich source of data about system behaviour and user activity. Parsing log files requires handling inconsistent formats, high volume, and the challenge that log schemas change whenever developers change log statements.`,
            characteristics: 'Unstructured text · Very high volume · Schema changes frequently · Append-only · Time-ordered',
          },
          {
            type: 'IoT and Sensor Data',
            color: '#ff4757',
            examples: 'GPS trackers, temperature sensors, payment terminals, smart meters',
            what: `Devices can produce periodic or continuous observations. The volume and required processing latency depend on the use case. Device outages, late events, clock differences, and privacy requirements need explicit handling.`,
            characteristics: 'Periodic or continuous · Device identity · Late or out-of-order delivery possible',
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
          <strong>Teams may work with multiple source systems.</strong> A database, SaaS API,
          vendor file, or event stream can each have different access rules, formats, and
          failure modes. Identify which sources are actually needed before building ingestion.
        </Callout>
      </section>

      <Divider />

      {/* ── Part 03 — Ingestion ──────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 03 — Moving Data Into the Platform" />
        <SectionTitle>Ingestion — The First Engineering Problem</SectionTitle>

        <Para>
          Ingestion is the act of reading data from a source system and writing it into the
          data platform. It sounds simple. In practice, it is where most data engineering
          complexity lives, because source systems were not designed to be read from by
          analytics pipelines. They were designed to serve applications. Ingestion is
          the process of extracting data without disrupting that primary purpose.
        </Para>

        <SubTitle>The two fundamental approaches to ingestion</SubTitle>

        <Para>
          Batch and streaming are useful ways to describe ingestion, and some systems combine
          them. Freshness matters, as do source capabilities, delivery guarantees, cost, and operations.
        </Para>

        <HighlightBox>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }}>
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
                <div style={{ marginBottom: 4 }}>✓ Can process bounded intervals</div>
                <div style={{ marginBottom: 4 }}>✓ Replay may be straightforward if inputs are retained</div>
                <div style={{ marginBottom: 4 }}>✗ Freshness depends on schedule and runtime</div>
                <div>✗ Large jobs need safe partial-failure recovery</div>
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
                Data is processed continuously or in small intervals. End-to-end latency
                depends on the source, processing, delivery, and consumer.
              </div>
              <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.7 }}>
                <div style={{ marginBottom: 4 }}>✓ Can support low-latency consumers</div>
                <div style={{ marginBottom: 4 }}>✓ Can process continuous sources</div>
                <div style={{ marginBottom: 4 }}>✗ Requires handling failures and delivery semantics</div>
                <div>✗ Cost and complexity depend on the implementation</div>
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
          A full load reads a source snapshot and replaces the previous destination version.
          It can be suitable when the read and replacement costs are acceptable. Avoid exposing
          an empty or partially loaded table: load and validate a staging version, then publish
          it atomically where the destination supports that operation. Source snapshot consistency
          and publication determine whether the copy actually matches the intended source state.
        </Para>

        <Para>
          Incremental loading can reduce repeated reads by selecting changes since a checkpoint.
          Its correctness depends on source behavior. An increasing ID can identify new rows
          but not changes to or deletions of older rows. A timestamp needs a defined precision,
          tie and late-arrival strategy; hard deletes need a separate signal or reconciliation.
          CDC can capture supported changes when the source and connector are configured for it.
        </Para>

        <CodeBox label="Ingestion design questions">{`1. What freshness and completeness does the consumer need?
2. Can the source support snapshots, change timestamps, or CDC?
3. How are updates, deletes, timestamp ties, and late changes detected?
4. What source retention and replay window are available?
5. How will retries, checkpoints, and publication avoid duplicates or gaps?
6. What do measured full-load and incremental costs look like?`}</CodeBox>
        <Output>{`Fictional FreshCart example:
  Consumer: hourly operations report
  Candidate: scheduled incremental extraction
  Before implementation: verify update timestamps, tie handling,
  delete detection, source retention, and replay with the source owner.`}</Output>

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
          The landing zone is the first destination inside the data platform. It is a
          temporary holding area — data arrives here exactly as it came from the source,
          with no transformation, no cleaning, no schema enforcement. Its only job is to
          accept everything that arrives and hold it until the next processing stage
          picks it up.
        </Para>

        <Para>
          Think of it like the receiving dock of a warehouse. Every delivery arrives here
          first, regardless of what it is or what condition it is in. Nothing is
          unpacked or inspected at the dock — it is just logged and stored temporarily.
          Processing happens later, in a different area.
        </Para>

        <SubTitle>Why the landing zone exists</SubTitle>

        <Para>
          The landing zone serves a critical purpose that beginners often do not appreciate
          until they have worked without one: it decouples ingestion from processing.
        </Para>

        <Para>
          Without a landing zone, the ingestion pipeline writes directly to the
          processing layer. If the processing logic has a bug, the pipeline must be
          stopped, the bug fixed, and all the data re-ingested from the source.
          If a source does not retain history, a failed extraction may be impossible to
          reconstruct. Confirm source retention and recovery options before choosing a
          replay strategy.
        </Para>

        <Para>
          A landing zone can support replay when the required files and metadata are still
          retained and accessible. Define retention, deletion, access-control, and recovery
          policies explicitly; a landing zone does not preserve data permanently by itself.
        </Para>

        <CodeBox label="Landing zone file organisation — real folder structure">{`Landing zone: Azure Data Lake Storage (ADLS Gen2)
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
  ✓ Store in original format — do not transform at this stage
  ✓ Add metadata: source name, ingestion timestamp, pipeline run ID
  ✓ Set retention and deletion from documented requirements`}</CodeBox>
      </section>

      <Divider />

      {/* ── Part 05 — The Medallion Architecture ────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 05 — The Three Layers" />
        <SectionTitle>Bronze, Silver, Gold — The Medallion Architecture</SectionTitle>

        <Para>
          Once data has landed in the platform, it moves through a series of processing
          layers. One way to organise them is the <strong>Medallion Architecture</strong>,
          named for its Bronze, Silver, and Gold tiers. It is a useful pattern, not a requirement.
        </Para>

        <Para>
          The key insight behind the Medallion Architecture is this: each layer has a
          clearly defined purpose and a clearly defined quality level. Data gets cleaner,
          more structured, and more business-specific as it moves from Bronze to Gold.
          Teams must define the actual contracts, grain, ownership, and retention for each layer.
          See <a href="https://docs.databricks.com/aws/en/lakehouse/medallion">Databricks' description of the pattern</a>.
        </Para>

        {[
          {
            layer: 'Bronze',
            color: '#cd7f32',
            subtitle: 'Raw data — exactly as it arrived',
            purpose: `Bronze commonly preserves source-fidelity data and ingestion metadata for the approved replay and audit window. A team may retain original files, create a queryable representation, or both. Converting formats is a transformation and is not necessarily byte-for-byte preservation.

Bronze may contain duplicates, nulls, or inconsistencies. Track what was received, apply appropriate access controls, and enforce documented retention and deletion policies.`,
            rules: [
              'Retain Bronze for the documented replay window, subject to deletion and retention policies',
              'Add ingestion metadata: source, pipeline run ID, ingested_at timestamp',
              'Choose a format and partitioning strategy based on the workload',
              'Do not apply business logic — store what arrived, not what you think it should be',
            ],
            example: 'Bronze orders table: contains all raw order records including duplicates, orders with NULL customer IDs, orders from test accounts, cancelled orders — everything. 500M rows.',
          },
          {
            layer: 'Silver',
            color: '#aaa9ad',
            subtitle: 'Cleaned and conformed data',
            purpose: `Silver can apply defined validation and conforming transformations: identify duplicates, standardise types, flag or handle nulls according to the contract, quarantine invalid records, and enrich data with reference tables.

Declare the grain of each table: it could represent an event, an entity's current state, or historical versions. Validate that grain and reconcile accepted and rejected records; a layer name alone does not guarantee correctness.`,
            rules: [
              'Declare and test the grain and uniqueness rules',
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
              'Choose the grain and aggregation for the consumer',
              'Denormalise only when useful and correct for the workload',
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
                                    │ Governed retention    │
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
          Columnar storage can help analytical workloads, but execution plans, indexing, caching,
          distribution, hardware, and workload also affect performance. Benchmark the actual query.
        </Para>

        <HighlightBox>
          <SubSubTitle>Row storage vs columnar storage</SubSubTitle>
          <Para>
            In a regular row-oriented database, all the values for one row are stored together
            on disk. Reading a row is fast. But analytical queries typically need to scan one
            or two columns across millions of rows — like summing the <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>order_amount</code> column
            across 100 million orders. A row-oriented scan may read blocks containing other
            columns; an appropriate index or different plan can change the work required.
          </Para>
          <CodeBox label="Row storage vs columnar storage — how data is laid out on disk">{`ROW-ORIENTED STORAGE (PostgreSQL, MySQL):
  Disk block 1: [order_id=1, customer="Emily", city="New York", amount=380, status="delivered"]
  Disk block 2: [order_id=2, customer="Marcus", city="Seattle", amount=220, status="cancelled"]
  Disk block 3: [order_id=3, customer="Sofia", city="Austin", amount=540, status="delivered"]

  Query: SELECT SUM(amount) FROM orders
  A table scan reads row-oriented blocks; indexes may alter the plan

COLUMNAR STORAGE (Snowflake, BigQuery, Redshift):
  Column "order_id":  [1, 2, 3, 4, 5, 6, 7, 8 ...]
  Column "customer":  ["Emily", "Marcus", "Sofia" ...]
  Column "city":      ["New York", "Seattle", "Austin" ...]
  Column "amount":    [380, 220, 540, 180, 760, 320, 450, 290 ...]
  Column "status":    ["delivered", "cancelled", "delivered" ...]

  Query: SELECT SUM(amount) FROM orders
  A column scan can avoid reading unrelated columns
  Bonus: similar values in a column compress extremely well
         [380, 380, 380, 380] → stored as "380 × 4"
         → further reduces storage and read time`}</CodeBox>
          <Para>
            The diagram is conceptual, not a performance benchmark. Projection, filters,
            indexes, and the engine's execution plan determine which data must be read.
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
            need: 'Pre-aggregated Gold tables with clear names, stable schemas, and fast query performance. Analysts write SQL but prefer not to write complex multi-table joins every time.',
            what: 'DE builds well-structured Gold tables and optimises them for the most common query patterns.',
          },
          {
            consumer: 'Data Scientists',
            tool: 'Python notebooks (Databricks, Jupyter), Spark',
            need: 'Access to Silver layer data for model training — they need individual records, not pre-aggregated summaries. They also need feature tables: pre-computed signals about customers, products, or events.',
            what: 'DE builds feature pipelines that produce training datasets and feature stores on a regular schedule.',
          },
          {
            consumer: 'ML Engineers',
            tool: 'Feature stores, real-time inference APIs',
            need: 'Low-latency access to the same features used during model training, but served in real time during prediction — within milliseconds.',
            what: 'DE builds and maintains feature stores that serve pre-computed features with sub-second latency.',
          },
          {
            consumer: 'Business Teams',
            tool: 'Email reports, scheduled exports, ad-hoc CSV downloads',
            need: 'Scheduled reports delivered to their inbox, or self-service access to filtered data exports. They do not write SQL.',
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
          The earlier example uses scheduled batches. The same logical layers can also be fed
          by streaming pipelines; batch and streaming are processing choices, not mandatory
          architecture layers.
        </Para>

        <Para>
          Both paths often exist simultaneously at the same company, serving different
          consumers with different freshness requirements.
        </Para>

        <CodeBox label="Batch path vs streaming path — same source, different destinations">{`SOURCE: FreshCart order events

BATCH PATH (runs every hour):
  Kafka → S3 landing zone → Bronze (Parquet) → Silver (cleaned) → Gold (aggregated)
  Latency: depends on schedule, processing, and publication
  Consumers: Business dashboards, weekly reports, model training
  Cost and complexity: depend on the workload and implementation

STREAMING PATH (one possible design):
  Kafka → Stream processor (Flink/Spark Streaming) → Real-time store (Redis/DynamoDB)
  Latency: depends on end-to-end processing and serving
  Consumers: Live order tracking, fraud detection, real-time driver dispatch
  Considerations: state, late events, recovery, delivery semantics, backpressure

DECISION RULE:
  "Does a bad decision made on 1-hour-old data cost more
   than the cost and complexity of a streaming pipeline?"
  If YES → streaming
  If NO  → batch`}</CodeBox>
        <Callout type="tip">
          <strong>Start with the decision.</strong> Define acceptable end-to-end freshness,
          correctness, recovery, and cost, then compare designs. Streaming does not automatically
          guarantee low latency or exactly-once effects.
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
          one possible platform from source to consumer. Real systems can combine, rename,
          or omit these layers.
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
│     Governed retention · Source metadata                       │
└──────────────────────────┬──────────────────────────────────────┘
                           │ cleaning + conforming (dbt / Spark)
                           ▼
┌─────────────────────────────────────────────────────────────────┐
│                     SILVER LAYER                                │
│    Deduplicated · Validated · Standardised · Business rules    │
│    Defined grain · Joined with reference data                  │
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
          This is a teaching diagram, not a universal blueprint. Ask each team to document
          its actual boundaries, owners, contracts, and recovery procedures.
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
            right: 'Some teams separate landing and Bronze for different access or processing needs; others combine them. Define what each stores and how it is protected rather than requiring both by name.',
          },
          {
            wrong: '"Streaming is strictly better than batch, since it\'s more real-time"',
            right: 'Choose based on required freshness, correctness, source capabilities, operating cost, and recovery. Neither approach is always superior.',
          },
          {
            wrong: '"Gold tables are just Bronze data with some aggregation on top"',
            right: 'Gold should reflect verified business definitions and appropriate quality controls. Whether those checks occur in a separate Silver layer depends on the system.',
          },
          {
            wrong: '"Once Silver is built and stable, Bronze can be deleted to save storage cost"',
            right: 'Keep sufficient approved history for replay and audit, but do not retain data indefinitely by default. Apply documented retention, access, and deletion policies.',
          },
          {
            wrong: '"A data discrepancy on a dashboard almost always means the source system has bad data"',
            right: 'Part 10\'s Real World walkthrough and Interview Prep Q5 both model the opposite assumption: bisect the pipeline layer by layer without presuming where the bug is. In the worked example, the actual cause was a Silver-layer filter bug, not bad source data at all — assuming the source is guilty first wastes the exact time the bisection method is designed to save.',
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
            Fictional scenario — Food Delivery Company · Monday Morning
          </div>

          <Para>
            It is 9:30 AM. The Head of Growth opens the weekly GMV dashboard and immediately
            sends a Slack message to the data team: "Weekend GMV looks 18% lower than last
            weekend. Is this real or a data issue?" You are the on-call data engineer.
          </Para>

          <SubSubTitle>Step 1 — Check the Gold layer</SubSubTitle>
          <Para>
            You query the Gold <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>daily_order_metrics</code> table.
            Saturday shows $380,000. Last Saturday showed $460,000. The drop is there. But
            is it a business change or a pipeline problem? This comparison alone does not identify
            missing orders.
          </Para>

          <SubSubTitle>Step 2 — Check the Silver layer</SubSubTitle>
          <Para>
            You count rows in the Silver <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>orders_cleaned</code> table
            for Saturday. You find 420,000 orders, lower than the typical 520,000. First confirm
            the same time interval, timezone, grain, and filters before comparing layers.
          </Para>

          <SubSubTitle>Step 3 — Check the Bronze layer</SubSubTitle>
          <Para>
            You count rows in the Bronze <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>orders_raw</code> table
            for the same interval. There are 520,000 rows, but a count alone cannot identify
            which orders are missing or whether duplicates explain the difference. Compare
            distinct order IDs and investigate the rejected records.
          </Para>

          <SubSubTitle>Step 4 — Find the transformation bug</SubSubTitle>
          <Para>
            You look at the dbt model that transforms Bronze to Silver. You find a filter:
            <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}> WHERE order_status != 'test'</code>.
            You check the Bronze data for Saturday — in this scenario, 100,000 distinct orders have
            <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}> order_status = 'test'</code>.
            Last week it was 2,000. The engineering team deployed a change on Friday that
            accidentally tagged all restaurant-side orders as 'test'. 100,000 real orders
            were silently excluded from Silver and never made it to Gold.
          </Para>

          <SubSubTitle>The resolution</SubSubTitle>
          <Para>
            You raise an incident, notify the Head of Growth that it is a data issue (not a
            business issue), coordinate with the engineering team to fix the status tagging
            bug in production, then backfill the Silver and Gold layers for Saturday and
            Sunday once the source data is corrected. Total resolution time: 3 hours.
          </Para>

          <Para>
            This is why understanding the layers matters. Without knowing the architecture,
            you cannot systematically trace where data was lost. With it, you bisect the
            problem in four queries instead of spending hours guessing.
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
            a: `One possible design extracts a consistent snapshot or configured changes from an operational database into a restricted landing area. A transformation validates and shapes the records, then publishes metrics for the dashboard. Teams may use Bronze, Silver, and Gold layers, but other designs are valid.

Define the source contract, update and delete behavior, retention, output grain, freshness target, and failure recovery. An orchestrator can coordinate dependencies and alerts, but correctness and completeness must be checked explicitly.`,
          },
          {
            q: 'Q2. Why do we need a Bronze layer if we already have the data in the landing zone?',
            a: `A team may separate landing from Bronze to isolate original source files from a queryable representation with ingestion metadata. It may also combine the two. Format conversion can change representation, so preserve original files when the contract requires byte-level fidelity.

Partition pruning and columnar reads depend on the layout, query, and engine. Measure the effect rather than assuming a fixed speedup, and define retention and access for both areas.`,
          },
          {
            q: 'Q3. When would you choose streaming ingestion over batch ingestion?',
            a: `I would choose streaming when there is a concrete business requirement that depends on data being available within seconds to a few minutes — not based on a general preference for "real-time."

Possible use cases include live dispatch or monitoring, while a daily financial report may be served by a batch. Define the actual freshness and correctness requirements for each consumer. Compare end-to-end latency, recovery, late events, source constraints, and operating cost; streaming does not automatically imply a particular delivery guarantee.`,
          },
          {
            q: 'Q4. What is the difference between the Silver and Gold layers in the Medallion Architecture?',
            a: `Silver commonly provides validated, conformed data; Gold commonly shapes data for specific consumers and business questions. A Silver table might represent individual events, current entities, or historical versions. A Gold table might contain daily restaurant metrics or detailed records needed by a consumer.

Define and test each table's grain and business rules. Layer names alone do not guarantee quality, and new requirements may require changes upstream.`,
          },
          {
            q: 'Q5. A data discrepancy is found in a dashboard. How do you systematically investigate it?',
            a: `I approach data discrepancies as a bisection problem — the goal is to identify the exact layer where data diverged from what was expected.

Starting from the dashboard, I first verify the query the dashboard is running and confirm it is reading from the correct table and applying the correct filters. This eliminates dashboard misconfiguration as a cause.

Next I query the Gold table directly and compare to what the dashboard shows. If they match, the dashboard is fine — the issue is in the Gold data. If they differ, the issue is the dashboard query.

Assuming the Gold data is wrong, I count rows and sum key metrics in the Silver layer for the same time period. If Silver matches what Gold should be, the aggregation logic transforming Silver to Gold has a bug. If Silver also shows wrong numbers, I go to Bronze.

Comparing Bronze to Silver usually reveals the transformation that introduced the problem: a filter that incorrectly excluded valid records, a join that introduced duplicates, a NULL handling rule that dropped records it should not have.

If Bronze also shows wrong numbers, I check the landing zone and the source system directly. If the source matches the landing zone, the ingestion is correct and the source itself has the issue. If the source differs from the landing zone, the ingestion pipeline introduced the problem.

Compare the same interval, timezone, grain, and metric definitions at each boundary, including rejected IDs and duplicate checks. Record evidence and communicate uncertainty; investigation time depends on the system and incident.`,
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
            a: 'This lesson\'s Error Library shows the exact failure — a Bronze processing job starts before ingestion finishes writing files, and gets a FileNotFoundError. Configure the orchestrator so the downstream task depends on the upstream task\'s success (in Airflow, trigger_rule="all_success"), never on a time gap that assumes the upstream job always finishes within it.',
          },
          {
            q: 'Using an INNER JOIN in a Silver transformation where rows without a match should still be kept',
            a: 'This lesson\'s Error Library shows a Silver row-count validation catching exactly this — a join to a dimension table with an unmatched key silently drops the row entirely. Part 05\'s Silver rules describe joining with reference data as enrichment, not filtering; use LEFT JOIN when a missing match shouldn\'t remove the row.',
          },
          {
            q: 'Joining to a table that can have multiple rows per key without deduplicating or aggregating it first',
            a: 'Joining orders to multiple promotions can multiply measures. Define the intended relationship and metric first: a bridge table or an appropriate aggregation may be needed. Arbitrarily choosing one promotion can lose valid information.',
          },
          {
            q: 'Assuming a pipeline\'s runtime stays constant as data volume grows, with no schedule buffer',
            a: 'This lesson\'s Error Library shows an SLA breach from exactly this assumption — a pipeline that used to finish comfortably before 6 AM starts finishing at 8:47 AM once volume grew. Profile which step scales worst, and schedule pipelines with a buffer rather than assuming yesterday\'s runtime holds forever.',
          },
          {
            q: 'Letting two runs of the same scheduled pipeline execute concurrently against the same partition',
            a: 'Coordinate writes to the same partition using the destination and orchestrator guarantees. Queue or explicitly recover missed intervals; skipping a run without a catch-up policy can lose data.',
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
            cause: 'The downstream processing pipeline (Bronze → Silver) ran before the upstream ingestion pipeline finished writing files to the landing zone. The orchestration has a timing dependency violation — two pipelines that should run sequentially are running in parallel or the schedule gap between them is too small.',
            fix: 'In your orchestration tool (Airflow/Prefect), add an explicit dependency: the Bronze processing task must not start until the ingestion task reports success. Never schedule dependent pipelines based on time gaps alone — always use task completion signals. If using Airflow: set trigger_rule="all_success" on the downstream task.',
          },
          {
            error: `Row count validation failed: Silver orders expected ~520000 rows for 2026-03-15, got 312847`,
            cause: 'A significant portion of rows from Bronze were dropped during the Silver transformation. Common causes: a filter condition is too aggressive, a JOIN with a dimension table is dropping rows where the join key has no match (inner join instead of left join), or a new value appeared in a column that a CASE statement does not handle, producing NULL and causing a NOT NULL constraint failure.',
            fix: 'Run the Silver transformation query with the filter and join conditions removed one by one to identify which one is responsible for the row drop. Check the dimension table for missing join keys. If the root cause is a new category value not handled in a CASE statement, add it to the transformation and backfill the affected partition.',
          },
          {
            error: `Duplicate rows detected in Gold table daily_order_metrics: order_id appears 2.3x on average`,
            cause: 'A JOIN in the Silver-to-Gold transformation is producing fan-out — the right-side table of the join has multiple rows per join key, multiplying rows in the result. This commonly happens when joining orders to a promotions or tags table where one order can have multiple promotions applied.',
            fix: 'Define the correct grain and business meaning before changing the join. Preserve legitimate many-to-many relationships in a bridge or aggregate with an agreed rule. Do not select MAX or an arbitrary row unless that matches the metric definition. Reconcile order IDs and totals.',
          },
          {
            error: `Pipeline SLA breach: daily_order_metrics Gold table was not refreshed by 06:00 AM SLA (completed at 08:47 AM)`,
            cause: 'The pipeline ran longer than expected. Common causes: data volume grew and processing time scaled non-linearly; an upstream pipeline ran late and pushed the entire chain past the SLA; a slow query in the transformation layer due to a missing partition filter causing a full table scan; or a resource contention issue (the pipeline ran during peak warehouse load).',
            fix: 'Profile which step in the pipeline consumed the most time. Check whether partition pruning is working in the transformation queries (look at the query execution plan for full scans). Add a buffer to the schedule — if the pipeline normally takes 90 minutes, schedule it to start at 3 AM, not 4:30 AM. Consider adding incremental processing to the slowest transformation step.',
          },
          {
            error: `DataLakeException: Cannot overwrite partition date=2026-03-17 — partition is locked by another writer`,
            cause: 'Two pipeline runs are attempting to write to the same partition simultaneously. This happens when a scheduled pipeline is still running from the previous trigger when the next trigger fires — typically because data volume increased and the pipeline now takes longer than its schedule interval.',
            fix: 'Coordinate writers using the destination and orchestrator capabilities. Queue or explicitly backfill affected intervals rather than silently skipping them. Verify the partition after the conflicting run completes.',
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
        <h3>Try a checkpoint boundary</h3>
        <p>
          Two records have the same source timestamp. The first was processed before the checkpoint;
          the second appeared later. Predict which records a strict timestamp filter returns.
        </p>
        <WorkshopCode language="python" expectedOutput={"strict_ids=[]\noverlap_ids=[1, 2]\nmerged_ids=[1, 2]"}>{`checkpoint = 10
source = [
    {"id": 1, "updated_at": 10, "value": "A"},
    {"id": 2, "updated_at": 10, "value": "B"},
]
strict = [row for row in source if row["updated_at"] > checkpoint]
overlap = [row for row in source if row["updated_at"] >= checkpoint]
destination = {1: "A"}
for row in overlap:
    destination[row["id"]] = row["value"]
print(f'strict_ids={[row["id"] for row in strict]}')
print(f'overlap_ids={[row["id"] for row in overlap]}')
print(f"merged_ids={sorted(destination)}")`}</WorkshopCode>
        <p>
          Re-reading the boundary and merging by stable ID recovers the tied record in this
          example. It does not detect hard deletes or changes older than the overlap window.
          Confirm the source's timestamp and retention guarantees, use version-aware merges where
          needed, and consider CDC or reconciliation for gaps.
        </p>
        <h3>Practice: counts can agree while money is wrong</h3>
        <p>A join adds promotions to orders. One order has two promotions, and another order has no match. An inner join duplicates the first order and drops the second, leaving the same total row count. Explain which two checks catch this when a row-count-only check passes.</p>
        <WorkshopAnswer>
          <p>Check uniqueness at the declared order grain and reconcile the set of order IDs against the input. Also compare paid amounts using the same metric definition. Preserve a legitimate many-to-many relationship in a bridge table or aggregate promotions to one row per order before joining; arbitrarily keeping one promotion can lose valid information.</p>
          <p>For a repair, persist the input manifest, transformation version, rejected IDs and affected dates. Replay only the affected interval into staging, reconcile it, then publish atomically. Retain raw inputs according to an explicit retention and deletion policy rather than indefinitely.</p>
        </WorkshopAnswer>
        <p>Architecture note: a small warehouse-first pipeline may use source → staging → mart without a separate landing zone or three lake layers. The invariant is traceability and correct publication, not a mandatory number of layers.</p>
        <p>Related tutorial: <a href="/learn/data-engineering/idempotency-atomicity">Idempotency and restartability</a>.</p>
      </DEWorkshop>

      <KeyTakeaways items={[
        'The example follows Source → Landing → Bronze → Silver → Gold → Consumer. Other architectures combine or omit layers; define and reconcile every actual boundary.',
        'Source systems are not built to serve analytics. They are built to run the business. The data engineer job is to capture data from them without disrupting their primary purpose.',
        'Preserve raw data for a documented replay window. Retention, deletion, backup and access policies determine how long it remains available.',
        'In a medallion pattern, Bronze, Silver, and Gold commonly represent increasing refinement. Define each table’s grain, contracts, and retention explicitly.',
        'Columnar storage can reduce reads for suitable queries; performance depends on the engine, layout, and workload.',
        'Compare batch and streaming against actual freshness, source, correctness, recovery, and cost requirements.',
        'Medallion is one useful architecture pattern. Warehouse-first and other designs are also valid; choose layers for workload, ownership and recovery requirements.',
        'Investigate discrepancies across boundaries using consistent intervals, grain, identifiers, and metric definitions.',
        'The FreshCart journey is fictional; actual systems, timing, and ownership vary.',
        'The serving layer is not just "put data in the warehouse." It means different things for different consumers: pre-aggregated Gold for analysts, Silver features for scientists, feature stores for ML engineers, reverse ETL for operational systems.',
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
