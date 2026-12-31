import type { Metadata } from 'next'
import { LearnLayout } from '@/components/content/LearnLayout'
import Link from 'next/link'
import { Callout } from '@/components/content/Callout'
import { KeyTakeaways } from '@/components/content/KeyTakeaways'
import { DEWorkshop, WorkshopCode, WorkshopAnswer } from '@/components/content/DEWorkshop'

export const metadata: Metadata = {
  title: 'Building a Batch Pipeline From Scratch — Data Engineering | Chaduvuko',
  description:
    'Design a robust incremental batch pipeline, with a runnable local SQLite lab and deployment-specific PostgreSQL, Snowflake, and Airflow patterns.',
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

export default function BatchPipelineFromScratchModule() {
  return (
    <LearnLayout
      title="Building a Batch Pipeline From Scratch"
      description="From requirements to production deployment — schema validation, chunked extraction, transformation, upserts, observability, testing, and scheduling."
      section="Data Engineering — Lesson 28"
      readTime="85 min"
    >

      {/* ── Part 01 — What We Are Building ───────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 01 — What We Are Building" />
        <SectionTitle>A Complete Pipeline, Built the Right Way</SectionTitle>

        <Para>
          Previous lessons covered the theory — ingestion patterns, design principles,
          idempotency, observability. This lesson applies all of it to one concrete
          task: building a production-grade incremental pipeline for FreshCart&rsquo;s
          orders table, from scratch, one module at a time, explaining every decision
          along the way.
        </Para>

        <Para>
          By the end of this lesson you will understand a complete pipeline design
          with chunked extraction, schema validation, row-level error handling, upsert
          loading, structured observability, tests, and Airflow scheduling. The local
          SQLite lab runs without cloud services; the PostgreSQL, Snowflake, and
          Airflow sections are integration patterns that need environment-specific
          dependencies, configuration, and staging validation. The integration
          snippets use Python 3.10 or later. Cron is an alternative
          scheduler, not a second implementation in this lesson.
        </Para>

        <Para>
          FreshCart, its order data, row counts, timings, alert thresholds, and
          performance figures are illustrative teaching examples. They are not live
          telemetry from a real company or a benchmark of a provisioned platform.
        </Para>

        <HighlightBox>
          <div style={{
            fontSize: 14, fontWeight: 800, color: 'var(--text)',
            fontFamily: 'var(--font-display)', marginBottom: 14,
          }}>
            The pipeline we will build
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
            {[
              { label: 'Source', value: 'PostgreSQL replica — FreshCart orders table (500M rows)', color: '#4285f4' },
              { label: 'Pattern', value: 'Incremental high-watermark — updated_at based', color: '#7b61ff' },
              { label: 'Schedule', value: 'Every 15 minutes via Airflow', color: '#f97316' },
              { label: 'Destination', value: 'Snowflake — silver.orders table', color: '#00add4' },
              { label: 'Load mode', value: 'Upsert — MERGE (order_id) WHEN MATCHED THEN UPDATE', color: '#00e676' },
              { label: 'Freshness objective', value: 'Data no older than 20 minutes', color: '#facc15' },
            ].map((item) => (
              <div key={item.label} style={{
                borderLeft: `3px solid ${item.color}`,
                paddingLeft: 12,
              }}>
                <div style={{
                  fontSize: 10, fontWeight: 700, color: item.color,
                  fontFamily: 'var(--font-mono)', letterSpacing: '.1em',
                  textTransform: 'uppercase', marginBottom: 3,
                }}>{item.label}</div>
                <div style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 1.6 }}>
                  {item.value}
                </div>
              </div>
            ))}
          </div>
        </HighlightBox>

        <CodeBox label="Project structure — everything we will build">{`orders_pipeline/
├── pipeline/
│   ├── __init__.py
│   ├── config.py           # Configuration — loaded from env vars
│   ├── extract.py          # Extraction — chunked, watermark-based
│   ├── transform.py        # Transformation — pure functions, no I/O
│   ├── validate.py         # Validation — schema + business rules
│   ├── load.py             # Loading — upsert to Snowflake
│   ├── checkpoint.py       # Checkpoint — atomic read/write
│   ├── observability.py    # Logging + metrics + run table writes
│   └── main.py             # Entrypoint — orchestrates everything
├── tests/
│   ├── test_transform.py   # Unit tests — pure function coverage
│   ├── test_validate.py    # Unit tests — validation logic
│   └── test_integration.py # Integration tests — with test DB
├── dags/
│   └── orders_pipeline_dag.py  # Airflow DAG definition
├── requirements.txt
└── Dockerfile`}</CodeBox>

        <TryThis>
          Before reading any further, sketch your own version of this file tree for
          a pipeline you&rsquo;ve worked with (or one you can imagine — a weather API
          into a warehouse, a CSV drop into a lake). Naming one file per
          responsibility, before writing a line of code, is what keeps a pipeline
          maintainable a year later.
        </TryThis>
      </section>

      <Divider />

      {/* ── Part 02 — Configuration ───────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 02 — Configuration" />
        <SectionTitle>Configuration — From Environment, Validated at Startup</SectionTitle>

        <Para>
          Configuration is the first thing to get right. Every value that differs
          between environments (dev, staging, production) must come from an
          environment variable — never hardcoded. Pydantic validates the config
          at startup, ensuring the pipeline fails immediately with a clear error
          if a required variable is missing, rather than failing mid-run with a
          cryptic attribute error.
        </Para>

        <CodeBox label="pipeline/config.py — validated configuration from environment">{`from pydantic_settings import BaseSettings, SettingsConfigDict
from pydantic import Field, field_validator
from typing import Literal
from pathlib import Path
import re

IDENTIFIER_RE = re.compile(r'^[A-Za-z_][A-Za-z0-9_]*$')


class PipelineConfig(BaseSettings):
    """All configuration loaded from environment variables.
    Pydantic validates types and required fields at import time."""

    # ── Source database ────────────────────────────────────────────────────────
    source_db_url: str = Field(..., description='PostgreSQL connection string — read replica only')
    source_schema: str = Field(default='public')
    source_table:  str = Field(default='orders')

    # ── Destination ────────────────────────────────────────────────────────────
    dest_connection_name: str = Field(..., description='Name of an out-of-band Snowflake connection profile')
    dest_schema:    str = Field(default='silver')
    dest_table:     str = Field(default='orders')

    # ── Extraction ─────────────────────────────────────────────────────────────
    batch_size:          int = Field(default=50_000,  ge=1_000, le=500_000)
    overlap_minutes:     int = Field(default=5,       ge=0,     le=60)
    # overlap_minutes: extend the lower bound back by this many minutes.
    # This is a bounded-lateness assumption, not a lossless change cursor.

    # ── Checkpoint / DLQ / Observability ──────────────────────────────────────
    checkpoint_dir:     Path = Field(default=Path('/data/checkpoints'))
    dlq_dir:            Path = Field(default=Path('/data/dlq'))
    log_level:          Literal['DEBUG', 'INFO', 'WARNING', 'ERROR'] = 'INFO'
    pipeline_run_table: str  = Field(default='monitoring.pipeline_runs')
    environment:        Literal['development', 'staging', 'production'] = 'development'

    @field_validator('source_db_url')
    @classmethod
    def must_not_be_primary(cls, v: str) -> str:
        # A naming heuristic only; it cannot prove which server this URL reaches.
        if 'primary' in v.lower() and 'replica' not in v.lower():
            raise ValueError(
                'source_db_url appears to point to a primary. Verify the endpoint '
                'and use a database role that is read-only.'
            )
        return v

    @field_validator('checkpoint_dir', 'dlq_dir')
    @classmethod
    def ensure_dir_exists(cls, v: Path) -> Path:
        v.mkdir(parents=True, exist_ok=True)
        return v

    @field_validator('source_schema', 'source_table', 'dest_schema', 'dest_table')
    @classmethod
    def require_simple_identifier(cls, v: str) -> str:
        # These values are interpolated into SQL, not passed as bind parameters.
        if not IDENTIFIER_RE.fullmatch(v):
            raise ValueError('Use a simple unquoted SQL identifier')
        return v

    @field_validator('pipeline_run_table')
    @classmethod
    def require_qualified_run_table(cls, v: str) -> str:
        parts = v.split('.')
        if len(parts) != 2 or any(not IDENTIFIER_RE.fullmatch(p) for p in parts):
            raise ValueError('Use schema.table with simple unquoted identifiers')
        return v

    model_config = SettingsConfigDict(env_prefix='ORDERS_PIPELINE_')
    # Examples: ORDERS_PIPELINE_SOURCE_DB_URL=postgresql://...
    #           ORDERS_PIPELINE_DEST_CONNECTION_NAME=orders_pipeline
    #           ORDERS_PIPELINE_BATCH_SIZE=100000


config = PipelineConfig()   # singleton — imported by every pipeline module`}</CodeBox>

        <Callout type="info">
          The source URL check above is only a typo-catching heuristic; names such
          as <code>primary</code> or <code>replica</code> do not establish server
          identity or permissions. Verify the endpoint and enforce read-only access
          with the database role. For Snowflake, define the named connection profile
          (for example, <code>orders_pipeline</code>) in the deployment&rsquo;s
          <code>connections.toml</code>; keep credentials outside source control.
          This Pydantic example uses the Pydantic Settings v2
          <code>SettingsConfigDict</code> API.
        </Callout>

        <Output>{`$ python -m pipeline.main --date 2026-08-20
pydantic_core._pydantic_core.ValidationError: 1 validation error for PipelineConfig
source_db_url
  Field required [type=missing, input_value={...}, input_type=dict]

# fails on the very first line, naming the exact missing variable —
# not three functions deep during the 2 AM run`}</Output>

        <Callout type="tip">
          The <code>must_not_be_primary</code> validator is a small but real guard
          rail: a data engineer who copy-pastes the wrong connection string into
          <code>ORDERS_PIPELINE_SOURCE_DB_URL</code> finds out at startup, in plain
          English, instead of finding out from a page from the on-call DBA an hour
          later.
        </Callout>
      </section>

      <Divider />

      {/* ── Part 03 — Checkpoint ─────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 03 — Checkpoint" />
        <SectionTitle>Checkpoint — Atomic Watermark Replacement and Recovery</SectionTitle>

        <Para>
          The checkpoint is the pipeline&rsquo;s memory of where it left off. It must
          be written atomically — a crash during checkpoint write should leave
          the previous checkpoint intact, not a corrupted half-written file.
          It must be read defensively. A new deployment needs an approved bootstrap
          boundary. A corrupt checkpoint should fail visibly for controlled recovery,
          rather than silently triggering an unbounded historical reload.
          This local file is not transactionally coupled to Snowflake: destination
          writes must be replay-safe, and the checkpoint directory must be persistent
          across worker restarts. Atomic replacement protects the file from a partial
          write on the same filesystem; it does not make the remote load and file
          update one distributed transaction. The example flushes and syncs the
          temporary file before replacement; deployments that require guarantees
          across sudden power loss must also validate directory-sync and filesystem
          semantics for their operating system and storage.
        </Para>

        <SubSubTitle>Loading the watermark — defensively</SubSubTitle>

        <CodeBox label="pipeline/checkpoint.py — reading the watermark">{`import json
import os
import logging
import shutil
import tempfile
from datetime import datetime, timezone
from pathlib import Path

from .config import config

log = logging.getLogger(__name__)
CHECKPOINT_FILE = config.checkpoint_dir / 'orders_watermark.json'


def load_watermark() -> datetime:
    """Load the watermark from the last successful run.
    A missing file requires explicit bootstrap; corruption fails visibly."""
    if not CHECKPOINT_FILE.exists():
        bootstrap = os.environ.get("ORDERS_PIPELINE_BOOTSTRAP_FROM")
        if not bootstrap:
            raise RuntimeError(
                "Approve a bootstrap boundary via ORDERS_PIPELINE_BOOTSTRAP_FROM"
            )
        default = datetime.fromisoformat(bootstrap.replace("Z", "+00:00"))
        if default.tzinfo is None:
            raise ValueError("Bootstrap boundary requires a timezone")
        log.info('No checkpoint found — approved bootstrap: %s', default.isoformat())
        return default

    try:
        data = json.loads(CHECKPOINT_FILE.read_text())
        wm = datetime.fromisoformat(data['watermark'])
        if wm.tzinfo is None:
            raise ValueError("Checkpoint requires a timezone")
        log.info('Loaded watermark: %s', wm.isoformat())
        return wm
    except (json.JSONDecodeError, UnicodeDecodeError, KeyError, TypeError, ValueError) as e:
        log.error('Invalid checkpoint: %s', str(e))
        try:
            _archive_corrupt_checkpoint()
        except OSError as archive_error:
            raise RuntimeError(
                "Corrupt checkpoint could not be archived; recovery requires review"
            ) from archive_error
        raise RuntimeError(
            "Corrupt checkpoint copied for review; original remains in place"
        ) from e`}</CodeBox>

        <Output>{`INFO Loaded watermark: 2026-08-20T02:45:00+00:00
# on a fresh deploy with no checkpoint file yet:
INFO No checkpoint found — approved bootstrap: 2020-01-01T00:00:00+00:00
# Set ORDERS_PIPELINE_BOOTSTRAP_FROM only after verifying source history,
# replica lag, and source-load limits.`}</Output>

        <SubSubTitle>Saving the watermark — atomically, and archiving corruption</SubSubTitle>

        <CodeBox label="pipeline/checkpoint.py — writing the watermark">{`def save_watermark(watermark: datetime) -> None:
    """Save the watermark using write-then-rename.
    If the process is killed mid-write, the previous checkpoint is preserved."""
    payload = {
        'watermark': watermark.isoformat(),
        'saved_at':  datetime.now(timezone.utc).isoformat(),
        'pipeline':  'orders_incremental',
    }
    tmp_path: Path | None = None
    try:
        with tempfile.NamedTemporaryFile(
            mode='w',
            encoding='utf-8',
            dir=CHECKPOINT_FILE.parent,
            prefix=f'{CHECKPOINT_FILE.name}.',
            suffix='.tmp',
            delete=False,
        ) as tmp_file:
            tmp_path = Path(tmp_file.name)
            json.dump(payload, tmp_file, indent=2)
            tmp_file.flush()
            os.fsync(tmp_file.fileno())
        # The temp file is in the same directory/filesystem; replace is
        # supported when the destination already exists on POSIX and Windows.
        os.replace(tmp_path, CHECKPOINT_FILE)
    finally:
        if tmp_path is not None:
            tmp_path.unlink(missing_ok=True)
    log.info('Checkpoint saved: %s', watermark.isoformat())


def _archive_corrupt_checkpoint() -> None:
    """Copy the corrupt file; leave it in place so retries cannot bootstrap."""
    stamp = datetime.now(timezone.utc).strftime('%Y%m%d_%H%M%S_%f')
    archive_path = CHECKPOINT_FILE.with_suffix(f'.corrupt.{stamp}')
    shutil.copy2(CHECKPOINT_FILE, archive_path)
    log.warning('Copied corrupt checkpoint to: %s', str(archive_path))`}</CodeBox>

        <Output>{`INFO Checkpoint saved: 2026-08-20T03:00:12+00:00
# if the process is killed before os.replace():
# CHECKPOINT_FILE still contains the PREVIOUS valid watermark.
# A uniquely named temp file may remain and can be cleaned up after review.`}</Output>
      </section>

      <Divider />

      {/* ── Part 04 — Extraction ─────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 04 — Extraction" />
        <SectionTitle>Extraction — Chunked, Memory-Safe, Source-Respectful</SectionTitle>

        <Para>
          A 500-million-row orders table receives around 200,000 updates per
          day. Each 15-minute incremental run extracts roughly 2,000 rows.
          But on a bad day — pipeline down for 3 hours, source writes catching up —
          a single run might need to process 40,000 rows. The extraction layer
          must handle both cases without loading the complete result into client
          memory. A server-side cursor still keeps a connection and transaction
          open during extraction; monitor their lifetime and source impact.
        </Para>

        <Para>
          Those row counts are illustrative. Because this example reads a replica
          and filters on an application-maintained <code>updated_at</code>, a
          five-minute overlap is safe only if replica visibility delay and source
          timestamp lateness stay within that bound. Monitor replica replay lag and
          validate the bound from source behavior; a timestamp watermark cannot
          guarantee capture of arbitrarily late or backdated updates. Use a source
          change log/CDC or periodic reconciliation when the bound is not reliable.
          This example leaves the checkpoint unchanged after an empty extraction;
          that preserves a wider catch-up window but means long idle periods can
          make later queries scan more history. Advancing on an empty result can
          reduce rescans only when the same lateness and replica-lag bound is
          trustworthy.
        </Para>

        <SubSubTitle>Reading the clock from the source, never the pipeline server</SubSubTitle>

        <CodeBox label="pipeline/extract.py — connection and clock helpers">{`import logging
from datetime import datetime, timezone, timedelta
from typing import Iterator

import psycopg2
import psycopg2.extras

from .config import config
from .checkpoint import load_watermark

log = logging.getLogger(__name__)

EXTRACT_COLUMNS = [
    'order_id', 'customer_id', 'store_id', 'restaurant_id',
    'order_amount', 'delivery_fee', 'discount_amount',
    'status', 'payment_method', 'payment_status',
    'created_at', 'updated_at', 'delivered_at', 'cancelled_at',
    'cancellation_reason', 'promo_code', 'notes',
]

EXTRACT_SQL = f"""
    SELECT {', '.join(EXTRACT_COLUMNS)}
    FROM {config.source_schema}.{config.source_table}
    WHERE updated_at > %s AND updated_at <= %s
    ORDER BY updated_at ASC, order_id ASC
"""
# Schema/table identifiers are validated deployment settings above; placeholders
# are used for values. Never build identifiers from request or row data.


def get_source_now(conn) -> datetime:
    """Get current time from the SOURCE database, not this server —
    prevents clock skew between the pipeline host and the source DB."""
    with conn.cursor() as cur:
        cur.execute("SELECT NOW() AT TIME ZONE 'UTC'")
        return cur.fetchone()[0].replace(tzinfo=timezone.utc)


def get_source_connection():
    """Read-only connection with a query timeout.

    autocommit is deliberately OFF. extract_changed_rows() below opens a
    NAMED (server-side) cursor, and psycopg2 named cursors are transaction-
    scoped — the implicit DECLARE CURSOR needs an open transaction to stay
    alive across repeated fetchmany() calls. Under autocommit=True that
    transaction closes immediately, and the cursor is gone before the next
    fetchmany() runs (surfaces as "cursor does not exist")."""
    conn = psycopg2.connect(
        config.source_db_url,
        options='-c statement_timeout=300000',   # 5-minute statement timeout
    )
    conn.set_session(readonly=True, autocommit=False)
    return conn`}</CodeBox>

        <SubSubTitle>Streaming changed rows with a server-side cursor</SubSubTitle>

        <CodeBox label="pipeline/extract.py — the chunked extraction generator">{`def extract_changed_rows(conn) -> Iterator[tuple[list[dict], datetime, datetime]]:
    """Extract rows changed since the last watermark, in batches.
    Yields (batch_rows, batch_since, batch_until) tuples.

    A server-side cursor means PostgreSQL streams rows to us in batches —
    the full result set is never loaded into memory at once. Total memory
    usage is O(batch_size) regardless of how many rows actually changed."""
    since_raw = load_watermark()
    until     = get_source_now(conn)
    since     = since_raw - timedelta(minutes=config.overlap_minutes)

    log.info('Extracting rows updated %s → %s (overlap: %d min)',
             since.isoformat(), until.isoformat(), config.overlap_minutes)

    cursor_name = 'orders_extract_cursor'
    with conn.cursor(cursor_name, cursor_factory=psycopg2.extras.RealDictCursor) as cur:
        cur.execute(EXTRACT_SQL, (since, until))

        batch_num, total_rows = 0, 0
        while True:
            rows = cur.fetchmany(config.batch_size)
            if not rows:
                break
            batch_num  += 1
            batch       = [dict(row) for row in rows]
            total_rows += len(batch)
            log.info('Extracted batch %d: %d rows (total so far: %d)',
                      batch_num, len(batch), total_rows)
            yield batch, since_raw, until

    log.info('Extraction complete: %d batches, %d total rows', batch_num, total_rows)`}</CodeBox>

        <Output>{`INFO Extracting rows updated 2026-08-20T02:40:00+00:00 → 2026-08-20T03:00:12+00:00 (overlap: 5 min)
INFO Extracted batch 1: 1,842 rows (total so far: 1,842)
INFO Extraction complete: 1 batches, 1,842 rows`}</Output>

        <TryThis>
          Change <code>config.overlap_minutes</code> from 5 to 60 in your head and
          predict what happens to <code>rows_extracted</code> on the very next run.
          The Error Library at the end of this lesson has an entry for exactly this
          misconfiguration — check your prediction against it.
        </TryThis>
      </section>

      <Divider />

      {/* ── Part 05 — Validation ─────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 05 — Validation" />
        <SectionTitle>Validation — Catch Bad Data Before It Reaches the Warehouse</SectionTitle>

        <Para>
          Validation runs on every row before transformation. Invalid rows go
          to the Dead Letter Queue — a file where they can be inspected, fixed,
          and reprocessed — rather than crashing the pipeline or silently
          corrupting the destination. The row-level validation function is pure
          and easy to unit test; the batch adapter performs the DLQ I/O. Expected
          rule failures are quarantined, while unexpected exceptions or DLQ write
          failures stop the run before checkpoint advancement.
        </Para>

        <SubSubTitle>The row-level validation function</SubSubTitle>

        <CodeBox label="pipeline/validate.py — validate_row()">{`import json
import logging
import os
from datetime import datetime, timezone
from decimal import Decimal, InvalidOperation
from typing import NamedTuple

log = logging.getLogger(__name__)

VALID_STATUSES = frozenset({
    'placed', 'confirmed', 'preparing', 'ready',
    'picked_up', 'delivering', 'delivered', 'cancelled',
})
VALID_PAYMENT_METHODS = frozenset({
    'credit_card', 'debit_card', 'paypal', 'apple_pay', 'gift_card',
})


class ValidationResult(NamedTuple):
    is_valid: bool
    row:      dict | None   # cleaned row if valid, None if invalid
    error:    str | None    # error description if invalid


def validate_row(raw: dict) -> ValidationResult:
    """Validate and lightly normalise one order row.
    Pure function: no I/O, fully deterministic, easy to test."""

    if not raw.get('order_id'):
        return ValidationResult(False, None, 'missing_order_id')
    if not raw.get('customer_id'):
        return ValidationResult(False, None, f'missing_customer_id for order {raw["order_id"]}')

    raw_amount = raw.get('order_amount')
    if raw_amount is None:
        return ValidationResult(False, None, f'null_order_amount for order {raw["order_id"]}')
    try:
        amount = Decimal(str(raw_amount))
    except (InvalidOperation, ValueError, TypeError):
        return ValidationResult(False, None,
            f'non_numeric_order_amount: {raw_amount!r} for order {raw["order_id"]}')
    if not amount.is_finite():
        return ValidationResult(False, None,
            f'non_finite_order_amount for order {raw["order_id"]}')
    if amount < 0:
        return ValidationResult(False, None,
            f'negative_order_amount: {amount} for order {raw["order_id"]}')
    if amount > Decimal('500000'):
        return ValidationResult(False, None,
            f'suspiciously_large_amount: {amount} for order {raw["order_id"]}')

    raw_fee = raw.get('delivery_fee')
    raw_discount = raw.get('discount_amount')
    try:
        delivery_fee = Decimal(str(0 if raw_fee is None else raw_fee))
        discount_amount = Decimal(str(0 if raw_discount is None else raw_discount))
    except (InvalidOperation, ValueError, TypeError):
        return ValidationResult(False, None,
            f'invalid_delivery_or_discount_amount for order {raw["order_id"]}')
    if not delivery_fee.is_finite() or not discount_amount.is_finite():
        return ValidationResult(False, None,
            f'non_finite_delivery_or_discount_amount for order {raw["order_id"]}')

    raw_status = raw.get('status', '')
    status = str(raw_status).lower().strip() if raw_status else ''
    if status not in VALID_STATUSES:
        return ValidationResult(False, None,
            f'invalid_status: {raw_status!r} for order {raw["order_id"]}')

    created_at = raw.get('created_at')
    updated_at = raw.get('updated_at')
    if not created_at or not updated_at:
        return ValidationResult(False, None, f'missing_timestamp for order {raw["order_id"]}')
    for field in ('created_at', 'updated_at', 'delivered_at', 'cancelled_at'):
        value = raw.get(field)
        if value is not None and (
            not isinstance(value, datetime) or value.utcoffset() is None
        ):
            return ValidationResult(False, None,
                f'invalid_timezone_aware_timestamp: {field} for order {raw["order_id"]}')
    if updated_at < created_at:
        return ValidationResult(False, None,
            f'updated_at before created_at for order {raw["order_id"]}')

    if any(isinstance(raw[key], bool) or not isinstance(raw[key], (int, str))
           for key in ('order_id', 'customer_id')):
        return ValidationResult(False, None, 'invalid_order_or_customer_id')
    try:
        order_id = int(raw['order_id'])
        customer_id = int(raw['customer_id'])
    except (ValueError, TypeError, OverflowError):
        return ValidationResult(False, None, 'invalid_order_or_customer_id')

    payment_method = raw.get('payment_method')
    if payment_method is not None:
        norm_method = str(payment_method).lower().strip()
        if norm_method not in VALID_PAYMENT_METHODS:
            # Non-fatal: accept the row with an explicit unknown marker.
            norm_method = 'unknown'
    else:
        norm_method = None

    payment_status = raw.get('payment_status')
    if payment_status is not None and not isinstance(payment_status, str):
        return ValidationResult(False, None,
            f'invalid_payment_status for order {raw["order_id"]}')

    clean = {
        'order_id':            order_id,
        'customer_id':         customer_id,
        'store_id':            str(raw.get('store_id') or ''),
        'restaurant_id':       raw.get('restaurant_id'),
        # Money stays Decimal all the way to storage — converting to float
        # here would silently reintroduce the binary floating-point rounding
        # error this function just parsed order_amount as Decimal to avoid.
        # (See Part 07: the destination column is NUMBER(10,2), not FLOAT,
        # specifically so this precision survives into Snowflake.)
        'order_amount':        amount,
        'delivery_fee':        delivery_fee,
        'discount_amount':     discount_amount,
        'status':              status,
        'payment_method':      norm_method,
        'payment_status':      (payment_status or '').lower() or None,
        'created_at':          created_at,
        'updated_at':          updated_at,
        'delivered_at':        raw.get('delivered_at'),
        'cancelled_at':        raw.get('cancelled_at'),
        'cancellation_reason': raw.get('cancellation_reason'),
        'promo_code':          raw.get('promo_code'),
    }
    return ValidationResult(True, clean, None)`}</CodeBox>

        <Output>{`>>> validate_row({'order_id': 9284751, 'customer_id': 4201938, 'order_amount': '380.00',
...               'status': 'DELIVERED ', 'created_at': ..., 'updated_at': ...})
ValidationResult(is_valid=True, row={'order_id': 9284751, ..., 'status': 'delivered'}, error=None)

>>> validate_row({'order_id': 9284752, 'customer_id': 1, 'order_amount': -50.0, ...})
ValidationResult(is_valid=False, row=None, error='negative_order_amount: -50.0 for order 9284752')`}</Output>

        <SubSubTitle>Dead letter queue and batch-level validation</SubSubTitle>

        <CodeBox label="pipeline/validate.py — DLQWriter and validate_batch()">{`from pathlib import Path
from .config import config

class DLQWriter:
    """Writes invalid rows to a NDJSON dead letter queue file."""

    def __init__(self, run_id: str):
        self.path = config.dlq_dir / f'orders_{run_id}.ndjson'
        self._count = 0

    def write(self, raw_row: dict, error: str) -> None:
        self.write_many([(raw_row, error)])

    def write_many(self, rejected_rows: list[tuple[dict, str]]) -> None:
        """Append and sync one batch before its checkpoint can advance."""
        if not rejected_rows:
            return
        with open(self.path, 'a', encoding='utf-8') as f:
            for raw_row, error in rejected_rows:
                f.write(json.dumps({
                    'error':       error,
                    'row':         {k: str(v) for k, v in raw_row.items()},
                    'rejected_at': datetime.now(timezone.utc).isoformat(),
                }) + '\\n')
            f.flush()
            os.fsync(f.fileno())
        self._count += len(rejected_rows)

    @property
    def count(self) -> int:
        return self._count


def validate_batch(raw_rows: list[dict], dlq: DLQWriter) -> list[dict]:
    """Return valid rows and append rejected rows before returning.
    Validation failures are row-level; DLQ I/O failures propagate to stop the run."""
    valid_rows = []
    rejected_rows = []
    for raw in raw_rows:
        result = validate_row(raw)
        if result.is_valid:
            valid_rows.append({**result.row, 'ingested_at': datetime.now(timezone.utc)})
        else:
            rejected_rows.append((raw, result.error))

    dlq.write_many(rejected_rows)

    rejected_in_batch = len(raw_rows) - len(valid_rows)
    rejection_rate = rejected_in_batch / max(len(raw_rows), 1)
    if rejection_rate > 0.05:
        log.warning('High rejection rate: %.1f%% (%d of %d rows rejected)',
                     rejection_rate * 100, rejected_in_batch, len(raw_rows))

    return valid_rows`}</CodeBox>

        <Output>{`WARNING High rejection rate: 12.3% (34 of 277 rows rejected)
# 12.3% clears the 5% alert threshold — this is exactly the alert
# diagnosed in this lesson's Real World section below`}</Output>
      </section>

      <Divider />

      {/* ── Part 06 — Transformation ─────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 06 — Transformation" />
        <SectionTitle>Transformation — Pure Functions, No Side Effects</SectionTitle>

        <Para>
          Transformation logic lives in pure functions — they take data in and
          return data out, with no database calls, no file writes, no external
          state. This design constraint makes every transformation trivially
          unit-testable and completely debuggable without running the full pipeline.
        </Para>

        <CodeBox label="pipeline/transform.py — enrich_order()">{`def enrich_order(row: dict) -> dict:
    """Apply business enrichment to a validated order row.
    Pure function: same input always produces same output."""
    enriched = row.copy()

    # Total value: order + delivery - discount
    # All three inputs are Decimal (validate_row keeps money as Decimal end
    # to end, never float), so this arithmetic is exact — no binary
    # floating-point rounding error to worry about.
    enriched['total_value'] = round(
        row['order_amount'] + row['delivery_fee'] - row['discount_amount'], 2)

    # Value tier
    amount = row['order_amount']
    if amount >= 2000:
        enriched['order_tier'] = 'premium'
    elif amount >= 500:
        enriched['order_tier'] = 'standard'
    else:
        enriched['order_tier'] = 'economy'

    # Date parts for partitioning and reporting
    created = row.get('created_at')
    if created and hasattr(created, 'date'):
        enriched['order_date']  = created.date()
        enriched['order_hour']  = created.hour
        enriched['order_month'] = created.strftime('%Y-%m')
    else:
        enriched['order_date'] = enriched['order_hour'] = enriched['order_month'] = None

    # Delivery duration
    delivered_at = row.get('delivered_at')
    if created and delivered_at and hasattr(delivered_at, 'date'):
        enriched['delivery_minutes'] = round((delivered_at - created).total_seconds() / 60, 1)
    else:
        enriched['delivery_minutes'] = None

    # Cancellation classification
    reason = row.get('cancellation_reason') or ''
    if row['status'] == 'cancelled':
        system_reasons = {'payment_failed', 'restaurant_closed', 'no_rider_available'}
        enriched['cancellation_type'] = 'system' if reason.lower() in system_reasons else 'customer'
    else:
        enriched['cancellation_type'] = None

    enriched['has_promo'] = bool(row.get('promo_code'))
    return enriched


def transform_batch(rows: list[dict]) -> list[dict]:
    return [enrich_order(row) for row in rows]`}</CodeBox>

        <Output>{`>>> from decimal import Decimal
>>> enrich_order({'order_amount': Decimal('380.00'), 'delivery_fee': Decimal('40.00'), 'discount_amount': Decimal('20.00'),
...               'status': 'delivered', 'created_at': ..., 'delivered_at': ..., ...})
{'total_value': Decimal('400.00'), 'order_tier': 'economy', 'delivery_minutes': 55.0,
 'cancellation_type': None, 'has_promo': False, ...}`}</Output>

        <CodeBox label="pipeline/transform.py — schema projection for the destination">{`DEST_COLUMNS = [
    'order_id', 'customer_id', 'store_id', 'restaurant_id',
    'order_amount', 'delivery_fee', 'discount_amount', 'total_value',
    'status', 'payment_method', 'payment_status',
    'order_tier', 'order_date', 'order_hour', 'order_month',
    'delivery_minutes', 'cancellation_type', 'cancellation_reason',
    'has_promo', 'promo_code',
    'created_at', 'updated_at', 'delivered_at', 'cancelled_at', 'ingested_at',
]

def project_to_dest_schema(row: dict) -> dict:
    """Keep only destination columns — drops anything extra from enrichment."""
    return {col: row.get(col) for col in DEST_COLUMNS}`}</CodeBox>
      </section>

      <Divider />

      {/* ── Part 07 — Loading ─────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 07 — Loading" />
        <SectionTitle>Loading — Batch Upsert to Snowflake</SectionTitle>

        <Para>
          Loading is the most operationally sensitive step. A bad write pattern —
          one INSERT per row, no connection pooling, no transaction batching —
          can make a load much slower; the actual difference needs measurement.
          This integration pattern uses bulk staging: load to a per-run staging
          table via <code>write_pandas</code>, then MERGE to the destination in
          one SQL statement. The example creates and drops a regular staging table,
          not a Snowflake TEMPORARY table; a crashed process can leave it behind.
        </Para>

        <Callout type="info">
          The local SQLite workshop is the runnable, locally validated pipeline. This Snowflake
          section is an integration pattern, not a deployment-ready project: it requires compatible
          Python, pandas, PyArrow, and Snowflake Connector dependencies, a configured Snowflake
          account/warehouse/database/schema, and least-privilege credentials supplied outside
          source control. Pin and test dependency versions in a non-production environment.
        </Callout>

        <SubSubTitle>Staging and merging</SubSubTitle>

        <CodeBox label="pipeline/load.py — the MERGE and the upsert function">{`import logging
import re
import snowflake.connector
from snowflake.connector.pandas_tools import write_pandas
import pandas as pd

from .config import config
from .transform import DEST_COLUMNS

log = logging.getLogger(__name__)

def upsert_batch(rows: list[dict], conn, run_id: str) -> int:
    """Upsert one batch; return target rows actually inserted or updated."""
    if not rows:
        return 0

    df = pd.DataFrame(rows, columns=DEST_COLUMNS)
    if df['order_id'].duplicated().any():
        raise ValueError('MERGE input must contain at most one row per order_id')

    # A per-run name prevents concurrent invocations from overwriting one
    # shared staging table. run_id is generated from uuid.uuid4() by PipelineRun.
    if not re.fullmatch(r'[0-9a-fA-F-]{36}', run_id):
        raise ValueError('run_id must be a UUID')
    stage_table = f'orders_staging_{run_id.replace("-", "_")}'
    merge_sql = f"""
    MERGE INTO {config.dest_schema}.{config.dest_table} AS target
    USING (SELECT * FROM {config.dest_schema}.{stage_table}) AS source
    ON target.order_id = source.order_id
    WHEN MATCHED AND target.updated_at < source.updated_at THEN UPDATE SET
        {', '.join(f'{col} = source.{col}' for col in DEST_COLUMNS if col != 'order_id')}
    WHEN NOT MATCHED THEN
        INSERT ({', '.join(DEST_COLUMNS)})
        VALUES ({', '.join(f'source.{col}' for col in DEST_COLUMNS)});
    """

    try:
        success, nchunks, nrows, output = write_pandas(
            conn=conn, df=df, table_name=stage_table, schema=config.dest_schema,
            overwrite=True, auto_create_table=True,
            quote_identifiers=False,  # unquoted Snowflake SQL resolves names as uppercase
            use_logical_type=True,   # interpret Parquet logical types; verify the staged schema
        )
        if not success:
            raise RuntimeError(f'write_pandas failed: {output}')
        log.info('Staged %d rows in %d chunks', nrows, nchunks)

        with conn.cursor() as cur:
            cur.execute(merge_sql)
            result = cur.fetchone()
            rows_inserted = result[0] if result else 0
            rows_updated = result[1] if result and len(result) > 1 else 0
        log.info('Merge complete: %d inserted, %d updated', rows_inserted, rows_updated)
    except Exception:
        try:
            with conn.cursor() as cur:
                cur.execute(f'DROP TABLE IF EXISTS {config.dest_schema}.{stage_table}')
        except Exception:
            log.exception('Could not clean up staging table %s after load failure', stage_table)
        raise
    with conn.cursor() as cur:
        cur.execute(f'DROP TABLE IF EXISTS {config.dest_schema}.{stage_table}')
    return rows_inserted + rows_updated`}</CodeBox>

        <Output>{`INFO Staged 1,842 rows in 1 chunks
INFO Merge complete: 1,690 inserted, 152 updated`}</Output>

        <Para>
          The newer-timestamp predicate prevents an older replay from overwriting
          a newer destination row only when the source advances <code>updated_at</code>
          for every payload change. If two different payloads can share a timestamp,
          use a source version or CDC sequence instead. The source-batch duplicate
          check also does not prove the target is unique: Snowflake standard-table
          primary-key constraints are informational, so audit existing keys and
          define a repair procedure before relying on MERGE for uniqueness.
        </Para>
        <CodeBox label="Snowflake — find duplicate destination keys before relying on uniqueness">{`SELECT order_id, COUNT(*) AS copies
FROM silver.orders
GROUP BY order_id
HAVING COUNT(*) > 1
ORDER BY copies DESC, order_id;`}</CodeBox>

        <SubSubTitle>Creating the destination table — idempotently</SubSubTitle>

        <CodeBox label="pipeline/load.py — ensure_dest_table_exists()">{`def get_dest_connection():
    return snowflake.connector.connect(
                connection_name=config.dest_connection_name,
                network_timeout=120,
                login_timeout=60,
            )


def ensure_dest_table_exists(conn) -> None:
    """Create the destination table if missing. Safe to call on every start."""
    create_sql = f"""
    CREATE TABLE IF NOT EXISTS {config.dest_schema}.{config.dest_table} (
        order_id BIGINT NOT NULL, customer_id BIGINT NOT NULL,
        store_id VARCHAR(50), restaurant_id BIGINT,
        -- NUMBER(10,2), not FLOAT: money needs exact decimal precision, and
        -- the pipeline carries order_amount/delivery_fee/discount_amount as
        -- Python Decimal end to end (see validate.py) specifically so it can
        -- land here without floating-point rounding error.
        order_amount NUMBER(10,2) NOT NULL, delivery_fee NUMBER(10,2) NOT NULL DEFAULT 0,
        discount_amount NUMBER(10,2) NOT NULL DEFAULT 0, total_value NUMBER(10,2),
        status VARCHAR(30) NOT NULL, payment_method VARCHAR(30), payment_status VARCHAR(30),
        order_tier VARCHAR(20), order_date DATE, order_hour INTEGER, order_month VARCHAR(7),
        delivery_minutes FLOAT, cancellation_type VARCHAR(20), cancellation_reason VARCHAR(500),
        has_promo BOOLEAN DEFAULT FALSE, promo_code VARCHAR(100),
        created_at TIMESTAMP_TZ NOT NULL, updated_at TIMESTAMP_TZ NOT NULL,
        delivered_at TIMESTAMP_TZ, cancelled_at TIMESTAMP_TZ, ingested_at TIMESTAMP_TZ NOT NULL,
        -- Standard-table PKs are metadata, not uniqueness enforcement in Snowflake.
        -- The loader validates source keys; production also needs a target duplicate check.
        CONSTRAINT pk_orders PRIMARY KEY (order_id)
    )
    CLUSTER BY (order_date, store_id);
    """
    with conn.cursor() as cur:
        cur.execute(create_sql)
    log.info('Destination table verified: %s.%s', config.dest_schema, config.dest_table)`}</CodeBox>
      </section>

      <Divider />

      {/* ── Part 08 — Observability ───────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 08 — Observability" />
        <SectionTitle>Observability — Structured Logging and Run Metrics</SectionTitle>

        <Para>
          Observability is what separates a pipeline you can operate from one
          you can only hope works. Every run writes a row to a monitoring table.
          Every stage logs structured JSON. Row counts, durations, and rejection
          rates are captured per run. The monitoring table becomes a queryable
          history of every pipeline execution.
        </Para>

        <SubSubTitle>Structured JSON logging</SubSubTitle>

        <CodeBox label="pipeline/observability.py — StructuredFormatter and setup">{`import json, logging, sys, time, uuid
from datetime import datetime, timezone
from .config import config


class StructuredFormatter(logging.Formatter):
    """Emit logs as single-line JSON for easy parsing by log aggregators."""
    def format(self, record: logging.LogRecord) -> str:
        log_data = {
            'ts': datetime.now(timezone.utc).isoformat(), 'level': record.levelname,
            'logger': record.name, 'msg': record.getMessage(),
            'pipeline': 'orders_incremental', 'env': config.environment,
        }
        if record.exc_info:
            log_data['exception'] = self.formatException(record.exc_info)
        return json.dumps(log_data)


def setup_logging() -> None:
    handler = logging.StreamHandler(sys.stdout)
    handler.setFormatter(StructuredFormatter())
    root = logging.getLogger()
    root.setLevel(config.log_level)
    root.addHandler(handler)`}</CodeBox>

        <Output>{`{"ts": "2026-08-20T03:00:12Z", "level": "INFO", "logger": "pipeline_run", "msg": "Pipeline run started", "pipeline": "orders_incremental", "env": "production"}`}</Output>

        <SubSubTitle>Tracking one run&rsquo;s lifecycle</SubSubTitle>

        <CodeBox label="pipeline/observability.py — PipelineRun">{`class PipelineRun:
    """Tracks state for one execution. complete()/fail() log the final outcome."""

    def __init__(self, run_date: str):
        self.run_id          = str(uuid.uuid4())
        self.run_date        = run_date
        self.started_at      = datetime.now(timezone.utc)
        self.rows_extracted  = 0
        self.rows_written    = 0
        self.rows_rejected   = 0
        self.batches         = 0
        self.status          = 'running'
        self.error_message: str | None = None
        self._start_time     = time.monotonic()
        self.log              = logging.getLogger('pipeline_run')
        self.log.info('Pipeline run started', extra={'run_id': self.run_id, 'run_date': run_date})

    @property
    def duration_seconds(self) -> float:
        return round(time.monotonic() - self._start_time, 2)

    @property
    def rejection_rate(self) -> float:
        return (self.rows_rejected / self.rows_extracted) if self.rows_extracted > 0 else 0.0

    def complete(self) -> None:
        self.status = 'success'
        self.log.info(
            'Pipeline run complete: extracted=%d written=%d rejected=%d duration=%.1fs',
            self.rows_extracted, self.rows_written, self.rows_rejected, self.duration_seconds,
        )

    def fail(self, error: Exception) -> None:
        self.status        = 'failed'
        self.error_message  = f'{type(error).__name__}: {error}'
        self.log.error('Pipeline run FAILED after %.1fs: %s', self.duration_seconds, self.error_message)

    def to_record(self) -> dict:
        return {
            'run_id': self.run_id, 'pipeline_name': 'orders_incremental', 'run_date': self.run_date,
            'started_at': self.started_at.isoformat(), 'finished_at': datetime.now(timezone.utc).isoformat(),
            'status': self.status, 'rows_extracted': self.rows_extracted, 'rows_written': self.rows_written,
            'rows_rejected': self.rows_rejected, 'duration_seconds': self.duration_seconds,
            'error_message': self.error_message, 'environment': config.environment,
        }`}</CodeBox>

        <Output>{`INFO Pipeline run complete: extracted=1842 written=1808 rejected=34 duration=12.4s
ERROR Pipeline run FAILED after 301.2s: QueryCanceled: canceling statement due to statement timeout`}</Output>

        <CodeBox label="pipeline/observability.py — writing the run record">{`def write_run_record(run: 'PipelineRun', dest_conn) -> None:
    """Upsert this run's row into the monitoring table.

    dest_conn is a Snowflake connection (see load.py's get_dest_connection),
    and Snowflake has no ON CONFLICT — that is Postgres-only syntax. MERGE is
    the Snowflake equivalent, and it is the same construct load.py's
    MERGE_SQL already uses to upsert the orders table itself."""
    record = run.to_record()
    cols   = list(record.keys())

    select_exprs = ', '.join(f'%({c})s AS {c}' for c in cols)
    update_set   = ', '.join(f'{c} = source.{c}' for c in cols if c != 'run_id')
    insert_cols  = ', '.join(cols)
    insert_vals  = ', '.join(f'source.{c}' for c in cols)

    sql = f"""
        MERGE INTO {config.pipeline_run_table} AS target
        USING (SELECT {select_exprs}) AS source
        ON target.run_id = source.run_id
        WHEN MATCHED THEN UPDATE SET {update_set}
        WHEN NOT MATCHED THEN
            INSERT ({insert_cols}) VALUES ({insert_vals})
    """
    with dest_conn.cursor() as cur:
        cur.execute(sql, record)
    dest_conn.commit()`}</CodeBox>
      </section>

      <Divider />

      {/* ── Part 09 — Main Entrypoint ─────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 09 — The Main Entrypoint" />
        <SectionTitle>Putting It Together — The Pipeline Entrypoint</SectionTitle>

        <Para>
          The main module is the orchestration layer. It calls the other modules
          in order, handles the inter-step handoff, manages the checkpoint (saving
          only after successful destination writes and completed quarantine
          writes), and handles failures by recording them in the monitoring table
          without swallowing exceptions. If a process fails after a DLQ append but
          before checkpoint replacement, replay can append the same rejected event
          again; quarantine consumers should deduplicate by a stable source key.
        </Para>

        <CodeBox label="pipeline/main.py — run_pipeline()">{`import logging, sys
from .checkpoint    import save_watermark
from .config        import config
from .extract       import extract_changed_rows, get_source_connection
from .load          import get_dest_connection, upsert_batch, ensure_dest_table_exists
from .observability  import PipelineRun, setup_logging, write_run_record
from .transform      import transform_batch, project_to_dest_schema
from .validate       import DLQWriter, validate_batch

setup_logging()
log = logging.getLogger('main')


def run_pipeline(run_date_str: str) -> PipelineRun:
    run = PipelineRun(run_date=run_date_str)
    source_conn = dest_conn = None

    try:
        log.info('Connecting to source and destination...')
        source_conn = get_source_connection()
        dest_conn   = get_dest_connection()
        ensure_dest_table_exists(dest_conn)

        dlq = DLQWriter(run_id=run.run_id)
        last_successful_until = None

        for raw_batch, since, until in extract_changed_rows(source_conn):
            run.batches        += 1
            run.rows_extracted += len(raw_batch)

            valid_rows = validate_batch(raw_batch, dlq)
            run.rows_rejected += len(raw_batch) - len(valid_rows)
            if not valid_rows:
                # validate_batch returns only after all rejected rows were appended.
                # The DLQ path must be persistent; a replay may duplicate these entries.
                log.warning('Batch %d: all %d rows quarantined', run.batches, len(raw_batch))
                last_successful_until = until
                continue

            enriched  = transform_batch(valid_rows)
            projected = [project_to_dest_schema(row) for row in enriched]
            run.rows_written += upsert_batch(projected, dest_conn, run.run_id)
            last_successful_until = until

        # Every extracted row was either merged or written to the configured DLQ.
        if last_successful_until is not None:
            save_watermark(last_successful_until)
        else:
            log.info('No rows extracted — checkpoint unchanged')

        if run.rejection_rate > 0.05:
            log.warning(f'Rejection rate {run.rejection_rate:.1%} exceeds 5% threshold — '
                        f'investigate DLQ: {dlq.path}')

        run.complete()

    except Exception as exc:
        run.fail(exc)
        raise   # re-raise so Airflow/cron marks the run as failed

    finally:
        if dest_conn:
            try:
                write_run_record(run, dest_conn)
            except Exception as e:
                log.error('Failed to write run record: %s', str(e))
            finally:
                dest_conn.close()
        if source_conn:
            # autocommit=False (see get_source_connection) means the named-
            # cursor extraction left an open transaction on this connection.
            # It is read-only — nothing to persist — so roll back explicitly
            # rather than relying on close() to discard it implicitly.
            source_conn.rollback()
            source_conn.close()

    return run`}</CodeBox>

        <Output>{`INFO Connecting to source and destination...
INFO Destination table verified: silver.orders
INFO Extracting rows updated 2026-08-20T02:40:00+00:00 → 2026-08-20T03:00:12+00:00 (overlap: 5 min)
INFO Extracted batch 1: 1,842 rows (total so far: 1,842)
INFO Staged 1,808 rows in 1 chunks
INFO Merge complete: 1,656 inserted, 152 updated
INFO Checkpoint saved: 2026-08-20T03:00:12+00:00
INFO Pipeline run complete: extracted=1842 written=1808 rejected=34 duration=12.4s`}</Output>

        <CodeBox label="pipeline/main.py — CLI entrypoint">{`def main() -> None:
    import argparse
    from datetime import date
    parser = argparse.ArgumentParser(description='Orders incremental pipeline')
    parser.add_argument('--date', default=date.today().isoformat())
    args = parser.parse_args()

    run = run_pipeline(args.date)
    sys.exit(0 if run.status == 'success' else 1)


if __name__ == '__main__':
    main()`}</CodeBox>

        <TryThis>
          Trace through <code>run_pipeline</code> and find the one line that decides
          whether the checkpoint advances. Now imagine <code>upsert_batch</code> raises
          halfway through the <code>for</code> loop on batch 3 of 5 — which rows get
          re-processed on the next run, and why is that safe given the load step uses
          upsert semantics?
        </TryThis>
      </section>

      <Divider />

      {/* ── Part 10 — Testing ─────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 10 — Testing" />
        <SectionTitle>Testing — Unit Tests for Every Transformation and Validation Rule</SectionTitle>

        <Para>
          Pure functions are a gift to testing. Because <code>validate_row</code> and{' '}
          <code>enrich_order</code> take data in and return data out with no side
          effects, they can be tested exhaustively with zero mocking and zero
          infrastructure. The representative cases below cover selected rules and
          branches; add tests for the remaining rules and deployment-specific behavior.
        </Para>

        <CodeBox label="tests/test_validate.py — representative cases">{`import pytest
from datetime import datetime, timezone
from pipeline.validate import validate_row


def valid_order(**overrides) -> dict:
    base = {
        'order_id': 9284751, 'customer_id': 4201938, 'store_id': 'ST001',
        'restaurant_id': None, 'order_amount': 380.00, 'delivery_fee': 40.00,
        'discount_amount': 0.00, 'status': 'delivered', 'payment_method': 'debit_card',
        'payment_status': 'captured',
        'created_at': datetime(2026, 8, 20, 14, 0, 0, tzinfo=timezone.utc),
        'updated_at': datetime(2026, 8, 20, 14, 32, 0, tzinfo=timezone.utc),
        'delivered_at': datetime(2026, 8, 20, 14, 55, 0, tzinfo=timezone.utc),
        'cancelled_at': None, 'cancellation_reason': None, 'promo_code': None, 'notes': None,
    }
    return {**base, **overrides}


# ── Happy path ────────────────────────────────────────────────────────────────
def test_valid_order_passes():
    result = validate_row(valid_order())
    assert result.is_valid is True
    assert result.row['order_id'] == 9284751

def test_status_is_lowercased_and_trimmed():
    result = validate_row(valid_order(status='  DELIVERED  '))
    assert result.row['status'] == 'delivered'

def test_amount_as_string_accepted():
    result = validate_row(valid_order(order_amount='380.00'))
    assert result.row['order_amount'] == 380.00

# ── Required-field failures ───────────────────────────────────────────────────
def test_missing_order_id_fails():
    result = validate_row(valid_order(order_id=None))
    assert result.is_valid is False and 'missing_order_id' in result.error

def test_missing_customer_id_fails():
    result = validate_row(valid_order(customer_id=None))
    assert 'missing_customer_id' in result.error

# ── Amount validation ──────────────────────────────────────────────────────────
def test_negative_amount_fails():
    result = validate_row(valid_order(order_amount=-1.00))
    assert 'negative_order_amount' in result.error

@pytest.mark.parametrize('field,value', [
    ('delivery_fee', 'not-money'),
    ('discount_amount', float('nan')),
])
def test_malformed_or_non_finite_optional_money_fails(field, value):
    result = validate_row(valid_order(**{field: value}))
    assert result.is_valid is False
    assert 'delivery_or_discount_amount' in result.error

def test_zero_amount_passes():
    # Zero-amount orders are valid — free promo orders
    assert validate_row(valid_order(order_amount=0.00)).is_valid is True

def test_suspiciously_large_amount_fails():
    result = validate_row(valid_order(order_amount=600_000))
    assert 'suspiciously_large_amount' in result.error

# ── Status validation ──────────────────────────────────────────────────────────
@pytest.mark.parametrize('status', ['placed', 'delivered', 'cancelled', 'preparing'])
def test_known_statuses_pass(status):
    assert validate_row(valid_order(status=status)).is_valid is True

def test_unknown_status_fails():
    result = validate_row(valid_order(status='refunded'))
    assert 'invalid_status' in result.error

# ── Timestamp validation ───────────────────────────────────────────────────────
def test_updated_before_created_fails():
    created = datetime(2026, 8, 20, 14, 0, 0, tzinfo=timezone.utc)
    updated = datetime(2026, 8, 20, 13, 0, 0, tzinfo=timezone.utc)  # earlier!
    result  = validate_row(valid_order(created_at=created, updated_at=updated))
    assert 'updated_at before created_at' in result.error

def test_invalid_identifier_is_rejected():
    assert validate_row(valid_order(order_id='not-an-id')).error == 'invalid_order_or_customer_id'

def test_fractional_identifier_is_not_truncated():
    assert validate_row(valid_order(order_id=1.5)).error == 'invalid_order_or_customer_id'

def test_naive_timestamp_is_rejected():
    result = validate_row(valid_order(updated_at=datetime(2026, 8, 20)))
    assert 'invalid_timezone_aware_timestamp' in result.error`}</CodeBox>

        <CodeBox label="tests/test_transform.py — representative cases">{`from datetime import datetime, timezone
from pipeline.transform import enrich_order

def base_row(**overrides) -> dict:
    row = {
        'order_id': 9284751, 'order_amount': 380.00, 'delivery_fee': 40.00, 'discount_amount': 20.00,
        'status': 'delivered', 'promo_code': None,
        'created_at':   datetime(2026, 8, 20, 14,  0, 0, tzinfo=timezone.utc),
        'delivered_at': datetime(2026, 8, 20, 14, 55, 0, tzinfo=timezone.utc),
        'cancellation_reason': None,
    }
    return {**row, **overrides}

def test_total_value_computed_correctly():
    row = enrich_order(base_row(order_amount=380, delivery_fee=40, discount_amount=20))
    assert row['total_value'] == 400.00

def test_premium_order_tier():
    assert enrich_order(base_row(order_amount=2500))['order_tier'] == 'premium'

def test_delivery_minutes_computed():
    row = enrich_order(base_row())
    assert row['delivery_minutes'] == 55.0

def test_system_cancellation_classified():
    row = enrich_order(base_row(status='cancelled', cancellation_reason='payment_failed'))
    assert row['cancellation_type'] == 'system'

def test_promo_flag_true_when_code_present():
    assert enrich_order(base_row(promo_code='SAVE10'))['has_promo'] is True`}</CodeBox>

        <Output>{`# Illustrative output; the snippets above are a selection, not a complete suite.
$ pytest tests/ -v
tests/test_validate.py::test_valid_order_passes PASSED
tests/test_validate.py::test_status_is_lowercased_and_trimmed PASSED
tests/test_validate.py::test_missing_order_id_fails PASSED
tests/test_validate.py::test_negative_amount_fails PASSED
tests/test_validate.py::test_unknown_status_fails PASSED
tests/test_transform.py::test_total_value_computed_correctly PASSED
tests/test_transform.py::test_premium_order_tier PASSED
tests/test_transform.py::test_system_cancellation_classified PASSED
... additional tests and timing depend on your completed test suite ...`}</Output>
      </section>

      <Divider />

      {/* ── Part 11 — Scheduling ──────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 11 — Scheduling" />
        <SectionTitle>Scheduling — Airflow DAG for 15-Minute Incremental Runs</SectionTitle>

        <Para>
          The pipeline runs every 15 minutes via an Airflow DAG. The DAG is
          intentionally minimal — Airflow&rsquo;s job is scheduling and monitoring,
          not business logic. All pipeline logic stays in the pipeline package;
          the DAG just invokes it. The example uses Airflow 3.2+ imports for
          standard operators and synchronous callbacks. Deadline Alerts are
          experimental in Airflow 3.4.1; verify the feature and deploy the custom
          callback so it is importable on the worker for your Airflow release.
        </Para>

        <CodeBox label="dags/orders_pipeline_dag.py — DAG shell and default args">{`from datetime import timedelta
import logging
import pendulum
from airflow.sdk import (
    DAG, DeadlineAlert, DeadlineReference, SyncCallback,
)
from airflow.providers.standard.operators.python import PythonOperator
from airflow.providers.standard.operators.empty import EmptyOperator

dag_log = logging.getLogger('orders_pipeline_dag')

default_args = {
    'owner': 'data-team', 'depends_on_past': False,
    'email_on_failure': True, 'email_on_retry': False,
    'email': ['data-team@freshcart.com'],
    'retries': 2, 'retry_delay': timedelta(minutes=2),
    'retry_exponential_backoff': True,
    'execution_timeout': timedelta(minutes=30),   # hard cap; deadline alert is separate
}

def notify_deadline(dag_id: str) -> None:
    dag_log.error(
        'DAG deadline exceeded: %s; notify the on-call channel here',
        dag_id,
    )

with DAG(
    dag_id='orders_pipeline_incremental', default_args=default_args,
    description='FreshCart orders incremental ingestion (every 15 min)',
    schedule='*/15 * * * *',
    start_date=pendulum.datetime(2026, 3, 1, tz='UTC'),
    catchup=False, max_active_runs=1,
    deadline=DeadlineAlert(
        reference=DeadlineReference.DAGRUN_LOGICAL_DATE,
        interval=timedelta(minutes=8),
        callback=SyncCallback(
            notify_deadline,
            kwargs={'dag_id': 'orders_pipeline_incremental'},
        ),
    ),
    tags=['orders', 'ingestion', 'incremental', 'silver'],
) as dag:
    start = EmptyOperator(task_id='start')`}</CodeBox>

        <CodeBox label="dags/orders_pipeline_dag.py — the two task functions">{`def run_pipeline(**context):
    from pipeline.main import run_pipeline as _run
    # This date is run metadata; the source watermark defines extracted rows.
    run_date = context['data_interval_start'].strftime('%Y-%m-%d')
    result   = _run(run_date)

    context['ti'].xcom_push(key='rows_written',   value=result.rows_written)
    context['ti'].xcom_push(key='rows_extracted', value=result.rows_extracted)
    context['ti'].xcom_push(key='rows_rejected',  value=result.rows_rejected)

    if result.status != 'success':
        raise RuntimeError(f'Pipeline run failed: {result.error_message}')

ingest = PythonOperator(task_id='ingest_orders', python_callable=run_pipeline)


def check_row_count(**context):
    """Alert if the rejection rate is anomalous."""
    ti = context['ti']
    extracted = ti.xcom_pull(task_ids='ingest_orders', key='rows_extracted')
    rejected = ti.xcom_pull(task_ids='ingest_orders', key='rows_rejected')
    if extracted is None or rejected is None:
        raise ValueError('Missing pipeline row-count metrics from ingest task')
    rate = rejected / extracted if extracted else 0.0
    if rate > 0.05:
        raise ValueError(f'Rejection rate {rate:.1%} exceeds 5% threshold. Check DLQ: /data/dlq/')

quality_check = PythonOperator(task_id='quality_check', python_callable=check_row_count)
end = EmptyOperator(task_id='end')

start >> ingest >> quality_check >> end`}</CodeBox>

        <Para>
          <code>max_active_runs=1</code> limits active runs of this DAG; it does
          not serialize a second DAG or a process launched directly from the CLI.
          Global Airflow limits can further reduce concurrency. If every execution
          path must share one lock, use a database advisory lock or a distributed
          lease with ownership and expiry rather than a host-local temporary file.
        </Para>
        <Para>
          This deadline is a schedule-completion proxy, not a direct data-age
          measurement. For a freshness objective, also publish the consumed source
          watermark and source/replica replay lag (or a heartbeat for low-activity
          tables); a DAG can finish on time while its source or replica is already
          stale.
        </Para>
        <Para>
          The callback above only logs a deadline miss. Replace that body with
          the production notifier, and test the alert path in the target Airflow
          deployment; the callback must be importable by its worker.
        </Para>

        <Output>{`Airflow UI — orders_pipeline_incremental — run 2026-08-20T03:00:00
✓ start            0.1s
✓ ingest_orders   12.4s
✓ quality_check    0.3s
✓ end              0.1s
Total duration: 12.9s (DAG deadline: 8 min — not breached)`}</Output>
      </section>

      <Divider />

      {/* ── Part 12 — Misconceptions ──────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="myth">
        <SectionTag text="// Part 12 — Misconceptions" />
        <SectionTitle>Five Misconceptions About Building Production Pipelines</SectionTitle>

        {[
          {
            wrong: '"Idempotent just means the pipeline can\'t create duplicates"',
            right: 'That is one consequence of idempotency, not its definition. Idempotent means running the same operation twice produces the same end state as running it once — for this pipeline, upsert semantics achieve that specifically because the MERGE\'s WHEN MATCHED clause only updates when the source is actually newer. An upsert that blindly overwrote on every match would avoid duplicates but would NOT be idempotent against out-of-order replays.',
          },
          {
            wrong: '"As long as I use ON CONFLICT / MERGE, the order operations run in doesn\'t matter"',
            right: 'One correction before the real point: ON CONFLICT and MERGE are not two names for one universal mechanism — ON CONFLICT is Postgres-specific syntax, while MERGE is the equivalent upsert construct on Snowflake (and most other warehouses). This pipeline uses MERGE exclusively because the destination is Snowflake, which does not support ON CONFLICT at all. Whichever construct your database gives you, operation order still matters enormously for the checkpoint. Part 09\'s ordering — extract, validate, transform, load, THEN save the watermark — is load-bearing. Save the watermark before the load and a failed write silently skips data forever, upsert or not. The upsert protects you from re-processing after a crash; it does nothing to protect you from advancing past data that was never written.',
          },
          {
            wrong: '"A pipeline that has never failed in production is a well-designed pipeline"',
            right: 'It might just mean it has never been tested by real failure conditions yet. This lesson\'s Part 03 checkpoint, Part 04 statement timeout, and Part 05 dead letter queue exist specifically because failures are assumed to be inevitable — a pipeline with no failure-handling code that "has never failed" is one bad day away from silently corrupting the destination table with no way to detect it happened.',
          },
          {
            wrong: '"Adding more Airflow retries makes a flaky pipeline safer"',
            right: 'Retries only help if the underlying failure is transient AND the operation being retried is safe to repeat. Retrying a step that partially wrote data without idempotent semantics compounds the damage instead of fixing it. Part 07\'s upsert pattern is what makes retries (and the Part 11 DAG\'s retries=2) actually safe here — the retry mechanism and the idempotent design are two separate decisions that both have to be made correctly.',
          },
          {
            wrong: '"Once the pipeline passes all its unit tests, it\'s production ready"',
            right: 'Part 10\'s unit tests exercise selected cases of the pure functions (validate_row, enrich_order) in isolation — they say nothing about the source database timing out, the Snowflake warehouse being suspended, or another launcher triggering a concurrent run. The first-week scenarios are illustrative; tests against the relevant integrations and failure modes are still needed.',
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

      {/* ── Part 13 — Real World ──────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="story">
        <SectionTag text="// Part 13 — Real World" />
        <div style={{
          fontSize: 10, fontWeight: 700, letterSpacing: '.12em',
          textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 12,
          fontFamily: 'var(--font-mono)',
        }}>
          💼 What This Looks Like at Work
        </div>
        <SectionTitle>The First Week With a New Pipeline — Common Early Problems</SectionTitle>

        <Para>
          The pipeline is deployed and running. The first three days surface three
          classic first-production-week issues. Here is how each one is diagnosed
          and fixed using the observability layer built into the pipeline.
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
            Day 1, 09:00 — rejection rate alert fires at 12.3%
          </div>

          <CodeBox label="Diagnosis and fix — Issue 1">{`# Airflow alert: quality_check task failed with "Rejection rate 12.3%"

# Diagnosis — check the DLQ file referenced in the alert:
$ head -n1 /data/dlq/orders_run-abc123.ndjson | python3 -m json.tool
# {"error": "invalid_status: 'test_payment' for order 9284891", "row": {...}}
# → a load test is running against the orders system, and 'test_payment'
#   is a status our validator correctly rejects

# Fix — first confirm the source contract identifies test records explicitly.
# For this hypothetical source, the owner confirms the marker below. Filter it:
#   In extract.py, add to EXTRACT_SQL:
#   AND (status IS NULL OR LOWER(status) NOT LIKE 'test!_%' ESCAPE '!')
# '_' in LIKE is a wildcard unless escaped. NULL status remains available
# for validation/DLQ. Do not filter free text or assume a prefix denotes
# test traffic without a verified source contract and impact review.

# Verification:
$ python -m pipeline.main --date 2026-08-20
# Rejection rate: 0.0%`}</CodeBox>

          <div style={{
            fontSize: 11, fontWeight: 700, color: 'var(--accent)',
            background: 'rgba(0,230,118,0.1)', border: '1px solid rgba(0,230,118,0.2)',
            borderRadius: 6, padding: '4px 10px', fontFamily: 'var(--font-mono)',
            display: 'inline-block', margin: '28px 0 20px', letterSpacing: '.1em',
            textTransform: 'uppercase',
          }}>
            Day 2, 06:15 — DAG completion deadline missed, backlog run took 14 minutes instead of 8
          </div>

          <CodeBox label="Diagnosis and fix — Issue 2">{`-- Diagnosis — query the monitoring table:
SELECT run_id, rows_extracted, rows_written, duration_seconds
FROM monitoring.pipeline_runs
WHERE pipeline_name = 'orders_incremental' AND started_at::DATE = '2026-08-20'
ORDER BY started_at;

-- 06:00 run: rows_extracted=48,000   duration_seconds=847  (14 minutes)
-- typical run: rows_extracted=2,000   duration_seconds=45s
-- → the 00:00–05:45 runs all failed silently (Snowflake maintenance window)
--   06:00 processed 5.75 hours of backlog → expected to be slow

-- The configured 8-minute deadline is a freshness objective, not a task kill:
-- the 30-minute execution_timeout still lets this backlog finish. Route known
-- backfills to a policy with an appropriate deadline, and alert on failures too.
SELECT COUNT(*) AS failed_runs_in_window FROM monitoring.pipeline_runs
WHERE pipeline_name = 'orders_incremental' AND status = 'failed'
  AND started_at > NOW() - INTERVAL '2 hours';
-- alert if > 3 failures in the window; this count is not a consecutive streak`}</CodeBox>

          <div style={{
            fontSize: 11, fontWeight: 700, color: 'var(--accent)',
            background: 'rgba(0,230,118,0.1)', border: '1px solid rgba(0,230,118,0.2)',
            borderRadius: 6, padding: '4px 10px', fontFamily: 'var(--font-mono)',
            display: 'inline-block', margin: '28px 0 20px', letterSpacing: '.1em',
            textTransform: 'uppercase',
          }}>
            Day 3, 11:30 — Snowflake costs spike to 3× expected
          </div>

          <CodeBox label="Diagnosis and fix — Issue 3">{`-- Query history helps identify slow statements; it is not warehouse compute billing:
-- ACCOUNT_USAGE data is delayed; use it for analysis, not immediate alerting.
SELECT query_text, total_elapsed_time/1000 AS seconds, execution_status
FROM snowflake.account_usage.query_history
WHERE start_time > DATEADD('day', -1, CURRENT_TIMESTAMP()) AND warehouse_name = 'PIPELINE_WH'
ORDER BY total_elapsed_time DESC LIMIT 10;

-- Separately inspect warehouse compute metering for the same time window:
SELECT warehouse_name, SUM(credits_used_compute) AS compute_credits
FROM snowflake.account_usage.warehouse_metering_history
WHERE start_time > DATEADD('day', -1, CURRENT_TIMESTAMP())
  AND warehouse_name = 'PIPELINE_WH'
GROUP BY warehouse_name;

-- Do not add an arbitrary target-side date bound to make MERGE appear cheaper:
-- an older matching target row would no longer match and could be inserted again.
MERGE INTO silver.orders AS target
USING orders_staging AS source
ON target.order_id = source.order_id
WHEN MATCHED AND target.updated_at < source.updated_at THEN UPDATE SET
    status = source.status, updated_at = source.updated_at
WHEN NOT MATCHED THEN
    INSERT (order_id, status, updated_at)
    VALUES (source.order_id, source.status, source.updated_at);

-- Tune only after inspecting the query profile and partition scan. A target
-- partition predicate is safe only when a verified immutable key invariant
-- guarantees every matching order has the same partition value. The sample
-- pipeline does not establish that invariant; use clustering/search optimization
-- only when measured benefits justify their maintenance and service costs.
-- The 96-runs/day schedule above is illustrative, not a measured cost result.`}</CodeBox>
        </div>
      </section>

      <Divider />

      {/* ── Part 14 — Interview Prep ──────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="prep">
        <SectionTag text="// Part 14 — Interview Prep" />
        <SectionTitle>5 Interview Questions — With Complete Answers</SectionTitle>

        {[
          {
            q: 'Q1. Walk me through how you would design a production batch pipeline from scratch.',
            a: `I start by understanding the requirements before writing any code. What is the source system and can I use a read replica? What is the extraction pattern — full load or incremental? What is the destination and what load pattern is required — append, upsert, or full replace? What is the freshness objective and how is it measured? What happens when individual rows are invalid?

With those answers, I structure the pipeline into single-responsibility modules: config (validated from environment variables at startup), checkpoint (atomic read/write of watermark), extract (chunked server-side cursor, never SELECT *), validate_row (pure function, no I/O) plus a batch adapter that writes rejected rows to the DLQ, transform (pure functions, enrichment logic), load (batch upsert, per-run staging-table MERGE), and observability (structured JSON logging, run metadata table).

The extract module uses a PostgreSQL server-side cursor so the result set is never fully loaded into memory — it streams in batches of 50k rows regardless of how many total rows matched. The row validator returns ValidationResult values — valid rows continue, invalid rows are written to a DLQ file for inspection and reprocessing. A DLQ write failure must fail the run rather than advance the checkpoint.

The checkpoint is written atomically using write-then-replace and only after every extracted row was either merged or quarantined. If the pipeline crashes mid-run, the next run reprocesses from the last confirmed watermark. The five-minute overlap can catch bounded late visibility only when replica lag and source timestamp lateness stay within that bound; it is not a lossless cursor. Upsert semantics handle reprocessed destination rows, while a crash after a DLQ append but before checkpoint replacement can duplicate quarantine entries.

Finally I wrap this in an Airflow DAG with max_active_runs=1 to limit concurrent runs of that DAG, an execution_timeout hard cap, a version-appropriate deadline alert for the freshness objective, and a quality-check task that alerts when rejected rows exceed 5% of extracted rows. Separate DAGs or CLI processes need their own shared serialization mechanism if they must not overlap.`,
          },
          {
            q: 'Q2. Why should the checkpoint be saved AFTER the destination write, not before it?',
            a: `The checkpoint records where the pipeline should start from on its next run — specifically, the maximum watermark timestamp of the data successfully written to the destination.

If the checkpoint is saved before the destination write, and the write then fails (network error, Snowflake timeout, schema mismatch), the next run starts from the advanced checkpoint — after the data that should have been written. The rows that were extracted but not successfully written are skipped forever. The destination has a permanent gap.

If the checkpoint is saved after the destination write, and the checkpoint save fails or the process is killed between the write and the save, the next run starts from the previous checkpoint — before the data that was just written. It re-extracts and re-processes those rows. A replay-safe MERGE can preserve business state when its source version ordering is reliable, its target keys are unique, and concurrent writers are controlled. MERGE alone does not establish those conditions, and quarantined rows require their own replay path.

In this design, advance only after each extracted row has either been durably merged or recorded in the quarantine. Quarantined rows still need a separate recovery path; bounded timestamp overlap also cannot guarantee capture of every source change.

This also means the checkpoint file must be written atomically — using write-then-rename rather than direct file write. If the process is killed mid-write to the checkpoint file, write-then-rename ensures the old checkpoint file is untouched (the rename never happened), not a partially-written corrupt file.`,
          },
          {
            q: 'Q3. How do you prevent a batch pipeline from harming the production source database?',
            a: `There are four concrete measures I apply.

First, consider a read replica rather than the production primary. A large scan can put pressure on cache and I/O; impact varies with the workload. A replica has its own buffer pool, but shares upstream infrastructure and can lag or be cancelled during recovery conflicts. Monitor both systems, enforce source limits, and validate the endpoint and read-only role.

Second, use a statement timeout on the extraction query. A query that is supposed to take 2 minutes but runs 45 minutes due to a database anomaly holds a connection and a lock. Adding options="-c statement_timeout=300000" to the connection string kills any query that exceeds 5 minutes, ensuring the pipeline fails fast rather than holding resources indefinitely.

Third, add a read-only session mode: conn.set_session(readonly=True). This prevents the pipeline from accidentally issuing a write operation against the source — a bug that would be catastrophic on a production primary and should be impossible even on a replica.

Fourth, schedule heavy extraction outside peak hours. For daily full-load pipelines that must run against tables without replicas, schedule them at 2–4 AM when application traffic is lowest. Use pg_stat_activity to verify no application queries are blocked by the pipeline.

A fifth consideration for APIs: stay within rate limits with a proactive token bucket rate limiter and monitor the X-RateLimit-Remaining header to slow down before hitting the limit rather than receiving 429s reactively.`,
          },
          {
            q: 'Q4. What is a Dead Letter Queue in a pipeline context and how should it be implemented?',
            a: `A Dead Letter Queue is a separate destination for records that fail processing — records that cannot be parsed, fail validation, or cause an error during transformation. Instead of two bad options (crash the entire pipeline on one bad row, or silently drop the bad row), the DLQ provides a third option: quarantine the bad record with its error context, continue processing the rest of the batch, and provide a way to inspect and reprocess the quarantined records later.

In a batch pipeline, the DLQ is typically a NDJSON file (one JSON object per line) written to a known directory. Each entry contains the original raw record, the error that caused rejection, and the timestamp. The file name includes the pipeline run ID so it can be correlated to the run's monitoring record.

The DLQ implementation has two parts. The writer is called with the raw record and an error string — it appends a line to the file and increments a counter. The counter is checked after every batch and at the end of the run. If more than 5% of rows are rejected, an alert fires.

The DLQ is not a final resting place — it is a queue. Someone should monitor it and have a defined process for investigation and reprocessing. For a well-run pipeline: DLQ files are reviewed daily. If the rejection reason is a known transient issue (source system bug now fixed), the DLQ records are re-submitted for processing. If it is a schema change (new status value), the validation rules are updated and the records are reprocessed.

The DLQ should never be confused with the final destination. Records in the DLQ have NOT been loaded to the warehouse. The pipeline run record should include the DLQ count so analysts know exactly how many records are missing from the warehouse and where to find them.`,
          },
          {
            q: 'Q5. How do you test a data pipeline without running it end-to-end against real databases?',
            a: `The key is structuring the pipeline so that the logic that can be tested in isolation is isolated from the I/O that cannot.

The most valuable tests are unit tests on pure functions. The transformation module's enrich_order function takes a dict and returns a dict — no database calls, no file writes. I can call it with any input and assert on the output. Similarly, validate_row takes a dict and returns a ValidationResult — fully deterministic, no infrastructure. These functions can have 50+ test cases covering every validation rule, every edge case, every branch — and they run in milliseconds.

For the extraction and loading modules, I use test databases. For PostgreSQL extraction tests: spin up a PostgreSQL container using pytest-docker or testcontainers, insert known test rows, and verify the extract module returns exactly the rows it should. For Snowflake loading tests: use the Snowflake trial account or mock the write_pandas call with unittest.mock.patch.

Test the intended merge behavior with a small local fixture using the local database's supported SQL. SQLite's ON CONFLICT and PostgreSQL's SQL are not a substitute for Snowflake MERGE: verify the actual Snowflake statement, staging types, write_pandas, permissions and transaction behavior in a non-production Snowflake environment.

The checkpoint module tests verify atomic write-then-rename behaviour and corrupt file handling — these use tempfile and are trivially fast with no external dependencies.

The overall philosophy: write pure functions wherever possible (transformation, validation, business rules), unit test them exhaustively with pytest, and reserve integration tests for the few modules that genuinely require database connections (extraction, loading). The ratio should be approximately 80% unit tests, 20% integration tests.`,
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
            q: 'Using SELECT * instead of explicit column projection in the extraction query',
            a: 'When the source table gets a new column added upstream, SELECT * silently starts pulling it through the whole pipeline with no validation rule and no destination column for it — the load step either errors or silently drops it. Part 04\'s EXTRACT_COLUMNS list makes new source columns an explicit, visible decision instead of a surprise.',
          },
          {
            q: 'Skipping the read-only session flag because "the query is just a SELECT anyway"',
            a: 'A read-only flag is not there to catch queries you wrote on purpose — it catches the accidental one: a copy-pasted snippet, a debugging UPDATE left in a notebook cell, a bug in a shared helper function. conn.set_session(readonly=True) turns a potential production incident into an immediate, obvious error at the exact line that caused it.',
          },
          {
            q: 'Assuming a MERGE\'s WHEN MATCHED clause is automatically idempotent',
            a: 'A MERGE that updates on every match regardless of timestamps can overwrite a newer row with an older one. Part 07 puts target.updated_at < source.updated_at in WHEN MATCHED, not ON: putting it in ON could turn an existing older-source match into an insert. This guard depends on reliable source versions and target-key uniqueness.',
          },
          {
            q: 'Writing unit tests only for the happy path and skipping the edge cases',
            a: 'The validation function in Part 05 exists entirely to handle malformed data — a test suite that only checks valid_order() passing never proves the function does its actual job. Part 10\'s tests deliberately hit negative amounts, unknown statuses, and out-of-order timestamps because those are exactly the inputs that show up in production and never in a demo.',
          },
          {
            q: 'Picking a schedule interval without checking how fast the source data actually changes',
            a: 'A 15-minute schedule on a source that changes hourly can produce empty runs and unnecessary overhead, depending on timing and design. A slower schedule may violate the freshness objective, but the result depends on the agreed threshold, source visibility and processing time. Measure all three before choosing a cadence.',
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
            error: `psycopg2.errors.QueryCanceled: ERROR: canceling statement due to statement timeout — extraction query killed after 5 minutes`,
            cause: 'The pipeline connects with statement_timeout=300000 (5 minutes). The extraction query on the orders table took longer than 5 minutes — likely because the watermark gap was very large (long outage period creating a large backlog), table statistics are stale causing a bad query plan, or the read replica is under load from other queries.',
            fix: 'For a large backlog: temporarily increase statement_timeout for the first run after a long outage, or process bounded time windows in a controlled backfill. For a suspected bad plan, refresh statistics when appropriate and compare estimated versus actual rows with EXPLAIN (ANALYZE, BUFFERS) on a safe workload. A sequential scan can be correct for a broad window; an index scan is not universally better. If a selective query needs an index, CREATE INDEX CONCURRENTLY idx_orders_updated_at ON orders (updated_at) allows normal writes during the build, but takes longer and has operational caveats; follow PostgreSQL guidance and monitor the result.',
          },
          {
            error: `Pydantic ValidationError: ORDERS_PIPELINE_SOURCE_DB_URL — field required — pipeline exits immediately at startup`,
            cause: 'The required environment variable ORDERS_PIPELINE_SOURCE_DB_URL is not set. Pydantic BaseSettings raises ValidationError at import time when a required field has no value. The pipeline exits before processing any data.',
            fix: 'Set the missing environment variable: export ORDERS_PIPELINE_SOURCE_DB_URL="postgresql://user:pass@replica:5432/db". For production: ensure the variable is defined in the Kubernetes secret, Airflow connection, or .env file loaded before the process starts. The Pydantic validation is a feature — it catches missing config before the pipeline starts, not mid-run. Add a deployment check that verifies all required env vars are set before deploying.',
          },
          {
            error: `Snowflake ProgrammingError: 002003 (42S02): SQL compilation error: Table SILVER.ORDERS_STAGING does not exist — MERGE fails`,
            cause: 'The MERGE is running with a different database/schema/role context from the write_pandas call, or the stage name differs from the table that call created. In this lesson, success=False raises before MERGE; it does not silently continue.',
            fix: 'Check write_pandas success, nchunks, nrows and output, then inspect CURRENT_DATABASE(), CURRENT_SCHEMA(), CURRENT_ROLE() and SHOW TABLES using the same connection. Confirm the configured role can use the database/schema and create the stage table. Retry only a classified transient failure with a bounded policy; a retry does not fix a persistent context or permission mismatch.',
          },
          {
            error: `Pipeline runs complete successfully but Silver table row count grows unexpectedly — about 7.5k rows per run instead of the expected 2k`,
            cause: 'The overlap_minutes configuration is set to 60 minutes instead of 5 minutes. With a 15-minute schedule, the query window is then about 75 minutes rather than 20 minutes (the schedule interval plus overlap). Under a uniform arrival rate, that can extract roughly 3.75× as many rows, before accounting for retries, run duration, or uneven traffic.',
            fix: 'Choose the overlap from measured source lateness and replica replay lag, with explicit headroom; do not assume a universal 1–5 minute value. Compare rows_extracted against the run-cadence baseline, and remember the 60-versus-5-minute example yields a 75-versus-20-minute window. If lateness is unbounded, use CDC or periodic reconciliation rather than an ever-larger overlap.',
          },
          {
            error: `Airflow DAG max_active_runs=1 is not preventing concurrent runs — two pipeline instances are running simultaneously`,
            cause: 'max_active_runs limits concurrent active runs for this DAG. It does not coordinate a second DAG or a separate process launched with python -m pipeline.main; those can still reach the same source and destination.',
            fix: 'Check the run IDs, DAG IDs and launcher logs to find which path started each process. Route executions through one DAG when possible. If independent launchers must share serialization, use a database advisory lock or a distributed lease with expiry and ownership; a /tmp lock file is only host-local and can become stale after a crash.',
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

      <DEWorkshop title="Run a complete local pipeline twice"
        objective="Execute extraction, validation, merge, quarantine and checkpointing, including a batch where every row is rejected."
        prerequisites="Python functions and exceptions, SQL keys/transactions and incremental extraction. Python 3 with SQLite is sufficient; no cloud account is required.">
        <p>Before configuring a cloud platform, prove the recovery rules locally. The first source batch contains two orders, an update and one malformed amount; a second batch contains only rejected rows. The destination stores current order state, an event audit and a checkpoint. All three change in the same database transaction. The first attempt deliberately fails after writing an order; the assertions prove SQLite rolls back all three tables before the clean retry.</p>
        <WorkshopCode language="python" expectedOutput={"injected_failure_rollback=verified\nevents=4 accepted=3 quarantined=1\norders=2 total_minor=350 checkpoint=4\nsecond_run_applied=0\nall_rejected=2 quarantined=2 checkpoint=6 orders=2\nall_rejected_repeat=0"}>{`import json
import sqlite3
from pathlib import Path
from tempfile import TemporaryDirectory

source = [
    {"seq": 1, "id": 7, "amount": 100, "status": "new"},
    {"seq": 2, "id": 8, "amount": 250, "status": "paid"},
    {"seq": 3, "id": 7, "amount": 100, "status": "paid"},
    {"seq": 4, "id": 9, "amount": "bad", "status": "new"},
]

def run(db, batch=None, *, inject_failure=False):
    if batch is None:
        batch = source
    checkpoint = db.execute("SELECT seq FROM checkpoint").fetchone()[0]
    rows = [r for r in batch if r["seq"] > checkpoint]
    with db:
        for row in rows:
            valid = type(row["amount"]) is int and row["amount"] >= 0
            reason = "" if valid else "amount must be nonnegative integer"
            db.execute("INSERT INTO audit VALUES (?, ?, ?, ?)",
                       (row["seq"], int(valid), reason, json.dumps(row)))
            if valid:
                db.execute("""
                    INSERT INTO orders VALUES (?, ?, ?, ?)
                    ON CONFLICT(id) DO UPDATE SET
                      amount=excluded.amount, status=excluded.status, seq=excluded.seq
                    WHERE excluded.seq > orders.seq
                """, (row["id"], row["amount"], row["status"], row["seq"]))
                if inject_failure and row["seq"] == 1:
                    raise RuntimeError("injected failure after order write")
        if rows:
            db.execute("UPDATE checkpoint SET seq = ?", (max(r["seq"] for r in rows),))
    return len(rows)

with TemporaryDirectory() as directory:
    db = sqlite3.connect(str(Path(directory) / "warehouse.sqlite"))
    db.executescript("""
        CREATE TABLE orders (
          id INTEGER PRIMARY KEY, amount INTEGER NOT NULL,
          status TEXT NOT NULL, seq INTEGER NOT NULL
        );
        CREATE TABLE audit (
          seq INTEGER PRIMARY KEY, accepted INTEGER, reason TEXT, payload TEXT
        );
        CREATE TABLE checkpoint (seq INTEGER NOT NULL);
        INSERT INTO checkpoint VALUES (0);
    """)
    try:
        run(db, inject_failure=True)
    except RuntimeError as error:
        assert str(error) == "injected failure after order write"
    else:
        raise AssertionError("injected failure did not occur")
    assert db.execute("SELECT COUNT(*) FROM audit").fetchone()[0] == 0
    assert db.execute("SELECT COUNT(*) FROM orders").fetchone()[0] == 0
    assert db.execute("SELECT seq FROM checkpoint").fetchone()[0] == 0
    print("injected_failure_rollback=verified")

    run(db)
    again = run(db)
    events, accepted, quarantined = db.execute(
        "SELECT COUNT(*), SUM(accepted = 1), SUM(accepted = 0) FROM audit"
    ).fetchone()
    orders, total = db.execute("SELECT COUNT(*), SUM(amount) FROM orders").fetchone()
    checkpoint = db.execute("SELECT seq FROM checkpoint").fetchone()[0]
    assert (events, accepted, quarantined) == (4, 3, 1)
    assert (orders, total, checkpoint, again) == (2, 350, 4, 0)
    print(f"events={events} accepted={accepted} quarantined={quarantined}")
    print(f"orders={orders} total_minor={total} checkpoint={checkpoint}")
    print(f"second_run_applied={again}")

    all_rejected = [
        {"seq": 5, "id": 10, "amount": "bad", "status": "new"},
        {"seq": 6, "id": 11, "amount": -20, "status": "new"},
    ]
    assert run(db, all_rejected) == 2
    quarantined, checkpoint, orders_after = db.execute("""
        SELECT
          (SELECT COUNT(*) FROM audit WHERE seq > 4 AND accepted = 0),
          (SELECT seq FROM checkpoint),
          (SELECT COUNT(*) FROM orders)
    """).fetchone()
    assert (quarantined, checkpoint, orders_after) == (2, 6, 2)
    print(f"all_rejected=2 quarantined={quarantined} checkpoint={checkpoint} orders={orders_after}")
    rejected_repeat = run(db, all_rejected)
    assert rejected_repeat == 0
    print(f"all_rejected_repeat={rejected_repeat}")
    db.close()`}</WorkshopCode>
        <p>The audit has four original events but current state has two orders: event grain and entity grain differ. The all-rejected batch still advances the checkpoint because both rejection records commit durably with reasons in the same transaction; repeating it does not duplicate audit rows. A single-writer assumption keeps the example short; concurrent workers need an explicit claim/lock or serialization policy.</p>
        <h3>Practice: inject a failure</h3>
        <p>Raise an exception immediately after the first order write inside the transaction. Verify the audit, orders and checkpoint all roll back. Remove the fault and retry. After the all-rejected batch has advanced the checkpoint to 6, add event 7 correcting order 9 and confirm that it is loaded without duplicating the earlier orders.</p>
        <WorkshopAnswer>
          <p>After the injected exception, all three tables must retain their prior committed state. The retry processes the same source events safely. Event 7 creates order 9 while audit event 4 remains a historical rejection. If an approved process repairs event 4 in place instead, implement a distinct quarantine-replay path: the normal high-watermark extractor will not reread older sequence numbers.</p>
          <p>Assessment: explain which guarantees come from the database transaction and which come from the source sequence and primary keys. A local test establishes these mechanics; it does not benchmark a distributed cloud system.</p>
        </WorkshopAnswer>
        <p>Official references: <a href="https://docs.python.org/3/library/sqlite3.html">SQLite transactions and parameter binding</a>; <a href="https://docs.python.org/3/library/os.html#os.replace">Python os.replace</a>; <a href="https://docs.pydantic.dev/latest/concepts/pydantic_settings/">Pydantic Settings</a>; <a href="https://docs.snowflake.com/en/developer-guide/python-connector/python-connector-api#write_pandas">Snowflake write_pandas</a>; <a href="https://docs.snowflake.com/en/sql-reference/sql/merge">Snowflake MERGE</a>; <a href="https://docs.snowflake.com/en/sql-reference/constraints-overview">Snowflake constraints</a>; <a href="https://docs.snowflake.com/en/sql-reference/account-usage/query_history">Snowflake query history</a>; <a href="https://docs.snowflake.com/en/sql-reference/account-usage/warehouse_metering_history">Snowflake warehouse metering</a>; <a href="https://airflow.apache.org/docs/apache-airflow/3.4.1/howto/deadline-alerts.html">Airflow Deadline Alerts</a>; <a href="https://airflow.apache.org/docs/apache-airflow/3.4.1/faq.html">Airflow concurrency FAQ</a>.</p>
      </DEWorkshop>

      <KeyTakeaways items={[
        'Structure a pipeline into single-responsibility modules: config, checkpoint, extract, validate, transform, load, observability, main. Each module has one job. This makes every module independently testable, independently replaceable, and independently debuggable.',
        'Validate configuration with Pydantic BaseSettings at startup. Every missing required variable raises an error before any work starts — not mid-run with a cryptic attribute error. Use env_prefix to namespace variables. Add field validators for business constraints (no primary database URL).',
        'Write checkpoints with a same-filesystem temporary file and atomic replacement. Advance only after destination merges and quarantine appends complete. Reprocessing is safe only to the extent that destination keys and merge rules are idempotent; a DLQ append and checkpoint update are not one distributed transaction, so quarantine consumers should deduplicate stable source keys.',
        'Extract with server-side cursors (PostgreSQL named cursors). The full result set is never loaded into memory — rows stream in batches of BATCH_SIZE. Total client memory is O(BATCH_SIZE) regardless of how many rows changed. An overlap window handles only lateness within a measured bound; use CDC or reconciliation when the source can backdate or expose updates later than that bound.',
        'Keep row validation and transformation as pure functions, and put DLQ file I/O in a batch adapter. A DLQ write failure must stop the run before checkpoint advancement. Alert when rejected rows exceed 5% of all extracted rows, including when every row is rejected.',
        'Use the staging-table MERGE pattern for Snowflake loads. Write rows to a per-run staging table via write_pandas, reject duplicate source keys, and MERGE into the destination. Do not add an arbitrary target-side partition date to the ON condition: it can turn an existing match into a duplicate insert. Tune only after inspecting query profiles and measuring the warehouse metering history.',
        'Structured JSON logs can be queried by log aggregators (Datadog, CloudWatch, Loki). Add run_id and relevant metrics to the formatter and verify the monitoring write and alert path; the illustrated formatter does not yet include every extra field and a failed monitoring write is logged.',
        'Set max_active_runs=1 to limit concurrent runs of that Airflow DAG; it does not coordinate separate DAGs or CLI processes. Set a hard execution_timeout and a separate freshness deadline alert. In Airflow 3, SLA callbacks were removed; Deadline Alerts are experimental in 3.4.1, so verify version and callback deployment requirements.',
        'The Airflow DAG is a thin wrapper — all pipeline logic lives in the pipeline package. The DAG calls one function and pushes XCom metrics. This means the pipeline can be tested, run, and debugged independently of Airflow — python -m pipeline.main --date 2026-08-20.',
        'The three common first-week issues: (1) unexpected rejections from unknown statuses — inspect the DLQ and decide whether the source filter or accepted domain should change; (2) slow recovery after outages — monitor consecutive failures and size backfill deadlines separately; (3) higher warehouse cost — compare query profiles with warehouse compute metering, then optimize without changing MERGE match semantics.',
      ]} />


      {/* ── Next Module CTA ──────────────────────────────────────────────── */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '24px', marginTop: 40 }}>
        <p style={{ fontSize: 10, color: 'var(--muted)', letterSpacing: '.12em', textTransform: 'uppercase', fontFamily: 'var(--font-mono)', fontWeight: 700, margin: '0 0 10px' }}>
          What comes next
        </p>
        <p style={{ fontSize: 15, color: 'var(--text)', lineHeight: 1.85, margin: '0 0 20px' }}>
          Lesson 29 covers idempotency and atomicity — the two properties that separate toy pipelines from production ones — and exactly how to make pipelines safe to restart after any failure at any stage.
        </p>
        <Link href="/learn/data-engineering/idempotency-atomicity" style={{ background: '#00e676', color: '#000', padding: '11px 24px', borderRadius: 7, fontWeight: 700, fontSize: 13, textDecoration: 'none', display: 'inline-block' }}>
          Lesson 29 → Idempotency, Atomicity and Pipeline Restartability
        </Link>
      </div>
    </LearnLayout>
  )
}
