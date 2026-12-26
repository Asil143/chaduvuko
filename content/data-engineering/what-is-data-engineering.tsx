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
          <strong>"Systems that move data"</strong> — imagine an order stored in an application
          database and later used in a dashboard. A team may move and transform that record for
          reporting, but a lake and warehouse are not mandatory steps: simpler systems may query
          the operational database directly.
        </Para>

        <Para>
          <strong>"From where it is created to where it needs to be used"</strong> — data is created
          in operational systems (apps, sensors, APIs). It needs to be used in analytical systems
          (dashboards, ML models, reports). Operational and analytical workloads have different
          needs, but can share a database when capacity and isolation are appropriate. The data
          engineer helps make data usable for its consumers.
        </Para>

        <Para>
          <strong>"Reliably, at scale, and automatically"</strong> — these three words are what
          separate data engineering from just writing a one-time script. Reliably means the system
          handles failures appropriately and its output is checked. At scale means meeting agreed
          requirements as workload grows; the target depends on the system. Automation can run
          work on a schedule or in response to events, but people still monitor and maintain it.
        </Para>
      </section>

      <Divider />

      {/* ── Part 02 — The Data Engineering Lifecycle ─────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 02 — The Full Lifecycle" />
        <SectionTitle>The Data Engineering Lifecycle — End to End</SectionTitle>

        <Para>
          The following lifecycle is a useful way to reason about many data systems. Not every
          project uses every stage or separates them in the same way.
        </Para>

        <Para>
          There are six phases. They are sequential in the sense that each one depends on the
          previous — but in practice you iterate through them continuously as requirements change.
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

Ingestion can be batch or streaming. Choose according to freshness, source capabilities, reliability, and cost. A full snapshot can be appropriate for a small source; incremental extraction may reduce work for larger sources but needs careful handling of updates, deletes, and recovery. Retries and catch-up depend on the source's retention and the pipeline's design.`,
            what: 'Build connectors that reliably extract data from sources into the platform.',
          },
          {
            num: '03',
            color: '#f97316',
            phase: 'Storage',
            subtitle: 'Data is persisted in the right place',
            desc: `Raw ingested data must be stored somewhere before it can be processed. The choice of storage system depends on what the data will be used for, how large it is, how it will be queried, and what the cost constraints are.

Some teams land raw data in object storage such as Amazon S3, Azure Data Lake Storage, or Google Cloud Storage, then load selected data into a warehouse. Others ingest directly into a warehouse. Decide what to retain, validate, restrict, and delete according to the data contract and applicable requirements; a lake is not automatically a permanent archive.`,
            what: 'Decide where data lives at each stage and maintain those storage systems.',
          },
          {
            num: '04',
            color: '#facc15',
            phase: 'Transformation',
            subtitle: 'Data is cleaned, enriched, and reshaped',
            desc: `Depending on the source and use case, data may need validation, standardisation, enrichment, or aggregation. Decide what a null means before filling it, identify true duplicates before removing them, and preserve the original values and provenance where appropriate.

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
          evolve. Ownership and the number of pipelines vary by team.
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
          fit the existing data model, and documenting it for the team. Frequency varies with the
          organization and the maturity of its platform.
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
          them all. Learn the problem each tool addresses first. Categories and tools evolve,
          and becoming effective with a specific tool can take substantial practice.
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
            note: 'Python and SQL are common starting points; language requirements vary by role.',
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
            note: 'These services have different APIs, features, security models, and pricing; compare them for your workload.',
          },
          {
            category: 'Storage — Data Warehouses',
            color: '#facc15',
            problem: 'Fast analytical queries using SQL over large datasets',
            tools: ['Snowflake', 'Google BigQuery', 'Amazon Redshift', 'Azure Synapse Analytics'],
            note: 'Analytical platforms commonly use columnar storage and distributed execution; ingestion capabilities and performance vary.',
          },
          {
            category: 'Processing Engines',
            color: '#4285f4',
            problem: 'Transforming data using an appropriate execution engine',
            tools: ['Apache Spark', 'Apache Flink', 'dbt (SQL transformations)', 'Pandas (small data)'],
            note: 'Spark and Flink execute distributed computations; dbt manages transformations that run on a supported data platform; pandas runs in Python.',
          },
          {
            category: 'Orchestration',
            color: '#ff4757',
            problem: 'Scheduling, sequencing, and monitoring pipeline runs',
            tools: ['Apache Airflow', 'Prefect', 'Dagster', 'AWS Step Functions', 'Azure Data Factory (also orchestrates)'],
            note: 'Airflow uses DAGs; other orchestrators may offer different workflow models.',
          },
          {
            category: 'Streaming',
            color: '#00e676',
            problem: 'Processing data as it is generated, in real-time or near real-time',
            tools: ['Apache Kafka', 'AWS Kinesis', 'Azure Event Hubs', 'Google Pub/Sub', 'Apache Flink'],
            note: 'Kafka, Kinesis, Event Hubs, and Pub/Sub move events; Flink can process streams. Their roles and guarantees differ.',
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
          These roles often collaborate, but the boundaries vary. Analysts or scientists may
          prepare their own data, an ML engineer may train a model, and a feature store is not
          required for every project. Clear ownership and communication matter more than titles.
        </Para>

        <Para>
          Data quality and reliability are shared responsibilities. A discrepancy might come
          from a source system, a transformation, a metric definition, or a report; investigate
          before assigning a cause.
        </Para>

        <CodeBox label="One possible collaboration pattern">{`Raw data in source systems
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
            right: 'Data engineers often build and operate reliable data systems, while analysts often focus on questions and reports. Both may write SQL or build transformations, and responsibilities vary across teams.',
          },
          {
            wrong: '"Once a pipeline is built and deployed, the work is basically done"',
            right: 'Part 03 and Part 06 show that operating and debugging existing pipelines are part of the work alongside building new systems. The balance depends on the team and its workload.',
          },
          {
            wrong: '"You need to master every tool in the ecosystem — Spark, Kafka, Airflow, dbt, and dozens more — before you\'re job-ready"',
            right: 'Start with foundations and the tools relevant to your goals. Learning a category helps you approach a new tool, but it does not replace practice with that tool.',
          },
          {
            wrong: '"A data engineer and a software engineer do fundamentally the same job, just with different tools"',
            right: 'Both roles use software engineering skills and can overlap. Data engineering often emphasizes reliable data movement, quality, freshness, and access; software engineering includes many specialties beyond user-facing products.',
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
            Orders are in Shopify, and acquisition reports are in Google Analytics."
          </Para>

          <SubSubTitle>What this task requires — mapped to the lifecycle</SubSubTitle>

          <Para>
            <strong>Generation:</strong> You investigate the sources, permissions, and available
            history. Shopify documents that its GraphQL Admin API normally exposes only the last
            60 days of orders unless the app is granted access to older orders. Google Analytics
            reporting and retention depend on the report and property settings; do not assume a
            universal 90-day limit. Check current API quotas, permissions, and provider terms before
            planning a backfill.
          </Para>

          <Para>
            <strong>Ingestion:</strong> You plan to retrieve the order history the app is authorized
            to access and the required acquisition reports. Store only approved fields in a
            restricted landing location with a retention policy; protect credentials and account
            for pagination and retries.
          </Para>

          <Para>
            <strong>Storage:</strong> The team chooses a queryable destination after evaluating
            access, cost, and operational requirements. A hosted warehouse is one option, not a
            prerequisite for every project.
          </Para>

          <Para>
            <strong>Transformation:</strong> First agree on the definition of a repeat purchase,
            the customer and order identifiers, the observation window, and how refunds and
            cancellations count. A Google Analytics report is aggregated by selected dimensions;
            UTM values alone are not unique session or order identifiers. Joining such rows
            directly to individual orders can multiply totals or falsely attribute customers.
            Use a permitted, documented attribution mapping if one exists; otherwise report
            acquisition and order metrics separately and make the limitation clear.
          </Para>

          <Para>
            <strong>Serving:</strong> The analyst reviews the model and its metric definitions
            before building a dashboard. Label incomplete attribution and provisional data.
          </Para>

          <Para>
            <strong>Orchestration:</strong> Schedule transformations after the relevant ingestion
            succeeds, rather than assuming it finishes by a fixed time. Check source completeness
            and freshness; alert on failures and show users when the last verified data was published.
          </Para>

          <Para>
            The time and cost depend on permissions, data quality, tools, and review. Before
            promising a deadline, test access and establish whether the requested attribution
            can actually be supported.
          </Para>
          <Para>
            References: <a href="https://shopify.dev/docs/api/admin-graphql/latest/objects/order">Shopify order access</a>,{' '}
            <a href="https://developers.google.com/analytics/devguides/reporting/data/v1/basics">Google Analytics Data API reports</a>, and{' '}
            <a href="https://support.google.com/analytics/answer/7667196">Google Analytics data retention</a>.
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
            a: `Both roles use software engineering skills: coding, testing, debugging, design, and operations. Data engineers often emphasize data movement, quality, freshness, modeling, and access for consumers. Software engineers work across many domains, including user-facing products, infrastructure, and data systems.

The distinction depends on the employer and team. Ask who owns source systems, transformations, infrastructure, and incidents rather than assuming a title determines those boundaries.`,
          },
          {
            q: 'Q3. Why is data engineering considered a bottleneck at many companies?',
            a: `A data team can become a bottleneck when many consumers depend on a small group to onboard sources or change shared pipelines. Maintenance, incidents, unclear ownership, and competing priorities can also slow delivery.

Measure request lead time and incident load before selecting remedies. Documented datasets, safe self-service tools, managed connectors, and shared prioritisation can help, but each introduces ownership, access-control, and operating costs.`,
          },
          {
            q: 'Q4. What does "reliable" mean in the context of a data pipeline?',
            a: `Reliability in a data pipeline has four dimensions: it completes successfully, it produces correct output, it completes within the required time window, and it recovers gracefully when things go wrong.

Completing successfully can include bounded retries for transient failures and alerting when intervention is needed. A dead-letter queue can help isolate individual failed records where appropriate, but is not a substitute for handling a failed source or ensuring completeness.

Producing correct output means the data in the destination matches the data in the source, with all transformations applied correctly. This requires data quality checks: row count validation, null checks, range checks, and cross-system reconciliation against known totals.

Completing within the required time window means measuring delivery against an agreed target — for example, yesterday's data by 8 AM — and planning recovery capacity for expected failures and workload changes.

Recovering gracefully means having a tested way to resume or replay without corrupting results. Idempotency means repeating the same operation has the same intended effect as applying it once. A checkpoint may help recovery but does not by itself make a pipeline idempotent.

Reliable systems still fail and may require human intervention. Measure outcomes against the agreed target, alert when it is at risk, and maintain a usable recovery procedure.`,
          },
          {
            q: 'Q5. A company is growing fast and data volume is doubling every 6 months. The current pipelines are struggling. As the data engineer, what is your approach?',
            a: `I would approach this as a diagnosis before prescribing solutions, because "pipelines are struggling" can mean many different things with very different fixes.

First, I would profile the pipeline and find whether the constraint is source reads, processing, writes, or waiting on dependencies. I would test possible changes against representative data and correctness requirements rather than assuming a particular fix.

Second, I would inspect file sizes and access patterns. Compaction may reduce small-file overhead, but its effect depends on the engine, file layout, and workload.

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
            cause: 'The DAG file was added to the dags/ folder but Airflow has not yet scanned and registered it. Airflow scans for new DAG files on an interval (default: 30 seconds to 5 minutes depending on configuration). Alternatively, there is a syntax error in the DAG file that is preventing it from being parsed — Airflow silently skips files it cannot import.',
            fix: 'Wait for the scan interval to pass, then refresh the Airflow UI. If it still does not appear, check the Airflow scheduler logs for ImportError or SyntaxError messages referencing your file. Fix the error and the DAG will appear on the next scan cycle.',
          },
          {
            error: `PipelineRunFailed: Source connection timed out after 30 seconds`,
            cause: 'The source database or API did not respond within the pipeline\'s configured timeout window. This is usually a transient failure — the source was briefly overloaded, a network blip occurred, or a database maintenance window overlapped with the pipeline run time.',
            fix: 'Add retry logic to the ingestion step with exponential backoff — retry after 30 seconds, then 60, then 120. Configure the pipeline to alert only after all retries are exhausted. Also, review whether the pipeline run time overlaps with known source maintenance windows and shift the schedule if possible.',
          },
          {
            error: `dbt.exceptions.DbtRuntimeError: Database Error — relation "raw.shopify_orders" does not exist`,
            cause: 'A dbt model is referencing a source table that has not been loaded yet, or the table name or schema in the source configuration does not match what actually exists in the database. This often happens when the ingestion pipeline that loads raw.shopify_orders failed silently and the dbt transformation ran anyway.',
            fix: 'Check that the ingestion pipeline for shopify_orders completed successfully before the dbt run was triggered. In the Airflow DAG, add an explicit dependency: the dbt transformation task should only run after the ingestion task succeeds. Also verify the schema name and table name in sources.yml exactly match the database.',
          },
          {
            error: `pandas.errors.ParserError: Error tokenizing data. C error: Expected 8 fields, saw 11`,
            cause: 'The CSV file contains rows with a different number of columns than the header row. This usually means: some rows contain unescaped commas within a field value (a company name like "Tata, Sons, & Partners" parsed as multiple columns), or a new column was added to the source system without the data team being informed, or the file is corrupt.',
            fix: 'Inspect the source contract, delimiter, quoting, and problematic records. Properly quoted commas can be parsed with the matching CSV dialect; setting QUOTE_ALL cannot recover an unquoted ambiguous comma. Ask the producer to correct malformed records or quarantine them, and validate schema changes before accepting them.',
          },
          {
            error: `WARNING: Data quality check failed — row count dropped 43% vs previous run (expected: ~500k, actual: 284k)`,
            cause: 'A row-count drop is a signal, not proof of missing data. Possible causes include a partial export, a changed filter, or a genuine reduction in source activity or retention.',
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
        <h3>Check the grain before a join</h3>
        <p>
          In this fictional example, two orders and two sessions share a campaign. Predict what
          happens if campaign is treated as an order-to-session key.
        </p>
        <WorkshopCode language="python" expectedOutput={"joined_rows=4\njoined_revenue_minor=6000\nactual_order_revenue_minor=3000"}>{`orders = [
    {"id": 1, "campaign": "spring", "amount_minor": 1000},
    {"id": 2, "campaign": "spring", "amount_minor": 2000},
]
sessions = [{"campaign": "spring"}, {"campaign": "spring"}]
joined = [(order, session) for order in orders for session in sessions
          if order["campaign"] == session["campaign"]]
print(f"joined_rows={len(joined)}")
print(f'joined_revenue_minor={sum(order["amount_minor"] for order, _ in joined)}')
print(f'actual_order_revenue_minor={sum(order["amount_minor"] for order in orders)}')`}</WorkshopCode>
        <p>
          Each order matched both sessions, doubling the order total. This does not identify which
          session led to which order. Define a valid attribution method and permitted identifiers,
          or keep the measures separate; deduplicating the result without a rule is not a solution.
        </p>
        <h3>Practice: reject an incomplete requirement</h3>
        <p>Write the three questions you would ask if finance changes the request to “all revenue in real time.” Then design one test for duplicates, one for an empty but valid day, and one for a missing source feed.</p>
        <WorkshopAnswer>
          <p>Clarify the decision that needs lower latency, the maximum acceptable delay, and whether provisional values may later change. A duplicate payment ID must not change the net total. A valid zero-activity day can publish zero after source completeness is established. A missing feed must publish an explicit incomplete status or retain the last verified result; silently reporting zero would mislead finance.</p>
          <p>Completion evidence: submit the specification, a three-event reconciliation and an incident message explaining a missed delivery. These demonstrate the engineering role more clearly than a list of tool names.</p>
        </WorkshopAnswer>
        <p>Continue with <a href="/learn/data-engineering/how-data-moves">How Data Moves</a> to connect this specification to physical pipeline stages.</p>
      </DEWorkshop>

      <KeyTakeaways items={[
        'A data engineer builds and maintains systems that move data from where it is created to where it needs to be used — reliably, at scale, and automatically.',
        'The data engineering lifecycle has six phases: Generation → Ingestion → Storage → Transformation → Serving → Orchestration. Every project lives somewhere in this cycle.',
        'Building, operating, debugging, and collaborating are all part of data engineering work. Their relative share varies by team, product, and stage of the system.',
        'Learn the problems behind tools — ingestion, storage, processing, and orchestration — then practice the tools relevant to your role.',
        'Data engineers, analysts, scientists, and other teams share responsibility for useful, trustworthy data.',
        'Data engineering and software engineering overlap; responsibilities depend on the team and its systems.',
        'Reliability involves measured correctness, timeliness, monitoring, and tested recovery, including human intervention when needed.',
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
