import type { Metadata } from 'next'
import { LearnLayout } from '@/components/content/LearnLayout'
import Link from 'next/link'
import { Callout } from '@/components/content/Callout'
import { KeyTakeaways } from '@/components/content/KeyTakeaways'
import { DEWorkshop, WorkshopCode, WorkshopAnswer } from '@/components/content/DEWorkshop'

export const metadata: Metadata = {
  title: 'Data Quality — Tests, Contracts, Monitoring, and Publication Gates | Chaduvuko',
  description:
    'Define grain-aware quality checks, use dbt and framework validations, investigate seasonal anomalies, enforce producer-consumer contracts, and make explicit publication decisions.',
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

export default function DataQualityModule() {
  return (
    <LearnLayout
      title="Data Quality — Tests, Contracts, Monitoring, and Publication Gates"
      description="Define grain-aware quality checks, investigate baseline deviations, enforce producer-consumer contracts, and gate publication with explicit quality evidence."
      section="Data Engineering — Lesson 40"
      readTime="75 min"
    >

      {/* ── Part 01 — Why Data Quality Fails ─────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 01 — Why Data Quality Fails" />
        <SectionTitle>Data Quality Is an Engineering Problem, Not a Monitoring Problem</SectionTitle>

        <Para>
          One failure pattern is to detect defects only after they reach
          consumer-facing tables: investigate, repair, rebuild, and repeat.
          How often this happens and how costly it becomes depends on the
          product, controls, recovery design, and the affected decisions. A
          quality program combines prevention, detection, communication, and
          recovery; monitoring alone cannot establish that data is correct.
        </Para>
        <Para>
          A practical approach places checks where they can make a useful
          decision: preserve received evidence, validate schema and row
          invariants, test transformations, reconcile published measures, and
          alert an owner when an agreed service objective is at risk. Some
          defects can be isolated at ingestion; others require downstream
          context or an independent source. This lesson applies those choices
          to a fictional FreshCart orders pipeline.
        </Para>

        <HighlightBox>
          <div style={{ fontSize: 14, fontWeight: 800, color: 'var(--text)', fontFamily: 'var(--font-display)', marginBottom: 16 }}>
            The six dimensions of data quality — and what each means for a pipeline
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12 }}>
            {[
              { dim: 'Completeness', color: '#00e676', def: 'Are expected records and required fields present for a defined population and interval?', check: 'Compare against source manifests, expected windows, required fields, and deletion/late-data rules.' },
              { dim: 'Accuracy', color: '#7b61ff', def: 'Do values agree with trusted evidence about the real-world state they represent?', check: 'Use authoritative comparisons, reconciliations, domain knowledge, and reviewed business rules; a range check alone is not proof.' },
              { dim: 'Consistency', color: '#f97316', def: 'Do related representations agree under their documented keys, grain, and time semantics?', check: 'Referential checks, compatible schemas, and reconciliations at matching grain and time.' },
              { dim: 'Timeliness', color: '#4285f4', def: 'Is data available when it is expected? Are updates arriving on schedule?', check: 'Source freshness check. Pipeline SLA monitoring. Load timestamp monitoring.' },
              { dim: 'Uniqueness', color: '#ffd700', def: 'Is the declared key unique at the declared table grain?', check: 'Test the correct business key and grain; event tables may legitimately contain repeated entity IDs.' },
              { dim: 'Validity', color: '#ff4757', def: 'Do values conform to the expected format, range, and domain rules?', check: 'Accepted values. Pattern matching. Referential integrity. Business rule constraints.' },
            ].map((item) => (
              <div key={item.dim} style={{ background: 'var(--bg2)', border: `1px solid ${item.color}25`, borderTop: `3px solid ${item.color}`, borderRadius: 8, padding: '12px 14px' }}>
                <div style={{ fontSize: 12, fontWeight: 800, color: item.color, fontFamily: 'var(--font-display)', marginBottom: 4 }}>{item.dim}</div>
                <div style={{ fontSize: 11, color: 'var(--text)', lineHeight: 1.5, marginBottom: 6 }}>{item.def}</div>
                <div style={{ fontSize: 10, color: item.color, fontFamily: 'var(--font-mono)', lineHeight: 1.4 }}>{item.check}</div>
              </div>
            ))}
          </div>
        </HighlightBox>

        <SubSubTitle>Where a problem is caught changes its blast radius and recovery work</SubSubTitle>

        <CodeBox label="Illustrative failure path — impact depends on the pipeline and recovery contract">{`SOURCE BOUNDARY (when the producer can validate):
  Possible action: reject or flag the record, retain evidence, notify an owner
  Recovery: depends on producer correction and replay support

RAW LANDING (after receipt):
  Possible action: retain the received payload and quarantine invalid rows
  Recovery: depends on retention, partitioning, replay, and privacy policy

CURATED TRANSFORM (after validation):
  Possible action: fail a critical test or publish an approved partial result
  Recovery: identify affected inputs and rebuild from a trusted boundary

SERVING MODEL:
  Possible action: hold or mark a result stale while an owner investigates
  Recovery: quantify impacted consumers, correct the source/model, backfill

CONSUMER DISCOVERY:
  Possible action: incident response and decision review
  Recovery: can require correction, restatement, communication, and audit

There is no universal per-layer cost multiplier or recovery time. Earlier,
well-placed detection can reduce propagation and rework, but impact depends on
the defect, data volume, replayability, contracts, downstream use, and response.`}</CodeBox>

        <TryThis>
          Pick a table you work with and name, honestly, which layer would catch
          a bad value in it today — source contract, Bronze schema check, a dbt
          test, or an analyst noticing the dashboard looks wrong. Note which
          records and consumers are affected, and what evidence is available to
          recover safely; those are more actionable than a generic cost multiplier.
        </TryThis>
      </section>

      <Divider />

      {/* ── Part 02 — dbt Tests ───────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 02 — dbt Tests" />
        <SectionTitle>dbt Data Tests — Assertions for Models, Sources, and Consumers</SectionTitle>

        <Para>
          dbt data tests are SQL assertions over selected project resources.
          Generic tests such as <code>not_null</code>, <code>unique</code>,
          <code>accepted_values</code>, and <code>relationships</code> cover
          useful invariants, but only the properties they encode. Tests run
          when selected by the command or build; they do not automatically run
          after every model change unless the orchestration invokes them.
        </Para>

        <SubSubTitle>Four built-in generic tests, on FreshCart&rsquo;s orders model</SubSubTitle>

        <CodeBox label="dbt Core 1.10.6+ example — built-in and dbt-utils tests">{`models:
  - name: silver_orders
    columns:
      - name: order_id
        data_tests:
          - not_null           # catches missing PKs
          - unique             # valid only if order_id is unique at this model's grain

      - name: customer_id
        data_tests:
          - not_null
          - relationships:      # referential integrity to parent table
              arguments:
                to: ref('silver_customers')
                field: customer_id
              config:
                severity: warn  # reporting severity; publication is orchestration policy

      - name: status
        data_tests:
          - not_null
          - accepted_values:   # a closed set is a deliberate contract choice
              arguments:
                values: ['placed', 'confirmed', 'preparing', 'ready',
                         'picked_up', 'delivering', 'delivered', 'cancelled']

      - name: order_amount
        data_tests:
          - not_null
          - dbt_utils.accepted_range:
              arguments:
                min_value: 0
                max_value: 500000`}</CodeBox>
        <Para>
          The range check requires dbt-utils in the project. Its threshold is
          an illustrative business rule, not a universal valid order amount.
        </Para>

        <SubSubTitle>Table reconciliation and timestamp-based source freshness</SubSubTitle>

        <CodeBox label="dbt-utils reconciliation and dbt source freshness">{`models:
  - name: silver_customers
    data_tests:
      - dbt_utils.equal_rowcount:
          arguments:
            compare_model: ref('stg_customers')
      - dbt_utils.recency:
          arguments:
            datepart: hour
            field: updated_at
            interval: 25

sources:
  - name: bronze
    database: freshcart_prod
    config:
      loaded_at_field: _bronze_ingested_at # TIMESTAMPTZ, not a date rounded to midnight
      freshness:
        warn_after:  {count: 25, period: hour}
        error_after: {count: 49, period: hour}
    tables:
      - name: orders
        # Source-level freshness config is inherited by this table.
`}</CodeBox>
        <Para>
          The reconciliation tests also require dbt-utils. These are
          illustrative thresholds; <code>equal_rowcount</code> is appropriate
          only when both models describe the same population and grain. dbt
          moved <code>freshness</code> under <code>config</code> in v1.9 and
          <code>loaded_at_field</code> in v1.10. Core v2 uses{' '}
          <code>dbt freshness --select &quot;source:bronze.orders&quot;</code>{' '}
          (v1.x uses{' '}
          <code>dbt source freshness</code>).
        </Para>

        <Output>{`$ dbt test --select silver_orders
1 of 8 PASS not_null_silver_orders_order_id
2 of 8 PASS unique_silver_orders_order_id
3 of 8 PASS not_null_silver_orders_customer_id
4 of 8 WARN relationships_silver_orders_customer_id__customer_id__ref_silver_customers_
5 of 8 PASS not_null_silver_orders_status
6 of 8 PASS accepted_values_silver_orders_status
7 of 8 PASS not_null_silver_orders_order_amount
8 of 8 PASS accepted_range_silver_orders_order_amount
Done. PASS=7 WARN=1 ERROR=0 SKIP=0`}</Output>

        <SubSubTitle>Custom tests for business rules dbt&rsquo;s generic tests can&rsquo;t express</SubSubTitle>

        <CodeBox label="A singular test — fails when it returns any rows">{`-- tests/assert_no_negative_amounts.sql
-- Passes when this query returns ZERO rows.
SELECT order_id, order_amount
FROM {{ ref('silver_orders') }}
WHERE order_amount < 0;`}</CodeBox>

        <CodeBox label="An inline expression test — one condition, checked per row">{`columns:
  - name: delivered_at
    data_tests:
      - dbt_utils.expression_is_true:
          arguments:
            expression: "delivered_at >= created_at OR delivered_at IS NULL"

  - name: order_amount
    data_tests:
      - dbt_utils.expression_is_true:
          arguments:
            expression: "order_amount IS NOT NULL AND discount_amount IS NOT NULL AND order_amount >= discount_amount"`}</CodeBox>
        <Para>
          Keep explicit <code>not_null</code> tests for required fields: SQL
          predicates that evaluate to <code>NULL</code> are not equivalent to
          a failed boolean condition.
        </Para>

        <CodeBox label="A custom generic test — reusable across two compatible tables">{`{% test assert_column_sum_equals(model, column_name, compare_model, compare_column, tolerance=0) %}
WITH model_sum AS (SELECT SUM({{ column_name }}) AS total FROM {{ model }}),
     compare_sum AS (SELECT SUM({{ compare_column }}) AS total FROM {{ compare_model }})
SELECT m.total AS model_total, c.total AS compare_total
FROM model_sum m CROSS JOIN compare_sum c
WHERE (m.total IS NULL) <> (c.total IS NULL)
   OR (m.total IS NOT NULL AND c.total IS NOT NULL
       AND ABS(m.total - c.total) > {{ tolerance }})
{% endtest %}

# Usage:
# - name: order_amount
#   data_tests:
#     - assert_column_sum_equals:
#         arguments:
#           compare_model: ref('silver_payments')
#           compare_column: payment_amount
#           tolerance: 0`}</CodeBox>
        <Para>
          Choose tolerance from the measure&rsquo;s unit and rounding contract.
          Matching totals do not prove row-level matching; also reconcile key
          coverage and grain. If both sums are <code>NULL</code>, this test
          passes, so test input completeness separately.
        </Para>

        <Output>{`$ dbt test -s silver_orders --store-failures
FAIL assert_no_negative_amounts (3 rows)
# With store_failures configured, the adapter/project-specific failure relation
# contains failing rows; inspect its actual schema and relation name.`}</Output>

        <SubSubTitle>Testing strategy by layer</SubSubTitle>

        <CompareTable
          headers={[
            { label: 'Layer' },
            { label: 'What to test', color: '#00e676' },
            { label: 'Severity', color: '#f97316' },
            { label: 'Typical publication response', color: '#7b61ff' },
          ]}
          keys={['layer', 'what', 'severity', 'blocks']}
          rows={[
            { layer: 'Source boundary', what: 'Schema, expected partitions/windows, source manifest and freshness', severity: 'Critical contract violations may quarantine; preserve received evidence where policy permits', blocks: 'Publication action is explicit; do not silently discard source data' },
            { layer: 'Staging', what: 'Required fields, parseability, declared keys and source-domain checks', severity: 'Severity follows downstream risk and known source behavior', blocks: 'Orchestration decides whether a failure blocks curated publication' },
            { layer: 'Silver', what: 'Grain-aware uniqueness, relationships, ranges, and reconciliations', severity: 'Fail, warn, or quarantine according to the test contract', blocks: 'A critical failed invariant may hold dependent models' },
            { layer: 'Gold', what: 'Metric reconciliation, cohort coverage, expected-period completeness', severity: 'Block or label stale/partial output according to consumer agreement', blocks: 'Publication gates are configured; test severity alone is not the whole policy' },
          ]}
        />
      </section>

      <Divider />

      {/* ── Part 03 — Anomaly Detection ──────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 03 — Anomaly Detection" />
        <SectionTitle>Anomaly Detection — Catching What Rule-Based Tests Miss</SectionTitle>

        <Para>
          Rule-based tests check explicit invariants. Anomaly detection looks
          for deviations in measured patterns that fixed rules may not cover —
          for example, a material volume drop or a changed metric distribution.
          A deviation is evidence to investigate, not proof that the data is
          wrong; seasonality, launches, and real business events can also change
          the observed pattern.
        </Para>

        <SubSubTitle>Volume anomaly — compare the same weekday and include expected zero-row dates</SubSubTitle>

        <CodeBox label="PostgreSQL example — calendar spine plus four matching weekdays">{`WITH calendar AS (
    SELECT generate_series(
        CURRENT_DATE - INTERVAL '35 days',
        CURRENT_DATE,
        INTERVAL '1 day'
    )::date AS load_date
),
observed AS (
    SELECT ingested_at::date AS load_date, COUNT(*) AS row_count
    FROM silver.orders
    WHERE ingested_at >= CURRENT_DATE - INTERVAL '35 days'
      AND ingested_at < CURRENT_DATE + INTERVAL '1 day'
    GROUP BY 1
),
daily AS (
    SELECT c.load_date, COALESCE(o.row_count, 0) AS row_count
    FROM calendar c
    LEFT JOIN observed o USING (load_date)
),
today AS (
    SELECT load_date, row_count, EXTRACT(DOW FROM load_date) AS weekday
    FROM daily
    WHERE load_date = CURRENT_DATE
),
history AS (
    SELECT d.row_count
    FROM daily d
    CROSS JOIN today t
    WHERE d.load_date < t.load_date
      AND EXTRACT(DOW FROM d.load_date) = t.weekday
    ORDER BY d.load_date DESC
    LIMIT 4
),
stats AS (
    SELECT t.load_date, t.row_count, AVG(h.row_count) AS expected_avg,
           COUNT(h.row_count) AS history_days
    FROM today t
    LEFT JOIN history h ON TRUE
    GROUP BY t.load_date, t.row_count
)
SELECT load_date, row_count, ROUND(expected_avg, 0) expected_avg,
       CASE
         WHEN history_days < 4 THEN 'INSUFFICIENT_HISTORY'
         WHEN expected_avg = 0 AND row_count > 0 THEN 'REVIEW_BASELINE'
         WHEN expected_avg = 0 THEN 'OK'
         WHEN row_count = 0 OR ABS(row_count - expected_avg) / expected_avg > 0.5 THEN 'CRITICAL'
         WHEN ABS(row_count - expected_avg) / expected_avg > 0.3 THEN 'WARNING'
         ELSE 'OK'
       END AS status
FROM stats;`}</CodeBox>
        <Para>
          Convert timestamps to the business&rsquo;s agreed timezone before
          deriving a date. The calendar spine makes an expected zero-row day
          visible; use scheduled windows instead of calendar days when that is
          the actual data contract. The 30%/50% bands are example thresholds,
          not universal defaults.
        </Para>

        <Output>{`load_date    row_count  expected_avg  status
2026-03-17   4,820      48,200        CRITICAL
# Illustrative: Tuesday volume is 10% of the previous four Tuesdays' average.`}</Output>

        <SubSubTitle>Z-score anomaly on a numeric metric</SubSubTitle>

        <CodeBox label="detect_metric_anomaly() — flagging values far from the historical mean">{`import math
import statistics

def detect_metric_anomaly(metric_name: str, today_value: float,
                           historical_values: list[float], z_threshold: float = 3.0) -> dict:
    if not math.isfinite(today_value) or not math.isfinite(z_threshold) or z_threshold <= 0:
        raise ValueError('Metric and positive threshold must be finite')
    if any(not math.isfinite(value) for value in historical_values):
        raise ValueError('Historical metric values must be finite')
    if len(historical_values) < 7:
        return {'status': 'insufficient_history', 'z_score': None}
    mean, stdev = statistics.mean(historical_values), statistics.stdev(historical_values)
    if stdev == 0:
        return {'metric': metric_name, 'today_value': today_value, 'mean': round(mean, 2),
                'z_score': None, 'status': 'OK' if today_value == mean else 'ANOMALY',
                'reason': 'zero_variance'}
    z_score = abs(today_value - mean) / stdev
    return {'metric': metric_name, 'today_value': today_value, 'mean': round(mean, 2),
            'z_score': round(z_score, 2), 'status': 'ANOMALY' if z_score > z_threshold else 'OK'}

result = detect_metric_anomaly('daily_revenue', 812000.0,
                                [300000, 340000, 380000, 420000, 460000, 500000, 540000])`}</CodeBox>

        <Para>
          The standard deviation here is computed from historical observations;
          seven points is only a minimum guard against an empty sample, not a
          statistical guarantee. Compare like-for-like periods and review
          distribution shape, outliers, and business context before paging or
          blocking a publication.
        </Para>

        <Output>{`>>> detect_metric_anomaly('daily_revenue', 812000.0,
...     [300000, 340000, 380000, 420000, 460000, 500000, 540000])
{'metric': 'daily_revenue', 'today_value': 812000.0, 'mean': 420000, 'z_score': 4.54, 'status': 'ANOMALY'}`}</Output>
        <Output>{`>>> detect_metric_anomaly('daily_revenue', 1200.0, [1000.0] * 7)
{'metric': 'daily_revenue', 'today_value': 1200.0, 'mean': 1000.0, 'z_score': None, 'status': 'ANOMALY', 'reason': 'zero_variance'}`}</Output>
        <Para>
          In a scheduled monitor, route this result to an alerting adapter only
          after applying the metric owner&rsquo;s severity and response policy.
          The illustrative function reports a score; it does not decide
          whether to page, hold data, or notify consumers.
        </Para>

        <SubSubTitle>dbt source freshness and configured Elementary monitors</SubSubTitle>

        <CodeBox label="dbt Core 1.10 source freshness configuration">{`sources:
  - name: bronze
    config:
      loaded_at_field: _bronze_ingested_at
      freshness:
        warn_after:  {count: 2, period: hour}
        error_after: {count: 6, period: hour}
    tables:
      - name: orders

# dbt Core v1.x:
# dbt source freshness --select source:bronze.orders
# dbt Core v2:
# dbt freshness --select "source:bronze.orders"

# Configure and schedule the Elementary volume/dimension monitors this project
# needs; coverage, history, exclusions, and alert behavior are project-specific.`}</CodeBox>

        <TryThis>
          FreshCart&rsquo;s Saturday order volume is always lower than a weekday&rsquo;s. Would
          a plain 7-day rolling average correctly flag a broken Saturday pipeline,
          or would it also flag every normal Saturday as anomalous? Check your
          answer against the Error Library at the end of this lesson.
        </TryThis>
      </section>

      <Divider />

      {/* ── Part 04 — Great Expectations and Soda ────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 04 — Great Expectations and Soda" />
        <SectionTitle>Great Expectations and Soda — Quality Checks at Pipeline Boundaries</SectionTitle>

        <Para>
          dbt tests commonly validate selected transformation resources.
          Great Expectations and Soda provide other ways to check data at
          pipeline boundaries when the selected engine, connector, and
          deployment support them. The examples below validate a pandas
          DataFrame before publication and a warehouse model before Gold; they
          do not imply that a framework automatically routes failed rows.
        </Para>

        <SubSubTitle>Great Expectations — validating a pandas DataFrame before publication</SubSubTitle>

        <CodeBox label="GX Core 1.25.0 — validate an in-memory pandas DataFrame before publication">{`import great_expectations as gx
import pandas as pd

# Configure this Data Source, Asset, and whole-DataFrame Batch Definition once
# in the project's Data Context, then reuse the definition for each file.
context = gx.get_context()
pandas_source = context.data_sources.add_pandas(name='vendor_pandas')
data_asset = pandas_source.add_dataframe_asset(name='vendor_deliveries')
batch_definition = data_asset.add_batch_definition_whole_dataframe('incoming_file')

def validate_vendor_file(file_path: str):
    """Validate one CSV; the caller owns quarantine and publication policy."""
    df = pd.read_csv(file_path)
    batch = batch_definition.get_batch(batch_parameters={'dataframe': df})
    results = validate_deliveries(batch)
    failures = [result for result in results if not result.success]
    if failures:
        send_alert(f'Vendor file failed {len(failures)} expectations: {file_path}')
        raise ValueError('Quality gate failed; hold publication and route the input by policy.')
    return results`}</CodeBox>

        <CodeBox label="GX expectations for nonempty input, required identity, uniqueness, and fee bounds">{`def validate_deliveries(batch):
    expectations = [
        gx.expectations.ExpectTableRowCountToBeBetween(min_value=1, max_value=500000),
        gx.expectations.ExpectColumnValuesToNotBeNull(column='delivery_id'),
        gx.expectations.ExpectColumnValuesToBeUnique(column='delivery_id'),
        gx.expectations.ExpectColumnValuesToBeBetween(
            column='delivery_fee', min_value=0, max_value=5000, mostly=0.99
        ),
    ]
    return [batch.validate(expectation) for expectation in expectations]`}</CodeBox>
        <Para>
          The example uses GX Core&rsquo;s pandas Data Source, Data Asset,
          whole-DataFrame Batch Definition, and <code>batch.validate</code>
          workflow. This Batch workflow returns results but does not persist
          them; an automated integration should persist validation evidence
          or use the project&rsquo;s configured Validation Definition workflow.
          A failed result must feed an explicit hold/quarantine decision.
          Preserve source evidence with appropriate access, retention, and
          replay controls instead of moving or deleting it as an incidental
          side effect of validation.
        </Para>

        <Output>{`Illustrative failing-batch output:
INFO Validating vendor file: shipfast_weekly_2026-03-17.csv
FAIL ExpectColumnValuesToBeBetween(delivery_fee): 3.2% of values exceed max_value=5000
Quality gate failed; publication held. Caller applies its quarantine and retention policy.`}</Output>

        <SubSubTitle>Soda — SQL-native checks, straight against the warehouse</SubSubTitle>

        <CodeBox label="checks/silver_orders.yml">{`checks for silver_orders:
  - row_count > 10000:
      name: Minimum row count — pipeline produced data
  - missing_count(order_id) = 0:
      name: No missing order IDs
  - duplicate_count(order_id) = 0:
      name: No duplicate order IDs
  - invalid_count(status) = 0:
      name: All statuses are valid
      valid values: [placed, confirmed, preparing, ready, picked_up, delivering, delivered, cancelled]
  - min(order_amount) >= 0:
      name: No negative order amounts
  - freshness(updated_at) < 2h:
      name: Data is less than 2 hours old`}</CodeBox>

        <CodeBox label="Soda Core v3 Python API — fail the Silver-to-Gold gate on check failures">{`def run_soda_checks(**context):
    from soda.scan import Scan
    scan = Scan()
    scan.set_data_source_name('freshcart_snowflake')
    scan.add_sodacl_yaml_file('checks/silver_orders.yml')
    scan.execute()
    write_soda_results_to_monitoring(scan, context['run_id'])
    if scan.has_error_logs():
        raise RuntimeError(f'Soda scan had runtime errors: {scan.get_error_logs_text()}')
    if scan.has_check_fails():
        raise ValueError(f'Soda quality gate failed: {scan.get_checks_fail_text()}')
    # This gate treats check failures as blocking; warnings are recorded and
    # handled under the project's separate warning/escalation policy.

quality_check_task = PythonOperator(task_id='soda_silver_orders', python_callable=run_soda_checks)
dbt_silver_task >> quality_check_task >> dbt_gold_task   # Gold only runs if checks pass`}</CodeBox>
        <Para>
          This snippet targets Soda Core v3. Select the matching connector
          package and connection configuration for the deployed version. A
          failed Soda check is distinct from a scan/runtime error; the gate
          handles both rather than relying on error logs alone.
        </Para>
      </section>

      <Divider />

      {/* ── Part 05 — Data Contracts ──────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 05 — Data Contracts" />
        <SectionTitle>Data Contracts — Quality Agreements With Source Teams</SectionTitle>

        <Para>
          A data contract is a formal, versioned agreement between a data
          producer (the team that owns a source system) and a data consumer
          (data engineering) defining what data will be provided, in what
          format, with what quality guarantees. It gives producer and consumer
          teams a shared change and enforcement boundary; a file of expectations
          alone does not enforce them or transfer all quality responsibility
          to the source.
        </Para>

        <SubSubTitle>The contract itself</SubSubTitle>

        <CodeBox label="contracts/orders_api_v2.yml">{`id: orders_api_v2
version: 2.3.1
owner: orders-team@freshcart.com
consumer: data-engineering@freshcart.com

sla:
  schedule: "every 1 hour"
  latency_sla: "data available within 65 minutes of order event"

schema:
  fields:
    - name: order_id
      type: integer
      required: true
      unique: true
    - name: order_amount
      type: decimal(10, 2)
      required: true
      constraints: {min: 0, max: 500000}
    - name: status
      type: string
      required: true
      allowed_values: [placed, confirmed, preparing, ready, picked_up, delivering, delivered, cancelled]

quality:
  completeness: ["order_id is never null", "row_count is within ±20% of the previous 4 comparable weekdays"]
  timeliness: ["data delivered within 65 minutes of event"]
  schema_changes:
    enum_policy: "strict unless consumers approve an extensible contract"
    breaking_change_notice: "30 days minimum for breaking changes, including strict enum additions"
    additive_change_notice: "7 days minimum for optional fields or consumer-approved extensible enum additions"`}</CodeBox>

        <SubSubTitle>Enforcing it against real data</SubSubTitle>

        <CodeBox label="validate_against_contract() — required fields, nulls, keys, ranges, and enums">{`from dataclasses import dataclass
from typing import Any
import yaml

@dataclass
class ContractViolation:
    field: str
    constraint: str
    actual_value: Any
    severity: str

def validate_against_contract(df, contract_path: str) -> list[ContractViolation]:
    """Check the field constraints implemented below and report violations."""
    with open(contract_path) as f:
        contract = yaml.safe_load(f)
    violations = []

    for field_spec in contract['schema']['fields']:
        name = field_spec['name']
        if name not in df.columns:
            if field_spec.get('required'):
                violations.append(ContractViolation(name, 'required_field_missing', None, 'error'))
            continue

        values = df[name].dropna()
        if field_spec.get('required'):
            nulls = int(df[name].isna().sum())
            if nulls > 0:
                violations.append(ContractViolation(name, 'not_null', nulls, 'error'))

        if field_spec.get('unique'):
            duplicates = values[values.duplicated(keep=False)]
            if not duplicates.empty:
                violations.append(ContractViolation(
                    name, 'unique', duplicates.unique().tolist()[:5], 'error'
                ))

        constraints = field_spec.get('constraints', {})
        below_min = values.iloc[0:0]
        above_max = values.iloc[0:0]
        if not values.empty:
            if 'min' in constraints:
                try:
                    below_min = values[values < constraints['min']]
                except TypeError:
                    violations.append(ContractViolation(name, 'numeric_constraint_type_mismatch', None, 'error'))
            if 'max' in constraints:
                try:
                    above_max = values[values > constraints['max']]
                except TypeError:
                    violations.append(ContractViolation(name, 'numeric_constraint_type_mismatch', None, 'error'))
        if not below_min.empty:
            violations.append(ContractViolation(name, 'min', below_min.tolist()[:5], 'error'))
        if not above_max.empty:
            violations.append(ContractViolation(name, 'max', above_max.tolist()[:5], 'error'))

        if 'allowed_values' in field_spec:
            invalid = values[~values.isin(field_spec['allowed_values'])]
            if not invalid.empty:
                violations.append(ContractViolation(name, 'allowed_values', invalid.unique().tolist()[:5], 'error'))

    return violations`}</CodeBox>
        <Para>
          This validator implements required-column, null, uniqueness, numeric
          bound, and allowed-value checks from the sample schema. It does not
          validate declared type precision, delivery SLAs, or rolling-volume
          promises. An empty result means only these implemented checks passed;
          each remaining promise needs its own executable check and evidence.
        </Para>

        <Output>{`>>> validate_against_contract(bronze_orders_df, 'contracts/orders_api_v2.yml')
[ContractViolation(field='status', constraint='allowed_values',
                    actual_value=['scheduled'], severity='error')]
# exactly the violation from this lesson's Real World section below`}</Output>

        <SubSubTitle>Detecting breaking changes before they ship</SubSubTitle>

        <Para>
          Contracts live in Git as versioned files, so a breaking-change
          detector can run in CI on every PR that touches one — before the
          source team&rsquo;s change ever reaches production.
        </Para>

        <CodeBox label="is_breaking_change() — policy-aware contract compatibility review">{`def is_breaking_change(
    old_schema: dict,
    new_schema: dict,
    consumer_enum_policy: str = 'strict',
) -> list[str]:
    if consumer_enum_policy not in {'strict', 'extensible'}:
        raise ValueError("consumer_enum_policy must be 'strict' or 'extensible'")

    breaking = []
    old_fields = {f['name']: f for f in old_schema['schema']['fields']}
    new_fields = {f['name']: f for f in new_schema['schema']['fields']}

    for name in old_fields:
        if name not in new_fields:
            breaking.append(f"Field '{name}' removed — consumers may break")

    for name, spec in new_fields.items():
        if name not in old_fields and spec.get('required'):
            breaking.append(f"New required field '{name}' added — existing data invalid")

    for name in sorted(old_fields.keys() & new_fields.keys()):
        old_spec = old_fields[name]
        new_spec = new_fields[name]
        if old_spec['type'] != new_spec['type']:
            breaking.append(f"Field '{name}' type changed: {old_spec['type']} → {new_spec['type']}")
        if not old_spec.get('required') and new_spec.get('required'):
            breaking.append(f"Field '{name}' changed from optional to required")
        if not old_spec.get('unique') and new_spec.get('unique'):
            breaking.append(f"Field '{name}' now requires uniqueness")

        old_constraints = old_spec.get('constraints', {})
        new_constraints = new_spec.get('constraints', {})
        if 'min' in new_constraints and (
            'min' not in old_constraints or new_constraints['min'] > old_constraints['min']
        ):
            breaking.append(f"Field '{name}' minimum increased; existing values may be invalid")
        if 'max' in new_constraints and (
            'max' not in old_constraints or new_constraints['max'] < old_constraints['max']
        ):
            breaking.append(f"Field '{name}' maximum decreased; existing values may be invalid")

        old_values = old_spec.get('allowed_values')
        new_values = new_spec.get('allowed_values')
        if old_values is None and new_values is not None:
            breaking.append(f"Field '{name}': new allowed-values restriction")
        elif old_values is not None and new_values is None:
            if consumer_enum_policy == 'strict':
                breaking.append(f"Field '{name}': values no longer restricted")
        elif old_values is not None and new_values is not None:
            removed = sorted(set(old_values) - set(new_values))
            added = sorted(set(new_values) - set(old_values))
            if removed:
                breaking.append(f"Field '{name}': allowed values {removed} removed")
            if added and consumer_enum_policy == 'strict':
                breaking.append(
                    f"Field '{name}': new values {added} may break strict consumers"
                )

    return breaking`}</CodeBox>
        <Para>
          The example defaults to a strict-enum consumer because the order
          model uses a closed <code>accepted_values</code> test. An enum
          addition may be compatible for extensible consumers, but is not
          universally safe: inspect downstream switches, tests, and published
          contracts before classifying it as additive.
        </Para>
        <Para>
          Removing an enum restriction permits previously unsupported values;
          adding one can reject existing data. The detector flags those changes
          separately. Check real consumers and historical records before release.
        </Para>

        <Output>{`$ python validate_contract_backwards_compatible.py --old v2.2.0.yml --new v2.3.0.yml
Field 'status': new values ['scheduled'] may break strict consumers
PR blocked by strict-enum policy; request consumer review before release.`}</Output>
      </section>

      <Divider />

      {/* ── Part 06 — Quality Monitoring Dashboard ───────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 06 — Monitoring and Alerting" />
        <SectionTitle>Quality Monitoring — The Operational Layer</SectionTitle>

        <Para>
          Tests and contracts catch specific known problems. Quality monitoring
          gives the ongoing operational picture — which tables are healthy,
          which pipelines meet their SLAs, and whether quality is trending
          better or worse over time. Record severity and the publication
          decision separately: a warning is not automatically a failure, and a
          failed assertion does not by itself define whether a consumer-facing
          dataset was held, quarantined, or published as partial.
        </Para>

        <SubSubTitle>One table records every check result, from every tool</SubSubTitle>

        <CodeBox label="monitoring.data_quality_results — dbt, Soda, and custom checks all write here">{`CREATE TABLE monitoring.data_quality_results (
    check_id      UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    run_id        UUID NOT NULL,
    table_name    VARCHAR(200) NOT NULL,
    check_name    VARCHAR(200) NOT NULL,
    check_type    VARCHAR(50)  NOT NULL,   -- 'dbt_test', 'soda', 'custom', 'anomaly'
    status        VARCHAR(10)  NOT NULL,   -- 'pass', 'fail', 'warn'
    severity      VARCHAR(10)  NOT NULL,   -- 'error', 'warn', 'info'; required to interpret a failure
    failure_count BIGINT,
    failure_rate  DECIMAL(6,4),
    message       TEXT,
    checked_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_dq_status_date ON monitoring.data_quality_results (status, checked_at)
    WHERE status IN ('fail', 'warn');`}</CodeBox>

        <SubSubTitle>The three queries that turn raw checks into an operational picture</SubSubTitle>

        <CodeBox label="Daily scorecard, week-over-week trend, and today's failures">{`-- Daily pass rate per table
SELECT table_name, DATE(checked_at) check_date,
    ROUND(SUM(CASE WHEN status='pass' THEN 1 ELSE 0 END)::NUMERIC / COUNT(*) * 100, 1) pass_rate_pct
FROM monitoring.data_quality_results
WHERE checked_at >= CURRENT_DATE - 30 GROUP BY 1, 2 ORDER BY 2 DESC;

-- Is quality improving or degrading week over week?
WITH weekly AS (
    SELECT DATE_TRUNC('week', checked_at) week_start, table_name,
           SUM(CASE WHEN status='fail' THEN 1 ELSE 0 END) failures
    FROM monitoring.data_quality_results WHERE checked_at >= CURRENT_DATE - 90 GROUP BY 1, 2
)
SELECT week_start, table_name, failures,
    failures - LAG(failures) OVER (PARTITION BY table_name ORDER BY week_start) week_over_week_change
FROM weekly ORDER BY week_start DESC;

-- Tables failing right now, worst first
SELECT table_name, check_name, failure_rate, message
FROM monitoring.data_quality_results
WHERE DATE(checked_at) = CURRENT_DATE AND status = 'fail' AND severity = 'error'
ORDER BY failure_rate DESC;`}</CodeBox>

        <Output>{`Illustrative scorecard output:
table_name       check_date   pass_rate_pct
silver_orders    2026-03-17   97.1
silver_customers 2026-03-17   100.0
silver_payments  2026-03-17   84.3   ← worth a look`}</Output>
      </section>

      <Divider />

      {/* ── Part 07 — Building the Quality Pipeline ──────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 07 — Building the Quality Pipeline" />
        <SectionTitle>Putting It Together — The Quality-First Pipeline Architecture</SectionTitle>

        <Para>
          A quality-first pipeline integrates tests at every stage, with a
          quality gate between each layer that blocks downstream work on
          failure — the goal is to make a quality failure visible before
          analysts are affected, not after.
        </Para>

        <SubSubTitle>Bronze and Silver gates</SubSubTitle>

        <CodeBox label="dags/freshcart_morning_pipeline.py — version-pinned freshness and stage-by-stage build gates">{`with DAG('freshcart_morning_pipeline', ...) as dag:

    extract_orders = PythonOperator(task_id='extract_orders', python_callable=run_extraction)

    bronze_quality = BashOperator(
        task_id='bronze_quality_check',
        bash_command='dbt source freshness --select source:bronze.orders',
    )

    dbt_staging = BashOperator(
        task_id='dbt_staging_build_and_tests',
        bash_command='dbt build --select staging.* --store-failures',
    )

    dbt_silver = BashOperator(
        task_id='dbt_silver_build_and_tests',
        bash_command='dbt build --select silver.* --store-failures',
    )`}</CodeBox>
        <Para>
          These dbt commands target Core v1.x. With dbt v2, use{' '}
          <code>dbt freshness --select &quot;source:bronze.orders&quot;</code>.
          Here each <code>dbt build</code> finishes its selected models and
          tests before Airflow advances; the DAG&rsquo;s default successful-task
          dependency is the publication gate. Confirm selector and test
          behavior against the project&rsquo;s installed dbt version.
        </Para>

        <SubSubTitle>A Soda gate, then Gold</SubSubTitle>

        <CodeBox label="Run policy-required Soda checks, then build Gold only after the gate passes">{`def soda_silver_check(**context):
    from soda.scan import Scan
    scan = Scan()
    scan.set_data_source_name('freshcart_snowflake')
    scan.add_sodacl_yaml_file('checks/silver_orders.yml')
    scan.execute()
    write_soda_results_to_monitoring(scan, context['run_id'])
    if scan.has_error_logs():
        raise RuntimeError(f'Soda scan runtime error: {scan.get_error_logs_text()}')
    if scan.has_check_fails():
        raise ValueError(f'Soda quality gate failed: {scan.get_checks_fail_text()}')

silver_quality_gate = PythonOperator(task_id='silver_quality_gate', python_callable=soda_silver_check)
dbt_gold  = BashOperator(task_id='dbt_gold_build_and_tests',
                         bash_command='dbt build --select gold.* --store-failures')`}</CodeBox>

        <SubSubTitle>Reporting, and the full dependency graph</SubSubTitle>

        <CodeBox label="A quality summary posted to Slack, whether the run passed or not">{`def post_pipeline_quality_report(**context):
    result = query_quality_results(date=context['ds'])
    send_slack_message(channel='#data-quality',
        text=f'Pipeline quality: {result.pass_rate}% checks passed. {result.total_failures} failures.')

quality_report = PythonOperator(task_id='quality_report', python_callable=post_pipeline_quality_report,
                                 trigger_rule='all_done')   # runs whether upstream passed or failed

(extract_orders >> bronze_quality >> dbt_staging >> dbt_silver
 >> silver_quality_gate >> dbt_gold >> quality_report)

def fail_dag():
    raise RuntimeError('A required pipeline task failed')

failure_watcher = PythonOperator(
    task_id='failure_watcher', python_callable=fail_dag, trigger_rule='one_failed'
)
[extract_orders, bronze_quality, dbt_staging, dbt_silver,
 silver_quality_gate, dbt_gold] >> failure_watcher`}</CodeBox>
        <Para>
          A successful <code>all_done</code> report must not be the only leaf:
          otherwise it can make the DAG run appear successful despite an upstream
          failure. The separate failing leaf preserves failure status for failed
          required tasks. Define and test how manually skipped tasks, missing
          checks, and reporting failures affect the run in the deployed Airflow
          version; this illustration does not implement those policies.
        </Para>

        <Output>{`Graph view — freshcart_morning_pipeline
extract_orders → bronze_quality → dbt_staging → dbt_silver → silver_quality_gate
              → dbt_gold → quality_report
Slack: "Pipeline quality: 97.1% checks passed. 3 failures."`}</Output>
      </section>

      <Divider />

      {/* ── Publication Decision Ledger ───────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 08 — Publication Decision" />
        <SectionTitle>Turn Check Results into a Reproducible Publication Decision</SectionTitle>

        <Para>
          A test result says whether an assertion passed. It does not decide whether
          a data product may be published. The publication decision should separately
          record the run/version, critical failures, approved exception, owner, and
          whether the result is held, partial, stale, quarantined, or published.
          Store the decision beside the checks, not only in a Slack thread or CI
          log, so an analyst or on-call engineer can reproduce it later.
        </Para>

        <CodeBox label="PostgreSQL — durable publication decision evidence">{`CREATE TABLE monitoring.publication_decision (
  decision_id UUID PRIMARY KEY,
  run_id UUID NOT NULL,
  model_name VARCHAR(200) NOT NULL,
  version_or_commit VARCHAR(200) NOT NULL,
  source_interval_start TIMESTAMPTZ,
  source_interval_end TIMESTAMPTZ,
  decision VARCHAR(20) NOT NULL
    CHECK (decision IN ('published', 'partial', 'held', 'stale', 'quarantined')),
  critical_failures BIGINT NOT NULL,
  warning_failures BIGINT NOT NULL,
  approved_exception_ref VARCHAR(200),
  owner_team VARCHAR(200) NOT NULL,
  decided_at TIMESTAMPTZ NOT NULL,
  evidence_ref VARCHAR(500)
);

-- A held or quarantined result is evidence of a stop, not proof of repair.
-- Partial/stale publication requires a named scope and consumer notification.`}</CodeBox>

        <SubSubTitle>Decision function — conservative, deterministic and auditable</SubSubTitle>
        <CodeBox label="Python — derive one decision from check outcomes">{`from __future__ import annotations
from dataclasses import dataclass

@dataclass(frozen=True)
class CheckOutcome:
    name: str
    severity: str
    status: str

def publication_decision(outcomes: list[CheckOutcome], required_checks: set[str],
                         approved_exception: str | None = None) -> str:
    if not required_checks:
        raise ValueError('At least one required check must be specified')
    names = [o.name for o in outcomes]
    if len(names) != len(set(names)) or not required_checks.issubset(names):
        raise ValueError('Missing or duplicate check outcomes')
    if any(o.severity not in {'error', 'warn', 'info'}
           or o.status not in {'pass', 'fail', 'warn', 'runtime_error'}
           or (o.severity == 'error' and o.status == 'warn')
           for o in outcomes):
        raise ValueError('Unknown or inconsistent check outcome')
    runtime_errors = [o for o in outcomes if o.status == 'runtime_error']
    critical = [o for o in outcomes
                if o.status == 'fail' and o.severity == 'error']
    warnings = [o for o in outcomes
                if o.status in {'fail', 'warn'} and o.severity in {'warn', 'info'}]
    if runtime_errors:
        return 'held'
    if critical and approved_exception:
        return 'partial'
    if critical:
        return 'held'
    if warnings:
        return 'published'
    return 'published'

checks = [
    CheckOutcome('source_freshness', 'error', 'fail'),
    CheckOutcome('silver_unique_key', 'warn', 'warn'),
]
required = {'source_freshness', 'silver_unique_key'}
print(publication_decision(checks, required, approved_exception=None))
print(publication_decision(checks, required, approved_exception='PRIV-2026-044'))`}</CodeBox>

        <Para>
          The function requires a named set of expected checks and rejects missing,
          duplicate, or unknown outcomes instead of treating them as a pass. It is
          illustrative. In a real pipeline, runtime errors and
          source-freshness failures may carry different publication semantics,
          an exception may cover only a named interval, and partial publication
          requires consumer-visible scope. The decision must not be inferred from
          a pass percentage or a dbt test severity alone.
        </Para>

        <SubSubTitle>Independent reconciliation — do not use the same transformation twice</SubSubTitle>
        <CodeBox label="PostgreSQL — source-to-gold reconciliation with missing and mismatched keys">{`WITH source_keys AS (
  SELECT order_id, SUM(order_amount) AS source_amount
  FROM bronze.orders
  WHERE settled_at >= DATE '2026-03-17'
    AND settled_at <  DATE '2026-03-18'
  GROUP BY order_id
),
gold_keys AS (
  SELECT order_id, SUM(order_amount) AS gold_amount
  FROM gold.daily_orders
  WHERE business_date = DATE '2026-03-17'
  GROUP BY order_id
),
comparison AS (
  SELECT s.order_id,
         s.source_amount,
         g.gold_amount,
         CASE
           WHEN g.order_id IS NULL THEN 'missing_in_gold'
           WHEN s.source_amount IS DISTINCT FROM g.gold_amount THEN 'mismatched'
           ELSE 'matched'
         END AS reconciliation_status
  FROM source_keys s
  LEFT JOIN gold_keys g USING (order_id)
  UNION ALL
  SELECT g.order_id,
         NULL::NUMERIC AS source_amount,
         g.gold_amount,
         'missing_in_source' AS reconciliation_status
  FROM gold_keys g
  LEFT JOIN source_keys s USING (order_id)
  WHERE s.order_id IS NULL
)
SELECT reconciliation_status, COUNT(*) AS keys, SUM(source_amount) AS source_amount,
       SUM(gold_amount) AS gold_amount
FROM comparison
GROUP BY reconciliation_status
ORDER BY reconciliation_status;`}</CodeBox>

        <Para>
          Reconcile by the declared grain, population, currency and time window.
          A perfect row count does not prove exact agreement, and exact totals do
          not prove that keys are complete or that the source classification is
          correct. Publish only after the owner has accounted for missing,
          mismatched and late-correction rows.
        </Para>
      </section>

      <Divider />

      <section style={{ marginBottom: 64 }} data-toc-kind="prep">
        <SectionTag text="// Interview Prep" />
        <SectionTitle>5 Data Quality Interview Questions With Complete Answers</SectionTitle>
        {[
          {
            q: 'How do you decide where to put a data-quality check?',
            a: 'Choose a boundary where the result can trigger an action: reject or preserve at source, quarantine or hold at staging, reconcile at serving, or notify a consumer when a data product is stale or partial. The same check at several layers may add cost but duplicate coverage can be useful if it validates a distinct invariant or independent source.',
          },
          {
            q: 'Does a dbt test failure always mean the pipeline should stop?',
            a: 'No. dbt severity and orchestration policy are separate. A critical invariant with a clear downstream harm may hold publication; a warning may publish with a visible owner and follow-up; an approved partial exception can cover a named population or interval. Runtime errors and assertion failures also need different handling.',
          },
          {
            q: 'How do you validate an anomaly alert?',
            a: 'Start with expected intervals and like-for-like history. Verify source completeness, timezone, missing scheduled slots, backfills and late data before attributing a volume deviation to corruption. An anomaly is evidence for investigation, not an immediate proof of defect.',
          },
          {
            q: 'How is data accuracy different from validity?',
            a: 'Validity asks whether values satisfy format, range and domain rules. Accuracy asks whether a valid value represents the real-world fact. An order amount can be positive and correctly formatted but wrong because it uses the wrong event, currency, adjustment or source. Accuracy often requires independent reconciliation or a trusted source.',
          },
          {
            q: 'What evidence do you need before publishing after a quality incident?',
            a: 'Record the root cause, affected interval and population, source evidence, repair and retry state, exact reconciliation differences, late/correction handling, owner approval and a consumer notification. Reprocess only with idempotent boundaries and close the decision only after the repaired interval is verified.',
          },
        ].map((item, i) => (
          <div key={i} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: '18px 20px', marginBottom: 14 }}>
            <div style={{ fontSize: 14, fontWeight: 800, color: 'var(--text)', marginBottom: 8 }}>{item.q}</div>
            <Para>{item.a}</Para>
          </div>
        ))}
      </section>

      <Divider />

      {/* ── Part 08 — Misconceptions ──────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="myth">
        <SectionTag text="// Part 08 — Misconceptions" />
        <SectionTitle>Five Misconceptions About Data Quality</SectionTitle>

        {[
          {
            wrong: '"dbt tests and anomaly detection cover the same ground, so one is enough"',
            right: 'They address different evidence: Part 02 checks explicit invariants such as not_null and accepted_values; Part 03 compares observed metrics with a baseline. An anomaly is a deviation worth investigating, not proof of bad data, and a rule can still be wrong or incomplete. Combine both with a documented response policy.',
          },
          {
            wrong: '"A data contract is just documentation of the schema — it doesn\'t actually prevent anything"',
            right: 'A contract only influences a change when its checks and ownership are part of the producer-consumer workflow. Part 05 shows a compatibility check that a producer can require in CI; the strict-enum policy blocks the scenario\'s new status until consumers review it. A document without enforcement or an agreed response does not itself prevent a deployment.',
          },
          {
            wrong: '"Testing your expectation suite isn\'t necessary — the checks are obviously correct"',
            right: 'An expectation suite is code, and code has bugs — this lesson\'s Error Library has a real example where ExpectTableRowCountToBeBetween(min_value=0, ...) let a completely empty file pass validation because zero technically satisfies "at least 0 rows." Test the test suite itself against edge cases before trusting it in production.',
          },
          {
            wrong: '"More quality checks is always better, regardless of where you put them"',
            right: 'Choose checks where their result can change a decision. Early validation can limit propagation, but duplicate checks add cost and noise when they do not protect a distinct boundary. Preserve source evidence, define which failures quarantine or block publication, and keep downstream reconciliation where it adds independent evidence.',
          },
          {
            wrong: '"A rolling 7-day average is a safe, generic default for row-count anomaly detection"',
            right: 'It can mix different weekdays, hide a missing scheduled interval, or compare unlike periods. This lesson\'s query builds an expected calendar and compares four matching weekdays; choose the baseline and window for the source cadence, timezone, seasonality, and expected late-data behavior.',
          },
        ].map((item, i) => (
          <div key={i} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '20px 24px', marginBottom: 16 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--red)', marginBottom: 8, fontFamily: 'var(--font-mono)' }}>
              ✕ &quot;{item.wrong}&quot;
            </div>
            <div style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.7 }}>{item.right}</div>
          </div>
        ))}
      </section>

      <Divider />

      {/* ── Part 09 — Real World ──────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="story">
        <SectionTag text="// Part 09 — Real World" />
        <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 12, fontFamily: 'var(--font-mono)' }}>
          💼 What This Looks Like at Work
        </div>
        <SectionTitle>A Source System Silently Changes an Enum — Catching It at the Contract Boundary</SectionTitle>

        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: '24px 28px', marginBottom: 24 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--accent)', background: 'rgba(0,230,118,0.1)', border: '1px solid rgba(0,230,118,0.2)', borderRadius: 6, padding: '4px 10px', fontFamily: 'var(--font-mono)', display: 'inline-block', marginBottom: 20, letterSpacing: '.1em', textTransform: 'uppercase' }}>
            Fictional modeled scenario — FreshCart · Orders team adds a status without notice
          </div>

          <Para>
            This fictional scenario assumes the orders application deployed a
            new <code>scheduled</code> status at 18:00 UTC on Friday, March 13,
            2026, without notifying data engineering. The ingestion contract
            runs hourly and preserves the raw payload
            in Bronze. A validation route copies rows that violate the strict
            status policy into quarantine, while the staging relation retains
            the evidence needed for dbt&rsquo;s <code>accepted_values</code>
            test. That test fails and the staging gate holds Silver/Gold
            publication. The first scheduled run at 19:00 UTC quarantines
            12,847 rows. The team does
            not review the alert
            until Sunday at 17:00 UTC; across the 47 hourly runs, 598,234
            distinct rows have accumulated in quarantine. The finance
            dashboard has no pre-order revenue for at least 47 hours before
            alert review. The counts, disjoint batches, idempotent retry
            behavior, and dollar impact below are modeled assumptions, not data
            from a real company; repair time extends the reporting gap.
          </Para>

          <CodeBox label="Diagnosis — from the monitoring table to the modeled impact">{`-- STEP 1: count failed staging tests and the rows they report
SELECT COUNT(DISTINCT run_id) AS failed_runs,
       SUM(failure_count) AS failed_rows
FROM monitoring.data_quality_results
WHERE table_name = 'stg_orders'
  AND check_name = 'accepted_values_stg_orders_status'
  AND status = 'fail'
  AND checked_at >= TIMESTAMPTZ '2026-03-13 18:00:00+00';
-- modeled output: 47 runs; 598,234 failing rows across disjoint batches

-- STEP 2: confirm the root cause
SELECT DISTINCT status FROM bronze.orders
WHERE _bronze_ingested_at >= TIMESTAMPTZ '2026-03-13 18:00:00+00';
-- placed, confirmed, delivering, delivered, cancelled, scheduled ← new

-- STEP 3: quantify impact
SELECT SUM(order_amount) FROM bronze.orders WHERE status = 'scheduled';
-- modeled estimate: $4.82 million not yet represented in Silver/Gold`}</CodeBox>

          <CodeBox label="Fix and reprocess">{`# a) Review the new business state with source and consumer owners.
# b) Update the contract and dbt accepted_values only after that review.
# c) Keep the producer compatibility check and notice record in CI.
# d) Replay quarantine idempotently from preserved Bronze evidence.
$ python dlq_reprocess.py --pipeline orders_incremental --start-date 2026-03-13 --force-reload`}</CodeBox>

          <Output>{`Fictional modeled output:
DLQ reprocessing complete: attempted=598234 reprocessed=598234 failed=0

SELECT COUNT(*) FROM silver.orders WHERE status = 'scheduled';
-- 598,234 ← all reprocessed correctly`}</Output>

          <Para>
            Modeled impact at alert review: data had been missing from
            Silver/Gold for 47 hours, leaving an estimated $4.82 million
            unrepresented in the dashboard. The reporting gap remains until
            the approved repair and replay complete. The
            test records the unsupported status, but does not route data to a
            DLQ by itself; the separate validation route and publication gate
            own those actions. A contract existed but was not enforced by the
            producer&rsquo;s deployment CI. The remediation adds an
            owner-reviewed 30-day notice for strict enum changes and makes
            strict-enum compatibility a required check. The seven-day additive
            notice applies only to consumer-approved extensible changes. A
            configured volume monitor can add a separate
            signal, but the explicit contract check remains the deterministic
            control for this known class of change.
          </Para>
        </div>
      </section>

      <Divider />

      {/* ── Part 10 — Interview Prep ──────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="prep">
        <SectionTag text="// Part 10 — Interview Prep" />
        <SectionTitle>5 Interview Questions — With Complete Answers</SectionTitle>

        {[
          {
            q: 'Q1. What are the six dimensions of data quality and how does each manifest in a data pipeline?',
            a: `The six dimensions of data quality are completeness, accuracy, consistency, timeliness, uniqueness, and validity. Each manifests as a specific class of pipeline problem.

Completeness addresses whether all expected records are present and required fields are populated. In a pipeline, this is a row count check (did we receive the expected number of orders today?) and a NOT NULL check on required fields. A Silver table with 30% fewer rows than yesterday is a completeness problem.

Accuracy addresses whether values correctly represent the real-world state they describe. This is harder to test automatically and often requires cross-system reconciliation — does the order_amount in Silver match the payment_amount in the payments system for the same order? Accuracy problems are often caused by transformation bugs.

Consistency addresses whether the same facts have the same representation across systems and time. Referential integrity is a consistency test — does every customer_id in fct_orders have a corresponding row in dim_customer? Schema consistency — do column types match across environments — is another.

Timeliness addresses whether data is available when expected. dbt freshness checks (the v1.x source command is \`dbt source freshness\`; v2 uses \`dbt freshness\`) can measure configured source thresholds. A pipeline that was supposed to load data by 6 AM but has not updated since 2 AM has a timeliness problem.

Uniqueness asks whether a declared key is unique at the table grain. The dbt unique test checks that invariant; event tables may legitimately repeat an entity ID when each row represents a different event.

Validity addresses whether values conform to expected format, range, and domain rules. The accepted_values test catches invalid enum values. Range checks catch negative amounts. Pattern matching catches malformed identifiers. Referential integrity catches orphaned foreign keys.

In a well-designed pipeline: selected dbt tests can check completeness, uniqueness, and validity invariants. Anomaly monitoring can surface completeness trends and distribution shifts for investigation. Cross-system reconciliation tests provide evidence about accuracy and consistency. Configured source freshness monitoring covers timeliness.`,
          },
          {
            q: 'Q2. How do you structure dbt tests across the Bronze, Silver, and Gold layers? What tests belong where?',
            a: `The testing strategy differs by layer based on what each layer guarantees and what a failure at that layer means for downstream consumers.

At the source/Bronze boundary, tests focus on expected schema, source freshness and capture evidence. The lesson's illustrative daily-source thresholds are a warning at 25 hours and an error at 49 hours; choose thresholds from the source cadence and business objective. Schema checks verify that required columns exist before staging tries to reference them. Keep source capture and consumer publication as separate decisions.

At the staging layer (stg_ models), tests enforce basic validity. not_null on a required key catches records that cannot be meaningfully processed. accepted_values on a deliberately closed categorical domain catches unexpected statuses before they propagate. Configure severity and the actual publication gate separately; an error result is useful only when orchestration responds to it.

At the Silver layer, the full suite runs. Test not_null and unique only on keys that define the documented grain. Referential integrity — relationships tests — verify that foreign keys in fact tables exist in their referenced dimension tables; whether an orphan is an error or warning depends on late-arrival handling and the consumer contract. Add value ranges, source-to-model reconciliation and freshness checks where they cover distinct risks. A configured orchestration gate can hold Gold when a critical invariant fails.

At the Gold layer, tests focus on aggregate reconciliation. The sum of order_amount in Gold daily revenue should equal the sum from Silver for the same period, population, currency and filter. Volume monitors compare like-for-like expected windows and record their history. These controls can catch transformation and publication defects that lower-layer tests do not establish. Define a final publication decision for the intended consumers.

The principle is: validate early enough to limit propagation, make failures visible to an owner, and define an explicit publication response. There is no universal cost multiplier for detecting a defect at one layer rather than another; impact depends on the data, recovery path, and decisions made from it.`,
          },
          {
            q: 'Q3. What is a data contract and how does it help with data quality?',
            a: `A data contract is a formal, versioned agreement between a data producer — the team that owns a source system or API — and a data consumer — the data engineering team that ingests it. It specifies what data will be provided, in what schema, with what quality guarantees, and on what schedule. At ingestion, a violation may be rejected, quarantined, or flagged according to the agreed policy; preserve received evidence where retention and privacy rules permit.

The key insight is that data contracts make producer-consumer expectations explicit and give both teams a place to coordinate changes. Without enforcement, the data engineering team may discover a new status only after records fail a downstream test. With a required producer-side CI check, a compatibility review can flag a removed field, a new required field, a type change, or a new enum value that violates a strict consumer policy. Whether the source team can deploy is an organizational control, not an automatic property of storing YAML in Git.

A data contract typically defines the schema with field names, types, and constraints; quality commitments such as null rates, row count ranges, and freshness guarantees; SLA commitments for delivery schedule and latency; and change management rules specifying how much notice is required for breaking versus additive changes.

Contracts are valuable at the producer-consumer boundary, where an agreed check can prevent or contain propagation. There is no universal per-record cost for handling a violation at ingestion versus after it reaches a dashboard; investigate the affected population, recovery path, and decisions made from the data.

In practice, contracts are YAML files in a Git repository. A CI pipeline runs a breaking-change detector when contracts are modified. Source teams must get a contract change approved by data engineering before deploying a schema change to production.`,
          },
          {
            q: 'Q4. Describe the difference between rule-based quality checks and anomaly detection. When would you use each?',
            a: `Rule-based quality checks test explicit constraints — not_null, accepted_values, minimum and maximum values, referential integrity. Given the same data and execution semantics, a test reports whether those conditions hold. A poor grain, stale reference table, or incorrect business assumption can still make a test misleading.

Anomaly detection identifies deviations from a chosen historical or modeled baseline — for example, a material volume drop, a changed amount distribution, or a rising null rate. A deviation may indicate a defect, but it can also reflect seasonality, a promotion, a source correction, or a genuine change in demand. The baseline, history window, and decision threshold need context.

The two approaches are complementary. Explicit tests cover known invariants; anomaly monitors can surface patterns not represented by those assertions. Neither one proves overall data correctness.

Use rule-based tests for: schema validation (primary keys, not_null, accepted_values, referential integrity), business constraints that are always true regardless of volume, and quality gates that must block downstream processing on failure. These run in dbt as part of the build pipeline.

Use anomaly detection for: monitoring metrics with a meaningful baseline, surfacing changes for investigation, and providing an additional signal before a consumer reports a problem. Schedule and review these monitors alongside explicit tests; package defaults do not guarantee coverage of every table or failure mode.

The practical setup depends on the product: select dbt tests for documented invariants, then add volume, freshness, distribution, or null-rate monitors where the metric has an appropriate baseline and a named response owner. This combination can expose both anticipated violations and unanticipated shifts without treating every alert as proof of corruption.`,
          },
          {
            q: 'Q5. A data quality incident occurs: a Gold metric has been wrong for 3 days. Walk me through how you would investigate and fix it.',
            a: `This is a structured investigation that uses the monitoring infrastructure to isolate the problem layer, the pipeline to determine the cause, and the reprocessing pipeline to fix it.

The first step is to quantify the impact. How wrong is the metric, for how many days, and what decisions may have been made on wrong data? This determines urgency and whether stakeholders need to be notified immediately. Query the monitoring table to see when the quality checks for the affected Gold model last passed versus failed.

The second step is layer isolation. Reconcile Gold and Silver using the intended grain, filters, currency and period. A match narrows the investigation but does not prove that the shared logic or business definition is correct. A difference may be an expected transformation, late data, a filter mismatch, or a defect; investigate the lineage and contract before assigning a cause.

The third step is tracing through the layers. If Silver has the problem: reconcile Bronze and Silver by the same source window and business key. A count difference can mean expected filtering, late data, duplicates, or rejected records; compare source manifests, transformation predicates, quarantine reason codes, and run metadata before deciding which. Matching row counts do not prove matching contents.

The fourth step is root cause identification. Common causes: a new enum value from the source that was rejected by accepted_values (check DLQ), a source schema change that caused a type error (check Bronze vs staging model), a dbt model bug introduced in a recent deployment (check dbt model commit history for changes in the past 3 days), or an upstream data issue in the source system.

The fifth step is fixing and reprocessing. Fix the root cause in code, then reprocess the affected date range from the earliest correct layer. If Bronze has correct data, reprocess Silver from Bronze for the 3 affected days, then rebuild Gold. If Bronze has wrong data, re-extract from source for those days. Run dbt tests after reprocessing to verify the fix. Notify stakeholders with a post-incident summary: what was wrong, why, how long, what was done, and what prevents recurrence.`,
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
            q: 'Writing a row-count or NULL check but never testing the check itself against an empty or malformed input',
            a: 'This lesson\'s Error Library has a real ExpectTableRowCountToBeBetween(min_value=0, ...) that let a completely empty file pass, because zero technically satisfies "at least zero rows." A quality check is code and needs its own test cases — an empty file, an all-null file, a file with one row — before it can be trusted.',
          },
          {
            q: 'Setting every dbt test to severity: error without considering whether that\'s actually correct',
            a: 'A relationships test between orders and customers may encounter legitimate late-arriving parents, but a warning is not automatically right either: define the grace period, accepted orphan behavior, and owner response. Part 02 shows a warn severity for illustration. Configure the dbt test severity and the orchestration publication gate as separate, explicit policies.',
          },
          {
            q: 'Building a data contract and never actually enforcing it in the producer\'s CI',
            a: 'A contract that only the consumer reads is documentation, not enforcement — see this lesson\'s Misconceptions. Part 05\'s is_breaking_change() only prevents incidents like the Real World scenario if it runs as a required CI check in the SOURCE team\'s own pipeline, blocking their merge, not just informing data engineering after the fact.',
          },
          {
            q: 'Treating anomaly detection alerts with the same urgency as dbt test failures',
            a: 'An anomaly is a statistical deviation, not a confirmed violation — a real but unusual spike in orders (a flash sale) will trip a Z-score check without being a data problem at all. Anomaly alerts deserve investigation, not automatic pipeline aborts the way a failed not_null test does.',
          },
          {
            q: 'Adding quality checks only at Gold because "that\'s what the dashboards read from"',
            a: 'Earlier validation can reduce how far a defect propagates, but a check is useful only where its result is actionable and its semantics are valid. Keep source evidence, validate transformation boundaries, reconcile published measures, and define the gate that protects each consumer rather than assuming every check belongs at the earliest possible layer.',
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
            error: `dbt test passes for months then suddenly fails on unique(order_id) with 47,293 duplicate rows — no code changed`,
            cause: 'The source system had a silent bug that caused order_id to be reassigned when orders were cancelled and re-placed. The same order_id was used for two different orders. The dbt unique test only runs after data is loaded — the duplicates were in Silver before anyone noticed. The test caught them, but after 47,293 duplicate rows already existed.',
            fix: 'Preserve the original rows and hold or quarantine the affected keys. Reconcile with the source team to distinguish legitimate versions, duplicate delivery, and two distinct orders sharing an identifier; blindly keeping the latest row can discard a real order. After agreeing on a stable identity and repair policy, rebuild and reconcile the affected interval. Monitor for conflicting identity evidence and test uniqueness at the documented grain. Report confirmed key reuse to the source owner.',
          },
          {
            error: `dbt source freshness check reports 13 hours old — but the Bronze load completed 2 hours ago`,
            cause: 'The source freshness check uses loaded_at_field = \'_bronze_date\', a DATE that records a day but not the actual load time. At 13:00, the date may be interpreted as midnight and appear 13 hours old even though the latest load completed at 11:00. That field cannot distinguish two loads on the same day.',
            fix: 'Use a timestamp field such as \'_bronze_ingested_at\' when the source cadence or objective requires intraday freshness, and choose warn/error thresholds from the schedule and service objective. A date field can be appropriate for a genuinely daily contract, but it does not provide intraday load precision.',
          },
          {
            error: `Great Expectations validation always passes even when the actual data is clearly wrong — validation returns success: true for files with 0 rows`,
            cause: 'The expectation suite includes ExpectTableRowCountToBeBetween(min_value=0, max_value=500000). With min_value=0, an empty file passes the row count check. No NOT NULL expectations were added — an empty DataFrame has no null values because it has no rows. The suite was configured for the happy path and never tested against edge cases.',
            fix: 'Set min_value to a realistic, source-specific positive threshold with ExpectTableRowCountToBeBetween(min_value=1, max_value=500000), and test the expectation against an empty DataFrame. Add explicit required-column and null expectations as appropriate. Test the suite against edge cases before deploying: an empty file, a file with one row, and a file with all nulls. The test suite itself must be tested — otherwise it provides false confidence.',
          },
          {
            error: `dbt accepted_values fails on staging after the source adds 'refunded' status — but the test was passing before the change`,
            cause: 'The source system added a new order status without the consumer review required by its contract. Under a strict accepted_values policy, the staging test correctly reports the new value; the test does not itself quarantine records or define how long publication should be held.',
            fix: 'Review the meaning of \'refunded\' with source and consumer owners, then update the contract and accepted_values only if the new value is approved. Preserve the Bronze evidence, route affected rows through the agreed quarantine process, and replay them idempotently after the compatible change is deployed. Require the producer CI check so future changes are reviewed before release.',
          },
          {
            error: `Row count anomaly detection fires false positives on a recurring weekday`,
            cause: 'A baseline that mixes weekdays with lower-volume weekend dates can make a normal weekday look unusual. Whether it crosses an alert threshold depends on the history window, seasonal pattern, sample size and chosen threshold.',
            fix: 'Compare to the same day of week rather than a mixed rolling window. For example, compare Monday with the previous four Mondays, include zero-volume expected intervals, and verify that the history has enough comparable observations. Treat thresholds as project-specific and confirm how the selected monitor handles seasonality; do not assume a tool automatically models every calendar pattern.',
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

      <DEWorkshop title="Test the data product's contract"
        objective="Combine row rules, relationship checks and reconciliation into a publication decision."
        prerequisites="SQL keys, Python validation and the difference between event and entity grain.">
        <p>A non-null test alone cannot tell whether a delivery is complete. Write checks at three levels: valid individual rows, valid relationships between rows, and agreement with an independent source or expected interval. Give each check an owner and a failure action.</p>
        <WorkshopCode language="python" expectedOutput={"valid=2 invalid=1\nconservation=True\nunique_business_keys=False\npublish=False"}>{`rows = [{"id": 7, "amount": 100}, {"id": 7, "amount": 100},
        {"id": 8, "amount": None}]
valid = [r for r in rows if type(r["amount"]) is int]
invalid = [r for r in rows if type(r["amount"]) is not int]
unique = len({r["id"] for r in valid}) == len(valid)
print(f"valid={len(valid)} invalid={len(invalid)}")
print(f"conservation={len(rows) == len(valid) + len(invalid)}")
print(f"unique_business_keys={unique}")
print(f"publish={unique and not invalid}")`}</WorkshopCode>
        <p>The example blocks publication because this contract requires unique business keys and no invalid amounts. Another dataset may permit duplicates at event grain. Write the contract before selecting tests; applying a uniqueness rule at the wrong grain discards legitimate business events.</p>
        <p>Now add an independent source manifest: it promises two priority orders and two standard orders. The delivery below contains valid, unique rows, but one standard order is missing. Do not let a passing global row check hide a cohort-level gap.</p>
        <WorkshopCode language="python" expectedOutput={"accepted=3 quarantined=0 conservation=True\nunique_business_keys=True\npriority=2 standard=1\ncohort_complete=False manifest_complete=False\npublish=False"}>{`rows = [
    {"id": 21, "amount": 100, "cohort": "priority"},
    {"id": 22, "amount": 200, "cohort": "priority"},
    {"id": 23, "amount": 300, "cohort": "standard"},
]
expected_by_cohort = {"priority": 2, "standard": 2}
observed_by_cohort = {}
for row in rows:
    cohort = row["cohort"]
    observed_by_cohort[cohort] = observed_by_cohort.get(cohort, 0) + 1

def valid_amount(row):
    return type(row["amount"]) is int and row["amount"] >= 0

valid = [r for r in rows if valid_amount(r)]
invalid = [r for r in rows if not valid_amount(r)]
unique = len({r["id"] for r in valid}) == len(valid)
conservation = len(rows) == len(valid) + len(invalid)
cohort_complete = all(
    observed_by_cohort.get(cohort, 0) == expected
    for cohort, expected in expected_by_cohort.items()
)
manifest_complete = len(rows) == sum(expected_by_cohort.values()) and cohort_complete
publish = not invalid and unique and conservation and manifest_complete

print(f"accepted={len(valid)} quarantined={len(invalid)} conservation={conservation}")
print(f"unique_business_keys={unique}")
print(f"priority={observed_by_cohort['priority']} standard={observed_by_cohort['standard']}")
print(f"cohort_complete={cohort_complete} manifest_complete={manifest_complete}")
print(f"publish={publish}")`}</WorkshopCode>
        <h3>Practice: design a schema change</h3>
        <p>A producer adds a new status value. The data type remains text, so schema validation passes. List the semantic checks and release coordination needed before consumers receive the new value.</p>
        <WorkshopAnswer>
          <p>Check accepted-value semantics, downstream CASE expressions, metric inclusion/exclusion and business-owner approval. Version the contract and test old/new producer-consumer combinations. A new enum can be structurally compatible but semantically breaking. Emit rejection counts by source and reason, and reconcile quarantined records after the agreed repair.</p>
          <p>Assessment: include freshness, missing-source detection, relationship completeness and independent financial reconciliation. Passing tests establishes only the properties those tests actually cover.</p>
        </WorkshopAnswer>
        <p>Continue with <a href="/learn/data-engineering/data-contracts-schema-evolution">observing the contract in production</a>.</p>
      </DEWorkshop>

      <section style={{ marginBottom: 48 }} data-toc-kind="plain">
        <SectionTag text="// Official References" />
        <SectionTitle>Official Documentation and Version Notes</SectionTitle>
        <Para>
          Product APIs and configuration change. The examples above identify
          the dbt Core, GX Core, and Soda Core versions they target; confirm the
          installed adapter, package, and deployment versions before copying
          commands into a production pipeline.
        </Para>
        <ul style={{ color: 'var(--muted)', fontSize: 13, lineHeight: 1.9, paddingLeft: 22 }}>
          <li>
            dbt: <a href="https://docs.getdbt.com/reference/resource-properties/data-tests">data tests</a>,{' '}
            <a href="https://docs.getdbt.com/reference/resource-configs/freshness">freshness configuration</a>, and{' '}
            <a href="https://docs.getdbt.com/reference/commands/source">source freshness commands across versions</a>.
          </li>
          <li>
            dbt-utils: <a href="https://github.com/dbt-labs/dbt-utils#generic-tests">generic test package documentation</a>.
          </li>
          <li>
            Great Expectations GX Core 1.25.0: <a href="https://docs.greatexpectations.io/docs/core/connect_to_data/dataframes/">connect to DataFrames</a> and{' '}
            <a href="https://docs.greatexpectations.io/docs/core/define_expectations/test_an_expectation/">test an expectation</a>.
          </li>
          <li>
            Soda Core v3: <a href="https://github.com/canonical/soda-core-v3/blob/v3/docs/programmatic.md">programmatic scans and scan results</a>.
          </li>
          <li>
            Elementary: <a href="https://docs.elementary-data.com/tutorial/adding-elementary-tests">adding anomaly and data tests</a>.
          </li>
          <li>
            Runtime details: Python <a href="https://docs.python.org/3/library/statistics.html#statistics.stdev">sample standard deviation</a> and PostgreSQL{' '}
            <a href="https://www.postgresql.org/docs/current/functions-srf.html">set-returning functions</a>.
          </li>
          <li>
            Airflow: <a href="https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dag-run.html">DAG run status and leaf tasks</a>.
          </li>
        </ul>
      </section>

      <KeyTakeaways items={[
        'Data quality is an engineering concern, not a monitoring-only problem. Place checks where they can inform a decision, retain source evidence under the applicable policy, and define recovery and publication actions. Early validation can limit propagation, but there is no universal cost multiplier between pipeline layers.',
        'The six dimensions: Completeness (expected population and required fields for a defined interval), Accuracy (agreement with trusted evidence), Consistency (related representations agree at matching keys, grain and time), Timeliness (available against the agreed objective), Uniqueness (key is unique at declared table grain), and Validity (values conform to documented formats, ranges and domains).',
        'dbt provides four generic tests: not_null, unique, accepted_values, and relationships. They test only the invariants they encode. Add dbt-utils for package tests such as accepted_range and recency, versioning the package syntax. Generic tests run when selected by the command/build; a failing test blocks publication only when the orchestrator and severity policy make it a gate. Store failures for investigation using the configured adapter/project relation.',
        'Testing by layer: source/Bronze checks capture evidence, schema and freshness; staging checks parseability and required fields; Silver checks grain-aware keys, relationships and reconciliation; Gold checks consumer-facing metric definitions, completeness and independent totals. Set severity from risk, then explicitly configure whether each result warns, quarantines, holds publication, or permits an approved partial output.',
        'Anomaly monitors compare measured patterns with a chosen baseline; they surface deviations, not proven defects. Build expected intervals so missing data is visible, compare like-for-like periods when seasonality matters, require enough history, and review alerts against business context. Use explicit tests for known invariants and anomaly monitors as complementary evidence.',
        'Great Expectations GX Core 1.25.0 can validate a pandas DataFrame through a pandas Data Source, Data Asset, whole-DataFrame Batch Definition and batch.validate expectation workflow. Make the failed-validation path explicit; preserve evidence and route/quarantine by policy. Test the suite itself with empty, all-null and representative invalid inputs.',
        'Soda Core v3 provides YAML SodaCL checks and a Python Scan API. Check both runtime errors and failed checks: has_error_logs() alone does not detect check failures. Wire the selected failure policy into orchestration before downstream publication; record warnings and apply a separate escalation policy.',
        'Data contracts document producer-consumer schema, quality, latency and change expectations. They do not enforce themselves: use required CI and runtime checks, retain received evidence where permitted, and agree whether violations are rejected, quarantined, or flagged. Assign owners and a replay/reconciliation process.',
        'Compatibility depends on consumers. Removing fields, adding required fields, changing types, tightening constraints or removing enum values may break consumers. Adding an enum value may also break a strict accepted_values consumer even when the schema shape is unchanged; make strict versus extensible enum policy explicit and review actual downstream behavior.',
        'The monitoring schema records check identity, run, table, status, severity, failures, timestamps and message. Use it for scorecards, trend analysis, service-objective review and incident reconstruction, while recording the publication/quarantine decision separately from the assertion result.',
      ]} />


      {/* ── Next Module CTA ──────────────────────────────────────────────── */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '24px', marginTop: 40 }}>
        <p style={{ fontSize: 10, color: 'var(--muted)', letterSpacing: '.12em', textTransform: 'uppercase', fontFamily: 'var(--font-mono)', fontWeight: 700, margin: '0 0 10px' }}>
          What comes next
        </p>
        <p style={{ fontSize: 15, color: 'var(--text)', lineHeight: 1.85, margin: '0 0 20px' }}>
          Lesson 41 covers data contracts and schema evolution — making producer-consumer expectations explicit and rolling out compatible changes safely.
        </p>
        <Link href="/learn/data-engineering/data-contracts-schema-evolution" style={{ background: '#00e676', color: '#000', padding: '11px 24px', borderRadius: 7, fontWeight: 700, fontSize: 13, textDecoration: 'none', display: 'inline-block' }}>Lesson 41 → Data Contracts and Schema Evolution</Link>
      </div>
    </LearnLayout>
  )
}
