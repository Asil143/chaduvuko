import type { Metadata } from 'next'
import { LearnLayout } from '@/components/content/LearnLayout'
import Link from 'next/link'
import { Callout } from '@/components/content/Callout'
import { KeyTakeaways } from '@/components/content/KeyTakeaways'
import { DEWorkshop, WorkshopCode, WorkshopAnswer } from '@/components/content/DEWorkshop'

export const metadata: Metadata = {
  title: 'Data Engineer vs Analyst vs Scientist vs ML Engineer — Data Engineering | Chaduvuko',
  description:
    'Understand common responsibilities and overlap between data engineers, analysts, scientists, and ML engineers, and explore which work matches your career interests.',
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

export default function RolesComparisonModule() {
  return (
    <LearnLayout
      title="Data Engineer vs Analyst vs Scientist vs ML Engineer"
      description="Common responsibilities, collaboration, and overlap across four data roles."
      section="Data Engineering — Lesson 05"
      readTime="45 min"
    >

      {/* ── Part 01 — Why the Confusion Exists ───────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 01 — The Root of the Confusion" />
        <SectionTitle>Why Everyone Confuses These Four Roles</SectionTitle>

        <Para>
          If you ask five people what a data scientist does, you will get five different
          answers. Ask what separates a data engineer from a data analyst and most people
          will pause, guess, and get it partly wrong. Even hiring managers conflate these
          roles — which is why job postings sometimes list responsibilities that belong to
          three different roles under one title.
        </Para>

        <Para>
          The confusion has three roots. First, all four roles work with data — so on the
          surface they seem similar. Second, some small companies choose generalists instead
          of four specialists, so one person may cover several roles. Third, the field
          has evolving titles and responsibilities that vary between organisations.
        </Para>

        <Para>
          But the confusion is expensive. If you are targeting a data engineering role and
          you do not understand the responsibilities in a particular posting, you may
          prepare for work the employer does not need or overlook a role that fits. If you
          are already in a data role, discussing ownership and overlap helps your team
          agree on responsibilities rather than assuming a title settles them.
        </Para>

        <HighlightBox>
          <div style={{
            fontSize: 15, fontWeight: 800, color: 'var(--text)',
            fontFamily: 'var(--font-display)', letterSpacing: '-0.3px', marginBottom: 12,
          }}>
            The one question that defines each role
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
            {[
              { role: 'Data Engineer',   color: '#00e676', question: '"Is the data getting where it needs to go, reliably and at scale?"' },
              { role: 'Data Analyst',    color: '#7b61ff', question: '"What does the data tell us about what happened and why?"' },
              { role: 'Data Scientist',  color: '#f97316', question: '"What will likely happen next, and what factors drive it?"' },
              { role: 'ML Engineer',     color: '#4285f4', question: '"How do we run and monitor ML systems reliably for their users?"' },
            ].map((item) => (
              <div key={item.role} style={{
                borderLeft: `3px solid ${item.color}`,
                paddingLeft: 14,
              }}>
                <div style={{
                  fontSize: 11, fontWeight: 700, color: item.color,
                  fontFamily: 'var(--font-mono)', letterSpacing: '.1em',
                  textTransform: 'uppercase', marginBottom: 6,
                }}>{item.role}</div>
                <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.6, fontStyle: 'italic' }}>
                  {item.question}
                </div>
              </div>
            ))}
          </div>
        </HighlightBox>

        <Para>
          Each role asks a fundamentally different question. The data engineer asks whether
          data is moving correctly. The analyst asks what the data reveals. The scientist
          asks what the data predicts. The ML engineer asks how predictions reach users.
          These questions emphasise different skills and kinds of thinking, but they are
          starting points rather than exclusive job descriptions. One person may answer
          several questions, and a team may share ownership across roles.
        </Para>

        <TryThis>
          Pick a data-related task you or a teammate did this week. Match it to the one
          "core question" above that it actually answers. If the task doesn't cleanly match
          the role doing it — an engineer building a dashboard, an analyst maintaining a
          pipeline — use that overlap to discuss the team's responsibilities and handoffs.
          It is not automatically a problem or evidence of an incorrect title.
        </TryThis>
      </section>

      <Divider />

      {/* ── Part 02 — Data Engineer ──────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 02 — Role One" />
        <div style={{
          display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18,
        }}>
          <div style={{
            width: 40, height: 40, borderRadius: 10, flexShrink: 0,
            background: 'rgba(0,230,118,0.12)', border: '2px solid #00e676',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 20,
          }}>🔧</div>
          <h2 style={{
            fontSize: 'clamp(20px, 2.5vw, 28px)', fontWeight: 900,
            letterSpacing: '-1px', color: '#00e676', margin: 0,
            fontFamily: 'var(--font-display)', lineHeight: 1.2,
          }}>Data Engineer</h2>
        </div>

        <Para>
          The data engineer is the infrastructure builder of the data world. Their job
          is to make data reliably available to everyone else — analysts, scientists,
          ML engineers, and the business. A dedicated data engineer can improve reliability,
          but other roles can also build or maintain data systems, particularly in teams
          that deliberately share those responsibilities.
        </Para>

        <SubTitle>What they own</SubTitle>
        <Para>
          Data engineers often own pipelines that move data and platforms that store it.
          They design the architecture of the data lake, build the ingestion connectors,
          write the transformation logic that cleans and structures data, schedule and
          monitor automated jobs, and maintain data quality checks that help downstream
          consumers trust what they receive. When data is wrong, missing, or late, data
          engineers often investigate with source owners, analysts, and other stakeholders.
        </Para>

        <CodeBox label="Illustrative data engineer work and skill profile">{`TASK                              PRIMARY SKILL USED
────────────────────────────────────────────────────────────────
Build ingestion pipeline from     Python (requests, SQLAlchemy,
Stripe API to data lake         retry logic, checkpointing)

Write transformation that          SQL (CTEs, window functions,
cleans and deduplicates orders    deduplication patterns)

Debug why yesterday's pipeline    Investigation skills + SQL +
produced 15% fewer rows           knowledge of data layers

Design the Bronze-Silver-Gold     Systems thinking +
table structure for a new source  data modelling concepts

Schedule and monitor all          Apache Airflow (DAGs,
pipelines with alerting           operators, SLAs, XComs)

Optimise a slow Snowflake query   SQL query plans + warehouse
from 40 min to 3 min              internals (clustering, partitions)

Review a junior DE's code         Python best practices + pipeline
for error handling gaps           design principles

SKILLS PROFILE:
  Python:      ████████████  Expert
  SQL:         ████████████  Expert
  System design: ████████    Strong
  Statistics:  ████          Basic
  ML concepts: ████          Basic
  Visualisation: ██          Minimal`}</CodeBox>

        <SubTitle>What they may share with other roles</SubTitle>
        <Para>
          Dashboards, model training, model-serving APIs, and business metric definitions
          are often led by analysts, scientists, ML engineers, or business stakeholders.
          Data engineers can contribute to or own any of these in a particular team, and
          business definitions benefit from agreement between technical and domain owners.
          Shared work can be an intentional design at companies of any size.
        </Para>

        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: 12, marginBottom: 24,
        }}>
          {[
            { label: 'Primary language', value: 'Python + SQL' },
            { label: 'Secondary languages', value: 'Bash, Scala (Spark jobs)' },
            { label: 'Core tools', value: 'Airflow, dbt, Spark, Kafka, cloud storage' },
            { label: 'Output', value: 'Reliable data pipelines and clean data tables' },
            { label: 'Collaborates most with', value: 'Data analysts, data scientists, platform/infra teams' },
            { label: 'Seattle example (unverified)', value: '$110K–$150K (product company)' },
          ].map((item) => (
            <div key={item.label} style={{
              background: 'var(--surface)', border: '1px solid rgba(0,230,118,0.2)',
              borderRadius: 8, padding: '12px 16px',
            }}>
              <div style={{
                fontSize: 10, fontWeight: 700, color: '#00e676',
                fontFamily: 'var(--font-mono)', letterSpacing: '.1em',
                textTransform: 'uppercase', marginBottom: 4,
              }}>{item.label}</div>
              <div style={{ fontSize: 13, color: 'var(--text)', lineHeight: 1.5 }}>{item.value}</div>
            </div>
          ))}
        </div>
        <Para>
          The salary ranges shown for all four roles are earlier illustrations without a
          recorded source or date, not verified current offers. Compare current data by
          location, occupation, employer, level, and experience; distinguish wages or
          base salary from total compensation. The
          {' '}<a href="https://www.bls.gov/regions/west/news-release/OccupationalEmploymentAndWages_Seattle.htm">BLS Seattle wage release</a>
          {' '}describes broader occupation groups and is not a direct validation of these
          four title-specific ranges.
        </Para>
      </section>

      <Divider />

      {/* ── Part 03 — Data Analyst ───────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 03 — Role Two" />
        <div style={{
          display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18,
        }}>
          <div style={{
            width: 40, height: 40, borderRadius: 10, flexShrink: 0,
            background: 'rgba(123,97,255,0.12)', border: '2px solid #7b61ff',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 20,
          }}>📊</div>
          <h2 style={{
            fontSize: 'clamp(20px, 2.5vw, 28px)', fontWeight: 900,
            letterSpacing: '-1px', color: '#7b61ff', margin: 0,
            fontFamily: 'var(--font-display)', lineHeight: 1.2,
          }}>Data Analyst</h2>
        </div>

        <Para>
          The data analyst is the translator between data and business decisions. Their
          job is to take clean, reliable data that the data engineer has made available
          and turn it into insights that business teams can understand, trust, and act on.
          A great analyst makes a business smarter about what is actually happening and why.
        </Para>

        <SubTitle>What they own</SubTitle>
        <Para>
          Data analysts own the analysis — the questions asked of data and the answers
          delivered. They write SQL queries to explore data, build dashboards that track
          business metrics, create reports for stakeholders, and conduct ad-hoc analysis
          when a business question arises. They define what the metrics mean, verify that
          the numbers tell a coherent story, and present findings in a way non-technical
          stakeholders can act on.
        </Para>

        <CodeBox label="Illustrative data analyst work and skill profile">{`TASK                              PRIMARY SKILL USED
────────────────────────────────────────────────────────────────
Build a weekly retention          SQL (cohort queries, date math,
dashboard for the growth team     window functions)

Investigate why conversion         SQL exploration + business
dropped 8% last week              domain knowledge

Create a Power BI report           Power BI / Tableau +
showing revenue by city            visualisation best practices

Define the "active user"           Business logic + stakeholder
metric for the product team       communication

Validate that the new DE           SQL + cross-checking numbers
pipeline produces correct numbers  against known sources

Answer: "Which acquisition          SQL (multi-step analysis) +
channel has best LTV?"             Excel / Google Sheets

SKILLS PROFILE:
  SQL:           ████████████  Expert (their primary tool)
  Visualisation: ████████████  Expert
  Business acumen: ████████    Strong
  Python:        ████          Basic to intermediate
  Statistics:    ████████      Intermediate
  ML concepts:   ██            Minimal
  Pipeline code: ██            Minimal`}</CodeBox>

        <SubTitle>The key difference from a data engineer</SubTitle>
        <Para>
          Both roles use SQL heavily. The difference is in what they do with it. A data
          analyst uses SQL to ask questions — to explore and summarise data to find
          answers. A data engineer often uses SQL to build and maintain data models that
          others query. Analysts may also automate recurring reports or maintain models,
          while engineers use ad-hoc queries to investigate failures. The frequency of
          a query does not by itself determine the role.
        </Para>

        <Para>
          Some analysts write pipeline code or manage ingestion and infrastructure; others
          focus primarily on analysis. A data quality issue or a request for a new source
          may involve analysts, data engineers, source owners, or a shared platform team.
          Agree on who investigates, approves, and maintains each part.
        </Para>

        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: 12, marginBottom: 24,
        }}>
          {[
            { label: 'Primary language', value: 'SQL' },
            { label: 'Secondary tools', value: 'Excel, Python (basic), Power BI, Tableau' },
            { label: 'Core tools', value: 'BI tools (Power BI/Tableau/Looker/Metabase), SQL IDE' },
            { label: 'Output', value: 'Dashboards, reports, ad-hoc analysis, metric definitions' },
            { label: 'Collaborates most with', value: 'Product managers, business teams, data engineers' },
            { label: 'Seattle example (unverified)', value: '$85K–$115K (product company)' },
          ].map((item) => (
            <div key={item.label} style={{
              background: 'var(--surface)', border: '1px solid rgba(123,97,255,0.2)',
              borderRadius: 8, padding: '12px 16px',
            }}>
              <div style={{
                fontSize: 10, fontWeight: 700, color: '#7b61ff',
                fontFamily: 'var(--font-mono)', letterSpacing: '.1em',
                textTransform: 'uppercase', marginBottom: 4,
              }}>{item.label}</div>
              <div style={{ fontSize: 13, color: 'var(--text)', lineHeight: 1.5 }}>{item.value}</div>
            </div>
          ))}
        </div>
      </section>

      <Divider />

      {/* ── Part 04 — Data Scientist ─────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 04 — Role Three" />
        <div style={{
          display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18,
        }}>
          <div style={{
            width: 40, height: 40, borderRadius: 10, flexShrink: 0,
            background: 'rgba(249,115,22,0.12)', border: '2px solid #f97316',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 20,
          }}>🔬</div>
          <h2 style={{
            fontSize: 'clamp(20px, 2.5vw, 28px)', fontWeight: 900,
            letterSpacing: '-1px', color: '#f97316', margin: 0,
            fontFamily: 'var(--font-display)', lineHeight: 1.2,
          }}>Data Scientist</h2>
        </div>

        <Para>
          The data scientist uses statistical and machine learning techniques to extract
          predictions, patterns, and causal understanding from data. Where the analyst
          may explain what happened, a data scientist may forecast what could happen next.
          Both roles can also investigate causes, run experiments, and communicate findings.
        </Para>

        <SubTitle>What they own</SubTitle>
        <Para>
          Data scientists own the modelling work — defining the problem as a machine
          learning or statistical task, selecting and engineering features, training and
          evaluating models, and interpreting results for the business. They run experiments
          (A/B tests, bandit algorithms) to test causal hypotheses. They build the
          recommendation engines, fraud detection models, demand forecasting systems,
          and churn prediction models that power data-driven products.
        </Para>

        <CodeBox label="Illustrative data scientist work and skill profile">{`TASK                              PRIMARY SKILL USED
────────────────────────────────────────────────────────────────
Train a churn prediction model     Python (scikit-learn, XGBoost)
for 6-month customer data          + statistics + feature engineering

Design an A/B test for a new       Statistics (hypothesis testing,
recommendation feature             power analysis, p-values)

Analyse whether a new pricing      Causal inference + regression
strategy caused revenue lift       analysis + business context

Build a demand forecasting         Time series analysis (Prophet,
model for a food-delivery store    ARIMA, or deep learning)
(Instacart-like scenario; not a claim about its specific operations)

Present model results to           Communication + storytelling
the product team                   + visualisation

Request training data from         Collaboration with data engineers
the DE team (feature pipeline)     + feature specification

SKILLS PROFILE:
  Python (ML):   ████████████  Expert
  Statistics:    ████████████  Expert
  SQL:           ████████      Strong (queries, feature extraction)
  ML frameworks: ████████████  Expert (scikit-learn, PyTorch, etc.)
  Business acumen: ████████    Strong
  Pipeline code: ████          Basic (can write, not their primary job)
  Production infra: ████       Basic`}</CodeBox>

        <SubTitle>The critical dependency on data engineering</SubTitle>
        <Para>
          Data scientists depend on data that is suitable for the problem, just as other
          roles depend on trustworthy inputs. Inconsistent features can produce unreliable
          models, although the effect must be investigated. The often-repeated 60–80%
          estimate for cleaning and preparation is not supported by a specific study here
          and should not be treated as a universal measurement. Data preparation can be
          valuable exploratory and modelling work, not automatically a failure or waste.
        </Para>

        <Para>
          At a well-engineered company, data scientists get clean feature tables from
          the data platform with agreed definitions and quality checks. Good data
          engineering can reduce repeated infrastructure work while scientists still
          investigate data suitability, labels, leakage, and features for each problem.
        </Para>

        <Callout type="info">
          <strong>Data Scientist vs Data Analyst — the clearest distinction:</strong> A data
          analyst might build a report showing last quarter's churn rate, while a data
          scientist might build a model estimating next month's churn risk so the business
          can plan an intervention. These are illustrative emphases: analysts can forecast
          and scientists can analyse historical outcomes or causal questions.
        </Callout>

        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: 12, marginBottom: 24,
        }}>
          {[
            { label: 'Primary language', value: 'Python' },
            { label: 'Core libraries', value: 'scikit-learn, PyTorch, TensorFlow, pandas, NumPy, statsmodels' },
            { label: 'Core tools', value: 'Jupyter notebooks, MLflow, feature stores, experiment trackers' },
            { label: 'Output', value: 'Trained models, experiment results, predictions, research findings' },
            { label: 'Collaborates most with', value: 'Data engineers (features), ML engineers (deployment), product (requirements)' },
            { label: 'Seattle example (unverified)', value: '$115K–$155K (product company)' },
          ].map((item) => (
            <div key={item.label} style={{
              background: 'var(--surface)', border: '1px solid rgba(249,115,22,0.2)',
              borderRadius: 8, padding: '12px 16px',
            }}>
              <div style={{
                fontSize: 10, fontWeight: 700, color: '#f97316',
                fontFamily: 'var(--font-mono)', letterSpacing: '.1em',
                textTransform: 'uppercase', marginBottom: 4,
              }}>{item.label}</div>
              <div style={{ fontSize: 13, color: 'var(--text)', lineHeight: 1.5 }}>{item.value}</div>
            </div>
          ))}
        </div>
      </section>

      <Divider />

      {/* ── Part 05 — ML Engineer ────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 05 — Role Four" />
        <div style={{
          display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18,
        }}>
          <div style={{
            width: 40, height: 40, borderRadius: 10, flexShrink: 0,
            background: 'rgba(66,133,244,0.12)', border: '2px solid #4285f4',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 20,
          }}>⚙️</div>
          <h2 style={{
            fontSize: 'clamp(20px, 2.5vw, 28px)', fontWeight: 900,
            letterSpacing: '-1px', color: '#4285f4', margin: 0,
            fontFamily: 'var(--font-display)', lineHeight: 1.2,
          }}>ML Engineer</h2>
        </div>

        <Para>
          The ML engineer sits at the intersection of data science and software engineering.
          They may take a model trained by a data scientist and make it reliably serve
          predictions in production, or participate in training and evaluation themselves.
          The serving scale can range from a small batch job to millions of users.
        </Para>

        <SubTitle>What they own</SubTitle>
        <Para>
          ML engineers own the production ML systems — model serving infrastructure,
          real-time feature pipelines, model monitoring, retraining pipelines, and the
          APIs that serve predictions to applications. In one common handoff, a scientist
          shares a candidate model and an ML engineer helps make it production-grade;
          ownership can be shared throughout. Depending on the system, work can include
          containerisation, serving APIs, drift monitoring, and retraining automation.
          A new model should be validated and promoted under the team's release controls.
        </Para>

        <CodeBox label="Illustrative ML engineer work and skill profile">{`TASK                              PRIMARY SKILL USED
────────────────────────────────────────────────────────────────
Wrap a trained model in a          Python (FastAPI, Flask) +
REST API with <50ms latency        Docker + optimisation

Build real-time feature pipeline   Python + Kafka + Redis
that serves features in <10ms      (low-latency data access)

Set up model monitoring that       MLflow / Evidently + Python
alerts when predictions drift      + statistical drift detection

Build automated retraining         Python + Airflow/Prefect +
pipeline triggered by metric drop  model evaluation logic

Deploy model to Kubernetes         Docker + Kubernetes + CI/CD
with autoscaling and rollback      + cloud (EKS/AKS/GKE)

Benchmark: can our fraud model     Performance profiling +
score 10,000 transactions/second?  load testing + optimisation

SKILLS PROFILE:
  Python:        ████████████  Expert
  Software eng:  ████████████  Expert (APIs, testing, CI/CD)
  ML frameworks: ████████████  Expert
  Statistics:    ████████      Strong
  Infrastructure: ████████     Strong (Docker, K8s, cloud)
  SQL:           ████████      Strong
  Pipeline code: ████████      Strong (real-time focus)`}</CodeBox>

        <SubTitle>How ML engineer differs from data scientist</SubTitle>
        <Para>
          Data scientists often emphasise statistical validity, model quality, and business
          interpretation. ML engineers often emphasise production reliability, latency,
          throughput, and deployment. Both care about model correctness and operational
          outcomes. A trained model and a reliable prediction system are useful examples
          of outputs, not exclusive artefacts for either role.
        </Para>

        <SubTitle>How ML engineer differs from data engineer</SubTitle>
        <Para>
          Both roles build data pipelines, but for different purposes. A data engineer
          may build batch or streaming pipelines for analysis and ML. An ML engineer may
          build batch scoring systems or real-time feature pipelines for inference.
          One-hour freshness or a sub-10-millisecond lookup can be valid requirements
          for particular systems, but neither number is a universal role boundary.
        </Para>

        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: 12, marginBottom: 24,
        }}>
          {[
            { label: 'Primary language', value: 'Python' },
            { label: 'Core tools', value: 'Docker, Kubernetes, MLflow, FastAPI, Redis, SageMaker/Azure ML/Vertex AI' },
            { label: 'Output', value: 'Production model APIs, feature stores, retraining pipelines, model monitoring' },
            { label: 'Collaborates most with', value: 'Data scientists (models), data engineers (features), platform/infra (deployment)' },
            { label: 'Background', value: 'Often software engineers who moved into ML, or data scientists who went deep on engineering' },
            { label: 'Seattle example (unverified)', value: '$130K–$175K (product company)' },
          ].map((item) => (
            <div key={item.label} style={{
              background: 'var(--surface)', border: '1px solid rgba(66,133,244,0.2)',
              borderRadius: 8, padding: '12px 16px',
            }}>
              <div style={{
                fontSize: 10, fontWeight: 700, color: '#4285f4',
                fontFamily: 'var(--font-mono)', letterSpacing: '.1em',
                textTransform: 'uppercase', marginBottom: 4,
              }}>{item.label}</div>
              <div style={{ fontSize: 13, color: 'var(--text)', lineHeight: 1.5 }}>{item.value}</div>
            </div>
          ))}
        </div>
      </section>

      <Divider />

      {/* ── Part 06 — Side-by-Side Comparison ───────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 06 — Direct Comparison" />
        <SectionTitle>All Four Roles — Side by Side</SectionTitle>

        <Para>
          Compare the same dimensions across all four roles. The table shows common
          emphases, not fixed boundaries or required skill levels for every employer.
        </Para>

        <SubSubTitle>The core question, output, and skill each role centers on</SubSubTitle>
        <CodeBox label="Four roles compared — question, output, primary skill, SQL and Python usage">{`DIMENSION          DATA ENGINEER    DATA ANALYST     DATA SCIENTIST   ML ENGINEER
─────────────────────────────────────────────────────────────────────────────────
Core question      "Is data moving  "What happened   "What will       "How do predictions
                   reliably?"       and why?"        happen next?"    reach users at scale?"

Primary output     Pipelines +      Dashboards +     Trained models + Production ML
                   data tables      reports          experiment results systems + APIs

Primary skill      Python +         SQL +            Python +         Python +
                   system design    visualisation    statistics       software engineering

SQL usage          Build models     Explore data     Extract features Query features
                   and investigate  and reports      for training     and monitoring

Python usage       Pipeline code    Analysis and     Model training   APIs, training
                                    automation       and analysis     and infra`}</CodeBox>

        <SubSubTitle>What each role cares about, depends on, and gets blocked by</SubSubTitle>
        <CodeBox label="Four roles compared — data quality focus, dependencies, and blockers">{`DIMENSION          DATA ENGINEER    DATA ANALYST     DATA SCIENTIST   ML ENGINEER
─────────────────────────────────────────────────────────────────────────────────
Cares about        Pipeline         Business logic   Statistical      Model latency,
data quality for   correctness      correctness      quality of data  throughput, drift

Works with data    Moves it,        Queries it,      Trains on it,    Serves predictions
                   structures it    analyses it      learns from it   from it

Infra ownership    Often data       Varies; may own  Often notebooks  Often serving
                   platform         analytics tools  or experiments   and ML infra

Depends on         Source owners    Reliable data    Suitable data    Validated models
                   and consumers    and definitions  and labels       and features

Blocked when       Source schema    DE pipeline      Data is dirty,   Model is not
                   changes          fails or data    unstructured,    production-ready
                                    is stale         or unavailable   or drifting

Typical background CS, SWE, or      Business, econ,  Statistics,      SWE or DS with
                   analytics        analytics, CS    maths, CS        strong eng skills`}</CodeBox>

        <SubTitle>The dependency chain — visualised</SubTitle>

        <Para>
          These roles often collaborate across a sequence of handoffs. The diagram shows
          one possible chain, not a mandatory reporting structure: feedback flows in both
          directions, and a person or team may combine several responsibilities.
          Reliable data engineering can help the whole organisation work effectively.
        </Para>

        <SubSubTitle>From raw data to production ML features</SubSubTitle>
        <CodeBox label="One illustrative dependency chain — who can enable whom">{`Raw data in source systems
         │
         │  Ingestion, transformation, quality, reliability
         ▼
┌─────────────────────────────────────────────┐
│            DATA ENGINEER                    │
│  Builds and maintains the data platform     │
│  Ensures clean, timely, trustworthy data    │
└──────────────┬──────────────────────────────┘
               │  Reliable, structured data available
     ┌─────────┴──────────────┐
     │                        │
     ▼                        ▼
DATA ANALYST             DATA SCIENTIST
May query Gold tables    May use Silver/feature
for business insights    tables for model training
Builds dashboards        Trains models, runs experiments
Reports findings         Produces predictions
     │                        │
     ▼                        ▼
Business decisions       ML ENGINEER
Strategy, resource       Collaborates on a model
allocation, product      Makes it production-grade
planning                 Serves predictions in real-time
                         Monitors for drift
                              │
                              ▼
                         Production ML features
                         (recommendations, fraud scores,
                          demand forecasts, rankings)`}</CodeBox>

        <SubSubTitle>What breaks downstream when the data engineer's pipeline fails</SubSubTitle>
        <CodeBox label="The cost of a DE failure, propagated through the chain">{`Impact of DE failure:
  If DE pipelines fail:
    → Analyst may see stale data → dashboard can become outdated
    → Scientist may miss training data → retraining can be delayed
    → ML system may receive stale features → predictions can degrade
  Effects depend on cached data, alerts, fallbacks and the actual failure.`}</CodeBox>
      </section>

      <Divider />

      {/* ── Part 07 — The Unicorn DE and Overlap ────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 07 — Overlap and Reality" />
        <SectionTitle>Where the Roles Overlap — And What "Unicorn" Really Means</SectionTitle>

        <Para>
          Some companies choose dedicated specialists; others intentionally combine
          responsibilities. In early-stage startups, one or two people may cover several
          roles. The "unicorn data scientist" label describes a broad combination of skills,
          but a team's needs and staffing are not determined by funding stage alone.
        </Para>

        <SubTitle>What actually happens at different company stages</SubTitle>

        {[
          {
            stage: 'Early Startup (Seed to Series A)',
            employees: '< 50 people',
            reality: 'One possible arrangement: a generalist writes ingestion scripts, builds dashboards, trains basic models, and answers business questions. Teams may instead prioritise fewer activities, use managed services, or hire specialists.',
            title: '"Data Scientist" or "Data Person" — actually doing all four roles',
            color: '#00e676',
          },
          {
            stage: 'Growth Stage (Series B to C)',
            employees: '50–200 people',
            reality: 'One possible arrangement: a data engineer builds infrastructure and one or two analysts also do some science. Other teams prioritise ML earlier or keep broad roles; scientists can deploy models effectively with appropriate support.',
            title: '"Data Engineer" + "Data Analyst/Scientist" (hybrid role)',
            color: '#7b61ff',
          },
          {
            stage: 'Scale Stage (Series D+)',
            employees: '200–1000 people',
            reality: 'One possible arrangement: DE and analytics responsibilities become more distinct and an ML engineering function emerges. A data platform team might have 3–8 people, but staffing and ownership vary widely.',
            title: 'Distinct DE / DA / DS teams, early MLE function',
            color: '#f97316',
          },
          {
            stage: 'Large/FAANG',
            employees: '1000+ people',
            reality: 'One possible arrangement: specialised teams have career ladders, such as L4–L8 or another system. Data roles may include platform, pipeline and analytics engineers, as well as applied and research scientists; boundaries still vary.',
            title: 'Fully specialised four-role structure with sub-specialisations',
            color: '#4285f4',
          },
        ].map((item, i) => (
          <div key={i} style={{
            display: 'flex', gap: 16, marginBottom: 14,
            background: 'var(--surface)', border: '1px solid var(--border)',
            borderRadius: 10, overflow: 'hidden',
          }}>
            <div style={{ width: 4, background: item.color, flexShrink: 0 }} />
            <div style={{ padding: '16px 20px 16px 4px', flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6, flexWrap: 'wrap' }}>
                <div style={{
                  fontSize: 13, fontWeight: 800, color: 'var(--text)',
                  fontFamily: 'var(--font-display)',
                }}>{item.stage}</div>
                <div style={{
                  fontSize: 11, color: item.color, fontFamily: 'var(--font-mono)',
                  background: `${item.color}15`, border: `1px solid ${item.color}30`,
                  borderRadius: 4, padding: '2px 8px',
                }}>{item.employees}</div>
              </div>
              <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.7, marginBottom: 8 }}>
                {item.reality}
              </div>
              <div style={{
                fontSize: 12, color: item.color, fontFamily: 'var(--font-mono)',
                fontStyle: 'italic',
              }}>
                Job title reality: {item.title}
              </div>
            </div>
          </div>
        ))}

        <Callout type="warning">
          <strong>Watch out for "data scientist" job postings that list data engineering as a requirement.</strong>{' '}
          Some "Data Scientist" roles include substantial engineering, especially on small
          teams. Before accepting any role, clarify expected pipeline ownership, support,
          compensation, title, and opportunities to do the work you want. A hybrid role
          can be a valuable choice; its fit depends on your goals and the actual agreement.
        </Callout>

        <SubTitle>The Analytics Engineer — the emerging fifth role</SubTitle>

        <Para>
          A relatively new role that sits at the boundary of data engineering and data
          analysis is the <strong>Analytics Engineer</strong>. Analytics engineers own the
          transformation layer — for example, they write and test dbt models that turn raw
          data into analysis-ready tables. They often combine SQL, data modelling, software
          practices, and business context. Skill depth varies by person, not title alone.
        </Para>

        <Para>
          Analytics engineers are hired by companies where the transformation work is
          large enough to need a dedicated owner. Their work may use SQL, Python, dbt,
          or other tools, and engineers and analysts may use those tools too. If you enjoy
          data modelling and stakeholder collaboration, investigate current postings to
          understand local opportunities and the skills each employer requests.
        </Para>

        <TryThis>
          Identify which of the four company stages above your own team is closest to.
          Then check whether your job title matches the actual mix of work you're doing —
          per this Part's Callout, clarify whether the actual work, support and expectations
          match your goals rather than assuming a hybrid title is wrong.
        </TryThis>
      </section>

      <Divider />

      {/* ── Part 08 — Which Role to Target ──────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 08 — Career Decision" />
        <SectionTitle>Which Role Should You Target? An Honest Decision Framework</SectionTitle>

        <Para>
          This is the most practically important part of this lesson for someone at
          the beginning of their career. The answer is not "whichever pays the most"
          or "whichever sounds most impressive." The answer is "whichever matches
          how your brain actually works and what kind of problems you genuinely enjoy."
        </Para>

        <Para>
          A starting point is to answer these three questions honestly:
        </Para>

        <HighlightBox>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {[
              {
                question: 'What kind of problem gives you the deepest satisfaction to solve?',
                options: [
                  { label: 'Building systems that run reliably without human intervention', role: 'Data Engineer' },
                  { label: 'Finding the story hidden in a dataset and communicating it', role: 'Data Analyst' },
                  { label: 'Building models that predict things humans cannot easily predict', role: 'Data Scientist' },
                  { label: 'Making complex ML systems work reliably at production scale', role: 'ML Engineer' },
                ],
              },
              {
                question: 'Which of these activities sounds most natural to you?',
                options: [
                  { label: 'Debugging why a pipeline produced wrong results at 2am', role: 'Data Engineer' },
                  { label: 'Presenting a data story to a non-technical business team', role: 'Data Analyst' },
                  { label: 'Running experiments and interpreting statistical results', role: 'Data Scientist' },
                  { label: 'Optimising an API to reduce latency from 200ms to 30ms', role: 'ML Engineer' },
                ],
              },
              {
                question: 'Which skill are you most motivated to become genuinely expert in?',
                options: [
                  { label: 'Python pipeline engineering and data architecture', role: 'Data Engineer' },
                  { label: 'SQL and business intelligence tools', role: 'Data Analyst' },
                  { label: 'Statistics, machine learning algorithms, and experimentation', role: 'Data Scientist' },
                  { label: 'ML systems, APIs, Docker, and production infrastructure', role: 'ML Engineer' },
                ],
              },
            ].map((q, qi) => (
              <div key={qi}>
                <div style={{
                  fontSize: 13, fontWeight: 700, color: 'var(--text)',
                  marginBottom: 10, lineHeight: 1.4,
                }}>
                  {qi + 1}. {q.question}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {q.options.map((opt, oi) => {
                    const colors: Record<string, string> = {
                      'Data Engineer': '#00e676',
                      'Data Analyst': '#7b61ff',
                      'Data Scientist': '#f97316',
                      'ML Engineer': '#4285f4',
                    }
                    const c = colors[opt.role]
                    return (
                      <div key={oi} style={{
                        display: 'flex', alignItems: 'center', gap: 12,
                        background: 'var(--bg2)', border: '1px solid var(--border)',
                        borderRadius: 8, padding: '8px 14px',
                      }}>
                        <div style={{
                          fontSize: 10, fontWeight: 700, color: c,
                          fontFamily: 'var(--font-mono)', letterSpacing: '.08em',
                          textTransform: 'uppercase', flexShrink: 0, minWidth: 100,
                        }}>{opt.role}</div>
                        <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.5 }}>
                          {opt.label}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        </HighlightBox>

        <SubTitle>The honest advice for non-IT background candidates</SubTitle>

        <Para>
          If you are coming from a non-IT background, one possible learning sequence is
          <strong> Data Analyst → Data Engineer</strong>; another is to study data engineering
          directly if programming and systems work interest you. Neither is universally more
          accessible. Consider prior skills, local opportunities, time, cost and the work you
          enjoy; accessibility and hiring time vary with the individual and market.
        </Para>

        <Para>
          Some analyst jobs emphasise SQL and BI tools without requiring Python; others
          request Python or additional domain skills. Data science often draws on statistics,
          while ML engineering commonly combines software engineering with ML knowledge.
          Many data engineering jobs emphasise Python and SQL over advanced mathematics,
          but requirements differ by employer and project.
        </Para>

        <CodeBox label="Illustrative study timelines — not a minimum or a job guarantee">{`Role               Example study  Possible preparation focus
                   period

Data Analyst       4–6 months     SQL proficiency + BI tool (Power BI/Tableau)
                                  + portfolio of analysis projects

Data Engineer      6–9 months     Python + SQL + cloud fundamentals and
                                  example portfolio: 3 pipeline projects

Data Scientist     12–18 months   Statistics + Python (ML libs) + maths background
                                  The statistics foundation takes longest to build

ML Engineer        18–24 months   Requires strong software engineering first,
                                  then ML + production infra on top

Illustrative only: these periods assume 15–20 hours/week of study.
They are not evidence of typical hiring times or guaranteed outcomes.
Certifications are optional unless a specific employer requires one.
The former DP-203 Azure Data Engineer certification retired in 2025.
Microsoft Fabric Data Engineer is a different product-specific option;
AWS SAA remains a cloud architecture option, not a required DE credential.
Practice consistently and check current job and exam requirements.`}</CodeBox>

        <TryThis>
          Answer the three self-assessment questions above as honestly as you can, without
          trying to guess the "right" answer. See which role comes up most. Then compare
          that against the role you're currently pursuing or studying for — if they
          disagree, that's worth sitting with rather than dismissing.
        </TryThis>

        <SubTitle>Turn the comparison into evidence</SubTitle>
        <Para>
          Try a small project from two role perspectives using the same public or fictional
          dataset. For engineering, document an ingestion contract, a failed-run recovery
          and a data-quality check. For analysis, define a metric, investigate a question
          and explain a limitation. For science, state a hypothesis or prediction target,
          choose a time-aware evaluation and explain possible leakage. For ML engineering,
          document a serving interface, input validation, monitoring and rollback. You do not
          need to build all four: compare what you enjoyed with current job descriptions and
          record the evidence and gaps you would discuss in an interview.
        </Para>
      </section>

      <Divider />

      {/* ── Misconceptions ────────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="myth">
        <SectionTag text="// Misconceptions" />
        <SectionTitle>Five Misconceptions About These Four Roles</SectionTitle>

        {[
          {
            wrong: '"A \'Data Scientist\' job title always means the person does statistical modelling and ML"',
            right: 'Part 07\'s company-stage examples and Interview Prep Q2 show that some data scientist roles combine modelling, analysis, and engineering. A title alone does not describe the work — read the responsibilities and ask about actual expectations.',
          },
          {
            wrong: '"A data engineer and a data analyst are basically the same role since both use SQL heavily"',
            right: 'Part 03 describes common emphases: analysts often investigate and communicate business questions, while engineers often build reliable datasets and pipelines. Both can automate SQL or investigate ad-hoc questions; responsibilities vary.',
          },
          {
            wrong: '"An ML engineer is just a data scientist who also happens to know how to code"',
            right: 'Part 05 describes different emphases: data scientists often focus on statistical validity and interpretation, while ML engineers often focus on operational reliability, latency, and throughput. Both may code, train models, evaluate quality, and deploy systems.',
          },
          {
            wrong: '"If a data scientist is stuck cleaning data all day, they just need to get faster at Python"',
            right: 'Interview Prep Q3 and Q5 recommend investigating the actual preparation work and its causes together. Better datasets and quality checks can help, but some preparation is essential modelling work; the previously stated 60–80% figure is unverified.',
          },
          {
            wrong: '"The \'unicorn\' generalist who does all four roles is the ideal a growing data team should aim for"',
            right: 'Part 07 presents generalist and specialist arrangements as choices. A broad role can be effective when the scope, skills, workload, and support are realistic; neither specialisation nor generalism automatically indicates team maturity.',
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
        <SectionTitle>One Business Problem — Four Roles, Four Completely Different Jobs</SectionTitle>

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
            Illustrative Scenario — Food Delivery App · New Feature: Personalised Recommendations
          </div>

          <Para>
            The product team wants to build a "Recommended for You" section on the
            home screen. Each user sees restaurants personalised to their taste history.
            Here is one possible division of responsibilities; the numbers and assignments
            below are teaching assumptions, not measured production guarantees.
          </Para>

          {[
            {
              role: 'Data Engineer',
              color: '#00e676',
              work: [
                'Builds a pipeline that ingests every order event from Kafka into the data lake in near real-time',
                'Creates a Silver table: one row per user per restaurant, with aggregated order count, last order date, and average rating given',
                'Creates a feature table: one row per user with pre-computed features — favourite cuisine, average order time, price sensitivity bucket, city, device type',
                'Schedules the feature table to rebuild every 6 hours so features stay fresh',
                'Adds data quality checks: alerts if user count drops more than 5% vs previous run',
              ],
              deliverable: 'A reliable, fresh feature table that the data scientist can train on and the ML engineer can serve from',
            },
            {
              role: 'Data Analyst',
              color: '#7b61ff',
              work: [
                'Analyses historical order data to understand: how many users order from the same restaurant repeatedly vs exploring new ones',
                'Segments users into behaviour groups: loyal, explorers, price-sensitive, cuisine-specific',
                'Measures baseline engagement: how often users currently open the home screen and what they click',
                'Defines the success metric: "recommendation click-through rate" and how to measure it in a fair A/B test',
                'Builds a pre-launch baseline dashboard, then tracks control and treatment after the experiment starts',
              ],
              deliverable: 'Business understanding of user behaviour and a measurement framework for evaluating whether the feature works',
            },
            {
              role: 'Data Scientist',
              color: '#f97316',
              work: [
                'Defines the ML problem: predict the probability that user U will order from restaurant R in the next 7 days',
                'Explores the feature table built by the data engineer to understand signal quality and coverage',
                'Trains a collaborative filtering model on 6 months of order history',
                'Evaluates precision@10 against held-out, observed outcomes: how many of the 10 recommendations match the chosen relevance labels?',
                'Runs offline experiments to compare different model approaches, selects the best one',
                'Hands the trained model artefact to the ML engineer with documentation on input features and expected output format',
              ],
              deliverable: 'A trained recommendation model that achieves target offline metrics, ready for production deployment',
            },
            {
              role: 'ML Engineer',
              color: '#4285f4',
              work: [
                'Wraps the trained model in a FastAPI serving endpoint that accepts user_id and returns ranked restaurant list',
                'Builds a real-time feature serving pipeline: when a request comes in, fetches the user\'s pre-computed features from Redis in under 5ms',
                'Load tests the endpoint to verify it handles 50,000 requests per minute with <100ms p99 latency',
                'Sets up model monitoring: alerts if the distribution of predicted scores shifts more than 10% from baseline',
                'Investigates a 3-day click-through-rate drop; an agreed trigger may start retraining with validated fresh data, followed by evaluation and release approval',
                'Deploys to production with a feature flag so the product team can roll out to 5% of users first',
              ],
              deliverable: 'A production recommendation API serving personalised results to millions of users with <100ms latency, full monitoring, and automated retraining',
            },
          ].map((item) => (
            <div key={item.role} style={{
              background: 'var(--bg2)', border: `1px solid ${item.color}30`,
              borderRadius: 10, padding: '18px 22px', marginBottom: 16,
            }}>
              <div style={{
                fontSize: 13, fontWeight: 800, color: item.color,
                fontFamily: 'var(--font-display)', marginBottom: 12,
              }}>
                {item.role}
              </div>
              <div style={{ marginBottom: 12 }}>
                {item.work.map((w, i) => (
                  <div key={i} style={{
                    fontSize: 13, color: 'var(--muted)', lineHeight: 1.7,
                    paddingLeft: 14, borderLeft: `2px solid ${item.color}40`,
                    marginBottom: 6,
                  }}>
                    {w}
                  </div>
                ))}
              </div>
              <div style={{
                fontSize: 12, color: item.color,
                background: `${item.color}10`, border: `1px solid ${item.color}25`,
                borderRadius: 6, padding: '6px 12px', lineHeight: 1.5,
              }}>
                <strong>Deliverable:</strong> {item.deliverable}
              </div>
            </div>
          ))}

          <Para>
            This example uses four specialists, but another team could distribute the work
            differently. For training, reconstruct features as they were available at each
            prediction time and keep future outcomes out of inputs. Offline precision@10
            evaluates observed labels and does not prove users would have ordered every
            unobserved restaurant. After launch, a properly designed online experiment
            measures outcomes and guardrails before the team draws causal conclusions.
          </Para>
          <Para>
            A score-distribution alert is a signal to investigate, not proof that the model
            is wrong. Define the baseline, statistical measure, sample size, segment and
            threshold for the workload. Before promotion, validate data, model quality,
            serving compatibility and rollback; retain human approval where the risk calls
            for it. Shared ownership makes these checks stronger, not less important.
          </Para>
        </div>
      </section>

      <Divider />

      {/* ── Part 10 — Interview Prep ─────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="prep">
        <SectionTag text="// Part 10 — Interview Prep" />
        <SectionTitle>5 Interview Questions — With Complete Answers</SectionTitle>

        {[
          {
            q: 'Q1. How would you explain the difference between a data engineer and a data scientist to a non-technical hiring manager?',
            a: `I would use a construction analogy. Building a house requires both architects who design the structure and interior designers who make it liveable and beautiful. Both professions work on the same house, but they solve completely different problems and require completely different skills.

A data engineer often designs and builds systems that move data from where it is created to where it needs to be used — the pipes, foundations, and infrastructure other work depends on. A failure can have a wide impact, depending on monitoring, backups, and consumer fallbacks.

A data scientist may use reliable data to discover patterns, build predictive models, and generate insights that the business can act on. The interior-designer analogy illustrates a dependency on a sound foundation, but it does not capture all the scientific, statistical, or engineering work the role can include.

The important point for a hiring manager is to identify the work and handoffs needed for the business problem. Teams may combine or specialise responsibilities; data engineering can also support reporting and operational use cases without a separate data science function.`,
          },
          {
            q: 'Q2. A job posting is titled "Data Scientist" but requires building and maintaining ETL pipelines, writing Airflow DAGs, and managing the data warehouse. Is this a data scientist role?',
            a: `It may be a hybrid data scientist role or a role weighted toward data engineering. A title alone does not establish whether the employer has misclassified the job, and the posting does not establish the employer's motivation.

Building ETL pipelines, writing Airflow DAGs, and managing a warehouse are common data engineering activities that a scientist may also perform. The posting does not tell us whether they take 60–70% of the time; ask for an actual breakdown, support structure, and examples of recent projects.

As a candidate, I would ask: "What percentage of my time would be spent on pipeline maintenance and infrastructure versus statistical modelling and machine learning?" I would discuss title, compensation, growth and support, then decide whether the mix fits my goals. Accurately describe the work and results in future applications.`,
          },
          {
            q: 'Q3. Why does the quality of data engineering work directly affect data science productivity?',
            a: `A data scientist needs data suited to the problem. Data quality affects models, predictions, and insights; several data engineering issues can slow work or degrade results, although the cause and impact need investigation.

First, they may repeat cleaning that could be shared in a reliable pipeline. The often-cited 60–80% preparation estimate has no specific supporting study in this lesson, so it is not a universal measurement. Some preparation and exploration are necessary to understand the modelling problem.

Second, they may not be able to trust the data. Silent quality issues or leakage can distort evaluation or production behavior. Diagnose the specific issue and compare training, evaluation, and serving conditions rather than assuming every model problem has the same cause.

Third, iteration may slow down. If there is no reusable dataset or feature table, experiments may repeat preparation work, increasing their cost.

Fourth, reproducibility may suffer. Pipeline bugs, missing versions, and incomplete lineage can make a trained model difficult to reproduce or audit. Preserve the relevant code, data versions, configuration, and evidence.

When data engineering is done well — reliable pipelines, documented datasets, and appropriate quality checks — teams can reduce repeated work and improve reproducibility. Scientists still evaluate data suitability and feature definitions. The effect on iteration time and model quality must be measured for the actual team.`,
          },
          {
            q: 'Q4. What is an analytics engineer and how do they differ from a data engineer and a data analyst?',
            a: `An analytics engineer sits at the boundary between data engineering and data analysis. The role emerged primarily because of dbt — the data transformation tool that lets teams write transformation logic in SQL, version-controlled and tested like software code.

A traditional data engineer focuses on the infrastructure and pipeline layer: ingestion, orchestration, storage architecture, data quality monitoring, and the Python code that moves data. They are infrastructure-minded and pipeline-focused.

A traditional data analyst focuses on the consumption layer: writing queries, building dashboards, and communicating insights to business stakeholders. They are business-minded and analysis-focused.

An analytics engineer often focuses on the transformation layer — the middle ground. They may write dbt models that transform raw ingested data into business-ready tables and collaborate on semantic definitions such as "revenue," "active users," or a delivered order. Data engineers, analysts, and business owners can also own or contribute to these definitions; individual SQL and modelling skills vary.

In terms of tools, an analytics engineer primarily uses dbt, SQL, and version control. They collaborate closely with data engineers (who own the raw data they transform) and data analysts (who consume the clean tables they produce). The role exists because the transformation work at many companies is large enough to need a dedicated owner with skills that span both engineering discipline and analytical thinking.`,
          },
          {
            q: 'Q5. A data scientist on your team complains that they spend most of their time cleaning data. As a data engineer, how do you respond and what do you do?',
            a: `This complaint is a useful signal to investigate with the data science team. It may reveal reusable infrastructure work, task-specific preparation, or another issue. My response has two parts: immediate investigation and a fix appropriate to the cause.

Immediately, I would sit down with the data scientist and understand specifically what cleaning they are doing. I want to understand: which tables are problematic, what kind of cleaning (deduplication, null handling, type casting, joining), how much time they are spending on each issue, and whether the issues are consistent or random.

This conversation may reveal several causes. First, Silver tables may be missing useful shared transformations such as reference joins. Second, schema changes, unexpected nulls, or duplicates may indicate data quality issues. Third, the scientist may need access to a documented Silver or Gold dataset — or may legitimately need raw Bronze data for exploration or reconstruction.

The systematic fix depends on the root cause. If Silver tables are insufficient, I work with the data scientist to understand what they need and extend the transformation layer. If quality issues exist, I add data quality checks to the affected pipeline steps. If they are using the wrong layer, I document which table they should use for which use case.

The broader principle: understand what consumers need, agree on ownership, and improve shared datasets where it is useful. Some preparation is specific to the scientist's hypothesis or model; source, platform, or business teams may also need to participate. Own the part your team agrees to maintain, rather than assuming every data problem has one owner.`,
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
            q: 'Treating a metric mismatch between two teams as a pipeline bug before checking whether the definitions actually agree',
            a: 'This lesson\'s Error Library includes a possible definition difference (all orders versus delivered orders). Source completeness, time windows, joins, and implementation defects can also explain a mismatch. Trace both calculations before concluding which cause applies.',
          },
          {
            q: 'Letting ad-hoc "can you rebuild this today?" feature requests bypass any prioritisation process',
            a: 'This lesson\'s Error Library shows the cost directly — without a request process, urgent asks interrupt pipeline maintenance and create scope creep. A short specification (what the feature is, how to compute it, which sources) before scheduling the work protects both the requester and the engineer\'s backlog.',
          },
          {
            q: 'Maintaining batch training-feature logic and real-time serving-feature logic as two separately-written implementations',
            a: 'This lesson\'s Error Library describes training-serving skew that can arise when feature calculations differ. Shared definitions or a library can reduce duplication, but test point-in-time correctness, input availability and actual training-serving parity as well.',
          },
          {
            q: 'Assuming two independently-computed business metrics (like "revenue" from two different teams) should naturally agree',
            a: 'This lesson\'s Error Library shows a hypothetical $4.2M versus $3.9M revenue disagreement. Investigate definitions, sources, timing, and implementation with finance; document authoritative definitions and reconcile reports without assuming the mismatch must have one cause.',
          },
          {
            q: 'Not setting up role-based data access before a new team member\'s first day',
            a: 'This lesson\'s Error Library shows a new data scientist blocked from day one by a permission-denied error on the exact table they needed. Define a data access matrix per role in advance so onboarding is a role assignment, not an individual permissions investigation under time pressure.',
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
            error: `Analyst complaint: "The numbers in your pipeline don't match my manual calculation — I don't trust this data"`,
            cause: 'One possible cause is a definition difference: the pipeline counts order_amount including cancelled orders while the analyst counts delivered orders. Depending on the agreed revenue definition, either calculation could also be wrong. Missing data, time windows, joins, and implementation errors are other possibilities.',
            fix: 'Do not dismiss the complaint. Trace both calculations, source coverage, filters, time windows, and joins to the divergence. Agree on and document the intended metric in a data dictionary or model description, and fix and reconcile the implementation if needed. Define metrics before building where possible, and revise them when requirements change.',
          },
          {
            error: `Data scientist complaint: "I need the user feature table rebuilt with these 12 new columns — can you do it today?"`,
            cause: 'No formal process exists for data scientists to request feature engineering work from data engineers. Without a prioritisation process, ad-hoc feature requests interrupt pipeline maintenance work and create scope creep in the data platform.',
            fix: 'Establish a feature request process: the data scientist submits a specification document describing what each feature is, how to compute it, which source tables to use, and what the expected output looks like. The data engineer reviews the spec, estimates effort, and schedules it in the team backlog. Urgent requests go through a separate escalation path. This prevents both "can you do it today?" surprises and engineers building features based on misunderstood requirements.',
          },
          {
            error: `ML model deployed to production is returning wrong predictions — investigation reveals the production feature table has different column distributions than the training feature table`,
            cause: 'A distribution difference is a signal, not proof of wrong predictions or training-serving skew. Possible causes include independently implemented feature logic, source changes, stale features, population or seasonal changes, and inconsistent time windows. Investigate model outcomes and individual feature values as well as distributions.',
            fix: 'Compare schemas, feature definitions, event-time availability, freshness, and representative inputs across training and serving. Shared code or a feature store such as Feast or Tecton can reduce duplication, but does not automatically guarantee parity. Add point-in-time and parity tests, monitor expected distributions and model outcomes, and investigate deviations before retraining or promotion.',
          },
          {
            error: `Analyst receives a Power BI report from the data team showing $4.2 million daily revenue. The finance team's report shows $3.9 million for the same day. Stakeholders are arguing about which number is correct.`,
            cause: 'The two reports may use different definitions, source coverage, time zones, settlement timing, or implementations. For example, refunds, pending settlements, or tax may be handled differently. The numerical difference alone does not establish which explanation applies.',
            fix: 'Reconcile the reports with data engineering, analytics, and finance. Document transaction statuses, refunds, tax, currency, timezone, and the timestamp defining each day. Establish an authoritative definition and dataset for each agreed use case and test the reconciliation. Reports may legitimately use different measures if those differences are explicit and maintained.',
          },
          {
            error: `New data scientist joins the team and discovers they cannot access the training data they need — permission denied on the Silver table`,
            cause: 'The required access may not yet be approved or provisioned, the wrong role may be active, or a policy may intentionally restrict the dataset. A permission-denied message alone does not prove that the platform was configured incorrectly.',
            fix: 'Prepare an access matrix and documented approval process before onboarding. Grant only the datasets and actions needed for the person\'s work, using appropriate IAM or database roles, and confirm any sensitive-data restrictions with the owner. Review access periodically and remove it when no longer needed. Measure onboarding time without bypassing approvals.',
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

      <DEWorkshop title="Assign responsibility for a broken recommendation feature"
        objective="Separate ownership of data, analysis, models and serving while defining clear handoffs."
        prerequisites="The Data Engineering Ecosystem and the source-to-consumer lifecycle.">
        <p>A recommendation model suddenly performs worse. The training job completed, the feature pipeline is green and the API is available. There is no single owner implied by those job statuses. Work backward from the business symptom and assign evidence collection to people who own each boundary.</p>
        <WorkshopCode>{`Question                                      Typical lead and evidence
Did source events change?                     DE: schema, coverage, event versions
Were training features correct at that time?   DE + DS: point-in-time dataset checks
Did the model lose predictive quality?         DS: evaluation by segment and period
Do online features match training features?    ML engineer + DE: freshness and parity
Did user behavior or the metric change?        Analyst + product: cohort analysis
Who coordinates the incident?                  Named incident lead, not a job title`}</WorkshopCode>
        <p>These are typical responsibilities, not universal job descriptions. Analytics engineers often own modeled SQL datasets and tests. Platform engineers may own shared compute and deployment tooling. In a small team one person may hold several responsibilities, but each dataset and service still needs an accountable owner.</p>
        <h3>Practice: write a useful handoff</h3>
        <p>You discover that a source duration field changed from seconds to milliseconds, but downstream code still interprets its raw value as seconds. Write a handoff containing impact, affected interval, evidence, proposed repair and the owner needed for approval. Avoid “the model is bad” as the entire diagnosis.</p>
        <WorkshopAnswer>
        <p>A useful handoff gives a concrete example: a duration of 120 seconds arrived as 120 before v2 and 120,000 milliseconds after v2; code that still interprets the raw value as seconds makes that feature 1,000 times too large. Identify the first affected event and training run, and compare raw and normalized values. The source owner confirms the new unit, DE repairs normalization and rebuilds affected features, DS reevaluates the model, and the serving owner checks online parity before restoring normal traffic.</p>
          <p>Assessment: explain why a successful pipeline does not prove model quality and why a model-quality alert does not prove that the data team caused the regression.</p>
        </WorkshopAnswer>
        <p>Further study: <a href="/learn/data-engineering/data-governance">dataset ownership and lineage</a> and <a href="/learn/ai-ml">the AI/ML learning path</a>.</p>
      </DEWorkshop>

      <KeyTakeaways items={[
        'Each role has common questions and emphases: data reliability, analysis, statistical modelling, and production ML. Responsibilities overlap, so agree on actual ownership rather than assuming permanent boundaries.',
        'Data engineers often build pipelines and platforms, and may also contribute to dashboards, models, or serving APIs when the team needs those skills.',
        'Data analysts often work on SQL, dashboards, reports, and metric definitions. They may also automate analyses, build data models, or use Python.',
        'Data scientists often train models, run experiments, and interpret results. Suitable data supports that work, but the 60–80% cleaning-time claim is unverified and preparation is not automatically wasted effort.',
        'ML engineers often build and operate production ML systems, including serving, monitoring, and retraining workflows. Scientists and engineers can share training, evaluation, and deployment responsibilities.',
        'The dependency diagram illustrates one possible set of handoffs. Failures can affect downstream consumers, but actual impact depends on the system, monitoring, and fallbacks.',
        'Generalist and specialist roles exist at companies of different sizes. Read the actual responsibilities and discuss support and growth rather than relying on company stage or title.',
        'Analytics engineers often combine transformation, data modelling, SQL, testing, and business context. Their responsibilities and skills overlap with other data roles.',
        'A data scientist posting that includes ETL or Airflow can be a valid hybrid role. Clarify the expected work, title, compensation, and career opportunities before deciding.',
        'Study periods such as 4–6 months for analysis or 6–9 months for engineering are illustrative, not verified hiring timelines or promises. Check current role requirements and choose a path suited to your experience.',
      ]} />

      <section style={{ marginTop: 40 }} aria-label="Official references">
        <SubTitle>Official references for this lesson</SubTitle>
        <Para>
          Compare role examples with
          {' '}<a href="https://www.onetonline.org/link/details/15-2051.00">O*NET data scientist tasks</a>,
          {' '}<a href="https://www.onetonline.org/link/details/15-2051.01">O*NET business intelligence analyst tasks</a>, and
          {' '}<a href="https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/machine-learning-operations-v2">Microsoft MLOps responsibilities</a>.
          For career information, check the
          {' '}<a href="https://www.bls.gov/regions/west/news-release/OccupationalEmploymentAndWages_Seattle.htm">BLS Seattle wage release</a>,
          {' '}<a href="https://learn.microsoft.com/en-us/credentials/certifications/azure-data-engineer/">retired Azure Data Engineer certification</a>, and
          {' '}<a href="https://learn.microsoft.com/en-us/credentials/certifications/fabric-data-engineer-associate/">Fabric Data Engineer certification</a>.
        </Para>
        <Para>
          For the scenario and troubleshooting examples, see
          {' '}<a href="https://developers.google.com/machine-learning/crash-course/production-ml-systems/monitoring">Google's production ML monitoring guidance</a>,
          {' '}<a href="https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning">Google Cloud MLOps validation guidance</a>, and
          {' '}<a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html">AWS IAM best practices</a>.
        </Para>
      </section>


      {/* ── Next Module CTA ──────────────────────────────────────────────── */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '24px', marginTop: 40 }}>
        <p style={{ fontSize: 10, color: 'var(--muted)', letterSpacing: '.12em', textTransform: 'uppercase', fontFamily: 'var(--font-mono)', fontWeight: 700, margin: '0 0 10px' }}>
          What comes next
        </p>
        <p style={{ fontSize: 15, color: 'var(--text)', lineHeight: 1.85, margin: '0 0 20px' }}>
          Lesson 06 teaches a repeatable way to sample US job postings and compare disclosed compensation and skill requirements. It does not publish a representative salary dataset or a verified hiring leaderboard.
        </p>
        <Link href="/learn/data-engineering/de-usa-job-market" style={{ background: '#00e676', color: '#000', padding: '11px 24px', borderRadius: 7, fontWeight: 700, fontSize: 13, textDecoration: 'none', display: 'inline-block' }}>
          Lesson 06 → Data Engineering in the US Job Market (2026)
        </Link>
      </div>
    </LearnLayout>
  )
}
