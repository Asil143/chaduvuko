import type { Metadata } from 'next'
import { LearnLayout } from '@/components/content/LearnLayout'
import Link from 'next/link'
import { Callout } from '@/components/content/Callout'
import { KeyTakeaways } from '@/components/content/KeyTakeaways'
import { DEWorkshop, WorkshopCode, WorkshopAnswer } from '@/components/content/DEWorkshop'

export const metadata: Metadata = {
  title: 'Pipeline Orchestration — Airflow, DAGs, Scheduling, Dependency Management — Data Engineering | Chaduvuko',
  description:
    'Airflow 3.4.1 architecture, DAG design, timetable-based scheduling, asset dependencies, safe backfills, sensors, task mapping, and version-aware tool selection.',
}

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

interface TableRow { [key: string]: string }
interface CompareTableProps {
  headers: { label: string; color?: string }[]
  rows: TableRow[]
  keys: string[]
}

const CompareTable = ({ headers, rows, keys }: CompareTableProps) => (
  <div style={{ overflowX: 'auto', marginBottom: 28 }}>
    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, lineHeight: 1.6 }}>
      <thead>
        <tr>
          {headers.map((h, i) => (
            <th key={h.label} style={{
              padding: '10px 16px', textAlign: 'left',
              fontSize: i === 0 ? 10 : 11, fontWeight: 700,
              letterSpacing: i === 0 ? '.12em' : '.06em',
              textTransform: 'uppercase',
              color: h.color ?? 'var(--muted)',
              fontFamily: 'var(--font-mono)',
              borderBottom: h.color ? `2px solid ${h.color}` : '1px solid var(--border)',
              background: h.color ? `${h.color}08` : 'var(--bg2)',
              minWidth: i === 0 ? 130 : 160,
            }}>{h.label}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={i} style={{ background: i % 2 === 0 ? 'var(--surface)' : 'var(--bg2)' }}>
            {keys.map((k, ki) => (
              <td key={k} style={{
                padding: '10px 16px',
                color: ki === 0 ? 'var(--muted)' : 'var(--text)',
                fontSize: ki === 0 ? 11 : 13,
                fontFamily: ki === 0 ? 'var(--font-mono)' : 'inherit',
                fontWeight: ki === 0 ? 700 : 400,
                textTransform: ki === 0 ? 'uppercase' : 'none',
                letterSpacing: ki === 0 ? '.06em' : 'normal',
                borderBottom: '1px solid var(--border)',
                borderLeft: ki > 0 && headers[ki]?.color
                  ? `2px solid ${headers[ki].color}40`
                  : ki > 0 ? '1px solid var(--border)' : 'none',
                verticalAlign: 'top',
              }}>{row[k]}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)

export default function PipelineOrchestrationModule() {
  return (
    <LearnLayout
      title="Pipeline Orchestration — Airflow, DAGs, Scheduling, and Dependency Management"
      description="What orchestration actually does, Airflow architecture, DAG design, scheduling, backfills, Sensors, and when to use alternatives."
      section="Data Engineering — Lesson 31"
      readTime="85 min"
    >

      {/* ── Part 01 — What Orchestration Actually Is ─────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 01 — What Orchestration Actually Does" />
        <SectionTitle>Orchestration Is Not Scheduling — It Is Coordination</SectionTitle>

        <Para>
          Cron is a time-based trigger, not a complete workflow control plane.
          A cron-launched script can still implement dependencies, retries,
          logging, alerts, and history, but your team must build and operate those
          mechanisms. An orchestrator such as Airflow models tasks, dependencies,
          run state, retry policy, schedules, concurrency, and recovery together.
          It is useful when those coordination requirements justify the added
          platform and operational cost; a single independent script may not need it.
        </Para>

        <Para>
          The practical comparison is not that cron is incapable and Airflow is
          automatically better. It is whether a workflow needs durable task state,
          dependency-aware scheduling, controlled parallelism, supported recovery,
          and operational visibility. This lesson uses FreshCart, an illustrative
          retailer, to build a daily pipeline and examine the Airflow version and
          deployment assumptions behind each example.
        </Para>

        <HighlightBox>
          <div style={{
            fontSize: 14, fontWeight: 800, color: 'var(--text)',
            fontFamily: 'var(--font-display)', marginBottom: 14,
          }}>
            Capabilities an orchestrator integrates in one workflow platform
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12 }}>
            {[
              { name: 'Dependency management', desc: 'Task relationships and configurable trigger rules; cross-DAG asset events and external waits have distinct semantics.' },
              { name: 'Retry policy', desc: 'Per-task attempts, delays, callbacks, and execution limits. Record-level quarantine is application logic, not an automatic Airflow DLQ.' },
              { name: 'Execution history', desc: 'Run and task state, logs, and duration evidence; production integrations should use supported APIs and observability.' },
              { name: 'Backfill', desc: 'Create historical runs deliberately with a reprocessing policy, bounded concurrency, and a replay-safe destination.' },
              { name: 'Parallelism control', desc: 'Limit concurrency per pool, per DAG, per task. Prevent resource exhaustion.' },
              { name: 'Visibility', desc: 'Inspect run and task state, logs, and duration in the UI/API; a green DAG state alone does not prove data completeness.' },
              { name: 'Dynamic task generation', desc: 'Generate tasks at runtime based on data (dynamic task mapping).' },
              { name: 'Alerts', desc: 'Callbacks and version-specific run deadlines need configured integrations; a deadline alert notifies but does not cancel work.' },
            ].map((item) => (
              <div key={item.name} style={{
                background: 'var(--bg2)', border: '1px solid var(--border)',
                borderRadius: 8, padding: '12px 14px',
              }}>
                <div style={{
                  fontSize: 11, fontWeight: 700, color: 'var(--accent)',
                  fontFamily: 'var(--font-mono)', letterSpacing: '.08em',
                  textTransform: 'uppercase', marginBottom: 4,
                }}>{item.name}</div>
                <div style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 1.6 }}>{item.desc}</div>
              </div>
            ))}
          </div>
        </HighlightBox>
      </section>

      <Divider />

      {/* ── Part 02 — Airflow Architecture ───────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 02 — Airflow Architecture" />
        <SectionTitle>Airflow Architecture — How It Actually Works Inside</SectionTitle>

        <Para>
          The following architecture is pinned to Apache Airflow 3.4.1. Airflow
          2.x uses a different deployment and task-communication model, so do not
          combine imports, commands, or operational assumptions from the two
          versions in one deployment. Understanding which component parses,
          schedules, executes, and serves a DAG makes failures easier to locate.
        </Para>

        <SubSubTitle>Airflow 3.4.1 components and deployment shapes</SubSubTitle>

        <CodeBox label="Airflow 3.4.1 architecture — required components and optional execution services">{`DAG PROCESSOR + DAG BUNDLE
  • The processor reads DAG source from a configured bundle and parses it.
  • Parsed DAG definitions are serialized for the scheduler to use.
  • Bundles determine which DAG code version a worker can access.
  • In Airflow 3, the DAG processor is a separate required component.

SCHEDULER
  • Creates eligible DAG runs from the timetable, catchup policy, or asset events.
  • Evaluates task dependencies and concurrency, then submits work to its executor.
  • The executor is configured as part of the scheduler; it is not always a
    separate Airflow service.

API SERVER
  • Serves the REST API and the user interface for inspecting and operating DAGs.
  • Airflow 3 task code uses the Task SDK / Execution API rather than direct
    access to the metadata database.

METADATA DATABASE
  • Stores orchestration state and metadata; PostgreSQL and MySQL are common
    production backends.
  • It is not the pipeline's data warehouse or a supported application API.

OPTIONAL WORKERS AND TRIGGERER
  • With LocalExecutor, task execution can share the scheduler host/process.
  • Distributed executors use worker processes or pods to execute task instances.
  • The optional triggerer runs asynchronous triggers for deferrable operators.

AIRFLOW 2.x — IMPORTANT DIFFERENCES
  • A separate webserver serves the UI; task code and components use the
    Airflow 2.x communication and metadata-database model.
  • DAG processing, executor, and worker deployment details depend on the
    Airflow 2.x executor and configuration.
  • Airflow 3 DAG bundles, the Task SDK, the API server, and removed APIs are
    not drop-in replacements for every 2.x example.`}</CodeBox>

        <Output>{`Airflow 3.4.1 task execution, start to finish:
1. DAG processor reads a bundle, parses DAG code, and serializes the definition.
2. Scheduler reads the parsed definition and evaluates timetable, dependencies,
   run limits, pools, and task eligibility.
3. Scheduler submits an eligible task instance through its configured executor.
4. Local execution may run alongside the scheduler; a distributed executor
   dispatches work to its worker processes or pods.
5. The task runs with the versioned DAG bundle and reports task state through
   Airflow's task execution interface.
6. Scheduler observes the state transition and may queue downstream tasks.
7. API server/UI exposes run state and logs; data-quality checks still determine
   whether published business data is complete and correct.

The exact process layout depends on the executor and deployment. A component
diagram must name the Airflow version and executor, not imply one universal topology.`}</Output>

        <SubSubTitle>DAG parsing is not a universal 30-second scheduler heartbeat</SubSubTitle>

        <Para>
          In Airflow 3, the DAG processor parses DAG bundles separately from the
          scheduler. Parse frequency, file-processing limits, bundle refresh, and
          scheduler heartbeat are separate configuration concerns. A slow import
          or database lookup at DAG-file import time can still delay parsing, but
          it is inaccurate to teach that the Airflow 3 scheduler reparses every
          file on a universal 30-second heartbeat. Check the deployed version's
          DAG-processor settings and logs when diagnosing parse latency.
        </Para>

        <SubSubTitle>Logical date, timetable, data interval, and actual run time</SubSubTitle>

        <Para>
          In Airflow 3.4.1, the timetable defines scheduled run times, logical
          dates, and data intervals. Do not assume that a logical date always
          means the start of a completed interval or that every run is one period
          behind. A bare cron schedule uses a trigger timetable by default: its
          interval can have identical start and end times. Choose a data-interval
          timetable when the task must process a contiguous completed window.
          Airflow 2.x defaults and manual-trigger behavior differ; inspect the
          actual run context and the installed version.
        </Para>

        <CodeBox label="Airflow 3.4.1 — choose a timetable that matches the data contract">{`import pendulum
from airflow.sdk import DAG, CronDataIntervalTimetable

# Option A: a bare cron string uses CronTriggerTimetable by default in Airflow 3.
# At 06:00 UTC on March 17, the run is triggered at that time and the default
# interval is zero-width: start == end == March 17 06:00 UTC.
with DAG(
    dag_id='orders_at_six',
    schedule='0 6 * * *',
    start_date=pendulum.datetime(2026, 1, 1, tz='UTC'),
    catchup=False,
):
    ...

# Option B: explicitly request each completed 06:00-to-06:00 data interval.
with DAG(
    dag_id='orders_daily_interval',
    schedule=CronDataIntervalTimetable('0 6 * * *'),
    start_date=pendulum.datetime(2026, 1, 1, tz='UTC'),
    catchup=False,
):
    ...

def process_orders(**context):
    start = context['data_interval_start']
    end = context['data_interval_end']
    # Query with a half-open range: start <= event_time < end.
    # Do not replace this interval with the worker's current clock.
    extract_orders(start=start, end=end)

# In Option B, a run after the interval closes at March 17 06:00 UTC has:
#   logical_date:        March 16 06:00 UTC
#   data_interval_start: March 16 06:00 UTC
#   data_interval_end:   March 17 06:00 UTC

# A manual run may have a different interval. If dag_run.conf supplies a repair
# range, parse and validate its explicit start/end; do not assume logical_date,
# data_interval_start, and the requested business date are interchangeable.`}</CodeBox>

        <Output>{`Airflow 3.4.1, bare cron trigger timetable:
Run triggered:       2026-03-17 06:00 UTC
logical_date:        2026-03-17 06:00 UTC
data_interval_start: 2026-03-17 06:00 UTC
data_interval_end:   2026-03-17 06:00 UTC

Airflow 3.4.1, explicit CronDataIntervalTimetable:
Run triggered after interval closes at 2026-03-17 06:00 UTC
logical_date:        2026-03-16 06:00 UTC
data_interval:       [2026-03-16 06:00 UTC, 2026-03-17 06:00 UTC)

These are different scheduling contracts, not interchangeable displays of the same
window. Confirm the timetable and actual context before extracting or publishing data.`}</Output>

        <TryThis>
          For Airflow 3.4.1, compare a bare <code>&apos;0 2 * * *&apos;</code> schedule
          with <code>CronDataIntervalTimetable(&apos;0 2 * * *&apos;)</code>. For each,
          write down the trigger time, logical date, and interval boundaries for
          March 18. Which one represents the previous completed 24-hour window?
        </TryThis>
      </section>

      <Divider />

      {/* ── Part 03 — DAG Design Patterns ────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 03 — DAG Design Patterns" />
        <SectionTitle>DAG Design — Building FreshCart&rsquo;s Morning Pipeline</SectionTitle>

        <Para>
          A DAG file is Python code — which means it can be a beautifully simple
          dependency declaration or a 600-line mess of business logic embedded
          directly in the DAG. The rule: DAG files are configuration, not logic.
          All business logic lives in the pipeline package; the DAG wires tasks
          together and sets schedules, retries, and dependencies.
        </Para>

        <SubSubTitle>DAG-level configuration</SubSubTitle>

        <Para>
          This code targets Airflow 3.4.1 and the standard provider. Airflow 3
          removed task SLAs: use <code>execution_timeout</code> for a per-attempt
          runtime limit, and a separately configured deadline/monitor for a
          run-level freshness target. Deadline Alerts are experimental in 3.4.1,
          notify when a deadline passes, and do not cancel a running task. The
          sample anchors a 30-minute alert to queued time; use a fixed or custom
          timezone-aware reference for an absolute business cutoff. Do not copy
          this import block unchanged into an Airflow 2.x deployment.
        </Para>

        <CodeBox label="Airflow 3.4.1 — default_args, imports, run deadline, and DAG shell">{`from datetime import timedelta
import pendulum

from airflow.sdk import (
    AsyncCallback,
    DAG,
    DeadlineAlert,
    DeadlineReference,
    CronDataIntervalTimetable,
    TaskGroup,
)
from airflow.providers.standard.operators.bash import BashOperator
from airflow.providers.standard.operators.empty import EmptyOperator
from airflow.providers.standard.operators.python import PythonOperator
from airflow.providers.slack.notifications.slack_webhook import SlackWebhookNotifier

default_args = {
    'owner': 'data-team', 'depends_on_past': False,
    'retries': 2, 'retry_delay': timedelta(minutes=3),
    'retry_exponential_backoff': True,
    'execution_timeout': timedelta(minutes=30),
}

with DAG(
    dag_id          = 'freshcart_morning_pipeline',
    default_args    = default_args,
    description     = 'FreshCart daily data platform — Bronze → Silver → Gold',
    schedule        = CronDataIntervalTimetable('0 2 * * *'), # completed 02:00-to-02:00 UTC interval
    start_date      = pendulum.datetime(2026, 1, 1, tz='UTC'),
    catchup         = False,          # do not create missed scheduled runs
    max_active_runs = 1,              # limits concurrent runs of this DAG
    deadline        = DeadlineAlert(
        # Anchor this runtime alert to the run being queued, not the prior
        # interval's logical date. It alerts; it does not cancel the run.
        reference=DeadlineReference.DAGRUN_QUEUED_AT,
        interval=timedelta(minutes=30),
        callback=AsyncCallback(
            SlackWebhookNotifier,
            kwargs={'text': 'FreshCart pipeline run deadline exceeded'},
        ),
    ),
    tags            = ['daily', 'production', 'silver', 'gold'],
) as dag:
    start = EmptyOperator(task_id='start')
    end   = EmptyOperator(task_id='end')

# Airflow 2.10.x uses different core import paths, for example:
#   from airflow import DAG
#   from airflow.operators.python import PythonOperator
# Airflow 2 SLA syntax is not supported in Airflow 3. Pin the target release
# and provider versions before copying any DAG code.`}</CodeBox>

        <SubSubTitle>Extraction — a parallel task group</SubSubTitle>

        <CodeBox label="dags/freshcart_morning_pipeline.py — extracting from four sources at once">{`with dag:
    with TaskGroup('extract', tooltip='Extract from all source systems') as extract_group:

        def make_extract_task(source: str, pool_slots: int = 1):
            """Factory for extraction tasks — avoids repetition."""
            def extract_fn(**context):
                from pipelines.extract import run_extraction
                start = context['data_interval_start']
                end = context['data_interval_end']
                run_extraction(source=source, start=start, end=end)

            return PythonOperator(
                task_id=f'extract_{source}', python_callable=extract_fn,
                pool='source_db_pool', pool_slots=pool_slots,
                execution_timeout=timedelta(minutes=30),
            )

        extract_orders     = make_extract_task('orders')
        extract_customers  = make_extract_task('customers')
        extract_payments   = make_extract_task('payments')
        extract_deliveries = make_extract_task('deliveries')
        # These can run in parallel, subject to pool and executor capacity.`}</CodeBox>

        <SubSubTitle>Transformation — dbt Silver, then dbt Gold</SubSubTitle>

        <CodeBox label="dags/freshcart_morning_pipeline.py — the dbt layers, run after extraction completes">{`with dag:
    dbt_silver = BashOperator(
        task_id='dbt_silver',
        bash_command=(
            'dbt run --target prod --select staging.* silver.* '
            '--vars \\'{"interval_start": "{{ data_interval_start.isoformat() }}", '
            '"interval_end": "{{ data_interval_end.isoformat() }}"}\\' '
            '&& dbt test --target prod --select staging.* silver.* '
            '--vars \\'{"interval_start": "{{ data_interval_start.isoformat() }}", '
            '"interval_end": "{{ data_interval_end.isoformat() }}"}\\''
        ),
        env={'DBT_PROFILES_DIR': '/etc/dbt'}, append_env=True,
        execution_timeout=timedelta(minutes=45),
    )

    dbt_gold = BashOperator(
        task_id='dbt_gold',
        bash_command=(
            'dbt run --target prod --select gold.* '
            '--vars \\'{"interval_start": "{{ data_interval_start.isoformat() }}", '
            '"interval_end": "{{ data_interval_end.isoformat() }}"}\\' '
            '&& dbt test --target prod --select gold.* '
            '--vars \\'{"interval_start": "{{ data_interval_start.isoformat() }}", '
            '"interval_end": "{{ data_interval_end.isoformat() }}"}\\''
        ),
        env={'DBT_PROFILES_DIR': '/etc/dbt'}, append_env=True,
        execution_timeout=timedelta(minutes=20),
    )`}</CodeBox>

        <Callout type="tip">
          <code>execution_timeout</code> applies to a task attempt, not to the
          complete DAG run. The example's DAG-level Deadline Alert is a
          separate, experimental notification mechanism and does not stop work.
          Load warehouse credentials through an Airflow Connection or a
          configured secrets backend; <code>append_env=True</code> inherits the
          worker environment, so limit secrets exposed to that process. The dbt
          models must actually use the half-open interval variables. Avoid database lookups such as
          <code>Variable.get()</code> while the DAG file is being parsed.
        </Callout>

        <SubSubTitle>Quality checks and the finance notification</SubSubTitle>

        <CodeBox label="dags/freshcart_morning_pipeline.py — final two tasks, wired with XCom">{`def run_quality_checks(**context):
    from pipelines.quality import check_all_gold_tables
    start = context['data_interval_start']
    end = context['data_interval_end']
    result = check_all_gold_tables(start=start, end=end)
    if result.has_anomalies:
        raise ValueError(f'Quality checks failed: {result.summary}')
    context['ti'].xcom_push(key='quality_result', value=result.to_dict())

def notify_finance(**context):
    from pipelines.notifications import send_daily_summary
    start = context['data_interval_start']
    end = context['data_interval_end']
    quality_result = context['ti'].xcom_pull(task_ids='quality_checks', key='quality_result')
    if quality_result is None:
        raise ValueError('Missing quality result; do not send a success summary')
    send_daily_summary(start=start, end=end, quality=quality_result)

with dag:
    quality_checks = PythonOperator(task_id='quality_checks', python_callable=run_quality_checks,
                                     execution_timeout=timedelta(minutes=5))
    notify = PythonOperator(task_id='notify_finance', python_callable=notify_finance)

    # ── the whole graph in one line ───────────────────────────────────────────
    start >> extract_group >> dbt_silver >> dbt_gold >> quality_checks >> notify >> end`}</CodeBox>

        <Output>{`Graph view — freshcart_morning_pipeline, 2026-03-17 02:00 run
start → [extract_orders, extract_customers, extract_payments, extract_deliveries]
      → dbt_silver → dbt_gold → quality_checks → notify_finance → end
Total duration: 38 min 12 s   Status: success`}</Output>

        <SubSubTitle>Pools — controlling resource consumption</SubSubTitle>

        <Para>
          Without pools, 20 tasks all connecting to the same source replica
          simultaneously exhaust its connection limit — some fail, others slow
          down. A pool caps concurrent usage of one shared resource without
          limiting overall task parallelism.
        </Para>

        <CodeBox label="Airflow 3.4.1 CLI — assigning tasks to pools">{`# airflow pools set source_db_pool 5 "Max 5 concurrent source DB tasks"
# airflow pools set snowflake_pool  8 "Max 8 concurrent Snowflake queries"
# airflow pools set api_pool        3 "Max 3 concurrent API calls"

extract_orders = PythonOperator(
    task_id='extract_orders', python_callable=extract_orders_fn,
    pool='source_db_pool', pool_slots=1,   # heavy tasks can consume 2+ slots
)

# A REAL POOL STRATEGY FOR A MEDIUM PLATFORM:
# source_db_pool: 5   snowflake_pool: 8   api_pool: 3   dbt_pool: 2   default_pool: 16`}</CodeBox>
      </section>

      <Divider />

      {/* ── Part 04 — Scheduling Patterns ────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 04 — Scheduling Patterns" />
        <SectionTitle>Scheduling — Cron, Datasets, and Waiting on External Conditions</SectionTitle>

        <Para>
          Airflow 3.4.1 schedules time-based runs through timetables and can
          create data-aware runs from Asset events. A manual trigger creates a
          run; it is not a third timetable. These mechanisms answer different
          questions: when should a run be eligible, what data does it represent,
          and what external condition must be true before work can proceed?
        </Para>

        <SubSubTitle>Cron-based scheduling — the baseline</SubSubTitle>

        <CodeBox label="Airflow 3.4.1 cron schedules, time zones, and catchup">{`schedule = '0 2 * * *'     # daily at 02:00 in the DAG's timezone
schedule = '*/15 * * * *'  # every 15 minutes
schedule = '@daily'        # cron timetable at midnight
schedule = None            # no automatic schedule; a trigger/API can create runs

# Use UTC when the business schedule is an absolute UTC time.
# If the requirement is local wall-clock time (for example, 02:00 in New York),
# use an explicit timezone-aware start_date and test daylight-saving transitions.
# A local-time cron schedule and a fixed timedelta do not mean the same thing
# around DST changes. Airflow timetables define the actual run and interval.

# In Airflow 3.4.1, scheduler.catchup_by_default defaults to False, but a DAG's
# catchup setting and deployment configuration should be made explicit.
# catchup=True creates runs for missed scheduled times; execution concurrency
# is still constrained by DAG, task, executor, pool, and scheduler limits.
# catchup=False avoids creating every missed scheduled run; it does not prohibit
# a separately requested historical backfill.

with DAG(catchup=False, max_active_runs=1, ...): ...`}</CodeBox>

        <SubSubTitle>Asset scheduling — Airflow 3.4.1 (Datasets in Airflow 2.4–2.10)</SubSubTitle>

        <Para>
          Airflow 3 calls these dependencies <strong>Assets</strong>; Airflow 2.4
          through 2.10 calls them <strong>Datasets</strong>. The Airflow 3 SDK
          import is <code>airflow.sdk.Asset</code>. A producer task emits an
          asset update only when that task succeeds; a failed or skipped producer
          does not emit one. The event signals that a task reported success, not
          that the consumer's data contract has been independently verified.
          For a consumer scheduled on several assets, Airflow waits until every
          required asset has been updated at least once since that consumer DAG
          last ran. Repeated events can be coalesced, so the consumer must decide
          whether to process the latest snapshot or each event's explicit range.
        </Para>

        <CodeBox label="Declaring producers and consumers of the same logical asset (Airflow 3)">{`from airflow.sdk import Asset, DAG
from airflow.providers.standard.operators.python import PythonOperator
# Airflow 2.4–2.10 uses Dataset and version-specific imports; do not mix APIs.

ORDERS_SILVER    = Asset('snowflake://freshcart/silver/orders')
CUSTOMERS_SILVER = Asset('snowflake://freshcart/silver/customers')
PAYMENTS_SILVER  = Asset('snowflake://freshcart/silver/payments')

# Producer DAG: publish and validate the table before the task succeeds.
with DAG(
    dag_id='orders_silver_pipeline',
    schedule='0 2 * * *',
    start_date=pendulum.datetime(2026, 1, 1, tz='UTC'),
    catchup=False,
) as orders_dag:
    load_orders = PythonOperator(task_id='load_orders', python_callable=run_orders_pipeline,
                                  outlets=[ORDERS_SILVER])

# The list is an AND condition: all three assets need a new event since the
# consumer's previous run. Use the right interval/version for each source.
with DAG(
    dag_id='gold_daily_revenue',
    schedule=[ORDERS_SILVER, CUSTOMERS_SILVER, PAYMENTS_SILVER],
    start_date=pendulum.datetime(2026, 1, 1, tz='UTC'),
    catchup=False,
) as gold_dag:
    build_gold = PythonOperator(task_id='build_gold_revenue', python_callable=run_gold_pipeline)`}</CodeBox>

        <Callout type="tip">
          Use Assets when a downstream DAG should react to a successfully
          completed producer task and its data dependency is meaningful. Put
          validation before the asset-emitting task succeeds. For a row-count
          condition, validate the threshold in the producer and fail or skip
          deliberately; an Asset event alone cannot encode &ldquo;only trigger if
          more than 10,000 rows loaded.&rdquo; Verify whether coalescing events fits
          the consumer's freshness and correction contract.
        </Callout>

        <SubSubTitle>Sensors — waiting for a file, another DAG, or a custom condition</SubSubTitle>

        <Para>
          Choose a sensor mode from its wait duration, polling interval, provider
          support, and available resources. <code>poke</code> occupies a worker slot
          for the whole wait and can suit short, frequent checks. <code>reschedule</code>
          releases the slot between checks but still starts a task attempt for
          each poll. A provider's deferrable sensor can wait through the
          triggerer without holding a worker slot during the deferred period;
          it requires a running triggerer and a sensor implementation that
          supports deferral.
        </Para>

        <CodeBox label="Airflow 3.4.1 sensors — use a matching provider and choose the wait mode">{`from airflow.providers.amazon.aws.sensors.s3 import S3KeySensor
from airflow.providers.standard.sensors.external_task import ExternalTaskSensor

wait_for_vendor_file = S3KeySensor(
    task_id='wait_for_shipfast_weekly_file',
    bucket_name='freshcart-landing',
    bucket_key='shipfast/weekly_deliveries_{{ ds_nodash }}.csv',
    poke_interval=300, timeout=7200,
    mode='reschedule',   # releases the worker slot between checks
    soft_fail=False,     # timeout is a failure; alert and gate publication
)

wait_for_upstream = ExternalTaskSensor(
    task_id='wait_for_orders_silver', external_dag_id='orders_silver_pipeline',
    external_task_id='load_orders', allowed_states=['success'],
    mode='reschedule', poke_interval=60, timeout=3600,
)`}</CodeBox>

        <CodeBox label="Deferrable sensor — only when the provider supports it and a triggerer is running">{`from airflow.providers.standard.sensors.filesystem import FileSensor

wait_for_local_file = FileSensor(
    task_id='wait_for_local_file',
    filepath='/data/incoming/orders.csv',
    poke_interval=60,
    timeout=7200,
    deferrable=True,
)

# Deferrable support is operator/provider-specific. If the triggerer or
# compatible sensor implementation is unavailable, use a supported mode and
# account for its worker-slot and polling costs.`}</CodeBox>

        <Callout type="warning">
          <code>soft_fail=True</code> changes a sensor timeout to <code>SKIPPED</code>,
          not success. The downstream result then depends on trigger rules and
          DAG leaf tasks. Do not let a skipped freshness check make a required
          data publication appear complete.
        </Callout>

        <CodeBox label="Airflow 3.4.1 — PythonSensor waiting on a custom condition">{`from airflow.providers.standard.sensors.python import PythonSensor

def check_source_row_count(**context) -> bool:
    """Return True once the expected source interval is ready."""
    start = context['data_interval_start']
    end   = context['data_interval_end']
    count = get_source_row_count(start=start, end=end)
    if count >= 1000:
        return True
    print(f'Source has {count} rows for [{start}, {end}) — waiting for the contract threshold')
    return False

wait_for_data = PythonSensor(
    task_id='wait_for_source_data', python_callable=check_source_row_count,
    poke_interval=180, timeout=7200, mode='reschedule',
)`}</CodeBox>

        <Output>{`Task log — wait_for_source_data, poll 4 of ~24:
Source has 640 rows — waiting for at least 1000
[reschedule] releasing worker slot, will check again in 180s
...
Source has 1120 rows — condition met, proceeding`}</Output>

        <TryThis>
          For a 2-second health check and a 30-minute vendor-file wait, compare
          <code>poke</code>, <code>reschedule</code>, and a provider-supported
          deferrable sensor. Which deployment component and worker costs change
          your choice? What should happen if the file never arrives?
        </TryThis>
      </section>

      <Divider />

      {/* ── Part 05 — Backfills and Reruns ───────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 05 — Backfills and Reruns" />
        <SectionTitle>Backfills — Processing Historical Data Correctly</SectionTitle>

        <Para>
          A backfill creates runs for historical schedule dates. In Airflow
          3.4.1 it is an explicit operation with a reprocessing policy and its
          own concurrency setting. It is distinct from scheduler catchup and
          does not automatically coordinate every downstream DAG. Treat it as
          a planned data change: define the source snapshot, target intervals,
          write policy, publication gate, and rollback/reconciliation plan first.
        </Para>

        <SubSubTitle>Running a backfill from the CLI</SubSubTitle>

        <CodeBox label="Airflow 3.4.1 backfill — choose which existing runs may be reprocessed">{`airflow backfill create --dag-id freshcart_morning_pipeline \\
    --from-date 2026-01-01 --to-date 2026-03-16 \\
    --reprocess-behavior failed \\
    --max-active-runs 3

# Preview the schedule dates considered by the dry run before creating them:
airflow backfill create --dag-id freshcart_morning_pipeline \\
    --from-date 2026-01-01 --to-date 2026-03-16 \\
    --reprocess-behavior failed --max-active-runs 3 --dry-run

# Reprocess one date only when policy allows it:
airflow backfill create --dag-id freshcart_morning_pipeline \\
    --from-date 2026-03-15 --to-date 2026-03-15 \\
    --reprocess-behavior completed --max-active-runs 1

# Airflow 2.x uses the legacy CLI family and flags. Check that release's help;
# do not paste the Airflow 3 command into a 2.x environment.`}</CodeBox>

        <Output>{`Illustrative policy review, not actual Airflow CLI output:
Backfill: freshcart_morning_pipeline, 2026-01-01 → 2026-03-16
Example assumption: one logical date per calendar day, including both bounds
Reprocess behavior: failed (create missing runs and replace failed runs)
Backfill max_active_runs: 3
[1] 2026-01-01 ... eligible interval: included
[2] 2026-01-02 ... existing successful run: not reprocessed by this policy
...
[75] 2026-03-16 ... eligible interval: included

Airflow's dry run prints candidate dates, not these per-date policy outcomes.
Actual dates depend on the timetable and timestamp bounds. Successful runs are
kept by the 'failed' policy; queued or running runs are not duplicated.`}</Output>

        <SubSubTitle>Clearing tasks and triggering manual runs</SubSubTitle>

        <CodeBox label="Airflow 3.4.1 — clear task instances and pass explicit repair parameters">{`        # Check 'airflow tasks clear --help' for your pinned release before execution.
# A clear changes task-instance state; it does not create a new business interval.
airflow tasks clear freshcart_morning_pipeline \\
            -t '^dbt_gold$' \\
            -s 2026-03-16 -e 2026-03-16 -y

# Manual trigger with custom configuration:
airflow dags trigger --dag-id freshcart_morning_pipeline \\
    --conf '{"interval_start": "2026-03-16T02:00:00Z", "interval_end": "2026-03-17T02:00:00Z", "force_full_reload": true}'

# Validate explicit repair boundaries; do not assume conf changes the timetable.
def run_fn(**context):
    conf         = context['dag_run'].conf or {}
    interval_start = parse_utc(conf['interval_start'])
    interval_end   = parse_utc(conf['interval_end'])
    if interval_start >= interval_end:
        raise ValueError('Repair interval must have start < end')
    force_reload = conf.get('force_full_reload', False)`}</CodeBox>

        <SubSubTitle>Five controls a safe backfill needs</SubSubTitle>

        <CodeBox label="Backfill correctness — run identity, reprocessing, workload, dependency, and publication controls">{`1. DEFINE THE DATA AND REPROCESSING CONTRACT
   A run date is not enough. Pin the timetable, half-open data interval,
   source snapshot/version, transformation version, and intended correction rule.
   Airflow 3.4.1 supports 'none', 'failed', and 'completed' reprocessing behavior.
   The command's policy controls which DagRuns it creates; destination logic still
   must prevent duplicate or stale business effects.

2. BOUND THE WORKLOAD
   90 intervals at 10 minutes each and 3 concurrent runs is an idealized lower
   bound of about 5 hours (ceil(90 / 3) × 10 minutes). Real time is longer when
   tasks serialize, sources throttle, pools are full, runs retry, or scheduled
   work shares capacity. Backfill max_active_runs is independent of the DAG's
   max_active_runs in Airflow 3.4.1; also account for pools and source quotas.

3. PLAN CROSS-DAG DEPENDENCIES
   A backfill command targets one DAG. It does not create a coordinated
   historical replay of every downstream DAG. Sequence producer and consumer
   backfills deliberately, or verify that the deployed asset/sensor dependency
   and its event/interval semantics cover the historical repair.

4. VERIFY SOURCE RETENTION
   Confirm the requested history still exists in the source, CDC log/archive,
   snapshot, or landing zone. A replication slot or log-retention policy may not
   retain enough history for a long repair; use an approved snapshot or bulk
   extract when the original change stream is no longer available.

5. CONTROL PUBLICATION AND OVERLAP
   A live scheduled run and a repair can target the same partition. Build into
   isolated staging, validate counts/cohorts and source version, then publish
   through one writer/commit policy that rejects stale output. Keep a run
   manifest so an interrupted repair can be reconciled rather than guessed.`}</CodeBox>
      </section>

      <Divider />

      {/* ── Part 06 — Dynamic Task Mapping ───────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 06 — Dynamic Task Mapping" />
        <SectionTitle>Dynamic Task Mapping — Generating Tasks at Runtime</SectionTitle>

        <Para>
          Dynamic task mapping (introduced in Airflow 2.3) lets the scheduler
          create task instances from an upstream task's runtime output. In this
          Airflow 3.4.1 example, FreshCart reads a bounded list of active stores
          and creates one independently tracked task instance per store. Unlike
          a loop in DAG-file code, task-generated mapping does not fetch the
          runtime list during DAG parsing.
        </Para>

        <SubSubTitle>Mapping over a runtime-fetched list</SubSubTitle>

        <CodeBox label="Airflow 3.4.1 — process each active store from a bounded runtime list">{`import pendulum
from airflow.sdk import (
    CronDataIntervalTimetable,
    DAG,
    get_current_context,
    task,
)

with DAG(
    dag_id='process_all_stores',
    schedule=CronDataIntervalTimetable('0 6 * * *'),
    start_date=pendulum.datetime(2026, 1, 1, tz='UTC'),
    catchup=False,
):

    @task
    def get_active_stores() -> list[str]:
        # Return only compact identifiers. Bound and validate the list before
        # Airflow stores it for the scheduler to expand.
        conn = get_db_connection()
        try:
            rows = conn.execute(
                "SELECT store_id FROM reference.stores WHERE is_active = TRUE ORDER BY store_id LIMIT 501"
            ).fetchall()
        finally:
            conn.close()
        stores = [row[0] for row in rows]
        if len(stores) > 500:
            raise ValueError(f'Expected a bounded store list; got {len(stores)}')
        return stores

    @task
    def process_store_data(store_id: str) -> dict:
        context = get_current_context()
        start = context['data_interval_start']
        end = context['data_interval_end']
        result = run_store_pipeline(store_id=store_id, start=start, end=end)
        return {'store_id': store_id, 'rows_written': result.rows_written}

    @task
    def aggregate_results(store_results: list[dict]) -> None:
        total = sum(r['rows_written'] for r in store_results)
        print(f'All stores complete: {len(store_results)} stores, {total} total rows')

    stores = get_active_stores()
    store_results = process_store_data.expand(store_id=stores)
    aggregate_results(store_results)
`}</CodeBox>

        <Output>{`Graph view: process_all_stores, 2026-03-17
get_active_stores → process_store_data[0..9] (parallel, per store) → aggregate_results
All stores complete: 10 stores, 812,400 total rows`}</Output>

        <SubSubTitle>Mapping over multiple parameters at once</SubSubTitle>

        <CodeBox label="expand_kwargs — one task per parameter combination">{`@task
def process_store_category(store_id: str, category: str) -> dict:
    return run_pipeline(store_id=store_id, category=category)

combinations = [
    {'store_id': 'ST001', 'category': 'grocery'},
    {'store_id': 'ST001', 'category': 'beverages'},
    {'store_id': 'ST002', 'category': 'grocery'},
]
results = process_store_category.expand_kwargs(combinations)   # 3 task instances`}</CodeBox>

        <Callout type="warning">
          Use mapping when each entity benefits from independent retries,
          observability, and resource limits. A loop inside one task can be
          cheaper for tiny homogeneous work, but failures and retries then apply
          to that whole task. Airflow 3.4.1's <code>[core] max_map_length</code>
          defaults to 1,024; the actual safe scale also depends on scheduler,
          metadata database, executor, pool, and downstream capacity. Chunk
          large inputs and benchmark the deployed system instead of treating
          1,000 as a universal performance cliff.
        </Callout>

        <Para>
          Mapping also has data-shape limits: the upstream output used to expand
          tasks must be serializable and stored through the configured XCom
          backend. Do not return a large source table or one object per raw row.
          Return compact work descriptors (for example, partition IDs), then
          let each mapped task read its own bounded input from durable storage.
        </Para>
      </section>

      <Divider />

      {/* ── Part 07 — XCom and Task Communication ────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 07 — XCom" />
        <SectionTitle>XCom — Passing Data Between Tasks</SectionTitle>

        <Para>
          XCom (cross-communication) lets tasks pass small pieces of data to
          downstream tasks. The emphasis is on <em>small</em> — XCom lives in the
          metadata database and is for run statistics, status flags, and file
          paths, never for DataFrames or large result sets.
        </Para>

        <SubSubTitle>Push and pull — the manual API</SubSubTitle>

        <CodeBox label="Pushing metrics, pulling them downstream">{`from airflow.sdk import get_current_context

def extraction_task():
    context = get_current_context()
    start = context['data_interval_start']
    end = context['data_interval_end']
    result = run_extraction(start=start, end=end)
    context['ti'].xcom_push(key='rows_extracted', value=result.rows_extracted)
    context['ti'].xcom_push(key='rows_rejected', value=result.rows_rejected)
    # Keep XCom values small: counts and identifiers, not the extracted rows.
    # Airflow 3 task code uses the Task SDK interface rather than editing XCom
    # records through the metadata database model.

def quality_check_task(**context):
    ti = context['ti']
    rows_extracted = ti.xcom_pull(task_ids='extract_orders', key='rows_extracted')
    rows_rejected  = ti.xcom_pull(task_ids='extract_orders', key='rows_rejected')
    if rows_extracted is None or rows_rejected is None:
        raise ValueError('Missing extraction metrics; do not infer an empty successful result')
    if type(rows_extracted) is not int or type(rows_rejected) is not int:
        raise ValueError('Extraction metrics must be integer row counts')
    if rows_extracted < 0 or rows_rejected < 0 or rows_rejected > rows_extracted:
        raise ValueError('Inconsistent extraction metrics')
    if rows_extracted == 0:
        raise ValueError('No rows extracted — possible source outage')

    rejection_rate = rows_rejected / rows_extracted
    if rejection_rate > 0.05:
        raise ValueError(f'Rejection rate {rejection_rate:.1%} exceeds 5% threshold')`}</CodeBox>

        <SubSubTitle>The TaskFlow API — return values are XCom automatically</SubSubTitle>

        <CodeBox label="Airflow 3.4.1 TaskFlow — return values flow as XCom">{`from airflow.sdk import get_current_context, task

@task
def extract_orders() -> dict:
    context = get_current_context()
    result = run_extraction(
        start=context['data_interval_start'],
        end=context['data_interval_end'],
    )
    return {'rows_extracted': result.rows_extracted, 'rows_rejected': result.rows_rejected}

@task
def quality_check(extraction_result: dict) -> None:
    if extraction_result['rows_extracted'] == 0:
        raise ValueError('No rows extracted')

# In the DAG:
result = extract_orders()
quality_check(result)   # result is passed as XCom automatically`}</CodeBox>

        <SubSubTitle>Keep payloads out of the metadata database</SubSubTitle>

        <CodeBox label="Never push large data — push a reference to it instead">{`from airflow.sdk import get_current_context, task

# BAD — passing 500 MB through the metadata database
@task
def load_data_bad():
    context = get_current_context()
    df = pd.read_csv('s3://bucket/orders.csv')
    context['ti'].xcom_push(key='dataframe', value=df.to_dict())   # bloats/slows the metadata DB

# GOOD — write the data, push only the path
@task
def load_data_good():
    context = get_current_context()
    df = pd.read_csv('s3://bucket/orders.csv')
    output_path = f's3://bucket/tmp/run-{context["run_id"]}/orders.parquet'
    df.to_parquet(output_path)
    context['ti'].xcom_push(key='output_path', value=output_path)`}</CodeBox>

        <Output>{`load_data_bad pushes a serialized DataFrame (hundreds of MB) into a single
XCom value. The result may fail during serialization/storage or create avoidable
database, scheduler, and task-read pressure; the exact behavior depends on the
configured backend and provider. load_data_good writes the data durably and passes
a small path/reference. Airflow also supports object-storage XCom backends, but
they do not turn XCom into a substitute for a governed data product or manifest.`}</Output>

        <Callout type="tip">
          Airflow documents XCom as suitable for small values and recommends
          object storage when larger values are necessary. There is no universal
          byte ceiling to memorize: storage engine, serialization, provider,
          configuration, and deployment determine actual limits. Prefer a
          versioned output URI plus a small manifest/checksum, and define cleanup
          and permissions for any external payload.
        </Callout>
      </section>

      <Divider />

      {/* ── Part 08 — Orchestration Tools Comparison ─────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 08 — Orchestration Tool Landscape" />
        <SectionTitle>Airflow vs Prefect vs Dagster — Choosing the Right Tool</SectionTitle>

        <Para>
          These tools offer different workflow models and deployment choices;
          the table is a decision aid, not a market-share ranking or a claim that
          one tool is best for every data team. Capabilities and hosted offerings
          change, so verify the exact product and version you plan to operate.
          Airflow's asset events, Prefect's flow/task model, and Dagster's
          software-defined assets are useful starting points for comparison.
        </Para>

        <CompareTable
          headers={[
            { label: 'Dimension' },
            { label: 'Airflow', color: '#00add4' },
            { label: 'Prefect', color: '#7b61ff' },
            { label: 'Dagster', color: '#f97316' },
          ]}
          keys={['dim', 'airflow', 'prefect', 'dagster']}
          rows={[
            { dim: 'Workflow model', airflow: 'DAGs and task instances; Airflow 3 also models data dependencies with Assets', prefect: 'Python flows and tasks with orchestration state and deployment options', dagster: 'Jobs and software-defined assets with materialization and partition concepts' },
            { dim: 'Local and production shape', airflow: 'A local install can use a simple executor; production components and workers depend on the selected executor', prefect: 'Flows can run locally; deployments and remote execution require the selected Prefect server/cloud and worker setup', dagster: 'Definitions can be developed locally; schedules, sensors, and production execution use a configured instance and daemon' },
            { dim: 'Dynamic work', airflow: 'Dynamic Task Mapping creates runtime task instances with a configured map limit', prefect: 'Python control flow can express dynamic work; inspect task state and retries at the chosen task boundary', dagster: 'Partitions, asset jobs, and dynamic orchestration represent data-oriented work' },
            { dim: 'Data dependencies', airflow: 'Asset events represent task-declared updates; they do not prove the data contract', prefect: 'Flows/tasks can express dependencies; assess whether asset lineage is a required first-class concept', dagster: 'Software-defined assets make materializations and asset dependencies central concepts' },
            { dim: 'Testing and operations', airflow: 'Test DAG parsing and task logic separately; deployment configuration still matters', prefect: 'Test Python flow/task logic and the deployment/execution configuration separately', dagster: 'Test asset/op logic and separately validate instance, resources, schedules, and sensors' },
            { dim: 'Evaluate when', airflow: 'Existing Airflow expertise, provider integrations, DAG-based scheduling, and operational fit meet the requirements', prefect: 'The flow/task model and available execution/deployment modes fit the team\'s workflows', dagster: 'Asset lineage, partitions, and materialization-oriented workflows fit the team\'s data model' },
          ]}
        />

        <Callout type="tip">
          <strong>For interviews</strong>, explain how you would compare a
          candidate orchestrator against the team's current job descriptions,
          provider requirements, data-dependency model, deployment skills,
          reliability targets, and operating cost. Avoid claiming a tool is
          universally dominant or that local development removes production
          infrastructure requirements.
        </Callout>
      </section>

      <Divider />

      {/* ── Part 09 — Misconceptions ──────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="myth">
        <SectionTag text="// Part 09 — Misconceptions" />
        <SectionTitle>Five Misconceptions About Orchestration</SectionTitle>

        {[
          {
            wrong: '"logical_date is just a fancy name for when the DAG happened to run"',
            right: 'The timetable defines the logical date and interval. In Airflow 3.4.1, a bare cron string uses a trigger timetable by default, where a run at 06:00 can have a zero-width interval at 06:00. An explicit CronDataIntervalTimetable can instead represent the previous completed 06:00-to-06:00 window. Manual triggers also need their supplied business date/range validated; do not infer it from logical_date alone.',
          },
          {
            wrong: '"Sensors are the correct tool for any cross-DAG dependency"',
            right: 'Airflow 3.4.1 Assets can express a successful producer task\'s data update without polling. Use a sensor when the dependency is an external condition or task state that is not represented by an Asset. For waiting, choose poke, reschedule, or a provider-supported deferrable operator based on latency, worker capacity, and triggerer availability; no mode is universally best.',
          },
          {
            wrong: '"catchup=True is a safe default because Airflow will just handle whatever backlog exists"',
            right: 'With catchup=True, the scheduler can create runs for missed scheduled times; actual concurrent execution remains bounded by the DAG, task, pool, executor, and scheduler limits. Airflow 3.4.1 defaults scheduler.catchup_by_default to False, but the DAG and deployment settings should be explicit. Use the versioned backfill command and reprocessing policy when you deliberately need historical runs.',
          },
          {
            wrong: '"XCom is fine for passing a DataFrame between tasks since Airflow handles serialization"',
            right: 'The default XCom backend stores values in the metadata database and XCom is designed for small values, not dataframes. The actual behavior and limits depend on storage and serialization configuration; Airflow also supports object-storage XCom backends. Prefer durable, versioned data files or tables and pass a small URI/manifest reference.',
          },
          {
            wrong: '"Dynamic task mapping and a for loop inside one PythonOperator are basically the same thing"',
            right: 'A loop inside one task shares a task attempt, log, and failure boundary; .expand() creates separately tracked task instances. Mapping also adds scheduler and metadata work and is bounded by max_map_length (1,024 by default in Airflow 3.4.1). Choose based on failure isolation and workload size, then chunk and benchmark large inputs.',
          },
        ].map((item, i) => (
          <div key={i} style={{
            background: 'var(--surface)', border: '1px solid var(--border)',
            borderRadius: 10, padding: '20px 24px', marginBottom: 16,
          }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--red)', marginBottom: 8, fontFamily: 'var(--font-mono)' }}>
              ✕ &quot;{item.wrong}&quot;
            </div>
            <div style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.7 }}>{item.right}</div>
          </div>
        ))}
      </section>

      <Divider />

      {/* ── Part 10 — Real World ──────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="story">
        <SectionTag text="// Part 10 — Real World" />
        <div style={{
          fontSize: 10, fontWeight: 700, letterSpacing: '.12em',
          textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 12,
          fontFamily: 'var(--font-mono)',
        }}>
          💼 What This Looks Like at Work
        </div>
        <SectionTitle>Debugging a DAG That Runs Slower Every Week</SectionTitle>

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
            Scenario — FreshCart · Morning pipeline getting slower every week
          </div>

          <Para>
            FreshCart's business freshness deadline is 10:30 PM America/New_York
            on the previous local calendar day. These illustrative March timings
            occur during daylight time; the pipeline stores and reports UTC
            timestamps as well. This is a business deadline, not Airflow's
            removed task-SLA feature. It used to complete by 10:10 PM local time.
            Over four weeks it finished at 10:14, 10:21, 10:28, and then 10:34
            PM, missing the target. No code was changed. You are asked to investigate.
          </Para>

          <Callout type="tip">
            The SQL below is a read-only Airflow 3.4.1 PostgreSQL metadata-schema
            diagnostic for this exercise, not a stable integration contract.
            Use the supported Airflow REST API, UI, or exported metrics for
            production integrations, and do not query the metadata database
            from task code.
          </Callout>

          <CodeBox label="Step 1-2 — isolating which task is actually slow">{`          -- Historical wall-clock run durations from the Airflow metadata DB:
-- (illustrative, read-only PostgreSQL query for the pinned Airflow 3.4.1 schema)
          -- start_date is actual execution time; logical_date identifies the scheduled interval.
          SELECT DATE(start_date) started_date,
       ROUND(EXTRACT(EPOCH FROM end_date - start_date) / 60.0, 1) total_minutes
FROM dag_run WHERE dag_id = 'freshcart_morning_pipeline' AND state = 'success'
            AND start_date > NOW() - INTERVAL '30 days'
          ORDER BY start_date DESC;
-- 2026-03-17: 64 min ← freshness deadline missed   2026-03-10: 51 min
-- 2026-02-24: 38 min ← was within the target
-- total duration grew 68% in 3 weeks — something is scaling linearly

-- Break duration down by task (task_instance schema is also version-specific):
SELECT ti.task_id, DATE(dr.start_date) started_date, ROUND(ti.duration / 60.0, 1) minutes
FROM task_instance ti
JOIN dag_run dr ON dr.dag_id = ti.dag_id AND dr.run_id = ti.run_id
WHERE ti.dag_id = 'freshcart_morning_pipeline' AND ti.state = 'success'
  AND ti.task_id IN ('extract_orders', 'dbt_silver', 'dbt_gold');
-- extract_orders: 8 → 8 → 8 → 8 min   (stable)
-- dbt_silver:    12 → 15 → 18 → 22 min ← growing linearly
-- dbt_gold:       4 → 4 → 4 → 4 min   (stable)`}</CodeBox>

          <CodeBox label="Step 3-5 — finding the model, then the actual query pattern">{`# dbt_silver's own log shows which model inside it is slow:
# Model staging.stg_orders completed in 42s
# Model silver.orders completed in 1280s   ← THIS ONE

-- Source table growth:
SELECT DATE(created_at) date, COUNT(*) daily_new_orders FROM raw.orders
GROUP BY 1 ORDER BY 1 DESC LIMIT 30;
-- FreshCart is growing: 48k/day → 52k → 56k → 60k

-- silver.orders model SQL:
-- SUM(order_amount) OVER (PARTITION BY store_id, month ORDER BY created_at)
-- This window function reads ALL historical orders on every run —
-- as the table grows, the model gets slower even though only today's rows are new.`}</CodeBox>

          <Output>{`Fix: keep Silver at the order-row grain and recompute only affected Gold partitions.
  silver.orders:              validate and merge new/corrected order versions
  gold.monthly_store_revenue: recompute affected store-months; persist the published result

After the illustrative change:
2026-03-18  freshcart_morning_pipeline  2340s  39 min  ← measured target must be verified`}</Output>

          <Para>
            The investigation used Airflow&rsquo;s metadata database to isolate the
            slow task, dbt logs to isolate the slow model, and SQL analysis to
            understand the growth pattern. The fix was architectural: preserve
            order-level facts in Silver and maintain a Gold aggregation that
            recomputes only affected partitions, with a full-reconciliation path
            for late corrections. A materialized result is persisted, but its
            computation still runs when scheduled; it does not run only once.
            The synthetic timings are a worked case, not a claim about a real
            company's production telemetry.
          </Para>
        </div>
      </section>

      <Divider />

      {/* ── Part 11 — Interview Prep ──────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="prep">
        <SectionTag text="// Part 11 — Interview Prep" />
        <SectionTitle>5 Interview Questions — With Complete Answers</SectionTitle>

        {[
          {
            q: 'Q1. What is a DAG in Airflow and how does it differ from a simple cron job?',
            a: `A DAG (Directed Acyclic Graph) declares tasks and directed dependencies: a downstream task becomes eligible according to its upstream states and trigger rule. Acyclic means the dependency graph has no circular path. In Airflow 3.4.1, the DAG processor parses DAG code from a bundle, the scheduler creates and schedules runs, and a configured executor dispatches eligible task instances. The API server provides the UI/API. The deployment may co-locate or separate execution processes depending on the executor.

Cron can launch scripts, and those scripts can implement logging, retries, and dependencies. The difference is who owns the state and coordination. Airflow stores task/run state, applies configured retries and timeouts, limits eligible work with pools and concurrency settings, and supports explicit backfills. It does not automatically validate data, quarantine bad records, guarantee a downstream data contract, or create a record-level dead-letter queue.

Version matters for alerts: Airflow 3 removed the old task-SLA feature. Airflow 3.4.1 has experimental Deadline Alerts that notify when a run-level deadline passes but do not cancel a task. The execution_timeout parameter is a per-task-attempt limit, not the total DAG runtime. External monitoring may still be needed for a business freshness objective.

For one independent nightly script, a cron service plus carefully maintained operational code may be simpler. For interdependent workflows with durable state, bounded concurrency, recovery requirements, and shared operations, an orchestrator may justify its deployment and maintenance cost. Choose from the actual reliability and team requirements, not from a claim that every pipeline needs Airflow.`,
          },
          {
            q: 'Q2. What is the Airflow execution date and why does it confuse people?',
            a: `The historical name "execution_date" was renamed to "logical_date" in Airflow 2.2, but the name does not mean wall-clock execution time. In Airflow 3.4.1 the timetable determines the logical date and the run's data interval.

For a bare cron expression "0 6 * * *", Airflow 3.4.1 uses CronTriggerTimetable by default. A run triggered at 06:00 UTC on March 17 has a zero-width interval at that instant and a logical date at the trigger time. If the task must process the previous completed 06:00-to-06:00 window, use CronDataIntervalTimetable("0 6 * * *") explicitly; that run has logical date/data_interval_start March 16 06:00 UTC and data_interval_end March 17 06:00 UTC. Airflow 2.x defaults can differ.

For a scheduled extraction, use the run's explicit interval with a half-open query (start <= event_time < end) so adjacent windows do not overlap. Do not substitute datetime.now() for a historical interval. For a manual run, validate any requested business date/range in dag_run.conf; the manual trigger's logical date and data interval are not guaranteed to equal the user's requested range.

The rule is not "logical_date always equals interval start for every possible run." The rule is to identify the timetable/trigger type, inspect data_interval_start and data_interval_end, and make the extraction contract explicit before reading or publishing data.`,
          },
          {
            q: 'Q3. What are Airflow pools and when would you use them?',
            a: `Airflow pools are named buckets with a fixed number of slots. Tasks assigned to a pool consume slots from that pool. When the pool is full (all slots occupied by running tasks), additional tasks wait in the queue until a slot becomes available. Pools limit concurrent resource usage at the task level, independently of Airflow's overall parallelism settings.

The problem pools solve: Airflow's global parallelism setting limits the total number of concurrent tasks across all DAGs, but it does not by itself limit usage of one shared resource. If 50 Airflow tasks all query the same PostgreSQL read replica, a pool can limit the tasks that use it. The pool is an Airflow scheduling limit, not a database-enforced connection cap; every relevant task must use it, and other clients remain outside its control.

The solution: size a source_db_pool from the replica's safe workload and assign every relevant extraction task to it. Five slots means at most five pool slots are allocated to those Airflow tasks; tasks can consume multiple slots, deferred-task pool behavior is configurable, and the value does not guarantee exactly five database connections. Other tasks not assigned to the pool still follow global/DAG/task concurrency limits.

Typical pools in a medium data platform: source_db_pool (5 slots) to limit concurrent source database connections, snowflake_pool (8 slots) to limit concurrent Snowflake warehouse queries and control compute cost, api_pool (3 slots) to stay within rate limits for external APIs, and dbt_pool (2 slots) to prevent multiple memory-intensive dbt runs from running simultaneously and causing OOM failures.

Pools are created in the Airflow UI or through the CLI supported by the installed Airflow release. They are stored as orchestration configuration and can coordinate tasks across DAGs that use the same pool name. Verify the pool's deferred-task setting, slot weights, and executor behavior before treating the pool as a hard source-system rate limit.`,
          },
          {
            q: 'Q4. How does Airflow handle backfills? What must a pipeline do to support backfills correctly?',
            a: `In Airflow 3.4.1, create a backfill with "airflow backfill create", specifying "--from-date", "--to-date", a reprocessing behavior, and the backfill's "--max-active-runs". The choices are "none" (create only missing runs), "failed" (create missing runs and replace failed runs), and "completed" (create missing runs and replace completed or failed runs). A dry run previews candidate dates, but existing run state and the chosen policy determine which will actually be created. The date bounds are inclusive. Airflow 2.x uses a legacy CLI family; use the documentation and --help for the pinned release.

Correctness depends on more than the CLI. First, define the timetable and exact data interval. In Airflow 3.4.1, a bare cron timetable and an explicit data-interval timetable can represent different windows. Use an explicit interval and source snapshot/version for the repair; validate manual configuration rather than assuming logical_date names the business date.

Second, make the destination replay-safe. A PostgreSQL upsert needs a matching enforced unique arbiter and may need a source-version guard; other warehouses have different constraint and merge semantics. Replaying an interval must not duplicate effects or allow stale data to overwrite newer state.

Third, bound the repair. Backfill max_active_runs is independent of the DAG's limit in Airflow 3.4.1. Pools, executor capacity, source rate limits, current scheduled work, retries, and publication coordination also matter. Backfilling one DAG does not automatically schedule a coordinated historical replay of every downstream DAG.

Finally, confirm the historical source data still exists. A CDC slot/log may not retain the full requested period; an approved snapshot, archive, or bulk extraction may be required. Airflow 3.4.1 exposes experimental backfill options to select the latest DAG bundle version; inspect the pinned CLI and deployment configuration, choose the intended code version explicitly, and record that choice because code version can change output. Stage results, reconcile counts and required cohorts, then publish through a single-writer or version-checked commit policy.`,
          },
          {
            q: 'Q5. Compare Airflow Sensors to Asset scheduling. When would you use each?',
            a: `In Airflow 3.4.1, an Asset represents a logical data dependency. A producer task declares an outlets=[Asset(...)] relationship; when that task succeeds, Airflow emits an update event. A consumer DAG can schedule from one or more Assets. With multiple required Assets, each must have been updated at least once since the consumer's previous run. Events can be coalesced, so the consumer must decide whether to process the latest snapshot or each event's recorded interval. An Asset event does not prove that the table passed a quality contract.

A Sensor is a task that waits for a condition such as a vendor file, API readiness, or another task's state. In poke mode it occupies a worker slot while waiting. In reschedule mode it releases the slot between checks but still polls. A provider-supported deferrable sensor can wait through the triggerer; that triggerer must be deployed, and deferrable support is operator-specific. soft_fail=True makes a timeout SKIPPED, not successful; downstream trigger rules and DAG leaf states determine the final result.

Use Assets for event-driven data dependencies when a successful producer task's update is the right signal. Use a sensor for external conditions or cross-DAG task state that is not represented by an Asset. Use explicit interval/version data to decide what the consumer processes. In Airflow 2.4–2.10, the feature was called Dataset scheduling and uses that release's imports and behavior; pin the version before copying examples.`,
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
            q: 'Writing all the extraction, transformation, and notification logic directly inside the DAG file',
            a: 'In Airflow 3.4.1, the separate DAG processor parses DAG bundles; there is no universal 30-second scheduler parse heartbeat. Top-level DAG code can still run repeatedly during parsing, so expensive imports, network calls, database lookups, or data-dependent work can delay parsing. Keep DAG definitions cheap and move runtime work into tasks. Check the deployed DAG-processor and bundle settings rather than assuming one parse interval.',
          },
          {
            q: 'Leaving a Sensor on the default mode="poke" because it "works fine in testing"',
            a: 'A poke sensor holds a worker slot for its wait; that can be appropriate for a short, frequent check but can starve work when many long waits overlap. Reschedule releases the slot between polls but has polling and scheduling costs. A supported deferrable operator can wait through the triggerer without holding a worker slot, but requires a running triggerer and provider support. Measure wait duration and capacity, set a timeout, and make skip/failure behavior explicit.',
          },
          {
            q: 'Assuming catchup=False means old data will never be processed',
            a: 'catchup=False controls automatic creation of missed scheduled runs; it does not prevent an explicit backfill or a repair workflow. In Airflow 3.4.1 the default deployment setting is catchup_by_default=False, but a DAG can override it. Use the pinned release\'s `airflow backfill create` command, specify its reprocessing behavior, and bound the workload.',
          },
          {
            q: 'Testing a DAG only by triggering it manually in the Airflow UI',
            a: 'A manual trigger does not necessarily have the same logical date or data interval as a scheduled run. The Airflow 3.4.1 timetable and trigger path define the context; a run-level conf value does not automatically replace the interval. Test scheduled and manual paths separately, assert the exact half-open extraction boundaries, and verify backfill behavior with the selected timetable.',
          },
          {
            q: 'Adding a new task to a DAG and assuming it just works without checking pool assignment',
            a: 'A task without the shared-resource pool is outside that pool\'s Airflow scheduling limit; pool assignment is not inherited from neighboring tasks. Assign every relevant task and size pool slots for task weights and executor capacity. A pool does not constrain other clients or guarantee a hard database connection count, so keep source-side limits too.',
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
            error: `Airflow 3.4.1 DAG processor reports a broken DAG — ERROR: No module named 'pipeline.extract' — the DAG is unavailable`,
            cause: 'The DAG bundle or the DAG-processor environment cannot import a package used at DAG-parse time. A separate worker image may also lack a package imported only when a task runs. Airflow 3 separates DAG parsing, scheduler, API server, and task execution; installing a dependency in only one component can leave another component unable to parse or execute the DAG.',
            fix: 'Identify whether the traceback came from the DAG processor or a task worker. Pin and install parse-time dependencies in the DAG-processor environment, and task-time dependencies in the worker image/environment; keep both compatible with the Airflow core and provider constraints. Verify DAG import errors with the CLI/UI supported by the pinned release, then run a parser/serialization check in CI and a task import test in the actual worker image. Do not assume the scheduler container is the parser or worker in every Airflow 3 deployment.',
          },
          {
            error: `All Sensor tasks stuck in 'running' state for hours — Airflow UI shows 100 running tasks, workers are busy but no data is being processed`,
            cause: 'Many long-running sensors are using poke mode, so each holds a worker slot while idle. The impact depends on executor, pool, task concurrency, and how many waits overlap; 100 waits do not imply that every cluster has exactly 100 workers or that the scheduler has no other capacity.',
            fix: 'For waits that do not need second-level polling, consider reschedule mode to release the worker slot between checks. If the installed provider offers a deferrable implementation and a triggerer is running, compare that option as well. Keep poke mode for short, frequent checks when its latency/cost trade-off is justified. Configure a timeout, monitor triggerer/worker capacity, and do not treat a soft-failed skip as successful data readiness.',
          },
          {
            error: `A historical backfill duplicates rows in silver.orders after replaying previously processed intervals`,
            cause: 'The pipeline uses plain INSERT without ON CONFLICT handling. The 30 days of data were already loaded by the original scheduled runs. The backfill re-ran the pipeline for each of those 30 days and inserted all rows again. No unique constraint on order_id means no conflict was detected — all rows were inserted a second time.',
            fix: 'Stop or coordinate writers and preserve a recoverable snapshot before repair. Define the canonical row using an authoritative source version and business tie-breaker; do not select duplicates by physical row location or run a generic DELETE. Build a deduplicated staging replacement, reconcile counts and financial totals, review affected keys, and publish it transactionally or with the target table format\'s commit mechanism. Then enforce the target platform\'s actual key semantics and use a version-guarded idempotent merge. In Airflow 3.4.1, select backfill reprocessing behavior explicitly with `airflow backfill create`; test the exact target statement and repeat run.',
          },
          {
            error: `DAG catchup=True creates hundreds of DagRuns when unpaused after a 2-week vacation — scheduler overwhelmed, other DAGs delayed`,
            cause: 'If the DAG has catchup=True, a 15-minute UTC schedule can represent 14 × 24 × 4 = 1,344 missed scheduled times. Airflow may create runs for those times, but that arithmetic is not a promise that 1,344 tasks run concurrently. Actual scheduling and execution are bounded by Airflow configuration, task/DAG limits, pools, executor capacity, existing run state, and source-system limits. In Airflow 3.4.1, the deployment default scheduler.catchup_by_default is False; a DAG can explicitly override it.',
            fix: 'Decide whether missed intervals should be created automatically and set `catchup` explicitly on the DAG. If history must be repaired, use Airflow 3.4.1 `airflow backfill create` with a reviewed date range, reprocessing policy, and backfill `--max-active-runs`; remember that this limit is independent of the DAG-level limit. Coordinate pools, source quotas, scheduled work, publication, and downstream DAGs. Monitor the actual queue rather than assuming all missed runs start at once.',
          },
          {
            error: `A task pushing a large object to XCom — a serialized pandas DataFrame, a big list of dicts, a large query result set — either fails outright or silently bloats the metadata database and slows every task that reads XCom`,
            cause: 'The default XCom backend stores serialized values in the Airflow metadata database. XCom is designed for small inter-task values, not a data-transfer channel. A large payload may fail serialization/storage or increase database and task-read costs; exact behavior depends on the backend, provider, and configuration. Airflow also supports object-storage XCom backends, which still require access, retention, and cleanup policies.',
            fix: 'Write large data to governed durable storage and pass a small versioned URI or manifest reference through XCom. Include the run/partition identity and a checksum or row-count contract when useful; ensure downstream tasks can read the object and that cleanup respects retention. Use an object-storage XCom backend only when its lifecycle and access semantics fit the use case. Do not cite database-specific byte ceilings as an Airflow-wide limit.',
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
            }}>{item.error}</div>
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

      <DEWorkshop title="Schedule a data interval, then backfill it safely"
        objective="Distinguish run time from the interval being processed and make dependencies represent valid data."
        prerequisites="Fixed extraction windows, idempotent writes, retries and publication checks.">
        <p>A daily pipeline triggered on January 3 may process January 2. A manual backfill run in February can process that same interval. Compute input boundaries from the run's explicit interval, not from the worker's current clock.</p>
        <WorkshopCode>{`Interval: [2026-01-02T00:00:00Z, 2026-01-03T00:00:00Z)
extract(interval) -> validate_manifest -> transform_to_staging
                                         |
                                         v
reconcile_checks ---------------------> publish_version -> notify_consumers

Backfill parameters:
  start/end intervals, source snapshot/version, code version
  maximum active runs, source connection pool, sink writer limits
  expected correction policy and validation before publication`}</WorkshopCode>
        <p>Use half-open intervals so adjacent runs do not both include midnight. The interpretation of logical date and data intervals depends on the timetable and trigger type; manually triggered or event-driven runs must not be assumed to follow one daily cron rule. Match code examples to the installed orchestration version.</p>
        <WorkshopCode language="python" expectedOutput={"first_interval=['before_midnight']\nsecond_interval=['midnight']\npublish_before_reconcile=False\nnotify_before_publish=False\npublished=run-2026-01-02\nnotify_after_publish=True"}>{`from datetime import datetime, timedelta, timezone

start = datetime(2026, 1, 2, tzinfo=timezone.utc)
split = start + timedelta(days=1)
end = split + timedelta(days=1)
events = [
    ("before_midnight", split - timedelta(seconds=1)),
    ("midnight", split),
]
first = [name for name, at in events if start <= at < split]
second = [name for name, at in events if split <= at < end]

requires = {
    "validate_manifest": {"extract"},
    "transform_to_staging": {"validate_manifest"},
    "reconcile_checks": {"transform_to_staging"},
    "publish_version": {"reconcile_checks"},
    "notify_consumers": {"publish_version"},
}
completed = {"extract", "validate_manifest", "transform_to_staging"}
ready = lambda task: requires[task] <= completed
publish_before_reconcile = ready("publish_version")
notify_before_publish = ready("notify_consumers")

published = None
completed.add("reconcile_checks")
if ready("publish_version"):
    # Model one version-pointer commit; use the target's atomic commit protocol.
    published = "run-2026-01-02"
    completed.add("publish_version")

print(f"first_interval={first}")
print(f"second_interval={second}")
print(f"publish_before_reconcile={publish_before_reconcile}")
print(f"notify_before_publish={notify_before_publish}")
print(f"published={published}")
print(f"notify_after_publish={ready('notify_consumers')}")`}</WorkshopCode>
        <h3>Practice: a repair collides with the live schedule</h3>
        <p>A historical backfill and the current daily run both write the same output partition. Explain the coordination mechanism and which run should publish.</p>
        <WorkshopAnswer>
          <p>Use a shared writer policy covering both scheduled and manual work. Build isolated staging outputs, validate them and publish through one coordinator or optimistic table commit. Give each run a manifest and reject stale publication when a newer authorized version already exists. A dependency on a task reporting success is useful only if that task also verifies its promised data contract.</p>
          <p>Assessment: simulate an upstream failure, a skipped optional task and a retry after output commit. Check downstream trigger rules deliberately. Backfill every missing required interval rather than blindly skipping runs because an earlier one is still active.</p>
        </WorkshopAnswer>
        <p>Reference: <a href="https://airflow.apache.org/docs/apache-airflow/3.4.1/core-concepts/dag-run.html">Airflow 3.4.1 DAG runs and intervals</a>.</p>
      </DEWorkshop>

      <section style={{ marginBottom: 48 }}>
        <SectionTag text="// Official References" />
        <SectionTitle>Apache Airflow 3.4.1 documentation</SectionTitle>
        <ul style={{ color: 'var(--muted)', lineHeight: 1.9, paddingLeft: 24 }}>
          <li><a href="https://airflow.apache.org/docs/apache-airflow/3.4.1/core-concepts/overview.html">Architecture overview</a> — DAG processor, scheduler, executor, API server, metadata database, and deployment shapes.</li>
          <li><a href="https://airflow.apache.org/docs/apache-airflow/3.4.1/authoring-and-scheduling/timetable.html">Timetables</a> and <a href="https://airflow.apache.org/docs/apache-airflow/3.4.1/core-concepts/dag-run.html">DAG runs and data intervals</a>.</li>
          <li><a href="https://airflow.apache.org/docs/apache-airflow/3.4.1/core-concepts/backfill.html">Backfills</a> and the <a href="https://airflow.apache.org/docs/apache-airflow/3.4.1/cli-and-env-variables-ref.html">CLI reference</a> for the pinned release.</li>
          <li><a href="https://airflow.apache.org/docs/apache-airflow/3.4.1/authoring-and-scheduling/assets.html">Assets</a> and <a href="https://airflow.apache.org/docs/apache-airflow/3.4.1/core-concepts/sensors.html">Sensors</a>.</li>
          <li><a href="https://airflow.apache.org/docs/apache-airflow/3.4.1/authoring-and-scheduling/dynamic-task-mapping.html">Dynamic task mapping</a> and <a href="https://airflow.apache.org/docs/apache-airflow/3.4.1/core-concepts/xcoms.html">XComs</a>.</li>
          <li><a href="https://airflow.apache.org/docs/apache-airflow/3.4.1/howto/deadline-alerts.html">Deadline Alerts</a> and the <a href="https://airflow.apache.org/docs/apache-airflow/3.4.1/howto/sla-to-deadlines.html">SLA-to-deadlines migration guide</a>.</li>
        </ul>
      </section>

      <KeyTakeaways items={[
        'An orchestrator adds durable run/task state, dependency evaluation, retries, concurrency controls, recovery, and operational visibility around work. Cron can be sufficient for a small independent job; choose an orchestrator when workflow dependencies, recovery requirements, team operations, and service objectives justify its deployment and maintenance cost.',
        'Airflow 3.4.1 has a required standalone DAG processor that parses DAG bundles, a scheduler that creates runs and submits eligible tasks through its configured executor, an API server for the UI/API, and a metadata database for orchestration state. Worker processes/pods and a triggerer depend on the selected executor and operators; Airflow 2.x has a different architecture. Do not teach one universal five-service topology.',
        'A timetable determines scheduled run times, logical dates, and data intervals. In Airflow 3.4.1 a bare cron schedule defaults to CronTriggerTimetable and can produce a zero-width interval; an explicit CronDataIntervalTimetable represents completed windows. Use data_interval_start/end as the extraction contract, and validate manual-run configuration instead of inferring a business date from logical_date.',
        'Catchup controls creation of missed scheduled runs; it is not the same as an explicit backfill. Set catchup and DAG concurrency deliberately for the workload. Airflow 3.4.1 defaults scheduler.catchup_by_default to False, while a DAG can override it; pools, task limits, executor capacity, and source quotas also constrain actual work.',
        'Pools allocate scheduler slots to tasks assigned to a named shared-resource pool. Size them from the protected workload and assign every relevant task. A pool is not a database-enforced connection cap: other clients remain outside it, tasks can consume multiple slots, and deferred-task pool behavior is configurable.',
        'Choose sensor waiting behavior from expected latency, polling cost, worker capacity, and provider support. Poke holds a worker slot while waiting; reschedule releases it between polls; a deferrable sensor uses a triggerer when that operator supports deferral. soft_fail=True can turn timeout into SKIPPED, so check downstream trigger rules and publication gates.',
        'Airflow 3 Assets (called Datasets in Airflow 2.4–2.10) express logical data dependencies. A successful producer task can emit an update event, but the event does not itself prove a data-quality contract; multiple required assets and coalesced events also affect consumer scheduling. Use a sensor for external conditions or task-state dependencies that an Asset does not represent.',
        'Dynamic task mapping creates separately tracked task instances from runtime output, unlike a loop inside one task. Airflow 3.4.1 max_map_length defaults to 1,024, but safe scale depends on scheduler, metadata database, executor, pools, and payload size. Return bounded identifiers, chunk large inputs, and benchmark the deployed system rather than applying a universal 1,000-task cutoff.',
        'XCom is designed for small serializable values, not dataframes or bulk query results. Airflow supports object-storage XCom backends, but no universal byte ceiling applies across deployments. Prefer a durable, permissioned, versioned data object or table plus a small URI/manifest/checksum, and define cleanup for external payloads.',
        'Compare Airflow, Prefect, Dagster, and simpler schedulers against the team’s workflow model, asset/lineage needs, integrations, deployment skills, reliability requirements, and operating cost. Product capabilities change; pin and test the chosen versions rather than repeating market-share or tool-superiority claims.',
      ]} />


      {/* ── Next Module CTA ──────────────────────────────────────────────── */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '24px', marginTop: 40 }}>
        <p style={{ fontSize: 10, color: 'var(--muted)', letterSpacing: '.12em', textTransform: 'uppercase', fontFamily: 'var(--font-mono)', fontWeight: 700, margin: '0 0 10px' }}>
          What comes next
        </p>
        <p style={{ fontSize: 15, color: 'var(--text)', lineHeight: 1.85, margin: '0 0 20px' }}>
          Lesson 32 covers data lake architecture — how to design zones that stay useful for years, the raw and processed zone patterns, and the five anti-patterns that turn a data lake into an unmaintainable swamp.
        </p>
        <Link href="/learn/data-engineering/data-lake-architecture" style={{ background: '#00e676', color: '#000', padding: '11px 24px', borderRadius: 7, fontWeight: 700, fontSize: 13, textDecoration: 'none', display: 'inline-block' }}>
          Lesson 32 → Data Lake Architecture — Design, Zones and Anti-Patterns
        </Link>
      </div>
    </LearnLayout>
  )
}
