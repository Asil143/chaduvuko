import type { Metadata } from 'next'
import { LearnLayout } from '@/components/content/LearnLayout'
import Link from 'next/link'
import { Callout } from '@/components/content/Callout'
import { KeyTakeaways } from '@/components/content/KeyTakeaways'
import { DEWorkshop, WorkshopCode, WorkshopAnswer } from '@/components/content/DEWorkshop'

export const metadata: Metadata = {
  title: 'Idempotency, Atomicity, and Pipeline Restartability — Data Engineering | Chaduvuko',
  description:
    'The three properties that support reliable data pipelines — precise idempotency and atomicity guarantees, safe replay boundaries, and recovery across systems.',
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

export default function IdempotencyAtomicityModule() {
  return (
    <LearnLayout
      title="Idempotency, Atomicity, and Pipeline Restartability"
      description="Precise idempotency and atomicity guarantees, safe replay boundaries, and recovery across system boundaries."
      section="Data Engineering — Lesson 29"
      readTime="70 min"
    >

      {/* ── Part 01 — Why These Three Properties ─────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 01 — The Properties That Define Reliability" />
        <SectionTitle>Why These Three Properties Define the Difference Between a Pipeline and a Liability</SectionTitle>

        <Para>
          A pipeline that works is not the same as a pipeline that is reliable.
          For example, a pipeline that succeeds on 95% of runs still fails on
          the other 5%. Whether those failures cause incomplete, partial, or
          duplicated data depends on its commit, publication, and recovery
          design. Even correctly recovered failures can delay downstream decisions.
        </Para>

        <Para>
          Three properties distinguish a reliable pipeline from a fragile one.
          Idempotency means repeating the same logical operation leaves the same
          business state; it does not require operational metadata such as
          <code>last_attempt_at</code> to stay unchanged. Atomicity means one
          declared unit of work commits as a whole or rolls back as a whole; it
          does not make an entire multi-system pipeline one transaction.
          Restartability means recovery can replay from a known safe boundary
          without losing or duplicating business effects. It does not resume at
          the exact instruction where a process stopped. This lesson builds all
          three around FreshCart&rsquo;s illustrative orders pipeline.
        </Para>

        <HighlightBox>
          <div style={{
            fontSize: 14, fontWeight: 800, color: 'var(--text)',
            fontFamily: 'var(--font-display)', marginBottom: 16,
          }}>
            The three properties in one table
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
            {[
              {
                name: 'Idempotency',
                color: '#00e676',
                question: 'Can I run this again safely?',
                guarantee: 'Repeating the same logical operation preserves the same business state; operational attempt metadata may change.',
                mechanism: 'Stable keys + enforced uniqueness + bounded, versioned replay',
                violated: 'Plain INSERT without conflict handling → duplicates on rerun',
              },
              {
                name: 'Atomicity',
                color: '#7b61ff',
                question: 'Is the destination ever in a half-written state?',
                guarantee: 'A declared transaction boundary commits all its changes or none; larger workflows may span multiple boundaries.',
                mechanism: 'Database transactions + platform-specific staged publication',
                violated: 'Loop of individual INSERTs auto-committed → partial batch on crash',
              },
              {
                name: 'Restartability',
                color: '#f97316',
                question: 'Can it recover from this failure at a safe boundary?',
                guarantee: 'Recovery replays from a known safe checkpoint; idempotent effects make bounded replay safe.',
                mechanism: 'Atomic checkpoints + idempotent writes + per-unit progress tracking',
                violated: 'No durable progress record → work restarts from the beginning; replay safety still matters',
              },
            ].map((item) => (
              <div key={item.name} style={{
                background: 'var(--bg2)', border: `1px solid ${item.color}30`,
                borderTop: `3px solid ${item.color}`, borderRadius: 10, padding: '16px 18px',
              }}>
                <div style={{
                  fontSize: 14, fontWeight: 800, color: item.color,
                  fontFamily: 'var(--font-display)', marginBottom: 8,
                }}>{item.name}</div>
                <div style={{
                  fontSize: 11, fontWeight: 700, color: 'var(--muted)',
                  fontFamily: 'var(--font-mono)', marginBottom: 4,
                }}>{item.question}</div>
                <div style={{ fontSize: 12, color: 'var(--text)', lineHeight: 1.6, marginBottom: 8 }}>
                  {item.guarantee}
                </div>
                <div style={{ fontSize: 11, color: item.color, marginBottom: 6, fontFamily: 'var(--font-mono)' }}>
                  ✓ {item.mechanism}
                </div>
                <div style={{ fontSize: 11, color: '#ff4757', fontFamily: 'var(--font-mono)' }}>
                  ✗ {item.violated}
                </div>
              </div>
            ))}
          </div>
        </HighlightBox>

        <Callout type="info">
          These three properties are related but not interchangeable. Idempotency
          makes replay safe only when the pipeline resumes from a correctly
          persisted checkpoint and repeats the same logical input or applies an
          explicit source-version rule. Atomic commits help keep each declared
          unit of work consistent, but do not make independent system effects
          transactional. Together they form a correctness foundation that must be
          designed at each system boundary.
        </Callout>

        <TryThis>
          Ask of any pipeline you&rsquo;ve written: &ldquo;what happens if this runs twice for
          the exact same input, back to back?&rdquo; If you don&rsquo;t know the answer with
          certainty, its idempotency is unverified; design tests that expose
          replay and failure boundaries before relying on it.
        </TryThis>
      </section>

      <Divider />

      {/* ── Part 02 — Idempotency In Depth ───────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 02 — Idempotency" />
        <SectionTitle>Idempotency — Every Form It Takes in Data Engineering</SectionTitle>

        <Para>
          In mathematics, a function f is idempotent if f(f(x)) = f(x) — applying
          it twice gives the same result as applying it once. For a data pipeline,
          define which logical operation and business state are being compared:
          replaying one stable input must not create duplicate business effects.
          Run timestamps, attempt counters, logs and billing metadata can still
          change. A later source version is a new input and should update the
          business state rather than be mistaken for a duplicate replay.
        </Para>

        <SubSubTitle>Form 1 — write-layer idempotency: upserts and UNIQUE constraints</SubSubTitle>

        <CodeBox label="Plain INSERT vs upsert — the difference a rerun exposes">{`-- BAD: plain INSERT — NOT idempotent
INSERT INTO silver.orders (order_id, status, amount)
VALUES (9284751, 'delivered', 380.00);
-- run this twice → two rows with order_id = 9284751

-- GOOD: upsert — idempotent
INSERT INTO silver.orders (order_id, status, amount, updated_at)
VALUES (9284751, 'delivered', 380.00, '2026-03-17 20:14:32')
ON CONFLICT (order_id) DO UPDATE SET
    status = EXCLUDED.status, amount = EXCLUDED.amount, updated_at = EXCLUDED.updated_at
WHERE orders.updated_at < EXCLUDED.updated_at;
-- the WHERE clause stops a replayed OLDER record from overwriting a newer one
-- PostgreSQL requires a matching unique index/constraint for this conflict target.
-- If none exists, PostgreSQL raises an error; it does not silently insert a duplicate.
-- Verify the key in the database catalog before relying on this upsert:
SELECT constraint_name FROM information_schema.table_constraints
WHERE table_schema = 'silver' AND table_name = 'orders'
  AND constraint_type IN ('PRIMARY KEY', 'UNIQUE');
-- Also inspect the key columns and unique indexes; a composite key containing
-- order_id is not the same as a unique arbiter on order_id alone.
SELECT indexname, indexdef FROM pg_indexes
WHERE schemaname = 'silver' AND tablename = 'orders';`}</CodeBox>

        <Output>{`>>> run pipeline for 2026-03-17, twice in a row
SELECT COUNT(*) FROM silver.orders WHERE order_date = '2026-03-17';
-- 48,234  (identical after both runs — upsert did its job)`}</Output>

        <SubSubTitle>Form 2 — extraction-layer idempotency: fixed windows, not relative ones</SubSubTitle>

        <CodeBox label="A relative window changes on rerun; stored bounds make the interval repeatable">{`-- BAD: relative window — NOT repeatable across attempts
SELECT * FROM orders WHERE updated_at > NOW() - INTERVAL '15 minutes';
-- a run at 06:00 selects after 05:45; a rerun at 06:10 selects after 05:55 —
-- the two attempts process different intervals

-- GOOD: fixed window, upper bound stored at run start
SELECT * FROM orders
WHERE updated_at > '2026-03-17 05:45:00'   -- from checkpoint
  AND updated_at <= '2026-03-17 06:00:00'; -- fixed at run start, not re-computed on retry
-- A fixed window makes the boundary repeatable, not necessarily the returned
-- rows: late/backdated mutations can change what is visible on a later retry.
-- Use a source snapshot/version or a documented lateness bound plus reconciliation.`}</CodeBox>

        <Para>
          This short query shows timestamp bounds for readability. If timestamps
          are not unique, persist a stable tie-breaker with the checkpoint and
          include it in the resume predicate; Part 04 demonstrates a composite
          <code>(updated_at, order_id)</code> cursor.
        </Para>

        <SubSubTitle>Form 3 — file-output idempotency: overwrite, not append</SubSubTitle>

        <CodeBox label="File replay needs stable identity and a safe publication boundary">{`# BAD: append without a stable record/file identity — replay can duplicate rows
# with open('s3://bucket/orders/2026-03-17.csv', 'a') as f: f.write(new_rows)

# Example for a compatible Spark data-source writer in dynamic partition mode:
from pyspark.sql import functions as F
spark.conf.set('spark.sql.sources.partitionOverwriteMode', 'dynamic')
run_day = '2026-03-17'
day_rows = df.filter(F.col('order_date') == F.lit(run_day).cast('date'))
day_rows.write.mode('overwrite').partitionBy('order_date').parquet(
    's3://freshcart-lake/silver/orders')
# Verify the writer and catalog honor dynamic partition overwrite. It replaces
# partitions present in day_rows; an empty input does not clear an old partition.
# Some table formats use their own overwrite semantics and configuration.
# Retries require the same logical input, schema and intended partition.
# Atomic publication depends on the table format and the storage committer;
# plain multi-file output can expose a partial set after a failed overwrite.`}</CodeBox>

        <SubSubTitle>Idempotency keys — for APIs and message systems</SubSubTitle>

        <Para>
          When a pipeline calls an external API or writes to a queue, the
          operation may be delivered more than once (at-least-once delivery).
          A provider-supported idempotency key can suppress a repeated effect
          within that provider&rsquo;s documented scope and retention period.
        </Para>

        <CodeBox label="A deterministic key from the operation's own inputs">{`import hashlib
import requests

def payment_intent_idempotency_key(payment_operation_id: str) -> str:
    """Use a stable logical operation ID, not a run ID or attempt timestamp."""
    payload = f'payment-intent:create:v1:{payment_operation_id}'
    return hashlib.sha256(payload.encode()).hexdigest()

key = payment_intent_idempotency_key('payment-op-9284751-capture')
response = requests.post(
    'https://api.stripe.com/v1/payment_intents',
    headers={'Idempotency-Key': key, 'Authorization': f'Bearer {api_key}'},
    data={'amount': 38000, 'currency': 'usd'},
    timeout=10,
)
response.raise_for_status()
# Stripe API v1 caches a key's first result for at least 24 hours. Reuse the
# same key and parameters for retries inside that window; design reconciliation
# for ambiguous outcomes that outlive the provider's retention window.`}</CodeBox>

        <Para>
          Idempotency-key behavior is provider- and API-version-specific. Stripe
          documents the <code>Idempotency-Key</code> header, parameter matching,
          and key pruning behavior; do not assume every endpoint keeps keys forever
          or that a different provider uses the same header or retention period.
        </Para>

        <SubSubTitle>Consumer-side deduplication — Redis and a database table</SubSubTitle>

        <CodeBox label="Tracking which event IDs have already been processed">{`# Distributed dedup — Redis SET NX (atomic, safe for concurrent consumers)
def is_duplicate(event_id: str, redis_client) -> bool:
    result = redis_client.set(f'processed:{event_id}', '1', nx=True, ex=86400)
    return result is None   # None = key already existed = duplicate

# A cache claim is not atomic with the effect: a crash after SET NX can
# lose work; expiry can allow an old duplicate. Use a coordinated design.

# Database alternative: execute the following SQL, not Python.
inbox_sql = """
CREATE TABLE IF NOT EXISTS pipeline.processed_events (
    event_id VARCHAR(100) PRIMARY KEY, processed_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO pipeline.processed_events (event_id) VALUES ('evt_xxx')
ON CONFLICT (event_id) DO NOTHING RETURNING event_id;
-- returns a row  → first time seeing this event → process it
-- returns nothing → duplicate → skip it
"""
# Commit inbox insertion and its database effect in the SAME transaction.`}</CodeBox>

        <Output>{`>>> INSERT ... ON CONFLICT (event_id) DO NOTHING RETURNING event_id  (2nd delivery of evt_xxx)
(0 rows)
# empty result set — the consumer knows to skip processing entirely`}</Output>
      </section>

      <Divider />

      {/* ── Part 03 — Atomicity In Depth ─────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 03 — Atomicity" />
        <SectionTitle>Atomicity — Boundaries, Commits, and Partial Visibility</SectionTitle>

        <Para>
          Atomicity means a logical unit of work either commits fully or does not
          commit within its defined transaction boundary. That boundary matters:
          a database transaction does not include a later API request or a set of
          independent object-store writes, and readers may be blocked while a
          long transaction runs.
        </Para>

        <SubSubTitle>Transaction batching — the difference a crash exposes</SubSubTitle>

        <CodeBox label="Auto-commit per row vs one transaction per batch">{`# BAD: auto-commit per row — NOT atomic
conn.autocommit = True
with conn.cursor() as cur:
    for row in rows:
        cur.execute("INSERT INTO silver.orders ...", row)
# crash after row 23,000 of 50,000 → 23,000 rows in, 27,000 missing, no clean restart point

# GOOD: one transaction per batch — atomic
conn.autocommit = False
with conn:   # psycopg2 connection context commits on exit, rolls back on exception
    with conn.cursor() as cur:
        for row in rows:
            cur.execute("INSERT INTO silver.orders ...", row)
        # exception before commit: the ENTIRE batch rolls back

# BETTER: bulk insert, 10-100× faster than a row loop
with conn:
    with conn.cursor() as cur:
        psycopg2.extras.execute_values(cur,
            "INSERT INTO silver.orders (order_id, status, amount) VALUES %s "
            "ON CONFLICT (order_id) DO UPDATE SET status = EXCLUDED.status",
            [(r['order_id'], r['status'], r['amount']) for r in rows], page_size=5000)`}</CodeBox>

        <SubSubTitle>Staging table promotion — control the publication boundary</SubSubTitle>

        <CodeBox label="Prepare the replacement first; keep the backup through verification">{`-- PostgreSQL: load and validate silver.store_master_new before this transaction.
BEGIN;
ALTER TABLE silver.store_master RENAME TO store_master_old;
ALTER TABLE silver.store_master_new RENAME TO store_master;
COMMIT;
-- Keep store_master_old until the new table passes post-publication checks.
-- A rename changes relation names, not every dependency's relation identity.
-- Existing views/foreign keys may still reference the original table; validate
-- and migrate dependencies and grants before using this as a replacement plan.

-- Snowflake alternative for compatible permanent/transient tables:
ALTER TABLE silver.store_master SWAP WITH silver.store_master_new;`}</CodeBox>

        <Para>
          PostgreSQL table renames are transactional, but <code>ALTER TABLE</code>
          takes strong locks and can wait for or block concurrent access. Loading
          and validating the replacement before the short rename transaction
          reduces the publication window; it does not guarantee zero downtime.
          Snowflake&rsquo;s <code>SWAP WITH</code> is a single atomic rename of two
          compatible tables, subject to its table-type and privilege requirements.
          Neither operation atomically commits a separate checkpoint or external
          side effect.
        </Para>

        <Output>{`Before PostgreSQL rename transaction commits: the production name resolves to old data.
After commit: the production name resolves to the validated replacement.
The old table remains under its backup name until explicitly retired.
During lock acquisition, callers may wait; this is not a universal zero-downtime guarantee.
Dependent views or foreign keys may still reference the original relation and need separate validation.`}</Output>

        <SubSubTitle>File-level atomicity — write-then-rename and S3</SubSubTitle>

        <CodeBox label="write_parquet_atomically() — readers never see a partial file">{`from pathlib import Path
from tempfile import NamedTemporaryFile
import os

def write_parquet_atomically(df, final_path: str) -> None:
    final = Path(final_path)
    tmp_path = None
    try:
        with NamedTemporaryFile(
            dir=final.parent, prefix=f'.{final.name}.', suffix='.tmp.parquet',
            delete=False,
        ) as tmp_file:
            tmp_path = Path(tmp_file.name)
        df.to_parquet(tmp_path, compression='zstd', index=False)
        os.replace(tmp_path, final)  # same filesystem; replace old name atomically
    finally:
        if tmp_path is not None:
            tmp_path.unlink(missing_ok=True)

# S3: a single PUT is atomic (object exists fully or not at all).
# Strong read-after-write consistency is per object, not a multi-object transaction.
# Use a distinct temp prefix for in-progress files, then publish a manifest/table commit:
#   write to:  s3://bucket/tmp/run-{run_id}/part-001.parquet
#   copy to:   s3://bucket/bronze/orders/date=2026-03-17/part-001.parquet
#   delete:    s3://bucket/tmp/run-{run_id}/part-001.parquet
# A single-object copy is not an atomic publication of every file in the run.
# downstream readers do not scan tmp/, but may see files copied one by one
# unless they honor a manifest or table-format commit`}</CodeBox>

        <Para>
          The local example uses a unique temporary file beside the destination,
          so replacement stays on one filesystem. It provides atomic name
          replacement, not a transaction with a database or protection against
          every power-loss/filesystem failure. In object storage, copying several
          files one by one is not an atomic prefix swap; publish a manifest or use
          a table format with a transaction protocol.
        </Para>

        <Callout type="tip">
          Delta Lake provides table-level transaction semantics on supported
          storage systems through its transaction log: writes stage data files,
          then a versioned commit records which files belong to the new snapshot.
          Readers use committed snapshots rather than listing every Parquet file.
          If the process dies before that log entry is written, the orphaned
          Parquet files are invisible to table readers. Cleanup is a separate,
          retention-governed operation; do not assume <code>VACUUM</code> runs
          immediately or that a table commit and an external checkpoint share one
          transaction. Concurrent writers can conflict and need the documented
          retry/validation protocol.
        </Callout>

        <SubSubTitle>Pipeline-level atomicity — write, validate, then promote</SubSubTitle>

        <Para>
          A single write being atomic isn&rsquo;t enough if the pipeline itself has
          multiple steps. The write-validate-commit pattern: write to staging,
          validate, then write production inside one database transaction. If
          validation fails, production is not touched. Staging and production are
          separate commits, so a failed run can leave a stage table for inspection;
          the promotion transaction itself still needs replay-safe keys.
        </Para>

        <CodeBox label="PostgreSQL example — write to staging, validate, then commit production">{`from uuid import UUID
import psycopg2.extras

LOAD_COLUMNS = ('order_id', 'status', 'order_amount', 'updated_at')

def write_with_validation(
    rows: list[dict], dest_conn, run_id: str, attempt_id: str
) -> None:
    # The caller generates a new attempt_id UUID for every invocation/retry.
    UUID(run_id)
    attempt_hex = UUID(attempt_id).hex
    # PostgreSQL identifiers are limited to 63 bytes by default. Keep the
    # complete globally unique attempt ID within that limit.
    staging_table = f'silver.orders_staging_{attempt_hex}'
    columns_sql = ', '.join(LOAD_COLUMNS)

    # Phase 1: stage one retryable input batch; production is not touched.
    with dest_conn:
        with dest_conn.cursor() as cur:
            # CREATE fails on collision rather than dropping another attempt.
            cur.execute(f'CREATE TABLE {staging_table} (LIKE silver.orders INCLUDING DEFAULTS)')
            psycopg2.extras.execute_values(
                cur,
                f'INSERT INTO {staging_table} ({columns_sql}) VALUES %s',
                [tuple(row[column] for column in LOAD_COLUMNS) for row in rows],
                page_size=5000,
            )

    # Phase 2: validate staging. These checks are examples, not universal thresholds.
    with dest_conn:
        with dest_conn.cursor() as cur:
            cur.execute(f'SELECT COUNT(*) FROM {staging_table}')
            staged_count = cur.fetchone()[0]
            if staged_count != len(rows):
                raise ValueError(f'Staged {staged_count} rows; expected {len(rows)}')

            cur.execute(f'SELECT COUNT(*) FROM {staging_table} WHERE order_amount < 0')
            if cur.fetchone()[0] > 0:
                raise ValueError('Staging has negative order amounts')

            cur.execute(f"""
                SELECT order_id
                FROM {staging_table}
                GROUP BY order_id
                HAVING COUNT(*) > 1
                LIMIT 1
            """)
            if cur.fetchone():
                raise ValueError('Staging contains duplicate order_id values')

    # Phase 3: one transaction publishes the validated batch to production.
    with dest_conn:
        with dest_conn.cursor() as cur:
            cur.execute(f"""
                INSERT INTO silver.orders ({columns_sql})
                SELECT {columns_sql} FROM {staging_table}
                ON CONFLICT (order_id) DO UPDATE SET
                    status = EXCLUDED.status,
                    order_amount = EXCLUDED.order_amount,
                    updated_at = EXCLUDED.updated_at
                WHERE orders.updated_at < EXCLUDED.updated_at
            """)

    # Cleanup is explicit and observable. A failure here is not silently ignored;
    # production has committed, so a retry must remain idempotent.
    with dest_conn:
        with dest_conn.cursor() as cur:
            cur.execute(f'DROP TABLE IF EXISTS {staging_table}')`}</CodeBox>

        <Output>{`>>> write_with_validation(rows_with_one_negative_amount, conn, run_id, attempt_id)
ValueError: Staging has negative order amounts
# production silver.orders: unchanged; the staging table is retained for inspection`}</Output>
        <Para>
          Generate a new <code>attempt_id</code> for every invocation and retain
          it with the run record. Restrict writes to the staging table while
          validation and promotion run. This isolates concurrent retries; it does not
          replace a staging-table retention and cleanup policy. The upsert&rsquo;s
          comparison assumes <code>updated_at</code> is non-null and advances for
          every source change. If that is not a source guarantee, compare an
          authoritative version/sequence instead, and handle equal-version
          payload conflicts explicitly.
        </Para>
      </section>

      <Divider />

      {/* ── Part 04 — Restartability In Depth ────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 04 — Restartability" />
        <SectionTitle>Restartability — Recovering Safely From Failure Boundaries</SectionTitle>

        <Para>
          A restartable pipeline recovers from a known safe checkpoint after a
          failure. It may replay completed work rather than resume at the exact
          instruction where the process stopped. Restartability requires a
          checkpoint that records committed progress accurately and idempotent
          writes that make replay safe; external effects need their own recovery
          protocol too.
        </Para>

        <SubSubTitle>Checkpoint granularity — how much work is lost on failure</SubSubTitle>

        <CodeBox label="Coarse vs medium-grained checkpointing">{`COARSE (one checkpoint at end of run):
  Fails on row 9,847 of 10,000 → next run re-processes ALL 10,000 from scratch.
  Cost: O(run_size) lost. Complexity: low. Use for: fast runs (< 5 min).

MEDIUM (checkpoint after each batch):
  Fails on batch 8 of 10 → next run re-processes only batches 8-10 (3,000 rows).
  Cost: O(batch_size) lost. Complexity: medium. Use for: long runs (> 10 min).

  # For timestamp ties, checkpoint a stable composite cursor, not updated_at alone.
  batch_watermark = (since_updated_at, since_order_id)
  for batch in extract_batches(since, until):
      transform_and_load(batch)
      batch_watermark = (batch[-1]['updated_at'], batch[-1]['order_id'])
      save_watermark(*batch_watermark)  # only after the batch commit succeeds`}</CodeBox>

        <CodeBox label="Resume with the same fixed upper bound and a stable tie-breaker">{`-- Resume with the same fixed upper bound and a stable tie-breaker:
SELECT order_id, status, updated_at FROM orders
WHERE (updated_at, order_id) > (%s, %s)
  AND updated_at <= %s
ORDER BY updated_at, order_id;
-- This still assumes every source change advances updated_at. If that contract
-- is not guaranteed, use a CDC sequence/log position or reconcile the source.`}</CodeBox>

        <Output>{`FreshCart's silver_orders pipeline: 10,000 rows, batch_size=1,000, fails on batch 8
Coarse:  next run re-extracts and re-processes 10,000 rows (~12 min)
Medium:  next run re-extracts and re-processes 3,000 rows (~4 min)
Both produce the identical final row count — medium is just faster to recover`}</Output>

        <SubSubTitle>Designing for restartability — the checklist</SubSubTitle>

        {[
          {
            check: 'Fixed extraction windows — upper bound set at run start',
            detail: 'Store the run\'s upper bound (source_now) in the run record or pass it as a parameter. Retried runs use the same boundary, not a new "now"; a fixed boundary alone does not freeze a changing source snapshot.',
            code: `run_upper_bound = get_source_now(conn)   # source DB time at run start
run_record.store('upper_bound', run_upper_bound.isoformat())
# on retry: load from run_record instead of re-computing`,
          },
          {
            check: 'Idempotent destination writes — upsert, not INSERT',
            detail: 'Every write uses ON CONFLICT DO UPDATE, combined with a WHERE updated_at < EXCLUDED.updated_at condition, so out-of-order re-processing is also safe.',
            code: `INSERT INTO silver.orders (order_id, status, updated_at) VALUES (%s, %s, %s)
ON CONFLICT (order_id) DO UPDATE SET status = EXCLUDED.status, updated_at = EXCLUDED.updated_at
WHERE silver.orders.updated_at < EXCLUDED.updated_at;`,
          },
          {
            check: 'Atomic checkpoint advancement — checkpoint saved after write',
            detail: 'Persist the checkpoint only after the destination commit is confirmed. If that separate checkpoint write fails or its acknowledgement is lost, replay may occur; idempotent destination writes must make that replay safe. A checkpoint store and destination do not share a transaction by default.',
            code: `write_to_destination(rows)      # Step 1: durable write
save_checkpoint(new_watermark)  # Step 2: advance checkpoint — only if step 1 succeeded`,
          },
          {
            check: 'Resumable file operations — stage objects and publish a committed manifest',
            detail: 'Write each object under a run-specific temporary prefix, verify the complete run, then publish a manifest or table-format commit that readers honor. Copying objects one by one into a final prefix is not an atomic multi-object move; a failed copy can leave a mixture of old and new objects.',
            code: `tmp_path = f's3://bucket/tmp/run-{run_id}/part-001.parquet'
write_complete_object(tmp_path)
verify_run_objects(run_id)
publish_manifest_or_table_commit(run_id)
# Readers select only objects listed by the committed manifest/snapshot.`,
          },
          {
            check: 'Idempotent file writes — overwrite, not append',
            detail: 'Overwrite can make a partition repeatable only when retries use the same partition and input contract, and the writer/table format publishes the replacement safely. Plain multi-file object-store writes do not gain atomicity merely from overwrite mode.',
            code: `# Use only after verifying the writer's exact partition-overwrite mode.
spark.conf.set('spark.sql.sources.partitionOverwriteMode', 'dynamic')
day_rows.write.mode('overwrite').partitionBy('order_date').parquet(path)
# Empty input, provider-specific behavior and multi-file publication need separate handling.`,
          },
        ].map((item, i) => (
          <div key={i} style={{
            background: 'var(--surface)', border: '1px solid var(--border)',
            borderRadius: 10, overflow: 'hidden', marginBottom: 14,
          }}>
            <div style={{ height: 3, background: 'var(--accent)', opacity: 0.5 }} />
            <div style={{ padding: '16px 20px' }}>
              <div style={{
                fontSize: 13, fontWeight: 800, color: 'var(--accent)',
                fontFamily: 'var(--font-display)', marginBottom: 6,
              }}>✓ {item.check}</div>
              <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.7, marginBottom: 10 }}>
                {item.detail}
              </div>
              <pre style={{
                background: 'var(--bg2)', border: '1px solid var(--border)',
                borderRadius: 8, padding: '12px 14px', fontSize: 12,
                color: 'var(--text)', fontFamily: 'var(--font-mono)',
                margin: 0, whiteSpace: 'pre-wrap', lineHeight: 1.7,
              }}><code>{item.code}</code></pre>
            </div>
          </div>
        ))}
      </section>

      <Divider />

      {/* ── Part 05 — Non-Idempotent Patterns ────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 05 — Anti-Patterns" />
        <SectionTitle>Non-Idempotent Patterns — Recognising and Fixing Them</SectionTitle>

        <Para>
          Non-idempotent patterns are often not obvious — they look reasonable
          on first read. The test is always: what happens if this pipeline runs
          twice for the same input? If the answer is &ldquo;different from running it
          once,&rdquo; the pattern is non-idempotent.
        </Para>

        <CompareTable
          headers={[
            { label: 'Anti-pattern' },
            { label: 'What goes wrong on rerun', color: '#ff4757' },
            { label: 'The fix', color: '#00e676' },
          ]}
          keys={['ap', 'wrong', 'fix']}
          rows={[
            { ap: 'Plain INSERT without an enforced business key', wrong: 'A replay can add another row for each already-processed key.', fix: 'Enforce a stable unique key, then use the target platform\'s conflict/merge operation with a stale-version guard where needed.' },
            { ap: 'TRUNCATE then INSERT in separate transactions', wrong: 'A failure between commits leaves the table empty; readers can observe that committed state.', fix: 'Use a transaction or staged publication appropriate to the platform, and account for locks, dependencies, and reader behavior.' },
            { ap: "Relative time windows (NOW() - INTERVAL '15 min')", wrong: 'A retry at a different time selects a different interval; mutable or late-arriving source rows can still make fixed-interval retries differ.', fix: 'Persist both interval bounds and a stable cursor; use CDC or reconciliation when source updates can evade that cursor.' },
            { ap: 'Append mode file writes without a stable file/event identity', wrong: 'A replay can publish duplicate records or expose a partial set of files to readers that scan the prefix directly.', fix: 'Use stable keys plus a transactional table format or manifest-based publication; overwrite alone is not a multi-file transaction.' },
            { ap: 'Saving checkpoint before durable destination commit', wrong: 'If the checkpoint advances but the destination write does not commit, the next run can skip unwritten data.', fix: 'Commit output first, then checkpoint; make replay safe because a crash or lost acknowledgement between these steps can repeat the output.' },
            { ap: 'Side effects in transformation (email, payment, webhook)', wrong: 'A rerun re-triggers the side effect — customers get duplicate notifications.', fix: 'Record intent in an outbox table; a separate idempotent consumer sends with deduplication.' },
          ]}
        />
      </section>

      <Divider />

      {/* ── Part 06 — Idempotency Across System Boundaries ───────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 06 — Idempotency Across System Boundaries" />
        <SectionTitle>Idempotency Across System Boundaries — The Hardest Case</SectionTitle>

        <Para>
          Idempotency within a single database is straightforward — ON CONFLICT
          handles it. Across multiple systems it&rsquo;s harder: a step that writes to
          a database AND publishes to Kafka AND calls an API has no single
          transaction coordinator spanning all three.
        </Para>

        <CodeBox label="The unsafe version — a crash between committed effects causes an inconsistent retry">{`def complete_order_UNSAFE(order_id, conn, kafka_producer, api_client):
    with conn.cursor() as cur:
        cur.execute(
            "UPDATE silver.orders SET status = 'completed' WHERE order_id = %s",
            (order_id,),
        )
    conn.commit()  # database change is durable

    kafka_producer.produce(
        'orders.completed', key=str(order_id), value={'order_id': order_id}
    )
    kafka_producer.flush()  # process may fail after broker accepts the event
    api_client.notify_delivery_service(order_id)
    # A retry cannot infer which effects already happened from this code alone.`}</CodeBox>

        <Para>
          Kafka&rsquo;s producer idempotence handles certain producer retries
          within Kafka&rsquo;s producer session; it does not make a database commit,
          a later application restart, and an HTTP side effect one exactly-once
          transaction. A Kafka key controls partitioning and ordering, not
          application-level deduplication. Stable event identity and consumer
          behavior are still required.
        </Para>

        <SubSubTitle>The transactional outbox — commit database state and event intent together</SubSubTitle>

        <CodeBox label="Write the business change and its outbox event in one PostgreSQL transaction">{`-- One-time schema setup. event_id is the stable logical event identity.
CREATE TABLE pipeline.outbox (
    event_id TEXT PRIMARY KEY,
    aggregate_id TEXT NOT NULL,
    event_type TEXT NOT NULL,
    payload JSONB NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    published_at TIMESTAMPTZ
);

-- event_id is stable across retries of the same logical transition.
WITH transitioned AS (
    UPDATE silver.orders
    SET status = 'completed'
    WHERE order_id = 9284751 AND status <> 'completed'
    RETURNING order_id
)
INSERT INTO pipeline.outbox (event_id, aggregate_id, event_type, payload)
SELECT
    'order-completed:' || order_id || ':v1',
    order_id::text,
    'orders.completed',
    jsonb_build_object('order_id', order_id)
FROM transitioned
ON CONFLICT (event_id) DO NOTHING;
-- The UPDATE and INSERT are one PostgreSQL statement/transaction. If the
-- transition and event intent both commit, the event is durable; otherwise
-- neither change is published.

-- A separate publisher sends pending events, then records publication.
-- A crash after Kafka accepts an event but before that record can resend it.
-- Multiple publishers also need row claiming/leases or equivalent coordination.
-- Consumers deduplicate event_id in an inbox table in the SAME transaction as
-- their database effect. Producer idempotence alone is not that inbox.`}</CodeBox>

        <Para>
          The outbox removes the database-versus-message dual-write gap, but it
          normally delivers at least once: the publisher can send successfully
          and crash before marking the row published. Consumers should insert
          the stable <code>event_id</code> into an inbox table and apply their
          database effect in one transaction; a repeated event then produces no
          second business effect. If the consumer effect is another external
          call, use that provider&rsquo;s documented idempotency facility or
          reconcile the result. If an order can enter the same business state
          more than once, include its authoritative transition/version in the
          event identity instead of reusing one permanent key for every transition.
        </Para>

        <SubSubTitle>Sagas — durable workflow state, retries, and compensation</SubSubTitle>

        <CodeBox label="A saga records progress but cannot make independent services one transaction">{`CREATE TABLE pipeline.order_completion_sagas (
    order_id BIGINT PRIMARY KEY,
    status TEXT NOT NULL,
    delivery_step_status TEXT NOT NULL DEFAULT 'pending',
    payment_step_status TEXT NOT NULL DEFAULT 'pending',
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

def run_delivery_step(order_id, saga_store, delivery_service):
    saga = saga_store.load(order_id)
    if saga.delivery_step_status == 'completed':
        return

    # The same key must be used when retrying this logical step.
    key = f'order-delivery:{order_id}:v1'
    delivery_service.request_delivery(order_id, idempotency_key=key)
    saga_store.mark_step_completed(order_id, 'delivery_step_status')

    # If the process crashes after the request but before mark_step_completed,
    # the step is called again. The service must deduplicate that key, or the
    # workflow must query/reconcile its outcome before retrying.
    # Concurrent workers also need a claim/lease or compare-and-set transition.
    # If a later step cannot complete, a saga may run a compensating action;
    # compensation is a new business operation, not a rollback of history.`}</CodeBox>

        <Output>{`>>> publisher sends event_id=order-completed:9284751:v1
# Consumer commits inbox row + database effect; a repeated event is ignored.
# A crash before consumer commit rolls both back, so delivery can be retried.
# An external API without idempotency/reconciliation can still have an
# ambiguous outcome; neither a saga record nor a Kafka key removes that risk.`}</Output>
      </section>

      <Divider />

      {/* ── Part 07 — Testing Idempotency ────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 07 — Testing for Idempotency" />
        <SectionTitle>How to Test That Your Pipeline Is Actually Idempotent</SectionTitle>

        <Para>
          Claiming a pipeline is idempotent is easy. Verifying it requires
          specific tests — these belong in every pipeline&rsquo;s CI suite, run before
          every production deployment.
        </Para>

        <SubSubTitle>Test 1 — run twice, compare business state rather than only row count</SubSubTitle>

        <CodeBox label="test_double_run_preserves_business_state">{`def business_state(conn):
    with conn.cursor() as cur:
        cur.execute("""
            SELECT order_id, status, order_amount
            FROM silver.orders
            ORDER BY order_id
        """)
        return cur.fetchall()

def test_double_run_preserves_business_state(self, test_db, test_dest):
    run_date = '2026-03-17'
    run_pipeline(run_date, source_conn=test_db, dest_conn=test_dest)
    state_after_run1 = business_state(test_dest)

    run_pipeline(run_date, source_conn=test_db, dest_conn=test_dest)
    state_after_run2 = business_state(test_dest)

    assert state_after_run1 == state_after_run2, (
        'Business state changed on replay; compare stable keys and values, '
        'not attempt timestamps or other operational metadata')`}</CodeBox>

        <SubSubTitle>Test 2 — a source update between runs should still land correctly</SubSubTitle>

        <CodeBox label="test_rerun_after_source_update_uses_latest_values">{`def test_rerun_after_source_update_uses_latest_values(self, test_db, test_dest):
    run_pipeline('2026-03-17', source_conn=test_db, dest_conn=test_dest)
    assert get_status(test_dest, 9284751) == 'placed'

    # The source timestamp is inside the persisted run bounds for this fixture.
    with test_db.cursor() as cur:
        cur.execute(
            "UPDATE orders SET status='delivered', updated_at=%s WHERE order_id=%s",
            ('2026-03-17T05:55:00+00:00', 9284751),
        )
    test_db.commit()
    reset_checkpoint_to_before_run1()

    run_pipeline('2026-03-17', source_conn=test_db, dest_conn=test_dest)
    assert get_status(test_dest, 9284751) == 'delivered'`}</CodeBox>

        <SubSubTitle>Test 3 — simulate a mid-batch crash, verify recovery is exact</SubSubTitle>

        <CodeBox label="test_pipeline_recovers_correctly_after_mid_run_failure">{`def test_pipeline_recovers_correctly_after_mid_run_failure(self, test_db, test_dest):
    insert_test_orders(test_db, count=10_000)

    call_count = 0
    def upsert_that_fails_on_batch_4(rows, conn):
        nonlocal call_count
        call_count += 1
        if call_count == 4:
            raise RuntimeError('Simulated failure on batch 4')
        return original_upsert(rows, conn)

    with pytest.raises(RuntimeError):
        with patch('pipeline.load.upsert_batch', side_effect=upsert_that_fails_on_batch_4):
            run_pipeline('2026-03-17', source_conn=test_db, dest_conn=test_dest)

    count_after_failure = row_count(test_dest)
    assert 0 < count_after_failure < 10_000   # some batches landed, not all

    run_pipeline('2026-03-17', source_conn=test_db, dest_conn=test_dest)   # recovery run
    assert row_count(test_dest) == 10_000     # expected business-key count
    assert distinct_order_count(test_dest) == 10_000  # no duplicate keys`}</CodeBox>

        <SubSubTitle>Test 4 — the most direct test: ten runs, one result</SubSubTitle>

        <CodeBox label="test_ten_runs_same_result">{`def test_ten_runs_same_result(self, test_db, test_dest):
    results = []
    for i in range(10):
        reset_checkpoint_for_run('2026-03-17')
        run_pipeline('2026-03-17', source_conn=test_db, dest_conn=test_dest)
        results.append(tuple(business_state(test_dest)))

    assert len(set(results)) == 1, (
        f'Pipeline is NOT idempotent — 10 runs produced {len(set(results))} different business states')`}</CodeBox>

        <Output>{`# Illustrative output; provide the pipeline and fixtures before running these tests.
$ pytest tests/test_idempotency.py -v
test_double_run_preserves_business_state PASSED
test_rerun_after_source_update_uses_latest_values PASSED
test_pipeline_recovers_correctly_after_mid_run_failure PASSED
test_ten_runs_same_result PASSED
========================== 4 passed ===========================`}</Output>
      </section>

      <Divider />

      {/* ── Part 08 — Misconceptions ──────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="myth">
        <SectionTag text="// Part 08 — Misconceptions" />
        <SectionTitle>Five Misconceptions About Idempotency and Atomicity</SectionTitle>

        {[
          {
            wrong: '"ON CONFLICT DO UPDATE automatically makes a write idempotent, no other setup needed"',
            right: 'An upsert needs a stable logical key and a matching enforced unique arbiter. In PostgreSQL, ON CONFLICT (key) with no matching arbiter raises an error; it does not silently insert. A valid upsert can still overwrite newer state with stale input unless it has a source-version guard. Snowflake standard-table UNIQUE constraints are not enforced, so use the platform\'s documented merge/deduplication strategy rather than assuming PostgreSQL semantics.',
          },
          {
            wrong: '"Wrapping writes in a database transaction is the same as making the pipeline idempotent"',
            right: 'Part 03\'s distinction is precise: a transaction gives you atomicity (all-or-nothing for ONE execution), not idempotency (safe repetition across MULTIPLE executions). A plain INSERT wrapped in a transaction is perfectly atomic and still creates duplicates the second time it runs.',
          },
          {
            wrong: '"Saving the checkpoint as soon as a batch is written is safer than waiting"',
            right: 'The destination commit must be durable before the checkpoint advances; otherwise a failure can permanently skip data. If the output commits and checkpoint persistence fails, the interval is replayed, so the destination must absorb repetition. Separate stores do not become atomic merely because the checkpoint write follows the output write.',
          },
          {
            wrong: '"Idempotency only matters for database writes — API calls and file writes are a separate concern"',
            right: 'Every externally visible effect needs an explicit retry story. A transactional outbox/inbox can coordinate database state with message delivery, while Kafka producer idempotence alone does not deduplicate a business event across application restarts. An API key works only when that provider supports the contract; otherwise reconcile ambiguous outcomes or define a compensating/manual path.',
          },
          {
            wrong: '"If a pipeline has passed code review and works in staging, it\'s idempotent enough"',
            right: 'A successful first run does not exercise replay, lost acknowledgements, source updates, or out-of-order delivery. Test those failure boundaries against the real destination semantics, and keep constraints, provider contracts, and table-format guarantees in scope; code review and a staging run alone cannot prove them.',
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
        <SectionTitle>A Duplicate-Processing Incident, Diagnosis, and Repair</SectionTitle>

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
            Scenario — FreshCart · Finance team reports double revenue
          </div>

          <Para>
            At 07:15 AM, the finance team reports yesterday&rsquo;s revenue figure shows
            $8,423,000 — exactly double the $4,211,500 expected from manual bank
            reconciliation. The data engineering team begins investigating.
          </Para>

          <Para>
            The SQL examples below use PostgreSQL for the application database.
            Scheduler history and task logs are inspected in Airflow separately;
            they are not queried through a Snowflake account-usage schema or
            treated as if they shared the application database.
          </Para>

          <CodeBox label="Diagnosis — compare ingestion totals, duplicate business keys, and scheduler history">{`-- PostgreSQL application database: confirm the affected date and totals.
SELECT ingested_at::date AS ingest_date,
       COUNT(*) AS row_count,
       SUM(order_amount) AS revenue
FROM silver.orders
WHERE order_date = DATE '2026-03-17'
GROUP BY ingested_at::date
ORDER BY ingest_date;
-- Compare these totals with the source/reconciliation report and run logs.

-- Find repeated business keys in the affected partition.
SELECT order_id, COUNT(*) AS copies
FROM silver.orders
WHERE order_date = DATE '2026-03-17'
GROUP BY order_id
HAVING COUNT(*) > 1
ORDER BY copies DESC, order_id;

-- Separately inspect Airflow run IDs, task attempts, and task logs for this DAG.
-- The logs show a successful initial run and a manual backfill/replay at 18:15.
-- In the task log, confirm the executed statement was a plain INSERT into silver.orders.`}</CodeBox>

          <CodeBox label="Immediate repair — stop writers, remove verified duplicate copies, then enforce the key">{`-- PostgreSQL. Pause/coordinate writers first; preserve the chosen canonical
-- row and inspect downstream references before deleting any duplicate.
BEGIN;
LOCK TABLE silver.orders IN SHARE ROW EXCLUSIVE MODE;

WITH ranked AS (
    SELECT ctid,
           ROW_NUMBER() OVER (
               PARTITION BY order_id
               ORDER BY ingested_at DESC, ctid DESC
               -- Prefer an authoritative source version/tie-breaker when available.
           ) AS copy_number
    FROM silver.orders
    WHERE order_date = DATE '2026-03-17'
)
DELETE FROM silver.orders AS target
USING ranked
WHERE target.ctid = ranked.ctid
  AND ranked.copy_number > 1;

-- Add the key only after confirming it is unique across the full target table.
ALTER TABLE silver.orders
    ADD CONSTRAINT uq_orders_order_id UNIQUE (order_id);
COMMIT;

-- Permanent controls:
-- 1. Use INSERT ... ON CONFLICT (order_id) DO UPDATE after the constraint exists.
-- 2. Keep a stable source window and a durable checkpoint for controlled replay.
-- 3. Test duplicate runs and failure-after-commit-before-checkpoint in CI.
-- 4. Limit concurrent backfills and require review; these controls do not replace
--    the database uniqueness guarantee or an idempotent write.`}</CodeBox>

          <Output>{`SELECT COUNT(*), SUM(order_amount) FROM silver.orders WHERE order_date = '2026-03-17';
-- 48,234 rows, $4,211,500 ← correct

Total impact: 07:15 alert → 08:07 verified (52 minutes).
The finance report was delayed 52 minutes beyond its 07:15 SLA; corrected data
was available in production at 08:07.`}</Output>

          <Para>
            The incident happened because one failure mode — a manual trigger of
            the pipeline for an already-processed date — was never considered.
            The plain INSERT that worked fine for the first run created
            duplicates on the second. A database uniqueness constraint and a
            retry-safe upsert prevent another copy of the same order from being
            inserted. A test that runs the same batch twice would have caught
            the defect before production.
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
            q: 'Q1. What does it mean for a data pipeline to be idempotent? Give a concrete example of a non-idempotent pipeline and how you would fix it.',
            a: `For the same logical operation, input parameters, and relevant source snapshot, an idempotent operation leaves the same business state when applied repeatedly as when applied once. Operational metadata such as attempt counts or last_attempt_at may change without changing that business state. If the source itself changes between attempts, the pipeline needs a version, snapshot, or reconciliation rule; the word idempotent does not freeze mutable input.

A classic non-idempotent pipeline uses plain INSERT into a PostgreSQL destination table with no unique business key. The first run inserts 48,000 orders. A manual replay for the same logical interval inserts them again, and both runs succeed; row counts and revenue double. This example is deliberately PostgreSQL-specific. A PostgreSQL solution is not automatically a Snowflake solution, because standard Snowflake table constraints are generally informational rather than enforced.

For PostgreSQL, first clean any existing duplicates and add an enforced UNIQUE constraint on order_id. Then use INSERT ... ON CONFLICT (order_id) DO UPDATE. If records can arrive out of order, add a reliable source-version guard so an older replay cannot replace newer state. Without a matching unique arbiter PostgreSQL raises an error; it does not treat the statement as a plain insert.

Persist the extraction bounds and resume cursor for the logical run, including a stable tie-breaker for timestamp ties. Reuse those values on retry. This makes the interval repeatable, but late or backdated source changes and updates that fail to advance the cursor may still need CDC or reconciliation.`,
          },
          {
            q: 'Q2. What is the difference between idempotency and atomicity in a pipeline context?',
            a: `Atomicity and idempotency address different boundaries. Atomicity is an all-or-nothing guarantee for a defined unit of work within a transaction or publication protocol. A PostgreSQL transaction can commit all of its database changes or roll them back together, but a long transaction can block readers, and the guarantee does not automatically include a Kafka publish, an HTTP request, or separate object-store writes.

Idempotency concerns repetition of the same logical operation: applying it more than once should not add another business effect or move state incorrectly. The definition depends on stable operation identity and relevant input/version semantics. Attempt metadata may change, and mutable source data may legitimately change the result.

A pipeline can have atomicity without idempotency. A transaction around a plain INSERT prevents a partial batch on rollback, but a second successful execution can still insert another copy if no unique key blocks it. A database upsert can be idempotent for each key while a multi-row batch is partially visible if each row commits separately.

The properties complement each other but neither implies the other. Define a transaction boundary for each database batch, establish enforced keys and stale-update rules for replay, then coordinate checkpoints and external effects separately. For database-plus-message workflows, an outbox/inbox pattern can keep database state and event intent atomic while delivery remains at least once.`,
          },
          {
            q: 'Q3. A pipeline fails after writing 30,000 of 50,000 rows in a batch. How should it behave on restart?',
            a: `First identify the actual commit boundary. If all 50,000 rows are in one database transaction and the transaction fails before commit, that batch rolls back. If the implementation commits smaller batches or rows independently, some output may already be durable; a retry must safely replay those records.

With a run-level checkpoint, the cursor remains at the position before the run. The recovery run re-extracts the interval, including any rows already committed. A unique key plus a version-guarded upsert, or a deterministic transactional table replacement, makes replay safe; a blind INSERT does not. The destination should then contain the intended 50,000 business records, assuming the source interval and snapshot contract have not changed.

With per-batch checkpoints, each cursor advances only after that batch's destination commit is durable. On recovery, processing resumes after the last confirmed batch. If the output commit succeeds but its acknowledgement or the later checkpoint write is lost, the batch may replay. This is the expected at-least-once failure window, so the destination write must still be idempotent.

The dangerous ordering is advancing the checkpoint before the corresponding output is durable: a crash can make the next run skip unwritten records. A checkpoint store and destination database are not one atomic transaction by default. Where stronger coordination is needed, store progress with the destination transaction, use a table-format commit/snapshot, or accept bounded replay and make it safe. Define how a composite cursor handles timestamp ties, source updates, late arrivals, and deletions.`,
          },
          {
            q: 'Q4. How do you achieve atomicity when writing to a data lake (S3/ADLS) where database transactions are not available?',
            a: `A plain object-store prefix is a collection of objects, not a multi-object transaction. S3 provides strong consistency for individual object operations, but a sequence of writes or copies does not atomically publish an entire dataset.

For one output object, write under a unique temporary key, validate it, and publish the completed object at its final key. Readers must be designed not to scan temporary paths. Copying ten objects to a final prefix one by one can expose a mixed set, so for a dataset use a manifest or a table format that readers honor. Publishing one small manifest or pointer can define which run is current, provided its update itself uses the platform's documented conditional-write/versioning semantics.

Delta Lake uses a transaction log and a storage-specific commit protocol to publish table snapshots. Readers that use the Delta protocol read committed snapshots rather than treating every Parquet file in the directory as active data. Correctness depends on a supported storage/compute configuration and the protocol's concurrency behavior; concurrent writes can conflict, and orphan-file cleanup is retention-governed. Do not describe the log as a universal single-PUT transaction or assume an external checkpoint shares the table commit.

Partition overwrite is safe only when the table format, write mode, commit protocol, and downstream readers define an atomic or otherwise consistent replacement boundary. A raw Parquet overwrite or append to an object-store prefix does not acquire that guarantee just because one Spark call performed it. Choose and test the exact table/storage protocol for the required isolation and recovery semantics.`,
          },
          {
            q: 'Q5. Your pipeline calls an external API as part of its processing — for example, calling a geocoding API to enrich addresses before loading. How do you make this step idempotent?',
            a: `The retry contract depends on whether the request reads data or creates an external effect.

For read-only enrichment (geocoding, currency conversion, address validation), a repeated request may not mutate the provider, but it can cost money, consume rate limits, or return a different answer after the provider's data changes. Cache by a stable request identity that includes all meaningful inputs and, where relevant, provider/model/version and locale. Define a TTL or refresh policy so the cache does not silently turn changing reference data into a permanent answer.

For a write API (notification, payment, or CRM record), use an idempotency key only if that endpoint documents support for it. Derive one stable key from the logical business operation, not a per-attempt run ID or timestamp, and send the same key with the same request parameters on retry. Understand key scope and retention: provider guarantees are not necessarily permanent, and a key may be rejected if reused with different parameters. Stripe API v1, for example, documents a retention policy rather than indefinite storage.

Without provider idempotency, a local processed_api_calls row cannot by itself guarantee exactly-once behavior. If the pipeline records success before sending, a crash can lose the effect; if it records success afterward, a crash after the provider acted but before the database update can repeat the effect. Prefer querying/reconciling by a provider-side operation ID, or define a compensating/manual path for ambiguous outcomes. An outbox makes intent durable but does not remove this external ambiguity.

Track each step and its outcome, but do not infer that a database marker makes an unrelated external operation transactional. State explicitly which effects are at-least-once, how they are deduplicated, and what happens when the provider cannot answer whether an attempt succeeded.`,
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
            q: 'Assuming ON CONFLICT deduplicates rows without a matching unique arbiter',
            a: 'In PostgreSQL, ON CONFLICT (order_id) requires a matching unique or exclusion arbiter; if none can be inferred, PostgreSQL raises an error rather than silently inserting. ON CONFLICT DO NOTHING without a target can still insert duplicate business keys when no applicable unique constraint exists. Verify the actual PostgreSQL constraint and its columns before relying on the upsert. Snowflake standard-table UNIQUE constraints are not enforced, so do not transfer this PostgreSQL guarantee to Snowflake.',
          },
          {
            q: 'Treating "wrapped in a transaction" and "idempotent" as the same guarantee',
            a: 'Part 03 and this lesson\'s Misconceptions both address this directly: a transaction gives you atomicity for one run, not safety across reruns. A perfectly atomic plain INSERT still duplicates every row the second time it executes.',
          },
          {
            q: 'Committing TRUNCATE separately from a full reload, then calling a table rename universally zero-downtime',
            a: 'With autocommit, readers can observe the committed empty table until the INSERT finishes. A single PostgreSQL transaction can hide the intermediate state but holds strong locks and may block readers for the load duration. Staging and promotion can shorten the publication phase, but PostgreSQL renames require locks and dependency checks; Snowflake SWAP WITH has different platform-specific behavior.',
          },
          {
            q: 'Reaching for a relative time window ("last 15 minutes") because it\'s simpler to write',
            a: 'It\'s simpler until a retry evaluates the relative window at a different time. Store and reuse the original lower and upper bounds, then use a stable cursor for timestamp ties. A fixed window makes the interval repeatable, but does not freeze a mutable source snapshot or capture changes that do not advance the cursor.',
          },
          {
            q: 'Adding idempotency as a fix after an incident instead of testing for it up front',
            a: 'Part 07\'s four tests exist specifically so idempotency is verified before the first production deployment, not discovered via a finance team complaint at 7 AM (this lesson\'s Real World section). Run the double-run and ten-run tests in CI on every pipeline before it ships.',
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
            error: `PostgreSQL revenue dashboard shows duplicate orders after a successful manual replay`,
            cause: 'The pipeline used plain INSERT into a table without an enforced unique key. The first run inserted the orders; the manual replay inserted them again, so both statements succeeded. This example is PostgreSQL-specific; warehouse constraint enforcement differs by platform.',
            fix: 'Pause or coordinate writers, verify the canonical row for each duplicated order, remove only verified duplicate copies, then add and validate a UNIQUE constraint on order_id. After that constraint exists, use INSERT ... ON CONFLICT (order_id) DO UPDATE. Add an integration test that replays the same logical batch and checks business state, not only row count.',
          },
          {
            error: `Table is empty for 45 minutes after a nightly full-load pipeline runs — analysts query during the load and see no data`,
            cause: 'The PostgreSQL pipeline committed TRUNCATE under autocommit before starting INSERT. Readers could observe the committed empty table while the reload ran. If both statements were in one transaction, readers would not see the intermediate state, but the strong lock could block them until the full load completed.',
            fix: 'Choose a publication strategy for the platform and read/write workload. In PostgreSQL, a transaction can prevent committed empty state but may hold blocking locks; a staged replacement can shorten the locked promotion window, although renames still acquire locks and require checking grants, indexes, dependencies, and readers. Snowflake ALTER TABLE ... SWAP WITH is a distinct platform operation. Do not promise zero downtime without measuring the actual lock and dependency behavior.',
          },
          {
            error: `PostgreSQL raises "there is no unique or exclusion constraint matching the ON CONFLICT specification" on batch 7`,
            cause: 'The statement targets ON CONFLICT (order_id), but the destination has no matching unique or exclusion arbiter. PostgreSQL rejects the statement; it does not silently fall back to plain INSERT. If duplicates were previously observed, inspect the actual SQL and platform rather than attributing them to this rejected statement.',
            fix: 'First stop or coordinate writes and clean existing duplicates using a deterministic business-version rule; do not use physical row location as the business rule. Then add and validate a UNIQUE constraint/index on order_id and deploy the upsert. Verify the constraint columns and test the exact statement against the target PostgreSQL schema before processing.',
          },
          {
            error: `A rerun for 2026-03-17 extracts different rows than the original run — some rows from the original run are missing, some new rows appear`,
            cause: 'The extraction query uses a relative time window: WHERE updated_at > NOW() - INTERVAL \'15 minutes\'. A rerun at a different time of day evaluates NOW() differently, producing a different window. Rows that were in the original 06:00–06:15 window are not in the 14:30–14:45 rerun window. New rows updated between 14:30 and 14:45 appear in the rerun but were not in the original.',
            fix: 'Fix the extraction to use a stored lower cursor and a fixed upper bound captured from the source at run start. Persist both with the run record and reuse them on retry; use a stable tie-breaker such as (updated_at, order_id). This repeats the same interval, but late/backdated source rows or updates that fail to advance updated_at still require CDC or reconciliation.',
          },
          {
            error: `Spark job writing to S3: job appears to succeed, but downstream queries see partial data — only 3 of 10 Parquet files are visible`,
            cause: 'The Spark job wrote Parquet files directly under a prefix that downstream readers discover by listing files, then failed before completing the intended dataset. Already-written objects can remain visible; S3 object consistency does not make a group of object writes one atomic dataset publication.',
            fix: 'Use a table format and supported storage/compute configuration whose transaction protocol publishes a committed snapshot, such as Delta Lake, and make readers use that table protocol rather than listing raw files. A temporary prefix plus a manifest or pointer can also define publication, but copying many objects to a final prefix is not one atomic operation. Orphan cleanup follows the table format retention policy; do not assume immediate VACUUM cleanup.',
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

      <DEWorkshop title="Retry an old update after a new update"
        objective="Protect business state from stale replays and define exactly what remains unchanged across retries."
        prerequisites="Transactions, business keys and upsert logic.">
        <p>An upsert prevents duplicate keys but can still overwrite newer values with older ones. A pipeline that receives paid version 2 and then replays pending version 1 needs a version guard as well as a uniqueness constraint. An identical payload at the same version is a duplicate; a different payload at that version is a source-contract conflict, not a tie to resolve by arrival order.</p>
        <WorkshopCode language="python" expectedOutput={"naive=cancelled\nguarded=paid version=2\nsame_version_duplicates=1\nstale_ignored=1\nsame_version_conflict=detected\nlast_attempt=attempt-4"}>{`updates = [(2, "paid"), (1, "pending"), (2, "paid"), (2, "cancelled")]
naive = None
state = (-1, None)
same_version_duplicates = stale_ignored = 0
same_version_conflict = False
last_attempt = None
for attempt, (version, status) in enumerate(updates, start=1):
    naive = status
    last_attempt = f"attempt-{attempt}"
    if version > state[0]:
        state = (version, status)
    elif version == state[0] and status == state[1]:
        same_version_duplicates += 1
    elif version == state[0]:
        same_version_conflict = True
    else:
        stale_ignored += 1
print(f"naive={naive}")
print(f"guarded={state[1]} version={state[0]}")
print(f"same_version_duplicates={same_version_duplicates}")
print(f"stale_ignored={stale_ignored}")
print(f"same_version_conflict={'detected' if same_version_conflict else 'none'}")
print(f"last_attempt={last_attempt}")`}</WorkshopCode>
        <p>The last processing attempt changes to <code>attempt-4</code>, but the accepted business state remains <code>paid</code> at version 2. Keep operational fields such as <code>last_attempt_at</code> separate from source truth; a changing attempt timestamp does not make the business operation non-idempotent.</p>
        <h3>Practice: fill the crash matrix</h3>
        <p>For each point—before write, during transaction, after commit but before acknowledgement, after output commit but before checkpoint—state whether the next attempt repeats work and why the final result remains correct.</p>
        <WorkshopAnswer>
          <p>Before commit, no new durable output exists. During a failed transaction, changes roll back. After commit with lost acknowledgement, the operation may already have happened: a stable key/version must absorb repetition. After output commit but before checkpoint, the source interval is replayed; guarded merges or deterministic partition replacement prevent an extra business effect.</p>
          <p>Restartability usually permits bounded replay from the last safe checkpoint; it does not require resuming at the exact CPU instruction that failed. Test both equal inputs and deliberately reordered updates.</p>
        </WorkshopAnswer>
        <p>Continue with <a href="/learn/data-engineering/error-handling-retries">retry budgets and error classification</a>.</p>
      </DEWorkshop>

      <p>
        Official references: <a href="https://www.postgresql.org/docs/current/sql-insert.html">PostgreSQL INSERT and ON CONFLICT</a>,{' '}
        <a href="https://www.postgresql.org/docs/current/explicit-locking.html">PostgreSQL locking</a>,{' '}
        <a href="https://www.postgresql.org/docs/current/sql-syntax-lexical.html">PostgreSQL identifier limits</a>,{' '}
        <a href="https://docs.snowflake.com/en/sql-reference/constraints-overview">Snowflake constraint enforcement</a>,{' '}
        <a href="https://docs.snowflake.com/en/sql-reference/sql/alter-table">Snowflake ALTER TABLE and SWAP WITH</a>,{' '}
        <a href="https://docs.stripe.com/api/idempotent_requests">Stripe idempotent requests</a>,{' '}
        <a href="https://kafka.apache.org/documentation/#producerconfigs_enable.idempotence">Kafka producer idempotence</a>,{' '}
        <a href="https://kafka.apache.org/documentation/#semantics">Kafka delivery semantics</a>,{' '}
        <a href="https://aws.amazon.com/s3/consistency/">Amazon S3 consistency</a>,{' '}
        <a href="https://spark.apache.org/docs/latest/configuration.html">Spark overwrite configuration</a>,{' '}
        <a href="https://docs.delta.io/concurrency-control/">Delta Lake concurrency control</a>, and{' '}
        <a href="https://debezium.io/documentation/reference/stable/transformations/outbox-event-router.html">Debezium outbox event router</a>.
        Verify the version and deployment-specific behavior of each platform you use.
      </p>

      <KeyTakeaways items={[
        'Idempotency is defined for the same logical operation and relevant input/version: repetition preserves business state, though attempt metadata may change. Database upserts need a stable key and an enforced unique arbiter; stale replays may also need a source-version guard.',
        'A PostgreSQL ON CONFLICT target without a matching unique or exclusion arbiter raises an error; it does not silently fall back to INSERT. Snowflake standard-table UNIQUE constraints are not enforced, so validate the actual platform contract before transferring a pattern.',
        'Atomicity applies only within a defined transaction or table-publication protocol. A PostgreSQL transaction, PostgreSQL table rename, Snowflake SWAP WITH, one S3 object write, and a Delta table commit have different lock, visibility, and recovery guarantees.',
        'A checkpoint must not advance ahead of durable output. If output commits but checkpoint persistence fails or its acknowledgement is lost, replay may occur; idempotent writes or an atomic progress/output protocol must make that replay safe.',
        'Fixed extraction bounds make an interval repeatable, not an immutable source snapshot. Use a stable composite cursor for ties, ensure source changes advance the cursor, and use CDC or reconciliation for late, backdated, or otherwise invisible changes.',
        'Overwrite and append are not complete correctness policies by themselves. Define stable record/file identity and ensure the table format, writer commit protocol, and downstream readers agree on when a dataset version becomes visible.',
        'S3 consistency is per object, not a transaction across a prefix. A manifest or table format can provide a dataset publication boundary when readers honor it; copying a set of objects one by one does not.',
        'Kafka producer idempotence handles a scoped class of producer retries; it does not make a database write and event publish exactly once across application restarts. A transactional outbox/inbox can coordinate database state and message effects while delivery is typically at least once.',
        'A saga is a durable workflow with retryable steps and possible compensations, not a distributed database transaction. A crash after an external effect but before recording completion can repeat the step; use provider idempotency, reconciliation, or an explicit compensation/manual path.',
        'Test repeated runs, out-of-order versions, mid-batch failures, lost commit acknowledgements, output-before-checkpoint crashes, duplicate event delivery, and the deployed platform\'s actual lock/table-format behavior.',
      ]} />


      {/* ── Next Module CTA ──────────────────────────────────────────────── */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '24px', marginTop: 40 }}>
        <p style={{ fontSize: 10, color: 'var(--muted)', letterSpacing: '.12em', textTransform: 'uppercase', fontFamily: 'var(--font-mono)', fontWeight: 700, margin: '0 0 10px' }}>
          What comes next
        </p>
        <p style={{ fontSize: 15, color: 'var(--text)', lineHeight: 1.85, margin: '0 0 20px' }}>
          Lesson 30 covers error handling and retries — the categories of pipeline failures, exponential backoff patterns, dead letter queues, and how to build alerting that pages the right person at the right time.
        </p>
        <Link href="/learn/data-engineering/error-handling-retries" style={{ background: '#00e676', color: '#000', padding: '11px 24px', borderRadius: 7, fontWeight: 700, fontSize: 13, textDecoration: 'none', display: 'inline-block' }}>
          Lesson 30 → Error Handling, Retries and Dead Letter Queues
        </Link>
      </div>
    </LearnLayout>
  )
}
