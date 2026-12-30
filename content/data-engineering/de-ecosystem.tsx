import type { Metadata } from 'next'
import { LearnLayout } from '@/components/content/LearnLayout'
import Link from 'next/link'
import { Callout } from '@/components/content/Callout'
import { KeyTakeaways } from '@/components/content/KeyTakeaways'
import { DEWorkshop, WorkshopCode, WorkshopAnswer } from '@/components/content/DEWorkshop'

export const metadata: Metadata = {
  title: 'The Data Engineering Ecosystem — Data Engineering | Chaduvuko',
  description:
    'A complete map of every tool category in data engineering — what each one solves, why so many exist, and how they all connect. The mental model that makes every job posting readable.',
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
  <div style={{ marginBottom: 24 }}>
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

// ── Page ────────────────────────────────────────────────────────────────────

export default function DEEcosystemModule() {
  return (
    <LearnLayout
      title="The Data Engineering Ecosystem — Map of All the Tools"
      description="Every tool category, what it solves, and how they all connect."
      section="Data Engineering — Lesson 04"
      readTime="50 min"
    >

      {/* ── Part 01 — Why So Many Tools ──────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 01 — The Overwhelming Question" />
        <SectionTitle>Why Are There So Many Tools?</SectionTitle>

        <Para>
          Open any data engineering job posting and you will see a list that looks like this:
          Spark, Kafka, Airflow, dbt, Snowflake, S3, Kubernetes, Terraform, Great Expectations,
          Delta Lake, Flink, Redshift, dbt Cloud, Airbyte, Fivetran, Databricks, Luigi, Prefect,
          Dagster, Iceberg. Twenty tools. Some postings list thirty.
        </Para>

        <Para>
          This is the single most overwhelming part of starting in data engineering. It looks
          like you need to learn everything before you can get a job. You do not. But you do
          need a mental model that makes sense of all of it — a map that tells you what
          category each tool belongs to and what problem it was built to solve.
        </Para>

        <Para>
          A map helps you identify the problems mentioned in job postings and relate unfamiliar
          products to tools you know. It does not replace hands-on experience: learning a new
          tool also means understanding its guarantees, operations, configuration and failure
          modes. Use the map to frame informed questions, then verify the product's documentation.
        </Para>

        <SubTitle>The key insight — tools change, problems do not</SubTitle>

        <Para>
          The data engineering tool landscape has changed over time. MapReduce introduced distributed batch execution, Hive added SQL
          interfaces and Spark provided another processing engine. These technologies can coexist;
          they are not a simple replacement chain. Databricks provides a broader platform. Formats like
          Delta Lake and Iceberg emerged. Some tools are deprecated or replaced, while others remain
          useful in particular environments; verify a tool's current support and fit instead of
          assuming every older technology is obsolete.
        </Para>

        <Para>
          But the underlying problems have not changed. Someone still needs to move data
          from sources to storage. Someone still needs to transform it. Someone still needs
          to schedule and monitor the pipelines. The problems are constant. Only the
          specific tools that solve them change.
        </Para>

        <HighlightBox>
          <div style={{
            fontSize: 15, fontWeight: 800, color: 'var(--text)',
            fontFamily: 'var(--font-display)', letterSpacing: '-0.3px',
            marginBottom: 12,
          }}>
            The hiring manager's real question
          </div>
          <Para>
            When a job posting lists "Spark, Kafka, Airflow" it is not asking "have you memorised
            these specific tools?" Some employers do require hands-on experience with named
            products, while others value transferable knowledge of distributed processing,
            event streaming and orchestration. Learn the categories, then build and honestly
            describe practical experience with the tools relevant to the role.
          </Para>
        </HighlightBox>

        <Callout type="info">
          <strong>What this lesson is and is not.</strong> This lesson gives you the complete
          map — every category, what it solves, which tools belong in it, and how categories
          connect. It is deliberately not a deep tutorial on any single tool. Each category
          gets its own dedicated module or track. Here you are building the mental architecture
          that makes everything else learnable.
        </Callout>
      </section>

      <Divider />

      {/* ── Part 02 — The Map ────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 02 — The Complete Map" />
        <SectionTitle>Eleven Common Categories. Most Tools Have a Home.</SectionTitle>

        <Para>
          Common data-platform tools can be grouped into eleven categories. Some tools
          span categories — Airflow is both an orchestrator and a scheduler, dbt is
          both a transformation tool and a testing framework. Infrastructure and platform
          tools may sit alongside this map rather than fit neatly into one category.
        </Para>

        <CodeBox label="Eleven common categories across the data flow">{`DATA FLOW DIRECTION →

  [1. Programming     ]   Python, SQL, Scala, Bash
  [Languages         ]   The foundation everything else is written in

  [2. Source          ]   PostgreSQL, MySQL, MongoDB, Kafka, REST APIs
  [Systems           ]   Where data is born — not built by DEs but understood by them

  [3. Ingestion       ]   Fivetran, Airbyte, ADF, AWS Glue, custom Python
  [Tools             ]   Move data from sources into the platform

  [4. Message Brokers ]   Apache Kafka, AWS Kinesis, Azure Event Hubs, Google Pub/Sub
  [& Queues          ]   Decouple producers and consumers for real-time data

  [5. Storage         ]   Amazon S3, Azure ADLS, Google GCS, HDFS (legacy)
  [Object Stores     ]   Cheap, scalable storage for raw and processed files

  [6. Table Formats   ]   Delta Lake, Apache Iceberg, Apache Hudi
  [& Data Lakes      ]   Table metadata and transactions with compatible engines

  [7. Data Warehouses ]   Snowflake, BigQuery, Redshift, Azure Synapse, ClickHouse
  [                  ]   Columnar SQL databases optimised for analytical queries

  [8. Processing      ]   Apache Spark, dbt, Pandas, Apache Flink, Trino, Presto
  [Engines           ]   Transform data — from single-machine to distributed at scale

  [9. Orchestration   ]   Apache Airflow, Prefect, Dagster, Luigi, AWS Step Functions
  [& Scheduling      ]   Schedule, sequence, monitor, and manage pipeline runs

  [10. Serving        ]   Power BI, Tableau, Metabase, FastAPI, GraphQL
  [& Consumption     ]   Deliver governed data to analysts and applications

  [11. Quality        ]   Great Expectations, dbt tests, Monte Carlo, Soda, custom SQL
  [& Observability   ]   Validate data correctness and monitor pipeline health
                        (a cross-cutting concern across the flow)`}</CodeBox>
      </section>

      <Divider />

      {/* ── Part 03 — Category Deep Dives ───────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 03 — Each Category Explained" />
        <SectionTitle>Every Category — What It Solves and Why It Exists</SectionTitle>

        {/* Category 1 */}
        <div style={{
          background: 'var(--surface)', border: '1px solid var(--border)',
          borderRadius: 12, overflow: 'hidden', marginBottom: 20,
        }}>
          <div style={{ height: 3, background: '#00e676', opacity: 0.8 }} />
          <div style={{ padding: '24px 28px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
              <div style={{
                width: 32, height: 32, borderRadius: 8, flexShrink: 0,
                background: 'rgba(0,230,118,0.12)', border: '1px solid rgba(0,230,118,0.3)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 13, fontWeight: 900, color: '#00e676',
                fontFamily: 'var(--font-mono)',
              }}>1</div>
              <div>
                <div style={{ fontSize: 16, fontWeight: 800, color: 'var(--text)', fontFamily: 'var(--font-display)' }}>
                  Programming Languages
                </div>
                <div style={{ fontSize: 12, color: 'var(--muted)', fontFamily: 'var(--font-mono)' }}>
                  Python · SQL · Scala · Bash
                </div>
              </div>
            </div>

            <Para>
              Programming languages are not tools in the same sense as Spark or Airflow —
              they are the medium in which everything else is written. But understanding
              why specific languages dominate data engineering is important, because
              language choice affects what you can build and how fast.
            </Para>

            <SubTitle>Python — the dominant language</SubTitle>
            <Para>
              Python is a common language in data engineering. It runs ingestion scripts,
              orchestration logic, data quality checks, transformation code, and API integrations.
              Python dominates because: it has the richest ecosystem of data libraries (Pandas,
              PySpark, SQLAlchemy, requests, Pydantic), it is readable enough that analysts and
              scientists can contribute pipeline code, and it is the same language data scientists
              use — reducing the translation layer between DE and DS teams.
            </Para>

            <SubTitle>SQL — the language of data</SubTitle>
            <Para>
              SQL is one of the most important languages in data engineering. Many dbt
              transformations are SQL, while supported platforms also allow Python models.
              Warehouses and many analyst tools use SQL, although not every analytical task
              or pipeline step does. Strong SQL can make engineers more productive; a precise
              3× productivity advantage is not established here. The SQL a data engineer needs
              goes far beyond SELECT and WHERE — window functions, CTEs, recursive queries,
              and warehouse-specific extensions are common tools.
            </Para>

            <SubTitle>Scala — for Spark performance</SubTitle>
            <Para>
              Apache Spark is written in Scala. Scala can avoid Python/JVM serialisation
              overhead for operations that execute in Python processes, such as Python UDFs.
              That does not mean every Scala job is faster: PySpark DataFrame and SQL operations
              can use the same Spark execution engine. Compare actual plans, data and runtimes.
              Teams often choose PySpark for productivity; companies processing at very high
              scale — including large technology and fintech teams — may use Scala where
              profiling or existing skills justify it.
            </Para>

            <SubTitle>Bash — the glue of the command line</SubTitle>
            <Para>
              Bash scripts can automate file operations, trigger pipeline runs, manage cron jobs,
              and monitor processes. Some teams use other shells or managed interfaces instead.
              The ability to chain Unix commands and write basic shell scripts is a practical
              skill where the team's environment supports them.
            </Para>

            <div style={{
              background: 'var(--bg2)', border: '1px solid var(--border)',
              borderRadius: 8, padding: '14px 18px', marginTop: 8,
            }}>
              <div style={{
                fontSize: 10, fontWeight: 700, color: '#00e676',
                fontFamily: 'var(--font-mono)', letterSpacing: '.12em',
                textTransform: 'uppercase', marginBottom: 6,
              }}>Priority for learning</div>
              <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.7 }}>
                SQL first — it is broadly useful across analytical data work.<br />
                Python second — pipelines, scripts, orchestration logic.<br />
                Bash third — automation and command-line productivity.<br />
                Scala — when your team, workload, or existing Spark code calls for it.
              </div>
            </div>
          </div>
        </div>

        {/* Category 2 */}
        <div style={{
          background: 'var(--surface)', border: '1px solid var(--border)',
          borderRadius: 12, overflow: 'hidden', marginBottom: 20,
        }}>
          <div style={{ height: 3, background: '#7b61ff', opacity: 0.8 }} />
          <div style={{ padding: '24px 28px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
              <div style={{
                width: 32, height: 32, borderRadius: 8, flexShrink: 0,
                background: 'rgba(123,97,255,0.12)', border: '1px solid rgba(123,97,255,0.3)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 13, fontWeight: 900, color: '#7b61ff',
                fontFamily: 'var(--font-mono)',
              }}>2</div>
              <div>
                <div style={{ fontSize: 16, fontWeight: 800, color: 'var(--text)', fontFamily: 'var(--font-display)' }}>
                  Source Systems
                </div>
                <div style={{ fontSize: 12, color: 'var(--muted)', fontFamily: 'var(--font-mono)' }}>
                  PostgreSQL · MySQL · MongoDB · Kafka · REST APIs · Files
                </div>
              </div>
            </div>

            <Para>
              Source systems provide data to a pipeline. Data engineers may build or operate
              some sources and consume others owned by different teams. Understand the source's
              contract before extracting from a production database, event stream or vendor API.
            </Para>

            <Para>
              The three properties of a source system that determine your ingestion approach:
            </Para>

            <CodeBox label="Source system analysis — three questions every DE asks">{`1. HOW IS DATA STRUCTURED?
   Relational (tables with foreign keys)  → SQL extraction, JOIN awareness
   Document (nested JSON objects)         → Flatten/explode nested fields
   Event stream (append-only log)         → Consumer group, offset tracking
   Files (CSV, JSON, XML, Parquet)        → Format parsing, schema detection

2. HOW DOES DATA CHANGE?
   Inserts only (event tables)     → Use a reliable cursor; account for late commits
   Updates in-place (user profiles) → CDC, full load, or reliable update watermark
   Deletes (e.g. data removal)     → CDC, tombstones, or reconciliation with source
   Batch exports (daily dump)      → Full load or file diff comparison

3. WHAT ARE THE ACCESS CONSTRAINTS?
   Direct DB access allowed        → JDBC connection, read replica
   API only                        → Rate limits, pagination, auth tokens
   Files via SFTP                  → Polling, file lock detection
   No historical data available    → Must start capture now, no backfill possible`}</CodeBox>

            <Callout type="warning">
              <strong>Protect the production workload.</strong> Analytical queries scanning
              millions of rows can consume resources needed by the live application. Prefer a
              suitable read replica, CDC stream, or scheduled export when isolation is needed.
              Direct queries may be acceptable when the system is designed for them and owners
              have approved resource limits, access, and monitoring. A watermark captures updates
              only if the source reliably changes that value; it usually cannot detect hard deletes
              without a separate mechanism. Late or tied watermark values also need careful handling.
            </Callout>
          </div>
        </div>

        {/* Category 3 */}
        <div style={{
          background: 'var(--surface)', border: '1px solid var(--border)',
          borderRadius: 12, overflow: 'hidden', marginBottom: 20,
        }}>
          <div style={{ height: 3, background: '#f97316', opacity: 0.8 }} />
          <div style={{ padding: '24px 28px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
              <div style={{
                width: 32, height: 32, borderRadius: 8, flexShrink: 0,
                background: 'rgba(249,115,22,0.12)', border: '1px solid rgba(249,115,22,0.3)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 13, fontWeight: 900, color: '#f97316',
                fontFamily: 'var(--font-mono)',
              }}>3</div>
              <div>
                <div style={{ fontSize: 16, fontWeight: 800, color: 'var(--text)', fontFamily: 'var(--font-display)' }}>
                  Ingestion Tools
                </div>
                <div style={{ fontSize: 12, color: 'var(--muted)', fontFamily: 'var(--font-mono)' }}>
                  Fivetran · Airbyte · Azure Data Factory · AWS Glue · Custom Python
                </div>
              </div>
            </div>

            <Para>
              Ingestion tools connect to source systems and move data into the data platform.
              The fundamental choice is between managed connectors and custom code.
            </Para>

            <HighlightBox>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
                <div>
                  <div style={{
                    fontSize: 12, fontWeight: 700, color: '#f97316',
                    fontFamily: 'var(--font-mono)', letterSpacing: '.1em',
                    textTransform: 'uppercase', marginBottom: 10,
                  }}>Managed Connectors</div>
                  <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.8, marginBottom: 8 }}>
                    Fivetran, Airbyte, Stitch. Pre-built connectors cover many common sources;
                    a "200+ sources" claim must be checked against each current catalog.
                    Configure a source and destination; depending on the connector and plan,
                    schema detection, incremental sync, and error recovery may be supported.
                    Check source-specific limitations, permissions, and sync behavior.
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.7 }}>
                    <div style={{ marginBottom: 4 }}>✓ Setup may take hours rather than weeks, depending on the source</div>
                    <div style={{ marginBottom: 4 }}>✓ Some schema changes can be handled automatically</div>
                    <div style={{ marginBottom: 4 }}>✓ Enterprise SLA and support may be available by plan</div>
                    <div style={{ marginBottom: 4 }}>✗ Costs can grow at scale; $1,000–10,000+/mo is illustrative, not a quote</div>
                    <div>✗ Extraction logic may be less customisable</div>
                  </div>
                  <div style={{
                    fontSize: 11, color: '#f97316', fontFamily: 'var(--font-mono)',
                    marginTop: 10,
                  }}>
                    Best for: standard SaaS sources (Salesforce, HubSpot, Stripe)
                  </div>
                </div>
                <div>
                  <div style={{
                    fontSize: 12, fontWeight: 700, color: '#4285f4',
                    fontFamily: 'var(--font-mono)', letterSpacing: '.1em',
                    textTransform: 'uppercase', marginBottom: 10,
                  }}>Custom Code</div>
                  <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.8, marginBottom: 8 }}>
                    Python scripts you write yourself. Full control over extraction
                    logic, error handling, data validation, and incremental tracking.
                    ADF and Glue are cloud-managed platforms for running custom ingestion code.
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.7 }}>
                    <div style={{ marginBottom: 4 }}>✓ Full control — handle any source quirk</div>
                    <div style={{ marginBottom: 4 }}>✓ Can be cost-effective; include engineering and operations</div>
                    <div style={{ marginBottom: 4 }}>✓ More control over portability and dependencies</div>
                    <div style={{ marginBottom: 4 }}>✗ Robust implementation may take weeks</div>
                    <div>✗ You own all maintenance</div>
                  </div>
                  <div style={{
                    fontSize: 11, color: '#4285f4', fontFamily: 'var(--font-mono)',
                    marginTop: 10,
                  }}>
                    Best for: internal databases, custom APIs, non-standard sources
                  </div>
                </div>
              </div>
            </HighlightBox>

            <Para>
              Most mature data teams use both. Managed connectors for standard SaaS sources
              where the cost is justified by time saved. Custom Python for internal databases,
              proprietary APIs, and sources that require complex extraction logic.
            </Para>
          </div>
        </div>

        {/* Category 4 */}
        <div style={{
          background: 'var(--surface)', border: '1px solid var(--border)',
          borderRadius: 12, overflow: 'hidden', marginBottom: 20,
        }}>
          <div style={{ height: 3, background: '#facc15', opacity: 0.8 }} />
          <div style={{ padding: '24px 28px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
              <div style={{
                width: 32, height: 32, borderRadius: 8, flexShrink: 0,
                background: 'rgba(250,204,21,0.12)', border: '1px solid rgba(250,204,21,0.3)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 13, fontWeight: 900, color: '#facc15',
                fontFamily: 'var(--font-mono)',
              }}>4</div>
              <div>
                <div style={{ fontSize: 16, fontWeight: 800, color: 'var(--text)', fontFamily: 'var(--font-display)' }}>
                  Message Brokers and Queues
                </div>
                <div style={{ fontSize: 12, color: 'var(--muted)', fontFamily: 'var(--font-mono)' }}>
                  Apache Kafka · AWS Kinesis · Azure Event Hubs · Google Pub/Sub · RabbitMQ
                </div>
              </div>
            </div>

            <Para>
              A message broker sits between systems that produce data and systems that consume
              it. Instead of system A directly calling system B, A sends a message to the broker,
              and B reads from the broker. This decoupling is one of the most powerful patterns
              in modern data architecture.
            </Para>

            <Para>
              The key benefit: the producer does not need to know anything about the consumers.
              Imagine a food-delivery order service, such as one in the same industry as Uber Eats,
              publishing an "order.created" event to Kafka. In this illustrative design, it does
              not need to know that the analytics pipeline, notification service, and restaurant
              tablet app read the event. Independent consumer groups can read at their own pace
              and replay records that are still available. This is not a claim about Uber Eats's
              current internal architecture.
            </Para>

            <CodeBox label="Message broker — how it decouples producers and consumers">{`WITHOUT A MESSAGE BROKER:
  Order Service → directly calls → Analytics Service
  Order Service → directly calls → Notification Service
  Order Service → directly calls → Restaurant Service

  Problems:
  - Order Service is tightly coupled to 3 downstream services
  - If Notification Service is down, order placement may fail
  - Adding a 4th consumer requires changing the Order Service
  - No ability to replay events if a consumer falls behind

WITH KAFKA:
  Order Service → publishes to → Kafka topic "order.created"

  Analytics Service    ← reads from "order.created"  (offset tracking)
  Notification Service ← reads from "order.created"  (independent)
  Restaurant Service   ← reads from "order.created"  (independent)
  New ML Service       ← reads from "order.created"  (add any time)

  Benefits:
  - Order Service has no knowledge of consumers
  - Consumer failure need not affect order placement
  - New consumers added without touching Order Service
  - Consumers can replay available records within retained offsets
  - Events retained for configurable period (hours to weeks)`}</CodeBox>

            <Para>
              <strong>Apache Kafka</strong> is a widely used event-streaming platform. DoorDash,
              Amazon, and Stripe are examples of companies worth researching for published
              engineering case studies, not a claim that every team uses Kafka today. AWS Kinesis,
              Azure Event Hubs, and Google Pub/Sub offer managed messaging or streaming services,
              but their retention, ordering, delivery, and operational behavior differ.
            </Para>
            <Para>
              Kafka retention and compaction limit which historical records remain available.
              Consumer groups track offsets independently, and consumers in the same group share
              partitions. Traditional queues distribute work differently; a received message is
              not necessarily deleted until acknowledged. Redelivery can occur, so design
              processing to be idempotent and verify the guarantees of the selected service.
            </Para>
            <Para>
              <strong>Published real-world example:</strong> In a 2021
              {' '}<a href="https://shopify.engineering/capturing-every-change-shopify-sharded-monolith">Shopify engineering case study</a>,
              Shopify described using Debezium, Kafka, Spark and dbt in its data platform.
              It reported processing an average of about 65,000 change records per second
              over its 2020 Black Friday weekend, with peaks up to 100,000 per second,
              for a subset of tables. These are historical observations for that system,
              not current measurements or sizing targets for another company.
            </Para>
          </div>
        </div>

        {/* Category 5 */}
        <div style={{
          background: 'var(--surface)', border: '1px solid var(--border)',
          borderRadius: 12, overflow: 'hidden', marginBottom: 20,
        }}>
          <div style={{ height: 3, background: '#4285f4', opacity: 0.8 }} />
          <div style={{ padding: '24px 28px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
              <div style={{
                width: 32, height: 32, borderRadius: 8, flexShrink: 0,
                background: 'rgba(66,133,244,0.12)', border: '1px solid rgba(66,133,244,0.3)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 13, fontWeight: 900, color: '#4285f4',
                fontFamily: 'var(--font-mono)',
              }}>5</div>
              <div>
                <div style={{ fontSize: 16, fontWeight: 800, color: 'var(--text)', fontFamily: 'var(--font-display)' }}>
                  Object Storage
                </div>
                <div style={{ fontSize: 12, color: 'var(--muted)', fontFamily: 'var(--font-mono)' }}>
                  Amazon S3 · Azure ADLS Gen2 · Google Cloud Storage · MinIO (self-hosted)
                </div>
              </div>
            </div>

            <Para>
              Object storage is a foundation of the modern data lake. It stores many file
              formats at large scale, subject to provider and per-object limits. For a simple
              illustration, 1,000,000 GB at an assumed flat $0.023 per GB-month is $23,000
              per month for storage alone. Actual S3 rates depend on region, class and pricing
              tiers; requests, retrieval and transfer may add costs. Compare total database
              and object-storage costs for the actual workload rather than assuming a fixed ratio.
            </Para>

            <Para>
              Object stores do not all have the same namespace semantics. In a flat S3
              namespace, an object key and its slash-delimited prefixes can look like folders.
              Azure Data Lake Storage Gen2 can instead use a hierarchical namespace with
              directories and directory-level operations. This distinction matters because
              listing or moving large sets of objects can have different performance and cost
              characteristics depending on the service and configuration.
            </Para>

            <CodeBox label="Object storage key structure — conventions that enable efficient queries">{`S3 bucket: s3://freshcart-data-lake/

Object keys (what looks like folders is just key prefix):
  bronze/orders/date=2026-03-17/hour=08/part-00001.parquet
  bronze/orders/date=2026-03-17/hour=09/part-00001.parquet
  bronze/orders/date=2026-03-18/hour=08/part-00001.parquet

  silver/orders_cleaned/date=2026-03-17/part-00001.parquet
  gold/daily_metrics/date=2026-03-17/metrics.parquet

Why the date= prefix matters (Hive-style partitioning):
  Query: SELECT * FROM orders WHERE date = '2026-03-17'
  Without partitioning: scan all files in bronze/orders/ → expensive
  With partitioning:    scan only bronze/orders/date=2026-03-17/ → fast

  A query engine like Spark or Athena reads the key prefix
  and skips all partitions that do not match the filter.
  With one evenly sized daily partition out of roughly two years,
  this illustrative example can avoid reading about 700 partitions.
  Actual savings depend on layout, engine support, and the query.`}</CodeBox>
          </div>
        </div>

        {/* Category 6 */}
        <div style={{
          background: 'var(--surface)', border: '1px solid var(--border)',
          borderRadius: 12, overflow: 'hidden', marginBottom: 20,
        }}>
          <div style={{ height: 3, background: '#ff4757', opacity: 0.8 }} />
          <div style={{ padding: '24px 28px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
              <div style={{
                width: 32, height: 32, borderRadius: 8, flexShrink: 0,
                background: 'rgba(255,71,87,0.12)', border: '1px solid rgba(255,71,87,0.3)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 13, fontWeight: 900, color: '#ff4757',
                fontFamily: 'var(--font-mono)',
              }}>6</div>
              <div>
                <div style={{ fontSize: 16, fontWeight: 800, color: 'var(--text)', fontFamily: 'var(--font-display)' }}>
                  Table Formats and the Lakehouse
                </div>
                <div style={{ fontSize: 12, color: 'var(--muted)', fontFamily: 'var(--font-mono)' }}>
                  Delta Lake · Apache Iceberg · Apache Hudi
                </div>
              </div>
            </div>

            <Para>
              Plain object storage holds objects rather than database rows. A row-level update
              or deletion typically requires rewriting the affected files, and loose files alone
              do not provide table-wide snapshots or rollback. Applications can build these
              capabilities themselves, but they must coordinate writers, readers, and metadata.
              Data removal obligations also require a complete retention and deletion process,
              including copies and backups where applicable.
            </Para>

            <Para>
              Table formats address these problems by maintaining transactional table metadata
              over data files in object storage. Delta Lake uses a transaction log; Iceberg
              tracks snapshots and metadata; Hudi maintains a timeline. They enable transaction
              and schema-evolution capabilities with compatible engines and configurations.
              Time travel is limited to snapshots and underlying files still retained: expired
              snapshots cannot be queried. Check the format, engine, catalog and maintenance
              settings before relying on a particular guarantee.
            </Para>

            <HighlightBox>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 20 }}>
                {[
                  {
                    name: 'Delta Lake',
                    color: '#00add4',
                    creator: 'Databricks',
                    strength: 'Deep Spark integration, excellent Databricks support, widely adopted at scale',
                    use: 'Databricks-heavy stacks, Microsoft ecosystem',
                  },
                  {
                    name: 'Apache Iceberg',
                    color: '#2672a0',
                    creator: 'Netflix (now Apache)',
                    strength: 'Designed for multiple engines, including Spark, Flink, Trino, and Athena; feature support varies',
                    use: 'Multi-engine environments, AWS-heavy stacks',
                  },
                  {
                    name: 'Apache Hudi',
                    color: '#f97316',
                    creator: 'Uber (now Apache)',
                    strength: 'Supports record-level upserts; evaluate for frequent updates and CDC workloads',
                    use: 'CDC workloads, streaming upserts',
                  },
                ].map((item) => (
                  <div key={item.name}>
                    <div style={{
                      fontSize: 13, fontWeight: 800, color: item.color,
                      marginBottom: 4, fontFamily: 'var(--font-display)',
                    }}>{item.name}</div>
                    <div style={{ fontSize: 11, color: 'var(--muted)', marginBottom: 6, fontFamily: 'var(--font-mono)' }}>
                      by {item.creator}
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 1.7, marginBottom: 6 }}>
                      {item.strength}
                    </div>
                    <div style={{ fontSize: 11, color: item.color, fontStyle: 'italic' }}>
                      Best for: {item.use}
                    </div>
                  </div>
                ))}
              </div>
            </HighlightBox>

            <Para>
              Object storage combined with an open table format is a common foundation for
              a <strong>Lakehouse</strong>. A lakehouse also needs compatible compute, catalog,
              governance and operational practices to deliver useful analytical capabilities.
              Transactions, time travel, and schema enforcement depend on the chosen components.
              Lakehouses, data lakes and warehouses can coexist; cost, reliability and fit
              depend on workload and implementation rather than an inevitable replacement.
            </Para>
          </div>
        </div>

        {/* Category 7 */}
        <div style={{
          background: 'var(--surface)', border: '1px solid var(--border)',
          borderRadius: 12, overflow: 'hidden', marginBottom: 20,
        }}>
          <div style={{ height: 3, background: '#29b5e8', opacity: 0.8 }} />
          <div style={{ padding: '24px 28px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
              <div style={{
                width: 32, height: 32, borderRadius: 8, flexShrink: 0,
                background: 'rgba(41,181,232,0.12)', border: '1px solid rgba(41,181,232,0.3)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 13, fontWeight: 900, color: '#29b5e8',
                fontFamily: 'var(--font-mono)',
              }}>7</div>
              <div>
                <div style={{ fontSize: 16, fontWeight: 800, color: 'var(--text)', fontFamily: 'var(--font-display)' }}>
                  Data Warehouses
                </div>
                <div style={{ fontSize: 12, color: 'var(--muted)', fontFamily: 'var(--font-mono)' }}>
                  Snowflake · Google BigQuery · Amazon Redshift · Azure Synapse · ClickHouse
                </div>
              </div>
            </div>

            <Para>
              Data warehouses are columnar SQL databases engineered for analytical queries.
              They are where Gold layer data lives and where business analysts, dashboards,
              and BI tools connect. We covered columnar storage in Lesson 03 — here we
              focus on the architectural differences between warehouses.
            </Para>

            <CodeBox label="Data warehouse comparison — the four major platforms">{`Warehouse      Architecture         Pricing Model        Best For
──────────────────────────────────────────────────────────────────────
Snowflake      Separate compute      Per-second compute   Multi-cloud teams,
               and storage           + storage cost       variable workloads

BigQuery       Serverless            On-demand bytes or  Google Cloud stacks,
(Google)       (no cluster sizing)   reserved capacity   variable workloads

Redshift       Cluster-based         Per-hour per node    AWS-native stacks,
(AWS)          (you size it)         + Serverless option  steady high volume

Azure Synapse  Hybrid (serverless    DWUs or serverless   Microsoft/Azure shops,
               + dedicated pools)    + storage cost       hybrid on-prem/cloud

ClickHouse     Single/clustered      Open source or       Real-time analytics,
               column store          ClickHouse Cloud     sub-second query SLA

Key differences that matter day-to-day:
  Snowflake:  "Virtual warehouses" separate query compute from storage
              → scale compute up for heavy workloads, down when idle
  BigQuery:   Serverless; on-demand or reserved compute capacity
              → watch query, storage, and other applicable costs
  Redshift:   Provisioned clusters use nodes; Serverless manages capacity
              → compare pricing and operational fit for the workload`}</CodeBox>
            <Para>
              BigQuery currently includes 1 TiB of on-demand query processing per month in
              its free usage tier; storage and other operations have separate rules and charges.
              Verify current pricing, region, account limits, and cost controls before a lab.
              Snowflake offers a time- and credit-limited trial, not the same ongoing allowance.
            </Para>
          </div>
        </div>

        {/* Category 8 */}
        <div style={{
          background: 'var(--surface)', border: '1px solid var(--border)',
          borderRadius: 12, overflow: 'hidden', marginBottom: 20,
        }}>
          <div style={{ height: 3, background: '#e25a1c', opacity: 0.8 }} />
          <div style={{ padding: '24px 28px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
              <div style={{
                width: 32, height: 32, borderRadius: 8, flexShrink: 0,
                background: 'rgba(226,90,28,0.12)', border: '1px solid rgba(226,90,28,0.3)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 13, fontWeight: 900, color: '#e25a1c',
                fontFamily: 'var(--font-mono)',
              }}>8</div>
              <div>
                <div style={{ fontSize: 16, fontWeight: 800, color: 'var(--text)', fontFamily: 'var(--font-display)' }}>
                  Processing Engines
                </div>
                <div style={{ fontSize: 12, color: 'var(--muted)', fontFamily: 'var(--font-mono)' }}>
                  Apache Spark · dbt · Pandas · Apache Flink · Trino · Presto
                </div>
              </div>
            </div>

            <Para>
              Processing engines execute transformation logic — they read data, apply business
              rules, and write results. This category also includes dbt, a transformation
              framework that sends model work to a supported data platform rather than being
              the warehouse or Spark engine itself. Selection depends on data shape, latency,
              cost, available skills, operational requirements, and more than scale alone.
            </Para>

            <CodeBox label="Processing engine selection — illustrative starting points, not fixed limits">{`DATA SCALE           TOOL              WHY

< 1 GB               Pandas            Single machine, in-memory, simple API
(small files,        (Python)          Most data engineer scripts start here
dev/testing)

1 GB – 1 TB          dbt               SQL models run on a supported platform;
(example workload)   (SQL/Python)      Python models depend on platform support.
                                       The platform still consumes compute.

1 TB – 100+ TB       Apache Spark      Distributed processing across a cluster
(big data)           (PySpark/Scala)   Databricks is the managed Spark platform
                                       Investigate published company case studies.

Real-time streams    Apache Flink      Stateful stream processing
(any scale)          or Spark          Latency and complexity depend on workload
                     Structured        and deployment; compare both approaches.
                     Streaming

Query engine over    Trino / Presto    Query data lakes directly with SQL
data lake                              No need to load into a warehouse first
(ad-hoc queries)                       AWS Athena uses this model directly

Note: BigQuery looks similar from the outside (serverless SQL over
stored data) but is not Trino/Presto under the hood — it runs on
Google's own proprietary Dremel-derived engine.

The most important insight:
  SQL models in dbt can be a practical, maintainable starting point
  when a supported platform fits the job. The 1 GB and 1 TB boundaries
  are examples, not cutoffs; the claimed 80% workload share is unverified.
  Benchmark Spark, warehouse SQL, and other options for your requirements.`}</CodeBox>

            <Callout type="tip">
              <strong>A common over-engineering risk:</strong> choosing Spark automatically
              for a task that an existing warehouse can handle well. Spark can be useful for
              distributed processing, streaming, data locality, or established platform needs,
              even when a warehouse can store the data. dbt running SQL inside Snowflake or
              BigQuery may be simpler for a particular team; compare correctness, cost, latency,
              and maintenance rather than assuming one option always wins.
            </Callout>
          </div>
        </div>

        {/* Category 9 */}
        <div style={{
          background: 'var(--surface)', border: '1px solid var(--border)',
          borderRadius: 12, overflow: 'hidden', marginBottom: 20,
        }}>
          <div style={{ height: 3, background: '#017cee', opacity: 0.8 }} />
          <div style={{ padding: '24px 28px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
              <div style={{
                width: 32, height: 32, borderRadius: 8, flexShrink: 0,
                background: 'rgba(1,124,238,0.12)', border: '1px solid rgba(1,124,238,0.3)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 13, fontWeight: 900, color: '#017cee',
                fontFamily: 'var(--font-mono)',
              }}>9</div>
              <div>
                <div style={{ fontSize: 16, fontWeight: 800, color: 'var(--text)', fontFamily: 'var(--font-display)' }}>
                  Orchestration and Scheduling
                </div>
                <div style={{ fontSize: 12, color: 'var(--muted)', fontFamily: 'var(--font-mono)' }}>
                  Apache Airflow · Prefect · Dagster · AWS Step Functions · Azure Data Factory
                </div>
              </div>
            </div>

            <Para>
              Orchestration coordinates pipeline dependencies, schedules or events, retries,
              and alerts when configured. A simple scheduler or custom workflow can also automate
              steps; an orchestrator adds capabilities but still requires operators to handle
              incidents, recovery and changes that cannot be automated safely.
            </Para>

            <Para>
              Many orchestrators, including Airflow, express pipelines as
              <strong> DAGs — Directed Acyclic Graphs</strong>. A DAG is a set of tasks with
              dependencies between them. In Airflow, the default trigger rule waits for all
              direct upstream tasks to succeed; other trigger rules support failure handling.
              The "acyclic" part means a task cannot depend on itself directly or indirectly.
              Other workflow systems can use different models and may support loops.
            </Para>

            <CodeBox label="What a DAG looks like — a real pipeline expressed as dependencies">{`Daily data pipeline DAG:

  [ingest_orders]  ──┐
                     ├──→ [bronze_to_silver] ──→ [data_quality_checks] ──→ [silver_to_gold] ──→ [alert_success]
  [ingest_users]   ──┘                                      │
                                                            └──→ [alert_if_failed]

Execution rules:
  ingest_orders and ingest_users run in PARALLEL (no dependency)
  bronze_to_silver waits for BOTH ingestions to complete
  silver_to_gold waits for quality checks, which follow bronze_to_silver
  alert_success only runs if silver_to_gold succeeds
  alert_if_failed has quality checks as its only direct upstream task
  and uses a failure trigger rule (e.g. one_failed)
  It runs if checks are failed or upstream_failed.

Schedule: daily at 02:00 AM UTC
Retry policy: example 3 retries with 5-minute delays for eligible failures
SLA: entire DAG must complete before 06:00 AM

Airflow key concepts:
  DAG      → the pipeline definition (Python file)
  Task     → one step in the pipeline (Python function, SQL query, Bash command)
  Operator → the type of task (PythonOperator, BashOperator, SQLOperator)
  XCom     → mechanism for tasks to pass small values to each other
  Sensor   → a task that waits for an external condition to be true`}</CodeBox>

            <Para>
              <strong>Apache Airflow</strong> is a widely deployed orchestrator with a large
              community and extensive operator library. Prefect and Dagster are alternative
              choices; developer experience and ecosystem fit depend on the team and use case.
              AWS Step Functions and Azure Data Factory serve as both ingestion and
              orchestration tools in their respective cloud ecosystems.
            </Para>
          </div>
        </div>

        {/* Category 10 */}
        <div style={{
          background: 'var(--surface)', border: '1px solid var(--border)',
          borderRadius: 12, overflow: 'hidden', marginBottom: 20,
        }}>
          <div style={{ height: 3, background: '#06b6d4', opacity: 0.8 }} />
          <div style={{ padding: '24px 28px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
              <div style={{
                width: 32, height: 32, borderRadius: 8, flexShrink: 0,
                background: 'rgba(6,182,212,0.12)', border: '1px solid rgba(6,182,212,0.3)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 13, fontWeight: 900, color: '#06b6d4',
                fontFamily: 'var(--font-mono)',
              }}>10</div>
              <div>
                <div style={{ fontSize: 16, fontWeight: 800, color: 'var(--text)', fontFamily: 'var(--font-display)' }}>
                  BI, API and Data Serving
                </div>
                <div style={{ fontSize: 12, color: 'var(--muted)', fontFamily: 'var(--font-mono)' }}>
                  Power BI · Tableau · Metabase · FastAPI · GraphQL
                </div>
              </div>
            </div>

            <Para>
              Serving is the interface through which people and applications consume
              curated data. BI tools query analytical models for dashboards and reports;
              APIs expose selected data to product features. These are different delivery
              paths with different access controls, freshness, latency and availability
              requirements. A warehouse or processing engine may provide the data, but
              it is not itself the whole serving experience.
            </Para>

            <CodeBox label="Match the serving path to the consumer">{`ANALYSTS
  Curated warehouse models → BI tool (Power BI, Tableau, Metabase)
  Optimize: consistent metric definitions, access controls, query performance

APPLICATIONS
  Curated operational view → API (for example, FastAPI or GraphQL)
  Optimize: bounded latency, authentication, rate limits, stable contracts

ML WORKLOADS
  Validated training data → batch or feature-serving interface
  Optimize: point-in-time correctness, freshness, reproducible versions

Before choosing: identify the consumer, freshness target, access boundary,
expected load, failure behavior, and owner of the served contract.`}</CodeBox>
          </div>
        </div>

        {/* Category 11 */}
        <div style={{
          background: 'var(--surface)', border: '1px solid var(--border)',
          borderRadius: 12, overflow: 'hidden', marginBottom: 20,
        }}>
          <div style={{ height: 3, background: '#8b5cf6', opacity: 0.8 }} />
          <div style={{ padding: '24px 28px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
              <div style={{
                width: 32, height: 32, borderRadius: 8, flexShrink: 0,
                background: 'rgba(139,92,246,0.12)', border: '1px solid rgba(139,92,246,0.3)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 13, fontWeight: 900, color: '#8b5cf6',
                fontFamily: 'var(--font-mono)',
              }}>11</div>
              <div>
                <div style={{ fontSize: 16, fontWeight: 800, color: 'var(--text)', fontFamily: 'var(--font-display)' }}>
                  Data Quality and Observability
                </div>
                <div style={{ fontSize: 12, color: 'var(--muted)', fontFamily: 'var(--font-mono)' }}>
                  Great Expectations · dbt tests · Monte Carlo · Soda · Custom SQL assertions
                </div>
              </div>
            </div>

            <Para>
              A pipeline that runs successfully but produces wrong data is worse than a
              pipeline that fails visibly — because nobody knows the data is wrong until
              a business decision is made on it. Data quality tools add explicit validation
              checks that catch bad data before it propagates downstream.
            </Para>

            <CodeBox label="The three levels of data quality checking">{`LEVEL 1 — Schema validation (catches structural problems)
  ✓ Does the table have the expected columns?
  ✓ Are the column types correct (date as DATE, not VARCHAR)?
  ✓ Are NOT NULL constraints respected?
  ✓ Do values conform to expected formats (phone numbers, emails)?

LEVEL 2 — Statistical validation (catches data drift)
  ✓ Is the row count within expected range? (±20% of yesterday)
  ✓ Are numeric columns within expected bounds?
     (order_amount between $0 and $500 — flag outliers)
  ✓ Are categorical columns limited to expected values?
     (order_status IN ('placed', 'confirmed', 'delivered', 'cancelled'))
  ✓ Is null rate below threshold? (customer_id null rate < 0.1%)

LEVEL 3 — Business rule validation (catches logic errors)
  ✓ Is delivered_at always after placed_at?
  ✓ Does daily revenue in this table match the finance system?
  ✓ Are all orders linked to a valid restaurant in the restaurant table?
  ✓ Is the count of new users consistent with the signup pipeline?

Tools:
  dbt tests     → Level 1 and 3, native in the transformation layer
  Great Exp.    → All three levels, Python-based, standalone
  Custom SQL    → Any validation expressible as a SQL query
  Monte Carlo   → ML-based anomaly detection for Level 2`}</CodeBox>

            <Para>
              <strong>Observability</strong> goes beyond quality checks on data — it is about
              monitoring the health of the pipelines themselves. How long did each step take?
              Did the row counts change significantly from yesterday? Is the pipeline completing
              within its SLA? Good observability means you know about problems before
              stakeholders do.
            </Para>

            <TryThis>
              Pick any table you have access to and write, from memory, one Level 1
              check (schema), one Level 2 check (statistical), and one Level 3 check
              (business rule) you would add to it. Most beginners can only think of
              Level 1 checks at first — noticing that gap is the point of the exercise.
            </TryThis>
          </div>
        </div>
      </section>

      <Divider />

      {/* ── Part 04 — How the Stack Connects ────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 04 — The Stack in Practice" />
        <SectionTitle>Three Illustrative Data Platform Stacks</SectionTitle>

        <Para>
          These fictional examples show how teams with different constraints might
          choose tools across the same eleven common categories. They are teaching
          scenarios, not claims about any specific company's architecture or current
          hiring practices.
        </Para>

        {[
          {
            type: 'Product startup (illustrative scenario)',
            color: '#00e676',
            stack: [
              { cat: 'Languages', tool: 'Python + SQL', why: 'Small team, productivity over performance' },
              { cat: 'Ingestion', tool: 'Custom Python + Airbyte for SaaS sources', why: 'Cost-conscious; check current license and operating costs' },
              { cat: 'Message Broker', tool: 'Kafka (managed on Confluent Cloud)', why: 'Real-time order and payment events' },
              { cat: 'Object Storage', tool: 'Amazon S3', why: 'AWS-first infrastructure team' },
              { cat: 'Table Format', tool: 'Delta Lake on Databricks', why: 'ACID on S3, Spark integration' },
              { cat: 'Warehouse', tool: 'Snowflake', why: 'Analyst-friendly, scales with growth' },
              { cat: 'Processing', tool: 'dbt (SQL transforms) + PySpark for heavy jobs', why: 'Most transforms are warehouse-scale' },
              { cat: 'Orchestration', tool: 'Apache Airflow (managed on Astronomer)', why: 'Industry standard, good talent availability' },
              { cat: 'Serving', tool: 'Metabase + internal API', why: 'Analyst dashboards and product features' },
              { cat: 'Quality', tool: 'dbt tests + custom SQL assertions', why: 'Built into transformation layer' },
            ],
          },
          {
            type: 'Regulated enterprise (illustrative scenario)',
            color: '#0078d4',
            stack: [
              { cat: 'Languages', tool: 'Python + SQL + Scala', why: 'Large Spark workloads' },
              { cat: 'Ingestion', tool: 'Azure Data Factory + Fivetran', why: 'Azure-first; evaluate controls and approvals' },
              { cat: 'Message Broker', tool: 'Azure Event Hubs', why: 'Native Azure, enterprise SLA' },
              { cat: 'Object Storage', tool: 'Azure Data Lake Storage Gen2', why: 'Microsoft stack; configure and assess required controls' },
              { cat: 'Table Format', tool: 'Delta Lake on Azure Databricks', why: 'Microsoft partnership, enterprise support' },
              { cat: 'Warehouse', tool: 'Azure Synapse Analytics', why: 'Native Microsoft integration, security controls' },
              { cat: 'Processing', tool: 'Azure Databricks (Spark) + dbt', why: 'Large data volumes, compliance requirements' },
              { cat: 'Orchestration', tool: 'Azure Data Factory + Airflow', why: 'ADF for Azure-native jobs, Airflow for complex DAGs' },
              { cat: 'Serving', tool: 'Power BI + authenticated APIs', why: 'Separate analyst and application access paths' },
              { cat: 'Quality', tool: 'Great Expectations + Monte Carlo', why: 'Quality monitoring and evidence for review' },
            ],
          },
          {
            type: 'High-scale consumer platform (illustrative scenario)',
            color: '#ff9900',
            stack: [
              { cat: 'Languages', tool: 'Python + SQL + Scala + Java', why: 'Illustrative mix; choose for team and workloads' },
              { cat: 'Ingestion', tool: 'Custom internal platform + Kafka Connect', why: 'Evaluate custom operating costs against alternatives' },
              { cat: 'Message Broker', tool: 'Apache Kafka (multi-cluster)', why: 'High-volume event processing' },
              { cat: 'Object Storage', tool: 'Amazon S3 (multi-region)', why: 'AWS-native, multi-region redundancy' },
              { cat: 'Table Format', tool: 'Apache Iceberg', why: 'Engine-agnostic, works with Athena + Spark + Flink' },
              { cat: 'Warehouse', tool: 'Amazon Redshift + BigQuery', why: 'Different warehouses for different workloads' },
              { cat: 'Processing', tool: 'Apache Spark (custom EMR) + Flink + Trino', why: 'Different engines for different scale/latency needs' },
              { cat: 'Orchestration', tool: 'Internal platform + Airflow', why: 'Illustrative combination; managed options may also fit' },
              { cat: 'Serving', tool: 'BI platform + product data APIs', why: 'Different consumers need distinct contracts' },
              { cat: 'Quality', tool: 'Custom internal + Monte Carlo', why: 'Evaluate monitoring coverage against explicit quality contracts' },
            ],
          },
        ].map((company) => (
          <div key={company.type} style={{
            background: 'var(--surface)', border: `1px solid ${company.color}33`,
            borderRadius: 12, overflow: 'hidden', marginBottom: 20,
          }}>
            <div style={{ height: 3, background: company.color }} />
            <div style={{ padding: '20px 24px' }}>
              <div style={{
                fontSize: 13, fontWeight: 800, color: company.color,
                fontFamily: 'var(--font-display)', marginBottom: 16,
              }}>
                {company.type}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
                {company.stack.map((item, i) => (
                  <div key={i} style={{
                    display: 'grid',
                    gridTemplateColumns: '140px 1fr 1fr',
                    gap: 12,
                    padding: '8px 0',
                    borderBottom: i < company.stack.length - 1 ? '1px solid var(--border)' : 'none',
                    alignItems: 'start',
                  }}>
                    <div style={{
                      fontSize: 10, fontWeight: 700, color: 'var(--muted)',
                      fontFamily: 'var(--font-mono)', letterSpacing: '.08em',
                      textTransform: 'uppercase', paddingTop: 2,
                    }}>{item.cat}</div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)' }}>{item.tool}</div>
                    <div style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 1.5, fontStyle: 'italic' }}>{item.why}</div>
                  </div>
                ))}
                <Para>
                  These combinations do not establish regulatory compliance. Teams must evaluate
                  their own obligations, service eligibility, configuration, access controls,
                  data handling, and evidence under the provider's shared-responsibility model.
                </Para>
              </div>
            </div>
          </div>
        ))}
      </section>

      <Divider />

      {/* ── Part 05 — Reading a Job Posting ─────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 05 — Practical Application" />
        <SectionTitle>How to Read a Data Engineering Job Posting</SectionTitle>

        <Para>
          Apply the map to a job posting. The sample below is an illustrative,
          fictional role description, not a live vacancy or employer quote. Each
          technology maps to a category in the lesson.
        </Para>

        <CodeBox label="Illustrative job description — Data Engineer">{`We are looking for a Data Engineer to join a growing data team.

Requirements:
  • 3+ years experience in data engineering
  • Strong proficiency in Python and SQL                    ← Category 1: Languages
  • Experience with Apache Airflow or similar orchestration ← Category 9: Orchestration
  • Hands-on experience with Spark or distributed computing ← Category 8: Processing
  • Knowledge of cloud data platforms (AWS/Azure/GCP)      ← Category 5+7: Storage + Warehouse
  • Experience with Kafka or event-driven architectures    ← Category 4: Message Brokers
  • Familiarity with dbt for data transformation           ← Category 8: Processing (SQL)
  • Experience building ELT/ETL pipelines                  ← Category 3: Ingestion
  • Knowledge of data warehouse concepts (Redshift/Snowflake) ← Category 7: Warehouse
  • Experience publishing datasets or APIs for consumers   ← Category 10: Serving
  • Understanding of data modelling (star schema, SCD)     ← Concepts, not a tool

Nice to have:
  • Experience with Delta Lake or Apache Iceberg           ← Category 6: Table Formats
  • Familiarity with Great Expectations or dbt tests       ← Category 11: Quality
  • Terraform for infrastructure as code                   ← Infrastructure (IaC)

What this JD is really asking:
  Core: Can you write Python pipelines (Cat 1), schedule them (Cat 9),
        process large data (Cat 8), and work with cloud storage and
        warehouses (Cat 5, 7)?

  Context: Do you understand event-driven data flows (Cat 4) and
           can you model data correctly (concepts)?

  Advanced: Do you know modern table formats (Cat 6) and data
            quality practices (Cat 11)?

  The "3+ years" is this sample's requirement. Some employers may
  consider equivalent project evidence; others may not.
  Tools within a category share concepts — Prefect can help you learn
  Airflow, and Redshift can help you learn Snowflake — but individual
  postings may require specific hands-on experience.`}</CodeBox>

        <TryThis>
          Find a current data engineering job posting (LinkedIn, Indeed, a company
          careers page) and annotate every technology it lists with its category
          number from Part 02, the way the sample JD above does. If a listed tool
          doesn't fit cleanly into one of the eleven categories, figure out which one
          it's closest to and why.
        </TryThis>
      </section>

      <Divider />

      {/* ── Misconceptions ────────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="myth">
        <SectionTag text="// Misconceptions" />
        <SectionTitle>Five Misconceptions About the Data Engineering Toolset</SectionTitle>

        {[
          {
            wrong: '"You need to learn every tool in the ecosystem — Spark, Kafka, Airflow, dbt, Snowflake, and dozens more — before you can get hired"',
            right: 'Part 01 recommends learning underlying categories such as distributed processing, event streaming and orchestration. Employers may also require hands-on experience with particular products, so prioritize the tools in your target roles and demonstrate the experience you actually have.',
          },
          {
            wrong: '"Apache Spark is the industry-standard transformation tool, so every serious data engineer should default to it"',
            right: 'Part 03 compares dbt, warehouse SQL and Spark as different ways to solve transformation problems. Warehouse SQL may be easier for a team to build and maintain, but size alone does not determine the answer. Measure the actual workload and consider streaming, operations and platform fit before choosing Spark or an alternative.',
          },
          {
            wrong: '"A data lake (S3/ADLS) and a data warehouse (Snowflake/BigQuery) are two competing choices — pick one"',
            right: 'Interview Prep Q3 explains why some teams use both: object storage can retain raw and intermediate data while a warehouse serves analytical workloads. Costs, retention and query performance depend on the services and workload; either architecture can also be used independently.',
          },
          {
            wrong: '"You should build your stack to match what FAANG companies use, since that\'s clearly the best technology"',
            right: 'Part 04\'s three fictional stacks illustrate different tool choices across the eleven categories. The examples show why teams should choose tools for their own scale, constraints and capabilities instead of copying a high-volume architecture without a matching requirement.',
          },
          {
            wrong: '"Kafka is essentially a message queue, interchangeable with something like RabbitMQ or SQS"',
            right: 'Part 03\'s Message Brokers section and Interview Prep Q1 distinguish Kafka\'s retained event log and independent consumer groups from work-queue patterns. Kafka replay is limited to available records; queue messages can be redelivered until acknowledged, so neither design should be assumed to provide universal single delivery.',
          },
        ].map((item, i) => (
          <div key={i} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '20px 24px', marginBottom: 16 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--red,#ff4757)', marginBottom: 8, fontFamily: 'var(--font-mono)' }}>✕ &quot;{item.wrong}&quot;</div>
            <div style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.7 }}>{item.right}</div>
          </div>
        ))}
      </section>

      <Divider />

      {/* ── Part 06 — Real World ─────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="story">
        <SectionTag text="// Part 06 — Real World" />
        <div style={{
          fontSize: 10, fontWeight: 700, letterSpacing: '.12em',
          textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 12,
          fontFamily: 'var(--font-mono)',
        }}>
          💼 What This Looks Like at Work
        </div>
        <SectionTitle>Choosing a Stack for a New Data Platform — From Scratch</SectionTitle>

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
            Scenario — E-commerce Startup · First Data Engineer Hire
          </div>

          <Para>
            You are the first data engineer at a 3-year-old e-commerce startup. The
            company has a MySQL production database, a Shopify store, and a Stripe
            integration. They have no data platform. Your manager asks you to propose a
            stack within your first two weeks.
          </Para>

          <Para>
            Your thinking process — mapped to the eleven categories:
          </Para>

          <Para>
            <strong>Category 3 (Ingestion):</strong> Two sources need to be connected —
            the internal MySQL database and Shopify. Airbyte offers self-managed software
            and connectors for both, subject to current connector support and license terms.
            You propose evaluating Airbyte for Shopify (a pre-built connector may save time)
            and custom Python for MySQL (more control over tables and incremental logic).
            Self-hosting still incurs infrastructure and maintenance costs.
          </Para>

          <Para>
            <strong>Category 5 (Storage):</strong> The company already uses AWS for its
            application infrastructure. S3 is the natural choice — no new vendor, existing
            IAM permissions, and the team already knows it.
          </Para>

          <Para>
            <strong>Category 7 (Warehouse):</strong> The team is four analysts and one data
            scientist, all comfortable with SQL. Snowflake is analyst-friendly and has a
            pay-per-use model that may be affordable at this scale. BigQuery is also viable.
            Estimate and monitor compute, storage, and other charges for both; BigQuery offers
            on-demand and capacity pricing, and actual predictability depends on usage patterns.
          </Para>

          <Para>
            <strong>Category 8 (Processing):</strong> Data volume is small — a few million
            rows total. For this illustrative SQL workload, dbt running transforms inside
            Snowflake may be sufficient and simpler to operate than introducing Spark.
            Validate performance, costs, and operational needs before deciding.
          </Para>

          <Para>
            <strong>Category 9 (Orchestration):</strong> For a two-person data team building
            a new platform, you compare a managed orchestrator with a simple scheduler and
            Airflow. Prefect Cloud is one option to evaluate; check current pricing, deployment,
            team skills, operational responsibilities and recovery requirements before deciding.
            Migration later has its own cost, so document the reason for the initial choice.
          </Para>

          <Para>
            <strong>The decision principle:</strong> Every choice was made based on the
            team's current scale, skills, and constraints — not based on what the biggest
            companies use. A two-person team building a data platform for 10M events per
            day does not need the same stack as a team handling 1 billion events. Matching
            tool choices to actual requirements is one of the most valuable skills a
            data engineer develops over time.
          </Para>
        </div>
      </section>

      <Divider />

      {/* ── Part 07 — Interview Prep ─────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="prep">
        <SectionTag text="// Part 07 — Interview Prep" />
        <SectionTitle>5 Interview Questions — With Complete Answers</SectionTitle>

        {[
          {
            q: 'Q1. What is the difference between Apache Kafka and a traditional database? When would you use each?',
            a: `Kafka and a traditional database solve fundamentally different problems and are not interchangeable.

A relational database commonly stores the current state of things — the latest value of every record. When a customer updates their address, an application may overwrite the old address, although audit or history tables can preserve earlier values. Queries can ask "what is the current state?" You can insert, update, delete, and query data; retention depends on the system and its policies.

Kafka is optimised for an append-oriented sequence of events. If an application publishes an "address_changed" event, it can record the change without overwriting an earlier event immediately. Kafka orders records within each partition, not globally across a topic. Retention and compaction determine which records remain available; the log is not automatically a permanent history of every change.

Use a database when you need to query current entity state and perform transactional operations. Use Kafka to stream events between systems or process data in real time. An audit history requires an explicit capture, retention, integrity and access design; Kafka alone does not guarantee completeness. In a data platform, both may coexist: the database stores current state, Kafka streams changes, and a lake retains history according to its configured policy.`,
          },
          {
            q: 'Q2. How do you choose between dbt and Apache Spark for a data transformation task?',
            a: `The decision comes down to workload, scale, skill set, cost, latency, and operational complexity. dbt and Spark play different roles and can also be used together.

dbt manages transformation models, tests, and dependencies and submits work to a supported data platform such as Snowflake, BigQuery, or Spark. SQL models run on that platform; supported platforms can also run dbt Python models. Models can read and write data, so storage and compute costs still apply. dbt can be a good choice where the platform, team's skills, and transformation needs align.

Spark is a distributed processing engine that can run across a cluster of machines. It can be a good choice for distributed processing, complex transformations, Apache Spark Structured Streaming, or reading heterogeneous sources such as S3, databases and Kafka. Other platforms may also support some of these requirements; benchmark the actual alternatives.

In practice: consider the simplest platform that satisfies the requirements. If a warehouse transformation is slow, inspect its query profile before assuming Spark is needed. Partition pruning, clustering where appropriate, and materialisation can help particular workloads; measure their effects and costs. Choose Spark when it better meets a demonstrated requirement, not merely because the data has crossed a fixed size.`,
          },
          {
            q: 'Q3. Why might a company use both a data lake (S3/ADLS) and a data warehouse (Snowflake/BigQuery) rather than just one?',
            a: `Data lakes and data warehouses each have strengths the other lacks, and using both allows you to optimise each storage layer for what it is actually good at.

Object storage (S3, ADLS) can be economical for raw data, historical archives, large binary files, and data that may need reprocessing. A rough illustrative storage-only range of $0.02–0.05 per GB-month is not a quote: verify region, storage class, tiers, requests and transfer charges. Per-object limits and retention policies still apply. Raw files require schema knowledge, and query performance depends on their format, layout, engine and workload.

Warehouse storage pricing may be in a comparable range, but $0.02–0.04 per GB-month is only an illustration, not a current quote. Compute can be a substantial additional cost: frequent or poorly optimised queries consume resources. Warehouses provide SQL optimisation, schema and access-control features, but a claimed 10–100× speed advantage is not a universal benchmark; compare representative queries and total costs.

One common architecture uses both: raw and intermediate data live in S3/ADLS, and selected clean or aggregated data is loaded into a warehouse. Other architectures query lake data directly or keep multiple layers in a warehouse. Decide what to retain, where to run queries, and when to delete data using workload, recovery, governance and cost requirements; history is not automatically unlimited.`,
          },
          {
            q: 'Q4. What is an orchestrator and what problem does it solve that a cron job does not?',
            a: `A cron job is a Unix scheduler — it runs a command at a specified time. It solves the basic problem of "run this script at 2 AM every day." For simple single-step pipelines with no dependencies, cron is perfectly adequate.

An orchestrator like Airflow solves the more complex problems that appear as soon as a pipeline has multiple steps with dependencies.

Dependency management: an orchestrator ensures step B only runs after step A completes successfully. A cron job has no awareness of other jobs — if you schedule step A at 2 AM and step B at 3 AM, and step A takes 90 minutes due to a large data volume, step B starts before A finishes, producing incorrect results.

Failure handling: an orchestrator can record failures, retry according to a configured policy and send configured alerts. A cron-based system can also log, alert and retry, but the team must build or integrate those capabilities.

Visibility: many orchestrators provide a UI showing runs, task states, durations and logs. A cron-based system can obtain visibility through separate logging and monitoring tools.

Backfill: an orchestrator can support re-running missed periods with the right parameters. Cron does not supply historical execution tracking by itself; a script or separate system can implement it. Either approach needs idempotent writes and reconciliation.`,
          },
          {
            q: 'Q5. A startup is just beginning to build a data platform. What minimum viable stack would you recommend and why?',
            a: `For a startup in the early stages — say Series A with fewer than 50 employees and a small data team — I would recommend the simplest possible stack that solves the actual problems, not the stack that scales to a billion events.

For ingestion, I would evaluate Airbyte's self-managed offering for supported SaaS sources (Salesforce, HubSpot, Stripe) and custom Python scripts for internal databases. Check current connector capabilities and license terms, and include hosting and maintenance costs. Compare those costs against the current pricing of managed alternatives such as Fivetran.

For storage, I would use the cloud the engineering team already uses — S3 if they are on AWS, ADLS if on Azure. No new vendor to evaluate, existing IAM policies apply.

For transformation, I would evaluate dbt Core running SQL transforms inside a supported warehouse. For this startup's SQL workloads, it may avoid the need to operate Spark; a streaming or specialised requirement could change that decision.

For the warehouse, I would compare Snowflake and BigQuery based on cloud preference, SQL features, expected usage and measured costs. Snowflake's trial is limited by time and usage balance; BigQuery has a free on-demand query allowance, with separate storage and other charges. Neither offer guarantees the startup will remain within free usage.

For orchestration, I would use Prefect Cloud or a simple Airflow instance on a small cloud VM. At startup scale, a complex Airflow deployment on Kubernetes is over-engineered.

I would defer a table format (Delta Lake, Iceberg) or a separate quality tool if the workload does not justify them. dbt's built-in tests provide a starting point, supplemented with business checks and monitoring. The goal at startup phase is to get reliable data in front of analysts quickly — not to build a platform that scales to petabytes.`,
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
            q: 'Trying to learn every tool in every category before applying for jobs',
            a: 'Part 01 and the Misconceptions section explain how category knowledge transfers across tools. Some postings require specific hands-on experience; prioritize the categories and products relevant to your target roles and build evidence rather than trying to master every tool first.',
          },
          {
            q: 'Reaching for Apache Spark by default because it sounds like the "serious" choice for a resume',
            a: 'Part 03\'s Processing Engines Callout explains the risk of using Spark by default. dbt and warehouse SQL may be simpler for some workloads, but the previously stated 80% figure is unverified. Evaluate the workload, operational cost and latency before choosing.',
          },
          {
            q: 'Assuming a specific tool listed in a job posting is a hard requirement rather than a category signal',
            a: 'Part 05\'s sample JD walkthrough shows that concepts can transfer between tools such as Prefect and Airflow or Redshift and Snowflake. Employers may still require specific hands-on experience, so read the actual posting and describe transferable evidence accurately.',
          },
          {
            q: 'Copying a FAANG-scale stack (multi-cluster Kafka, Kubernetes-managed Airflow, Iceberg) for a small team\'s first data platform',
            a: 'Part 04\'s three company stacks and the Key Takeaways both warn against this directly — matching tool choices to actual current scale, not aspirational future scale, is called one of the most valuable skills a data engineer develops. The startup stack in Part 06\'s Real World walkthrough shows what right-sized choices actually look like.',
          },
          {
            q: 'Treating object storage and a data warehouse as redundant, and trying to pick only one',
            a: 'Interview Prep Q3 and this lesson\'s Misconceptions section explain why some platforms use both: object storage for raw data and a warehouse for selected analytical workloads. Neither unlimited retention nor a fixed performance advantage is guaranteed.',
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
            error: `AnalysisException: Resolved attribute(s) missing from child — column 'order_amount' not found in schema`,
            cause: 'A Spark transformation is referencing a column that cannot be resolved in the input schema. An upstream column may have been renamed or dropped, or a previous projection or join may have removed it. A dbt model running on Spark can surface a similar underlying engine error.',
            fix: 'Inspect the source schema and each projection or join, then validate expected columns at ingestion. dbt compile generates SQL for inspection but does not guarantee that runtime column references exist. Execute the compiled SQL or run an appropriate model build and schema checks against a representative test environment before deployment. Configure and test Delta Lake schema-evolution behavior for the actual engine and change; alert on incompatible changes.',
          },
          {
            error: `Snowflake: Query exceeded the maximum allowed runtime of 3600 seconds and was aborted`,
            cause: 'A query exceeded its configured runtime limit. Possible contributors include a large scan, expensive joins, insufficient resources, contention, or a large window calculation. The 3600-second limit is illustrative, not necessarily the account default. A global window is not inherently wrong and may be required by the calculation.',
            fix: 'Inspect the query profile and execution plan for expensive operators, scanned versus pruned micro-partitions, joins, and resource contention. Consider selective filters, appropriately sized compute, or materialising intermediate results. Evaluate clustering keys only when the workload justifies their maintenance cost. Add PARTITION BY only when grouping the window by that key matches the intended result; it changes the calculation.',
          },
          {
            error: `KafkaError: OFFSET_OUT_OF_RANGE — consumer position is outside the available partition offsets`,
            cause: 'The requested offset can be outside the partition\'s available range, for example after retention removed old segments or after an invalid seek. A 48-hour lag alone does not establish the cause. Compaction may remove individual records and leave offset gaps; a consumer normally advances to the next available record rather than treating every gap as out of range.',
            fix: 'Pause and document the affected group, partition, committed position, available earliest/latest offsets, and downstream impact. Investigate retention, consumer lag, and recovery options such as a trusted archive, source replay, or snapshot plus reconciliation. Resetting to earliest can skip already-expired records; resetting to latest can skip more. Obtain the data owner\'s decision before changing offsets, then reconcile and alert on lag and retention risk.',
          },
          {
            error: `dbt: Found 2 models, 0 tests, 0 snapshots — WARNING: No tests found`,
            cause: 'This is not an error but a critical warning. dbt models were created without any tests defined in the schema.yml files. Without tests, dbt has no way to validate that the data in these models is correct. Silent data quality issues can persist undetected for weeks.',
            fix: 'Define tests that fit the model: unique and not_null for a genuine primary key, accepted_values for constrained categories, and relationships for applicable foreign keys. A relationships test excludes nulls, so add not_null separately when required. Add freshness, reconciliation and business-rule checks as appropriate. The claim that these four tests catch 80% of issues is unverified; require documented, meaningful tests rather than all four indiscriminately.',
          },
          {
            error: `Airflow: <ingest_orders> timed out; downstream <bronze_to_silver> is upstream_failed`,
            cause: 'The ingestion task failed after its timeout. With the default all_success trigger rule, a dependent task does not run when its upstream fails and may be marked upstream_failed rather than failed. States depend on the declared dependencies and trigger rules; not all downstream tasks necessarily have the same outcome.',
            fix: 'Inspect ingestion logs, source health, data volume, and the configured timeout before changing limits. Tune the timeout when justified, alert on delayed ingestion or missed freshness targets, and configure retries for transient failures. Verify trigger rules, alerting, and the final DAG-run state using a representative failure test.',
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
        <SubTitle>Why a window partition is a correctness decision</SubTitle>
        <CodeBox label="Global and per-region totals answer different questions">{`-- sales: (region='A', amount=10), (region='B', amount=20)
SELECT region, amount,
       SUM(amount) OVER () AS global_total,
       SUM(amount) OVER (PARTITION BY region) AS region_total
FROM sales;

region  amount  global_total  region_total
A       10      30            10
B       20      30            20

Use the global total when the question asks about all rows;
partition only when the question asks for a per-region result.`}</CodeBox>
      </section>

      {/* ── Key Takeaways ────────────────────────────────────────────── */}

      <DEWorkshop title="Choose a small stack with an evidence table"
        objective="Select tools by workload requirements and operational evidence instead of popularity."
        prerequisites="How Data Moves Through a Company; identify ingestion, storage, transformation and serving.">
        <p>You have two engineers, a PostgreSQL source, 2 GB of daily changes and a dashboard needed by 09:00. Start with the smallest architecture that can meet those requirements: bounded extraction, durable storage, SQL transformations, scheduling, tests and monitoring. A stream processor is useful only when a measured requirement calls for it.</p>
        <h3>Evaluate one category at a time</h3>
        <WorkshopCode>{`Requirement             Evidence to collect in a proof of concept
Incremental ingestion   Updates, deletes, initial snapshot and restart behavior
Transformations         Correct joins, incremental builds and reproducible tests
Orchestration           Dependency handling, backfill controls and failure recovery
Storage                 Query latency, retention, access controls and restore
Operating cost          Compute + storage + requests + egress + engineering time
Portability             Export format, metadata access and migration procedure`}</WorkshopCode>
        <p>Compare two candidates against the same dataset and acceptance tests. Record runtime, scanned bytes, recovery steps and operator effort. “Managed” moves some infrastructure duties to a provider; it does not transfer ownership of metric definitions, broken source contracts or incident communication.</p>
        <h3>Try it: a portable quality check</h3>
        <p>Run this fictional fixture in SQLite or PostgreSQL to test an order-grain uniqueness
          contract. The expected result identifies order 101 twice. A real check must also
          define the dataset snapshot, null-key policy, response to failure and accountable owner.</p>
        <WorkshopCode>{`WITH orders(order_id) AS (VALUES (101), (101), (102), (103))
SELECT order_id, COUNT(*) AS copies
FROM orders
GROUP BY order_id
HAVING COUNT(*) > 1;
-- Expected: order_id 101, copies 2`}</WorkshopCode>
        <h3>Practice: respond to a new requirement</h3>
        <p>The fraud team now needs a signal within 10 seconds, but finance still needs a daily reconciled total. Decide whether to replace the entire batch platform or introduce a separate path. State how the two outputs will be reconciled.</p>
        <WorkshopAnswer>
          <p>A separate event path can serve the time-sensitive decision while the batch path remains the reconciled reporting source. Measure latency from the business event to the decision, including ingestion and serving. Define a shared event identifier and reconcile provisional event totals with settled financial records. Replacing working daily reporting is not required simply because one consumer needs lower latency.</p>
          <p>Assessment: name a tool you rejected, the requirement it failed, the evidence behind that decision, and the trigger that would justify revisiting it.</p>
        </WorkshopAnswer>
        <p>Tool tutorials: <a href="/learn/apache-kafka">Kafka</a>, <a href="/learn/dbt">dbt</a> and <a href="/learn/snowflake">Snowflake</a>. Product versions and compatibility must be checked when executing a tool-specific lab.</p>
      </DEWorkshop>

      <KeyTakeaways items={[
        'Common data-platform tools can be grouped into eleven categories: Languages, Source Systems, Ingestion, Message Brokers, Object Storage, Table Formats, Warehouses, Processing Engines, Orchestration, Serving, and Quality/Observability. Infrastructure tools may sit alongside this map, and quality is cross-cutting.',
        'Tools and categories evolve. Learning the underlying problems helps you evaluate and learn related tools; the time needed depends on their complexity and your experience.',
        'Python and SQL are valuable foundations. Language and tool choices depend on the role and stack; the claim that these two languages cover exactly 80% of production work is unverified.',
        'Managed ingestion connectors (Fivetran, Airbyte) can save engineering time for supported sources. Custom Python offers control for internal databases and non-standard sources. Compare connector support, licenses, and total operating costs.',
        'Message brokers such as Kafka decouple producers from consumers. Independent consumer groups can read available retained records at their own pace; retention, compaction, failure handling, and idempotency still matter.',
        'Object storage (S3, ADLS) and warehouses (Snowflake, BigQuery) can complement one another. Retention, cost, query performance, and data placement depend on the chosen services and workload.',
        'Table formats (Delta Lake, Iceberg, Hudi) provide transactional metadata, time travel, and schema-evolution capabilities with compatible components. Retention and engine support limit the available guarantees; lakehouses coexist with lakes and warehouses.',
        'dbt manages transformation workflows on supported data platforms, while Spark is a processing engine. Compare requirements and benchmarks; fixed data-size thresholds and an 80% workload share are not established rules.',
        'Orchestrators such as Airflow can add dependency management, retries, visibility, and backfill beyond a simple cron schedule. Match the operational solution to the pipeline rather than assuming every workload needs the same tool.',
        'Match your stack to your current workload and team, not automatically to what FAANG uses. A two-person team may not need Kubernetes-managed Airflow, multi-cluster Kafka, and Apache Iceberg. Simplicity can reduce operational burden when it still meets reliability and growth requirements.',
      ]} />

      <section style={{ marginTop: 40 }} aria-label="Official references">
        <SubTitle>Official references for this lesson</SubTitle>
        <Para>
          Product capabilities, licenses, and prices change. Check the current
          {' '}<a href="https://docs.getdbt.com/docs/build/python-models">dbt Python model documentation</a>,
          {' '}<a href="https://docs.getdbt.com/reference/commands/compile">dbt compile documentation</a>,
          {' '}<a href="https://docs.getdbt.com/reference/resource-properties/data-tests">dbt data tests</a>,
          {' '}<a href="https://kafka.apache.org/41/javadoc/org/apache/kafka/clients/consumer/KafkaConsumer.html">Kafka consumer documentation</a>,
          {' '}<a href="https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/tasks.html">Airflow task dependencies</a>,
          {' '}<a href="https://docs.snowflake.com/en/sql-reference/functions-window-syntax">Snowflake window functions</a>,
          {' '}<a href="https://iceberg.apache.org/docs/1.8.0/maintenance/">Iceberg snapshot maintenance</a>,
          {' '}<a href="https://learn.microsoft.com/en-us/azure/storage/blobs/data-lake-storage-namespace">Azure hierarchical namespaces</a>,
          {' '}<a href="https://learn.microsoft.com/en-us/fabric/data-factory/incremental-copy-job">incremental copy modes</a>,
          {' '}<a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/upload-objects.html">S3 object uploads</a>,
          {' '}<a href="https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html">SQS delivery and visibility</a>,
          {' '}<a href="https://cloud.google.com/bigquery/pricing">BigQuery pricing</a>,
          {' '}<a href="https://docs.snowflake.com/en/user-guide/admin-trial-account">Snowflake trial terms</a>,
          {' '}<a href="https://docs.aws.amazon.com/redshift/latest/mgmt/serverless-whatis.html">Redshift Serverless</a>,
          {' '}<a href="https://docs.airbyte.com/community/licenses/license-faq">Airbyte licensing</a>, and
          {' '}<a href="https://docs.aws.amazon.com/wellarchitected/latest/framework/shared-responsibility.html">AWS shared responsibility</a>.
        </Para>
      </section>

    
      {/* ── Next Module CTA ──────────────────────────────────────────────── */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '24px', marginTop: 40 }}>
        <p style={{ fontSize: 10, color: 'var(--muted)', letterSpacing: '.12em', textTransform: 'uppercase', fontFamily: 'var(--font-mono)', fontWeight: 700, margin: '0 0 10px' }}>
          What comes next
        </p>
        <p style={{ fontSize: 15, color: 'var(--text)', lineHeight: 1.85, margin: '0 0 20px' }}>
          Lesson 05 compares data engineers, analysts, scientists, and ML engineers — common responsibilities, overlaps, and how to choose work that matches your interests.
        </p>
        <Link href="/learn/data-engineering/de-vs-other-roles" style={{ background: '#00e676', color: '#000', padding: '11px 24px', borderRadius: 7, fontWeight: 700, fontSize: 13, textDecoration: 'none', display: 'inline-block' }}>
          Lesson 05 → Data Engineer vs Analyst vs Scientist vs ML Engineer
        </Link>
      </div>
    </LearnLayout>
  )
}
