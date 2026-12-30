import type { Metadata } from 'next'
import { LearnLayout } from '@/components/content/LearnLayout'
import Link from 'next/link'
import { Callout } from '@/components/content/Callout'
import { KeyTakeaways } from '@/components/content/KeyTakeaways'
import { DEWorkshop, WorkshopCode, WorkshopAnswer } from '@/components/content/DEWorkshop'

export const metadata: Metadata = {
  title: 'What is Data Engineering? — Data Engineering | Chaduvuko',
  description:
    'The clearest explanation of data engineering you will find anywhere — the role, the lifecycle, what DEs actually do day to day, and how to break into the field.',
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
  <h4 style={{
    fontSize: 15, fontWeight: 700, color: 'var(--text)', marginBottom: 10,
  }}>{children}</h4>
)

const Para = ({ children }: { children: React.ReactNode }) => (
  <p style={{
    fontSize: 15, color: 'var(--text)', lineHeight: 1.9, marginBottom: 20,
  }}>{children}</p>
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

export default function WhatIsDataEngineeringModule() {
  return (
    <LearnLayout
      title="What is Data Engineering?"
      description="The role, the lifecycle, what DEs actually do, and how to break in."
      section="Data Engineering — Lesson 02"
      readTime="50 min"
    >

      {/* ── Part 01 — The Definition ─────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 01 — The Definition" />
        <SectionTitle>The One Sentence Definition — And Why Every Other One Fails</SectionTitle>

        <Para>
          Search for "what is data engineering" and you will find definitions full of jargon:
          "building scalable data infrastructure", "designing ETL pipelines", "enabling data-driven
          decision making." These definitions are not wrong. They are just useless to someone who
          does not already know what the words mean.
        </Para>

        <Para>
          Here is the definition that actually explains it:
        </Para>

        <HighlightBox>
          <div style={{
            fontSize: 18, fontWeight: 800, color: 'var(--text)',
            lineHeight: 1.6, fontFamily: 'var(--font-display)',
            letterSpacing: '-0.5px',
          }}>
            A data engineer builds and maintains the systems that move data from where it is created
            to where it needs to be used — reliably, at scale, and automatically.
          </div>
        </HighlightBox>

        <Para>
          Let us break that down word by word, because every word is doing work.
        </Para>

        <Para>
          <strong>"Builds and maintains"</strong> — this is an engineering job. You write code,
          design systems, and then keep those systems running. You are not just clicking buttons
          in a dashboard. You are responsible for what you build even after it is deployed.
          When it breaks at 3am, it is your pipeline.
        </Para>

        <Para>
          <strong>"Systems that move data"</strong> — data does not move by itself. Consider a
          hypothetical DoorDash order in an illustrative delivery-app architecture: an order placed
          on a phone might travel to a database, then to a data lake, a warehouse, and a dashboard.
          Each step is a system that someone built; this example does not claim to describe
          DoorDash's actual infrastructure. Other architectures can query operational data
          directly or use a different sequence, depending on how the data is used.
        </Para>

        <Para>
          <strong>"From where it is created to where it needs to be used"</strong> — data is created
          in operational systems (apps, sensors, APIs). It needs to be used in analytical systems
          (dashboards, ML models, reports). Operational and analytical workloads may share a
          database when that suits their needs. Separate analytical systems or replicas can help
          isolate demanding workloads. The data engineer helps bridge the gap between sources
          and consumers, choosing an architecture for the workload.
        </Para>

        <Para>
          <strong>"Reliably, at scale, and automatically"</strong> — these three words are what
          separate data engineering from just writing a one-time script. Reliably means the system
          handles failures gracefully and the output can be trusted. At scale means meeting agreed
          workload and growth targets, which may be far more or less than 100×. Automatically means humans do not have to
          trigger it — it runs on a schedule or in response to events, without anyone pressing a button.
        </Para>
      </section>

      <Divider />

      {/* ── Part 02 — The Data Engineering Lifecycle ─────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 02 — The Full Lifecycle" />
        <SectionTitle>The Data Engineering Lifecycle — End to End</SectionTitle>

        <Para>
          This lifecycle is a useful way to examine many data projects; actual systems can combine,
          omit, reorder, or repeat activities. Use it to identify responsibilities, relevant tools,
          dependencies and the evidence needed to decide whether the result meets its purpose.
        </Para>

        <Para>
          The six activities below follow one common flow. Operations spans all of them, and
          transformation may occur before or after a storage or serving boundary. Teams revisit
          earlier decisions as requirements change.
        </Para>

        {[
          {
            num: '01',
            color: '#00e676',
            phase: 'Generation',
            subtitle: 'Data is born',
            desc: `Data starts its life in source systems — the operational applications that run the business. A user places an order: the order management system writes a record to a PostgreSQL database. A payment is processed: the payment system writes to its own MySQL database. A delivery agent moves: their phone sends a GPS coordinate to a Kafka stream. A customer clicks a button: the web analytics system logs the event.

Data engineers do not usually build these source systems — that is the job of software engineers. But data engineers must deeply understand them: their schema, their update frequency, their volume, their reliability, and their quirks. Because everything downstream depends on the source.`,
            what: 'Understand source systems, their schemas, volume, and update patterns.',
          },
          {
            num: '02',
            color: '#7b61ff',
            phase: 'Ingestion',
            subtitle: 'Data is moved into the data platform',
            desc: `Ingestion is the process of pulling data from source systems and bringing it into the data platform — the centralised storage infrastructure the data team controls. This is often the first thing a data engineer builds when joining a company.

Ingestion can be batch (pull data from the source every hour, or every day) or streaming (capture events as they happen, in near real-time). The choice depends on how fresh the data needs to be for its downstream use cases. Reliable ingestion plans for source unavailability, safe retries, alerting, and catching up. Incremental ingestion can reduce repeated reads at scale; a full refresh can still be appropriate for a small source or when requirements make it preferable. Compare source load, correctness, and cost.`,
            what: 'Build connectors that reliably extract data from sources into the platform.',
          },
          {
            num: '03',
            color: '#f97316',
            phase: 'Storage',
            subtitle: 'Data is persisted in the right place',
            desc: `In one common architecture, raw ingested data is stored before further processing. Other designs transform it in memory or in transit before landing it. The choice of storage system depends on what the data will be used for, how large it is, how it will be queried, and what the cost constraints are.

One common design lands raw data in a data lake backed by object storage such as Amazon S3, Azure Data Lake Storage, or Google Cloud Storage. It can retain source data in its original format, with access controls and schema validation appropriate to the system. Retention and deletion policies determine how long the data remains; an archive is not automatically permanent. In this example, processed and structured data is then loaded into a data warehouse optimised for analytical SQL queries. Other architectures may use different storage and processing stages.`,
            what: 'Decide where data lives at each stage and maintain those storage systems.',
          },
          {
            num: '04',
            color: '#facc15',
            phase: 'Transformation',
            subtitle: 'Data is cleaned, enriched, and reshaped',
            desc: `Raw ingested data is almost never directly usable for analysis. It needs to be cleaned (remove duplicates, fill nulls, fix encoding issues), standardised (unify date formats, currency units, category names), enriched (join with reference data, derive new fields), and aggregated (compute daily totals, rolling averages, cohort metrics).

Transformation is where the most complex business logic lives, and where most data quality issues are caught — or introduced, if the transformations are not carefully tested. This phase is where tools like dbt (data build tool) operate: writing transformation logic in SQL, version-controlled and tested like software code.`,
            what: 'Write and maintain transformation logic that turns raw data into trusted, analysis-ready data.',
          },
          {
            num: '05',
            color: '#4285f4',
            phase: 'Serving',
            subtitle: 'Data is made available to consumers',
            desc: `Transformed data needs to be made available to the people and systems that need it: business analysts running SQL queries, dashboards refreshing in Power BI or Tableau, data scientists training models in Python notebooks, and machine learning systems running inference in production.

Serving is not just about having data in a warehouse. It is about making sure the right people have access to the right data at the right granularity, with the right freshness, at the right cost. A dashboard that queries a poorly designed warehouse table and takes 4 minutes to load is not serving data — it is frustrating its users into ignoring it.`,
            what: 'Ensure data is accessible, performant, and trustworthy for every downstream consumer.',
          },
          {
            num: '06',
            color: '#ff4757',
            phase: 'Orchestration & Operations',
            subtitle: 'Everything runs automatically and stays healthy',
            desc: `A data pipeline is not a one-time script. It runs on a schedule — every hour, every day, after every upstream event. An orchestrator (a scheduler with dependency management) ensures that each step runs in the right order, handles failures by retrying or alerting, and provides visibility into what ran, when, and whether it succeeded.

Operations also means monitoring: tracking pipeline run times, data freshness, row counts, and quality metrics. When something breaks — and it always eventually breaks — the data engineer is the one who investigates, fixes, and prevents recurrence. This ongoing responsibility is what the word "maintains" in the definition refers to.`,
            what: 'Automate pipelines end-to-end, monitor their health, and fix failures.',
          },
        ].map((item) => (
          <div key={item.num} style={{
            display: 'flex', gap: 20, marginBottom: 28,
            alignItems: 'flex-start',
          }}>
            {/* Number + line */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
              <div style={{
                width: 40, height: 40, borderRadius: '50%',
                background: `${item.color}18`, border: `2px solid ${item.color}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 13, fontWeight: 900, color: item.color,
                fontFamily: 'var(--font-mono)',
              }}>
                {item.num}
              </div>
              <div style={{
                width: 2, flexGrow: 1, minHeight: 24,
                background: 'var(--border)', marginTop: 6,
              }} />
            </div>
            {/* Content */}
            <div style={{ flex: 1, paddingBottom: 8 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
                <span style={{
                  fontSize: 16, fontWeight: 800, color: 'var(--text)',
                  fontFamily: 'var(--font-display)', letterSpacing: '-0.3px',
                }}>
                  {item.phase}
                </span>
                <span style={{
                  fontSize: 11, fontWeight: 700, color: item.color,
                  fontFamily: 'var(--font-mono)', letterSpacing: '.08em',
                }}>
                  — {item.subtitle}
                </span>
              </div>
              <div style={{
                fontSize: 14, color: 'var(--muted)', lineHeight: 1.85,
                marginBottom: 10, whiteSpace: 'pre-line',
              }}>
                {item.desc}
              </div>
              <div style={{
                fontSize: 12, fontWeight: 700, color: item.color,
                fontFamily: 'var(--font-mono)', letterSpacing: '.06em',
                background: `${item.color}10`, border: `1px solid ${item.color}30`,
                borderRadius: 6, padding: '4px 10px', display: 'inline-block',
              }}>
                DE task: {item.what}
              </div>
            </div>
          </div>
        ))}

        <Callout type="info">
          <strong>The lifecycle is circular, not linear.</strong> A new data source is added — you
          go back to Generation and Ingestion. A new business question requires new metrics —
          you revisit Transformation. A downstream ML team needs lower latency — you redesign
          Serving. A data engineer is always somewhere in this cycle on multiple projects simultaneously.
        </Callout>

        <Para>
          For an example of storage retention and expiration controls, see
          {' '}<a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html">Amazon S3 Lifecycle documentation</a>.
        </Para>

        <TryThis>
          Pick any dashboard, report, or app feature you use regularly. Trace it
          backwards through the six phases above — where was the underlying data
          generated, how do you think it got ingested, where is it probably
          stored, what transformation likely produced the number you see, and
          how is it being served to you? You won't have the real answers, but
          the exercise of guessing forces you to think in phases instead of tools.
        </TryThis>
      </section>

      <Divider />

      {/* ── Part 03 — What a DE Actually Does ───────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 03 — The Actual Job" />
        <SectionTitle>What a Data Engineer Actually Does — The Real Task List</SectionTitle>

        <Para>
          Job postings describe data engineering in terms of technologies: "5 years Spark, Kafka,
          Airflow, dbt." That tells you what tools are used, not what work is done. Here is what
          the work actually looks like, described as tasks you will genuinely be asked to do.
        </Para>

        <SubTitle>Building and maintaining data pipelines</SubTitle>
        <Para>
          This is the core of the job. You write code — mostly Python and SQL — that extracts
          data from a source, transforms it, and loads it into a destination. You schedule that
          code to run automatically. You add monitoring so you know when it fails. You add
          retries so temporary failures do not require human intervention. You add data quality
          checks so bad data does not silently corrupt downstream reports. Then you maintain that
          pipeline as the source schema changes, as data volume grows, and as business requirements
          evolve. Ownership and the number of pipelines vary substantially by team and system.
        </Para>

        <SubTitle>Designing data models</SubTitle>
        <Para>
          When data arrives in your warehouse, how should it be organised? What tables should
          exist? What should each table contain? What should the primary keys be? How should
          tables join? How should historical changes be tracked? These are data modelling
          decisions, and they determine whether analysts can answer questions quickly and
          correctly, or spend hours writing complicated SQL to work around a poorly designed
          schema. Data engineers design and build these models, often in collaboration with
          analysts and data scientists.
        </Para>

        <SubTitle>Integrating new data sources</SubTitle>
        <Para>
          A new vendor sends a daily FTP file. The marketing team wants Salesforce data in
          the warehouse. The product team launches a new feature and its events need to be
          captured. Integrating a new data source means: understanding its format and schema,
          writing the ingestion code, handling its quirks and failures, transforming it to
          fit the existing data model, and documenting it for the team. The frequency of new
          integrations depends on the organization and workload.
        </Para>

        <SubTitle>Debugging data quality issues</SubTitle>
        <Para>
          An analyst reports that daily revenue numbers in the dashboard do not match the
          numbers from the finance team's report. The two numbers should be the same. They
          are not. Finding the discrepancy requires tracing data from the dashboard back
          through the warehouse, back through the pipeline, back to the source — identifying
          exactly where the numbers diverge and why. This kind of investigation is unglamorous
          but constant. It requires deep knowledge of every transformation the data has undergone
          and the patience to eliminate possibilities one by one.
        </Para>

        <SubTitle>Performance tuning</SubTitle>
        <Para>
          A pipeline that processed 1 GB of data in 10 minutes a year ago now processes
          50 GB and takes 8 hours. The dashboard that loaded in 3 seconds now takes 45 seconds.
          Performance degrades as data grows, and data engineers are responsible for finding
          and fixing the bottlenecks — repartitioning data, adding indexes, rewriting queries,
          compacting small files, upgrading cluster sizes, or redesigning the storage layout.
        </Para>

        <SubTitle>Collaborating with stakeholders</SubTitle>
        <Para>
          Data engineering exists to serve people who use data. That means constant collaboration
          with data analysts (who need reliable, fast data models), data scientists (who need
          clean feature data for training models), product managers (who need metrics to evaluate
          features), and business teams (who need dashboards to make decisions). A data engineer
          who only codes and never talks to stakeholders builds systems that do not actually
          meet the business's needs.
        </Para>

        <CodeBox label="Illustrative week's task list for a mid-level data engineer">{`Monday
  → Debug: revenue pipeline produced NULL for 3 stores yesterday
  → Root cause: source DB schema change added a new required field
  → Fix: update ingestion query, backfill yesterday's data
  → Deploy fix, verify output matches finance team's numbers

Tuesday
  → New task: integrate Salesforce leads data into warehouse
  → Connect to Salesforce API, understand pagination and rate limits
  → Write ingestion script, schedule daily run
  → Design staging table, write transformation to match CRM schema

Wednesday
  → Performance: morning refresh takes 4 hours, SLA is 2 hours
  → Profile: bottleneck is a single large table scan in dbt model
  → Fix: add partition filter, rewrite join order
  → Result: runtime drops to 45 minutes

Thursday
  → Schema review with analytics team for new product dashboard
  → Design fact table for funnel events
  → Review PR from junior DE — two issues with NULL handling
  → Write documentation for new Salesforce pipeline

Friday
  → On-call: pipeline alert fires at 7am — source API returned 503
  → Pipeline retried automatically 3 times, then dead-lettered
  → Confirm source recovered, trigger manual backfill
  → Post incident summary in Slack`}</CodeBox>
      </section>

      <Divider />

      {/* ── Part 04 — The Tool Landscape ────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 04 — The Tool Landscape" />
        <SectionTitle>The Tools — A Map, Not a Tutorial</SectionTitle>

        <Para>
          Data engineering has hundreds of tools. This is one of the most overwhelming parts
          for beginners — job postings list 15 technologies and it feels impossible to learn
          them all. Here is the key insight: <strong>tools change, categories do not.</strong>
          Learning what each category of tool is for gives you a foundation for learning
          specific tools. The time needed depends on the tool, your experience, and the depth
          and production responsibilities required.
        </Para>

        <Callout type="info">
          <strong>This section is a map, not a tutorial.</strong> Each category below gets its
          own dedicated track on Chaduvuko. Here we are establishing mental anchors — what
          category exists, what problem it solves, and which tools belong in it. Do not try
          to learn any of these deeply right now. Just know where they sit.
        </Callout>

        {[
          {
            category: 'Programming Languages',
            color: '#00e676',
            problem: 'Writing the actual logic of pipelines',
            tools: ['Python (primary)', 'SQL (essential)', 'Scala (Spark jobs)', 'Bash (automation)'],
            note: 'Python and SQL are common foundations, but languages and required depth depend on the role and organization.',
          },
          {
            category: 'Ingestion Tools',
            color: '#7b61ff',
            problem: 'Connecting to sources and moving data into the platform',
            tools: ['Azure Data Factory', 'AWS Glue', 'Fivetran', 'Airbyte', 'Kafka Connect', 'Custom Python scripts'],
            note: 'Many companies use a mix: managed connectors for standard sources, custom code for bespoke ones.',
          },
          {
            category: 'Storage — Data Lakes',
            color: '#f97316',
            problem: 'Storing raw and processed data at low cost, at any scale',
            tools: ['Amazon S3', 'Azure Data Lake Storage Gen2', 'Google Cloud Storage'],
            note: 'Compare each service’s storage interface, namespace, access controls, pricing and operational guarantees for the workload; capabilities differ.',
          },
          {
            category: 'Storage — Data Warehouses',
            color: '#facc15',
            problem: 'Fast analytical queries using SQL over large datasets',
            tools: ['Snowflake', 'Google BigQuery', 'Amazon Redshift', 'Azure Synapse Analytics'],
            note: 'Columnar storage, distributed query execution. Optimised for SELECT, not for high-volume INSERT.',
          },
          {
            category: 'Processing and Transformation',
            color: '#4285f4',
            problem: 'Transforming datasets, from local analysis to distributed processing',
            tools: ['Apache Spark', 'Apache Flink', 'dbt (SQL transformations)', 'Pandas (small data)'],
            note: 'Spark is often described as an industry standard for large-scale batch processing, and dbt as dominant for SQL-based transformation; those rankings need dated evidence. Spark and Flink are processing engines; pandas commonly runs locally. dbt manages transformation workflows and submits models to a supported data platform rather than replacing that platform’s processing engine.',
          },
          {
            category: 'Orchestration',
            color: '#ff4757',
            problem: 'Scheduling, sequencing, and monitoring pipeline runs',
            tools: ['Apache Airflow', 'Prefect', 'Dagster', 'AWS Step Functions', 'Azure Data Factory (also orchestrates)'],
            note: 'Airflow is often described as the most widely deployed; that ranking needs a dated source. Many orchestrators express dependencies as DAGs — directed acyclic graphs — while their execution and workflow models vary.',
          },
          {
            category: 'Streaming',
            color: '#00e676',
            problem: 'Processing data as it is generated, in real-time or near real-time',
            tools: ['Apache Kafka', 'AWS Kinesis', 'Azure Event Hubs', 'Google Pub/Sub', 'Apache Flink'],
            note: 'Kafka provides an event-streaming platform; Flink provides stateful stream processing. Other brokers and engines may better fit a given workload.',
          },
          {
            category: 'Data Quality & Observability',
            color: '#7b61ff',
            problem: 'Validating that data is correct, fresh, and complete',
            tools: ['Great Expectations', 'dbt tests', 'Monte Carlo', 'Soda', 'Custom SQL assertions'],
            note: 'This category is growing rapidly. Most mature teams have a dedicated data quality layer.',
          },
        ].map((item) => (
          <div key={item.category} style={{
            background: 'var(--surface)', border: '1px solid var(--border)',
            borderRadius: 12, padding: '20px 24px', marginBottom: 14,
          }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16, flexWrap: 'wrap' }}>
              <div style={{ flex: 1, minWidth: 200 }}>
                <div style={{
                  fontSize: 11, fontWeight: 700, color: item.color,
                  fontFamily: 'var(--font-mono)', letterSpacing: '.1em',
                  textTransform: 'uppercase', marginBottom: 4,
                }}>
                  {item.category}
                </div>
                <div style={{ fontSize: 13, color: 'var(--muted)', marginBottom: 10, lineHeight: 1.5 }}>
                  <strong style={{ color: 'var(--text)' }}>Solves:</strong> {item.problem}
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 8 }}>
                  {item.tools.map((t) => (
                    <span key={t} style={{
                      fontSize: 11, color: 'var(--muted)',
                      background: 'var(--bg2)', border: '1px solid var(--border)',
                      borderRadius: 20, padding: '2px 10px',
                      fontFamily: 'var(--font-mono)',
                    }}>{t}</span>
                  ))}
                </div>
                <div style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 1.6, fontStyle: 'italic' }}>
                  {item.note}
                </div>
              </div>
            </div>
          </div>
        ))}

        <Para>
          Reference: <a href="https://docs.getdbt.com/docs/introduction">dbt's introduction</a>
          {' '}describes its transformation workflow and data-platform integration.
        </Para>

        <TryThis>
          Find a real data engineering job posting and sort every tool it lists
          into the eight categories above. If a listed tool doesn't fit any
          category cleanly, that's worth investigating — either the category
          map needs a mental adjustment, or the posting is using non-standard
          terminology worth clarifying before you apply.
        </TryThis>
      </section>

      <Divider />

      {/* ── Part 05 — DE vs Other Roles ─────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 05 — Role Boundaries" />
        <SectionTitle>Data Engineer vs Data Analyst vs Data Scientist vs ML Engineer</SectionTitle>

        <Para>
          These four roles are constantly confused — even by hiring managers. The confusion
          happens because there is overlap at the edges, and because at small companies one
          person sometimes does parts of all four. But the core responsibilities are distinct,
          and knowing the boundaries will help you target the right jobs and have honest
          conversations about your career.
        </Para>

        <HighlightBox>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 20 }}>
            {[
              {
                role: 'Data Engineer',
                color: '#00e676',
                owns: 'The pipelines and the platform',
                question: 'Is the data getting where it needs to go, reliably?',
                daily: 'Python, SQL, pipeline code, infra, debugging, data modelling',
                analogy: 'The plumber who builds and maintains the pipes.',
              },
              {
                role: 'Data Analyst',
                color: '#7b61ff',
                owns: 'The analysis and the reports',
                question: 'What does the data tell us about the business?',
                daily: 'SQL, Excel, Tableau/Power BI, stakeholder presentations',
                analogy: 'The person who turns on the tap and analyses what comes out.',
              },
              {
                role: 'Data Scientist',
                color: '#f97316',
                owns: 'The models and the predictions',
                question: 'What will likely happen, and what factors drive it?',
                daily: 'Python (scikit-learn, pandas), statistics, model training, experimentation',
                analogy: 'The scientist who studies the properties of the water.',
              },
              {
                role: 'ML Engineer',
                color: '#4285f4',
                owns: 'The production ML systems',
                question: 'How do we serve model predictions reliably at scale?',
                daily: 'Python, model serving, MLOps, APIs, monitoring, feature stores',
                analogy: 'The engineer who builds the factory that produces filtered water at scale.',
              },
            ].map((item) => (
              <div key={item.role}>
                <div style={{
                  fontSize: 13, fontWeight: 800, color: item.color,
                  marginBottom: 10, fontFamily: 'var(--font-display)',
                }}>
                  {item.role}
                </div>
                <div style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 1.7, marginBottom: 6 }}>
                  <strong style={{ color: 'var(--text)' }}>Owns:</strong> {item.owns}
                </div>
                <div style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 1.7, marginBottom: 6 }}>
                  <strong style={{ color: 'var(--text)' }}>Core question:</strong> {item.question}
                </div>
                <div style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 1.7, marginBottom: 6 }}>
                  <strong style={{ color: 'var(--text)' }}>Daily tools:</strong> {item.daily}
                </div>
                <div style={{
                  fontSize: 12, color: item.color, lineHeight: 1.6,
                  fontStyle: 'italic', borderLeft: `2px solid ${item.color}`,
                  paddingLeft: 10, marginTop: 8,
                }}>
                  {item.analogy}
                </div>
              </div>
            ))}
          </div>
        </HighlightBox>

        <SubTitle>The critical dependency chain</SubTitle>

        <Para>
          These roles often collaborate along a dependency chain. Analysts and data scientists
          need data that is accessible and fit for their work, and ML deployment needs a model
          and an appropriate way to serve it. Reliable pipelines and data-quality practices help
          meet those needs, but a dedicated data engineer or feature store is not always required.
          The same person may take on several responsibilities, especially on a small team.
        </Para>

        <Para>
          Data engineering provides an important foundation. When pipelines or source data are
          unreliable, downstream work can suffer. An analyst saying "I don't trust this data,"
          or a data scientist saying "I spent 80% of my time cleaning data," is a reason to
          investigate source quality, definitions, transformations, and ownership together
          rather than assuming one team is always responsible. The 80% is an illustrative
          individual report, not a verified industry-wide statistic.
        </Para>

        <CodeBox label="An illustrative dependency chain — responsibilities can overlap">{`Raw data in source systems
         │
         ▼
  ┌─────────────────────────────────────────┐
  │         DATA ENGINEER                   │
  │  Builds pipelines, models data,         │
  │  ensures quality and reliability        │
  └────────────────┬────────────────────────┘
                   │ clean, trusted, structured data
         ┌─────────┴──────────┐
         ▼                    ▼
  DATA ANALYST          DATA SCIENTIST
  SQL queries           Python notebooks
  Dashboards            Model training
  Business reports      Experiments
         │                    │
         ▼                    ▼
  Business decisions    ML ENGINEER
                        Model deployment
                        Real-time serving
                        Production monitoring`}</CodeBox>
      </section>

      <Divider />

      {/* ── Part 06 — A Day in the Life ─────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 06 — A Day in the Life" />
        <SectionTitle>Illustrative Day in the Life — Junior Data Engineer</SectionTitle>

        <Para>
          This fictional composite illustrates tasks a junior data engineer might encounter.
          Responsibilities and schedules vary by employer, team, seniority, and production
          environment; it is not a report of a specific person's or company's routine.
        </Para>

        {[
          {
            time: '8:30 AM',
            title: 'Check overnight pipeline runs',
            desc: `Before opening email or Slack, you check the orchestration dashboard. Three pipelines ran overnight. Two succeeded. One failed — the daily sales aggregation from the South region stores. The error log says: connection timed out at step 3 of 7. You look at the source database — it was briefly unavailable at 2:14 AM during a maintenance window nobody told you about. The data is fine; the pipeline just needs to be re-run. You trigger a manual backfill for yesterday and move on.`,
          },
          {
            time: '9:15 AM',
            title: 'Standup with the data team',
            desc: `15 minutes. You share: pipeline failure was investigated and resolved, backfill running. The analyst on the team says the customer cohort report is showing unexpected numbers for last week's new user cohort. You take a note to investigate after standup. The data scientist asks if the feature pipeline for the new recommendation model will be ready by Thursday. You confirm it will.`,
          },
          {
            time: '9:30 AM — 12:00 PM',
            title: 'Investigate cohort report discrepancy',
            desc: `The analyst's numbers and your warehouse numbers diverge by about 12% for last week's new user cohort. You start at the dashboard and trace backwards. The dashboard query is correct. The warehouse table it reads from has the right row count. You check the transformation that builds that table — it joins user signups with device_type. You run the join manually and notice: the device_type table has duplicate rows for 8% of user IDs due to a schema change in the mobile app last week. The duplicate join is inflating the cohort. You fix the transformation, add a deduplication step, rebuild the affected partition, and document the root cause. Two and a half hours. This kind of detective work is a significant part of the job.`,
          },
          {
            time: '12:00 PM — 1:00 PM',
            title: 'Lunch break',
            desc: `Take it. Seriously. Data engineering work is mentally intensive. The habit of eating at your desk and working through lunch is common in the industry and leads directly to burnout.`,
          },
          {
            time: '1:00 PM — 3:30 PM',
            title: 'Build new data source integration',
            desc: `The business development team signed a new vendor last week. The vendor sends a daily CSV file via SFTP with store-level inventory data. You need to ingest it, transform it to match the existing inventory schema, and make it available in the warehouse by 8 AM each morning. You write the ingestion script in Python, test it against three days of historical files the vendor provided, handle two edge cases you find (some files use semicolons instead of commas, one date column has mixed formats), write the transformation in dbt, and schedule the pipeline in Airflow. Basic integration: 2.5 hours of focused work.`,
          },
          {
            time: '3:30 PM — 4:30 PM',
            title: 'Code review and documentation',
            desc: `A junior data engineer on the team submitted a PR for a new pipeline yesterday. You review it: the logic is correct but the error handling is missing, and there are no data quality checks. You leave detailed comments explaining both issues with examples. You also write documentation for the vendor pipeline you just built — what it does, where the source data comes from, what transformations are applied, what to do if it fails. Documentation nobody writes today becomes the debugging nightmare everyone fights with in six months.`,
          },
          {
            time: '4:30 PM — 5:30 PM',
            title: 'Feature pipeline for ML team',
            desc: `You work on the feature pipeline the data scientist asked about. It needs to produce a daily snapshot of each user's last 30 days of activity, aggregated into features the model expects. You write the SQL transformation, test it on a sample, and verify the output schema matches what the model training code expects. You commit and push. The data scientist will pick it up tomorrow.`,
          },
        ].map((item, i) => (
          <div key={i} style={{
            display: 'flex', gap: 20, marginBottom: 4,
            alignItems: 'flex-start',
          }}>
            <div style={{ flexShrink: 0, width: 90, paddingTop: 20 }}>
              <div style={{
                fontSize: 11, fontWeight: 700, color: 'var(--accent)',
                fontFamily: 'var(--font-mono)', letterSpacing: '.06em',
                lineHeight: 1.4,
              }}>
                {item.time}
              </div>
            </div>
            <div style={{
              flex: 1,
              background: 'var(--surface)', border: '1px solid var(--border)',
              borderRadius: 10, padding: '16px 20px', marginBottom: 8,
            }}>
              <div style={{
                fontSize: 14, fontWeight: 700, color: 'var(--text)',
                marginBottom: 8, fontFamily: 'var(--font-display)',
              }}>
                {item.title}
              </div>
              <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.8 }}>
                {item.desc}
              </div>
            </div>
          </div>
        ))}

        <Callout type="tip">
          <strong>What this day illustrates:</strong> Data engineers may build new systems,
          operate existing pipelines, debug incidents, and collaborate with other teams.
          The balance varies by organization and workload. Clear logs, useful error messages,
          and data-quality checks make systems easier to diagnose.
        </Callout>
      </section>

      <Divider />

      {/* ── Part 07 — Career and Salary ─────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 07 — Career Growth and Salaries" />
        <SectionTitle>Role Scope and Career Development</SectionTitle>

        <Para>
          Career titles, responsibilities, and compensation vary by employer, location, and
          level. Use current postings and employer disclosures when evaluating a role; this
          lesson does not provide a sourced salary survey or a guaranteed route into the field.
        </Para>

        <CodeBox label="Career scope can grow in several dimensions">{`Early-career scope:
  Complete well-defined pipeline tasks with review.
  Add tests, document assumptions, and investigate failures.

Independent ownership:
  Design and operate pipelines, define data contracts,
  measure reliability, and coordinate with data consumers.

Senior / staff-level scope (titles vary by employer):
  Make cross-system design decisions, lead reliability work,
  mentor others, and influence platform standards.

These are illustrative responsibility patterns, not universal job levels
or a promise of promotion. Compare the actual responsibilities in postings.`}</CodeBox>

        <SubTitle>Evidence that can support broader engineering scope</SubTitle>

        <Para>
          Employers may evaluate system ownership, production reliability, relevant scale,
          and the ability to explain design trade-offs. The relative importance of these factors,
          and their effect on title or compensation, depends on the role and employer.
        </Para>

        <SubTitle>Breaking in from a non-IT background</SubTitle>

        <Para>
          People enter data engineering from varied educational and professional backgrounds.
          There is no single route or guaranteed timeline: roles can require programming, SQL,
          data modeling, testing, and operational problem-solving, with expectations set by
          each employer.
        </Para>

        <Para>
          A practical starting plan is to learn Python and SQL, build projects whose inputs,
          transformations, tests, and failure recovery you can explain, and compare your evidence
          with current job postings. Cloud free-tier terms and certification availability change;
          verify current terms. Projects and credentials can demonstrate skills, but do not
          guarantee an interview or job.
        </Para>

        <Callout type="tip">
          <strong>When prior domain knowledge can help:</strong>{' '}
          Experience in finance, operations, supply chain, healthcare, or another domain can
          help you understand its data and workflows. Whether that background is valuable depends
          on the role; connect it to specific responsibilities rather than assuming it replaces
          engineering skills.
        </Callout>
      </section>

      <Divider />

      {/* ── Misconceptions ────────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="myth">
        <SectionTag text="// Misconceptions" />
        <SectionTitle>Five Misconceptions About Data Engineering</SectionTitle>

        {[
          {
            wrong: '"Data engineering is basically writing SQL queries to pull reports, like a more technical analyst"',
            right: 'Part 01\'s word-by-word definition explains that this is an engineering job — building and maintaining systems that run reliably, at scale, and automatically, not only running one-off queries. Part 05 illustrates how analysts and data engineers can collaborate on queries, pipelines, and platforms; responsibilities can overlap.',
          },
          {
            wrong: '"Once a pipeline is built and deployed, the work is basically done"',
            right: 'Part 03 and Part 06 show that operating and debugging existing pipelines are part of the work alongside building new systems. The balance depends on the team and its workload.',
          },
          {
            wrong: '"You need to master every tool in the ecosystem — Spark, Kafka, Airflow, dbt, and dozens more — before you\'re job-ready"',
            right: 'Part 04 opens by naming this exact overwhelm and resolving it directly: tools change, categories are useful mental anchors. Learning what problem each of the eight categories solves helps you approach a specific tool; learning time varies, and mastering every tool up front is not necessary.',
          },
          {
            wrong: '"A data engineer and a software engineer do fundamentally the same job, just with different tools"',
            right: 'Interview Prep Q2 contrasts common emphases: software engineers may build user-facing products or infrastructure, while data engineers often focus on data correctness, freshness, and queryability. Their systems and failure modes can differ, but the roles and engineering skills overlap.',
          },
          {
            wrong: '"Without a CS degree or formal software background, data engineering isn\'t realistically accessible"',
            right: 'Part 07 explains that people enter from varied backgrounds, while employers set role-specific requirements. Prior domain knowledge can be relevant, but it does not automatically replace the engineering skills or experience in a posting.',
          },
        ].map((item, i) => (
          <div key={i} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '20px 24px', marginBottom: 16 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--red,#ff4757)', marginBottom: 8, fontFamily: 'var(--font-mono)' }}>✕ &quot;{item.wrong}&quot;</div>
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
        <SectionTitle>An Illustrative First Task at a Product Startup</SectionTitle>

        <Para>
          This is a hypothetical work scenario, not a report about a specific employer or
          Chaduvuko learner outcome. Team assignments and responsibilities vary.
        </Para>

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
            Illustrative fictional scenario — D2C e-commerce startup · Week 1
          </div>

          <Para>
            You join a direct-to-consumer fashion startup as their second data engineer.
            They have 400,000 customers, $8 million in annual GMV, and a data team of one
            analyst who currently does everything manually.
          </Para>

          <Para>
            Your first task, given to you in the second week by your manager: "The growth
            team wants a daily dashboard showing our repeat purchase rate, broken down by
            acquisition channel and first-purchase category. They need it by next Friday.
            The data is available through Shopify and Google Analytics."
          </Para>

          <SubSubTitle>What this task requires — mapped to the lifecycle</SubSubTitle>

          <Para>
            <strong>Generation:</strong> You investigate the sources. Shopify has an API.
            Google Analytics has its own API. Both have rate limits and require authentication.
            In this scenario, Shopify order data goes back 3 years, assuming the necessary
            historical access has been granted. Shopify's Admin API normally provides access
            to the most recent 60 days of orders by default; older orders require approved
            access. Google Analytics availability depends on the property, data, report,
            and retention settings — it is not subject to a universal 90-day API lookback.
            Check <a href="https://shopify.dev/docs/api/admin-graphql/latest/queries/order">Shopify's order documentation</a>
            {' '}and <a href="https://support.google.com/analytics/answer/7667196?hl=en">Google's retention guidance</a>
            {' '}before planning the historical load.
          </Para>

          <Para>
            <strong>Ingestion:</strong> You write Python scripts to pull historical Shopify
            orders and daily Google Analytics acquisition data. You store raw JSON responses
            in the company's S3 bucket — creating the first data lake this company has ever had.
          </Para>

          <Para>
            <strong>Storage:</strong> You set up a Snowflake account (they have a free trial),
            create a raw schema, and load the extracted data. Now the data is queryable via SQL.
          </Para>

          <Para>
            <strong>Transformation:</strong> You write SQL to identify each customer's
            first-purchase category, calculate repeat purchases within 30/60/90 days, and
            aggregate by acquisition channel and category. UTM parameters describe attribution
            but are not guaranteed unique identifiers for joining sessions to orders. Establish
            an appropriate, permitted order/session linkage and agree on the attribution rule
            before joining; otherwise, use separately scoped aggregate reports and explain their
            limits. The <a href="https://developers.google.com/analytics/devguides/reporting/data/v1/rest/v1beta/properties/runReport">Google Analytics Data API</a>
            {' '}returns reports with requested dimensions and metrics, not an automatic order-level join.
          </Para>

          <Para>
            <strong>Serving:</strong> You connect Metabase (a free BI tool) to Snowflake.
            The analyst builds the dashboard on top of your data model in an afternoon.
          </Para>

          <Para>
            <strong>Orchestration:</strong> You write a simple Airflow DAG that runs the
            Shopify and Google Analytics ingestion every morning at 5 AM, aims to run the dbt
            transformations at 5:30 AM, and sends a Slack alert if anything fails. Explicit
            dependencies ensure transformations wait for successful upstream ingestion; freshness
            checks and alerts show whether the dashboard is ready by 9 AM. The schedule alone
            cannot guarantee that outcome if a source is late or a task fails.
          </Para>

          <Para>
            Total time: 4 days. What you just built in 4 days replaced a process that was
            taking the analyst 6 hours every Monday morning. This is the value of data
            engineering made concrete.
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
            q: 'Q1. How would you explain what a data engineer does to someone who has never worked in tech?',
            a: `I would use this analogy: imagine a city's water supply. Water starts in reservoirs, rivers, and underground sources — those are the source systems, the applications generating data. Someone needs to build the network of pipes, pumps, and treatment facilities that take raw water from those sources, clean and purify it, and deliver it safely to every home and business. Those are the data pipelines. The people who build and maintain that infrastructure are data engineers.

The water analogy works because it captures the key aspects: the raw material exists at the source, it needs to be transported, it needs to be cleaned, and the infrastructure must work reliably 24/7 because people depend on it. When the pipes break, people immediately feel the impact. When a data pipeline breaks, analysts cannot do their jobs and business decisions get made on stale or missing data.

Data engineering is infrastructure engineering — but the infrastructure moves data instead of water, electricity, or packages.`,
          },
          {
            q: 'Q2. What is the difference between a data engineer and a software engineer?',
            a: `Both roles write code and build systems, and their work overlaps. Software engineers may build products — applications that end users interact with — or internal infrastructure. Data engineers often build platforms and pipelines that data consumers (analysts, scientists, business teams) use. Both care about correctness and reliability; a data engineering role may put particular emphasis on data freshness, quality, and queryability.

The practical differences can show up in several ways. A software engineer working on an application may use a row-based operational database optimised for individual record access. A data engineer may use columnar analytical databases and distributed file systems for scanning many rows. Request latency and concurrent users can matter in operational systems; pipeline throughput, data freshness SLAs, and query performance can matter in data platforms. Either role can encounter both kinds of concern.

The skills overlap significantly — a data engineer must write clean, testable, maintainable code like any software engineer. The emphasis and systems vary by role, and data engineering is often considered a software engineering specialization. Large companies may define distinct roles, while one person at a small startup may do both.`,
          },
          {
            q: 'Q3. Why is data engineering considered a bottleneck at many companies?',
            a: `Data engineering can become a bottleneck because many data-related activities depend on accessible, usable data. Analysts cannot query data in an analytical system before it is available there. Data scientists need suitable data to train models, and product managers need trustworthy measurements to evaluate features. These consumers can be blocked when only one person or team can build the infrastructure they need, although responsibilities and available alternatives vary.

The bottleneck can be worsened by competing demands: incidents and maintenance consume capacity that might otherwise deliver new requests. Additional products, markets, sources and consumers can also increase integration work, but the growth rate depends on reuse, architecture and organizational choices rather than a universal multiplier.

The solution organisations use is a combination of: investing in self-service tooling so analysts can do more without engineering help; using managed ingestion platforms for standard sources; and maintaining a clear prioritisation process for engineering requests so the most valuable work is always at the top of the queue.`,
          },
          {
            q: 'Q4. What does "reliable" mean in the context of a data pipeline?',
            a: `Reliability in a data pipeline has four dimensions: it completes successfully, it produces correct output, it completes within the required time window, and it recovers gracefully when things go wrong.

Completing successfully means the pipeline can handle transient failures — a source database being briefly unavailable, a network timeout, a temporary API rate limit — and surface failures that need attention. Where safe, retry retryable errors with capped exponential backoff and jitter; make replay idempotent and avoid retrying permanent errors. Depending on the system, dead-letter queues can hold records that cannot be processed, and alerts can escalate failures when the retry budget or delivery objective is at risk.

Producing correct output means the data in the destination matches the data in the source, with all transformations applied correctly. This requires data quality checks: row count validation, null checks, range checks, and cross-system reconciliation against known totals.

Completing within the required time window means the pipeline respects its SLA — if the business needs yesterday's data available by 8 AM, the pipeline must finish by then under normal conditions and have enough slack to still meet SLA when volume is 2× normal.

Recovering gracefully can mean resuming from a checkpoint instead of starting from scratch, when the system supports it. Idempotency is a separate property: repeating the same operation has the same intended effect as applying it once. For example, replaying an order event should not add the same payment twice; safe handling still depends on stable identifiers, the sink, and the operation.

Production-grade reliability is measured against agreed correctness, availability, freshness, and recovery objectives. Automation can resolve some failures, while others require a timely alert, a documented recovery process, and human intervention. See AWS Well-Architected retry guidance for bounded retries, jitter, and safe operations.`,
          },
          {
            q: 'Q5. A company is growing fast and data volume is doubling every 6 months. The current pipelines are struggling. As the data engineer, what is your approach?',
            a: `I would approach this as a diagnosis before prescribing solutions, because "pipelines are struggling" can mean many different things with very different fixes.

First, I would profile the existing pipelines to identify where time is being spent. The bottleneck is usually one of: reading from the source (I/O bound — solution: read incremental data only, not full table scans), processing (CPU bound — solution: increase parallelism or move to a distributed compute engine like Spark), writing to the destination (write contention — solution: bulk loading instead of row-by-row inserts), or waiting for dependencies (orchestration bound — solution: parallelize independent pipeline steps).

Second, I would look at data storage patterns. Fast-growing data volumes are often accompanied by small file proliferation — thousands of tiny files that each require a separate I/O operation to read. Compacting small files into larger ones can improve read performance; a 10× improvement is an illustrative possible result, not a guarantee. Measure the effect on requests, parallelism, and cost.

Third, I would evaluate whether the transformation logic has grown inefficiently over time. Pipelines often start simple and accumulate complexity through incremental changes. A pipeline that now runs a full table scan to apply a transformation that could be applied to only the new records is doing unnecessary work.

Fourth, for genuine scale-out needs — where the data simply exceeds what one machine can process — I would evaluate moving to distributed processing. This is a significant engineering investment and should only happen after the simpler optimisations have been exhausted.

Throughout this, I would communicate the timeline and trade-offs clearly to the business: quick wins first, architectural changes with longer lead times planned and scheduled.`,
          },
        ].map((item, i) => (
          <div key={i} style={{
            background: 'var(--surface)', border: '1px solid var(--border)',
            borderRadius: 12, padding: '24px 28px', marginBottom: 20,
          }}>
            <div style={{
              fontSize: 14, fontWeight: 800, color: 'var(--text)',
              marginBottom: 14, lineHeight: 1.4,
            }}>
              {item.q}
            </div>
            <div style={{
              fontSize: 14, color: 'var(--muted)', lineHeight: 1.85,
              whiteSpace: 'pre-line',
            }}>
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
            q: 'Describing data engineering to others (or to yourself) purely in terms of tools rather than the underlying job',
            a: 'This lesson\'s Misconceptions section and Part 04 both make the same point from different angles — leading with "I use Spark and Airflow" instead of "I build and maintain systems that move data reliably" (Part 01\'s actual definition) obscures the job\'s real substance and makes every new tool feel like starting over.',
          },
          {
            q: 'Assuming a pipeline is "done" once it passes its first successful run',
            a: 'A successful first run is not the end of a pipeline\'s lifecycle. Plan for monitoring, debugging, recovery, and maintenance as well as initial implementation.',
          },
          {
            q: 'Trying to learn every tool in every category before considering yourself job-ready',
            a: 'Part 04\'s opening Callout is explicit that this section is a map, not a tutorial, and that categories — not individual tools — are the durable thing to learn. Depth in one representative tool per category (per Interview Prep\'s emphasis on demonstrated ownership) beats shallow exposure to everything.',
          },
          {
            q: 'Treating a discrepancy between two reported numbers as something to silently patch rather than root-cause',
            a: 'Part 06\'s cohort-report investigation and the Error Library\'s row-count-drop entry both model the correct response: trace the divergence to its exact source before changing anything, since silently adjusting a number without understanding why it\'s wrong risks hiding a real data quality problem rather than fixing it.',
          },
          {
            q: 'Assuming a non-CS or non-IT background is a disqualifying gap rather than a different kind of asset',
            a: 'Part 07 notes that people enter from varied backgrounds. Prior domain knowledge may help with a role, but requirements differ and it does not automatically substitute for engineering skills or experience.',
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
            error: `AirflowNotFoundException: The DAG 'daily_sales_pipeline' does not exist`,
            cause: 'Airflow may not have discovered or parsed the DAG file yet, or a syntax or import error may prevent registration. Discovery and parsing intervals depend on the Airflow version and configuration; import errors can be inspected rather than assumed silent.',
            fix: 'Confirm the configured DAG location and allow the relevant discovery interval, then refresh the UI. Check import errors with airflow dags list-import-errors where supported, and inspect the relevant DAG processor or scheduler logs for ImportError or SyntaxError. Fix the underlying issue and verify the DAG appears after the next successful parse.',
          },
          {
            error: `PipelineRunFailed: Source connection timed out after 30 seconds`,
            cause: 'The source database or API did not respond within the pipeline\'s configured timeout window. This is usually a transient failure — the source was briefly overloaded, a network blip occurred, or a database maintenance window overlapped with the pipeline run time.',
            fix: 'For retryable timeouts, use capped exponential backoff with jitter — for example, base delays of 30, 60, then 120 seconds, randomized within the chosen policy. Ensure replay is safe and account for retries already performed by the client or SDK. Alert when the retry budget is exhausted or the delivery objective is at risk. Review source maintenance windows and shift the schedule if appropriate.',
          },
          {
            error: `dbt.exceptions.DbtRuntimeError: Database Error — relation "raw.shopify_orders" does not exist`,
            cause: 'A dbt model is referencing a source table that has not been loaded yet, or the table name or schema in the source configuration does not match what actually exists in the database. This often happens when the ingestion pipeline that loads raw.shopify_orders failed silently and the dbt transformation ran anyway.',
            fix: 'Check that the ingestion pipeline for shopify_orders completed successfully before the dbt run was triggered. In the Airflow DAG, add an explicit dependency: the dbt transformation task should only run after the ingestion task succeeds. Also verify the schema name and table name in sources.yml exactly match the database.',
          },
          {
            error: `pandas.errors.ParserError: Error tokenizing data. C error: Expected 8 fields, saw 11`,
            cause: 'The CSV file contains rows with a different number of columns than the header row. This usually means: some rows contain unescaped commas within a field value (a company name like "Tata, Sons, & Partners" parsed as multiple columns), or a new column was added to the source system without the data team being informed, or the file is corrupt.',
            fix: 'Inspect the problematic rows and confirm the source delimiter, quote character, and escape rules. A correctly quoted field such as "Tata, Sons, & Partners" can be read using the matching CSV dialect. Setting quoting=csv.QUOTE_ALL cannot reconstruct missing quotes around unescaped commas: ask the producer to correct the file, or quarantine malformed rows for a documented and validated repair. If columns changed upstream, update the agreed schema and inform the analytics team; validate the schema at ingestion.',
          },
          {
            error: `WARNING: Data quality check failed — row count dropped 43% vs previous run (expected: ~500k, actual: 284k)`,
            cause: 'This is not a crash — it is a data quality alert, which can be more dangerous than a crash if unnoticed. A 43% drop in row count is an anomaly requiring investigation, not proof that data is missing. Possible causes: the source system had an outage and only partial data was exported, the ingestion query has a filter that is now excluding valid records (maybe a status code changed in the source), or the source data itself has genuinely shrunk (a batch deletion, a data retention policy, or a business event like a market exit).',
            fix: 'Never silence this alert and re-run. Investigate the cause first. Check the source system directly and verify whether the row count drop exists at the source or was introduced by the pipeline. Contact the source system owner to confirm whether any changes were made. Only re-run once you understand whether the reduced count is expected or represents missing data.',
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
                fontFamily: 'var(--font-mono)', letterSpacing: '.1em',
                textTransform: 'uppercase',
              }}>Cause: </span>
              <span style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.7 }}>{item.cause}</span>
            </div>
            <div>
              <span style={{
                fontSize: 10, fontWeight: 700, color: 'var(--accent)',
                fontFamily: 'var(--font-mono)', letterSpacing: '.1em',
                textTransform: 'uppercase',
              }}>Fix: </span>
              <span style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.7 }}>{item.fix}</span>
            </div>
          </div>
        ))}
      </section>

      {/* ── Key Takeaways ────────────────────────────────────────────── */}

      <DEWorkshop title="Turn a dashboard request into an engineering specification"
        objective="Translate a business question into a dataset contract, delivery promise and testable acceptance criteria."
        prerequisites="What is Data? Know the difference between a record, a file and a database.">
        <p>FreshCart finance asks: “Show yesterday’s paid revenue before our morning meeting.” The request sounds simple, but revenue is undefined until you settle which events count. Does a cancelled order count? Does a partial refund change the original day or the refund day? Record these decisions before choosing tools.</p>
        <h3>Work through a concrete agreement</h3>
        <WorkshopCode>{`Dataset: daily_paid_revenue
Grain: one row per business_date and currency
Definition: captured payments minus completed refunds
Business timezone: Asia/Kolkata
Delivery: yesterday is available by 08:00 local time
Owner: finance defines the metric; data engineering operates the pipeline
Columns: business_date, currency, gross_minor, refunds_minor, net_minor
Checks: unique grain; non-null keys; net = gross - refunds
Recovery: replay source events and replace the affected date
Correction policy: mark dates provisional until reconciliation completes`}</WorkshopCode>
        <p>Suppose two captures are 1,250 and 750 minor units and a completed refund is 200. Gross is 2,000, refunds are 200, and net is 1,800. If a third capture arrives tomorrow carrying yesterday’s event time, your correction policy determines whether yesterday’s row changes. A green scheduler status cannot answer that business question.</p>
        <h3>Practice: reject an incomplete requirement</h3>
        <p>Write the three questions you would ask if finance changes the request to “all revenue in real time.” Then design one test for duplicates, one for an empty but valid day, and one for a missing source feed.</p>
        <WorkshopAnswer>
          <p>Clarify the decision that needs lower latency, the maximum acceptable delay, and whether provisional values may later change. A duplicate payment ID must not change the net total. A valid zero-activity day can publish zero after source completeness is established. A missing feed must publish an explicit incomplete status or retain the last verified result; silently reporting zero would mislead finance.</p>
          <p>Completion evidence: submit the specification, a three-event reconciliation and an incident message explaining a missed delivery. These demonstrate the engineering role more clearly than a list of tool names.</p>
        </WorkshopAnswer>
        <p>Continue with <a href="/learn/data-engineering/how-data-moves">How Data Moves</a> to connect this specification to physical pipeline stages.</p>
      </DEWorkshop>

      <Para>
        References for recovery and debugging:
        {' '}<a href="https://docs.aws.amazon.com/wellarchitected/latest/framework/rel05-bp03.html">AWS retry guidance</a>,
        {' '}<a href="https://airflow.apache.org/docs/apache-airflow/3.0.3/howto/usage-cli.html">Airflow CLI documentation</a>,
        {' '}and <a href="https://docs.python.org/3/library/csv.html">Python CSV documentation</a>.
      </Para>

      <KeyTakeaways items={[
        'A data engineer builds and maintains systems that make data available for use reliably, within the agreed scale and operational requirements.',
        'Generation, ingestion, storage, transformation, serving and operations are useful lifecycle activities. They can overlap or occur in a different order; operations spans the flow.',
        'Building, operating, debugging, and collaborating are all part of data engineering work. Their relative share varies by team, product, and stage of the system.',
        'Tools change constantly. Learn what problem each category solves — ingestion, storage, processing, orchestration — to build a foundation for learning specific tools; the time required varies.',
        'Data engineering is an important foundation for reliable data work. Analysts, scientists, and engineers share responsibility for understanding definitions, quality, and downstream needs.',
        'Data engineers and other software engineers share engineering skills. Their emphasis can differ — analytical data infrastructure versus operational applications is one common distinction, not a strict boundary.',
        'Reliability includes successful processing, correct output, timeliness, and recovery against agreed objectives. Automated retries and safe replay help, while some failures require alerts and human intervention.',
        'Prior experience in a domain can help you understand its workflows and data, but its relevance depends on the role and does not replace required engineering skills.',
        'Compensation varies by role, location, level, and employer. Use current, comparable employer disclosures rather than unsourced salary ranges or multipliers.',
        'There is no guaranteed path or timeline into a first data-engineering role. Build demonstrable skills, compare them with current postings, and verify cloud and certification terms before investing.',
      ]} />

    
      {/* ── Next Module CTA ──────────────────────────────────────────────── */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '24px', marginTop: 40 }}>
        <p style={{ fontSize: 10, color: 'var(--muted)', letterSpacing: '.12em', textTransform: 'uppercase', fontFamily: 'var(--font-mono)', fontWeight: 700, margin: '0 0 10px' }}>
          What comes next
        </p>
        <p style={{ fontSize: 15, color: 'var(--text)', lineHeight: 1.85, margin: '0 0 20px' }}>
          Lesson 03 traces data from the moment a user places an order all the way to the dashboard a business leader reads the next morning — the complete end-to-end story.
        </p>
        <Link href="/learn/data-engineering/how-data-moves" style={{ background: '#00e676', color: '#000', padding: '11px 24px', borderRadius: 7, fontWeight: 700, fontSize: 13, textDecoration: 'none', display: 'inline-block' }}>
          Lesson 03 → How Data Moves Through a Company
        </Link>
      </div>
    </LearnLayout>
  )
}
