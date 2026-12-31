import type { Metadata } from 'next'
import { LearnLayout } from '@/components/content/LearnLayout'
import Link from 'next/link'
import { Callout } from '@/components/content/Callout'
import { KeyTakeaways } from '@/components/content/KeyTakeaways'
import { DEWorkshop, WorkshopCode, WorkshopAnswer } from '@/components/content/DEWorkshop'

export const metadata: Metadata = {
  title: 'Data Observability — Freshness, SLOs, Logs, Metrics, and Alerting | Chaduvuko',
  description:
    'Measure consumer-visible freshness and completeness, define service objectives, instrument pipeline logs, metrics and traces, detect missing intervals, and operate actionable alerts and recovery workflows.',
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

export default function MonitoringObservabilityModule() {
  return (
    <LearnLayout
      title="Data Observability — Freshness, SLOs, Logs, Metrics, and Alerting"
      description="Measure consumer-visible freshness and completeness, define service objectives, instrument pipeline logs, metrics and traces, detect missing intervals, and operate actionable alerts and recovery workflows."
      section="Data Engineering — Lesson 42"
      readTime="75 min"
    >

      {/* ── Part 01 — Monitoring vs Observability ─────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 01 — Monitoring vs Observability" />
        <SectionTitle>Monitoring vs Observability — What the Distinction Actually Means</SectionTitle>

        <Para>
          Monitoring asks a predefined set of questions about a system: is this
          pipeline running? Did it finish on time? Are there errors? Monitoring
          works well for known failure modes — you define the metric, you define
          the threshold, and you get an alert when the threshold is crossed.
        </Para>

        <Para>
          Observability is the ability to investigate a system's internal state
          from the telemetry it emits, including questions not anticipated by a
          fixed alert. It is not a promise that any question can be answered:
          missing instrumentation, sampling, retention, access controls, and
          data quality constrain what evidence is available. This module builds
          both planned monitoring and investigative signals around the fictional
          FreshCart Silver orders pipeline.
        </Para>

        <HighlightBox>
          <div style={{ fontSize: 14, fontWeight: 800, color: 'var(--text)', fontFamily: 'var(--font-display)', marginBottom: 16 }}>
            The three signals of observability — metrics, logs, and traces
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
            {[
              { signal: 'Metrics', color: '#00e676', def: 'Numeric measurements aggregated over time. Row counts, latency distributions, error rates, and queue depth. Keep label values bounded.', tools: 'Prometheus, Datadog, CloudWatch, Grafana', pipeline_use: 'Expected intervals published, run duration, rejection counts, DLQ depth, and consumer freshness.' },
              { signal: 'Logs', color: '#7b61ff', def: 'Discrete events with context: what happened, when, where, and under which run or attempt. Structured fields support queries; protect sensitive values.', tools: 'CloudWatch Logs, Elasticsearch/Kibana, Datadog Logs, Loki', pipeline_use: 'Run transitions, validation summaries, retry attempts, and bounded rejection reasons.' },
              { signal: 'Traces', color: '#f97316', def: 'Parent/child spans for a logical operation across instrumented process boundaries. Sampling and span scope should fit the batch workload.', tools: 'OpenTelemetry, Jaeger, Zipkin, AWS X-Ray, Datadog APM', pipeline_use: 'Following an orchestration run through extraction, transformation, validation, and publication without creating an unbounded span per row.' },
            ].map((item) => (
              <div key={item.signal} style={{ background: 'var(--bg2)', border: `1px solid ${item.color}30`, borderTop: `3px solid ${item.color}`, borderRadius: 10, padding: '16px 18px' }}>
                <div style={{ fontSize: 14, fontWeight: 800, color: item.color, fontFamily: 'var(--font-display)', marginBottom: 6 }}>{item.signal}</div>
                <div style={{ fontSize: 12, color: 'var(--text)', lineHeight: 1.6, marginBottom: 8 }}>{item.def}</div>
                <div style={{ fontSize: 10, color: item.color, fontFamily: 'var(--font-mono)', marginBottom: 4 }}>{item.tools}</div>
                <div style={{ fontSize: 11, color: 'var(--muted)', lineHeight: 1.5, borderTop: '1px solid var(--border)', paddingTop: 6 }}>
                  Pipeline use: {item.pipeline_use}
                </div>
              </div>
            ))}
          </div>
        </HighlightBox>

        <Para>
          Metrics, logs, and traces are complementary telemetry signals, not a
          requirement to emit every event in every form. A run identifier helps
          correlate records, but it is not automatically an OpenTelemetry
          <code>TraceId</code>. For batch workloads, instrument meaningful
          stages or partitions, propagate trace context where supported, and
          keep record-level details in access-controlled logs or quarantine
          storage rather than high-cardinality metric labels.
        </Para>

        <TryThis>
          A dashboard shows &ldquo;silver_orders: FAILED.&rdquo; That&rsquo;s monitoring. Now name
          three questions only logs or traces could answer about WHY it failed —
          before reading Part 03.
        </TryThis>
      </section>

      <Divider />

      {/* ── Part 02 — SLAs and SLOs ───────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 02 — SLAs, SLOs, and SLIs" />
        <SectionTitle>SLAs, SLOs, and SLIs — The Language of Production Commitments</SectionTitle>

        <Para>
          SLA, SLO, and SLI are terms borrowed from software reliability
          engineering. An SLI is a measured indicator with a defined population
          and window; an SLO is the team's target for that indicator; an SLA is
          an agreement that may include customer commitments or remedies. The
          exact definitions and consequences are organization-specific.
        </Para>

        <CodeBox label="SLI, SLO, SLA — definitions and FreshCart examples">{`SLI (measured):    pipeline completion time, data freshness, error rate, DLQ rate
SLO (team target): "At least 99% of expected Silver intervals are complete
                    and queryable by their per-interval deadline over 30 days."
SLA (agreement):   "Finance dashboards have yesterday's complete data by 08:00 ET."

Define the denominator before calculating either rate:
  - Include every expected interval, including intervals whose job never started.
  - Define what "complete" means for the consumer, not only task status.
  - Use the business timezone, schedule, exclusions, and rolling/calendar window
    that the data owner actually depends on.

ERROR BUDGET EXAMPLE: 120 equally weighted expected intervals at a 99% target:
  1% × 120 = 1.2 as a rate-equivalent budget, not a fractional run.
  At most 1 whole miss (0.83%) meets 99%; 2 misses (1.67%) do not.
  Budget policy is an agreed risk decision, not an automatic feature freeze.

Pipeline                SLI                 SLO             SLA
silver_orders_daily     complete_intervals   >= 99% by due time  —
gold_daily_revenue      complete_intervals   >= 99% by 08:00 ET  data by 08:00 ET
ml_feature_store        feature_freshness    team-defined       complete by 06:00 ET`}</CodeBox>

        <SubSubTitle>Tracking SLOs with an expected-interval table</SubSubTitle>

        <Para>
          Seed one expected-interval row from the schedule before starting work.
          That row is what lets a monitor count a run that never starts. Keep
          the orchestration run identity stable across retries; record attempt
          numbers separately. A job's successful exit is not proof that the
          consumer received a complete, current interval.
        </Para>

        <CodeBox label="PostgreSQL: one row per expected delivery interval">{`CREATE TABLE monitoring.pipeline_slo_tracking (
            pipeline_name VARCHAR(100) NOT NULL,
    scheduled_start TIMESTAMPTZ NOT NULL, expected_interval_end TIMESTAMPTZ NOT NULL,
    slo_deadline TIMESTAMPTZ NOT NULL, sla_deadline TIMESTAMPTZ,
    actual_start TIMESTAMPTZ, actual_end TIMESTAMPTZ, published_at TIMESTAMPTZ,
            published_interval_end TIMESTAMPTZ, coverage_status VARCHAR(20),
            run_id TEXT,
    status VARCHAR(20) NOT NULL, attempt_number INT NOT NULL DEFAULT 0,
    rows_processed BIGINT, rows_rejected BIGINT,
    recorded_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (pipeline_name, expected_interval_end)
);`}</CodeBox>

        <CodeBox label="PostgreSQL: count due intervals, including missing or incomplete deliveries">{`WITH due_intervals AS (
    SELECT *,
        (actual_end IS NOT NULL AND actual_end <= slo_deadline
         AND published_at IS NOT NULL AND published_at <= slo_deadline
         AND coverage_status = 'complete'
         AND published_interval_end >= expected_interval_end) AS met_slo,
        EXTRACT(EPOCH FROM (actual_end - scheduled_start)) / 60.0 AS actual_duration_min
    FROM monitoring.pipeline_slo_tracking
    WHERE slo_deadline >= NOW() - INTERVAL '30 days'
      AND slo_deadline <= NOW()
)
SELECT pipeline_name, COUNT(*) AS due_intervals,
    ROUND(100.0 * COUNT(*) FILTER (WHERE met_slo) / NULLIF(COUNT(*), 0), 1) AS slo_met_pct,
    ROUND((PERCENTILE_CONT(0.95) WITHIN GROUP
        (ORDER BY actual_duration_min))::NUMERIC, 1) AS p95_duration_min
FROM due_intervals
GROUP BY pipeline_name
ORDER BY slo_met_pct ASC;

-- A missing run, late completion, or late/incomplete publication breaches once due.
SELECT pipeline_name, scheduled_start, slo_deadline, status,
       COALESCE(published_at, NOW()) - slo_deadline AS publication_late_by
FROM monitoring.pipeline_slo_tracking
WHERE slo_deadline < NOW()
  AND (actual_end IS NULL OR actual_end > slo_deadline
       OR published_at IS NULL OR published_at > slo_deadline
       OR coverage_status IS DISTINCT FROM 'complete'
       OR published_interval_end IS NULL
       OR published_interval_end < expected_interval_end)
ORDER BY scheduled_start DESC;`}</CodeBox>

        <Output>{`pipeline_name       due_intervals  slo_met_pct  p95_duration_min
silver_orders_daily 30          96.7         64.2
gold_daily_revenue  30          100.0        18.5   ← healthiest pipeline this month
ml_feature_store    30          83.3         41.8   ← worth investigating`}</Output>

        <Callout type="tip">
          Teams often set an internal target with enough margin to respond before
          an external commitment, but there is no universal SLO-to-SLA ratio.
          Agree on the same consumer outcome, denominator, timezone, and window
          first; then choose an operational margin that matches the impact and
          recovery time.
        </Callout>
      </section>

      <Divider />

      {/* ── Part 03 — Structured Logging ─────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 03 — Structured Logging" />
        <SectionTitle>Structured Logging — The Foundation of Observable Pipelines</SectionTitle>

        <Para>
          Unstructured log messages like &ldquo;Pipeline completed&rdquo; are useless for
          diagnosis. Structured JSON logs with consistent fields are queryable,
          aggregatable, and searchable. Emit one JSON object per event, keep
          field names stable, and log identifiers, counts, and error codes
          instead of raw customer rows, tokens, or unredacted exception payloads.
        </Para>

        <SubSubTitle>A small logger class, used everywhere</SubSubTitle>

        <CodeBox label="PipelineLogger — one class, consistent JSON fields">{`import json
from datetime import datetime, timezone
from typing import Any

class PipelineLogger:
    RESERVED_FIELDS = {'timestamp', 'level', 'event', 'pipeline', 'run_id'}

    def __init__(self, pipeline_name: str, run_id: str):
        self.pipeline_name, self.run_id = pipeline_name, run_id

    def _emit(self, level: str, event: str, **kwargs: Any) -> None:
        collisions = self.RESERVED_FIELDS.intersection(kwargs)
        if collisions:
            raise ValueError(f'Reserved log fields cannot be overridden: {sorted(collisions)}')
        entry = {**kwargs, 'timestamp': datetime.now(timezone.utc).isoformat(),
                 'level': level, 'event': event, 'pipeline': self.pipeline_name,
                 'run_id': self.run_id}
        print(json.dumps(entry, allow_nan=False), flush=True)   # stdout → log aggregator

    def info(self, event: str, **kwargs):    self._emit('INFO', event, **kwargs)
    def warning(self, event: str, **kwargs): self._emit('WARNING', event, **kwargs)
    def error(self, event: str, **kwargs):   self._emit('ERROR', event, **kwargs)`}</CodeBox>

        <SubSubTitle>Using it through a pipeline run</SubSubTitle>

        <Para>
          <code>PipelineFailure</code> below represents an application-defined
          expected error with a bounded <code>code</code> and retryability
          classification. Unknown exceptions are not converted into a
          success-shaped result; the orchestrator handles the uncaught failure.
        </Para>

        <CodeBox label="run_silver_pipeline() — one log call per meaningful event">{`def run_silver_pipeline(run_date: str, orchestration_run_id: str,
                        task_attempt: int) -> dict:
    log = PipelineLogger('silver_orders', orchestration_run_id)
    log.info('pipeline_started', run_date=run_date, trigger='scheduled')
    log.info('task_attempt_started', task_attempt=task_attempt)

    try:
        rows = extract_from_bronze(run_date)
        log.info('extract_complete', stage='extract', rows_extracted=len(rows), source='bronze.orders')

        valid, rejected = validate_rows(rows)
        rejection_rate = len(rejected) / len(rows) if rows else None
        if rejected and rejection_rate is not None:
            log.warning('validation_rejections', stage='validate',
                        rejected_count=len(rejected), rejection_rate=round(rejection_rate, 4))
            write_to_dlq(rejected, orchestration_run_id)

        rows_written = load_to_silver(valid, run_date)
        log.info('load_complete', stage='load', rows_written=rows_written, target='silver.orders')
        log.info('pipeline_complete', status='success', rows_written=rows_written,
                 rows_rejected=len(rejected), rejection_rate=rejection_rate)
        return {'status': 'success', 'rows_written': rows_written}

    except PipelineFailure as exc:
        log.error('pipeline_failed', error_type=type(exc).__name__,
                  error_code=exc.code, retryable=exc.retryable)
        raise`}</CodeBox>
        <Para>
          <code>classify_failure</code> should map an exception to an approved,
          bounded code; it should not stringify the exception or include a
          rejected row in the alert.
        </Para>

        <Output>{`{"timestamp": "2026-03-17T06:14:32.847Z", "level": "INFO", "event": "extract_complete",
 "pipeline": "silver_orders", "run_id": "scheduled__2026-03-17T06:00:00+00:00", "stage": "extract",
 "rows_extracted": 48234, "source": "bronze.orders"}

-- CloudWatch Insights: runs with > 5% rejection rate, last 7 days
fields @timestamp, pipeline, run_id, rejection_rate
| filter event = "pipeline_complete" and rejection_rate > 0.05
| sort @timestamp desc | limit 20`}</Output>

        <SubSubTitle>Correlation IDs — threading one identifier through every system</SubSubTitle>

        <Para>
          Without a shared identifier, a data quality incident spanning Bronze,
          Silver, Gold, and Airflow means manually correlating four separate,
          separately-timestamped logs. Propagate a stable orchestration run ID
          through stages and retries, while recording task attempt and span IDs
          separately. An OpenTelemetry trace ID identifies a trace; it is not
          interchangeable with the run ID, and a trace may cover only part of a
          batch run.
        </Para>

        <CodeBox label="Use the orchestrator run identity; keep attempts distinct">{`def get_run_context(**context):
    dag_run = context['dag_run']
    task_instance = context['ti']
    return {
        'run_id': f"{dag_run.dag_id}:{dag_run.run_id}",
        'task_attempt': task_instance.try_number,
    }

def run_bronze_extraction(**context):
    run_context = get_run_context(**context)
    log = PipelineLogger('bronze_orders', run_id=run_context['run_id'])
    log.info('extraction_started', stage='bronze',
             task_attempt=run_context['task_attempt'])

def run_silver_transform(**context):
    run_context = get_run_context(**context)
    log = PipelineLogger('silver_orders', run_id=run_context['run_id'])
    log.info('transform_started', stage='silver',
             task_attempt=run_context['task_attempt'])   # same run ID across retries`}</CodeBox>

        <Output>{`-- search the stable run identity across Bronze → Silver → Gold:
fields @timestamp, event, stage, rows_extracted, rows_rejected, error_code, task_attempt
| filter run_id = "orders_dag:scheduled__2026-03-17T06:00:00+00:00"
| sort @timestamp asc
-- incident investigation: minutes, not hours of cross-log searching`}</Output>
      </section>

      <Divider />

      {/* ── Part 04 — Alerting Tiers ──────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 04 — Alerting Tiers" />
        <SectionTitle>Alerting Tiers — What Gets Paged at 2 AM vs What Waits Until Morning</SectionTitle>

        <Para>
          Alert fatigue is the most dangerous failure mode of a monitoring
          system. When every minor warning pages the on-call engineer, they stop
          responding — a genuine incident can then go undetected for hours.
          The priorities, response times, channels, and thresholds below are
          illustrative FreshCart policies, not universal defaults. Set them
          with the data owner and on-call team using consumer impact, time to
          harm, recovery options, and actual coverage.
        </Para>

        <CompareTable
          headers={[{ label: 'Priority' }, { label: 'Definition', color: '#ff4757' }, { label: 'Response', color: '#f97316' }, { label: 'Channel', color: '#4285f4' }]}
          keys={['priority', 'def', 'response', 'channel']}
          rows={[
            { priority: 'P1 — Critical', def: 'SLA breach imminent or occurring. Business impact now.', response: 'Page on-call immediately, any hour. Ack within 5 min.', channel: 'PagerDuty + SMS + #incidents' },
            { priority: 'P2 — High', def: 'SLA at risk but not breached. Pipeline degraded.', response: 'Respond within 1 hour, business hours.', channel: '#data-alerts + email' },
            { priority: 'P3 — Medium', def: 'Known issue with workaround. Data quality warning.', response: 'Next working day acceptable.', channel: '#data-warnings' },
            { priority: 'P4 — Low', def: 'Informational. Metric trending in the wrong direction.', response: 'Reviewed weekly.', channel: 'Email digest / dashboard' },
          ]}
        />

        <SubSubTitle>What separates an actionable alert from noise</SubSubTitle>

        <CodeBox label="Fictional FreshCart example: bad alert vs good alert">{`BAD:  Title: silver_orders FAILED
      Body:  Pipeline silver_orders failed at 06:14:32.
      → engineer at 2 AM has no idea what to do next

GOOD: Title: [P2] silver_orders — FAILED — 2026-03-17 06:14 ET
      Failed at: validation stage (step 2 of 4)
      Error:     48,234 rows rejected — unrecognised status 'scheduled'
      Impact:    Gold daily_revenue build blocked. Finance dashboard will be stale.
      SLA:       Gold must be ready by 08:00 ET (1h 45m remaining)
      DLQ:       48,234 rows → pipeline/dlq_reprocess.py
      Runbook:   https://runbooks.freshcart.internal/silver-orders-failure`}</CodeBox>

        <CodeBox label="format_alert_message() — generating the good version automatically">{`def format_alert_message(pipeline: str, run_date: str, stage: str, error_code: str,
                          impact: str, sla_time: str | None, run_id: str, runbook_url: str) -> str:
    time_to_sla = compute_time_to_sla(sla_time) if sla_time else None
    return f"""
Pipeline:  {pipeline}
Run date:  {run_date}
Failed at: {stage}
Error code: {error_code}
Impact:    {impact}
{f"SLA:    {sla_time} ({time_to_sla} remaining)" if sla_time else ""}
Run ID:    {run_id}
Runbook:   {runbook_url}
""".strip()`}</CodeBox>

        <CodeBox label="Wiring it to Airflow's on_failure_callback, routed by priority">{`def on_failure_callback(context):
    dag_id, task_id = context['dag'].dag_id, context['task_instance'].task_id
    priority = determine_alert_priority(dag_id, task_id, context)
    message = format_alert_message(
        pipeline=f'{dag_id}.{task_id}', run_date=context['ds'], stage=task_id,
        error_code=classify_failure(context),
        impact=get_downstream_impact(dag_id, task_id), sla_time=get_sla_for_pipeline(dag_id),
        run_id=context['run_id'], runbook_url=f'https://runbooks.freshcart.internal/{dag_id}',
    )
    if priority == 'P1':
        send_pagerduty_alert(message, severity='critical')
        send_slack_alert('#incidents', message)
    elif priority == 'P2':
        send_slack_alert('#data-alerts', message)
    else:
        send_slack_alert('#data-warnings', message)`}</CodeBox>

    <Callout type="tip">
      This callback handles task failure; it is not an Airflow deadline/SLA
      implementation. Pin the Airflow API used by a deployed DAG. In Airflow
      2.x, legacy SLA-miss behavior is evaluated when a DAG run finishes.
      The Airflow 3.4.1 migration path uses Deadline Alerts, which calculate
      a run deadline when the DAG run starts and invoke the configured
      asynchronous callback near that deadline. These mechanisms have
      different timing and semantics; do not copy a legacy <code>sla</code>
      example into a 3.x DAG as if it were equivalent. See the versioned
      official references below.
    </Callout>

        <SubSubTitle>Deduplicate alerts by incident state, not by message text</SubSubTitle>
        <Para>
          Repeated retries should update one incident, not create a new page for
          every task attempt. Model the alert identity as pipeline + expected
          interval + error code or failure boundary; store acknowledgement,
          current attempt and recovery state separately. Resolve only after the
          expected interval is published and verified, not when the first retry
          exits successfully.
        </Para>
        <CodeBox label="PostgreSQL: alert/incident state keyed by pipeline interval and fault boundary">{`CREATE TABLE monitoring.alert_state (
    alert_key TEXT PRIMARY KEY,
    pipeline_name VARCHAR(100) NOT NULL,
    expected_interval_end TIMESTAMPTZ NOT NULL,
    run_id TEXT,
    error_code VARCHAR(100) NOT NULL,
    status VARCHAR(20) NOT NULL
      CHECK (status IN ('open', 'acknowledged', 'recovering', 'resolved')),
    first_seen_at TIMESTAMPTZ NOT NULL,
    acknowledged_at TIMESTAMPTZ,
    last_attempt_at TIMESTAMPTZ,
    resolved_at TIMESTAMPTZ,
    resolution_evidence TEXT,
    UNIQUE (pipeline_name, expected_interval_end, error_code)
);

-- Example key: 'freshcart:silver_orders:2026-03-17T08:00Z:VALIDATION_REJECT'
-- A retry updates last_attempt_at and keeps one incident state.
-- Resolution requires committed output and consumer/interval verification.`}</CodeBox>
        <CodeBox label="Python: deduplicate and update an alert state record">{`import json
from datetime import datetime, timezone
from uuid import NAMESPACE_URL, uuid5

def alert_key(pipeline: str, interval_end: str, error_code: str) -> str:
    timestamp = datetime.fromisoformat(interval_end.replace('Z', '+00:00'))
    if timestamp.utcoffset() is None:
        raise ValueError('Interval end must have a timezone')
    canonical = timestamp.astimezone(timezone.utc).isoformat()
    identity = json.dumps([pipeline, canonical, error_code], separators=(',', ':'))
    return str(uuid5(NAMESPACE_URL, identity))

def incident_update(db, pipeline: str, interval_end: str,
                    error_code: str, run_id: str, attempt_at: str) -> str:
    key = alert_key(pipeline, interval_end, error_code)
    # UPSERT the alert state; do not compare free-form message text.
    result = db.execute(
        "INSERT INTO monitoring.alert_state "
        "(alert_key,pipeline_name,expected_interval_end,run_id,error_code,"
        " status,first_seen_at,last_attempt_at) "
        "VALUES (:key,:pipeline,:interval,:run,:error,'open',:now,:now) "
        "ON CONFLICT (pipeline_name,expected_interval_end,error_code) DO UPDATE SET "
        "run_id=EXCLUDED.run_id, last_attempt_at=EXCLUDED.last_attempt_at,"
        " acknowledged_at=CASE WHEN monitoring.alert_state.status='resolved'"
        " THEN NULL ELSE monitoring.alert_state.acknowledged_at END,"
        " resolved_at=CASE WHEN monitoring.alert_state.status='resolved'"
        " THEN NULL ELSE monitoring.alert_state.resolved_at END,"
        " resolution_evidence=CASE WHEN monitoring.alert_state.status='resolved'"
        " THEN NULL ELSE monitoring.alert_state.resolution_evidence END,"
        " status=CASE WHEN monitoring.alert_state.status='resolved'"
        " THEN 'open' ELSE monitoring.alert_state.status END RETURNING alert_key",
        {"key": key, "pipeline": pipeline, "interval": interval_end,
         "run": run_id, "error": error_code, "now": attempt_at},
    )
    return result.fetchone()[0]`}</CodeBox>
        <Para>
          Canonicalize timezones before deriving an identifier, and use the
          database&rsquo;s unique incident tuple as the conflict target. A reopened
          incident clears the previous resolution evidence; retain the full
          transition history in a separate audit log in production. Execute
          the upsert in a committed transaction using your PostgreSQL
          client&rsquo;s actual parameter syntax and retry policy.
        </Para>
      </section>

      <Divider />

      {/* ── Part 05 — Pipeline Health Dashboard ──────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 05 — Pipeline Health Dashboard" />
        <SectionTitle>Pipeline Health Dashboard — The Operational View</SectionTitle>

        <Para>
          A pipeline health dashboard answers &ldquo;is everything okay?&rdquo; without
          checking six different tools. Effective dashboards show current
          status, trend, and consumer-visible SLO performance — not raw metrics
          to interpret. Keep an expected-interval schedule independently of
          execution records; a query over runs that exist cannot discover a
          run that never started.
        </Para>

        <CodeBox label="PostgreSQL: monitoring.pipeline_runs — feeds every dashboard panel">{`CREATE TABLE monitoring.pipeline_runs (
    run_id TEXT NOT NULL PRIMARY KEY, pipeline_name VARCHAR(100) NOT NULL, dag_id VARCHAR(100),
    interval_start TIMESTAMPTZ NOT NULL, run_date DATE NOT NULL,
    scheduled_at TIMESTAMPTZ NOT NULL, started_at TIMESTAMPTZ, completed_at TIMESTAMPTZ,
    published_at TIMESTAMPTZ,
    status VARCHAR(20) NOT NULL,   -- running/success/failed/skipped
    rows_extracted BIGINT, rows_rejected BIGINT, rows_written BIGINT, duration_sec DECIMAL(10,2),
    published_interval_end TIMESTAMPTZ, coverage_status VARCHAR(20),
    slo_target_sec INT, met_slo BOOLEAN, sla_deadline TIMESTAMPTZ, met_sla BOOLEAN,
    error_code VARCHAR(100)
);

-- Written from the schedule even if the orchestrator never starts the run.
CREATE TABLE monitoring.expected_pipeline_intervals (
    pipeline_name VARCHAR(100) NOT NULL, interval_start TIMESTAMPTZ NOT NULL,
    interval_end TIMESTAMPTZ NOT NULL, expected_by TIMESTAMPTZ NOT NULL,
    PRIMARY KEY (pipeline_name, interval_start)
);`}</CodeBox>

        <CodeBox label="PostgreSQL: expected intervals left-joined to runs">{`WITH latest_runs AS (
    SELECT DISTINCT ON (pipeline_name, interval_start)
        pipeline_name, interval_start, run_id, status, completed_at, published_at,
        published_interval_end, coverage_status, error_code
    FROM monitoring.pipeline_runs
    ORDER BY pipeline_name, interval_start, started_at DESC NULLS LAST
)
SELECT e.pipeline_name, e.interval_end,
    CASE WHEN r.run_id IS NULL THEN 'MISSING / NOT STARTED'
         WHEN r.status = 'failed' THEN 'FAILED'
    WHEN r.status = 'running' AND e.expected_by < NOW() THEN 'LATE / STILL RUNNING'
         WHEN r.status = 'running' THEN 'RUNNING'
         WHEN r.status = 'success'
           AND (r.coverage_status IS DISTINCT FROM 'complete'
                OR r.completed_at IS NULL
                OR r.published_at IS NULL
                OR r.published_interval_end IS NULL
                OR r.published_interval_end < e.interval_end) THEN 'STALE / INCOMPLETE'
         WHEN r.status = 'success'
           AND (r.completed_at > e.expected_by OR r.published_at > e.expected_by) THEN 'LATE'
         WHEN r.status = 'success' THEN 'OK'
         ELSE 'INVESTIGATE' END AS health_indicator,
    r.error_code
FROM monitoring.expected_pipeline_intervals e
LEFT JOIN latest_runs r
  ON r.pipeline_name = e.pipeline_name AND r.interval_start = e.interval_start
WHERE e.expected_by BETWEEN NOW() - INTERVAL '24 hours' AND NOW()
ORDER BY e.expected_by DESC;`}</CodeBox>

        <Output>{`pipeline_name          interval_end           health_indicator       error_code
silver_orders_daily    2026-03-17 07:00:00   FAILED                 STATUS_VALUE_NOT_ALLOWED
gold_daily_revenue     2026-03-17 07:30:00   OK                     (null)
ml_feature_store       2026-03-17 06:00:00   MISSING / NOT STARTED  (null)`}</Output>

        <CodeBox label="PostgreSQL: 7-day SLO trend and unresolved-issues backlog">{`WITH latest_runs AS (
    SELECT DISTINCT ON (pipeline_name, interval_start)
        pipeline_name, interval_start, completed_at, published_at,
        published_interval_end, coverage_status
    FROM monitoring.pipeline_runs
    ORDER BY pipeline_name, interval_start, started_at DESC NULLS LAST
),
due_intervals AS (
    SELECT e.pipeline_name, e.interval_start::date AS run_date,
        (r.completed_at IS NOT NULL AND r.completed_at <= e.expected_by
         AND r.published_at IS NOT NULL AND r.published_at <= e.expected_by
         AND r.coverage_status = 'complete'
         AND r.published_interval_end >= e.interval_end) AS met_slo
    FROM monitoring.expected_pipeline_intervals e
    LEFT JOIN latest_runs r
      ON r.pipeline_name = e.pipeline_name AND r.interval_start = e.interval_start
    WHERE e.expected_by >= NOW() - INTERVAL '7 days' AND e.expected_by <= NOW()
)
SELECT run_date, pipeline_name, COUNT(*) AS expected_intervals,
    ROUND(100.0 * COUNT(*) FILTER (WHERE met_slo) / NULLIF(COUNT(*), 0), 1) AS slo_pct
FROM due_intervals GROUP BY 1, 2 ORDER BY 1 DESC, 2;

SELECT pipeline_name, run_date, status, error_code,
    EXTRACT(EPOCH FROM (NOW() - started_at)) / 3600 hours_since_start
FROM monitoring.pipeline_runs
WHERE status IN ('failed', 'running') AND run_date >= CURRENT_DATE - 2
ORDER BY started_at;`}</CodeBox>
      </section>

      <Divider />

      {/* ── Part 06 — DLQ Monitoring ──────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 06 — Dead Letter Queue Monitoring" />
        <SectionTitle>DLQ Monitoring — Tracking Rejected Records Across the Platform</SectionTitle>

        <Para>
          A DLQ that is never monitored is worse than no DLQ — it creates the
          illusion that quality is good because the bad records are silently
          quarantined. DLQ monitoring tracks accumulation rate, rejection
          reasons, and the age of unresolved records.
        </Para>

        <SubSubTitle>The accumulation monitor — run after every pipeline</SubSubTitle>

        <CodeBox label="Pending depth and age are separate signals">{`WITH backlog AS (
    SELECT pipeline_name, error_type,
        COUNT(*) FILTER (WHERE status = 'pending') AS pending_depth,
        COUNT(*) FILTER (
            WHERE status = 'pending' AND arrived_at < NOW() - INTERVAL '2 hours'
        ) AS aged_pending_count,
        MIN(arrived_at) FILTER (WHERE status = 'pending') AS oldest_pending_at
    FROM pipeline.dead_letter_queue
    GROUP BY pipeline_name, error_type
)
SELECT pipeline_name, error_type, pending_depth, aged_pending_count,
    EXTRACT(EPOCH FROM (NOW() - oldest_pending_at)) / 3600 AS oldest_age_hours
FROM backlog
ORDER BY pending_depth DESC;

-- Illustrative policy: page when depth exceeds 1000 AND the oldest item is >2h old.
-- Tune both conditions to the owning pipeline's impact and recovery window.
WITH backlog AS (
    SELECT pipeline_name, error_type,
        COUNT(*) FILTER (WHERE status = 'pending') AS pending_depth,
        MIN(arrived_at) FILTER (WHERE status = 'pending') AS oldest_pending_at
    FROM pipeline.dead_letter_queue
    GROUP BY pipeline_name, error_type
)
SELECT pipeline_name, error_type, pending_depth, oldest_pending_at
FROM backlog
WHERE pending_depth > 1000
  AND oldest_pending_at < NOW() - INTERVAL '2 hours'
ORDER BY pending_depth DESC;`}</CodeBox>

        <Output>{`pipeline_name    error_type              pending_depth  aged_pending_count  oldest_age_hours
silver_orders    STATUS_VALUE_NOT_ALLOWED 48234         1210                3.4
                                                  ← fictional FreshCart example`}</Output>

        <SubSubTitle>Reprocessing, once the root cause is fixed</SubSubTitle>

        <CodeBox label="reprocess_dlq() — dry-run first, then classify known failures">{`def reprocess_dlq(pipeline_name: str, error_type: str, run_date: str, dry_run: bool = False) -> dict:
    records = fetch_pending_dlq_records(pipeline_name=pipeline_name, error_type=error_type, run_date=run_date)
    if not records:
        return {'status': 'no_records', 'count': 0}
    if dry_run:
        return {'status': 'dry_run', 'would_reprocess': len(records)}

    processed, failed = 0, 0
    for record in records:
        try:
            reprocess_single_record(record, pipeline_name)
        except PermanentRecordError as exc:
            mark_dlq_failed(record['dlq_id'], error_code=exc.code)
            failed += 1
        except TransientReprocessError as exc:
            schedule_dlq_retry(record['dlq_id'], error_code=exc.code)
            raise
        else:
            # Resolve only after the destination has durably committed the idempotent write.
            mark_dlq_resolved(record['dlq_id'], note='Reprocessed successfully')
            processed += 1
    return {'status': 'complete', 'processed': processed, 'failed': failed}`}</CodeBox>

        <Para>
          Make the destination write idempotent (for example, keyed by a stable
          source event ID), and acknowledge a DLQ item only after the durable
          write succeeds. If the sink and DLQ cannot share a transaction, design
          for replay after a crash and monitor retries. Store a bounded error
          code and protected diagnostic reference; never copy the rejected row
          or raw exception text into an alert or note. The typed exceptions
          above are expected failure classes; an unclassified error propagates
          to the orchestrator rather than being silently marked as a bad record.
        </Para>

        <SubSubTitle>Alerting on growth, not just a static threshold</SubSubTitle>

        <CodeBox label="check_dlq_health() — an Airflow task after every Silver run">{`def check_dlq_health(**context):
    # Illustrative values only; set per-pipeline depth/age policy with its owner.
    stats = query_dlq_stats(pipeline_name='silver_orders', run_date=context['ds'])
    if stats.pending_records > 10_000:
        raise ValueError(f"DLQ depth critical: {stats.pending_records} pending. "
                          f"Top error: {stats.top_error_type} ({stats.top_error_count} records).")
    elif stats.pending_records > 1_000:
        send_slack_warning(f"DLQ depth elevated: {stats.pending_records} pending. "
                            f"Top error: {stats.top_error_type}.")`}</CodeBox>
      </section>

      <Divider />

      {/* ── Part 07 — Metric Collection and Grafana ───────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 07 — Metrics and Dashboards" />
        <SectionTitle>Metrics Collection — What to Measure and How to Expose It</SectionTitle>

        <Para>
          Metrics are numeric time-series measurements — cheaper to store and
          query than logs, and useful for threshold and trend alerts. A counter
          can reset when a process restarts, so query its rate/increase with
          reset handling. A freshness age alone can mislead on quiet sources:
          measure expected-interval publication and completeness as well.
        </Para>

        <CodeBox label="The three metric types every pipeline should emit">{`        COUNTER (monotonic; may reset): pipeline.runs.total{status="success"}
                                pipeline.rows.rejected{pipeline="silver_orders"}
GAUGE (current value):         pipeline.dlq.depth{pipeline="silver_orders"}
                                pipeline.data_freshness_sec{table="silver.orders"}
HISTOGRAM (distribution):      pipeline.run_duration_seconds{pipeline="silver_orders"}`}</CodeBox>

        <CodeBox label="Emitting to Datadog via statsd">{`from datadog import DogStatsd
statsd = DogStatsd(host='localhost', port=8125)

def emit_pipeline_metrics(pipeline_name: str, status: str, duration_sec: float,
                           rows_extracted: int, rows_rejected: int) -> None:
    tags = [f'pipeline:{pipeline_name}']
    statsd.increment('pipeline.runs.total', tags=tags + [f'status:{status}'])
    statsd.increment('pipeline.rows.rejected', rows_rejected, tags=tags)
    statsd.histogram('pipeline.run_duration_seconds', duration_sec, tags=tags)
    if rows_extracted > 0:
        statsd.gauge('pipeline.rejection_rate', rows_rejected / rows_extracted, tags=tags)`}</CodeBox>

        <CodeBox label="Emitting to CloudWatch">{`import boto3
cloudwatch = boto3.client('cloudwatch')

def emit_to_cloudwatch(pipeline_name: str, rows_rejected: int) -> None:
    cloudwatch.put_metric_data(
        Namespace='FreshCart/DataPipelines',
        MetricData=[{'MetricName': 'RowsRejected',
                      'Dimensions': [{'Name': 'PipelineName', 'Value': pipeline_name}],
                      'Value': rows_rejected, 'Unit': 'Count'}],
    )
    # This emits a metric; it does not create an alarm.
    # Example only: configure an alarm for a bounded PipelineName dimension
    # using a threshold agreed with that pipeline's owner.`}</CodeBox>

        <Callout type="tip">
          Every unique metric name/label combination creates a time series.
          Keep dimensions bounded (pipeline, environment, region); do not use
          run IDs, record IDs, user IDs, or arbitrary error strings as metric
          labels. Put high-cardinality diagnostic context in access-controlled
          logs or sampled traces. A per-pipeline threshold or a carefully
          designed aggregate is usually more meaningful than one raw row-count
          threshold for every workload.
        </Callout>

        <Output>{`GRAFANA DASHBOARD PANELS:
1. Pipeline status grid (colored tile per pipeline)   5. DLQ depth (time series)
2. SLO compliance (30-day trend line)                 6. Warehouse credit usage
3. Daily row counts (stacked bar)                     7. Error rate vs SLO line
4. Run duration P95 vs SLO target                     8. Recent failures (table + log links)`}</Output>
      </section>

      <Divider />

      {/* ── Part 08 — Misconceptions ──────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="myth">
        <SectionTag text="// Part 08 — Misconceptions" />
        <SectionTitle>Five Misconceptions About Monitoring and Observability</SectionTitle>

        {[
          {
            wrong: '"Monitoring and observability are the same thing, just different names for dashboards"',
            right: 'Monitoring evaluates known conditions; observability uses emitted telemetry to investigate system behavior beyond a fixed alert. A run ID correlates pipeline events but is not itself a trace, and no dashboard or trace can answer questions for which the system retained no evidence.',
          },
          {
            wrong: '"More alerts means better coverage, so err on the side of alerting more"',
            right: 'The modeled FreshCart examples show how duplicate pages can obscure a shared cause. Group related symptoms, page only when a person can reduce material harm, and tune routing from incident evidence; no universal page count or false-positive percentage fits every team.',
          },
          {
            wrong: '"A pipeline health dashboard showing all green means the platform is actually healthy"',
            right: 'The fictional FreshCart example has a dashboard that misses stale consumer data because it checks task status or a row timestamp rather than expected interval publication. Left-join the schedule to execution and publication evidence; explicitly represent missing intervals and completeness.',
          },
          {
            wrong: '"SLOs and SLAs are basically interchangeable terms for \'how fast it should be\'"',
            right: 'An SLI measures a defined consumer outcome and population; an SLO is a target for it; an SLA is an agreement that may carry external consequences. Teams often add operational margin between SLO and SLA, but the relationship and error-budget policy must be agreed—not assumed.',
          },
          {
            wrong: '"DLQ monitoring is done once the alert threshold is configured"',
            right: 'The illustrative backlog reaches roughly 2.25 million items at 25,000 per day for 90 days. Track total pending depth and oldest-item age separately, review trends and ownership, and make replay idempotent; a threshold without recovery and expiry policy is incomplete.',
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

      {/* ── Part 09 — Worked Scenario ────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="story">
        <SectionTag text="// Part 09 — Worked Scenario" />
        <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 12, fontFamily: 'var(--font-mono)' }}>
          💼 What This Looks Like at Work
        </div>
        <SectionTitle>Building an On-Call Rotation — The Data Team&rsquo;s First Production Incident Response</SectionTitle>

        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: '24px 28px', marginBottom: 24 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--accent)', background: 'rgba(0,230,118,0.1)', border: '1px solid rgba(0,230,118,0.2)', borderRadius: 6, padding: '4px 10px', fontFamily: 'var(--font-mono)', display: 'inline-block', marginBottom: 20, letterSpacing: '.1em', textTransform: 'uppercase' }}>
            Fictional scenario — FreshCart · Building a data on-call process from scratch
          </div>

          <Para>
            FreshCart, its incidents, names, dates, volumes, policies, and
            addresses below are fictional teaching examples, not reports about a
            real company. Adapt procedures and service targets to the actual
            system, owners, consumers, and support coverage.
          </Para>

          <Para>
            The data engineering team has grown to 8 people, serving finance,
            operations, and product. The pipeline occasionally fails at night or
            on weekends and nobody finds out until Monday. The team needs a
            sustainable on-call process that doesn&rsquo;t burn engineers out.
          </Para>

          <SubSubTitle>Runbooks — so the on-call engineer isn&rsquo;t starting from zero</SubSubTitle>

          <CodeBox label="silver_orders runbook — excerpted">{`## silver_orders Runbook
Runs daily at 06:00 ET. Example delivery objective: complete by 07:30 ET.
Owner: data-platform on-call

**Failure 1: accepted_values test fails for 'status' column**
Cause: Orders team added a new status value.
Fix:
  1. Preserve the affected interval and check the source contract and impact.
  2. Review the new status with source and consumer owners before changing policy.
  3. Dry-run the scoped replay; verify idempotency, permissions and rollback.
  4. Deploy the approved change, replay safely, reconcile and verify publication.

**Failure 2: source freshness check fails (Bronze > 6 hours old)**
Fix: Check the ingestion DAG, source availability, interval and checkpoint.
     Replay only the approved interval after verifying idempotency and source retention.
Escalate to: the source-system owner if ingestion issue persists beyond the
locally agreed response window.`}</CodeBox>

          <SubSubTitle>Rotation, and the guardrails that prevent burnout</SubSubTitle>

          <CodeBox label="Illustrative rotation policies — size them for safe coverage">{`Example only: a week-long rota with 8 trained engineers gives each person
roughly one week in eight. Use it only if staffing, time zones, and support
coverage make that sustainable.
Example response targets: P1 acknowledgement within 5 min; P2 within 1 hour
during business hours. Set these with the accountable teams.

GUARDRAILS TO AGREE:
  Group duplicate pages from a shared cause; investigate sustained page volume.
  Avoid waking on-call for alerts with no immediate action or material harm.
  Agree on protected focus/recovery time and a sustainable backup path.`}</CodeBox>

          <SubSubTitle>A worked post-mortem and the calibration loop that follows it</SubSubTitle>

          <CodeBox label="Blameless post-mortem — system analysis, not blame">{`## Incident: silver_orders missed SLA — 2026-03-17
Duration: 06:00–09:15 ET (SLA breached at 07:30). Severity: P1.

Timeline:
  06:14 — pipeline failed: accepted_values error on status='scheduled'
  06:15 — P2 alert fired (should have escalated to P1 sooner)
  07:32 — on-call acknowledged after SLA breach escalation
  08:12 — fix deployed, DLQ reprocessed → 09:15 Gold rebuilt

Root cause: orders team deployed a new status enum without notifying data team.
Action items:
  [ ] Add data contract CI check for enum changes (owner: Emily, by 2026-03-31)
  [ ] Escalate silver_orders failures to P1 if SLA is within 1 hour`}</CodeBox>

          <Output>{`          Monthly alert calibration review (illustrative process):
          Review pages by service, impact, actionability, duplicates, and missed incidents.
          High volume      → inspect shared causes, routing, and whether each page is actionable.
          No pages + misses → inspect coverage, expected-interval detection, and thresholds.
          Choose actionability and paging goals with the teams that own the service; there
          is no universal page-count or false-positive target.`}</Output>
        </div>
      </section>

      <Divider />

      {/* ── Part 10 — Interview Prep ──────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="prep">
        <SectionTag text="// Part 10 — Interview Prep" />
        <SectionTitle>5 Interview Questions — With Complete Answers</SectionTitle>

        {[
          {
            q: 'Q1. What is the difference between monitoring and observability for a data pipeline?',
            a: `Monitoring evaluates predefined conditions and alerts on known failure modes: an expected interval was not published by its deadline, a run failed, or a quality gate rejected data. Observability uses emitted telemetry to investigate system behavior beyond those fixed checks. It improves diagnosis, but cannot answer a question for which instrumentation, retention, or access-controlled evidence is unavailable.

Use metrics for bounded aggregates such as completed expected intervals, duration distributions, rejection counts, and queue depth. Use structured logs for event-level context such as stage, stable run identity, attempt, and bounded error code. Use traces for instrumented operations crossing process boundaries when their cost and sampling are appropriate. These signals are complementary; not every record needs an individual trace or a high-cardinality metric label.

The practical difference: a consumer-facing monitor can report that a required interval is missing or incomplete. Investigation can then correlate the schedule, orchestration run, source progress, validation outcome, and publication version to locate the failing boundary. A stable run ID helps correlate events; it is not an OpenTelemetry trace ID, and neither alone proves data completeness.

For data pipelines: monitoring asks "was the expected complete interval published by its deadline?" Investigation asks "which boundary stopped progress, what evidence supports that conclusion, and what safe recovery restores the consumer's contract?"`,
          },
          {
            q: 'Q2. What is an SLO and how does it differ from an SLA? Why does the distinction matter?',
            a: `An SLI (Service Level Indicator) is a measurement of a defined user-relevant outcome, with a population, window, and measurement method. For a data pipeline, this might be the share of expected business intervals that are complete and queryable by their deadline—not merely the share of jobs that exited successfully.

An SLO (Service Level Objective) is the target for that SLI. For example, a team might target at least 99% of equally weighted expected intervals complete by their per-interval deadline over a defined rolling window. The expected schedule must be recorded before execution so a run that never starts remains in the denominator. Define planned-maintenance treatment, business timezone, and what counts as complete.

An SLA (Service Level Agreement) is an agreement about the service, potentially including external commitments or remedies. Its exact meaning and consequences depend on the agreement; it is not simply another word for a deadline or pipeline duration.

An error budget expresses the misses permitted by the chosen objective and denominator. For 120 equally weighted intervals at 99%, 1.2 is the rate-equivalent budget: one whole miss is within the target (0.83%), while two misses are not (1.67%). A budget policy may influence release risk, but it does not automatically require a feature freeze; that decision belongs to the agreed reliability policy.

Teams often choose an internal SLO that leaves response margin before a business commitment, but no universal SLO-to-SLA ratio applies. Align outcome, denominator, timezone, and window first, then calibrate an operational margin to consumer impact and recovery time.`,
          },
          {
            q: 'Q3. How do you structure alerting for a data platform to avoid alert fatigue?',
            a: `Alert fatigue occurs when alerts are too frequent, duplicated, unactionable, or routed to the wrong person. Tier by consumer impact, time to harm, available mitigation, and required coverage—not by a universal priority table.

An urgent page is appropriate when immediate human action can reduce material harm, such as a critical committed delivery being at risk with little recovery time. A business-hours alert may fit a degraded but recoverable interval; a dashboard or digest may fit a trend that needs planned work. These are examples: agree on definitions, acknowledgement targets, channels, and backup coverage with the owning teams.

Group alerts that share a likely root cause, while preserving the affected pipelines and consumers in the incident view. Avoid suppressing a downstream signal if it is the only evidence of a distinct consumer impact. Measure duplicate pages, actionable pages, missed incidents, acknowledgement and recovery times, and alert coverage; use incident reviews to tune policy. There is no universal weekly page count or false-positive percentage.

Make alerts actionable and safe: include the affected consumer and expected interval, last verified publication, bounded error code, stable run identity, time to the agreed deadline, and a restricted runbook or diagnostic link. Do not include raw customer rows, credentials, or unredacted exception messages.`,
          },
          {
            q: 'Q4. What should a runbook contain for a data pipeline failure? Why are runbooks important for on-call?',
            a: `A runbook is a versioned procedure for responding to a known failure mode. It should identify the product and consumer impact, the expected interval and deadline, owner and backup, dashboards and access-controlled logs, safe first checks, recovery/rollback steps, and escalation conditions.

Instructions should be specific but verified against the deployed tools and permissions. For example, show a dry-run DLQ query or reprocessing command, the exact validation contract to review, and the deployment/replay procedure. State preconditions, idempotency and duplicate-delivery risks, data approvals, and how to verify publication after recovery. Do not paste a command that can mutate production without describing its scope and safety checks.

Runbooks reduce time spent rediscovering known failure modes, distribute system knowledge, and turn incident learning into maintained operational evidence. Assign an owner, review them after incidents and deployment changes, and test the recovery path. Response windows and escalation contacts should match actual support coverage rather than assumed staffing.`,
          },
          {
            q: 'Q5. How do you use structured logging in a data pipeline, and why is it better than print() or unstructured logs?',
            a: `Structured logging emits machine-readable events with stable field names, for example event, pipeline, run_id, stage, row counts, duration, and a bounded error code. A plain message such as "Pipeline completed in 47 seconds" is harder to aggregate than a numeric duration field. A JSON line printed to stdout can still be structured if the runtime preserves it as one event and the backend discovers or parses its fields.

Use logs for event context and diagnostic identifiers, not as an uncontrolled copy of source data. Protect reserved fields so a caller cannot overwrite timestamp, event, pipeline, or run identity. Exclude credentials and raw customer payloads; redact or restrict details as required by the data classification. A log query can aggregate a field such as duration, but check the service's field-discovery behavior and log class—for CloudWatch, automatic discovery is limited to Standard-class groups and varies by log type.

Propagate a stable orchestration run ID across retries and stages; record task-attempt identifiers separately. OpenTelemetry trace IDs identify traces and can be linked through context propagation, but they are not interchangeable with the run ID. Retention, sampling, and permissions determine which events can be joined during an investigation.`,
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
            q: 'Treating an Airflow deadline alert as proof that consumer data is fresh',
            a: 'Pin the Airflow version and distinguish scheduler deadlines from data-product objectives. Airflow 2.x legacy SLA misses are checked when a DAG run finishes; a run that never finishes does not trigger that check. Airflow 3.4.1 Deadline Alerts calculate a deadline when a DAG run starts and invoke a callback near the deadline. Neither mechanism proves that the expected source interval was complete and published. Track expected intervals, completeness, and consumer-visible publication separately.',
          },
          {
            q: 'Pointing a freshness check at whichever timestamp column happens to exist',
            a: 'A row-level loaded_at or event-time maximum can stay unchanged on a valid quiet interval, while adding CURRENT_TIMESTAMP to a model does not prove any new interval was committed. Record attempt time, successful publication time, source progress, expected interval end, and committed output version separately. Compare the expected interval and completeness evidence at the consumer boundary; do not report job execution time as data freshness.',
          },
          {
            q: 'Treating any print() statement as production-ready structured logging',
            a: 'Plain human-readable print() output has no stable schema, redaction policy, or event contract. Printing one JSON object per line can be a valid transport pattern when the runtime collects stdout, but still needs reserved-field protection, safe error details, stable identifiers, and verified parsing in the target log service.',
          },
          {
            q: 'Building a DLQ alert that only checks the day\'s new additions',
            a: 'The fictional 25,000-per-day, 90-day example is about 2.25 million records. Track total pending depth, oldest-item age, arrival and resolution rates, and ownership; tune alert conditions to recovery capacity rather than treating one static count as universal.',
          },
          {
            q: 'Writing runbook steps as vague investigation prompts instead of exact commands',
            a: 'A useful runbook identifies specific evidence, owners, approval requirements, safe recovery steps and verification. Include versioned commands only after checking their scope, permissions, idempotency and rollback behavior against the deployed environment.',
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
            error: `A deadline alert is copied from an older Airflow example, but its timing no longer matches the team's expectation`,
            cause: 'Airflow SLA and Deadline Alerts are different mechanisms. Legacy SLA misses are checked when a DAG run finishes; if it never finishes, that check does not run. Deadline Alerts calculate a run deadline when it starts and invoke the callback near the deadline. Copying an older default_args sla example without pinning the Airflow version can therefore change when or whether the alert fires.',
            fix: 'Pin and test the DAG against the deployed Airflow version. For Airflow 3.4.1, use the versioned Deadline Alerts API when a DAG-run deadline is the intended signal; retain a legacy SLA example only for a specifically supported Airflow 2.x deployment. Use separate expected-interval and publication checks for data freshness and completeness, because neither scheduler feature validates consumer-visible data.',
          },
          {
            error: `Monitoring dashboard shows all pipelines as "OK" but a Gold table has been stale for 6 hours — the freshness check is not working`,
            cause: 'The fictional dashboard checks a row-level timestamp or task status. A row-level MAX timestamp can remain unchanged on a valid quiet interval, while a task can succeed without publishing the expected complete interval. Neither timestamp alone establishes whether a consumer-visible partition/version is current.',
            fix: 'Persist expected intervals before execution and join them to run attempts, source watermarks, quality/completeness results, and committed publication versions. Track last attempt, last successful publish, and last complete interval as separate fields. If a source is quiet, use an explicit completeness/watermark contract rather than refreshing a timestamp column to make the dashboard appear current.',
          },
          {
            error: `Illustrative incident: an on-call engineer receives 47 pages from one source maintenance event`,
            cause: 'In this fictional example, a four-hour source maintenance window causes 47 dependent pipelines to fail and emit separate pages. The numbers demonstrate a correlation/grouping problem; they are not an observed incident or a universal pipeline count.',
            fix: 'Group alerts that share a likely root cause while preserving visibility of distinct consumer impact. Use dependency-aware routing carefully: suppress redundant notifications only when the source incident remains visible and downstream owners can still see affected products. Agree on maintenance communication and pause/resume procedures with the source owner.',
          },
          {
            error: `Structured logs are being emitted but CloudWatch Insights queries return no results — the JSON is not being parsed`,
            cause: 'Field discovery depends on the CloudWatch Logs log class and log type. Logs Insights provides automatic field discovery only for Standard-class log groups, and automatic discovery varies by log type. A JSON object embedded in text or a different event shape may remain available only through @message or require explicit parsing.',
            fix: 'Verify the log group class, inspect the exact raw @message event, and confirm the producer emits one valid JSON object per event. For Standard-class groups and supported JSON log types, query discovered fields with dot notation; otherwise use the Logs Insights parse command as appropriate. Do not assume that an EMF handler, a JSON group setting, or a multiline pattern is required for every JSON log. Validate with a small query such as fields @timestamp, event, pipeline | limit 5.',
          },
          {
            error: `Illustrative DLQ grows by 25,000 pending records/day for 90 days while the alert checks only daily additions`,
            cause: 'The modeled inputs imply 2.25 million additions before accounting for successful resolution, expiry, or deduplication—not an observed real backlog. A daily-delta threshold alone can stay quiet while pending depth and oldest-item age grow.',
            fix: 'Measure total pending depth, oldest pending age, arrivals, resolutions, and retry outcomes separately. Set depth-and-age policies with the owner and recovery capacity. Triage by bounded error code; determine which items can be replayed idempotently and define retention/expiry only under an approved data policy.',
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

      <DEWorkshop title="Measure freshness from the consumer's boundary"
        objective="Distinguish task success from data availability and calculate an explicit service objective."
        prerequisites="Pipeline run metadata, timestamps, quality checks and consumer delivery requirements.">
        <p>The scheduler reports success at 08:00, but the newest complete business interval is two hours old. A task-success metric is healthy while the data product is stale. Record source progress, committed output progress and the consumer's last visible version separately.</p>
        <WorkshopCode language="python" expectedOutput={"freshness_minutes=120\nfailed_runs_allowed=3\nremaining_budget=1"}>{`now_minute = 8 * 60
latest_complete_minute = 6 * 60
total_runs, target_percent = 300, 99
allowed = total_runs * (100 - target_percent) // 100
failed = 2
print(f"freshness_minutes={now_minute - latest_complete_minute}")
print(f"failed_runs_allowed={allowed}")
print(f"remaining_budget={allowed - failed}")`}</WorkshopCode>
        <p>The 99% example counts 300 equally weighted, due intervals; flooring gives the maximum whole misses that still meet the target. A production objective may instead count time or weighted business intervals; define the denominator, business timezone, and treatment of planned maintenance. Freshness based only on MAX(event_time) can hide missing partitions or stopped low-volume sources, so pair it with completeness and per-source progress.</p>
        <h3>Practice: make an alert actionable</h3>
        <p>Write an alert for a missed finance delivery. Include who is affected, the latest verified interval, the suspected boundary, a dashboard/query link and the first two investigation steps.</p>
        <WorkshopAnswer>
          <p>Page the accountable owner when the consumer objective is threatened, and link to the source-to-publication run history. First check whether ingestion reached the expected source position; next check whether staged output passed validation and was committed. A run ID and input/output version connect logs across tools. Deduplicate related alerts and track unresolved quarantine age.</p>
          <p>Assessment: intentionally stop a quiet source and verify that the system detects absence even when no job throws an exception. Document recovery time and the data-loss window separately.</p>
        </WorkshopAnswer>
        <p>Related tutorial: <a href="/learn/data-engineering/error-handling-retries">retry and incident policies</a>.</p>
      </DEWorkshop>

      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Anomaly Detection" />
        <SectionTitle>Detect Anomalies Against a Measured Baseline</SectionTitle>
        <Para>
          A static threshold is useful for known limits, but normal volume can
          vary by weekday, season, backfill, and source behavior. The example
          table below has one row for each expected pipeline/source/business-date
          interval, including missed intervals. A successful complete interval
          may legitimately have zero rows; a missing or failed interval has no
          trustworthy row count. Derive business dates in the configured
          business timezone and omit dates when that pipeline was not scheduled.
          Generate expected rows from the durable schedule or consumer contract,
          not from completed-run logs. Creating a row only when a task starts
          makes a never-started interval invisible. The table contract is
          <code>pipeline_name</code>, <code>source_name</code>,
          <code>expected_date</code>, <code>expected_by</code>,
          <code>publication_status</code>, and <code>rows_loaded</code>, with one
          persisted row per scheduled slot.
        </Para>
        <CodeBox label="PostgreSQL: score each pipeline and source against prior same-weekday intervals">{`WITH scored AS (
    SELECT pipeline_name, source_name, expected_date, publication_status, rows_loaded,
        COUNT(rows_loaded) FILTER (WHERE publication_status = 'success')
            OVER baseline AS baseline_days,
        AVG(rows_loaded) FILTER (WHERE publication_status = 'success')
            OVER baseline AS baseline_avg,
        STDDEV_POP(rows_loaded) FILTER (WHERE publication_status = 'success')
            OVER baseline AS baseline_sd
    FROM monitoring.expected_daily_pipeline_intervals
    WHERE expected_by <= NOW()
      AND expected_by >= NOW() - INTERVAL '30 days'
    WINDOW baseline AS (
        PARTITION BY pipeline_name, source_name, EXTRACT(ISODOW FROM expected_date)
        ORDER BY expected_date
        ROWS BETWEEN 4 PRECEDING AND 1 PRECEDING
    )
)
SELECT pipeline_name, source_name, expected_date, publication_status, rows_loaded,
       baseline_days, baseline_avg, baseline_sd,
       CASE
         WHEN publication_status IS DISTINCT FROM 'success' THEN 'MISSING_OR_FAILED'
         WHEN rows_loaded IS NULL THEN 'INVALID_SUCCESS_WITHOUT_COUNT'
         WHEN baseline_days < 4 THEN 'INSUFFICIENT_BASELINE'
         WHEN baseline_sd = 0 AND rows_loaded <> baseline_avg THEN 'VOLUME_ANOMALY'
         WHEN ABS(rows_loaded - baseline_avg) > 3 * baseline_sd THEN 'VOLUME_ANOMALY'
         ELSE 'WITHIN_BASELINE'
       END AS assessment
FROM scored
WHERE publication_status IS DISTINCT FROM 'success'
   OR rows_loaded IS NULL
   OR baseline_days < 4
   OR (baseline_days = 4 AND (
        (baseline_sd = 0 AND rows_loaded <> baseline_avg)
        OR ABS(rows_loaded - baseline_avg) > 3 * baseline_sd
   ))
ORDER BY expected_date DESC, pipeline_name, source_name
LIMIT 100;`}</CodeBox>
        <Para>
          This is a teaching detector, not a universal statistical policy: four
          prior observations are a small baseline, and a three-standard-
          deviation rule does not prove an incident. In production, choose
          history length and seasonality from the process, surface
          <code>INSUFFICIENT_BASELINE</code> as a coverage state rather than an
          automatic page, and account for holidays, backfills, and late data.
          Pair volume checks with freshness, null-rate, uniqueness, and
          reconciliation evidence; route actionable results to an owner.
        </Para>
      </section>

      <section style={{ marginBottom: 64 }} data-toc-kind="plain">
        <SectionTag text="// Official References" />
        <SectionTitle>Official References and Version Notes</SectionTitle>
        <ul style={{ color: 'var(--muted)', lineHeight: 1.9, paddingLeft: 24 }}>
          <li>
            <a href="https://airflow.apache.org/docs/apache-airflow/2.10.5/core-concepts/dag-run.html" target="_blank" rel="noreferrer">Apache Airflow 2.10.5 DAG runs and data intervals</a>
            {' — legacy-version context for scheduled runs; do not treat the legacy SLA callback as the Airflow 3 deadline API.'}
          </li>
          <li>
            <a href="https://airflow.apache.org/docs/apache-airflow/3.4.1/howto/sla-to-deadlines.html" target="_blank" rel="noreferrer">Apache Airflow 3.4.1: Migrating from SLA to Deadline Alerts</a>
            {' — explicitly describes the differing callback timing and run-deadline semantics.'}
          </li>
          <li>
            <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_AnalyzeLogData-discoverable-fields.html" target="_blank" rel="noreferrer">AWS CloudWatch Logs Insights: supported logs and discovered fields</a>
            {' — field discovery is limited to Standard-class log groups and varies by log type.'}
          </li>
          <li>
            <a href="https://opentelemetry.io/docs/specs/otel/overview/" target="_blank" rel="noreferrer">OpenTelemetry specification overview</a>
            {' — signals are separate and share context propagation; a pipeline run ID is not inherently a trace ID.'}
          </li>
          <li>
            <a href="https://prometheus.io/docs/practices/the_zen/" target="_blank" rel="noreferrer">Prometheus instrumentation practices</a>
            {' — label cardinality, raw counters, rate/increase, and counter resets.'}
          </li>
          <li>
            <a href="https://sre.google/sre-book/service-level-objectives/" target="_blank" rel="noreferrer">Google SRE: Service Level Objectives</a>
            {' — user-focused indicators, objectives, agreements, and error-budget decisions.'}
          </li>
        </ul>
      </section>

      <KeyTakeaways items={[
        'Monitoring evaluates known conditions; observability supports investigation from available telemetry. Metrics, structured logs, and traces are complementary signals. Instrument meaningful pipeline stages, protect log context, and do not assume every row needs a metric label or trace.',
        'Define an SLI around the consumer outcome, population, and time window. An SLO is its target; an SLA is an agreement that may carry external consequences. Record expected intervals before execution so missing runs remain measurable, and define completeness at the publication boundary.',
        'Error-budget arithmetic depends on the denominator and weighting. At 99% across 120 equally weighted due intervals, one whole miss is within target and two are not. Fractional budget values are rate-equivalents; release or feature policies are governance decisions, not universal automatic behavior.',
        'Set alert priorities, channels, acknowledgement targets, and backup coverage from consumer impact, time to harm, and recovery options. The FreshCart response times and thresholds are examples, not industry-wide defaults; review missed incidents, duplicate pages, and actionable outcomes.',
        'Make alerts actionable and safe: affected consumer/interval, last verified publication, bounded error code, stable run identity, deadline context, and a restricted runbook link. Do not place raw records, credentials, or unredacted exceptions in alerts.',
        'Keep the orchestration run identity stable across retries and record task attempts separately. OpenTelemetry trace IDs identify traces, not pipeline runs; propagate context where supported and choose span scope/sampling appropriate to batch workloads.',
        'Metrics need bounded dimensions. Do not label with run IDs, record IDs, users, or free-form errors. Preserve raw counters and derive rates with reset-aware functions; a missing metric is not automatically a zero or a healthy pipeline.',
        'CloudWatch Logs Insights field discovery is available only for Standard-class log groups and varies by log type. Inspect the raw event and service behavior; use discovered JSON fields or explicit parsing rather than assuming a special JSON group setting is always required.',
        'A DLQ monitor should distinguish total pending depth, oldest-item age, arrivals, resolutions, retries, and permanent failures. Thresholds depend on impact and recovery capacity; reprocessing must be idempotent and must not copy raw rows into notes or alerts.',
        'A health dashboard must start from expected intervals and left-join execution and publication evidence. Job success alone does not prove data freshness or completeness; timestamps, watermarks, quality checks, and committed versions answer different questions.',
        'A runbook should have a verified owner, safe first checks, recovery/rollback preconditions, idempotency notes, a publication-verification step, escalation and access-controlled diagnostic links. Keep it current and test the recovery path.',
        'On-call rotation size, response windows, and protected time must fit actual staffing and coverage. Review incidents and missed detections to tune the process; there is no universal team size, page-count target, or false-positive threshold.',
      ]} />


      {/* ── Next Module CTA ──────────────────────────────────────────────── */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '24px', marginTop: 40 }}>
        <p style={{ fontSize: 10, color: 'var(--muted)', letterSpacing: '.12em', textTransform: 'uppercase', fontFamily: 'var(--font-mono)', fontWeight: 700, margin: '0 0 10px' }}>
          What comes next
        </p>
        <p style={{ fontSize: 15, color: 'var(--text)', lineHeight: 1.85, margin: '0 0 20px' }}>
          Lesson 43 covers data governance — data catalogues, column-level lineage, data classification, and role-based access control — the four pillars every mature data platform must have in place.
        </p>
        <Link href="/learn/data-engineering/data-governance" style={{ background: '#00e676', color: '#000', padding: '11px 24px', borderRadius: 7, fontWeight: 700, fontSize: 13, textDecoration: 'none', display: 'inline-block' }}>
          Lesson 43 → Data Governance — Catalogues, Lineage and Access Control
        </Link>
      </div>
    </LearnLayout>
  )
}
