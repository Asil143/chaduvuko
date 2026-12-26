import type { Metadata } from 'next'
import { LearnLayout } from '@/components/content/LearnLayout'
import Link from 'next/link'
import { Callout } from '@/components/content/Callout'
import { KeyTakeaways } from '@/components/content/KeyTakeaways'
import { DEWorkshop, WorkshopCode, WorkshopAnswer } from '@/components/content/DEWorkshop'

export const metadata: Metadata = {
  title: 'Data Engineer vs Analyst vs Scientist vs ML Engineer — Data Engineering | Chaduvuko',
  description:
    'Clear, permanent boundaries between the four most confused roles in tech. Understand exactly what each role owns, who they work with, what skills they need, and which one to target for your career.',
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
      description="Clear permanent boundaries between the four most confused roles in tech."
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
          All four roles work with data, and job titles are not standardized. Teams make
          different choices about specialization and shared responsibilities.
        </Para>

        <Para>
          Understanding common areas of emphasis helps you prepare for interviews and
          discuss responsibilities with a team, without assuming fixed boundaries.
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
              { role: 'ML Engineer',     color: '#4285f4', question: '"How do we serve model predictions reliably to millions of users?"' },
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
          These questions are useful starting points, not exclusive job boundaries. People
          often contribute to several of them, and responsibilities vary across teams.
        </Para>

        <TryThis>
          Pick a data-related task you or a teammate did this week. Match it to the one
          "core question" above that it actually answers. If the task doesn't cleanly match
          the role doing it — an engineer building a dashboard, an analyst maintaining a
          pipeline — that's a real signal worth naming, not just an interesting exercise.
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
          often includes making data reliably available to analysts, scientists,
          ML engineers, and business teams. Other roles can also build or operate data systems.
        </Para>

        <SubTitle>What they own</SubTitle>
        <Para>
          Data engineers own the pipelines that move data and the platforms that store it.
          They design the architecture of the data lake, build the ingestion connectors,
          write the transformation logic that cleans and structures data, schedule and
          monitor every automated job, and maintain the data quality checks that ensure
          downstream consumers can trust what they receive. When data is wrong, missing,
          or late, a data engineer investigates and fixes it.
        </Para>

        <CodeBox label="A data engineer's actual daily work — mapped to skills">{`TASK                              PRIMARY SKILL USED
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

        <SubTitle>What they do not own</SubTitle>
        <Para>
          Dashboarding, modeling, deployment, and metric definitions may be led by other
          specialists or shared with data engineers. Ask about actual ownership rather than
          assuming the title rules particular work out.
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

        <CodeBox label="A data analyst's actual daily work — mapped to skills">{`TASK                              PRIMARY SKILL USED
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
          analyst may use SQL to explore and explain data, while an engineer may use it
          to build reliable models. Analysts can also maintain recurring models and engineers
          perform ad-hoc investigations; the work is not divided solely by query frequency.
        </Para>

        <Para>
          Analysts may also write transformations, manage data sources, and investigate
          quality issues. Teams should agree on handoffs and owners for shared datasets.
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
          looks backward — explaining what happened — the data scientist looks forward:
          what will likely happen next, and why.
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

        <CodeBox label="A data scientist's actual daily work — mapped to skills">{`TASK                              PRIMARY SKILL USED
────────────────────────────────────────────────────────────────
Train a churn prediction model     Python (scikit-learn, XGBoost)
for 6-month customer data          + statistics + feature engineering

Design an A/B test for a new       Statistics (hypothesis testing,
recommendation feature             power analysis, p-values)

Analyse whether a new pricing      Causal inference + regression
strategy caused revenue lift       analysis + business context

Build a demand forecasting         Time series analysis (Prophet,
model for Instacart's dark stores      ARIMA, or deep learning)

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
          Reliable training data and documented feature definitions help teams evaluate
          models. Data preparation can be shared across scientists, engineers, analysts,
          and source owners; the work needed varies by project.
        </Para>

        <Para>
          Reusable datasets, quality checks, and clear ownership can reduce repeated work,
          but they do not eliminate the need for task-specific exploration and validation.
        </Para>

        <Callout type="info">
          <strong>Illustrative difference:</strong> An analyst might investigate last quarter's
          churn, while a scientist might build a churn prediction model. In practice both can
          analyze historical data, run experiments, and contribute to modeling.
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
          ML engineers often work across machine learning and software engineering,
          helping build and operate reliable production ML systems.
        </Para>

        <SubTitle>What they own</SubTitle>
        <Para>
          Depending on the team, this work may include serving infrastructure, feature
          pipelines, monitoring, and retraining. A retrained model should be evaluated
          before deployment; a metric drop alone does not establish its cause.
        </Para>

        <CodeBox label="A ML engineer's actual daily work — mapped to skills">{`TASK                              PRIMARY SKILL USED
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
          Scientists and ML engineers both consider model quality and production behavior.
          A particular team may emphasize experimentation in one role and serving or
          operations in another, but people can contribute across both.
        </Para>

        <SubTitle>How ML engineer differs from data engineer</SubTitle>
        <Para>
          Both roles may build batch or streaming pipelines. Latency depends on the
          consumer's requirements; neither a one-hour nor a 10-millisecond target is
          inherent to a job title.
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
          The fastest way to permanently internalise the boundaries is to see the same
          dimension compared across all four roles at once.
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

SQL usage          Build models     Query for        Extract features Query for
                   that run daily   ad-hoc answers   for training     monitoring

Python usage       Pipeline code    Basic scripts    Model training   APIs + infra`}</CodeBox>

        <SubSubTitle>What each role cares about, depends on, and gets blocked by</SubSubTitle>
        <CodeBox label="Four roles compared — data quality focus, dependencies, and blockers">{`DIMENSION          DATA ENGINEER    DATA ANALYST     DATA SCIENTIST   ML ENGINEER
─────────────────────────────────────────────────────────────────────────────────
Cares about        Pipeline         Business logic   Statistical      Model latency,
data quality for   correctness      correctness      quality of data  throughput, drift

Works with data    Moves it,        Queries it,      Trains on it,    Serves predictions
                   structures it    analyses it      learns from it   from it

Infra ownership    Data platform    None             Notebooks/       Full production
                   (lake, warehouse)                 experiments      ML infra

Depends on         Source systems   Data engineers   Data engineers   Data scientists
                   being accessible making data      for clean data   for trained models
                                    reliable + clean

Blocked when       Source schema    DE pipeline      Data is dirty,   Model is not
                   changes          fails or data    unstructured,    production-ready
                                    is stale         or unavailable   or drifting

Typical background CS, SWE, or      Business, econ,  Statistics,      SWE or DS with
                   analytics        analytics, CS    maths, CS        strong eng skills`}</CodeBox>

        <SubTitle>The dependency chain — visualised</SubTitle>

        <Para>
          These roles are not independent. They form a chain where each role enables the
          next. This chain is why data engineering being done well has a multiplier effect
          on the entire organisation, and why data engineering being done poorly makes
          everyone downstream less effective.
        </Para>

        <SubSubTitle>From raw data to production ML features</SubSubTitle>
        <CodeBox label="The dependency chain — who enables whom">{`Raw data in source systems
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
Queries Gold tables      Gets Silver/feature
for business insights    tables for model training
Builds dashboards        Trains models, runs experiments
Reports findings         Produces predictions
     │                        │
     ▼                        ▼
Business decisions       ML ENGINEER
Strategy, resource       Takes trained model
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
    → Analyst has no data to analyse → dashboard goes stale
    → Scientist has no training data → models cannot be retrained
    → ML Engineer has no features → model predictions degrade silently`}</CodeBox>
      </section>

      <Divider />

      {/* ── Part 07 — The Unicorn DE and Overlap ────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 07 — Overlap and Reality" />
        <SectionTitle>Where the Roles Overlap — And What "Unicorn" Really Means</SectionTitle>

        <Para>
          Some teams use specialists; others combine responsibilities in generalist roles.
          Neither arrangement is automatically better. Consider the work, available support,
          and realistic expectations for each role.
        </Para>

        <SubTitle>What actually happens at different company stages</SubTitle>

        {[
          {
            stage: 'Early Startup (Seed to Series A)',
            employees: '< 50 people',
            reality: 'A small team may combine ingestion, analysis, and model-related responsibilities, depending on its needs.',
            title: '"Data Scientist" or "Data Person" — actually doing all four roles',
            color: '#00e676',
          },
          {
            stage: 'Growth Stage (Series B to C)',
            employees: '50–200 people',
            reality: 'A growing team may add dedicated pipeline, analytics, or modeling roles as its workload changes.',
            title: '"Data Engineer" + "Data Analyst/Scientist" (hybrid role)',
            color: '#7b61ff',
          },
          {
            stage: 'Scale Stage (Series D+)',
            employees: '200–1000 people',
            reality: 'A larger team may divide responsibilities across platform, analytics, and ML functions, with shared ownership at their boundaries.',
            title: 'Distinct DE / DA / DS teams, early MLE function',
            color: '#f97316',
          },
          {
            stage: 'Large/FAANG',
            employees: '1000+ people',
            reality: 'Large organizations may have specialist teams and career ladders, but responsibilities and structures still vary.',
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
          <strong>Clarify responsibilities before accepting any role.</strong>{' '}
          Ask how much time is spent on pipelines, analysis, modeling, on-call work, and
          stakeholder communication, and what support and expectations come with the job.
        </Callout>

        <SubTitle>The Analytics Engineer — the emerging fifth role</SubTitle>

        <Para>
          A relatively new role that sits at the boundary of data engineering and data
          analysis is the <strong>Analytics Engineer</strong>. Analytics engineers own the
          transformation layer, often using SQL and tools such as dbt to create tested,
          analysis-ready datasets. Skills and ownership vary by individual and organization.
        </Para>

        <Para>
          If you enjoy SQL modeling, software engineering practices, and collaboration with
          analysts, analytics engineering may be worth exploring. Check current role descriptions
          rather than assuming a particular tool or hiring trend.
        </Para>

        <TryThis>
          Identify which of the four company stages above your own team is closest to.
          Then check whether your job title matches the actual mix of work you're doing —
          per this Part's Callout, a title mismatch is worth naming and clarifying, not
          just tolerating.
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
          The fastest way to get clarity is to answer these four questions honestly:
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
          People enter these roles from varied backgrounds. The right starting point depends
          on your interests, prior skills, available learning time, and the roles available to you.
        </Para>

        <Para>
          Compare current job descriptions and identify recurring requirements. Build a small
          project, practice explaining your decisions, and seek feedback. No fixed preparation
          period or qualification guarantees an interview or job.
        </Para>

        <CodeBox label="Explore roles using evidence">{`1. Save a dated sample of relevant job postings.
2. Record required skills, location, level, and the source of each posting.
3. Compare those requirements with a project you can explain and demonstrate.
4. Choose the next prerequisite to learn and seek technical feedback.
5. Revisit the sample periodically; requirements and availability change.`}</CodeBox>
        <Para>
          Verify certification status and current requirements before paying for an exam.
          For example, Microsoft lists its former <a href="https://learn.microsoft.com/en-us/credentials/certifications/azure-data-engineer/">Azure Data Engineer Associate certification</a> as retired on March 31, 2025.
        </Para>

        <TryThis>
          Answer the three self-assessment questions above as honestly as you can, without
          trying to guess the "right" answer. See which role comes up most. Then compare
          that against the role you're currently pursuing or studying for — if they
          disagree, that's worth sitting with rather than dismissing.
        </TryThis>
      </section>

      <Divider />

      {/* ── Misconceptions ────────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="myth">
        <SectionTag text="// Misconceptions" />
        <SectionTitle>Five Misconceptions About These Four Roles</SectionTitle>

        {[
          {
            wrong: '"A \'Data Scientist\' job title always means the person does statistical modelling and ML"',
            right: 'Titles are not standardized. Read the responsibilities and ask about the balance of analysis, modeling, engineering, and operational work.',
          },
          {
            wrong: '"A data engineer and a data analyst are basically the same role since both use SQL heavily"',
            right: 'Both can investigate data and maintain recurring SQL models. Their priorities and ownership may differ, but the boundary depends on the team.',
          },
          {
            wrong: '"An ML engineer is just a data scientist who also happens to know how to code"',
            right: 'Production ML often involves serving, monitoring, and reliability as well as model evaluation. Scientists and engineers can share these responsibilities.',
          },
          {
            wrong: '"If a data scientist is stuck cleaning data all day, they just need to get faster at Python"',
            right: 'Investigate the actual sources of repeated preparation work with the scientist and source owners; reusable transformations or quality checks may help.',
          },
          {
            wrong: '"The \'unicorn\' generalist who does all four roles is the ideal a growing data team should aim for"',
            right: 'Both generalists and specialists can be effective. Team needs, workload, support, and individual skills determine the right balance.',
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
        <SectionTitle>One Business Problem — Four Collaborating Roles</SectionTitle>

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
            Fictional scenario — Food Delivery App · Personalised Recommendations
          </div>

          <Para>
            The product team wants to build a "Recommended for You" section on the
            home screen. Each user sees restaurants personalised to their taste history.
            Here is what each role does to make this happen.
          </Para>

          {[
            {
              role: 'Data Engineer',
              color: '#00e676',
              work: [
                'Builds a pipeline that ingests every order event from Kafka into the data lake in near real-time',
                'Creates a Silver table: one row per user per restaurant, with aggregated order count, last order date, and average rating given',
                'Creates features with event-time cutoffs so training examples use only information available at prediction time',
                'Schedules the feature table to rebuild every 6 hours so features stay fresh',
                'Adds data quality checks: alerts if user count drops more than 5% vs previous run',
              ],
              deliverable: 'Documented historical training features and serving features, with freshness and parity checks',
            },
            {
              role: 'Data Analyst',
              color: '#7b61ff',
              work: [
                'Analyses historical order data to understand: how many users order from the same restaurant repeatedly vs exploring new ones',
                'Segments users into behaviour groups: loyal, explorers, price-sensitive, cuisine-specific',
                'Measures baseline engagement: how often users currently open the home screen and what they click',
                'Defines the success metric: "recommendation click-through rate" and how to measure it in a fair A/B test',
                'Builds a dashboard to track control and treatment performance during the experiment',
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
                'Evaluates model performance: precision@10 (are the top 10 recommended restaurants ones the user would actually order from?)',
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
                'Investigates sustained click-through changes and evaluates retrained models before deployment',
                'Deploys to production with a feature flag so the product team can roll out to 5% of users first',
              ],
              deliverable: 'A recommendation API with an explicit latency target, monitoring, and a tested deployment process',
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
            In this fictional example, the team shares work across data preparation,
            modeling, serving, and measurement. Other teams can assign those responsibilities
            differently; clear handoffs still matter.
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
            a: `Data engineers often build and operate systems that make data available and reliable. Data scientists often investigate questions, design experiments, or build models using that data.

These are areas of emphasis, not exclusive boundaries: a scientist may build a pipeline and an engineer may analyze data. Ask about the actual work and collaboration in the team.`,
          },
          {
            q: 'Q2. A job posting is titled "Data Scientist" but requires building and maintaining ETL pipelines, writing Airflow DAGs, and managing the data warehouse. Is this a data scientist role?',
            a: `It may be a blended role. The title alone does not establish how the work is divided or why the employer chose it.

I would ask how much time is expected for pipeline maintenance, analysis, and modeling; who handles on-call incidents; and what success looks like. Then I would evaluate the role, title, compensation, and support against my goals.`,
          },
          {
            q: 'Q3. Why does the quality of data engineering work directly affect data science productivity?',
            a: `Reliable, documented datasets can reduce repeated preparation and make experiments easier to reproduce. Silent missing values, duplicates, or changes in source semantics can affect evaluation and predictions.

Pipeline checks, versioned transformations, lineage, and collaboration with source owners help identify issues. Scientists still need to validate data for their particular question, including leakage, sampling, and model suitability.`,
          },
          {
            q: 'Q4. What is an analytics engineer and how do they differ from a data engineer and a data analyst?',
            a: `An analytics engineer often builds tested, documented datasets for analysis, using SQL and version control, sometimes with dbt. Data engineers may focus on ingestion and infrastructure, while analysts may focus on investigation and communication.

These responsibilities overlap. Metric definitions should be agreed with the relevant business owners, and actual ownership differs by team.`,
          },
          {
            q: 'Q5. A data scientist on your team complains that they spend most of their time cleaning data. As a data engineer, how do you respond and what do you do?',
            a: `I would treat this as a signal to investigate, not proof of a particular team's failure.

Immediately, I would sit down with the data scientist and understand specifically what cleaning they are doing. I want to understand: which tables are problematic, what kind of cleaning (deduplication, null handling, type casting, joining), how much time they are spending on each issue, and whether the issues are consistent or random.

Possible causes include missing shared transformations, source schema changes, duplicates, or a dataset unsuitable for the intended use.

The systematic fix depends on the root cause. If Silver tables are insufficient, I work with the data scientist to understand what they need and extend the transformation layer. If quality issues exist, I add data quality checks to the affected pipeline steps. If they are using the wrong layer, I document which table they should use for which use case.

Agree on ownership and verify the result with the scientist. Some task-specific preparation may remain appropriate.`,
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
            a: 'This lesson\'s Error Library shows the "numbers don\'t match my manual calculation" case: the pipeline and the analyst were counting different things (all orders vs delivered orders only), not producing a bug. Trace both calculations to the exact point of divergence before assuming either side is wrong.',
          },
          {
            q: 'Letting ad-hoc "can you rebuild this today?" feature requests bypass any prioritisation process',
            a: 'This lesson\'s Error Library shows the cost directly — without a request process, urgent asks interrupt pipeline maintenance and create scope creep. A short specification (what the feature is, how to compute it, which sources) before scheduling the work protects both the requester and the engineer\'s backlog.',
          },
          {
            q: 'Maintaining batch training-feature logic and real-time serving-feature logic as two separately-written implementations',
            a: 'Separate implementations can drift. Share definitions where practical and test training and serving outputs for equivalent inputs, timing, and freshness; a feature store alone does not guarantee parity.',
          },
          {
            q: 'Assuming two independently-computed business metrics (like "revenue" from two different teams) should naturally agree',
            a: 'A mismatch can reflect different definitions, timing, missing transactions, or a pipeline error. Trace and reconcile both calculations before deciding how to fix it.',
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
            cause: 'The data engineer and analyst have a different definition of the metric being measured. For example, "revenue" in the pipeline counts order_amount including cancelled orders. The analyst\'s calculation counts only delivered orders. Neither is wrong — they are measuring different things. This is a definition gap, not a pipeline bug, but it feels like a pipeline bug until it is investigated.',
            fix: 'Never dismiss this complaint. Sit with the analyst and trace both calculations step by step until the exact point of divergence is identified. Once the divergence is found, establish an agreed definition, document it in the dbt model description or a data dictionary, and update the pipeline if needed. The real fix is to define metrics explicitly before building pipelines, not after.',
          },
          {
            error: `Data scientist complaint: "I need the user feature table rebuilt with these 12 new columns — can you do it today?"`,
            cause: 'No formal process exists for data scientists to request feature engineering work from data engineers. Without a prioritisation process, ad-hoc feature requests interrupt pipeline maintenance work and create scope creep in the data platform.',
            fix: 'Establish a feature request process: the data scientist submits a specification document describing what each feature is, how to compute it, which source tables to use, and what the expected output looks like. The data engineer reviews the spec, estimates effort, and schedules it in the team backlog. Urgent requests go through a separate escalation path. This prevents both "can you do it today?" surprises and engineers building features based on misunderstood requirements.',
          },
          {
            error: `ML model deployed to production is returning wrong predictions — investigation reveals the production feature table has different column distributions than the training feature table`,
            cause: 'Training-serving skew. The features used to train the model were computed differently from the features served in production. The data engineer built the batch feature pipeline for training using one SQL logic, and the ML engineer built the real-time serving pipeline independently with slightly different logic. The model was trained on batch features but is making predictions on real-time features that are computed differently.',
            fix: 'Compare feature definitions, event-time windows, missing values, and freshness across training and serving. Share transformation logic where practical and add parity tests using representative inputs. A feature store can help manage features, but does not automatically guarantee identical calculations or point-in-time correctness.',
          },
          {
            error: `Analyst receives a Power BI report from the data team showing $4.2 million daily revenue. The finance team's report shows $3.9 million for the same day. Stakeholders are arguing about which number is correct.`,
            cause: 'Two independent calculations of "revenue" exist with no agreed single source of truth. The data team\'s number likely includes a category of transactions that finance excludes (or vice versa) — perhaps refunds, pending settlements, or tax amounts are treated differently in each system.',
            fix: 'Compare definitions, reporting periods, transaction coverage, ingestion timing, and transformation logic with finance and analytics. Reconcile differences to source records and correct any defects. Document agreed definitions and ownership; separate reports may legitimately serve different accounting or operational purposes.',
          },
          {
            error: `New data scientist joins the team and discovers they cannot access the training data they need — permission denied on the Silver table`,
            cause: 'Data access controls were never set up properly when the data platform was built. Permissions default to restrictive for security, but nobody set up role-based access that maps job functions to what each role should be able to read. The new hire is blocked from day one.',
            fix: 'Establish a data access matrix before this becomes a blocker: define what each role (data engineer, data analyst, data scientist, ML engineer) can read and write by default. Create IAM roles or database roles that map to these definitions. When a new person joins, grant them the appropriate role rather than managing individual permissions. Document the process so it takes less than one hour to onboard a new data team member.',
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
        <p>You discover that a source field changed from seconds to milliseconds. Write a handoff containing impact, affected interval, evidence, proposed repair and the owner needed for approval. Avoid “the model is bad” as the entire diagnosis.</p>
        <WorkshopAnswer>
          <p>A useful handoff states that feature age became 1,000 times larger after source version v2, identifies the first affected event and training run, and includes a query comparing raw and normalized timestamps. The source owner confirms the new unit, DE repairs normalization and rebuilds affected features, DS reevaluates the model, and the serving owner checks online parity before restoring normal traffic.</p>
          <p>Assessment: explain why a successful pipeline does not prove model quality and why a model-quality alert does not prove that the data team caused the regression.</p>
        </WorkshopAnswer>
        <p>Further study: <a href="/learn/data-engineering/data-governance">dataset ownership and lineage</a> and <a href="/learn/ai-ml">the AI/ML learning path</a>.</p>
      </DEWorkshop>

      <KeyTakeaways items={[
        'Data engineering, analysis, data science, and ML engineering have different areas of emphasis, but their responsibilities overlap.',
        'Agree on accountable owners, definitions, access, and handoffs for shared datasets and services.',
        'Reliable, documented data helps analysis and modeling; consumers must still validate suitability for their own tasks.',
        'Analytics engineers often build tested, analysis-ready datasets and collaborate with both data and business teams.',
        'Evaluate job descriptions and learning paths against your goals. Titles, required skills, and time to employment vary.',
      ]} />


      {/* ── Next Module CTA ──────────────────────────────────────────────── */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '24px', marginTop: 40 }}>
        <p style={{ fontSize: 10, color: 'var(--muted)', letterSpacing: '.12em', textTransform: 'uppercase', fontFamily: 'var(--font-mono)', fontWeight: 700, margin: '0 0 10px' }}>
          What comes next
        </p>
        <p style={{ fontSize: 15, color: 'var(--text)', lineHeight: 1.85, margin: '0 0 20px' }}>
          Lesson 06 discusses the US data engineering job market. Verify salary and hiring information against current, dated sources.
        </p>
        <Link href="/learn/data-engineering/de-usa-job-market" style={{ background: '#00e676', color: '#000', padding: '11px 24px', borderRadius: 7, fontWeight: 700, fontSize: 13, textDecoration: 'none', display: 'inline-block' }}>
          Lesson 06 → Data Engineering in the US Job Market (2026)
        </Link>
      </div>
    </LearnLayout>
  )
}
