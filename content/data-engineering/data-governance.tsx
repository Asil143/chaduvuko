import type { Metadata } from 'next'
import { LearnLayout } from '@/components/content/LearnLayout'
import Link from 'next/link'
import { Callout } from '@/components/content/Callout'
import { KeyTakeaways } from '@/components/content/KeyTakeaways'
import { DEWorkshop, WorkshopCode, WorkshopAnswer } from '@/components/content/DEWorkshop'

export const metadata: Metadata = {
  title: 'Data Governance — Catalogues, Lineage, Access Control, Privacy, and Data Mesh | Chaduvuko',
  description:
    'Practical data governance: catalog metadata and lineage coverage, role-aware access, data-product contracts, and privacy-approved rights, retention, downstream activation, and restore workflows.',
}

const SectionTag = ({ text }: { text: string }) => (
  <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--muted)', fontFamily: 'var(--font-mono)', marginBottom: 10 }}>{text}</div>
)
const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 style={{ fontSize: 'clamp(20px,2.5vw,28px)', fontWeight: 900, letterSpacing: '-1px', color: 'var(--text)', marginBottom: 18, fontFamily: 'var(--font-display)', lineHeight: 1.2 }}>{children}</h2>
)
const SubTitle = ({ children }: { children: React.ReactNode }) => (
  <h3 style={{ fontSize: 'clamp(16px,1.8vw,20px)', fontWeight: 700, letterSpacing: '-0.3px', color: 'var(--text)', marginBottom: 12, fontFamily: 'var(--font-display)' }}>{children}</h3>
)
const SubSubTitle = ({ children }: { children: React.ReactNode }) => (
  <h4 style={{ fontSize: 15, fontWeight: 700, color: 'var(--text)', marginBottom: 10 }}>{children}</h4>
)
const Para = ({ children }: { children: React.ReactNode }) => (
  <p style={{ fontSize: 15, color: 'var(--text)', lineHeight: 1.9, marginBottom: 20 }}>{children}</p>
)
const CodeBox = ({ children, label }: { children: string; label?: string }) => (
  <div style={{ marginBottom: 16 }}>
    {label && <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--muted)', letterSpacing: '.1em', textTransform: 'uppercase', marginBottom: 6, fontFamily: 'var(--font-mono)' }}>{label}</div>}
    <pre style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 10, padding: '18px 22px', overflowX: 'auto', fontSize: 13, lineHeight: 1.9, color: 'var(--text)', fontFamily: 'var(--font-mono)', margin: 0, whiteSpace: 'pre-wrap' }}>
      <code>{children}</code>
    </pre>
  </div>
)
const Output = ({ children }: { children: string }) => (
  <div style={{ marginBottom: 24 }}>
    <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--muted)', letterSpacing: '.1em', textTransform: 'uppercase', marginBottom: 6, fontFamily: 'var(--font-mono)', display: 'flex', alignItems: 'center', gap: 6 }}>
      <span style={{ opacity: 0.6 }}>▸</span> output
    </div>
    <pre style={{ background: 'transparent', border: '1px dashed var(--border)', borderRadius: 10, padding: '14px 22px', overflowX: 'auto', fontSize: 13, lineHeight: 1.8, color: 'var(--muted)', fontFamily: 'var(--font-mono)', margin: 0, whiteSpace: 'pre-wrap' }}>
      <code>{children}</code>
    </pre>
  </div>
)
const Divider = () => <div style={{ borderTop: '1px solid var(--border)', margin: '52px 0' }} />
const HighlightBox = ({ children }: { children: React.ReactNode }) => (
  <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: '24px 28px', marginBottom: 24 }}>{children}</div>
)
const TryThis = ({ children }: { children: React.ReactNode }) => (
  <div style={{ background: 'rgba(123,97,255,0.06)', border: '1px solid rgba(123,97,255,0.25)', borderRadius: 10, padding: '16px 20px', marginBottom: 24, display: 'flex', gap: 12, alignItems: 'flex-start' }}>
    <span style={{ fontSize: 16, flexShrink: 0, lineHeight: 1.5 }}>⌨️</span>
    <div>
      <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--accent2)', letterSpacing: '.1em', textTransform: 'uppercase', marginBottom: 6, fontFamily: 'var(--font-mono)' }}>Try this yourself</div>
      <div style={{ fontSize: 14, color: 'var(--text)', lineHeight: 1.75 }}>{children}</div>
    </div>
  </div>
)

interface TableRow { [key: string]: string }
interface CompareTableProps { headers: { label: string; color?: string }[]; rows: TableRow[]; keys: string[] }
const CompareTable = ({ headers, rows, keys }: CompareTableProps) => (
  <div style={{ overflowX: 'auto', marginBottom: 28 }}>
    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, lineHeight: 1.6 }}>
      <thead><tr>{headers.map((h, i) => (
        <th key={h.label} style={{ padding: '10px 16px', textAlign: 'left', fontSize: i === 0 ? 10 : 11, fontWeight: 700, letterSpacing: i === 0 ? '.12em' : '.06em', textTransform: 'uppercase', color: h.color ?? 'var(--muted)', fontFamily: 'var(--font-mono)', borderBottom: h.color ? `2px solid ${h.color}` : '1px solid var(--border)', background: h.color ? `${h.color}08` : 'var(--bg2)', minWidth: i === 0 ? 130 : 150 }}>{h.label}</th>
      ))}</tr></thead>
      <tbody>{rows.map((row, i) => (
        <tr key={i} style={{ background: i % 2 === 0 ? 'var(--surface)' : 'var(--bg2)' }}>{keys.map((k, ki) => (
          <td key={k} style={{ padding: '10px 16px', color: ki === 0 ? 'var(--muted)' : 'var(--text)', fontSize: ki === 0 ? 11 : 13, fontFamily: ki === 0 ? 'var(--font-mono)' : 'inherit', fontWeight: ki === 0 ? 700 : 400, textTransform: ki === 0 ? 'uppercase' : 'none', letterSpacing: ki === 0 ? '.06em' : 'normal', borderBottom: '1px solid var(--border)', borderLeft: ki > 0 && headers[ki]?.color ? `2px solid ${headers[ki].color}40` : ki > 0 ? '1px solid var(--border)' : 'none', verticalAlign: 'top' }}>{row[k]}</td>
        ))}</tr>
      ))}</tbody>
    </table>
  </div>
)

