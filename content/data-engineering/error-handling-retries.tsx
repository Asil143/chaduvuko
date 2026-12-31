import type { Metadata } from 'next'
import { LearnLayout } from '@/components/content/LearnLayout'
import Link from 'next/link'
import { Callout } from '@/components/content/Callout'
import { KeyTakeaways } from '@/components/content/KeyTakeaways'
import { DEWorkshop, WorkshopCode, WorkshopAnswer } from '@/components/content/DEWorkshop'

export const metadata: Metadata = {
  title: 'Error Handling, Retries, and Dead Letter Queues — Data Engineering | Chaduvuko',
  description:
    'Classify failures by operation and context, budget retries against deadlines, protect downstream services, quarantine recoverable records, and make partial outcomes visible.',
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
              minWidth: i === 0 ? 140 : 160,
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

export default function ErrorHandlingRetriesModule() {
  return (
    <LearnLayout
      title="Error Handling, Retries, and Dead Letter Queues"
      description="Context-aware error classification, bounded retries, circuit breakers, DLQ recovery, and visible pipeline outcomes."
      section="Data Engineering — Lesson 30"
      readTime="80 min"
    >

      {/* ── Part 01 — The Error Handling Gap ─────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 01 — The Error Handling Gap" />
        <SectionTitle>The Gap Between a Pipeline That Works and One That Survives Production</SectionTitle>

        <Para>
          A pipeline that handles the happy path is not a production pipeline.
          Production has network timeouts at 3 AM, API rate limits during traffic
          spikes, one malformed row in a batch of 50,000, Snowflake warehouse
          auto-suspended when the pipeline starts, a source database that returns
          503 for 4 minutes during a deploy, and a vendor CSV that arrives with
          an entirely wrong schema once a month.
        </Para>

        <Para>
          The difference between a pipeline that handles these gracefully and one
          that pages you at 3 AM is a well-designed error handling strategy. This
          module builds each layer — classification, retries, circuit breakers,
          dead letter queues, and alerting — around FreshCart&rsquo;s fictional
          payments-ingestion scenario. Example thresholds and vendor behavior are
          illustrative; production policy must reflect the dataset contract,
          service guarantees, and delivery deadline.
        </Para>

        <HighlightBox>
          <div style={{
            fontSize: 14, fontWeight: 800, color: 'var(--text)',
            fontFamily: 'var(--font-display)', marginBottom: 14,
          }}>
            The error handling hierarchy
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12 }}>
            {[
              { level: '1', name: 'Record validation', color: '#facc15', desc: 'A record violates a documented row contract — quarantine it only when the source position and dataset completeness are tracked.' },
              { level: '2', name: 'Transient dependency failure', color: '#f97316', desc: 'A plausibly temporary network, throttling, or service failure — retry only a safe operation within a time and attempt budget.' },
              { level: '3', name: 'Configuration or contract failure', color: '#ff4757', desc: 'Credentials, permissions, endpoint, or incompatible schema — stop the affected work and surface an actionable failure.' },
              { level: '4', name: 'Batch or cohort quality gate', color: '#7b61ff', desc: 'A batch or critical cohort violates its acceptance rule — block publication or explicitly mark the dataset incomplete.' },
              { level: '5', name: 'Pipeline and deadline failure', color: '#00e676', desc: 'The run cannot meet its delivery contract — retain a safe recovery point, expose partial effects, alert, and reconcile.' },
            ].map((item) => (
              <div key={item.level} style={{
                background: 'var(--bg2)', border: `1px solid ${item.color}30`,
                borderLeft: `3px solid ${item.color}`, borderRadius: 8,
                padding: '12px 14px',
              }}>
                <div style={{
                  fontSize: 10, fontWeight: 700, color: item.color,
                  fontFamily: 'var(--font-mono)', letterSpacing: '.1em',
                  textTransform: 'uppercase', marginBottom: 4,
                }}>Level {item.level} — {item.name}</div>
                <div style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 1.6 }}>{item.desc}</div>
              </div>
            ))}
          </div>
        </HighlightBox>
      </section>

      <Divider />

      {/* ── Part 02 — Error Classification ───────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 02 — Error Classification" />
        <SectionTitle>Transient vs Permanent Errors — The Classification That Determines Everything</SectionTitle>

        <Para>
          The single most important decision in error handling is whether to retry.
          Retrying a transient error can recover a pipeline, but it is safe only
          when the operation is repeatable and the retry fits the delivery
          deadline. Retrying a permanent error wastes resources and delays the
          alert that would trigger human intervention. A timeout after sending a
          write is ambiguous: the remote system may have committed it even though
          the caller never received the response.
        </Para>

        <SubSubTitle>The error taxonomy for data pipelines</SubSubTitle>

        <Para>
          These are handling scopes, not labels that can be assigned from an
          exception name or HTTP status alone. A 404 may mean an optional lookup
          has no result, or it may expose a broken identifier; a 500 may be
          transient, or it may be a repeatable application defect. Use the
          endpoint contract, database SQLSTATE, operation semantics, affected
          cohort, and remaining run budget together.
        </Para>

        <CompareTable
          headers={[
            { label: 'Error type' },
            { label: 'Examples', color: '#f97316' },
            { label: 'Retry?', color: '#00e676' },
            { label: 'Action', color: '#7b61ff' },
          ]}
          keys={['type', 'examples', 'retry', 'action']}
          rows={[
            { type: 'Transport timeout or disconnect', examples: 'requests.Timeout, ConnectionResetError, a classified DB connection failure', retry: 'Candidate only — operation must be safe to repeat', action: 'Set connect/read timeouts. A write with an unknown outcome needs an idempotency key or reconciliation before replay.' },
            { type: 'Rate limit (429)', examples: 'HTTP 429 Too Many Requests', retry: 'Usually — within the remaining deadline', action: 'Parse Retry-After as delay-seconds or HTTP-date when present. Do not retry earlier than requested; fail visibly if the wait exceeds the budget.' },
            { type: 'Selected HTTP failures', examples: 'HTTP 408, 500, 502, 503, 504', retry: 'Candidate only — endpoint and request semantics decide', action: 'Use capped backoff with jitter for eligible operations. Do not treat every 5xx as transient or every 4xx as permanent.' },
            { type: 'Database serialization/deadlock', examples: 'SQLSTATE 40001 or 40P01', retry: 'Yes — bounded, with jitter', action: 'Roll back and retry the entire transaction from its beginning; do not retry only the statement that raised the error.' },
            { type: 'Authentication or permission failure', examples: 'HTTP 401/403, invalid credentials, denied database role', retry: 'Normally no', action: 'Use only a documented token-refresh flow where applicable; otherwise fail the affected work and alert with a safe diagnostic.' },
            { type: 'Not found (404)', examples: 'HTTP 404 Not Found', retry: 'Usually no; meaning is endpoint-specific', action: 'Treat absence as normal only when the contract says so. Otherwise fail or quarantine the specific reference according to the data contract; do not silently skip it.' },
            { type: 'Other client response', examples: 'HTTP 400, 409, 422, 429, 501', retry: 'Status- and contract-specific', action: 'Inspect the endpoint contract. A 409 may require reconciliation, 422 may be row-specific or request-wide, and 501 is not a generic transient response.' },
            { type: 'Schema or configuration failure', examples: 'Missing required column, incompatible schema, wrong endpoint', retry: 'No, until corrected', action: 'Stop dependent publication and alert. Replaying the same input against the same incompatible contract will not fix it.' },
            { type: 'Explicit row validation failure', examples: 'A documented required field is absent or violates a domain constraint', retry: 'No, unless source correction is expected', action: 'Write the original record and safe diagnostics to a governed DLQ, retain source position, and apply the dataset acceptance gate.' },
            { type: 'Memory or worker termination', examples: 'MemoryError, container OOMKilled', retry: 'Not blindly in the same process', action: 'Preserve a safe checkpoint, inspect batch size and resource limits, then resume with a bounded workload; do not mark the incomplete batch successful.' },
          ]}
        />

        <SubSubTitle>One classifier function, used everywhere</SubSubTitle>

        <CodeBox label="errors.py — classify_error() routes every exception to a handling strategy">{`import requests
import psycopg2

class RowValidationError(Exception):
    """A record violates a documented, row-level data contract."""


class TransientDependencyError(Exception):
    """An adapter has identified a plausibly transient dependency failure."""


class PermanentDependencyError(Exception):
    """A dependency failure that needs configuration or operator action."""


class ErrorClassification:
    RETRY_TRANSACTION = 'retry_transaction'
    RETRY_BACKOFF = 'retry_backoff'
    HONOR_RETRY_AFTER = 'honor_retry_after'
    CONTEXT_REQUIRED = 'context_required'
    PERMANENT_FAILURE = 'permanent_failure'
    ROW_LEVEL_FAILURE = 'row_level_failure'


def classify_error(exc: Exception, response=None) -> tuple[str, str]:
    """Return a handling candidate; the caller still checks safety and budget."""
    if response is None and isinstance(exc, requests.HTTPError):
        response = exc.response

    if isinstance(exc, RowValidationError):
        return ErrorClassification.ROW_LEVEL_FAILURE, 'Explicit row-contract violation'

    if response is not None:
        status = response.status_code
        if status == 429:
            return ErrorClassification.HONOR_RETRY_AFTER, 'Rate limited; parse Retry-After if supplied'
        if status in (408, 425, 500, 502, 503, 504):
            return ErrorClassification.RETRY_BACKOFF, f'Potentially transient HTTP {status}; verify operation safety'
        if status == 401:
            return ErrorClassification.PERMANENT_FAILURE, 'Authentication failed (401); refresh only by documented policy'
        if status == 403:
            return ErrorClassification.PERMANENT_FAILURE, 'Forbidden (403); check authorization and policy'
        if status == 404:
            return ErrorClassification.CONTEXT_REQUIRED, 'Not found (404); caller must apply endpoint/domain semantics'
        if 400 <= status < 500:
            return ErrorClassification.CONTEXT_REQUIRED, f'HTTP {status}; inspect endpoint contract before recovery'
        if status >= 500:
            return ErrorClassification.PERMANENT_FAILURE, f'HTTP {status} is not in the configured transient-status set'

    if isinstance(exc, psycopg2.Error):
        sqlstate = exc.pgcode
        if sqlstate in ('40001', '40P01'):
            return ErrorClassification.RETRY_TRANSACTION, f'Retry the full transaction for SQLSTATE {sqlstate}'
        if sqlstate and sqlstate.startswith('08'):
            return ErrorClassification.RETRY_BACKOFF, 'Database connection exception; retry only an idempotent/reconciled operation'
        return ErrorClassification.PERMANENT_FAILURE, f'Database error with SQLSTATE {sqlstate or "unavailable"}'

    if isinstance(exc, TransientDependencyError):
        return ErrorClassification.RETRY_BACKOFF, 'Dependency adapter classified a transient failure'

    if isinstance(exc, (requests.exceptions.SSLError, PermanentDependencyError)):
        return ErrorClassification.PERMANENT_FAILURE, 'Dependency trust or configuration failure; investigate'

    if isinstance(exc, (requests.Timeout, requests.ConnectionError)):
        return ErrorClassification.RETRY_BACKOFF, f'Potential transport failure: {type(exc).__name__}; writes may have an ambiguous outcome'

    if isinstance(exc, (AttributeError, ImportError, SyntaxError, TypeError, KeyError, ValueError)):
        return ErrorClassification.PERMANENT_FAILURE, f'Code/configuration failure: {type(exc).__name__}'

    if isinstance(exc, MemoryError):
        return ErrorClassification.PERMANENT_FAILURE, 'Memory exhausted; stop and recover from a safe checkpoint'

    return ErrorClassification.PERMANENT_FAILURE, f'Unclassified failure: {type(exc).__name__}; do not guess from its message'`}</CodeBox>

        <Output>{`>>> classify_error(requests.Timeout())
('retry_backoff', 'Potential transport failure: Timeout; writes may have an ambiguous outcome')

>>> classify_error(RowValidationError('negative amount'))
('row_level_failure', 'Explicit row-contract violation')

>>> classify_error(None, response=<Response [401]>)
('permanent_failure', 'Authentication failed (401); refresh only by documented policy')`}</Output>

        <TryThis>
          Add a branch for <code>json.JSONDecodeError</code>. Decide whether the
          response is malformed for the whole endpoint contract or only for one
          documented record, and explain why the classifier must not route every
          parse error to the row DLQ.
        </TryThis>
      </section>

      <Divider />

      {/* ── Part 03 — Retry Strategies ───────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 03 — Retry Strategies" />
        <SectionTitle>Retry Strategies — From Fixed Interval to Exponential Backoff With Jitter</SectionTitle>

        <Para>
          Not all retries are equal. Retrying immediately, three times, makes
          things worse when the source system is under load — every retrying
          client resumes simultaneously, creating a thundering herd that
          overwhelms the already-struggling service. Exponential backoff spaces
          retries out; jitter desynchronises multiple parallel clients so they
          don&rsquo;t all retry at the same moment.
        </Para>

        <SubSubTitle>A reusable retry decorator with an attempt and time budget</SubSubTitle>

        <Para>
          <code>max_attempts</code> includes the initial call: five attempts means
          one initial call and at most four retries. The deadline below bounds
          time spent waiting between attempts; each remote call still needs its
          own connect/read timeout so one blocked call cannot overrun the run
          budget. Unknown exceptions are not retried by default.
        </Para>

        <CodeBox label="retry.py — bounded exponential backoff with full jitter">{`import functools, logging, random, time
from typing import Callable, Type

from errors import TransientDependencyError

log = logging.getLogger(__name__)


class RetryBudgetExceeded(RuntimeError):
    pass


class RetryAfterError(TransientDependencyError):
    def __init__(self, delay_s: float):
        if delay_s < 0:
            raise ValueError('Retry-After delay must be non-negative')
        self.delay_s = delay_s
        super().__init__('Server supplied Retry-After')


def retry_with_backoff(
    max_attempts: int = 5,
    base_delay_s: float = 1.0,
    max_delay_s: float = 60.0,
    deadline_s: float = 120.0,
    retryable_exceptions: tuple[Type[Exception], ...] = (TransientDependencyError,),
) -> Callable:
    """Retry only selected failures; full jitter samples [0, capped exponential delay]."""
    if max_attempts < 1:
        raise ValueError('max_attempts must be at least 1')
    if base_delay_s < 0 or max_delay_s < 0 or deadline_s <= 0:
        raise ValueError('delays must be non-negative and deadline_s must be positive')
    if base_delay_s > max_delay_s:
        raise ValueError('base_delay_s cannot exceed max_delay_s')

    def decorator(func: Callable) -> Callable:
        @functools.wraps(func)
        def wrapper(*args, **kwargs):
            deadline = time.monotonic() + deadline_s
            for attempt in range(1, max_attempts + 1):
                if time.monotonic() >= deadline:
                    raise RetryBudgetExceeded(f'{func.__name__} exhausted its retry deadline')
                try:
                    return func(*args, **kwargs)
                except retryable_exceptions as exc:
                    if attempt == max_attempts:
                        log.error('All %d attempts exhausted for %s', max_attempts, func.__name__)
                        raise

                    remaining_s = deadline - time.monotonic()
                    if remaining_s <= 0:
                        raise RetryBudgetExceeded(f'{func.__name__} exhausted its retry deadline') from exc

                    cap_s = min(base_delay_s * (2 ** (attempt - 1)), max_delay_s)
                    delay_s = exc.delay_s if isinstance(exc, RetryAfterError) else random.uniform(0, cap_s)
                    if delay_s >= remaining_s:
                        raise RetryBudgetExceeded(
                            f'Retry wait {delay_s:.2f}s exceeds {func.__name__} remaining budget {remaining_s:.2f}s'
                        ) from exc
                    log.warning('%s failed (attempt %d/%d); retrying in %.2fs',
                                func.__name__, attempt, max_attempts, delay_s)
                    time.sleep(delay_s)
        return wrapper
    return decorator`}</CodeBox>

        <CodeBox label="Applying retries to an idempotent API read and a whole database transaction">{`from contextlib import closing
from typing import Optional
from psycopg2.extras import execute_values
from requests.auth import HTTPBasicAuth

@retry_with_backoff(
    max_attempts=5,
    base_delay_s=2.0,
    max_delay_s=30.0,
    deadline_s=90.0,
    retryable_exceptions=(requests.Timeout, requests.ConnectionError,
                          TransientDependencyError, RetryAfterError),
)
def fetch_charge_page(created_gte: int, created_lte: int, starting_after: Optional[str] = None) -> dict:
    params = {'created[gte]': created_gte, 'created[lte]': created_lte, 'limit': 100}
    if starting_after:
        params['starting_after'] = starting_after
    try:
        response = requests.get(
            'https://api.stripe.com/v1/charges',
            params=params,
            auth=HTTPBasicAuth(STRIPE_SECRET_KEY, ''),
            timeout=(5, 20),
        )
    except requests.exceptions.SSLError as exc:
        raise PermanentDependencyError('TLS failure; review trust configuration') from exc
    if response.status_code == 429:
        delay_s = parse_retry_after(response.headers.get('Retry-After'))
        if delay_s is None:
            raise TransientDependencyError('Rate limited without Retry-After')
        raise RetryAfterError(delay_s)
    if response.status_code in (408, 500, 502, 503, 504):
        raise TransientDependencyError(f'Potentially transient HTTP {response.status_code}')
    response.raise_for_status()
    return response.json()


@retry_with_backoff(
    max_attempts=4,
    base_delay_s=0.5,
    max_delay_s=5.0,
    deadline_s=20.0,
    retryable_exceptions=(psycopg2.errors.SerializationFailure,
                          psycopg2.errors.DeadlockDetected),
)
def write_batch_to_db(rows: list[dict], connection_factory) -> int:
    # A fresh connection and full transaction are created for every attempt.
    with closing(connection_factory()) as conn:
        with conn:
            with conn.cursor() as cur:
                execute_values(cur, UPSERT_SQL, rows)
    return len(rows)`}</CodeBox>

        <Para>
          The API example uses a read request with a stable time range and
          pagination cursor. A write request is not automatically safe to replay:
          use a server-supported idempotency key or read-after-timeout
          reconciliation. The database example retries the entire transaction
          for PostgreSQL serialization failures and deadlocks; its upsert key
          must make replay safe. Do not include every <code>OperationalError</code>{' '}
          in the retry tuple: authentication, configuration, and ambiguous commit
          outcomes need distinct handling. For example, Stripe documents that
          API v1 idempotency keys are retained for at least 24 hours and may be
          pruned after that; a long-delayed replay still needs reconciliation.
        </Para>

        <Output>{`WARNING fetch_charge_page failed (attempt 1/5); retrying in 1.14s
WARNING fetch_charge_page failed (attempt 2/5); retrying in 3.87s
INFO    fetch_charge_page succeeded on attempt 3`}</Output>

        <SubSubTitle>Rate limit handling — the Retry-After pattern</SubSubTitle>

        <Para>
          RFC 9110 defines <code>Retry-After</code> as either delay-seconds or an
          HTTP-date. Treat a missing header as a separate policy case. Reject a
          malformed value visibly instead of silently substituting a short wait;
          if the valid requested delay exceeds the run budget, defer or fail the
          run rather than retrying early.
        </Para>

        <CodeBox label="rate_limit.py — parse both Retry-After forms and reject invalid values">{`import re
from datetime import datetime, timezone
from email.utils import parsedate_to_datetime
from typing import Optional, Union

class InvalidRetryAfter(ValueError):
    pass


def parse_retry_after(value: Optional[str]) -> Optional[Union[float, int]]:
    if value is None or not value.strip():
        return None
    value = value.strip()
    if re.fullmatch(r'[0-9]+', value):
        return int(value)
    try:
        retry_at = parsedate_to_datetime(value)
    except (TypeError, ValueError) as exc:
        raise InvalidRetryAfter('Retry-After is neither delay-seconds nor a valid HTTP-date') from exc
    if retry_at.tzinfo is None:
        raise InvalidRetryAfter('Retry-After HTTP-date must include a timezone')
    return max(0.0, (retry_at.astimezone(timezone.utc) - datetime.now(timezone.utc)).total_seconds())`}</CodeBox>

        <CodeBox label="Retry loop for a safe GET, bounded by attempts and a monotonic deadline">{`def get_with_rate_limit_handling(
    url: str, params: dict, auth, deadline_at: float, max_attempts: int = 5,
) -> dict:
    if max_attempts < 1:
        raise ValueError('max_attempts must be at least 1')
    for attempt in range(1, max_attempts + 1):
        remaining_s = deadline_at - time.monotonic()
        if remaining_s <= 0:
            raise RetryBudgetExceeded('GET retry deadline elapsed')
        try:
            response = requests.get(
                url, params=params, auth=auth,
                timeout=(min(5.0, remaining_s / 2), min(20.0, remaining_s / 2)),
            )
        except requests.exceptions.SSLError:
            # Certificate/trust configuration failures are not transient by default.
            raise
        except (requests.Timeout, requests.ConnectionError):
            if attempt == max_attempts:
                raise
            cap_s = min(2 ** (attempt - 1), 30)
            wait_s = random.uniform(0, cap_s)
            remaining_s = deadline_at - time.monotonic()
            if wait_s >= remaining_s:
                raise RetryBudgetExceeded('Transport retry exceeds remaining deadline')
            log.warning('GET transport failure (attempt %d/%d); waiting %.1fs',
                        attempt, max_attempts, wait_s)
            time.sleep(wait_s)
            continue

        if response.status_code == 429:
            server_delay_s = parse_retry_after(response.headers.get('Retry-After'))
            if server_delay_s is None:
                cap_s = min(2 ** (attempt - 1), 30)
                wait_s = random.uniform(0, cap_s)
            else:
                # Add only positive jitter; never retry before the server's requested time.
                wait_s = server_delay_s
                if wait_s < deadline_at - time.monotonic():
                    wait_s += random.uniform(0, min(1.0, float(wait_s) * 0.1))
        elif response.status_code in (408, 500, 502, 503, 504):
            cap_s = min(2 ** (attempt - 1), 30)
            wait_s = random.uniform(0, cap_s)
        else:
            response.raise_for_status()
            return response.json()

        if attempt == max_attempts:
            response.raise_for_status()
        remaining_s = deadline_at - time.monotonic()
        if wait_s >= remaining_s:
            raise RetryBudgetExceeded(
                f'Retry wait {wait_s:.2f}s exceeds remaining budget {remaining_s:.2f}s'
            )
        log.warning('HTTP %d (attempt %d/%d); waiting %.1fs',
                    response.status_code, attempt, max_attempts, wait_s)
        time.sleep(wait_s)
    raise AssertionError('unreachable')`}</CodeBox>

        <Para>
          The request timeout is a per-call safety bound, not a universal hard
          wall-clock deadline: clients may interpret read timeouts per socket
          operation, and database calls need their own connection and statement
          timeouts. A strict end-to-end deadline also needs cancellation or
          orchestration-level enforcement. The retry loop is for a safe GET; a
          non-idempotent write needs an idempotency contract or reconciliation.
        </Para>

        <Output>{`WARNING HTTP 429 (attempt 1/5); waiting 61.8s
INFO    GET succeeded on attempt 2 after Retry-After: 60`}</Output>

        <SubSubTitle>Jitter strategies — why randomisation matters</SubSubTitle>

        <Para>
          Without jitter, clients with the same schedule retry in synchronized
          waves. Jitter spreads attempts across a window and can reduce
          contention; it does not guarantee a perfectly uniform request rate.
          The most suitable strategy depends on the client population, latency,
          server guidance, and total retry budget.
        </Para>

        <CodeBox label="Four jitter strategies compared">{`def compute_backoff_delay(attempt: int, base_s: float = 1.0, max_s: float = 60.0, strategy: str = 'full_jitter') -> float:
    """attempt is the retry number: 1 means the first retry."""
    if attempt < 1 or base_s < 0 or max_s < base_s:
        raise ValueError('attempt must be >= 1 and 0 <= base_s <= max_s')
    cap = min(base_s * (2 ** (attempt - 1)), max_s)
    if strategy == 'fixed':
        return cap
    if strategy == 'equal_jitter':
        return cap / 2 + random.uniform(0, cap / 2)
    if strategy == 'full_jitter':
        return random.uniform(0, cap)
    if strategy == 'decorrelated':
        raise ValueError('decorrelated jitter requires per-operation previous_delay_s state')
    raise ValueError(f'unknown jitter strategy: {strategy}')


def decorrelated_delay(base_s: float, max_s: float, previous_delay_s: float) -> float:
    """Keep previous_delay_s in the individual retry loop, never on a shared function."""
    if base_s < 0 or max_s < base_s or previous_delay_s < 0:
        raise ValueError('expected 0 <= base_s <= max_s and previous_delay_s >= 0')
    return min(random.uniform(base_s, max(base_s, previous_delay_s * 3)), max_s)`}</CodeBox>

        <Output>{`100 clients, each using full jitter with first-retry cap 2s:
The retry delay is sampled from [0, 2s]; roughly 50 attempts per second is an average under an ideal uniform model,
not a delivery guarantee. Real traffic and client scheduling can still cluster.`}</Output>

        <Callout type="tip">
          Keep jitter state per operation and per client. Never store
          <code>decorrelated</code> retry state on a shared function object: that
          mixes concurrent calls and makes delays depend on unrelated work.
          Prefer a library or server SDK's documented retry policy when it
          already implements the service contract.
        </Callout>
      </section>

      <Divider />

      {/* ── Part 04 — Circuit Breaker ─────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 04 — Circuit Breaker Pattern" />
        <SectionTitle>Circuit Breaker — Stop Hammering a Failing System</SectionTitle>

        <Para>
          Exponential backoff slows retries. A circuit breaker stops them entirely
          once a downstream system is clearly unavailable — like an electrical
          breaker that trips to cut power rather than let a circuit keep drawing
          current into a fault. Without one, a pipeline calling a failing API
          keeps trying, blocking threads and adding load to an already-struggling
          service.
        </Para>

        <SubSubTitle>Three states, one state machine</SubSubTitle>

        <Para>
          Count failures that indicate dependency health or overload, not every
          exception raised by pipeline code. Row validation, authentication,
          malformed requests, and serialization conflicts have different
          recovery paths. The circuit is usually process-local; it is not a
          fleet-wide switch and does not replace request budgets, concurrency
          limits, or orchestration policy.
        </Para>

        <CodeBox label="circuit_breaker.py — CLOSED → OPEN → HALF_OPEN → CLOSED">{`import threading, time
from enum import Enum
from typing import Optional

from errors import ErrorClassification, classify_error

class CircuitState(Enum):
    CLOSED    = 'closed'     # normal operation — requests flow through
    OPEN      = 'open'       # tripped — requests fail immediately, no call made
    HALF_OPEN = 'half_open'  # testing recovery — one probe request allowed

class CircuitBreaker:
    def __init__(self, name: str, failure_threshold: int = 5, success_threshold: int = 2,
                 window_s: float = 60.0, cooldown_s: float = 30.0):
        if failure_threshold < 1 or success_threshold < 1 or window_s <= 0 or cooldown_s <= 0:
            raise ValueError('thresholds, window and cooldown must be positive')
        self.name, self.failure_threshold, self.success_threshold = name, failure_threshold, success_threshold
        self.window_s, self.cooldown_s = window_s, cooldown_s
        self._state = CircuitState.CLOSED
        self._failure_times: list[float] = []
        self._half_open_success = 0
        self._half_open_probe_in_flight = False   # enforces ONE probe at a time in HALF_OPEN
        self._opened_at: Optional[float] = None
        self._generation = 0
        self._lock = threading.Lock()

    @property
    def state(self) -> CircuitState:
        with self._lock:
            self._maybe_transition_to_half_open()
            return self._state

    def _maybe_transition_to_half_open(self) -> None:
        """Caller must already hold self._lock."""
        if self._state == CircuitState.OPEN:
            if self._opened_at is not None and time.monotonic() - self._opened_at >= self.cooldown_s:
                self._state, self._half_open_success = CircuitState.HALF_OPEN, 0
                self._generation += 1
                self._half_open_probe_in_flight = False
                log.info('Circuit %s: OPEN → HALF_OPEN (cooldown elapsed)', self.name)

    # Continue the same CircuitBreaker class.
    def call(self, func, *args, **kwargs):
        token = self._acquire()   # identifies the state generation that admitted this call
        try:
            result = func(*args, **kwargs)
            self._on_success(token)
            return result
        except Exception as exc:
            classification, _ = classify_error(exc)
            if classification in (
                ErrorClassification.RETRY_BACKOFF,
                ErrorClassification.HONOR_RETRY_AFTER,
            ):
                self._on_failure(token)
            else:
                self._on_non_health_error(token)
            raise

    def _on_non_health_error(self, token: int) -> None:
        with self._lock:
            if token == self._generation and self._state == CircuitState.HALF_OPEN:
                self._half_open_probe_in_flight = False

    def _acquire(self) -> int:
        """Gate every call: OPEN rejects everything, HALF_OPEN allows exactly one probe at a time."""
        with self._lock:
            self._maybe_transition_to_half_open()
            if self._state == CircuitState.OPEN:
                raise CircuitOpenError(f'Circuit breaker {self.name} is OPEN — service unavailable')
            if self._state == CircuitState.HALF_OPEN:
                if self._half_open_probe_in_flight:
                    # a probe is already testing recovery — every concurrent caller is
                    # rejected exactly like OPEN until that probe's result is known
                    raise CircuitOpenError(f'Circuit breaker {self.name} is HALF_OPEN — probe already in flight')
                self._half_open_probe_in_flight = True   # this call becomes THE probe
            return self._generation

    def _on_success(self, token: int) -> None:
        with self._lock:
            if token != self._generation:
                return  # a call admitted in an earlier state cannot complete a new probe
            if self._state == CircuitState.HALF_OPEN:
                self._half_open_success += 1
                self._half_open_probe_in_flight = False   # frees the next call to become a probe
                if self._half_open_success >= self.success_threshold:
                    self._state, self._failure_times = CircuitState.CLOSED, []
                    self._generation += 1
                    log.info('Circuit %s: HALF_OPEN → CLOSED (service recovered)', self.name)
            elif self._state == CircuitState.CLOSED:
                now = time.monotonic()
                self._failure_times = [t for t in self._failure_times if now - t < self.window_s]

    def _on_failure(self, token: int) -> None:
        with self._lock:
            if token != self._generation:
                return
            now = time.monotonic()
            if self._state == CircuitState.HALF_OPEN:
                self._state, self._opened_at = CircuitState.OPEN, now
                self._generation += 1
                self._half_open_probe_in_flight = False
                log.warning('Circuit %s: HALF_OPEN → OPEN (probe failed)', self.name)
                return
            self._failure_times = [t for t in self._failure_times if now - t < self.window_s] + [now]
            if len(self._failure_times) >= self.failure_threshold:
                self._state, self._opened_at = CircuitState.OPEN, now
                self._generation += 1
                log.error('Circuit %s: CLOSED → OPEN (%d failures in %.0fs window)',
                          self.name, len(self._failure_times), self.window_s)

class CircuitOpenError(Exception):
    pass`}</CodeBox>

        <Para>
          Each admission carries a state-generation token. A slow call admitted
          before the breaker opened cannot count as a half-open probe or release
          a newer probe&rsquo;s permit when it finally finishes. This example is
          process-local; use appropriate concurrency tests and cancellation
          handling for the runtime that hosts it.
        </Para>

        <Output>{`ERROR Circuit stripe_api: CLOSED → OPEN (5 failures in 60s window)
# calls during the cooldown raise CircuitOpenError immediately — no network call is made
INFO  Circuit stripe_api: OPEN → HALF_OPEN (cooldown elapsed)
INFO  Circuit stripe_api: HALF_OPEN → CLOSED (service recovered)`}</Output>

        <SubSubTitle>Wiring it into the pipeline</SubSubTitle>

        <CodeBox label="One circuit breaker per downstream service; never turn OPEN into empty success">{`stripe_circuit = CircuitBreaker(name='stripe_api', failure_threshold=5, cooldown_s=30.0)

def request_charge_page(params: dict) -> dict:
    response = requests.get(
        'https://api.stripe.com/v1/charges',
        params=params,
        auth=HTTPBasicAuth(STRIPE_SECRET_KEY, ''),
        timeout=(5, 20),
    )
    response.raise_for_status()  # the breaker must see HTTP failures as exceptions
    return response.json()

def fetch_charge_page_safe(params: dict) -> dict:
    # Let CircuitOpenError fail this task or return an explicit deferred/partial
    # outcome. Never report a successful empty page when the API was not read.
    return stripe_circuit.call(request_charge_page, params)`}</CodeBox>

        <Para>
          A circuit-open result is not a successful empty dataset. Propagate a
          typed failure to the orchestrator, or record an explicit deferred or
          partial state with a recovery cursor. Otherwise downstream consumers
          can mistake missing source data for a valid zero-row result.
        </Para>

        <Callout type="tip">
          Circuit breakers are useful when repeated dependency calls add load or
          occupy scarce workers. Connection pools bound and reuse connections;
          they do not replace health classification, backoff, or an availability
          policy.
        </Callout>
      </section>

      <Divider />

      {/* ── Part 05 — Dead Letter Queue Design ───────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 05 — Dead Letter Queue Design" />
        <SectionTitle>Dead Letter Queue — Not a Trash Can, a Quarantine</SectionTitle>

        <Para>
          A DLQ is where records go when they cannot be processed. The word
          &ldquo;queue&rdquo; is intentional — records are held with full context until a
          human investigates and decides whether to fix and reprocess, discard,
          or escalate. A DLQ with no context is useless; one nobody monitors
          accumulates forever; one with no reprocessing path is just delayed data
          loss. Persist the quarantine record before acknowledging or checkpointing
          past its source position. If source offset and DLQ cannot share a
          transaction, use an outbox/ledger or an explicit reconciliation process.
        </Para>

        <SubSubTitle>The table — what to store</SubSubTitle>

        <CodeBox label="schema.sql — a queryable, database-backed DLQ">{`CREATE TABLE pipeline.dead_letter_queue (
    id              BIGSERIAL   PRIMARY KEY,
    pipeline_name   VARCHAR(100) NOT NULL,
    run_id          UUID        NOT NULL,
    error_type      VARCHAR(100) NOT NULL,   -- 'validation', 'transform', 'schema'
    error_message   TEXT        NOT NULL,    -- sanitized; never put credentials or secrets here
    raw_record      JSONB       NOT NULL,    -- protect as source data, including PII where applicable
    source_key      VARCHAR(200),            -- stable source identity/position for lookup and replay
    rejected_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    reprocess_count INTEGER     NOT NULL DEFAULT 0,
    last_attempt_at TIMESTAMPTZ,
    contract_version VARCHAR(100),
    status          VARCHAR(20) NOT NULL DEFAULT 'pending',
    -- pending | reprocessed | discarded | escalated
    resolution_note TEXT,
    CONSTRAINT chk_status CHECK (status IN ('pending','reprocessed','discarded','escalated'))
);

CREATE INDEX idx_dlq_pipeline_status ON pipeline.dead_letter_queue (pipeline_name, status, rejected_at);`}</CodeBox>

        <Para>
          A production DLQ also needs restricted access, encryption appropriate
          to its data classification, retention/deletion rules, and an audit trail
          for viewing, changing, redriving, or discarding records. The raw record
          can be more sensitive than the operational error itself. A managed
          broker DLQ has different delivery, retention, and redrive guarantees;
          do not assume this table schema gives you those guarantees.
        </Para>

        <Para>
          For example, Amazon SQS supports controlling DLQ redrive velocity, but
          its managed redrive does not filter or modify messages. If records need
          transformation or selective repair, use a controlled consumer/replay
          workflow rather than assuming the queue's redrive operation will apply
          application-specific policy.
        </Para>

        <SubSubTitle>The writer</SubSubTitle>

        <CodeBox label="dlq.py — persist the original JSON record in the caller's transaction">{`from typing import Optional
from psycopg2.extras import Json

class DLQWriter:
    def __init__(self, pipeline_name: str, run_id: str, contract_version: Optional[str] = None):
        self.pipeline_name, self.run_id = pipeline_name, run_id
        self.contract_version = contract_version
        self._count = 0

    def write(self, cur, raw_record: dict, error_type: str,
              sanitized_error: str, source_key: Optional[str] = None) -> None:
        # This cursor belongs to the transaction that records the source outcome.
        # Serialization errors must surface; stringifying values changes the record.
        cur.execute("""
            INSERT INTO pipeline.dead_letter_queue
                (pipeline_name, run_id, error_type, error_message, raw_record,
                 source_key, contract_version)
            VALUES (%s, %s, %s, %s, %s, %s, %s)
        """, (self.pipeline_name, self.run_id, error_type, sanitized_error[:500],
              Json(raw_record), source_key, self.contract_version))
        self._count += 1
        log.warning('DLQ record staged in transaction: pipeline=%s type=%s attempted=%d',
                    self.pipeline_name, error_type, self._count)

    @property
    def count(self) -> int:
        # Attempted inserts, not committed rows; discard this writer after rollback.
        return self._count`}</CodeBox>

        <Output>{`WARNING DLQ record staged in transaction: pipeline=vendor_reconciliation type=invalid_delivery_fee attempted=1
WARNING DLQ record staged in transaction: pipeline=vendor_reconciliation type=invalid_delivery_fee attempted=2
...
WARNING DLQ record staged in transaction: pipeline=vendor_reconciliation type=invalid_delivery_fee attempted=5400
# Report committed counts only after the caller's transaction commits.`}</Output>

        <SubSubTitle>Monitoring queries</SubSubTitle>

        <CodeBox label="Daily summary and the most common rejection reasons">{`-- Daily DLQ summary per pipeline
SELECT pipeline_name, DATE(rejected_at) date, error_type,
       COUNT(*) dlq_count, COUNT(*) FILTER (WHERE status = 'pending') pending_count
FROM pipeline.dead_letter_queue
WHERE rejected_at > NOW() - INTERVAL '7 days'
GROUP BY 1, 2, 3 ORDER BY 2 DESC, 4 DESC;
-- Example policy only: alert on pending age/count according to the dataset contract.

-- Most common categorized rejection reasons today; do not group on raw error text.
SELECT error_type, COUNT(*) count
FROM pipeline.dead_letter_queue
WHERE rejected_at::DATE = CURRENT_DATE AND status = 'pending'
GROUP BY 1 ORDER BY 2 DESC LIMIT 20;

-- Pending age and approximate raw-payload storage by pipeline/status
SELECT pipeline_name, status, COUNT(*) record_count,
       MAX(NOW() - rejected_at) oldest_age,
       SUM(pg_column_size(raw_record)) payload_bytes
FROM pipeline.dead_letter_queue
GROUP BY 1, 2 ORDER BY payload_bytes DESC;`}</CodeBox>

        <SubSubTitle>Reprocessing — closing the loop</SubSubTitle>

        <Para>
          Run manually after fixing the root cause that caused the rejections —
          for example, a vendor changed a status value, so <code>VALID_STATUSES</code>{' '}
          was updated. Start with a bounded dry run, inspect the affected source
          range and cohort, and only then redrive. The database below is the same
          database used by the destination write; a cross-database target needs
          idempotent output plus a reconciliation/ledger protocol instead of
          assuming two commits are atomic.
        </Para>

        <CodeBox label="dlq_reprocess.py — bounded, concurrent-safe replay with one database transaction">{`def reprocess_dlq_records(
    pipeline_name: str,
    error_type: str,
    dest_conn,
    dry_run: bool = True,
    batch_size: int = 100,
) -> dict:
    if batch_size < 1:
        raise ValueError('batch_size must be positive')
    stats = {'selected': 0, 'would_reprocess': 0, 'reprocessed': 0, 'still_invalid': 0}

    # Requires autocommit=False. Row locks prevent another worker selecting
    # these same records while the destination writes and status changes commit.
    with dest_conn:
        with dest_conn.cursor() as cur:
            cur.execute("""
                SELECT id, raw_record
                FROM pipeline.dead_letter_queue
                WHERE pipeline_name = %s AND error_type = %s AND status = 'pending'
                ORDER BY rejected_at, id
                LIMIT %s
                FOR UPDATE SKIP LOCKED
            """, (pipeline_name, error_type, batch_size))
            records = cur.fetchall()
            stats['selected'] = len(records)

            for dlq_id, raw_record in records:
                # psycopg2 decodes JSONB to Python values (normally dict/list);
                # do not json.loads() a value that is already decoded.
                try:
                    validated_row = validate_row(raw_record)  # raises RowValidationError
                except RowValidationError:
                    stats['still_invalid'] += 1
                    if not dry_run:
                        cur.execute("""
                            UPDATE pipeline.dead_letter_queue
                            SET status = 'escalated',
                                reprocess_count = reprocess_count + 1,
                                last_attempt_at = NOW(),
                                resolution_note = 'Still violates the current row contract; review required'
                            WHERE id = %s AND status = 'pending'
                        """, (dlq_id,))
                    continue

                if dry_run:
                    stats['would_reprocess'] += 1
                    continue

                output_row = project_to_dest_schema(enrich_order(validated_row))
                # This helper uses cur and must not commit independently.
                upsert_to_silver(cur, [output_row])
                cur.execute("""
                    UPDATE pipeline.dead_letter_queue
                    SET status = 'reprocessed',
                        reprocess_count = reprocess_count + 1,
                        last_attempt_at = NOW(),
                        resolution_note = 'Reprocessed after the contract fix'
                    WHERE id = %s AND status = 'pending'
                """, (dlq_id,))
                if cur.rowcount != 1:
                    raise RuntimeError(f'DLQ row {dlq_id} changed unexpectedly during replay')
                stats['reprocessed'] += 1

    # Counts for a real replay are reported only after destination rows and
    # queue statuses commit together. Unexpected errors propagate and roll back.
    log.info('DLQ replay complete: %s', stats)
    return stats`}</CodeBox>

        <Output>{`$ python dlq_reprocess.py --pipeline vendor_reconciliation --error-type validation --dry-run
INFO DLQ replay complete: {'selected': 100, 'would_reprocess': 94, 'reprocessed': 0, 'still_invalid': 6}

$ python dlq_reprocess.py --pipeline vendor_reconciliation --error-type validation --apply
INFO DLQ replay complete: {'selected': 100, 'would_reprocess': 0, 'reprocessed': 94, 'still_invalid': 6}`}</Output>

        <Para>
          Only an explicit <code>RowValidationError</code> is converted into an
          escalated record. A database outage, programming defect, or unexpected
          exception aborts and rolls back the batch instead of being counted as
          a validation failure. Reprocessing one locked batch at a time bounds
          transaction duration; release an escalated record to pending only
          through an audited operator action after the root cause is corrected.
        </Para>
      </section>

      <Divider />

      {/* ── Part 06 — Alerting Strategy ──────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 06 — Alerting Strategy" />
        <SectionTitle>Alerting — Signal, Not Noise</SectionTitle>

        <Para>
          An alert that fires on every transient error creates fatigue —
          engineers start ignoring alerts because most resolve themselves. An
          alert that fires only on complete pipeline failure misses degraded
          states where the pipeline runs but produces wrong data. Thresholds
          below are example policy slots, not universal production numbers.
          Define them from freshness, completeness, criticality, historical
          distributions, and the consumers&rsquo; data contract.
        </Para>

        <SubSubTitle>The five-tier alerting model</SubSubTitle>

        {[
          {
            tier: 'P0 — Abort the pipeline',
            color: '#7f1d1d',
            conditions: [
              'A required critical cohort is missing, incomplete, or violates its contract, even when the aggregate rejection rate is low',
              'A policy-defined systemic quality gate is breached; prevent publication of affected dependent datasets and page the owner',
            ],
          },
          {
            tier: 'P1 — Immediate (page someone)',
            color: '#ff4757',
            conditions: [
              'A freshness/deadline objective is breached and consumers are affected',
              'Permanent error: authentication failure, schema mismatch, disk full',
              'The dataset contract\'s aggregate or cohort-specific rejection threshold is breached',
              'Silver/Gold completeness or volume violates a source-aware baseline',
            ],
          },
          {
            tier: 'P2 — Investigate within 1 hour',
            color: '#f97316',
            conditions: [
              'Pipeline failed and all retries exhausted — no automatic recovery',
              'DLQ count growing over multiple consecutive runs (systemic issue)',
              'Run duration > 2× p95 historical duration (performance regression)',
              'Dependency errors remain elevated beyond the service-specific observation window',
            ],
          },
          {
            tier: 'P3 — Investigate within 24 hours',
            color: '#facc15',
            conditions: [
              'Individual run failed but recovered automatically on retry',
              'DLQ has new records (review tomorrow morning)',
              'Run duration 1.5× slower than usual (trend to watch)',
            ],
          },
          {
            tier: 'No alert — log only',
            color: '#00e676',
            conditions: [
              'Single transient error that resolved on first retry',
              'Rate limit hit but recovered within allowed retry budget',
              'Heartbeat: pipeline ran successfully (log, do not alert)',
            ],
          },
        ].map((tier, i) => (
          <div key={i} style={{
            background: 'var(--surface)', border: `1px solid ${tier.color}30`,
            borderLeft: `3px solid ${tier.color}`, borderRadius: 10,
            padding: '16px 20px', marginBottom: 14,
          }}>
            <div style={{
              fontSize: 13, fontWeight: 800, color: tier.color,
              fontFamily: 'var(--font-display)', marginBottom: 10,
            }}>{tier.tier}</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              {tier.conditions.map((c, ci) => (
                <div key={ci} style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                  <div style={{
                    fontSize: 12, color: tier.color, fontFamily: 'var(--font-mono)',
                    marginTop: 2, flexShrink: 0,
                  }}>→</div>
                  <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.6 }}>{c}</div>
                </div>
              ))}
            </div>
          </div>
        ))}

        <SubSubTitle>Acceptance gate — aggregate rate cannot hide a failed cohort</SubSubTitle>

        <Para>
          Suppose the example policy allows up to 3% aggregate rejects, but every
          record for a required store failed. A 3% aggregate alone is not enough
          to publish: the critical store&rsquo;s completeness contract failed. Track
          accepted, rejected, and expected counts by critical cohort, and make
          the publication decision explicit. Expected totals must come from a
          trustworthy source manifest or reconciliation, not from counting only
          the records that arrived. Counts alone cannot prove the correct keys
          arrived; reconcile identities where the contract requires it.
        </Para>

        <CodeBox label="quality_gate.py — block publication when a required cohort is incomplete">{`def publication_decision(summary: dict, policy: dict) -> tuple[str, list[str]]:
    violations = []
    accepted, rejected = summary['accepted'], summary['rejected']
    if any(type(n) is not int or n < 0 for n in (accepted, rejected)):
        raise ValueError('accepted and rejected counts must be non-negative integers')
    expected_total = summary.get('expected_total')
    if expected_total is not None and (type(expected_total) is not int or expected_total < 0):
        raise ValueError('expected_total must be a non-negative integer or None')
    total = accepted + rejected
    if expected_total is None:
        violations.append('source expected-count evidence is missing')
    elif total != expected_total:
        violations.append(f'observed {total}/{expected_total} expected records')
    aggregate_rate = summary['rejected'] / total if total else 0.0
    if aggregate_rate > policy['max_aggregate_reject_rate']:
        violations.append('aggregate reject-rate threshold exceeded')

    for cohort_id in policy['required_cohorts']:
        cohort = summary['by_cohort'].get(cohort_id)
        if cohort is None:
            violations.append(f'{cohort_id}: required cohort missing or has no expected-count evidence')
            continue
        if any(type(cohort[key]) is not int or cohort[key] < 0 for key in ('accepted', 'expected')):
            raise ValueError(f'{cohort_id}: invalid count')
        if cohort['expected'] == 0:
            violations.append(f'{cohort_id}: no positive expected count')
            continue
        if cohort['accepted'] != cohort['expected']:
            violations.append(f'{cohort_id}: accepted {cohort["accepted"]}/{cohort["expected"]}')

    if violations:
        return 'BLOCKED', violations
    if summary['rejected']:
        return 'PUBLISHED_WITH_REJECTIONS', []
    return 'PUBLISHED', []


summary = {
    'accepted': 970, 'rejected': 30, 'expected_total': 1000,
    'by_cohort': {
        'store-17': {'accepted': 0, 'expected': 30},
        'other-stores': {'accepted': 970, 'expected': 970},
    },
}
policy = {'max_aggregate_reject_rate': 0.03, 'required_cohorts': ['store-17']}
status, reasons = publication_decision(summary, policy)
assert status == 'BLOCKED'  # aggregate is 3%, but the required cohort is wholly absent`}</CodeBox>

        <Output>{`('BLOCKED', ['store-17: accepted 0/30'])`}</Output>

        <SubSubTitle>What separates a useless alert from an actionable one</SubSubTitle>

        <CodeBox label="A bad alert vs a good one; keep sensitive payloads out of alert text">{`BAD:  Subject: Pipeline Error
      Body: An error occurred in the orders pipeline.
      → no context: what failed, what's the impact, where do I even look?

GOOD: Subject: [P1] orders_incremental pipeline FAILED — data stale since 06:00 UTC
      Pipeline:  orders_incremental (FreshCart Silver Layer)
      Error:     database_connection_unavailable (safe, classified summary)
      Impact:    Silver orders not updated since 06:00 UTC — freshness deadline breached
      Progress:  47,000 / 48,234 rows processed (97% complete before failure)
      Checkpoint: 05:59:47 UTC (saved at row 47,000)
      DLQ count: 12 rows (0.025% — normal)
      Links:     Airflow run · Snowflake history · DLQ query
      Next step: retry budget has 1 attempt and 4 min remaining; replay is idempotent`}</CodeBox>

        <CodeBox label="format_alert() — generating the good version automatically">{`def format_alert(run: 'PipelineRun', error: Exception) -> str:
    classification, _ = classify_error(error)
    safe_error_code = safe_error_code_for_alert(error, classification)
    return f"""
Pipeline: {run.pipeline_name}
Status: FAILED
Error: {safe_error_code}
Impact: Data stale since {run.started_at.isoformat()} UTC
Run ID: {run.run_id}
Rows: {run.rows_written:,} written, {run.rows_rejected:,} rejected
DLQ: {run.dlq_count} records; blocked cohorts: {', '.join(run.blocked_cohorts)}
Checkpoint: {run.checkpoint_summary}
See: https://airflow.internal/dags/{run.pipeline_name}/
"""`}</CodeBox>

        <Para>
          Avoid interpolating raw exception strings or raw records into logs,
          metrics labels, or pages; they can contain credentials, query values,
          customer identifiers, or unbounded high-cardinality text. Keep a
          restricted, audited diagnostic path to the underlying record.
        </Para>
      </section>

      <Divider />

      {/* ── Part 07 — Error Handling in Airflow ──────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 07 — Airflow Error Handling" />
        <SectionTitle>Error Handling at the Orchestration Layer — Airflow</SectionTitle>

        <Para>
          The pipeline code handles row-level and request-level errors
          internally. The orchestration layer handles task-level and DAG-level
          failures — deciding when to retry, when to alert, and how failures
          propagate between dependent tasks.
        </Para>

        <SubSubTitle>Airflow 3.4.1 — exception-aware retries and deadline alerts</SubSubTitle>

        <Para>
          Version matters. Airflow 3 removed the old SLA feature; Deadline Alerts
          were introduced in 3.1 and are documented as experimental in 3.4.1.
          A deadline callback alerts when the deadline is exceeded; it does not
          cancel a running task or automatically mark the DAG failed. A task's
          <code>execution_timeout</code> applies to each attempt, while
          <code>retries=3</code> permits three additional attempts. Four
          15-minute attempts plus three 2-minute waits can therefore take about
          66 minutes before queueing and scheduler overhead; a one-hour deadline
          can alert while retries are still running.
        </Para>

        <CodeBox label="dags/orders_pipeline.py — Airflow 3.4.1 policy, task callbacks, and experimental deadline alert">{`from datetime import timedelta
from airflow.sdk import (
    AsyncCallback, DAG, DeadlineAlert, DeadlineReference,
    ExceptionRetryPolicy, RetryAction, RetryRule, task,
)
from airflow.providers.slack.notifications.slack_webhook import SlackWebhookNotifier
from airflow.exceptions import AirflowFailException

API_RETRY_POLICY = ExceptionRetryPolicy(rules=[
    RetryRule(
        exception='pipeline.errors.RetriableUpstreamError',
        action=RetryAction.RETRY,
        retry_delay=timedelta(minutes=2),
        reason='Transient dependency failure within the run budget',
    ),
    RetryRule(
        exception='pipeline.errors.PermanentUpstreamError',
        action=RetryAction.FAIL,
        reason='Configuration or contract failure; do not retry',
    ),
])

def notify_retry(context):
    ti = context['task_instance']
    send_retry_metric(dag_id=ti.dag_id, task_id=ti.task_id, try_number=ti.try_number)

def notify_final_failure(context):
    ti = context['task_instance']
    exc = context.get('exception')
    send_failure_alert(
        dag_id=ti.dag_id,
        task_id=ti.task_id,
        run_id=ti.run_id,
        error_type=type(exc).__name__ if exc else 'UnknownError',
        log_url=ti.log_url,
    )

with DAG(
    dag_id='orders_incremental',
    deadline=DeadlineAlert(
        reference=DeadlineReference.DAGRUN_LOGICAL_DATE,
        interval=timedelta(hours=1),
        callback=AsyncCallback(
            SlackWebhookNotifier,
            kwargs={'text': 'Deadline missed for {{ dag_run.dag_id }}'},
        ),
    ),
):
    @task(
        retries=3,
        retry_delay=timedelta(minutes=2),
        retry_policy=API_RETRY_POLICY,
        execution_timeout=timedelta(minutes=15),
        on_retry_callback=notify_retry,
        on_failure_callback=notify_final_failure,
    )
    def ingest_orders():
        result = run_pipeline()
        if result.publication_status == 'BLOCKED':
            raise AirflowFailException('Dataset quality gate blocked publication')
        return result.safe_metrics

    ingest_orders()`}</CodeBox>

        <Para>
          Airflow's <code>on_retry_callback</code> is for the retry transition;
          <code>on_failure_callback</code> runs on final task failure, not each
          failed attempt. Callback exceptions are reported in DAG-processor logs
          and do not change the completed task's state, so callback delivery
          needs its own monitoring. XCom should carry bounded operational
          metadata, not raw records, credentials, or unbounded exception text.
          For older Airflow releases, use that release's documented API rather
          than copying this 3.4.1 example unchanged.
        </Para>

        <SubSubTitle>Final-failure alert without leaking exception payloads</SubSubTitle>

        <CodeBox label="task_failure_callback() — actionable metadata, sanitized error type">{`def task_failure_callback(context):
    dag_run = context['dag_run']
    task = context['task']
    ti = context['task_instance']
    exc = context.get('exception')
    rows_written = ti.xcom_pull(key='rows_written') or 0
    rows_rejected = ti.xcom_pull(key='rows_rejected') or 0
    error_type = type(exc).__name__ if exc else 'UnknownError'

    send_slack_alert(
        channel='#data-oncall',
        urgency='critical',
        message=(
            f'Pipeline failed: dag={dag_run.dag_id}, task={task.task_id}, '
            f'run={dag_run.run_id}, error_type={error_type}, '
            f'rows_written={rows_written}, rows_rejected={rows_rejected}, '
            f'logs={ti.log_url}'
        ),
    )`}</CodeBox>

        <SubSubTitle>Success is not the same as publication acceptance</SubSubTitle>

        <Para>
          Do not rely on a success callback to repair an invalid green run. The
          task should enforce the data contract before reporting success:
          required cohort failures block publication; an allowed degraded
          publication must have an explicit status, recorded exclusions, and
          consumer-facing freshness/completeness metadata. Thresholds come from
          the dataset contract, not a universal 5% constant.
        </Para>

        <Output>{`# A quality gate returns BLOCKED before the task can report success:
ERROR orders_incremental: required cohort store-17 accepted 0/30 records
ERROR publication withheld; retry is not appropriate until the source/contract is corrected
INFO  on_failure_callback emitted a sanitized alert with run link and safe counts`}</Output>
      </section>

      <Divider />

      {/* ── Part 08 — Misconceptions ──────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="myth">
        <SectionTag text="// Part 08 — Misconceptions" />
        <SectionTitle>Five Misconceptions About Error Handling</SectionTitle>

        {[
          {
            wrong: '"Retrying more times is always safer than retrying fewer"',
            right: 'More attempts help only when the failure may clear, the operation is safe to repeat, and enough deadline remains. Retrying an authentication failure or an ambiguous non-idempotent write can waste time or duplicate effects. Bound attempts, elapsed time, and downstream load.',
          },
          {
            wrong: '"A circuit breaker and a retry decorator solve the same problem, so you only need one"',
            right: 'They operate at different scopes: retry logic handles an eligible call failure; a circuit breaker tracks classified dependency failures within its configured scope and rejects calls while open. A typical in-process breaker is not fleet-wide, so combine it with budgets, concurrency limits, and orchestration controls where needed.',
          },
          {
            wrong: '"If the pipeline logs the error, that counts as handling it"',
            right: 'A logged-and-swallowed exception with no DLQ write and no re-raise is indistinguishable, later, from data that was silently dropped — Part 05 exists because a log line nobody is actively watching is not a recovery mechanism, and this lesson\'s Common Mistakes below has the exact except: pass pattern that causes this.',
          },
          {
            wrong: '"Once alerting exists, more alerts is strictly better than fewer"',
            right: 'Part 06\'s five-tier model is built around the opposite idea: alerting on every transient error (Part 03\'s retries handle those automatically) trains engineers to ignore the alert channel, which is exactly the alert-fatigue failure documented in this lesson\'s Error Library. An alert that fires and nobody reads is worse than no alert at all.',
          },
          {
            wrong: '"A 500 error and a 400 error are both just \'the request failed\' — handle them the same way"',
            right: 'Status classes are clues, not a complete retry policy. Some 5xx responses represent persistent application defects, and 4xx responses include rate limits, conflicts, and endpoint-specific conditions. Inspect the endpoint contract, operation idempotency, and remaining budget before choosing a recovery action.',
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

      {/* ── Part 09 — Real World ──────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="story">
        <SectionTag text="// Part 09 — Real World" />
        <div style={{
          fontSize: 10, fontWeight: 700, letterSpacing: '.12em',
          textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 12,
          fontFamily: 'var(--font-mono)',
        }}>
          💼 What This Looks Like at Work
        </div>
        <SectionTitle>A Vendor File With 3% Bad Rows — Quarantine, Gate, and Replay Without Silent Loss</SectionTitle>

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
            Fictional scenario — FreshCart and ShipFast · Weekly vendor reconciliation file
          </div>

          <Para>
            Every Monday, fictional logistics partner ShipFast sends a CSV with
            180,000 delivery records for the previous week. This example file has
            5,400 rows where <code>delivery_fee</code> contains &ldquo;N/A&rdquo; rather than
            a decimal. The pipeline does not guess that this means zero: it
            quarantines the rows, checks the affected cohorts, and consults the
            vendor&rsquo;s documented data contract before deciding whether any
            record can be repaired.
          </Para>

          <CodeBox label="Execution log — a policy-approved partial publication, not a green full success">{`06:00:14 INFO  Loaded 180,000 rows from fictional ShipFast weekly report
06:00:18 WARNING  invalid_delivery_fee (source key retained in restricted DLQ) → DLQ (count: 1)
06:00:18 INFO  [continues processing without stopping]
06:04:22 INFO  Batch 1 complete: 5000 rows (47 rejected → DLQ)
...
06:18:44 INFO  Batch 36 complete: 5000 rows (150 rejected → DLQ)
06:18:47 INFO  DLQ count: 5,400 rows (3.0%); no required cohort is incomplete
06:18:49 INFO  Publication status: PUBLISHED_WITH_REJECTIONS; exclusions and freshness recorded
06:18:49 INFO  Policy threshold 5.0% is illustrative and contract-approved for this scenario

# Notification sent per this fictional dataset's approved policy; an aggregate threshold alone is not sufficient:
📋 vendor_reconciliation: 5,400 rows quarantined (3.0%); status=PUBLISHED_WITH_REJECTIONS`}</CodeBox>

          <CodeBox label="Monday morning — verify the source contract before applying a repair">{`-- Review counts and contract versions without exposing raw records in a broad query:
SELECT error_type, contract_version, COUNT(*)
FROM pipeline.dead_letter_queue
WHERE run_id = 'def45600-0000-4000-8000-000000000001' AND status = 'pending'
GROUP BY 1, 2;

# Vendor's written contract confirms "N/A" means no delivery fee only for a
# documented cash-on-delivery record type. Verify all affected rows match that
# type; rows outside it remain quarantined and are not coerced:
SELECT raw_record ->> 'record_type' AS record_type, COUNT(*)
FROM pipeline.dead_letter_queue
WHERE run_id = 'def45600-0000-4000-8000-000000000001' AND status = 'pending'
GROUP BY 1;
# record_type=COD  5400
# Illustrative CLI: implement a wrapper around reprocess_dlq_records first.
# Version the parser rule, run a bounded dry run, inspect cohorts, then redrive:
$ python dlq_reprocess.py --pipeline vendor_reconciliation --error-type validation --dry-run
$ python dlq_reprocess.py --pipeline vendor_reconciliation --error-type validation --apply`}</CodeBox>

          <Output>{`Illustrative first dry-run batch: selected=100 would_reprocess=100 still_invalid=0
Illustrative first apply batch:   selected=100 reprocessed=100 still_invalid=0
# The function above handles one batch; it does not implement a CLI or scan all 5,400.
# A full dry run needs a stable paging cursor because dry-run rows remain pending.
# After approved bounded redrive, reconcile counts and link the correction run.`}</Output>

          <Para>
            The initial run is explicitly partial, not a full success. The
            contract-backed repair is limited to the documented record type;
            records outside that rule stay quarantined. A required cohort
            failure would have blocked publication regardless of the 3%
            aggregate. Each bounded replay transaction is idempotent and linked
            to the original run so consumers can distinguish the correction
            from the first publication.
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
            q: 'Q1. How do you decide whether to retry an error or fail immediately? Walk me through your classification system.',
            a: `Start with the operation and its contract, not just the exception name or status class. Ask whether the cause can clear without code or configuration changes, whether the request may already have taken effect, and whether there is enough delivery budget left to retry safely.

Network timeouts and selected 5xx responses are retry candidates, not guarantees that the next attempt will work. A timed-out read can often be repeated; a timed-out write may have committed even though the response was lost. Make that write idempotent with a stable key or reconcile its outcome before replay. For PostgreSQL SQLSTATE 40001 (serialization failure) and 40P01 (deadlock), roll back and retry the complete transaction, including the reads and decisions that produced its writes.

Authentication and permission failures normally need operator or configuration action. A 404 is not automatically a bad row: it may be an expected absence for one endpoint and a broken reference for another. Treat a record as row-level only when an explicit domain validation rule identifies that record as invalid; do not route every ValueError, TypeError, or JSON parse failure to the DLQ.

Use an explicit classifier to produce a handling candidate, then check operation idempotency, retry limits, elapsed-time/deadline budget, and the dataset's completeness policy. Unknown exceptions should fail visibly without an automatic retry until they are classified; that is a safe default, not proof that the cause is intrinsically permanent.

For HTTP 429, parse Retry-After as delay-seconds or HTTP-date when supplied. Do not silently replace a malformed value with a short delay or retry before a valid requested delay. If the requested wait exceeds the remaining run budget, fail/defer the task with an explicit outcome rather than retrying early.`,
          },
          {
            q: 'Q2. What is exponential backoff with jitter and why is jitter necessary?',
            a: `For retry number k, a capped exponential delay has cap_k = min(max_delay, base_delay × 2^(k-1)); the first retry uses the base delay. Full jitter samples a delay uniformly from zero through that cap. Equal jitter and decorrelated jitter use different distributions/state. There is no single strategy that is correct for every service; choose one that fits the client's concurrency, latency, and retry policy.

Without jitter, many clients that fail together can wake at the same deterministic times and create synchronized request bursts. Randomized delays spread those attempts over a window and can reduce contention. A uniform model can estimate an average rate—for example, 100 retries across a two-second window averages about 50 per second—but real clients, network schedules, and load are not guaranteed to be uniform, so this is not a delivery-rate guarantee.

Backoff does not create an unlimited recovery window. Bound total attempts and elapsed time, set per-call timeouts, and stop before the job's freshness deadline. Respect server-supplied Retry-After minimums, then add only positive jitter if desired. Keep per-operation state for algorithms that need it; never store mutable decorrelated-jitter state on a shared function object.

AWS's Architecture Blog and Builders' Library explain backoff and jitter as tools for reducing synchronized load. Use a supported client SDK's documented policy when it already implements the service's retry contract, and avoid stacking SDK, application, and orchestrator retries without calculating their combined attempt count.`,
          },
          {
            q: 'Q3. What is a Dead Letter Queue, what should it contain, and how should it be monitored?',
            a: `A DLQ is a recoverable quarantine, not a trash can or an automatic guarantee of delivery. Persist enough controlled context to identify the source position, pipeline/run, rejection code, contract/schema version, timestamp, status, and the original record or a governed reference to it. Store only sanitized diagnostics in ordinary logs; raw records may contain personal or confidential data and need access control, encryption, retention, deletion, and audit policies.

Persist the quarantine outcome before acknowledging the source message or advancing a checkpoint past it. If the source offset and DLQ cannot be committed atomically, use an outbox/ledger or an explicit reconciliation design. A relational table is one implementation; a managed queue has its own retention, receive-count, and redrive behavior, which must be checked in that service's documentation.

Monitor both rates and backlog: rejections per run and by error/cohort, pending age and count, redrive success/failure, and whether source progress is blocked. Thresholds such as 5% or fixed pending counts are examples only; derive paging from freshness and completeness contracts. A low aggregate rate must not hide a missing critical cohort.

Reprocessing should be bounded and audited. Validate with a dry run, claim records safely when concurrent workers operate, apply idempotent destination writes, and update the DLQ status in the same transaction where possible. Unexpected infrastructure or programming failures should roll back and surface rather than being counted as another invalid row. Keep unresolved records until an authorized resolution; resolved-record retention and deletion are separate policy-controlled steps.`,
          },
          {
            q: 'Q4. Describe the circuit breaker pattern. When would you use it in a data pipeline?',
            a: `A circuit breaker tracks selected dependency-health failures across calls within its configured scope. In CLOSED, calls flow and eligible failures are counted. At the configured threshold it opens; while OPEN, calls fail fast without contacting the dependency. After a cooldown, HALF_OPEN permits a limited probe. Successful probes close the breaker according to its recovery rule; failed probes reopen it.

Use it when repeated calls to a failing dependency would consume scarce workers, connections, or downstream capacity. Count timeouts, selected server failures, or throttling according to the endpoint contract; do not count row validation, bad credentials, programming defects, or every exception as service-health evidence. Each call should still have a timeout and bounded retry budget.

A typical in-process breaker protects only that process or instance; it is not a fleet-wide switch. A distributed deployment may also need concurrency limits, shared gateway controls, or coordinated load shedding. A circuit-open result is not an empty successful dataset: propagate a failure or record an explicit deferred/partial state with a recovery cursor. Connection pooling reuses and bounds connections, but does not provide the same health policy.

Tune thresholds and cooldowns from observed service behavior and the pipeline's deadline. A single universal number such as five failures in a minute cannot be assumed correct for every dependency. Measure opens, half-open probes, recovery, and time spent rejecting calls, then test that the breaker does not suppress valid work after recovery.`,
          },
          {
            q: 'Q5. A pipeline processes 50,000 rows and one row causes an unhandled exception that crashes the entire pipeline. How do you redesign the error handling?',
            a: `First, define the row contract and raise an explicit RowValidationError only for a record-specific violation. Catch that type at the row boundary, persist the original record and safe diagnostic to the DLQ, and retain its source key/position. Do not assume ValueError, TypeError, KeyError, or JSONDecodeError always mean bad data; those can also reveal a code defect or an endpoint-wide contract change.

Second, let infrastructure, schema-wide, and unknown failures propagate to the batch/orchestrator boundary. Retry only classified transient failures, with a bounded attempt/time budget and an operation-safe replay strategy. For PostgreSQL serialization/deadlock errors, restart the entire transaction. If the write outcome is ambiguous, use idempotency or reconciliation rather than blindly replaying side effects.

Third, checkpoint only after each source record is durably written or quarantined. A DLQ write and source acknowledgment should share a transaction where possible; otherwise reconcile them. Use batch-level transactions and idempotent destination keys so a task restart does not duplicate already committed rows.

Finally, evaluate quality before publication: aggregate reject rate, required cohort completeness, freshness, and source counts. A policy-approved partial result must be labeled as such with exclusions and a recovery path. If a critical cohort is missing, block publication even when the overall rejection percentage is small. This separates recoverable row errors from systemic failures without silently dropping data or treating every invalid batch as acceptable.`,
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
            q: 'Catching every exception at the row level with except Exception: pass',
            a: 'This swallows infrastructure failures and programming defects: a database connection drop looks identical to one bad row, so the pipeline may silently "succeed" while failing to write data. Catch only an explicit row-contract exception at the row boundary; let other errors propagate to the batch/orchestrator policy. If an exception is logged and deliberately re-raised, do so without exposing raw payloads or secrets.',
          },
          {
            q: 'Retrying without any backoff — just calling the function again in a tight loop',
            a: 'A tight retry loop adds load precisely when a dependency may be overloaded. Use a capped delay with jitter where appropriate, honor a valid Retry-After value, and limit attempts and elapsed time. A retry policy must also consider call timeouts and the overall freshness deadline; sleeping alone does not bound a blocked call.',
          },
          {
            q: 'Writing to the DLQ but never actually looking at it',
            a: 'A DLQ nobody monitors becomes delayed data loss. Track pending count and age, rejection reasons, critical cohorts, redrive outcomes, storage/retention, and ownership. Define a dry-run and bounded replay process before the first record lands; keep raw data access-controlled and do not auto-delete unresolved records.',
          },
          {
            q: 'Setting an alert threshold once and never revisiting it as the pipeline\'s scale changes',
            a: 'A percentage alone can hide important failures, especially with small denominators or a critical cohort that is entirely absent. Derive thresholds from data contracts and consumer impact, evaluate aggregate and cohort-level counts, and revalidate them as volume, freshness needs, or source behavior changes. A threshold is policy, not a universal constant.',
          },
          {
            q: 'Assuming a circuit breaker replaces the need for retries, or vice versa',
            a: 'They solve different problems: bounded retries handle an eligible call failure; a circuit breaker limits repeated calls after classified dependency-health failures within its configured scope. A typical process-local breaker does not control an entire fleet. Keep both aligned with concurrency limits, safe replay semantics, and orchestration deadlines; never convert an open breaker into an empty successful result.',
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
            error: `Pipeline retries a 401 Unauthorized API response five times — every repeat fails and delays the actionable alert`,
            cause: 'The retry logic catches all HTTP errors without distinguishing transient from permanent. A 401 normally needs a documented token refresh or operator action; waiting and repeating the same request with the same credentials does not fix it.',
            fix: 'Classify using the endpoint contract and operation semantics. A 401 usually fails fast unless a documented credential-refresh flow applies. Do not encode “all 4xx except 429 fail, all 5xx retry” as a universal rule: 408, 409, 422, 501, and other statuses have endpoint-specific meaning. Retry only selected failures when the operation is safe and the attempt/deadline budget allows it. For 429, parse Retry-After and defer if it exceeds the run budget.',
          },
          {
            error: `Circuit breaker never opens — service has been returning 503 for 10 minutes but the pipeline keeps creating new connections and timeouts`,
            cause: 'The breaker may only observe successful HTTP transport: if the wrapper returns a 503 response without calling raise_for_status(), no exception reaches the breaker. Alternatively, the predicate may omit classified transport failures or count unrelated exceptions.',
            fix: 'Make the wrapped operation turn unsuccessful HTTP responses into exceptions (for example, raise_for_status()), then classify failures before updating breaker state. Count dependency-health failures such as eligible timeouts, selected 5xx, and throttling; do not count row validation, authorization, or programming errors as service outages. Test OPEN, HALF_OPEN, and recovery paths, including a probe exception.',
          },
          {
            error: `DLQ file grows to 10 GB and fills the pipeline server disk — pipeline crashes with "No space left on device"`,
            cause: 'The DLQ is writing large raw records (each order row is ~2 KB including JSON serialisation) to a local NDJSON file. Over several weeks of accumulation — due to a recurring validation issue that was never investigated — 5 million rejected records fill the disk. The DLQ was designed as a file with no size limit, monitoring, or cleanup.',
            fix: 'First stop growth and preserve evidence: check storage by status and age, confirm backups/replicas, and identify whether any records are unresolved or under a retention/legal hold. Move or archive only resolved records using an audited, verified process; never truncate or delete unresolved DLQ data to clear space. Then address the root cause, add capacity/byte-age alerts and retention controls, and test restore/replay from the archive. A database-backed DLQ still needs storage monitoring and lifecycle policy.',
          },
          {
            error: `Retry logic creates duplicate records — the write succeeded on the first attempt but the response was not received due to a network timeout, causing the retry to insert the same row again`,
            cause: 'The write to the destination succeeded and committed, but the network connection was interrupted before the response was delivered to the pipeline. The pipeline saw a Timeout exception and retried the write, which inserted a second copy of the same row. This is the at-least-once delivery problem — timeouts on writes are ambiguous: the write may or may not have succeeded.',
            fix: 'Treat the timeout as an ambiguous outcome. For a database sink, use a stable business/idempotency key backed by an enforced unique constraint and an upsert whose arbiter exists; PostgreSQL ON CONFLICT requires a matching unique or exclusion constraint. Reconcile the committed state before retrying when needed. For an external API, use the provider-supported idempotency key and understand its scope/retention; a key is not an eternal guarantee. Retry the entire transaction for serialization/deadlock errors.',
          },
          {
            error: `Alert fatigue — on-call engineers start ignoring Slack alerts because 90% of them resolve automatically within minutes`,
            cause: 'The alerting threshold is set to fire on every transient error, including ones that the retry logic handles successfully within 2 minutes. Engineers receive dozens of alerts per day that say "Pipeline Error" and then "Pipeline Recovered" immediately after. Over weeks, the alert channel becomes noise and real P1 alerts are missed in the flood.',
            fix: 'Implement policy-based alerting. Alert on exhausted retries, contract/credential failures, violated freshness or completeness objectives, and critical-cohort failures; record transient retries as metrics/logs unless they breach a service-specific budget. Use an observation or resolution window only where it fits the dependency and data deadline. Avoid a universal fixed wait or aggregate percentage, and ensure alert delivery itself is monitored.',
          },
          {
            error: `Aggregate DLQ rate is below threshold, but an entire required store or region is absent from the published dataset`,
            cause: 'The pipeline evaluates only total rejected rows / total rows. A small critical cohort can be completely rejected while a much larger healthy population keeps the aggregate percentage below threshold.',
            fix: 'Track expected, accepted, rejected, and missing counts for required cohorts. Block publication when a required cohort violates its completeness contract, even if the aggregate rate passes. If the dataset contract permits partial publication, label it explicitly, record exclusions and freshness, and provide a replay/reconciliation path.',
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

      <section style={{ marginBottom: 64 }} data-toc-kind="plain">
        <SectionTag text="// Official References" />
        <SectionTitle>Standards and Service Documentation</SectionTitle>
        <Para>
          These references support specific protocol and product behaviors in
          this lesson. Check the documentation for the exact versions and
          endpoints deployed in your own pipeline; service retry and retention
          behavior is not interchangeable across providers.
        </Para>
        <ul style={{ color: 'var(--muted)', lineHeight: 1.9, paddingLeft: 24 }}>
          <li><a href="https://www.rfc-editor.org/rfc/rfc9110.html#section-10.2.3" target="_blank" rel="noopener noreferrer">RFC 9110 §10.2.3 — Retry-After</a></li>
          <li><a href="https://www.postgresql.org/docs/current/mvcc-serialization-failure-handling.html" target="_blank" rel="noopener noreferrer">PostgreSQL — Serialization Failure Handling and complete-transaction retries</a></li>
          <li><a href="https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/" target="_blank" rel="noopener noreferrer">Amazon Builders&rsquo; Library — Timeouts, retries, and backoff with jitter</a></li>
          <li><a href="https://aws.amazon.com/blogs/architecture/exponential-backoff-and-jitter/" target="_blank" rel="noopener noreferrer">AWS Architecture Blog — Exponential Backoff and Jitter</a></li>
          <li><a href="https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-configure-dead-letter-queue-redrive.html" target="_blank" rel="noopener noreferrer">Amazon SQS — Dead-letter queue redrive behavior</a></li>
          <li><a href="https://docs.stripe.com/api/idempotent_requests" target="_blank" rel="noopener noreferrer">Stripe API — Idempotent requests and key retention</a></li>
          <li><a href="https://airflow.apache.org/docs/apache-airflow/3.4.1/core-concepts/tasks.html" target="_blank" rel="noopener noreferrer">Apache Airflow 3.4.1 — Task retries, retry policies, and execution timeouts</a></li>
          <li><a href="https://airflow.apache.org/docs/apache-airflow/3.4.1/howto/deadline-alerts.html" target="_blank" rel="noopener noreferrer">Apache Airflow 3.4.1 — Experimental Deadline Alerts</a></li>
          <li><a href="https://airflow.apache.org/docs/apache-airflow/3.4.1/administration-and-deployment/logging-monitoring/callbacks.html" target="_blank" rel="noopener noreferrer">Apache Airflow 3.4.1 — Callback types and callback logging</a></li>
          <li><a href="https://airflow.apache.org/docs/apache-airflow/3.4.1/howto/sla-to-deadlines.html" target="_blank" rel="noopener noreferrer">Apache Airflow 3.4.1 — Migrating from removed SLAs to Deadline Alerts</a></li>
        </ul>
      </section>

      {/* ── Key Takeaways ────────────────────────────────────────────── */}

      <DEWorkshop title="Budget retries against the delivery deadline"
        objective="Compute a retry budget and separate transient failure, invalid input and an uncertain side effect."
        prerequisites="Exceptions, HTTP status codes, idempotency and dataset freshness requirements.">
        <p>A task has 120 seconds before its downstream deadline. Four attempts with 20-second timeouts and waits of 2, 4 and 8 seconds consume up to 94 seconds before parsing, queuing and publication. More retries are not automatically more reliable if they make every consumer late.</p>
        <WorkshopCode language="python" expectedOutput={"request_budget=94\nremaining_seconds=26\naccepted=970 rejected=30 rejection_rate=3.0%"}>{`deadline = 120
attempts = 4
request_timeout = 20
waits = [2, 4, 8]
budget = attempts * request_timeout + sum(waits)
print(f"request_budget={budget}")
print(f"remaining_seconds={deadline - budget}")
accepted, rejected = 970, 30
print(f"accepted={accepted} rejected={rejected} "
      f"rejection_rate={rejected / (accepted + rejected):.1%}")`}</WorkshopCode>
        <p>The calculation is a request budget, not a guarantee: add queue delay, processing and any server Retry-After requirement. Put a total deadline around the operation. A timeout on a write can mean “committed but the response was lost,” so reconcile or use a documented idempotency key before repeating the side effect.</p>
        <h3>Practice: decide whether 3% is acceptable</h3>
        <p>All 30 rejected records are from one store. The aggregate rejection rate is only 3%. Should its revenue dashboard publish as complete?</p>
        <WorkshopAnswer>
          <p>No aggregate threshold proves that every consumer is safe. That store may be missing all its revenue. Add checks at critical cohorts and distinguish complete, degraded and failed publication. Route record validation failures to quarantine with source ID, reason, schema version and replay status. Infrastructure outages should not be disguised as millions of bad records.</p>
          <p>Assessment: define maximum attempts and elapsed time, retryable operations, alert ownership and a reconciliation procedure for uncertain outcomes. Prove that exhausting retries fails visibly.</p>
        </WorkshopAnswer>
        <p>Related tutorial: <a href="/learn/data-engineering/monitoring-observability">freshness and quality alerts</a>.</p>
      </DEWorkshop>

      <KeyTakeaways items={[
        "Classify using the endpoint/data contract, database SQLSTATE, operation semantics, and impact. A 404 or 5xx is not enough by itself to decide; only an explicit row-contract violation belongs in a row-level DLQ.",
        "A timeout after a write is an ambiguous outcome. Use a stable idempotency key, enforced unique constraint/upsert, or reconciliation before replaying side effects.",
        "Bound retries by attempt count, elapsed time, per-call timeouts, and the pipeline freshness deadline. Five attempts includes the initial call in the example decorator; Airflow's retries count is a separate, versioned setting.",
        "Use capped exponential backoff with an appropriate jitter distribution to reduce synchronized retry bursts. Jitter reduces contention but does not guarantee a uniform request rate; keep state per operation.",
        "For HTTP 429, parse Retry-After as delay-seconds or HTTP-date. Do not silently replace malformed values or retry before a valid server-requested time; defer/fail explicitly if the wait exceeds the remaining budget.",
        "For PostgreSQL SQLSTATE 40001 and 40P01, roll back and retry the complete transaction, including the reads and decisions that generated its writes. Retry only known conditions with bounded attempts.",
        "A circuit breaker counts classified dependency-health failures within its scope. A typical process-local breaker is not fleet-wide, and OPEN must never be reported as a successful empty dataset.",
        "Persist a DLQ record before acknowledging/checkpointing beyond its source position. Protect raw payloads with access, encryption, audit, and retention controls; keep secrets and raw data out of normal logs.",
        "Redrive in bounded, concurrency-safe batches. Use dry runs, idempotent destination writes, and an atomic status update where possible; let unexpected infrastructure/programming errors roll back and surface.",
        "Publication gates must check aggregate and critical-cohort completeness. A low overall rejection percentage cannot make a missing required store, region, or partition complete.",
        "Thresholds, paging tiers, and resolution windows are dataset/service policies, not universal constants. Alerts should state impact, safe error classification, progress, checkpoint, remaining budget, and owner while avoiding sensitive payloads.",
        "Airflow APIs are version-specific: Airflow 3 removed SLA; Deadline Alerts are experimental in Airflow 3.1+. Deadline alerts notify but do not cancel a task, and task execution_timeout applies per attempt.",
      ]} />


      {/* ── Next Module CTA ──────────────────────────────────────────────── */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '24px', marginTop: 40 }}>
        <p style={{ fontSize: 10, color: 'var(--muted)', letterSpacing: '.12em', textTransform: 'uppercase', fontFamily: 'var(--font-mono)', fontWeight: 700, margin: '0 0 10px' }}>
          What comes next
        </p>
        <p style={{ fontSize: 15, color: 'var(--text)', lineHeight: 1.85, margin: '0 0 20px' }}>
          Lesson 31 covers pipeline orchestration — what a scheduler actually does, how DAGs model dependencies, what backfill means and why it is hard, and the design decisions that determine how maintainable an orchestration layer is.
        </p>
        <Link href="/learn/data-engineering/pipeline-orchestration" style={{ background: '#00e676', color: '#000', padding: '11px 24px', borderRadius: 7, fontWeight: 700, fontSize: 13, textDecoration: 'none', display: 'inline-block' }}>
          Lesson 31 → Pipeline Orchestration — What a Scheduler Does
        </Link>
      </div>
    </LearnLayout>
  )
}
