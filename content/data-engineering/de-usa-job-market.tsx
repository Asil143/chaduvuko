import type { Metadata } from 'next'
import { LearnLayout } from '@/components/content/LearnLayout'
import Link from 'next/link'
import { Callout } from '@/components/content/Callout'
import { KeyTakeaways } from '@/components/content/KeyTakeaways'
import { DEWorkshop, WorkshopCode, WorkshopAnswer } from '@/components/content/DEWorkshop'

export const metadata: Metadata = {
  title: 'Data Engineering in the US Job Market (2026) — Data Engineering | Chaduvuko',
  description:
    'Research data engineering roles, compare compensation, interpret required skills and build portfolio evidence using traceable employer postings.',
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

export default function DEUsaJobMarketModule() {
  return (
    <LearnLayout
      title="Researching Data Engineering Roles and Compensation"
      description="Use dated employer postings to research role scope, compensation disclosures, skill requirements, and career evidence."
      section="Data Engineering — Lesson 06"
      readTime="75 min"
    >

      {/* ── Part 01 — State of the Market ────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 01 — The State of the Market" />
        <SectionTitle>Research Data Engineering Roles With Evidence</SectionTitle>

        <Para>
          Data engineering roles differ by employer, level, location and the systems a team operates.
          Research them using dated employer postings, clearly distinguish required and preferred skills,
          and compare scope and expected ownership rather than relying on a title alone.
        </Para>

        <Para>
          Demand, job titles, team sizes, and technology choices change over time and vary
          between employers. Rather than infer a market trend from a list of company names,
          collect current postings for a defined role, location, and period, then report what
          that sample does—and does not—show.
        </Para>

        <HighlightBox>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 20 }}>
            {[
              { stat: 'Source', label: 'Employer postings', sub: 'Save URL, requisition ID and collection date' },
              { stat: 'Scope', label: 'Responsibilities', sub: 'Distinguish pipeline, platform and analytics work' },
              { stat: 'Level', label: 'Expected ownership', sub: 'Compare decisions and impact, not only titles' },
              { stat: 'Pay', label: 'Compensation components', sub: 'Separate base salary, bonus and equity' },
              { stat: 'Proof', label: 'Portfolio evidence', sub: 'Show tests, recovery and design reasoning' },
              { stat: 'Fit', label: 'Practical constraints', sub: 'Review location and role requirements' },
            ].map((item) => (
              <div key={item.label} style={{
                background: 'var(--bg2)', border: '1px solid var(--border)',
                borderRadius: 10, padding: '16px',
              }}>
                <div style={{
                  fontSize: 22, fontWeight: 900, color: 'var(--accent)',
                  fontFamily: 'var(--font-display)', letterSpacing: '-1px',
                  marginBottom: 4,
                }}>{item.stat}</div>
                <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)', marginBottom: 2 }}>
                  {item.label}
                </div>
                <div style={{ fontSize: 11, color: 'var(--muted)', fontFamily: 'var(--font-mono)' }}>
                  {item.sub}
                </div>
              </div>
            ))}
          </div>
        </HighlightBox>

        <Callout type="info">
          <strong>Evidence note:</strong> This lesson does not contain a representative salary
          survey or a verified live-vacancy list. The activities teach how to collect and compare
          current employer information; they do not establish national market statistics or
          promise employment outcomes.
        </Callout>
      </section>

      <Divider />

      {/* ── Part 02 — Compensation Research ─────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 02 — Compensation Research" />
        <SectionTitle>Compare Compensation Without Inventing Market Benchmarks</SectionTitle>
        <Para>
          This lesson does not include a dated, representative salary dataset. It therefore does
          not publish salary bands, city multipliers, or employer-type pay premiums as market
          facts. Use the checklist below to build a traceable comparison for a specific role and
          time period.
        </Para>
        <CodeBox label="A repeatable compensation comparison checklist">{`For every posting or disclosure, record:
  source URL and collection date
  title, level, location, and responsibilities
  stated base-pay range and currency/pay period
  bonus and equity separately, including valuation caveats
  whether the source is employer-posted or self-reported

Compare roles with similar level and scope.
Report sample size, date window, exclusions, and missing values.
Do not infer a market median from a few postings.`}</CodeBox>
        <TryThis>
          Select one role level and three locations. Collect current employer-posted ranges,
          record source URLs and dates, and compare only entries with the same compensation
          definition. If the sample is too small, state that instead of calculating a market median.
        </TryThis>

        <SubTitle>Experience and responsibility: a historical teaching example</SubTitle>
        <Para>
          The earlier version of this lesson used the following figures to illustrate how
          responsibilities and compensation might change with scope. They have no supporting
          survey and are retained for comparison practice only. They are not verified pay
          bands, current offers, national medians, or a recommendation for what to accept.
          Experience alone does not determine level, and the same title can mean different things.
        </Para>
        <CodeBox label="Unsourced historical illustration — annual USD, not market data">{`Illustrative level   Years      Base range     Total-comp range
Junior               0–2        $75K–$100K     $80K–$110K
Data engineer        2–4        $100K–$140K    $130K–$175K
Senior               4–7        $140K–$185K    $155K–$215K
Staff / lead         7–10       $185K–$240K    $215K–$290K
Principal            10+        $240K–$320K+   $290K–$420K+

Possible responsibility differences to investigate:
  Junior: contributes to a pipeline with review and support.
  Data engineer: owns parts of delivery and operational follow-through.
  Senior: designs solutions, mentors and coordinates across teams.
  Staff / lead: influences platform decisions across multiple teams.
  Principal: may shape technical direction across an organization.

These are examples, not universal job ladders or eligibility rules.
The total-comp figures cannot be added to the base figures: they
already include assumed variable compensation or equity.`}</CodeBox>

        <SubTitle>Location and employer category: separate arithmetic from evidence</SubTitle>
        <Para>
          The earlier lesson also attached multipliers to locations and employer types.
          They were not supported by a dataset and cannot establish how employers adjust pay.
          The numbers below preserve its arithmetic examples without treating those city or
          company-type associations as facts. Even an employer with location-based pay may use
          different zones, eligibility rules, levels, or ranges for different roles.
        </Para>
        <CodeBox label="Unsourced historical multiplier exercise — hypothetical only">{`Starting annual base in each calculation: $150,000
1.30 × $150,000 = $195,000
1.20 × $150,000 = $180,000
1.10 × $150,000 = $165,000
1.05 × $150,000 = $157,500
0.95 × $150,000 = $142,500
0.85 × $150,000 = $127,500

The old lesson associated these figures with the Bay Area, Seattle,
New York City, Austin, Boston, Chicago, US remote roles and lower-cost
metros such as Columbus, Raleigh and Tampa. Those associations and
its reference-city assumptions were not verified. Do not use the
figures as location-specific pay guidance.

It also used 1.75, 1.15, 1.10, 1.00, 0.95 and 0.70 as
illustrative company-category factors. They do not prove a premium
or discount for any product company, enterprise or consultancy.`}</CodeBox>
        <CodeBox label="Previous unsourced company-category examples — not verified compensation">{`Earlier illustration            Factor   Mid-level total-comp example
Large technology / AI labs      1.75     $175K–$260K
Large enterprise                1.15     $150K–$185K
High-growth startup             1.10     $115K–$150K
Product company                 1.00     $130K–$175K
Enterprise software             0.95     $125K–$165K
Consulting                      0.70     $95K–$130K

These illustrative ranges and factors cannot be checked against a
survey, and the ranges do not follow from a single common base.
They do not support comparing employers or setting salary targets.
The earlier lesson also claimed specific category-wide premiums and
discounts, but supplied no evidence for those claims. Individual
offers can differ in base, bonus, equity and employment terms.`}</CodeBox>
        <Para>
          A useful comparison holds level, responsibilities, location, employment type, and
          compensation definition as constant as possible. A remote role may specify geographic
          eligibility or pay zones; do not assume remote work carries a premium. Public salary
          reports and advertised ranges are different kinds of evidence, and a range midpoint is
          not necessarily a likely offer.
        </Para>

        <SubTitle>What is included in an offer?</SubTitle>
        <CodeBox label="Total compensation: questions, not guaranteed values">{`Base pay:
  Annualized salary, payment frequency, location basis and review terms.
  Is the number a disclosed range or the individual's written offer?

Cash bonus:
  Target percentage, performance measures, payment timing and eligibility.
  A target or discretionary bonus is not the same as guaranteed cash.

Equity:
  Restricted stock units (RSUs) and options are different instruments.
  Ask about grant size, vesting, expiration, exercise price where
  relevant, dilution, liquidity and what happens on departure.
  A private-company valuation is not a guaranteed sale price.

Other components:
  Sign-on or relocation payments, repayment conditions, retirement
  contributions, insurance, leave, equipment and location expenses.

Compare year-by-year vesting and one-time payments separately from
recurring base pay. Tax and equity questions may need qualified advice.`}</CodeBox>
        <TryThis>
          Create a year-one and year-two comparison for two fictional offers. Show guaranteed
          base separately from a target bonus, a one-time sign-on payment and equity with uncertain
          value. Mark unknown terms as missing; do not fill them with assumptions.
        </TryThis>

        <SubTitle>Real posting exercise: one observed employer disclosure</SubTitle>
        <Para>
          On December 26, 2026, the official{' '}
          <a href="https://careersatdoordash.com/jobs/senior-software-engineer-data-engineering/8193584/">
            DoorDash Senior Software Engineer, Data Engineering posting
          </a>{' '}
          listed job ID 3545300, a hybrid role in San Francisco, Sunnyvale or Seattle.
          It disclosed a US national base-pay range of $143,800–$211,500 and equity grant
          opportunities. The posting states that base pay is localized by work location.
          This is one advertised role, not an accepted offer or a market benchmark; the posting
          and its terms may change or disappear. A direct link check on December 30, 2026
          returned HTTP 403, so the posting's current status and accessibility could not be
          confirmed from that client. Do not treat this observation as a current opening.
        </Para>
        <CodeBox label="Reading the observed DoorDash posting">{`Responsibilities in this posting:
  design data models and lake / warehouse pipelines;
  work with stakeholders, add quality checks and monitoring;
  improve reliability and help onboard other engineers.

Qualifications include:
  professional and relevant data experience, Python or Java,
  SQL and distributed-computing knowledge, orchestration,
  distributed / streaming technologies, and communication.

Do not infer that every DoorDash team uses the same stack, that all
applicants receive the top of the range, or that equity has a
particular value. Reopen the official posting before relying on it.`}</CodeBox>
      </section>

      <Divider />

      {/* ── Part 03 — Employer Research ──────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 03 — Employer Research" />
        <SectionTitle>Find Current Openings From Employer Sources</SectionTitle>
        <Para>
          This lesson does not verify which employers are hiring now, their hiring volume,
          internal technology stacks, team culture, compensation, or interview practices.
          Company names and stacks can become stale, so treat third-party summaries as leads
          and check dated postings on the employer's careers site.
        </Para>
        <CodeBox label="Employer-posting evidence log">{`Company | Official posting URL | Requisition ID | Collected date
Role / level | Location | Required skills | Preferred skills
Responsibilities | Compensation disclosure | Posting status

Keep notes with the collection date. Recheck before calling a role current.
A posting disappearing does not prove that the role was filled.`}</CodeBox>

        <SubTitle>Employer categories and research leads</SubTitle>
        <Para>
          The earlier lesson named the organizations below as leads for different kinds of data
          work. These are not verified current openings, claims about team culture, hiring volume,
          pay, mentorship, or a ranking of employers. Categories overlap and organizations change;
          inspect the specific team, role and location rather than assuming a company-wide pattern.
        </Para>
        <CodeBox label="Names preserved as research leads, not current hiring claims">{`Product and marketplace companies:
  DoorDash, Airbnb, Shopify, Stripe, Brex, Robinhood, Instacart.
  Possible research questions: marketplace metrics, payments,
  logistics, product analytics and cross-team data products.

Data-platform vendors:
  Databricks, Snowflake.
  Explore whether a role builds a platform, supports customers,
  develops internal analytics, or combines those responsibilities.

Large enterprises and cloud providers:
  JPMorgan Chase, Goldman Sachs, Walmart Global Tech,
  Amazon, Microsoft, Google.
  Investigate business domain, platform ownership, legacy-system
  integration, security and the specific team's cloud environment.

Consulting and services:
  Accenture, Deloitte, KPMG, Cognizant, PwC.
  Ask whether work is client-facing, which client or project is
  involved, travel expectations and who operates the pipeline.

Other client-facing or specialized organizations:
  Palantir, Thoughtworks, Slalom.
  Check the actual role: forward-deployed, consulting, product and
  internal data-platform positions can have very different scopes.`}</CodeBox>
        <Para>
          The old lesson associated individual employers with specific tool lists: for example,
          Spark, Kafka, Airflow, dbt, Snowflake, Redshift, BigQuery, Azure, AWS and proprietary
          systems. Those associations were not sourced and may refer to a particular team, past
          project, or neither. Use them as search terms, not statements about a current stack.
        </Para>
        <CodeBox label="Earlier unsourced company/tool associations — research leads only">{`The following preserves the earlier lesson's specific associations.
They have not been independently verified, even as historical facts.
They do not establish that a company or team currently uses a tool.

DoorDash:        Spark, Kafka, Airflow, dbt, Snowflake
Airbnb:          Spark, Airflow, Druid, Kafka
Shopify:         Spark, dbt, Redshift, Airflow
Stripe:          Spark, Kafka, ClickHouse, Airflow
Brex:            dbt, Snowflake, Airflow, Kafka
Robinhood:       Python, PostgreSQL, Redshift, Kafka
Instacart:       Kafka, Spark, BigQuery
Databricks / Snowflake: their platforms, Python, SQL

JPMorgan Chase:  Spark, Python, internal platforms
Goldman Sachs:   Slang, Python, AWS
Walmart:         Spark, Kafka, Hive, Azure
Amazon:          AWS, Redshift, Glue, Kinesis
Microsoft:       Azure, Databricks, Synapse
Google:          Google Cloud, BigQuery, Dataflow, Pub/Sub

Accenture:       Informatica, SQL, Azure, AWS
Deloitte:        Hadoop, Spark, SQL, cloud tools
KPMG:            Azure, AWS, SQL, Talend
Cognizant:       SQL, SSIS, Azure, Power BI
PwC:             Azure Databricks, ADF, Snowflake
Palantir:        Python, SQL, custom platforms
Thoughtworks:    cloud tools, dbt, Airflow, Spark
Slalom:          AWS, Azure, Spark, dbt

Check a dated official role or engineering source before making
any claim about a specific team, role, technology or time period.`}</CodeBox>
        <CodeBox label="Investigate a specific employer and team">{`1. Find the role on the organization's official careers site.
2. Record the role ID, location, employment type and date collected.
3. Separate the team's stated responsibilities from marketing language.
4. Record technologies actually named and whether each is required.
5. Check an official engineering article for its date and team context.
6. Ask about on-call, mentoring, collaboration and success measures.
7. Recheck the posting before applying; save a link and your notes.

Do not infer company-wide working conditions from one blog or review.`}</CodeBox>
        <TryThis>
          Compare a product role with a consulting or enterprise role. Describe one similarity
          and one difference supported by each posting. If the postings omit on-call or mentoring,
          record those fields as unknown and prepare questions instead of guessing.
        </TryThis>
      </section>

      <Divider />

      {/* ── Part 04 — Skill Research ────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 04 — Skill Research" />
        <SectionTitle>Build a Skill Map From a Defined Posting Sample</SectionTitle>
        <Para>
          The categories below are a study checklist, not a ranking or claim about how often
          US job descriptions mention a tool. Requirements vary by employer, role level, and
          posting date. To make a frequency claim, define a sample, code each posting consistently,
          and publish the denominator and collection window.
        </Para>
        <CodeBox label="Skill categories to code in each sampled posting">{`SQL and data modeling
Programming, testing, and packaging
Cloud platform and storage
Batch/stream processing and orchestration
Warehouse/lakehouse and transformation tools
Quality, security, CI/CD, and operations

For each category, record required / preferred / absent.
Count postings—not individual repeated keywords—as the denominator.`}</CodeBox>
        <TryThis>
          Collect a bounded set of current postings for one level and region. Remove duplicates,
          label each skill as required or preferred, and report how many postings you reviewed.
          Do not generalize the result to the whole market.
        </TryThis>
        <SubTitle>Calculate a sample result without turning missing information into a claim</SubTitle>
        <Para>
          Suppose a fictional sample contains ten unique postings and nine explicitly list SQL
          as required. The sample result is 9 out of 10, or 90% of these postings—not 90% of
          all jobs. If another skill is listed as preferred in two postings and not mentioned
          in eight, record those eight as not mentioned; the posting cannot tell you whether
          the employer would value the skill in practice. Preserve the source text and your
          coding rule so another reader can reproduce or challenge the classification.
        </Para>
        <Para>
          If only four of the ten postings disclose a comparable annual base-pay range, report
          four disclosed and six missing. A summary of those four describes disclosed ranges
          in this small selected sample, not the pay of all applicants or accepted offers.
          Separate hourly rates, currencies, location bands and bonus or equity before comparing.
        </Para>

        <SubTitle>Detailed skill map: foundations and production practice</SubTitle>
        <Para>
          The older lesson grouped skills into two tiers and assigned frequency percentages
          without a dataset. Those percentages and universal rankings should not guide a career
          decision. The following preserves the skills and their practical applications; choose
          priorities using your own goals, prerequisites and dated posting sample.
        </Para>
        <Para>
          Specifically, the former “90%+” and “40–70%” job-description tiers had no cited
          sample, date range or denominator. They are unverified historical claims, not
          measured frequencies; the skill categories below make no prevalence claim.
        </Para>
        <CodeBox label="SQL, Python, modeling, cloud and orchestration">{`SQL
  Practice joins, aggregations, common table expressions and window
  functions. Explain nulls, duplicates and grain. Inspect a query plan
  and measure the effect of a filter or model change.

Python and software engineering
  Read data from an API or file, validate it and transform it.
  Organize functions and modules, use a virtual environment, test
  failures, manage dependencies and document how to run the project.
  Object-oriented design is useful in some projects, not mandatory
  for every solution. Notebooks can also be appropriate.

Data modeling
  Define the grain before constructing facts and dimensions.
  Compare normalized and dimensional models, document keys and
  handle slowly changing attributes when the use case needs them.
  Validate how joins affect row counts and business metrics.

Cloud and storage
  Explore one platform deeply enough to explain identity, storage,
  compute, cost, logging and least privilege. AWS, Azure and Google
  Cloud are examples; a posting may also involve another environment.

Orchestration
  Explain dependencies, scheduling, retries, backfills and alerts.
  Airflow, Dagster and Prefect are examples, not interchangeable
  guarantees of capability or proof of any tool's market share.`}</CodeBox>
        <CodeBox label="Distributed systems, streaming and delivery">{`Spark / distributed processing
  Explain partitioning, joins, skew, shuffle, file layout and a
  measured debugging approach. A workload does not automatically
  need Spark just because the dataset sounds large.

Transformations and warehouses
  Practice tested, documented transformations with SQL or tools such
  as dbt. Compare the relevant platform's pruning, clustering,
  materialization and billing mechanisms instead of assuming they
  work identically in Snowflake, BigQuery and Redshift.

Streaming
  Investigate ordering, offsets, checkpoints, late events, replay and
  idempotency. Kafka, Kinesis and Flink have different roles and are
  not direct substitutes for every part of a streaming architecture.

CI/CD and infrastructure
  Review source control, tests, deployment approvals and rollback.
  Docker, Terraform and GitHub Actions are possible tools; identify
  who owns deployment and infrastructure for the target role.

Reliability and security
  Explain freshness, reconciliation, monitoring, access controls,
  sensitive-data handling and a recovery plan using evidence from
  your own project or experience.`}</CodeBox>
        <TryThis>
          Pick one project you can discuss honestly. Prepare five follow-up answers:
          its data source and license, model grain, failure handling, a measured trade-off,
          and one improvement you would make before production. Distinguish your own work
          from a tutorial or a team contribution.
        </TryThis>
      </section>

      <Divider />

      {/* ── Part 05 — Reading a Job Posting ─────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 05 — Reading a Job Posting" />
        <SectionTitle>Separate What a Posting Says From What You Need to Verify</SectionTitle>
        <Para>
          Job-posting language is not a universal code. Interpret each requirement in context,
          distinguish required from preferred qualifications, and ask the employer about unclear
          details rather than assuming how a phrase applies.
        </Para>
        <CodeBox label="Questions to ask while reviewing a posting">{`Experience requirement:
  Is the number a strict minimum, a preference, or a description of typical candidates?
  Which responsibilities require that experience?

Degree or equivalent experience:
  What evidence does this employer accept as equivalent?

Work authorization / sponsorship:
  What does this specific role require, and when must the requirement be met?

Compensation and equity:
  What are the range, location basis, variable components, and applicable conditions?

Role scope:
  Which systems will this person own, and what does success look like?`}</CodeBox>
        <TryThis>
          Choose a current posting and highlight each statement as required, preferred, or
          unclear. Write one specific question for every unclear requirement and check the
          employer's official posting for updates before applying.
        </TryThis>

        <SubTitle>Decode common phrases without assuming hidden rules</SubTitle>
        <CodeBox label="What to ask about a job description">{`"5+ years of experience required"
  Identify the stated requirement and its related responsibilities.
  If you are unsure whether comparable experience qualifies, ask.
  Do not assume it is always flexible or always an automatic rejection.

"Bachelor's degree or equivalent experience"
  The posting offers an alternative, but the employer determines
  what it accepts. Ask how prior work or projects are evaluated.

"Authorized to work in the US"
  This phrase alone does not tell you a role's sponsorship policy.
  Check the complete posting and ask the employer about the specific
  requirement and timing; seek qualified advice for personal questions.

"Fast-paced environment"
  Ask about planning, changing priorities, support and on-call.
  The phrase alone does not establish workload or team culture.

"Ownership mentality"
  Ask what decisions the person makes, who reviews changes, who
  responds to incidents and what support the team provides.

"Competitive salary + equity"
  Request the actual written terms, instrument, vesting and conditions.
  Do not equate an advertised range with your individual offer.`}</CodeBox>
      </section>

      <Divider />

      {/* ── Part 06 — Demonstrating Skills ──────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 06 — Demonstrating Skills" />
        <SectionTitle>Show Evidence That Matches the Role</SectionTitle>
        <Para>
          Education and experience requirements differ by employer. Read each posting literally,
          distinguish required from preferred qualifications, and ask the recruiter about any
          ambiguous requirement. A portfolio can demonstrate some skills, but it does not
          automatically replace a stated degree, experience, or work-authorization requirement.
        </Para>
        <CodeBox label="A project brief for demonstrating data-engineering skills">{`Choose a public dataset and document its license and source.
Build a small ingestion and transformation pipeline.
Add schema and data-quality checks, plus tests for failure cases.
Make the run repeatable and explain how retries avoid duplicates.
Include a data model, architecture diagram, and clear README.
Record what you would change for production scale and security.

Describe your own contribution accurately. Do not claim production use
or employer experience for a learning project.`}</CodeBox>
        <TryThis>
          Compare the project evidence with one current job posting. For every required skill,
          note a specific artifact or experience that demonstrates it; mark gaps honestly and
          identify the next practice task.
        </TryThis>

        <SubTitle>Paths into the field without a CS degree</SubTitle>
        <Para>
          People may learn through self-study, bootcamps, community college, another degree,
          adjacent roles, or a combination. None guarantees a data-engineering job, and an
          employer may have specific education or experience requirements. Compare the full
          cost, time commitment, prerequisite support, feedback and your own constraints.
        </Para>
        <CodeBox label="Historical path examples — illustrative, not typical outcomes">{`The earlier lesson used these unsupported time and cost examples:

  Self-study and projects:  6–10 months; $0–$500 in courses.
  Bootcamp:                 4–6 months plus job search; $10K–$20K.
  Community college:       1–2 years; $3K–$10K.

These are not verified current prices, completion times, placement
rates, or time-to-first-job estimates. Actual costs can include fees,
equipment, cloud usage, living expenses and lost working hours.

Before choosing:
  Read the current curriculum and prerequisites.
  Verify total price, financing and refund terms with the provider.
  Ask how feedback, accessibility and career support work.
  Examine outcomes definitions, sample sizes and reporting dates.
  Check transfer-credit claims directly with the receiving institution.
  Reserve time to practice, review and revise; do not assume an offer.`}</CodeBox>
        <SubTitle>Turn previous experience into relevant evidence</SubTitle>
        <CodeBox label="Example: retail operations to a data project">{`Prior domain knowledge:
  Inventory, stockouts, store operations and reporting questions.

Project question:
  How could a team measure stock availability by store and day?

Build:
  Use a licensed public or synthetic dataset; describe its limits.
  Ingest records, preserve a raw copy and create modeled tables.
  Define the grain and document how late corrections are processed.
  Test duplicates, missing keys and invalid quantities.
  Add a scheduled run, monitoring and a recovery demonstration.

Explain:
  Which design decisions did you make and why?
  Which parts did you implement yourself?
  What remains untested or unsuitable for production?
  How does this evidence map to the posting's actual requirements?`}</CodeBox>
        <Para>
          A readable repository, meaningful commits, a clear README and a demonstration can
          help someone inspect your work. Depth is useful when it lets you explain decisions
          and limits; one project is not automatically superior to several, and no portfolio
          guarantees an interview. Never imply a learning project was a production deployment.
        </Para>
      </section>

      <Divider />

      {/* ── Part 07 — Certifications ────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 07 — Certifications" />
        <SectionTitle>Evaluate Certifications as One Piece of Evidence</SectionTitle>
        <Para>
          A certification can show structured study or familiarity with a vendor platform, but
          it does not by itself establish practical skill or guarantee an interview. Certification
          names, exam versions, eligibility rules, and availability change; check the issuing
          provider's official page before planning or listing a credential.
        </Para>
        <CodeBox label="Before spending time or money on a certification">{`Check the provider's official page for:
  current exam status, version, price, and renewal rules
  topics covered and required prerequisites
  whether the target postings request or prefer the credential
  whether a hands-on project would better demonstrate the same skill

Describe credentials accurately. Do not imply that a certificate is a license
or proof of production experience.`}</CodeBox>

        <SubTitle>Credentials and training from the earlier lesson</SubTitle>
        <Para>
          These are study options, not a ranked list of employer preferences. Check current
          exam guides, prerequisites, pricing, renewal rules and the requirements in your
          target postings before choosing. Pair any study with an honest practical example.
        </Para>
        <CodeBox label="Compare scope and fit">{`AWS Certified Data Engineer – Associate
  Covers AWS data services, ingestion, transformation, data models,
  orchestration and quality. Review the current official exam guide.

Microsoft Certified: Fabric Data Engineer Associate (DP-700)
  Focuses on data engineering workloads in Microsoft Fabric.
  It is distinct from the former Azure Data Engineer credential.
  Microsoft retired Azure Data Engineer Associate / DP-203 on
  March 31, 2025, including its renewal assessment.

Google Cloud Professional Data Engineer
  Covers design, ingestion, processing, storage, operations and
  security in a Google Cloud data-engineering context.

Databricks Certified Data Engineer Associate
  Covers foundational data engineering on the Databricks platform,
  including ingestion, transformation, operations and governance.

dbt Fundamentals
  A training resource for learning dbt concepts; do not describe
  course completion as a professional certification unless the
  issuer specifically grants and names that credential.`}</CodeBox>
        <Para>
          Official resources:{' '}
          <a href="https://aws.amazon.com/certification/certified-data-engineer-associate/">AWS</a>,{' '}
          <a href="https://learn.microsoft.com/en-us/credentials/certifications/fabric-data-engineer-associate/">Microsoft Fabric</a>,{' '}
          <a href="https://learn.microsoft.com/en-us/credentials/certifications/azure-data-engineer/">retired Microsoft Azure credential</a>,{' '}
          <a href="https://cloud.google.com/learn/certification/data-engineer">Google Cloud</a>,{' '}
          <a href="https://www.databricks.com/learn/certification/data-engineer-associate">Databricks</a>, and{' '}
          <a href="https://learn.getdbt.com/courses/dbt-fundamentals">dbt Learn</a>.
        </Para>
        <TryThis>
          Compare three relevant postings with one provider's exam guide. List topics that
          overlap, topics the exam does not demonstrate hands-on, and the time and cost you
          would spend. Decide whether certification, project work or both fits your goal.
        </TryThis>
      </section>

      <Divider />

      {/* ── Part 08 — Comparing an Offer ─────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 08 — Comparing an Offer" />
        <SectionTitle>Ask Clear Questions About Compensation</SectionTitle>
        <Para>
          Compensation structures and negotiation practices differ by employer, location, and
          role. There is no guaranteed script or universal rule about when to share a range.
          Use employer disclosures and the written offer to understand what is actually being
          offered, and seek qualified advice for tax, immigration, or contract questions.
        </Para>
        <CodeBox label="Questions to clarify before comparing offers">{`What is the base salary, currency, and pay period?
Is bonus guaranteed, target-based, or discretionary?
For equity: what instrument, vesting schedule, and relevant terms apply?
What benefits, work location, and start-date conditions apply?
Which details will appear in the written offer?

Compare guaranteed cash separately from variable or illiquid compensation.
Do not treat a competing offer or public salary estimate as a guarantee.`}</CodeBox>
        <TryThis>
          Draft a short, factual email asking for any missing compensation details. Keep the tone
          professional, avoid claims you cannot substantiate, and make any decision only after
          reviewing the written terms.
        </TryThis>

        <SubTitle>Practical negotiation choices</SubTitle>
        <CodeBox label="Prepare, ask and compare without relying on a guaranteed script">{`Before a conversation:
  Read the role's disclosed range and note its location and level.
  Decide what compensation, benefits, flexibility and scope matter.
  Record your evidence and any constraints or decision deadline.

When expectations come up:
  You may ask, "What range is budgeted for this role and location?"
  You may also share a researched range if you choose. Neither
  approach guarantees an outcome or fits every employer.

If you have another offer:
  Compare the written terms honestly. Do not invent an offer or
  disclose another employer's confidential information.

Questions about a proposal:
  Is the base negotiable? Is the bonus a target or guaranteed?
  What is the equity instrument and vesting schedule?
  Are sign-on payments subject to repayment?
  Can the team clarify location, flexibility or the start date?

Before resigning:
  Review the written offer and any remaining conditions. An offer
  in writing is important evidence, not a guarantee of future events.`}</CodeBox>
        <SubTitle>Worked negotiation arithmetic</SubTitle>
        <Para>
          This is a fictional example retained from the earlier lesson, not a verified outcome
          or a recommended tactic. A candidate has a $145,000 competing base offer; a target
          employer initially offers $155,000 base and later proposes $172,000 base plus a
          different equity grant. The base increase over the initial target-employer offer is
          $17,000, or approximately <strong>10.97%</strong>, not 24%. The equity change cannot
          be valued from these details alone.
        </Para>
        <CodeBox label="Calculate the base-pay change">{`($172,000 - $155,000) / $155,000 × 100 = 10.97% approximately

The $145,000 competing offer is a separate comparison point.
It does not prove why the employer changed its proposal.
Review all written terms before comparing the two offers.`}</CodeBox>
        <Para>
          A possible request is: “Thank you for the offer. Based on the role's scope and the
          compensation information I reviewed, could we discuss the base salary and equity
          terms?” Replace this with your own accurate information and tone. An employer may
          accept, decline, or propose something else.
        </Para>
      </section>

      <Divider />

      {/* ── Misconceptions ────────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="myth">
        <SectionTag text="// Misconceptions" />
        <SectionTitle>Common Misconceptions About Data-Engineering Careers</SectionTitle>
        {[
          {
            wrong: '"A job title tells me exactly what the role involves"',
            right: 'Titles vary by employer. Compare responsibilities, systems, level, and ownership in the actual posting.',
          },
          {
            wrong: '"One salary post or a few job ads establish the market rate"',
            right: 'Sources can measure different things and cover different samples. Record dates, definitions, locations, and missing values before drawing comparisons.',
          },
          {
            wrong: '"A certification guarantees an interview"',
            right: 'A credential is one signal. Check what the role asks for and demonstrate relevant skills with accurate, reviewable evidence.',
          },
          {
            wrong: '"A non-CS degree automatically rules me out—or automatically substitutes for experience"',
            right: 'Requirements differ by employer. Read the posting, ask about equivalencies where appropriate, and represent your experience accurately.',
          },
          {
            wrong: '"A rejection proves I am not qualified"',
            right: 'A hiring decision alone does not reveal the reason. Review any feedback you receive, improve the evidence you control, and avoid inferring a market-wide pattern from one outcome.',
          },
        ].map((item, i) => (
          <div key={i} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '20px 24px', marginBottom: 16 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--red,#ff4757)', marginBottom: 8, fontFamily: 'var(--font-mono)' }}>✕ &quot;{item.wrong}&quot;</div>
            <div style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.7 }}>{item.right}</div>
          </div>
        ))}
      </section>

      <Divider />

      {/* ── Part 09 — Practice Scenario ───────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="story">
        <SectionTag text="// Part 09 — Practice Scenario" />
        <SectionTitle>Plan a Career Transition With Evidence</SectionTitle>
        <Para>
          The following is a hypothetical exercise, not a Chaduvuko learner outcome or a typical
          hiring timeline. Its purpose is to practice turning a broad career goal into testable
          learning tasks.
        </Para>
        <CodeBox label="Hypothetical scenario">{`A retail operations professional wants to explore data engineering.

1. Review current postings in the target location and record recurring requirements.
2. Learn the prerequisite Python, SQL, and data-modeling concepts.
3. Build a small, tested pipeline using a public dataset.
4. Document design choices, limitations, and recovery behavior.
5. Seek feedback and compare the project with role requirements.
6. Reassess the plan based on evidence, time, cost, and personal constraints.

No step guarantees an interview, offer, salary, or completion date.`}</CodeBox>

        <SubTitle>Recovered scenario: an explicitly fictional learning journey</SubTitle>
        <Para>
          The earlier lesson described a retail manager's transition in more detail but supplied
          no evidence for an actual learner or representative outcome. The following is fiction:
          its dates, credentials, applications, interviews, salaries and promotion are invented
          scenario details, not Chaduvuko results or a typical trajectory.
        </Para>
        <HighlightBox>
          <Para>
            <strong>Starting point:</strong> A retail manager with a business degree, no
            programming background and a demanding schedule wants to explore data engineering.
            Their inventory and operations experience supplies a domain for project questions,
            but does not automatically satisfy an employer's technical requirements.
          </Para>
          <Para>
            <strong>Fictional months 1–3:</strong> They study Python and SQL around work
            commitments and write a small script that reads a public API into SQLite. They
            document the source, run instructions, limitations and what happens when the
            API is unavailable.
          </Para>
          <Para>
            <strong>Fictional months 4–7:</strong> They choose a part-time course, build a
            weather pipeline orchestrated with Airflow, and model synthetic or licensed
            e-commerce data with dbt. They prepare for AWS Cloud Practitioner and Data
            Engineer Associate credentials while tracking costs and time commitments.
          </Para>
          <Para>
            <strong>Fictional months 8–9:</strong> In this invented scenario, they submit
            120 applications, receive six initial interviews and two later technical
            interviews, and get one remote logistics startup offer at $92,000 base. These
            numbers are not a measured conversion rate, forecast, or evidence that a
            particular application strategy caused an offer.
          </Para>
          <Para>
            <strong>Fictional later outcome:</strong> The old scenario continued with a
            promotion and $118,000 base plus equity after 18 months, followed by senior-role
            applications. This is an invented continuation, not a pay progression promise.
            Real transitions can be shorter, longer, more expensive, or have different outcomes.
          </Para>
        </HighlightBox>
        <TryThis>
          Identify three decisions in the fictional journey that require individual research:
          provider cost, cloud spend and role eligibility are examples. Replace the invented
          timeline with your own available hours and identify evidence you would collect
          before deciding on a course or applying for a role.
        </TryThis>
      </section>

      <Divider />

      {/* ── Part 10 — Interview Prep ─────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="prep">
        <SectionTag text="// Part 10 — Interview Prep" />
        <SectionTitle>5 Interview Questions — With Complete Answers</SectionTitle>

        {[
          {
            q: 'How would you design a pipeline to ingest 10 million events per day from a third-party API into a data warehouse?',
            a: 'Clarify latency, event size, peak rates, growth, consumers and the API contract before selecting tools. Check rate limits, pagination, authentication, update and deletion semantics, retention and available replay windows. For batch ingestion, an orchestrator such as Airflow can schedule requests and land raw responses in object storage before validated warehouse loading. Persist checkpoints only after durable processing; use bounded retries with backoff and provider guidance for throttling. Plan idempotent writes using stable event identifiers or source-supported keys, reconciliation, replay, schema-change handling and alerts for lag or missing data. For near-real-time, consider a queue and stream processor if the source actually supports suitable delivery; a queue cannot create a webhook or replay capability the API does not provide.',
          },
          {
            q: 'Explain the difference between a data lake and a data warehouse, and when you\'d use each.',
            a: 'A data warehouse typically organizes data for analytical queries, reporting and governance. Modern warehouses can also ingest and query semi-structured data; their schema and storage behavior differ by platform. A data lake commonly stores diverse raw and processed data in object storage, with schemas applied or enforced according to the tools and workload. A lakehouse adds warehouse-like management and analytical capabilities to data stored in a lake, commonly using table formats and a compatible processing layer. A lake feeding a separate warehouse is a possible architecture, but that combination alone does not make it a lakehouse. Compare governance, performance, formats, operating costs and consumer needs rather than assuming either choice is always cheaper.',
          },
          {
            q: 'How do you handle schema changes in a production pipeline without breaking downstream consumers?',
            a: 'Identify producers, consumers and their compatibility needs before changing a schema. Adding an optional field can be compatible under some formats and configurations, but verify the actual reader, writer and default-value rules. A schema registry can check registered schema versions against configured compatibility settings when producers and consumers integrate with it; it does not automatically validate every message or prevent all semantic changes. Version batch schemas and apply appropriate contracts or data-quality checks before publication. Test old and new readers, communicate breaking changes, agree on a deprecation window and monitor migration. Tool and format behavior varies.',
          },
          {
            q: 'A daily batch job that used to take 20 minutes now takes 3 hours. How do you debug it?',
            a: 'Start with what changed: data volume growth, a code change, a cluster configuration change, or an upstream data quality issue causing unexpected joins/skew. Check the query plan (EXPLAIN) for the slowest stage of the pipeline — look for data skew (one partition doing disproportionate work), unnecessary shuffles, or a missing partition filter causing a full table scan. Check cluster metrics (CPU, memory, spill-to-disk) to rule out resource contention. If using Spark, check the Spark UI for stage-level timing. Fix the root cause rather than just scaling up the cluster, which masks the problem and increases cost.',
          },
          {
            q: 'How do you ensure data quality in a pipeline that multiple teams depend on?',
            a: 'Agree on owners, critical fields, acceptable freshness and failure responses with consumers. Implement ingestion checks such as schema, null and range validation, then post-transformation checks such as reconciliation, referential integrity and freshness. Tools such as dbt tests or Great Expectations can help implement checks, but they must be configured for the contract. Alert an identified owner and, where supported, block or quarantine failed data before publication. A staging layer and controlled promotion reduce risk but do not guarantee that all bad data is detected. Document lineage, incident response, correction and replay procedures.',
          },
        ].map((item, i) => (
          <div key={i} style={{ marginBottom: 24 }}>
            <div style={{
              display: 'flex', gap: 10, alignItems: 'flex-start', marginBottom: 10,
            }}>
              <div style={{
                flexShrink: 0, width: 24, height: 24, borderRadius: '50%',
                background: 'var(--accent-glow)', color: 'var(--accent)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 12, fontWeight: 800, fontFamily: 'var(--font-mono)',
              }}>{i + 1}</div>
              <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--text)', lineHeight: 1.5, fontFamily: 'var(--font-display)' }}>
                {item.q}
              </div>
            </div>
            <div style={{
              marginLeft: 34, fontSize: 14, color: 'var(--muted)',
              lineHeight: 1.8, background: 'var(--bg2)', border: '1px solid var(--border)',
              borderRadius: 10, padding: '14px 18px',
            }}>
              {item.a}
            </div>
          </div>
        ))}
        <Para>
          Further reading:{' '}
          <a href="https://docs.snowflake.com/en/sql-reference/data-types-semistructured">Snowflake semi-structured data types</a>,{' '}
          <a href="https://docs.confluent.io/platform/current/schema-registry/fundamentals/schema-evolution.html">Confluent schema evolution and compatibility</a>, and{' '}
          <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-request-throttling.html">AWS API throttling guidance</a>.
          These document specific products; verify the behavior of your own source and platform.
        </Para>
      </section>

      <Divider />

      {/* ── Common Mistakes ─────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="plain">
        <SectionTag text="// Common Mistakes" />
        <SectionTitle>Use Evidence Instead of Guessing About the Hiring Process</SectionTitle>
        <CodeBox label="Practical checks for a job search">{`Tailor your application truthfully to the role's stated requirements.
Track role, requisition ID, source, application date, and status.
Do not treat silence or rejection as proof of a specific screening cause.
Ask about unclear requirements, compensation, and work authorization.
Review take-home scope and evaluation criteria before accepting the task.
Read the written offer and clarify missing terms before making commitments.

Employer processes and timelines vary; no approach guarantees an outcome.`}</CodeBox>
        <SubTitle>Preparation mistakes and constructive alternatives</SubTitle>
        <CodeBox label="Practice with evidence rather than assumptions">{`Generic application:
  Relate your actual experience to the stated responsibilities.
  Do not claim that matching keywords guarantees a human review.

An unbounded tool list:
  Distinguish tools used in production, team projects and practice.
  Prepare to explain your contribution and a limitation of each.

Unclear work-authorization requirements:
  Read the complete posting and ask the employer about the role.
  Do not assume an undisclosed reason for a hiring decision.

Unprepared compensation discussion:
  Record comparable sources and dates, and ask about missing terms.
  Neither a specific number nor any negotiation style is mandatory.

Ignoring behavioral preparation:
  Prepare truthful examples describing context, your actions,
  collaboration, outcomes and what you learned. Do not invent metrics.

Assuming a fixed search timeline:
  Plan around your own financial and scheduling constraints.
  The old lesson's 3–6 month claim was not supported by a dataset.`}</CodeBox>
      </section>

      <Divider />

      {/* ── Error Library ────────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="plain">
        <SectionTag text="// Error Library" />
        <SectionTitle>Diagnose Job-Search Outcomes Without Assuming the Cause</SectionTitle>
        <Para>
          A delayed response, rejected application, or changed offer can have many causes. Without
          information from the employer, do not claim that an ATS, salary expectation, visa status,
          or interview answer caused the result. Keep records, ask appropriate questions, and use
          feedback you can verify.
        </Para>
        <CodeBox label="If an application has no update">{`1. Recheck the official posting and requisition status.
2. Confirm the application was submitted and keep its reference number.
3. Follow the employer's published contact or follow-up process.
4. Continue evaluating other roles; do not infer a screening result.
5. Update your tracking record when you receive verified information.`}</CodeBox>
        <Para>
          For compensation, work authorization, or contract questions, confirm the specific terms
          with the employer and seek qualified advice when needed. General job-search anecdotes are
          not a substitute for current, role-specific information.
        </Para>
        <SubTitle>More situations to investigate</SubTitle>
        <CodeBox label="Observation, possible explanations and next action">{`Observation: A recruiter stops responding after a compensation call.
  Possible explanations include a mismatch, a changed process, or
  unrelated scheduling. Silence does not establish the reason.
  Action: politely ask for an update and clarify the range if invited.

Observation: No response after a take-home submission.
  Possible explanations include review delays or a decision that
  has not been communicated; do not assume the code caused it.
  Action: follow the stated follow-up process. For future tasks,
  ask about time limits and evaluation criteria; document tests,
  design trade-offs and limitations within the permitted scope.

Observation: A verbal offer is delayed or changes.
  Possible explanations include unresolved approvals or changed
  circumstances; only the employer can explain its situation.
  Action: request the written terms and ask about conditions and
  decision dates before making irreversible commitments.

Observation: A candidate requiring sponsorship is declined.
  The reason is unknown unless the employer provides it. Do not
  attribute the decision to immigration status without evidence.
  Action: ask about role-specific sponsorship and timing where
  relevant, and consult a qualified professional for personal advice.

Observation: An application has no update after several weeks.
  It may still be under review or the process may have changed.
  Action: confirm submission, use the employer's follow-up channel,
  keep a record and continue considering other opportunities.
  A referral does not guarantee an interview or bypass screening.`}</CodeBox>
      </section>

      <Divider />

      {/* ── Key Takeaways ────────────────────────────────────────────── */}

      <DEWorkshop title="Build a job-market dataset you can defend"
        objective="Research a target role using traceable postings, comparable compensation fields and demonstrated skills."
        prerequisites="Understand the responsibilities of data engineering and adjacent data roles. No paid tool is required.">
        <p>Collect ten current employer postings for a location and level you can realistically target. Record the employer URL and collection date. Deduplicate reposts by employer and requisition ID; ten copies of one opening are one observation. This makes your research a small data-engineering exercise rather than a collection of impressions.</p>
        <WorkshopCode>{`posting_id | collected_at | employer_url | location | level
employment_type | required_skills | preferred_skills
salary_currency | base_min | base_max | bonus | equity
remote_policy | work_authorization_notes | missing_fields`}</WorkshopCode>
        <p>Keep required and preferred skills separate. Preserve missing compensation as missing instead of inventing a value. An advertised salary band, an accepted offer and a self-reported total-compensation record measure different things. Do not pool them into one “national median.” Broad occupational statistics are context, not a direct salary estimate for every role named Data Engineer.</p>
        <h3>Try it offline: count missing disclosures</h3>
        <p>Run this fictional fixture in SQLite or PostgreSQL. It contains four unique postings,
          one explicitly requiring SQL, one preferring it and two not mentioning it. Only two
          provide both ends of a base-pay range. These are sample counts, not market statistics.</p>
        <WorkshopCode>{`WITH postings(id, sql_status, base_min, base_max) AS (
  VALUES (1, 'required', 90000, 120000),
         (2, 'preferred', NULL, NULL),
         (3, 'not mentioned', 95000, 125000),
         (4, 'not mentioned', NULL, NULL)
)
SELECT COUNT(*) AS postings,
       SUM(CASE WHEN sql_status = 'required' THEN 1 ELSE 0 END) AS sql_required,
       SUM(CASE WHEN base_min IS NOT NULL AND base_max IS NOT NULL
                THEN 1 ELSE 0 END) AS complete_ranges
FROM postings;
-- Expected: postings 4, sql_required 1, complete_ranges 2`}</WorkshopCode>
        <h3>Practice: turn evidence into a learning plan</h3>
        <p>If SQL appears in 9 of your 10 postings, orchestration in 6 and a particular warehouse in 3, propose a four-week study plan. State what the sample cannot tell you about the whole US market.</p>
        <WorkshopAnswer>
          <p>Prioritize a tested SQL pipeline and an orchestrated replayable project, then study the warehouse used by your strongest target roles. Produce a README, data model, failure demonstration and reconciliation query. The sample describes your chosen employers and dates; it cannot establish national demand, a salary growth rate, a hiring probability or a guaranteed time to employment.</p>
          <p>Completion evidence: share the source URLs, deduplication rule, missing-data policy and the project artifact supporting each claimed skill. Review credential status on the issuer’s site before paying for preparation.</p>
        </WorkshopAnswer>
        <p>Official references: <a href="https://www.bls.gov/ooh/computer-and-information-technology/database-administrators.htm">BLS database occupations</a>, <a href="https://learn.microsoft.com/en-us/credentials/certifications/azure-data-engineer/">retired Azure Data Engineer credential</a> and <a href="https://learn.microsoft.com/en-us/credentials/certifications/fabric-data-engineer-associate/">Fabric Data Engineer credential</a>.</p>
      </DEWorkshop>

      <KeyTakeaways items={[
        'Compare responsibilities, level, location, and ownership in the actual posting; job titles vary across employers.',
        'Use dated employer disclosures for compensation research. Keep base, bonus, and equity separate, and report sample size and missing values.',
        'Treat skill-frequency claims as sample-specific. Define the posting set and denominator before reporting prevalence.',
        'Distinguish required from preferred qualifications and ask employers about unclear degree, experience, or work-authorization requirements.',
        'A portfolio or certification can demonstrate selected skills but does not guarantee an interview or replace every employer requirement.',
        'There is no guaranteed job-search timeline or negotiation script. Verify written offer details and evaluate them against your circumstances.',
      ]} />

      {/* ── Next Module CTA ──────────────────────────────────────────────── */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '24px', marginTop: 40 }}>
        <p style={{ fontSize: 10, color: 'var(--muted)', letterSpacing: '.12em', textTransform: 'uppercase', fontFamily: 'var(--font-mono)', fontWeight: 700, margin: '0 0 10px' }}>
          What comes next
        </p>
        <p style={{ fontSize: 15, color: 'var(--text)', lineHeight: 1.85, margin: '0 0 20px' }}>
          Lesson 07 covers the three data categories every data engineer works with daily — structured, semi-structured, and unstructured — and what each one demands from your pipeline design.
        </p>
        <Link href="/learn/data-engineering/data-types-structured" style={{ background: '#00e676', color: '#000', padding: '11px 24px', borderRadius: 7, fontWeight: 700, fontSize: 13, textDecoration: 'none', display: 'inline-block' }}>
          Lesson 07 → Structured, Semi-Structured and Unstructured Data
        </Link>
      </div>
    </LearnLayout>
  )
}