export default function DataGovernanceModule() {
  return (
    <LearnLayout
      title="Data Governance — Catalogues, Lineage, Access Control, Privacy, and Data Mesh"
      description="Catalog metadata, lineage coverage, role-aware access, data-product contracts, and verified privacy and lifecycle workflows."
      section="Data Engineering — Lesson 43"
      readTime="70 min"
    >

      {/* ── Part 01 — What Governance Actually Is ─────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 01 — What Governance Actually Means" />
        <SectionTitle>Data Governance — The Engineering Discipline Behind Trust</SectionTitle>

        <Para>
          Data governance is the system of policies, processes, and technical
          controls that ensure data in a platform is discoverable, trustworthy,
          secure, and compliant. The word &ldquo;governance&rdquo; sounds administrative —
          policy documents, steering committees, approval workflows. The reality
          for a data engineer is much more concrete: implementing lineage tracking
          so that when a metric is wrong you can trace it back to its source in
          minutes, building a data catalog so analysts can find and understand
          tables without asking on Slack, enforcing access control so PII is
          never exposed to unauthorised users, and handling right-to-erasure
          requests without breaking the pipeline.
        </Para>

        <Para>
          All FreshCart names, data, access incidents, metrics and timing in
          this lesson are fictional teaching examples, not claims about a real
          company.
        </Para>

        <Para>
          Governance failures are expensive. An analyst uses the wrong table
          because the catalog has no descriptions. A GDPR audit finds that
          customer emails are visible to all analysts. A metric is wrong but
          nobody can trace which transformation introduced the error. A new hire
          spends three weeks understanding the data model that could have been
          documented. These are not abstract risks — they happen at every
          organisation that treats governance as optional.
        </Para>

        <HighlightBox>
          <div style={{ fontSize: 14, fontWeight: 800, color: 'var(--text)', fontFamily: 'var(--font-display)', marginBottom: 16 }}>
            The four pillars of practical data governance
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 14 }}>
            {[
              { pillar: 'Discoverability', color: '#00e676', icon: '🔍', def: 'Analysts can find the right table. They know what each column means, who owns it, when it was last updated, and whether it is trustworthy.', tools: 'DataHub, Amundsen, dbt docs, Alation' },
              { pillar: 'Lineage', color: '#7b61ff', icon: '🔗', def: 'Captured dependencies help explain where a dataset came from and which known consumers may be affected. Coverage depends on instrumentation and registered systems.', tools: 'OpenLineage, dbt lineage graph, Marquez, DataHub' },
              { pillar: 'Access Control', color: '#f97316', icon: '🔐', def: 'The right people see the right data. PII is masked or blocked for unauthorised users. Audit logs record who accessed what and when.', tools: 'Unity Catalog, Snowflake RBAC, AWS Lake Formation, column masking' },
              { pillar: 'Lifecycle and rights', color: '#4285f4', icon: '📋', def: 'Approved privacy and retention decisions are translated into access, lifecycle, audit and destination-specific controls, then verified against deployed systems.', tools: 'Data classification, masking policies, audit evidence, retention and rights workflows' },
            ].map((item) => (
              <div key={item.pillar} style={{ background: 'var(--bg2)', border: `1px solid ${item.color}25`, borderLeft: `3px solid ${item.color}`, borderRadius: 8, padding: '14px 16px' }}>
                <div style={{ fontSize: 13, fontWeight: 800, color: item.color, fontFamily: 'var(--font-display)', marginBottom: 4 }}>{item.icon} {item.pillar}</div>
                <div style={{ fontSize: 12, color: 'var(--text)', lineHeight: 1.6, marginBottom: 6 }}>{item.def}</div>
                <div style={{ fontSize: 10, color: item.color, fontFamily: 'var(--font-mono)', lineHeight: 1.4 }}>{item.tools}</div>
              </div>
            ))}
          </div>
        </HighlightBox>

        <TryThis>
          Pick any table you work with regularly and try to answer, without
          looking anything up: who owns it, when was it last updated, and what
          does each column actually mean? If you can&rsquo;t answer all three, that
          table has a governance gap — the kind this lesson exists to close.
        </TryThis>
      </section>

      <Divider />

      {/* ── Part 02 — Data Lineage ────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 02 — Data Lineage" />
        <SectionTitle>Data Lineage — Tracing Every Dataset Back to Its Source</SectionTitle>

        <Para>
          Data lineage is the record of how data moves through a platform —
          which source systems produced it, which transformations touched it,
          which downstream datasets depend on it. It answers two questions that
          come up in every data platform: &ldquo;where did this data come from?&rdquo; and
          &ldquo;if I change this table, what breaks?&rdquo;
        </Para>

        <SubSubTitle>Table-level vs. column-level lineage</SubSubTitle>

        <CodeBox label="Two granularities of lineage">{`TABLE-LEVEL LINEAGE:
  silver.orders ← bronze.orders (via dbt stg_orders)
  gold.daily_revenue ← silver.orders + silver.stores

COLUMN-LEVEL LINEAGE (more precise):
  gold.daily_revenue.net_revenue
    ← silver.orders.order_amount
    ← silver.orders.discount_amount
    (transformation: order_amount - discount_amount)

  gold.daily_revenue.store_region
    ← silver.stores.region
    ← silver.stores.state
    (transformation: CASE WHEN state IN (...) THEN 'South' ...)

Column-level lineage tells you:
  - Exactly which source column populated each Gold column
  - Which transformations were applied along the way
  - Impact analysis: if orders.order_amount definition changes,
    which Gold columns are affected?
  - Audit support: show reported dependencies alongside versioned code and
    source evidence. A lineage graph alone does not prove correctness or that
    every path was captured`}</CodeBox>

        <SubSubTitle>Implementing lineage with OpenLineage</SubSubTitle>

        <Para>
          OpenLineage is an open standard (an LF AI & Data Foundation project)
          for lineage event emission. Supported integrations for tools such as
          Spark, dbt, Airflow and Flink must be configured and tested with the
          intended backend. The following split illustration omits required
          event and facet metadata and is not a valid submission payload; use
          the versioned schema and an actual producer to construct events.
        </Para>

        <CodeBox label="An OpenLineage event — job and inputs">{`{
  "eventType": "COMPLETE",
  "eventTime": "2026-03-17T06:14:32.000Z",
  "run": {
    "runId": "d7c7a7b8-3e1a-4a2c-9b4d-000000000001",
    "facets": {
      "nominalTime": {"nominalStartTime": "2026-03-17T06:00:00Z"}
    }
  },
  "job": {
    "namespace": "freshcart.dbt",
    "name": "silver.orders"
  },
  "inputs": [
    {
      "namespace": "freshcart.bronze",
      "name": "orders",
      "facets": {
        "schema": {
          "fields": [
            {"name": "order_id",   "type": "INTEGER"},
            {"name": "customer_id","type": "INTEGER"},
            {"name": "amount",     "type": "DECIMAL"}
          ]
        }
      }
    }
  ],`}</CodeBox>

        <CodeBox label="...continued — outputs and the column-lineage facet">{`  "outputs": [
    {
      "namespace": "freshcart.silver",
      "name": "orders",
      "facets": {
        "columnLineage": {
          "fields": {
            "order_id":   {"inputFields": [{"namespace":"freshcart.bronze","name":"orders","field":"order_id"}]},
            "net_revenue":{"inputFields": [
              {"namespace":"freshcart.bronze","name":"orders","field":"amount"},
              {"namespace":"freshcart.bronze","name":"orders","field":"discount_amount"}
            ]}
          }
        }
      }
    }
  ]
}`}</CodeBox>

        <SubSubTitle>Lineage backends and dbt&rsquo;s built-in lineage</SubSubTitle>

        <CodeBox label="Where lineage events get stored and browsed">{`LINEAGE BACKENDS:
  Marquez:      open source, stores OpenLineage events, REST API, simple UI
  DataHub:      metadata platform + lineage; coverage depends on configured sources
  Atlan:        managed, deep dbt/Airflow integration
  OpenMetadata: open source alternative to DataHub

dbt LINEAGE:
  dbt generates a DAG of all models and their dependencies.
  dbt docs generate && dbt docs serve produces a browsable model graph:
    dbt docs generate && dbt docs serve
  The graph covers dbt-declared model dependencies, not every consumer.
  Column-level lineage depends on the adapter, artifacts, and ingestion
  configuration; verify emitted mappings instead of assuming full coverage.
  Manual SQL, downloads, and external jobs need separate registration or
  instrumentation.`}</CodeBox>

        <SubSubTitle>Lineage for impact analysis — the practical workflow</SubSubTitle>

        <Para>
          Say you need to change the Silver orders table: add a new
          <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}> tip_amount</code> column,
          and change how <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>net_revenue</code> is
          calculated (previously <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>order_amount - discount_amount</code>,
          now adding <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>+ tip_amount</code>).
        </Para>

        <CodeBox label="Without lineage — the expensive way">{`You make the change, run dbt, and discover 4 Gold models break
because they all had column-specific assertions on net_revenue.
You also broke a dashboard that a non-dbt BI tool was using.
Investigation time: 3 hours.`}</CodeBox>

        <CodeBox label="With lineage — check downstream consumers first">{`Step 1: Query the dbt graph for all downstream consumers of silver.orders:
$ dbt ls --select silver.orders+
  silver.orders
  gold.daily_revenue         ← depends on silver.orders
  gold.customer_ltv          ← depends on silver.orders
  gold.fct_orders_wide       ← depends on silver.orders
  gold.store_performance     ← depends on silver.orders

Step 2: Check which downstream models use net_revenue specifically —
  all four use SUM(net_revenue) or the raw column directly. All affected.

Step 3: Check for non-dbt consumers (BI tools, APIs, external queries) via
  the catalog's supported lineage view and a registered-consumer inventory
  Example: Metabase dashboard "Daily Revenue" — owner confirms this column
  is used directly; a catalog UI may differ by version/configuration

Step 4: Review the meaning with Finance and affected consumers. Publish a
  separately named or versioned metric if tips change the existing definition.
  Test old/new consumers, compare values, and coordinate the migration.
  Adding tip_amount can also affect consumers that expect a closed shape;
  validate those readers before assuming the change is non-breaking.`}</CodeBox>

        <Output>{`Illustrative scenario assumption, not a measured benchmark:
With captured lineage:    plan the known migration and notify known consumers.
Without captured lineage: investigate missing dependencies after deployment.
Actual time and coverage depend on instrumentation, consumers and change scope.`}</Output>
      </section>

      <Divider />

      {/* ── Part 03 — Data Catalog ────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 03 — Data Catalog" />
        <SectionTitle>Data Catalog — Making Data Discoverable</SectionTitle>

        <Para>
          A data catalog is a searchable inventory of all data assets in the
          platform. Without one, analysts spend hours asking &ldquo;which table
          should I use for revenue?&rdquo; on Slack, use the wrong table, and make
          decisions on data they don&rsquo;t understand. With one, they search for
          &ldquo;revenue&rdquo;, find the canonical Gold table, read its description and
          owner, check when it was last updated, and start their analysis
          immediately.
        </Para>

        <SubSubTitle>DataHub — the open source enterprise catalog</SubSubTitle>

        <Para>
          DataHub is an open-source metadata platform that can ingest metadata
          from dbt, warehouses, orchestration systems, and other sources. Exact
          connector capabilities depend on the source, recipe, and DataHub
          version. For a dbt integration, keep the artifacts and warehouse
          ingestion aligned: the manifest describes the project graph; the
          catalog artifact can add warehouse-resolved schema information; and
          run results can provide test evidence when configured.
        </Para>

        <CodeBox label="DataHub ingestion recipes — dbt and Snowflake sources">{`        # Illustrative recipe fields; validate them against the installed DataHub connector version.
        # datahub_recipes/dbt_freshcart.yml
source:
  type: dbt
  config:
    manifest_path:       /path/to/dbt/target/manifest.json
    catalog_path:        /path/to/dbt/target/catalog.json
    sources_path:        /path/to/dbt/target/sources.json
    target_platform:     snowflake
    include_column_lineage: true  # column-level lineage from dbt
    owner_extraction_pattern: "^Team:(?P<owner>.*)$"
sink:
  type: datahub-rest
  config:
    server: "http://datahub-gms:8080"

# datahub_recipes/snowflake_freshcart.yml
source:
  type: snowflake
  config:
    account_id:   org_name.account_name  # fictional identifier; use your account's connector format
    username:     datahub_service_account
    database:     freshcart_prod
    warehouse:    analyst_wh
    include_table_lineage: true    # query log-based lineage
    include_column_lineage: true
    include_usage_stats:   true    # who queried what and when

# RUN: datahub ingest -c datahub_recipes/dbt_freshcart.yml
# RUN: datahub ingest -c datahub_recipes/snowflake_freshcart.yml`}</CodeBox>

        <Output>{`        WHAT A CONFIGURED DATAHUB INGESTION MAY PROVIDE:
Search:       "net revenue" → finds gold.daily_revenue.net_revenue
Description:  "Net revenue after discounts. Source: silver.orders."
Owner:        data-team@freshcart.com
        Lineage:      dbt graph and any other successfully ingested lineage sources
        Usage:        only when a compatible usage source and permissions are configured
        Quality:      only when test results or a compatible quality source are ingested
Tags:         [PII-free, Gold, Finance, SLA-monitored]`}</Output>

        <CodeBox label="Making dbt descriptions flow into DataHub">{`# models/gold/_schema.yml
models:
  - name: daily_revenue
    description: >
      Pre-aggregated daily revenue by store and date.
      Updated daily at 06:30 ET. SLA: complete by 08:00 ET.
      Source of truth for Finance dashboard.
    meta:
      owner: data-team@freshcart.com
      sla: "08:00 ET daily"
      consumers: [finance-dashboard, cfo-report]
    columns:
      - name: net_revenue
        description: >
          Total order revenue after discounts.
          Calculation: SUM(order_amount - discount_amount)
          from silver.orders WHERE status = 'delivered'.
        meta:
          is_pii: false
          business_owner: finance@freshcart.com

# Keep manifest/catalog artifacts from the same deployed dbt target.
# catalog_path is optional in supported DataHub dbt recipes, but can add
# warehouse-resolved schema details; verify behavior for your connector version.`}</CodeBox>

        <CodeBox label="Everyday governance workflow for a data engineer">{`EVERYDAY GOVERNANCE WORKFLOW FOR A DATA ENGINEER:
  Before adding a new Gold table:
    1. Create dbt model with complete description in schema.yml
    2. Add owner meta field (team email)
    3. Add column descriptions for all columns
    4. Add relevant tags (PII-free, Gold, team)
    5. Add to DataHub business glossary if it defines a new term

  After deployment:
    Configured ingestion succeeds → asset appears on the next sync interval,
    subject to source permissions, recipe and processing health
    Analyst checks owner, description, grain, freshness and consumer contract
    Monitor failures; a schedule does not guarantee one-hour availability`}</CodeBox>

        <SubSubTitle>Business glossary — defining terms once</SubSubTitle>

        <CodeBox label="The problem without a shared glossary">{`Finance:    "revenue" = sum of all order amounts including cancelled
Operations: "revenue" = delivered orders only
Product:    "revenue" = GMV (gross merchandise value, all statuses)
Three teams, three definitions, three different numbers in the same meeting.`}</CodeBox>

        <CodeBox label="A business glossary in DataHub">{`Term: "Net Revenue"
Definition: Sum of (order_amount - discount_amount) for orders with
            status = 'delivered'. Excludes cancelled and in-progress orders.
            Approved by: CFO on 2026-01-15.
Owners: finance@freshcart.com (business), data-team@freshcart.com (technical)
Linked assets: gold.daily_revenue.net_revenue, gold.customer_ltv.net_revenue

Term: "GMV (Gross Merchandise Value)"
Definition: Sum of order_amount for all orders regardless of status.
            Used for investor reporting. Does NOT subtract discounts.
Owners: product@freshcart.com
Linked assets: gold.investor_metrics.gmv

Once defined: link the canonical term to supported catalog assets.
Publish the reviewed definition in dbt docs and connected BI tools;
unintegrated consumers still need an owner, migration and verification.`}</CodeBox>

        <CodeBox label="Creating a glossary term — versioned DataHub SDK example">{`from datahub.emitter.mce_builder import make_term_urn
from datahub.emitter.mcp import MetadataChangeProposalWrapper
from datahub.emitter.rest_emitter import DatahubRestEmitter
from datahub.metadata.schema_classes import GlossaryTermInfoClass

term_urn = make_term_urn("NetRevenue")
term_info = GlossaryTermInfoClass(
    definition="Sum of (order_amount - discount_amount) for status='delivered'.",
    name="Net Revenue",
    termSource="INTERNAL",
)
event = MetadataChangeProposalWrapper(entityUrn=term_urn, aspect=term_info)

# Configure authentication and the endpoint for the deployed DataHub version.
emitter = DatahubRestEmitter(gms_server="http://localhost:8080")
emitter.emit(event)`}</CodeBox>
      </section>

      <Divider />

      {/* ── Part 04 — Access Control ──────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 04 — Access Control" />
        <SectionTitle>Access Control — Who Can See What and Why</SectionTitle>

        <Para>
          Access control in a data platform operates at multiple levels:
          storage-level (S3 bucket policies), compute-level (warehouse roles),
          table-level (GRANT/REVOKE), and column-level (masking policies).
          Each level serves a different purpose. Getting access control right
          is not just a compliance requirement — it is operational safety.
          A data engineer who accidentally has write access to production Gold
          tables can corrupt them. An analyst with access to Bronze PII
          accidentally exfiltrates customer data.
        </Para>

        <SubSubTitle>Role hierarchy and grant statements (Snowflake)</SubSubTitle>

        <CodeBox label="Role hierarchy for a data platform">{`SYSADMIN
└── DATA_PLATFORM_ADMIN      ← full platform access (data engineering lead)
    ├── PIPELINE_ROLE         ← transformation pipelines (read bronze, write silver/gold)
    ├── ANALYST_ROLE          ← read silver/gold, no PII, no bronze
    ├── DATA_SCIENTIST_ROLE   ← read bronze/silver/gold, no PII columns
    ├── BI_SERVICE_ROLE       ← read gold only, used by Metabase service account
    ├── FINANCE_ROLE          ← read gold finance schema only
    └── OPERATIONS_ROLE       ← read gold operations schema only`}</CodeBox>

        <CodeBox label="Grant statements per role">{`-- PIPELINE_ROLE: runs dbt, reads bronze, writes silver and gold
GRANT USAGE ON DATABASE freshcart_prod TO ROLE pipeline_role;
GRANT USAGE ON SCHEMA freshcart_prod.bronze TO ROLE pipeline_role;
GRANT SELECT ON ALL TABLES IN SCHEMA freshcart_prod.bronze TO ROLE pipeline_role;
GRANT USAGE, CREATE TABLE ON SCHEMA freshcart_prod.silver TO ROLE pipeline_role;
GRANT USAGE, CREATE TABLE ON SCHEMA freshcart_prod.gold   TO ROLE pipeline_role;

-- ANALYST_ROLE: grant only specifically reviewed consumer views.
GRANT USAGE ON DATABASE freshcart_prod TO ROLE analyst_role;
GRANT USAGE ON SCHEMA freshcart_prod.gold   TO ROLE analyst_role;
GRANT SELECT ON VIEW freshcart_prod.gold.approved_orders TO ROLE analyst_role;
-- Review effective inherited roles and revoke unintended existing grants.
-- Do not grant raw tables or future tables before access policy verification.

-- BI_SERVICE_ROLE: grant only its reviewed view.
GRANT USAGE ON DATABASE freshcart_prod TO ROLE bi_service_role;
GRANT USAGE ON SCHEMA freshcart_prod.gold TO ROLE bi_service_role;
GRANT SELECT ON VIEW freshcart_prod.gold.approved_orders TO ROLE bi_service_role;

-- Future grants are a separate policy decision. They can expose newly created
-- objects before review; use them only for a controlled, approved object scope.`}</CodeBox>
        <Para>
          These grants assume the published view has already been reviewed for
          identifiers, joins and indirect access. A grant does not itself mask
          data, and existing or inherited grants may provide other paths.
          Test real allowed and denied identities before enabling access.
        </Para>

        <SubSubTitle>Column-level masking with Dynamic Data Masking</SubSubTitle>

        <CodeBox label="Masking policy definition and column attachment">{`CREATE OR REPLACE MASKING POLICY mask_email_pii
AS (val STRING) RETURNS STRING ->
    CASE
                WHEN IS_ROLE_IN_SESSION('PII_UNMASKED_READER')
                THEN val
                ELSE '***MASKED***'
    END;

ALTER TABLE freshcart_prod.silver.customers
ALTER COLUMN customer_email
SET MASKING POLICY mask_email_pii;`}</CodeBox>

        <Output>{`        Analyst queries silver.customers:         customer_email = '***MASKED***'
        PII_UNMASKED_READER queries the table:    customer_email = 'priya@example.com'
        Other roles:                              customer_email = '***MASKED***'
        The policy uses role-in-session membership; verify grants and policy behavior
        for real identities. Unmasking access remains separately privileged.`}</Output>

                <Para>
                  A deterministic hash of an email is not anonymous: it can be matched
                  against likely values and link the same person across datasets. If a
                  workflow needs a joinable pseudonym, select and protect an approved
                  tokenization/key design; do not treat <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>SHA2(email, 256)</code>
                  as anonymization.
                </Para>

        <SubSubTitle>Row-level security — filtering rows by user attributes</SubSubTitle>

        <CodeBox label="Row access policy — store managers see only their store">{`CREATE OR REPLACE ROW ACCESS POLICY store_data_isolation
AS (store_id VARCHAR) RETURNS BOOLEAN ->
    CURRENT_ROLE() IN ('DATA_PLATFORM_ADMIN', 'ANALYST_ROLE')   -- full access
    OR store_id = (
        SELECT assigned_store_id
        FROM governance.user_store_assignments
        WHERE username = CURRENT_USER()
    );

ALTER TABLE freshcart_prod.gold.store_performance
ADD ROW ACCESS POLICY store_data_isolation ON (store_id);
-- Store manager queries gold.store_performance:
-- automatically filtered to their assigned store only — no WHERE clause needed`}</CodeBox>

        <SubSubTitle>AWS Lake Formation — access control for S3 data lakes</SubSubTitle>

        <Para>
          Lake Formation sits on top of S3 and the Glue Catalog. It grants
          table, column, and row-level permissions on Glue catalog tables, and
          works with Athena, Redshift Spectrum, EMR, and Glue ETL.
        </Para>

        <CodeBox label="Column-level grant — excluding PII columns">{`import boto3
lf = boto3.client('lakeformation')

lf.grant_permissions(
    Principal={'DataLakePrincipalIdentifier': 'arn:aws:iam::123456789012:role/AnalystRole'},
    Resource={
        'TableWithColumns': {
            'DatabaseName': 'freshcart_silver',
            'Name': 'customers',
            'ColumnWildcard': {
                'ExcludedColumnNames': ['customer_email', 'phone_number', 'address']
            },
        }
    },
    Permissions=['SELECT'],
)`}</CodeBox>

        <CodeBox label="Row-level data filter">{`lf.create_data_cells_filter(
    TableData={
        'TableCatalogId': '123456789012',
        'DatabaseName':   'freshcart_gold',
        'TableName':      'store_performance',
        'Name':           'south_region_filter',
        'RowFilter': {'FilterExpression': "store_region = 'South'"},
        'ColumnWildcard': {
            'ExcludedColumnNames': ['gross_margin_pct', 'operating_cost']
        },
    }
)`}</CodeBox>
        <Para>
          Creating a Lake Formation filter does not grant a principal access to
          it. Separately configure the intended grant and test effective access
          through the selected engine, including any other permissions or paths.
        </Para>

        <CodeBox label="Lake Formation authorization audit — CloudTrail">{`-- Athena SQL over a CloudTrail table; adapt field names to its schema.
-- GetDataAccess records an authorization/data-access request to Lake Formation.
-- It is not a record of every SQL statement or the columns returned.
SELECT eventtime, useridentity.arn, eventsource, eventname, requestparameters
FROM cloudtrail_logs
WHERE eventsource = 'lakeformation.amazonaws.com'
  AND eventname = 'GetDataAccess'
  AND eventtime >= current_timestamp - INTERVAL '30' DAY
-- Correlate with the query engine's query history for statement-level detail.
-- Glue GetTable is a catalog metadata call, not proof of a table SELECT.`}</CodeBox>
      </section>

      <Divider />

      {/* ── Part 05 — PII and GDPR ────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 05 — PII, GDPR, and Compliance" />
        <SectionTitle>PII Classification, GDPR, and Right-to-Erasure</SectionTitle>

        <Para>
          Where they apply, the GDPR and California privacy laws define rights,
          duties, exceptions and response processes with different scopes and
          conditions. GDPR Article 12 generally sets a one-month response period
          for requests under Articles 15–22, with a possible extension of up to
          two further months in specified circumstances and notice requirements.
          This lesson is an engineering guide, not a legal determination: the
          responsible privacy/legal process decides applicability and approved
          handling. Engineers inventory personal data, enforce scoped access,
          and route approved actions across in-scope destinations with evidence.
        </Para>

        <SubSubTitle>PII classification taxonomy</SubSubTitle>

        <Para>
          This four-level scheme is an illustrative team inventory, not a
          universal legal taxonomy. Whether information is personal or sensitive
          depends on applicable law, context, linkability, and combinations
          with other fields. A lower-sensitivity business field is not
          automatically non-personal or unrestricted.
        </Para>

        <CodeBox label="Illustrative sensitivity levels — define and validate locally">{`Level 1 — Direct identifiers (highest sensitivity):
  customer_email, phone_number, national_id (SSN), passport_number,
  bank_account_number, credit_card_number
Level 2 — Other identifiers (may identify alone or in context):
  full_name, address, date_of_birth, IP address, device_id, GPS coordinates
Level 3 — Quasi-identifiers (alone not identifying, combined risky):
  city, gender, age_group, job_title, company_name
Level 4 — Lower sensitivity in this example; still assess combinations:
  order_amount, product_category, store_id, order_status`}</CodeBox>

        <SubSubTitle>Automated PII detection</SubSubTitle>

        <CodeBox label="Regex-based triage — a match is a signal, not a verdict">{`import re
from dataclasses import dataclass

@dataclass
class PIIDetectionResult:
    column: str
    pii_level: int
    pii_type: str
    confidence: float

PATTERNS = {
    'email':    (1, re.compile(r'\\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}\\b')),
    'phone_us': (1, re.compile(r'\\b(?:\\+1[-.\\s]?)?\\(?\\d{3}\\)?[-.\\s]?\\d{3}[-.\\s]?\\d{4}\\b')),
    'ssn':      (1, re.compile(r'\\b\\d{3}-?\\d{2}-?\\d{4}\\b')),
    'name':     (2, None),   # requires ML classifier — name detection is hard with regex
    'ip_addr':  (2, re.compile(r'\\b(?:\\d{1,3}\\.){3}\\d{1,3}\\b')),
}

def detect_pii_in_column(sample_values: list[str], column_name: str) -> PIIDetectionResult:
    hits = {'email': 0, 'phone_us': 0, 'ssn': 0, 'ip_addr': 0}
    total = len(sample_values)
    for val in sample_values:
        if not isinstance(val, str):
            continue
        for pii_type, (level, pattern) in PATTERNS.items():
            if pattern and pattern.search(val):
                hits[pii_type] += 1
    for pii_type, count in hits.items():
        confidence = count / total if total > 0 else 0
        if confidence > 0.3:    # Example triage threshold; validate for the data
            level = PATTERNS[pii_type][0]
            return PIIDetectionResult(column=column_name, pii_level=level, pii_type=pii_type, confidence=round(confidence, 2))
    # No sampled value matched these patterns; this does not prove the column
    # is non-personal. A separate review or validated rule is still required.
    return PIIDetectionResult(column=column_name, pii_level=0, pii_type='no_pattern_match_needs_review', confidence=0.0)`}</CodeBox>

        <Para>
          In this example, level <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>0</code> means
          “unclassified; review required,” not a sensitivity tier. Sampling,
          regex coverage and the illustrative threshold must be validated for
          the source; no match is not a clearance decision.
        </Para>

        <Output>{`>>> detect_pii_in_column(['priya@example.com', 'raj@example.com', 'not-an-email'], 'contact_field')
PIIDetectionResult(column='contact_field', pii_level=1, pii_type='email', confidence=0.67)`}</Output>

        <SubSubTitle>Tagging PII in dbt schema.yml</SubSubTitle>

        <CodeBox label="models/bronze/_schema.yml">{`columns:
  - name: customer_email
    meta:
      pii_level: 1
      pii_type: email
      masking_required: true
      retain_in_layers: [bronze]   # raw email only in bronze
      transform_for_silver: "approved_tokenization_or_pseudonymization"

  - name: phone_number
    meta:
      pii_level: 1
      pii_type: phone
      masking_required: true
      transform_for_silver: "approved_masking_or_tokenization"

# dbt macro that reads pii meta and generates masking transformations:
# {{ transform_pii_column('customer_email') }}
# Choose a policy for the consumer's purpose; a stable hash of an email is
# linkable pseudonymous data, not anonymity or a replacement for access control.`}</CodeBox>

        <SubSubTitle>Right-to-erasure — the GDPR delete pipeline</SubSubTitle>

        <Para>
          An erasure request is not an instruction for an engineer to run a
          blanket <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>DELETE</code>.
          The controller or authorized privacy team determines identity, scope,
          applicable grounds or exceptions, and the approved action. Article 17
          defines the GDPR right and its conditions; Article 12 sets the response
          process and timing. Engineering implements that decision and records
          evidence without deciding legal eligibility.
        </Para>

        <Para>
          Bronze may be append-oriented, but that is an architectural choice,
          not a universal legal exemption from deletion. A sentinel, masked
          value, or deterministic hash can leave a person identifiable through
          other columns, joins, old object versions, snapshots, backups, or
          exported copies. Pseudonymized data remains linkable when the
          additional information or key is available. Use deletion, rewriting,
          or an approved anonymization method per destination; document any
          retention or legal-hold decision through the privacy process.
        </Para>

        <SubSubTitle>1. Create one durable request and destination task per copy</SubSubTitle>

        <Para>
          The next examples use PostgreSQL-style DDL and a ledger pattern.
          Named placeholders such as <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>:request_id</code>
          represent bound parameters supplied by a database driver; do not
          interpolate request values into SQL strings. Production schemas,
          status transitions, retention and access grants must be reviewed for
          the selected database and privacy process.
        </Para>

        <CodeBox label="PostgreSQL-style orchestration ledger — adapt to your platform">{`CREATE TABLE governance.erasure_requests (
    request_id UUID PRIMARY KEY,
    subject_ref TEXT NOT NULL, -- restricted pseudonymous lookup; still sensitive
    approved_action TEXT NOT NULL
        CHECK (approved_action IN ('delete', 'rewrite', 'approved_retain')),
    decision_ref TEXT NOT NULL,
    received_at TIMESTAMPTZ NOT NULL,
    status TEXT NOT NULL DEFAULT 'in_progress'
);

CREATE TABLE governance.erasure_tasks (
    request_id UUID NOT NULL REFERENCES governance.erasure_requests(request_id),
    destination TEXT NOT NULL,
    status TEXT NOT NULL
        CHECK (status IN ('pending', 'in_progress', 'verified', 'not_applicable', 'blocked')),
    attempt_count INTEGER NOT NULL DEFAULT 0,
    verified_at TIMESTAMPTZ,
    evidence_ref TEXT, -- reference to controlled evidence; never put row contents here
    PRIMARY KEY (request_id, destination)
);

-- Create tasks from the approved destination inventory in one ledger transaction.
-- The unique key makes a retried dispatcher safe; it does not perform deletion.
INSERT INTO governance.erasure_tasks (request_id, destination, status)
VALUES (:request_id, :destination, 'pending')
ON CONFLICT (request_id, destination) DO NOTHING;`}</CodeBox>

        <Para>
          Keep the subject-to-reference mapping behind restricted access and
          define its own retention. Build the destination list from an inventory
          and lineage, then record coverage gaps: source systems, Bronze/Silver/
          Gold versions, SCD history, logs, caches, exports, reverse-ETL targets,
          feature stores, vector indexes, model inputs, and backup/restore paths
          may have different owners and capabilities. A lineage graph is a
          discovery aid, not proof that this inventory is exhaustive.
        </Para>

        <SubSubTitle>2. Apply and verify each destination independently</SubSubTitle>

        <CodeBox label="One active PostgreSQL destination — not a platform-wide transaction">{`-- The resolver supplies the protected subject key; do not log it.
-- DELETE is repeatable for this active table, but does not purge old snapshots,
-- exports, caches, backups, or other destinations.
BEGIN;

DELETE FROM silver.customer_profile
WHERE customer_id = :protected_subject_key;

-- Record completion only for this destination, in the same database transaction.
INSERT INTO governance.erasure_tasks
    (request_id, destination, status, verified_at, evidence_ref)
SELECT :request_id, 'warehouse.silver.customer_profile', 'verified',
       CURRENT_TIMESTAMP, :evidence_ref
WHERE NOT EXISTS (
    SELECT 1 FROM silver.customer_profile
    WHERE customer_id = :protected_subject_key
)
ON CONFLICT (request_id, destination) DO UPDATE
SET status = 'verified',
    verified_at = EXCLUDED.verified_at,
    evidence_ref = EXCLUDED.evidence_ref;

COMMIT;`}</CodeBox>

        <Para>
          This PostgreSQL-style example verifies one current table only. Other
          systems need destination-specific handlers and evidence. Make each
          handler idempotent on the stable request ID, keep failures retryable,
          and leave a destination pending or blocked until it is actually
          verified. Publishing an event requests downstream work; it is not an
          acknowledgement that the work finished.
        </Para>

        <SubSubTitle>3. Reconcile completion, retention, and restores</SubSubTitle>

        <CodeBox label="Closeout checklist — no global retention period assumed">{`[ ] Identity and scope resolved by the authorized privacy workflow
[ ] Every registered destination has a terminal result and evidence reference
[ ] Active query paths no longer expose data covered by the approved action
[ ] Old snapshots/object versions follow the approved purge or expiry process
[ ] Exports, reverse-ETL destinations, indexes and caches acknowledge handling
[ ] Backup retention and restore-time reapplication are documented and tested
[ ] Stale events/retries cannot recreate the erased record in active outputs
[ ] Audit evidence is access-restricted and retained only under its own policy

Retention schedule: define by data class, purpose, contract and applicable
requirements. There is no universal two-year limit for Bronze PII.`}</CodeBox>

        <Para>
          Test repeated requests, delayed consumers, late-arriving source events,
          restored backups, and downstream replay. Verify with fresh reads of
          each active destination; distinguish an approved retention exception
          from a completed deletion. Store minimal status evidence, not raw
          personal values or exception text in logs.
        </Para>

        <CodeBox label="Governance controls to check for each platform">{`✓ PII inventory: record purpose, owner, sensitivity and all known destinations
✓ Access: test allowed and denied identities at the deployed policy boundary
✓ Audit: verify what the selected engine actually records and its retention/lag
✓ Rights workflow: privacy-approved scope, handling decision, deadline and exceptions
✓ Retention: document schedules, legal holds, snapshots, backups and restore behavior
✓ Data location: verify jurisdictional/contractual requirements for this deployment
✓ Evidence: restrict the request ledger and give it a separately approved retention
✓ Consent: record only where relevant to the approved purpose and legal process`}</CodeBox>
      </section>

      <Divider />

      {/* ── Part 06 — Data Mesh ───────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 06 — Data Mesh" />
        <SectionTitle>Data Mesh — When to Decentralise Data Ownership</SectionTitle>

        <Para>
          Data mesh is an organisational and architectural pattern for data
          platforms at scale. It proposes that data ownership should be
          decentralised — domain teams (orders, payments, logistics) own and
          publish their data as &ldquo;data products,&rdquo; and a central platform team
          provides the infrastructure and standards. It is a response to the
          bottleneck that emerges at large organisations when a central data
          engineering team is the only team that can build data pipelines.
        </Para>

        <Para>
          Data mesh is frequently misunderstood as a technology choice. It is
          primarily an organisational decision. The four principles are:
          domain ownership, data as a product, self-serve infrastructure, and
          federated computational governance.
        </Para>

        <HighlightBox>
          <div style={{ fontSize: 14, fontWeight: 800, color: 'var(--text)', fontFamily: 'var(--font-display)', marginBottom: 16 }}>
            The four data mesh principles — what each means for a data engineer
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
            {[
              { principle: 'Domain Ownership', color: '#00e676', def: 'The Orders team owns orders data. The Payments team owns payments data. They build, maintain, and are responsible for the quality of their data products.', impact: 'A central DE team still exists — but provides infrastructure, not pipelines for every domain.' },
              { principle: 'Data as a Product', color: '#7b61ff', def: 'Data is treated like a software product: it has an owner, a schema contract, an SLA, quality guarantees, and documentation. Consumers can discover and use it reliably.', impact: 'Domain teams define and publish data products to an internal catalog. Central team sets quality standards.' },
              { principle: 'Self-Serve Infrastructure', color: '#f97316', def: 'Domain teams can build and deploy data pipelines without needing the central DE team for every step. Standard tooling, templates, and CI/CD for data.', impact: 'Central team builds dbt project templates, pipeline scaffolding, and catalog integration that domain teams use.' },
              { principle: 'Federated Governance', color: '#4285f4', def: 'Governance standards (access control, PII classification, quality thresholds) are defined centrally but enforced locally by each domain team.', impact: 'Central team defines the rules. Domain teams implement them in their own pipelines.' },
            ].map((item) => (
              <div key={item.principle} style={{ background: 'var(--bg2)', border: `1px solid ${item.color}25`, borderLeft: `3px solid ${item.color}`, borderRadius: 8, padding: '14px 16px' }}>
                <div style={{ fontSize: 12, fontWeight: 800, color: item.color, fontFamily: 'var(--font-display)', marginBottom: 6 }}>{item.principle}</div>
                <div style={{ fontSize: 12, color: 'var(--text)', lineHeight: 1.6, marginBottom: 6 }}>{item.def}</div>
                <div style={{ fontSize: 11, color: 'var(--muted)', lineHeight: 1.5, borderTop: '1px solid var(--border)', paddingTop: 6 }}>Engineering impact: {item.impact}</div>
              </div>
            ))}
          </div>
        </HighlightBox>

        <SubSubTitle>Data mesh vs. centralised — the trade-off table</SubSubTitle>

        <CompareTable
          headers={[{ label: 'Dimension' }, { label: 'Centralised DE team', color: '#00e676' }, { label: 'Data Mesh', color: '#7b61ff' }]}
          keys={['dim', 'central', 'mesh']}
          rows={[
            { dim: 'Organizational fit', central: 'A shared team can meet demand; domains may not have data-engineering capacity', mesh: 'Several domains can own supported data products and the shared team cannot meet validated demand' },
            { dim: 'Pipeline bottleneck', central: 'A central team can become a bottleneck as independent domain demand grows', mesh: 'Ownership moves closer to domains, but coordination and platform work remain' },
            { dim: 'Data quality ownership', central: 'Central DE team owns quality for all domains', mesh: 'Domain teams own their data product quality' },
            { dim: 'Schema changes', central: 'Central team coordinates across all consumers', mesh: 'Domain team owns their schema, publishes contract' },
            { dim: 'Consistency', central: 'High — one team, one standard', mesh: 'Harder — federated teams with varying maturity' },
            { dim: 'Implementation complexity', central: 'Lower — one team, one repo, one approach', mesh: 'High — governance infrastructure, domain onboarding, contract standards' },
            { dim: 'When to choose', central: 'Use while a shared model meets needs with acceptable lead time and quality', mesh: 'Consider when domain capability, product ownership, self-service and federated controls are real and funded' },
          ]}
        />

        <Callout type="tip">
          Data mesh is not about microservices for data, not about eliminating a
          central data team, and not about every team running their own warehouse.
          The central platform team still exists — it provides the infrastructure
          (dbt templates, CI/CD, catalog integration, governance standards) that
          domain teams use. The mesh is about distributing ownership, not
          distributing the infrastructure itself.
        </Callout>
      </section>

      <Divider />

      {/* ── Part 07 — Governance Tooling Landscape ───────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 07 — Tooling Landscape" />
        <SectionTitle>The Governance Tooling Landscape — What Each Tool Does</SectionTitle>

        <CompareTable
          headers={[{ label: 'Tool' }, { label: 'Category', color: '#4285f4' }, { label: 'What it does', color: '#00e676' }, { label: 'Best for', color: '#7b61ff' }]}
          keys={['tool', 'cat', 'what', 'best']}
          rows={[
            { tool: 'DataHub', cat: 'Catalog + Lineage', what: 'Open-source metadata platform. Connector capabilities and captured metadata depend on the configured source and version.', best: 'Evaluate when its deployment model and required connectors fit the platform' },
            { tool: 'OpenMetadata', cat: 'Catalog + Lineage', what: 'Open-source metadata platform. Verify supported sources, permissions and behavior for the selected release.', best: 'Compare operating model and integrations against actual consumers' },
            { tool: 'Amundsen', cat: 'Catalog', what: 'Open-source data-discovery project. Check current maintenance, integrations and deployment requirements before adoption.', best: 'Evaluate against the team’s search and metadata requirements' },
            { tool: 'Alation', cat: 'Catalog', what: 'Enterprise managed. AI-powered search, data stewardship workflows, governance policies.', best: 'Large enterprises with budget and compliance needs' },
            { tool: 'Atlan', cat: 'Catalog + Governance', what: 'Managed. Deep Slack integration, persona-based views, automated PII tagging, dbt native.', best: 'Modern data teams, strong dbt shops' },
            { tool: 'OpenLineage', cat: 'Lineage standard', what: 'Open standard for lineage events and facets; emitters and consumers implement the relevant parts.', best: 'Use where supported and test emitted events and coverage' },
            { tool: 'Marquez', cat: 'Lineage backend', what: 'Open-source backend for collecting and exploring OpenLineage events.', best: 'Evaluate as one backend option for OpenLineage events' },
            { tool: 'Unity Catalog', cat: 'Access + Governance', what: 'Databricks native. 3-level namespace, column masking, row security, auto lineage, audit logs.', best: 'Databricks lakehouse platforms' },
            { tool: 'AWS Lake Formation', cat: 'Access Control', what: 'AWS native. Fine-grained access on Glue catalog tables. Works with Athena, Redshift Spectrum, EMR.', best: 'AWS-native data lake platforms' },
            { tool: 'Elementary', cat: 'Data Observability', what: 'dbt-native anomaly detection and data observability. Auto-tracks row counts, null rates, distributions.', best: 'dbt-based platforms wanting low-friction observability' },
            { tool: 'Monte Carlo', cat: 'Data Observability', what: 'Managed data observability. ML-based anomaly detection across warehouse and pipelines.', best: 'Enterprise platforms willing to pay for managed observability' },
          ]}
        />
      </section>

      <Divider />

      {/* ── Misconceptions ────────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="myth">
        <SectionTag text="// Misconceptions" />
        <SectionTitle>Five Misconceptions About Data Governance</SectionTitle>

        {[
          {
            wrong: '"Governance is a compliance/legal concern — engineering just implements what legal asks for"',
            right: 'Part 02 shows a practical engineering use: captured lineage and a consumer registry can help identify dependencies before a change. The example timing is illustrative, not a benchmark. Lineage, cataloging and access controls can also support day-to-day reliability independently of a compliance request.',
          },
          {
            wrong: '"Column-level access control means maintaining a separate view per role"',
            right: 'Part 04\'s masking-policy approach is specifically the alternative to that: one masking policy attached directly to the column serves every role transparently — the analyst, the data scientist, and the engineer all query the same silver.customers table and each sees the correct version of the value, with no per-role view to keep in sync.',
          },
          {
            wrong: '"GDPR erasure means deleting the customer\'s rows from every table"',
            right: 'An approved erasure flow may delete rows, rewrite files or irreversibly anonymize data where appropriate. Delta Lake supports transactional DELETE; it does not corrupt a table merely because rows were deleted. Older snapshots and files need a separate retention/deletion plan.',
          },
          {
            wrong: '"A data catalog is just a UI on top of a database schema browser"',
            right: 'A catalog can combine source schemas with descriptions, glossary terms, ownership, lineage, usage and quality metadata when the relevant sources are configured and kept current. It is more than a schema browser, but neither completeness nor freshness is automatic.',
          },
          {
            wrong: '"Data mesh is the natural next step for any team outgrowing a single data engineer"',
            right: 'There is no universal headcount or domain-count threshold. Evaluate demonstrated demand, domain engineering ownership, product accountability, platform self-service, interoperability and federated controls. Adopting the structure without those capabilities can add coordination and inconsistent quality instead of reducing a real bottleneck.',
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
        <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 12, fontFamily: 'var(--font-mono)' }}>
          💼 What This Looks Like at Work
        </div>
        <SectionTitle>A GDPR Audit Finds PII Exposed to Analysts — The Remediation</SectionTitle>

        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: '24px 28px', marginBottom: 24 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--accent)', background: 'rgba(0,230,118,0.1)', border: '1px solid rgba(0,230,118,0.2)', borderRadius: 6, padding: '4px 10px', fontFamily: 'var(--font-mono)', display: 'inline-block', marginBottom: 20, letterSpacing: '.1em', textTransform: 'uppercase' }}>
            Fictional training scenario — FreshCart · privacy team requests an access review
          </div>

          <Para>
            FreshCart&rsquo;s Data Protection Officer conducts a GDPR audit. They find
            that customer emails and phone numbers in silver.customers are directly
            accessible to 12 analysts, the data engineer who quit last year still
            has active Snowflake credentials, and there is no audit log of who
            accessed customer data. You are given two weeks to fix all three.
          </Para>

          <SubSubTitle>Finding 1 — PII accessible to all analysts</SubSubTitle>

          <CodeBox label="Fix — column masking policies for each PII column type">{`-- Current: GRANT SELECT ON ALL TABLES IN SCHEMA silver TO ROLE analyst_role;
-- silver.customers has: customer_email, phone_number, full_name, address

CREATE MASKING POLICY mask_email AS (v VARCHAR) RETURNS VARCHAR ->
    CASE WHEN IS_ROLE_IN_SESSION('PII_UNMASKED_READER')
         THEN v ELSE '***MASKED***' END;

CREATE MASKING POLICY mask_phone AS (v VARCHAR) RETURNS VARCHAR ->
    CASE WHEN CURRENT_ROLE() IN ('PIPELINE_ROLE','DATA_PLATFORM_ADMIN')
         THEN v ELSE REGEXP_REPLACE(v, '.', 'X') END;

CREATE MASKING POLICY mask_name AS (v VARCHAR) RETURNS VARCHAR ->
    CASE WHEN CURRENT_ROLE() IN ('PIPELINE_ROLE','DATA_PLATFORM_ADMIN')
         THEN v ELSE LEFT(v, 1) || '***' END;   -- 'P***' (initial only)

CREATE MASKING POLICY mask_address AS (v VARCHAR) RETURNS VARCHAR ->
    CASE WHEN IS_ROLE_IN_SESSION('PII_UNMASKED_READER')
         THEN v ELSE '***MASKED***' END;

ALTER TABLE silver.customers ALTER COLUMN customer_email SET MASKING POLICY mask_email;
ALTER TABLE silver.customers ALTER COLUMN phone_number SET MASKING POLICY mask_phone;
ALTER TABLE silver.customers ALTER COLUMN full_name SET MASKING POLICY mask_name;
ALTER TABLE silver.customers ALTER COLUMN address SET MASKING POLICY mask_address;
-- Example policy only: also restrict policy administration and test the role
-- hierarchy, alternate objects and queries before relying on the boundary.
-- Partial masking is not anonymization; other columns can still identify people.`}</CodeBox>

          <Output>{`          Analyst queries silver.customers:
          customer_email = '***MASKED***'
phone_number   = 'XXXXXXXXXX'
full_name      = 'P***'`}</Output>

          <SubSubTitle>Finding 2 — departed employee still has active credentials</SubSubTitle>

          <CodeBox label="Fix — access review and automated offboarding">{`          SELECT name, login_name, last_success_login, disabled
FROM snowflake.account_usage.users
          WHERE disabled = FALSE AND deleted_on IS NULL
ORDER BY last_success_login DESC;
          -- Confirm the account name and employment status using authoritative records.
          -- Account Usage can lag; a null login time is not proof of inactivity.

          ALTER USER "former_employee@freshcart.com" SET DISABLED = TRUE;

-- Preventive: automate offboarding via HR system integration —
-- when HR marks an employee departed: disable Snowflake user, revoke all
-- role assignments, log the access review, notify the security team.`}</CodeBox>

          <SubSubTitle>Finding 3 — no audit log of customer data access</SubSubTitle>

          <CodeBox label="Fix — correlate Snowflake access and query history">{`-- ACCESS_HISTORY records accessed objects/columns (up to 365 days).
-- QUERY_HISTORY supplies query_text; these Account Usage views can lag.
GRANT SELECT ON SNOWFLAKE.ACCOUNT_USAGE.ACCESS_HISTORY TO ROLE dpo_role;
GRANT SELECT ON SNOWFLAKE.ACCOUNT_USAGE.QUERY_HISTORY TO ROLE dpo_role;

-- DPO audit query: who accessed customer PII in the last 90 days?
SELECT ah.user_name, ah.query_start_time, qh.query_text,
       f.value:"objectName"::STRING AS object_name,
       f.value:"columns" AS accessed_columns
FROM snowflake.account_usage.access_history AS ah
JOIN snowflake.account_usage.query_history AS qh
  ON qh.query_id = ah.query_id,
     LATERAL FLATTEN(INPUT => ah.base_objects_accessed) AS f
WHERE f.value:"objectName"::STRING ILIKE '%SILVER.CUSTOMERS%'
  AND ah.query_start_time >= DATEADD(day, -90, CURRENT_TIMESTAMP())
ORDER BY ah.query_start_time DESC;

-- Restrict this report: query_text and user/column history may be sensitive.
-- Define retention for copied audit reports separately from the source views.`}</CodeBox>

          <Output>{`OUTCOMES AFTER REMEDIATION:
          Illustrative target: verify the policy with allowed and denied roles
          Illustrative target: disable the former employee after identity confirmation
          Illustrative target: confirm access-history grants, view latency and audit scope
          Inventory, automation and documentation estimates depend on system coverage,
          owners and the approved privacy process.`}</Output>
        </div>
      </section>

      <Divider />

      {/* ── Part 09 — Interview Prep ─────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="prep">
        <SectionTag text="// Part 09 — Interview Prep" />
        <SectionTitle>5 Interview Questions — With Complete Answers</SectionTitle>

        {[
          {
            q: 'Q1. What is data lineage and why does it matter for a data engineering team?',
            a: `Data lineage is the recorded view of how data moves through a platform — which source systems produced it, which transformations touched it, and which known downstream datasets depend on it. It helps answer "where did this data come from?" and "which captured dependencies may be affected if I change this table?" Its completeness depends on instrumentation, artifacts and consumer registration.

The practical value is in two workflows. First, incident investigation: when a Gold metric is wrong, available column-level lineage can narrow the path through a Gold model, Silver model, staging model and source table. Confirm that each edge was emitted and inspect the code/data; missing manual SQL, external jobs or downloads can leave gaps. There is no general guarantee that lineage makes an investigation take minutes.

Second, impact analysis: before changing a Silver column, query the captured graph and compare it with a consumer registry, warehouse query history and known BI/API/export users. A hypothetical result might show four Gold models and a dashboard; verify those edges and owners before relying on them. Notify affected consumers, choose a compatibility/versioning plan, and monitor the rollout. Unregistered consumers remain a risk even when the graph looks complete.

Column-level lineage can be more precise than table-level lineage. Table-level lineage says "gold.daily_revenue depends on silver.orders." Column-level lineage can report that "daily_revenue.net_revenue" uses "silver.orders.order_amount" and "discount_amount." Treat the mapping as the producer's reported dependency, not a proof of every semantic rule or consumer.

Tools: dbt records declared model dependencies in its project artifacts. OpenLineage defines an event/facet standard that supported producers can emit; it does not make every tool emit lineage automatically. Catalogs and backends can ingest supported sources. Validate event freshness, column mappings and external-consumer coverage for the versions you deploy.`,
          },
          {
            q: 'Q2. How would you implement a data catalog for a data platform? What would you include and why?',
            a: `A data catalog is a searchable inventory of known data assets in the platform. Implementing one involves three things: capturing metadata, making it searchable, and keeping it current.

Capturing metadata starts with descriptions and ownership in the dbt project, for example schema.yml and model metadata. A dbt manifest describes project nodes and dependencies; a catalog artifact can add warehouse-resolved schema information, while run_results can provide test evidence when the connector supports and is configured for it. DataHub or OpenMetadata can ingest these artifacts, but exact fields and requirements vary by connector version. Also ingest the warehouse and other sources needed for operational lineage, usage or consumers; a dbt deploy alone does not guarantee a complete catalog.

The catalog should aim to include: table and column descriptions (what the data means, not just what it is), the grain of each table, an accountable owner, update expectations, consumer references, data-quality evidence and usage statistics where those sources are available and approved. Treat these as separate metadata inputs with freshness, permissions and provenance—not as fields that every connector discovers automatically.

A business glossary can define business terms—"Net Revenue," "GMV," "Active Customer"—with an accountable business approver and linked assets. It helps teams find and compare the intended definitions; it does not automatically make every report, BI tool or export implement the same metric. Add consumer-specific validation and migration steps when definitions change.

Keeping it current is the hardest part. Metadata captured once and never updated becomes misleading—a stale owner or freshness promise may be worse than an explicit unknown. Schedule ingestion at a cadence that fits the source and consumer need, alert on ingestion failures, review ownership changes, and require relevant metadata updates during model review. Record when important metadata was last verified.`,
          },
          {
            q: 'Q3. Explain column-level access control. How would you implement it in Snowflake and why is it better than creating separate views?',
            a: `Column-level access control applies an authorization or masking rule to selected columns. In Snowflake, Dynamic Data Masking policies evaluate the query execution context and policy conditions; the exact result depends on the policy expression and role hierarchy.

A policy may return an approved value to an authorized role and a masked value to other roles. A plain SHA-256 hash of an email is stable and vulnerable to matching/linkage; it is pseudonymous, not anonymous. Prefer an approved tokenization or keyed design when a joinable identifier is needed, and govern the mapping/key separately. Attach the policy to the intended column and test actual identities, inherited roles, and alternate query paths.

Policies can centralize a masking rule, while curated views can provide useful consumer-specific shapes or simpler grants. Neither is universally superior: compare ownership, policy administration, query semantics, testing and maintenance. A policy can reduce duplicated expressions, but still needs change control and verification.

With a policy, consumers may query the same protected object and receive values evaluated by the policy; with curated views, consumers use the published view. Document the supported interface and test that users cannot bypass it by querying a less-restricted object.

Audit evidence should identify the accessed objects/columns and the querying identity where the platform provides it; check view/base-object behavior, permissions, retention and ingestion lag. Do not assume that an audit view includes query text or every downstream copy.

AWS Lake Formation provides fine-grained permissions for supported Glue Data Catalog resources and integrated engines. Verify the configured table/filter mode and engine support; its authorization events are not a substitute for statement-level query history.`,
          },
          {
            q: 'Q4. A customer submits a GDPR right-to-erasure request. Walk through how you would fulfil it in a Medallion Architecture platform.',
            a: `Confirm the request scope, applicable Article 17 grounds/exceptions and response deadline with the privacy process. Article 12 generally specifies a one-month response with conditional extensions, not a universal 30-day deletion rule.

Locate active, historical and derived copies through inventory and lineage. Choose approved deletion, rewriting or irreversible anonymization as appropriate. Transactional Delta DELETE does not corrupt a table; older snapshots and files require their own lifecycle handling. Replacing names with a sentinel is field redaction, not proof that remaining records are anonymous.

Track a job for every relevant layer and destination, including historical dimensions, logs, exports, caches, feature/vector indexes and backup/restore procedures. Evaluate whether retained aggregates or pseudonymous keys can still identify a person. Do not assume a fixed Bronze-to-Gold order or one masking query covers every architecture.

Record minimal audit evidence and collect downstream acknowledgements. Sending an event means work was requested, not completed. Training-data and model-derived artifacts need an approved handling decision rather than an automatic promise that the next retraining solves every case.

Test repeat requests, stale-event replay and restored backups so records do not reappear in active outputs. Close the request only after the approved verification criteria are met.`,
          },
          {
            q: 'Q5. What is data mesh and when would you recommend it? What are the risks of adopting it too early?',
            a: `Data mesh is an organisational pattern for large data platforms where data ownership is decentralised to domain teams (orders team, payments team, logistics team) rather than centralised in a single data engineering team. Each domain team owns, builds, and is accountable for their own "data products." A central platform team provides the shared infrastructure, standards, and tooling that domain teams use.

The four principles are: domain ownership (orders team owns orders data), data as a product (each domain's data asset has an owner, consumer-facing expectations, a schema contract, and documentation), self-serve infrastructure (domain teams can build pipelines without needing the central DE team for every request), and federated governance (shared quality, interoperability, privacy and access rules are defined and automated across domains).

Do not use a company-size threshold as the decision rule. Consider a mesh when there is a sustained, evidenced central-team bottleneck; domains have accountable owners and people able to build and operate data products; consumers need those products across boundaries; and a platform team can fund self-service, observability, interoperability and policy enforcement. The model distributes product ownership; it does not remove central platform or governance responsibilities.

Adopting it before those capabilities exist can multiply pipelines, definitions, permissions and support costs. A domain may publish undocumented or untested data, consumers may recreate metrics, and federated standards may remain unenforced. Conversely, an overly centralized team can remain a bottleneck even when domains are capable. Compare the measured service demand, data-product outcomes and total operating cost against a strengthened shared-team model; no employee or domain count makes the decision automatically.

For a small organization or a team whose domains cannot own production pipelines, a centralized team with clear contracts, catalog metadata, service priorities and delegated stewardship may be simpler. A mesh needs investment in templates, CI/CD, catalog and lineage integration, platform support, and governance checks before domains can safely self-serve.`,
          },
        ].map((item, i) => (
          <div key={i} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: '24px 28px', marginBottom: 20 }}>
            <div style={{ fontSize: 14, fontWeight: 800, color: 'var(--text)', marginBottom: 14, lineHeight: 1.4 }}>{item.q}</div>
            <div style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.85, whiteSpace: 'pre-line' }}>{item.a}</div>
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
            q: 'Granting object- or policy-administration privileges to an analyst role "just to unblock them faster"',
            a: 'A masking policy evaluates its conditions in the query execution context; object ownership or ACCOUNTADMIN does not automatically mean that every policy returns raw data. However, a role that can alter or unset policies, change grants, or assume an authorized role can undermine the intended boundary. Keep analyst roles least-privileged, restrict policy administration, and test the actual role hierarchy and deployed policy.',
          },
          {
            q: 'Treating a one-off SQL script in the warehouse as equivalent to a dbt model',
            a: 'A manual SQL job will not appear in the dbt project graph unless it is represented there, but it may be captured by a configured warehouse lineage source or another lineage emitter. Register the job or use a maintained modeling workflow, then reconcile dbt lineage with warehouse, BI, export and application consumers. No single catalog or build tool guarantees complete lineage.',
          },
          {
            q: 'Assuming a GDPR erasure request means deleting rows from Bronze',
            a: 'Bronze may be append-oriented, but that convention does not decide the approved privacy action. Depending on the system and decision, a destination may require deletion, rewrite, restriction or another documented treatment. A sentinel can leave the person identifiable through other fields or retained copies; verify every destination and restore path instead of treating one UPDATE as completion.',
            },
          {
            q: 'Building column-level access control as a set of per-role SQL views',
            a: 'Part 04 walks through why this doesn\'t scale: a table with ten PII columns and five roles becomes fifty separate view-column references to keep in sync every time masking logic changes. A single masking policy attached to the column handles every role transparently and is the pattern this track uses everywhere.',
          },
          {
            q: 'Rolling out data mesh because the current data team feels overloaded',
            a: 'There is no universal headcount threshold. First measure the bottleneck and confirm domain ownership, engineering capability, consumer demand, platform support and enforceable shared standards. If those prerequisites are missing, improve the centralized service model and contracts before distributing production ownership.',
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
            error: `DataHub ingestion runs successfully but dbt model descriptions are not appearing in the catalog — models show up with no documentation`,
            cause: 'The symptom does not prove that catalog.json is the missing requirement. The manifest contains the dbt project graph and metadata; the catalog artifact can add warehouse-resolved schema details and is optional but recommended in the documented dbt ingestion recipe. Artifact mismatch, stale files, inaccessible storage, connector version or recipe configuration can also cause incomplete metadata.',
            fix: 'Check the dbt and DataHub connector versions and inspect the exact artifacts consumed by the ingestion job. Confirm the manifest belongs to the deployed target and is readable. Generate and provide catalog.json when the connector uses it for richer column/schema details, and provide run_results when test evidence is required. Re-run ingestion and verify the expected entity and fields; do not assume that catalog.json is universally mandatory for every description.',
          },
          {
            error: `Column masking policy is not working — analysts can still see raw email addresses despite the masking policy being applied`,
            cause: 'A role name alone does not explain the result. The policy may return the raw value for a role matched by its condition or inherited role hierarchy, may not be attached to the queried object, or may have been changed or unset by a principal with policy-management privileges. Snowflake evaluates the policy using execution-context and role-hierarchy rules; OWNERSHIP or ACCOUNTADMIN is not a universal automatic bypass.',
            fix: 'Inspect the policy body, protected column, current and invoking roles, inherited-role conditions, and grants that allow a principal to change or unset the policy. Test the actual analyst identity and intended admin identities with representative queries. Use role-aware conditions deliberately, restrict policy administration separately from query access, and verify both raw and masked outcomes after deployment.',
          },
          {
            error: `An erasure task reports success but the customer's email still appears in a current Silver query`,
            cause: 'A changed table is not eligible for reuse of a persisted Snowflake query result under the documented reuse conditions. The visible value is more likely to indicate an uncommitted or wrong-target operation, a second active copy, a downstream refresh/replay, an identity-resolution error, or a query against a retained historical version. A genuinely unchanged source table can still qualify for result reuse, so check actual query and table history rather than guessing.',
            fix: 'Stop the closeout and verify the request identity, target account/database/schema, transaction result, current role, and every active copy. For diagnosis only, run a fresh session with ALTER SESSION SET USE_CACHED_RESULT = FALSE, then inspect the query text and the exact object/version read. Do not issue a no-op update, suspend reclustering, use an undocumented NO_CACHE hint, or wait an arbitrary interval as an erasure control. Correct the failing destination or replay path, rerun its verification, and leave the overall request open until all required destinations are resolved.',
          },
          {
            error: `Data lineage graph shows incorrect upstream dependencies — gold.daily_revenue appears to have no upstream, despite being built from silver.orders`,
            cause: 'The dbt manifest records declared dbt dependencies, not arbitrary SQL executed outside that project. A warehouse query-history lineage source may discover additional relationships only when its connector, permissions, history window and ingestion schedule capture them. A catalog graph can therefore be incomplete without either mechanism being wrong.',
            fix: 'Confirm whether the transformation is represented in the dbt project and whether the configured warehouse lineage source has permissions and historical coverage for its query. Add a maintained model or emit/register lineage for the external job, then validate both the upstream and downstream edges. Record manual downloads, BI extracts and other known blind spots in the consumer registry instead of declaring the graph complete.',
          },
          {
            error: `An analyst accidentally dropped a Silver table — DROP TABLE silver.orders — and the pipeline cannot rebuild it because the role used by the pipeline also has DROP privilege`,
            cause: 'Snowflake object ownership is separate from schema ownership: the role that creates an object owns it by default. A schema owner does not automatically own every table in the schema, and CREATE TABLE is not a separate DROP privilege on every existing table. A deployment role may nevertheless own and be able to drop the tables it created.',
            fix: 'For immediate recovery, use UNDROP TABLE silver.orders within the applicable retention window and validate the restored object before resuming consumers. For prevention, separate deployment, runtime and analyst roles; review who owns newly created production tables; and use an explicit ownership-transfer or managed deployment process where the creator should not retain control. Keep DROP-capable ownership away from analyst/runtime identities and test grants on both existing and future objects.',
          },
        ].map((item, i) => (
          <div key={i} style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 10, padding: '20px 24px', marginBottom: 16 }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--red)', marginBottom: 12, background: 'rgba(255,71,87,0.08)', border: '1px solid rgba(255,71,87,0.2)', borderRadius: 6, padding: '8px 12px', lineHeight: 1.5 }}>{item.error}</div>
            <div style={{ marginBottom: 8 }}>
              <span style={{ fontSize: 10, fontWeight: 700, color: 'var(--muted)', fontFamily: 'var(--font-mono)', letterSpacing: '.1em', textTransform: 'uppercase' }}>Cause: </span>
              <span style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.7 }}>{item.cause}</span>
            </div>
            <div>
              <span style={{ fontSize: 10, fontWeight: 700, color: 'var(--accent)', fontFamily: 'var(--font-mono)', letterSpacing: '.1em', textTransform: 'uppercase' }}>Fix: </span>
              <span style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.7 }}>{item.fix}</span>
            </div>
          </div>
        ))}
      </section>

      {/* ── Key Takeaways ────────────────────────────────────────────── */}

      <DEWorkshop title="Publish a data product with an accountable owner"
        objective="Make ownership, semantics, access, lineage and lifecycle enforceable for a real dataset."
        prerequisites="Data modeling, quality gates, storage boundaries and least-privilege access concepts.">
        <p>Calling a table a data product does not make it usable. Give consumers a contract they can inspect and a team that owns changes. A catalog is useful only when its metadata corresponds to deployed permissions, current transformations and monitored delivery.</p>
        <WorkshopCode>{`Product: finance.daily_net_revenue
Owner: finance analytics; operational contact: data-platform on-call
Grain/metric: day + currency; captures minus completed refunds
Inputs: payment events, refund events, currency reference
Delivery: complete prior-day interval by 08:00 business time
Quality: unique grain, reconciled totals, explicit provisional/final status
Access: finance role; raw identifiers excluded from general reporting
Change process: versioned metric definition and consumer migration
Lifecycle: approved retention, deletion propagation and restore handling
Lineage: source fields -> transformations -> reports/exports/activation jobs`}</WorkshopCode>
        <p>Include reverse ETL and operational activation destinations in lineage. Sending a segment to a CRM creates another governed copy; stopping access to the warehouse does not recall an export. Likewise, vector indexes, feature stores and cached model inputs must be inventoried when they contain or derive from identifiable records.</p>
        <h3>Practice: review a metric change</h3>
        <p>A team wants to add tips to net revenue. Identify affected consumers, the approver, versioning strategy and checks before you change the canonical model.</p>
        <WorkshopAnswer>
          <p>Use table/column lineage plus consumer registration to find dashboards, extracts and downstream services. Finance approves semantics. Publish an explicit new metric version or a coordinated migration and compare both outputs. Lineage can be incomplete for manual downloads and dynamic SQL, so document coverage gaps.</p>
          <p>Assessment: test access using both an allowed and denied identity. For deletion, verify whether retained facts remain identifiable; replacing obvious names with a sentinel does not by itself establish anonymization or remove older snapshots.</p>
        </WorkshopAnswer>
        <h3>Practice: decide whether an erasure request can close</h3>
        <p>A verified warehouse delete is complete, but a CRM export is awaiting acknowledgement, a vector index has no named owner, and a backup still contains an older snapshot. Record the status and evidence required for each destination; do not mark the whole request complete just because the warehouse task succeeded.</p>
        <WorkshopAnswer>
          <p>Keep the request open. The CRM task is pending until its owner confirms the approved action; register and assign the index as a coverage gap; and apply the approved backup/retention and restore-time procedure. The privacy owner decides whether any retained copy is permitted. Recheck active outputs after retries or restore, and store only restricted evidence references in the ledger.</p>
        </WorkshopAnswer>
        <p>Official references: <a href="https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng">GDPR Articles 5, 12 and 17</a>; <a href="https://docs.snowflake.com/en/user-guide/querying-persisted-results">Snowflake persisted query results</a>, <a href="https://docs.snowflake.com/en/user-guide/security-column-ddm-intro">dynamic data masking</a>, <a href="https://docs.snowflake.com/en/user-guide/security-column-advanced">role-aware masking policy conditions</a>, <a href="https://docs.snowflake.com/en/sql-reference/account-usage/access_history">ACCESS_HISTORY</a>, and <a href="https://docs.snowflake.com/en/sql-reference/account-usage/query_history">QUERY_HISTORY</a>; <a href="https://archive.docs.datahub.com/docs/1.3.0/generated/ingestion/sources/dbt">DataHub 1.3 dbt ingestion</a> and its <a href="https://archive.docs.datahub.com/docs/0.12.1/api/tutorials/terms">versioned glossary-term SDK example</a>; <a href="https://docs.aws.amazon.com/lake-formation/latest/dg/logging-using-cloudtrail.html">AWS Lake Formation CloudTrail logging</a>; and <a href="https://openlineage.io/docs/spec/facets/dataset-facets/column_lineage_facet/">OpenLineage column lineage</a>.</p>
      </DEWorkshop>

      <KeyTakeaways items={[
        'Data governance connects discoverability, lineage, access control and approved lifecycle processes. Treat ownership, permissions, retention and rights handling as deployed controls that need evidence, not as policy text alone.',
        'Column-level lineage can make impact analysis more precise when producers emit it, but coverage depends on adapters, artifacts and ingestion. Cross-check warehouse queries, BI tools, exports, manual SQL and registered consumers before declaring an impact review complete.',
        'DataHub is one metadata-platform option. Its dbt connector uses artifacts whose roles differ: manifest for the project graph, optional catalog for richer schema details, and run results for test evidence when configured. Verify source/version behavior and ingest the warehouse or other consumer sources needed for your use case.',
        'A business glossary records approved definitions and links them to known assets. Keep the definition versioned, identify its business approver, and validate implementation across consuming models and BI tools; a catalog entry alone does not synchronize every report.',
        'Role-based access should give each service and person only the object privileges needed. Use future grants intentionally for the intended object types, check existing-object grants and schema-level behavior, and test the actual role hierarchy.',
        'Snowflake dynamic masking evaluates policy conditions in the query execution context, including role hierarchy. Do not assume ownership or an administrator role automatically bypasses every policy; separately restrict who can alter, apply or unset policies, and test real identities.',
        'Use a locally defined sensitivity inventory, not a universal four-level legal taxonomy. A field with no obvious identifier pattern or a low sensitivity label can still be personal when linked or combined with other data; sampled regex detection is triage, not proof of absence.',
        'Rights workflows require an inventory, an approved handling decision, verified destination completion and replay/restore controls. Sentinel replacement alone does not prove anonymization or erase retained snapshots.',
        'Data mesh is an organizational choice with no universal headcount threshold. Evaluate measured bottlenecks, accountable domain owners, engineering capability, consumer demand, self-service platform readiness and enforceable federated controls.',
        'For dbt descendants, use dbt ls --select model_name+; the +model_name+ form includes ancestors as well. Cross-check warehouse lineage and registered non-dbt consumers, note coverage gaps, and plan a versioned migration rather than assuming one tool sees every dependency.',
      ]} />


      {/* ── Next Module CTA ──────────────────────────────────────────────── */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '24px', marginTop: 40 }}>
        <p style={{ fontSize: 10, color: 'var(--muted)', letterSpacing: '.12em', textTransform: 'uppercase', fontFamily: 'var(--font-mono)', fontWeight: 700, margin: '0 0 10px' }}>
          What comes next
        </p>
        <p style={{ fontSize: 15, color: 'var(--text)', lineHeight: 1.85, margin: '0 0 20px' }}>
          Lesson 44 covers security and compliance — encryption at rest and in transit, PII handling, GDPR, and the CCPA — with practical patterns for building pipelines that are compliant by design.
        </p>
        <Link href="/learn/data-engineering/security-compliance" style={{ background: '#00e676', color: '#000', padding: '11px 24px', borderRadius: 7, fontWeight: 700, fontSize: 13, textDecoration: 'none', display: 'inline-block' }}>
          Lesson 44 → Security and Compliance for Data Engineers
        </Link>
      </div>
    </LearnLayout>
  )
}
