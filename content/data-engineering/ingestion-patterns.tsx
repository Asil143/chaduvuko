import type { Metadata } from 'next'
import { LearnLayout } from '@/components/content/LearnLayout'
import Link from 'next/link'
import { Callout } from '@/components/content/Callout'
import { KeyTakeaways } from '@/components/content/KeyTakeaways'
import { DEWorkshop, WorkshopCode, WorkshopAnswer } from '@/components/content/DEWorkshop'

export const metadata: Metadata = {
  title: 'Data Ingestion Patterns — Full Load, Incremental, CDC — Data Engineering | Chaduvuko',
  description:
    'Compare full-load, incremental, and change-data-capture strategies, their trade-offs and failure modes, and how to choose for a specific source.',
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

export default function IngestionPatternsModule() {
  return (
    <LearnLayout
      title="Data Ingestion Patterns — Full Load, Incremental, CDC"
      description="Compare full-load, incremental, and CDC strategies, their trade-offs and failure modes, and how to choose for a specific source."
      section="Data Engineering — Lesson 26"
      readTime="65 min"
    >

      {/* ── Part 01 ───────────────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 01 — Three Core Ingestion Patterns" />
        <SectionTitle>Full Load, Incremental, and CDC — Core Choices for Table Ingestion</SectionTitle>

        <Para>
          A data engineer&rsquo;s first job with a new source is to determine how to
          capture the required data reliably, completely, and without harming the
          source. Full load, incremental extraction, and change data capture (CDC)
          are three common strategies for relational-table ingestion. They do not
          cover every source type or transport pattern: files, APIs, event streams,
          and SaaS connectors can require other mechanisms, and a single pipeline
          can combine a baseline load with incremental or CDC updates.
        </Para>

        <Para>
          These strategies trade off scan cost, source impact, freshness, change
          visibility, and operational complexity. None is universally “simple but
          expensive” or “complex but efficient”: table size, indexes, change rate,
          source limits, retention, consistency requirements, and recovery targets
          determine the actual result. This lesson compares them using FreshCart&rsquo;s
          illustrative inventory — reference data, orders, and tables where missed
          changes could matter.
        </Para>

        <HighlightBox>
          <div style={{
            fontSize: 14, fontWeight: 800, color: 'var(--text)',
            fontFamily: 'var(--font-display)', marginBottom: 16,
          }}>
            Three common relational-table ingestion strategies
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>
            {[
              {
                num: '01', name: 'Full Load', color: '#00e676',
                def: 'Read a source snapshot and refresh the destination from it. A full scan can be simple, but its cost and visibility depend on implementation.',
                when: 'Small or bounded tables, reconciliation, or sources without a usable change signal.',
              },
              {
                num: '02', name: 'Incremental (High-Watermark)', color: '#7b61ff',
                def: 'Read changes since a checkpoint using a reliable source signal such as a timestamp, sequence, or cursor.',
                when: 'The source exposes a complete, queryable change signal and the pipeline has a delete/reconciliation plan.',
              },
              {
                num: '03', name: 'Change Data Capture (CDC)', color: '#f97316',
                def: 'Capture committed changes from a database log or change stream for configured tables, then process them asynchronously.',
                when: 'The source supports CDC and the required change fidelity or freshness justifies its operational cost.',
              },
            ].map((item) => (
              <div key={item.num} style={{
                background: 'var(--bg2)', border: `1px solid ${item.color}30`,
                borderTop: `3px solid ${item.color}`, borderRadius: 10, padding: '16px 18px',
              }}>
                <div style={{
                  fontSize: 10, fontWeight: 700, color: item.color,
                  fontFamily: 'var(--font-mono)', letterSpacing: '.1em',
                  textTransform: 'uppercase', marginBottom: 6,
                }}>{item.num} — {item.name}</div>
                <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.7, marginBottom: 8 }}>
                  {item.def}
                </div>
                <div style={{ fontSize: 11, color: item.color, fontFamily: 'var(--font-mono)' }}>
                  Use when: {item.when}
                </div>
              </div>
            ))}
          </div>
        </HighlightBox>

        <TryThis>
          Name one table you&rsquo;ve worked with and answer, honestly: how would you
          know if a row was deleted from the source? If the answer is &ldquo;I wouldn&rsquo;t,&rdquo; write down how deletes are
          supposed to reach the destination: source-side soft deletes, CDC, periodic
          reconciliation, or an explicit decision that delete propagation is not needed.
          Keep that requirement in mind through Part 03.
        </TryThis>
      </section>

      <Divider />

      {/* ── Part 02 — Full Load ───────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 02 — Pattern One: Full Load" />
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18 }}>
          <div style={{
            background: 'rgba(0,230,118,0.12)', border: '2px solid #00e676',
            borderRadius: 10, padding: '6px 14px',
            fontSize: 13, fontWeight: 900, color: '#00e676',
            fontFamily: 'var(--font-mono)',
          }}>FULL LOAD</div>
          <h2 style={{
            fontSize: 'clamp(20px,2.5vw,26px)', fontWeight: 900,
            letterSpacing: '-1px', color: 'var(--text)', margin: 0,
            fontFamily: 'var(--font-display)',
          }}>Full Load — Read Everything, Every Time</h2>
        </div>

        <Para>
          A full load reads a complete source result or consistent snapshot and
          refreshes the destination from it. It does not depend on a per-row
          watermark, but the source scan, snapshot consistency, write strategy,
          and publish step still need careful design. It is often a good fit for
          small or bounded tables, periodic reconciliation, and sources without
          a trustworthy change signal; it is not automatically cheap or permanent.
        </Para>

        <SubSubTitle>Two implementation variants</SubSubTitle>

        <CodeBox label="Variant A — transactional truncate and reload (PostgreSQL example)">{`BEGIN;
TRUNCATE TABLE silver.store_master;
INSERT INTO silver.store_master
SELECT store_id, store_name, city, region, is_active, manager_id FROM source.stores;
COMMIT;
-- PostgreSQL holds an ACCESS EXCLUSIVE lock until commit. Concurrent statements
-- that need the table block; they do not normally read an intermediate empty
-- state from this uncommitted transaction. TRUNCATE has separate MVCC caveats
-- for transactions using an older snapshot; verify isolation and engine behavior.`}</CodeBox>

        <CodeBox label="Variant B — staging and publish (engine-specific swap example)">{`CREATE TABLE silver.store_master_new AS
SELECT store_id, store_name, city, region, is_active, manager_id FROM source.stores;

BEGIN;
ALTER TABLE silver.store_master RENAME TO store_master_old;
ALTER TABLE silver.store_master_new RENAME TO store_master;
COMMIT;

-- Retain the old relation until dependent objects and the new table are verified.
-- A production publish must also account for indexes, constraints, grants,
-- triggers, foreign keys, views, locks, and rollback in this specific database.
-- Renaming relations is not a portable zero-downtime swap recipe.`}</CodeBox>

        <Para>
          A staging-and-publish approach can reduce the time consumers see a
          partially loaded result, but table rename is not a universal atomic
          replacement mechanism. In PostgreSQL, dependent views and permissions
          are attached to relation objects, not just their names; a rename does
          not automatically retarget those dependencies to a newly created table.
          Build and validate the replacement schema, indexes, constraints, grants,
          and consumers first, then use a switching mechanism supported by the
          target database (for example, a tested partition or stable-view strategy).
          Confirm lock duration, transaction behavior, and rollback before calling
          a cutover zero-downtime.
        </Para>

        <CodeBox label="The same pattern in Python — fixed table allowlist, SQLAlchemy example">{`from sqlalchemy import text
import pandas as pd

TABLES = {
    "store_master": {
        "source_schema": "source",
        "source_table": "stores",
        "destination_schema": "silver",
        "destination_table": "store_master",
        "staging_table": "store_master_new",
        "old_table": "store_master_old",
    },
}

def full_load_with_swap(source_engine, destination_engine, table: str) -> int:
    # Identifiers below come only from this code-owned mapping, never user input.
    spec = TABLES.get(table)
    if spec is None:
        raise ValueError(f"Unsupported table: {table}")

    df = pd.read_sql_table(
        spec["source_table"], source_engine, schema=spec["source_schema"]
    )
    df.to_sql(
        spec["staging_table"], destination_engine,
        schema=spec["destination_schema"], if_exists="replace", index=False,
    )

    # Illustrative PostgreSQL DDL only: handle an existing old table, dependencies,
    # grants, constraints, lock duration, concurrent runs, and rollback explicitly.
    with destination_engine.begin() as conn:
        old_relation = conn.execute(
            text("SELECT to_regclass(:relation_name)"),
            {"relation_name": f'{spec["destination_schema"]}.{spec["old_table"]}'},
        ).scalar_one()
        if old_relation is not None:
            raise RuntimeError(
                "The retained old table exists; review it before another cutover."
            )
        conn.execute(text(
            f'ALTER TABLE {spec["destination_schema"]}.{spec["destination_table"]} '
            f'RENAME TO {spec["old_table"]}'
        ))
        conn.execute(text(
            f'ALTER TABLE {spec["destination_schema"]}.{spec["staging_table"]} '
            f'RENAME TO {spec["destination_table"]}'
        ))

    return len(df)`}</CodeBox>

        <Output>{`>>> full_load_with_swap(source_engine, destination_engine, 'store_master')
40
# 40 stores reloaded in this test environment.
# A production cutover still needs engine-specific dependency, lock, and rollback checks.`}</Output>

        <SubSubTitle>When full load is genuinely the right choice</SubSubTitle>

        {[
          {
            scenario: 'Small reference / dimension tables',
            detail: 'Product categories, store master, currency exchange rates, and postal-code mappings can be good candidates when measured source scans and destination replacement fit their freshness, cost, and locking requirements. “Small” has no universal row-count cutoff: row width, indexes, source capacity, and schedule matter as much as row count.',
          },
          {
            scenario: 'Tables with no reliable change tracking column',
            detail: 'Some legacy sources have no reliable updated_at, cursor, sequence, or other change signal. Query-based incremental extraction then needs another trustworthy mechanism; depending on source support and table size, options include a full load, CDC, or periodic reconciliation.',
          },
          {
            scenario: 'Tables where deletes are frequent and important',
            detail: 'If hard deletes must be reflected, a full snapshot can reconcile the destination to the source state at the snapshot point, while CDC can emit delete events when the source and connector are configured for them. Full load is not immediate, and CDC is not the only option; compare the freshness, consistency, and operational requirements.',
          },
          {
            scenario: 'Nightly snapshot tables (SCD Type 1 overwrites)',
            detail: 'Some dimension tables are intentionally reloaded on a schedule to capture current state without preserving history in the destination. Full load is one option when its source scan, snapshot consistency, and publish behavior meet the required service level.',
          },
        ].map((item, i) => (
          <div key={i} style={{
            background: 'var(--surface)', border: '1px solid rgba(0,230,118,0.2)',
            borderRadius: 10, padding: '14px 18px', marginBottom: 10,
            borderLeft: '3px solid #00e676',
          }}>
            <div style={{
              fontSize: 13, fontWeight: 800, color: '#00e676',
              fontFamily: 'var(--font-display)', marginBottom: 6,
            }}>{item.scenario}</div>
            <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.7 }}>{item.detail}</div>
          </div>
        ))}

        <SubSubTitle>When full load breaks down</SubSubTitle>

        <CodeBox label="Four failure modes, and the signal that tells you it's time to switch">{`1. TABLE GROWS TOO LARGE
   orders: 500M rows, full load takes 6h, SLA is 6 AM → barely fits.
   Example review trigger: load duration consumes the headroom reserved for
   source impact, retries, validation, and downstream completion.
   Set the threshold from the table's SLA and measured run history.

2. SOURCE LOAD DURING EXTRACTION
   A full table scan fills the buffer pool, evicting hot pages —
   the application slows down for 30-60 min afterward.
   Consider a read replica or source snapshot when available, but measure
   replica lag, consistency, and source impact; a replica is not automatically safe.

3. DESTINATION INCONSISTENCY WINDOW
   A truncate and reload split across committed steps exposes an empty or partial
   table. A single transaction can instead block readers, and long locks can
   affect availability. Choose and test the publish strategy for the target engine.

4. RELOAD OVERWRITES LATE-ARRIVING CORRECTIONS
   A manual data fix in the destination gets silently overwritten by the
   next full load. Expected behavior — but teams get surprised by it.
   If destination edits must survive, define ownership and reconciliation rules;
   changing to incremental or CDC alone does not resolve competing writes.`}</CodeBox>
      </section>

      <Divider />

      {/* ── Part 03 — Incremental / High-Watermark ────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 03 — Pattern Two: Incremental (High-Watermark)" />
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18 }}>
          <div style={{
            background: 'rgba(123,97,255,0.12)', border: '2px solid #7b61ff',
            borderRadius: 10, padding: '6px 14px',
            fontSize: 13, fontWeight: 900, color: '#7b61ff',
            fontFamily: 'var(--font-mono)',
          }}>INCREMENTAL</div>
          <h2 style={{
            fontSize: 'clamp(20px,2.5vw,26px)', fontWeight: 900,
            letterSpacing: '-1px', color: 'var(--text)', margin: 0,
            fontFamily: 'var(--font-display)',
          }}>Incremental — Only What Changed</h2>
        </div>

        <Para>
          A high-watermark column — typically <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>updated_at</code> — tracks
          progress when the source reliably updates it for every relevant change.
          For example, a billion-row table with 100,000 changed rows per day may
          return roughly that change volume per run if the source can efficiently
          filter on the watermark (for example, with an appropriate index) and
          the query plan, transaction isolation, and source limits support it.
          Without that support, an incremental query can still scan a large part
          of the table; change volume alone does not determine extraction cost.
        </Para>

        <SubSubTitle>Checkpoint management — persist a watermark after the sink commits</SubSubTitle>

        <CodeBox label="checkpoint.py — atomic file replacement, not a distributed transaction">{`import json
import logging
import os
from datetime import datetime, timezone
from pathlib import Path

log = logging.getLogger('incremental_ingestion')
CHECKPOINT_FILE = Path('/data/checkpoints/orders_watermark.json')

def load_watermark(initial_watermark: datetime) -> datetime:
    if CHECKPOINT_FILE.exists():
        wm = datetime.fromisoformat(json.loads(CHECKPOINT_FILE.read_text())['watermark'])
        if wm.tzinfo is None or wm.utcoffset() is None:
            raise ValueError('Checkpoint watermark must include a timezone offset')
        log.info('Loaded watermark: %s', wm.isoformat())
        return wm.astimezone(timezone.utc)
    if initial_watermark.tzinfo is None or initial_watermark.utcoffset() is None:
        raise ValueError('Initial watermark must include a timezone offset')
    start = initial_watermark.astimezone(timezone.utc)
    log.info('No checkpoint found — using configured baseline %s', start.isoformat())
    return start

def save_watermark(watermark: datetime) -> None:
    if watermark.tzinfo is None or watermark.utcoffset() is None:
        raise ValueError('Watermark must include a timezone offset')
    watermark = watermark.astimezone(timezone.utc)
    tmp = CHECKPOINT_FILE.with_suffix('.tmp')
    tmp.write_text(json.dumps({'watermark': watermark.isoformat()}))
    os.replace(tmp, CHECKPOINT_FILE)  # atomic when both paths are on the same filesystem

# Production note: ensure the directory exists and is writable. Atomic replacement
# is not the same as power-loss durability; use fsync/transactional checkpoint storage
# when the recovery objective requires it, and serialize concurrent pipeline runs.`}</CodeBox>

        <SubSubTitle>Extraction and loading</SubSubTitle>

        <CodeBox label="extract.py and load.py — illustrative 30-minute overlap">{`import logging
from datetime import datetime, timedelta

import pandas as pd

log = logging.getLogger('incremental_ingestion')

def extract_changed_orders(conn, since: datetime, until: datetime) -> pd.DataFrame:
    """Tune overlap to measured source lateness; make sink writes idempotent."""
    lower_bound = since - timedelta(minutes=30)
    df = pd.read_sql("""
        SELECT order_id, customer_id, store_id, order_amount, status, created_at, updated_at
        FROM orders
        WHERE updated_at >= %s AND updated_at < %s
        ORDER BY updated_at ASC, order_id ASC
    """, conn, params=(lower_bound, until))
    log.info(
        'Extracted %d rows (overlap from %s to %s)',
        len(df), lower_bound.isoformat(), until.isoformat(),
    )
    return df

def upsert_orders(df: pd.DataFrame, dest_conn) -> int:
    # Assumes updated_at advances for every relevant order update. If timestamps
    # can tie or be backdated, use a source version/sequence or CDC instead.
    if df.empty:
        return 0
    with dest_conn.cursor() as cur:
        for _, row in df.iterrows():
            cur.execute("""
                INSERT INTO silver.orders (order_id, customer_id, store_id, order_amount, status, created_at, updated_at, ingested_at)
                VALUES (%s, %s, %s, %s, %s, %s, %s, NOW())
                ON CONFLICT (order_id) DO UPDATE SET
                    customer_id = EXCLUDED.customer_id,
                    store_id = EXCLUDED.store_id,
                    order_amount = EXCLUDED.order_amount,
                    status = EXCLUDED.status,
                    created_at = EXCLUDED.created_at,
                    updated_at = EXCLUDED.updated_at,
                    ingested_at = NOW()
                WHERE silver.orders.updated_at < EXCLUDED.updated_at
            """, (row.order_id, row.customer_id, row.store_id, row.order_amount, row.status, row.created_at, row.updated_at))
    dest_conn.commit()
    return len(df)  # rows attempted; equal-version replays may not update a row`}</CodeBox>

        <SubSubTitle>Wiring it together</SubSubTitle>

        <CodeBox label="run_incremental() — the whole cycle">{`from datetime import datetime

import pandas as pd

from checkpoint import load_watermark, save_watermark
from extract import extract_changed_orders
from load import upsert_orders

def run_incremental(source_conn, dest_conn, initial_watermark: datetime) -> dict:
    # Set the first-run baseline from the source contract; do not silently guess it.
    since = load_watermark(initial_watermark)
    # Source-side timestamp avoids comparing the pipeline host's clock.
    until = pd.read_sql(
        "SELECT statement_timestamp()", source_conn
    ).iloc[0, 0].to_pydatetime()

    df = extract_changed_orders(source_conn, since, until)
    if df.empty:
        save_watermark(until)
        return {'rows_processed': 0, 'new_watermark': until.isoformat()}

    written = upsert_orders(df, dest_conn)
    save_watermark(until)  # after sink commit; replay is possible if this save fails
    return {'rows_processed': written, 'new_watermark': until.isoformat()}`}</CodeBox>

        <Output>{`INFO Loaded watermark: 2026-03-17T05:45:00+00:00
INFO Extracted 1,842 rows (overlap from 2026-03-17T05:15:00+00:00 to 2026-03-17T06:00:00+00:00)
        >>> run_incremental(
        ...     source_conn, dest_conn,
        ...     initial_watermark=datetime.fromisoformat('2026-01-01T00:00:00+00:00'),
        ... )
{'rows_processed': 1842, 'new_watermark': '2026-03-17T06:00:00+00:00'}`}</Output>

        <SubSubTitle>The four pitfalls that break incremental in production</SubSubTitle>

        <CodeBox label="Hard deletes and a missing updated_at column">{`# PITFALL 1: HARD DELETES ARE INVISIBLE
        # A query over rows currently in the source cannot return a hard-deleted row.
        # Fix A: expose a source tombstone/deletion feed or use supported CDC.
        # Fix B: retain a soft-delete flag and advance the tracked change signal.
        # Fix C: periodically reconcile source and destination keys/current state.

# PITFALL 2: NO updated_at COLUMN
        # Fix A: use an append-only key/cursor only if commit ordering and late inserts
        #         are covered by the source contract and replay strategy.
        # Fix B: add a maintained version/update signal or expose an audit/change feed.
        # Fix C: use supported CDC or a measured full-snapshot/reconciliation strategy.`}</CodeBox>

        <CodeBox label="Clock skew and late-arriving updates">{`# PITFALL 3: CLOCK SKEW BETWEEN SOURCE AND PIPELINE SERVER
        # A pipeline-host upper bound and a source-generated timestamp may use different clocks.
        # Fix: obtain the upper bound from the source and compare timestamps in a defined timezone.
        # A source-side bound alone does not cover timestamps assigned before a late commit.

# PITFALL 4: LATE-ARRIVING UPDATES
        # Example: updated_at is 11:00, but the row becomes visible at 12:03 after a delayed
        # commit. If the checkpoint is 12:00 and the replay overlap is only 30 minutes,
        # the next lower bound is 11:30 and this row is missed.
# Fix: choose an overlap from measured source lateness and the recovery objective.
# Use idempotent writes so overlap rows are safe to replay. A fixed 30 minutes is
# only an example; it cannot protect against arbitrarily late/backdated updates.`}</CodeBox>

        <SubSubTitle>Watermark column selection — the decision matters</SubSubTitle>

        <CompareTable
          headers={[
            { label: 'Watermark type' },
            { label: 'How to query', color: '#00e676' },
            { label: 'Works for updates?', color: '#7b61ff' },
            { label: 'Works for deletes?', color: '#f97316' },
            { label: 'Notes', color: '#4285f4' },
          ]}
          keys={['wm', 'query', 'updates', 'deletes', 'notes']}
          rows={[
            { wm: 'updated_at (TIMESTAMPTZ)', query: 'WHERE updated_at >= checkpoint - overlap', updates: '✓ If maintained for every change', deletes: '✗ No', notes: 'Requires reliable precision, update semantics, indexing, and a replay strategy for ties/late changes.' },
            { wm: 'created_at only', query: 'WHERE created_at > checkpoint', updates: '✗ No', deletes: '✗ No', notes: 'Only correct for append-only tables (logs, events, immutable facts).' },
            { wm: 'Auto-increment PK', query: 'WHERE order_id > max_id', updates: '✗ No', deletes: '✗ No', notes: 'Only for append-only sources whose IDs are committed in the order the cursor observes; late lower IDs can be missed.' },
            { wm: 'None — use CDC', query: 'Read WAL directly', updates: '✓ Yes', deletes: '✓ Yes', notes: 'When no reliable timestamp exists. Most complete, most complex.' },
          ]}
        />
      </section>

      <Divider />

      {/* ── Part 04 — CDC ─────────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 04 — Pattern Three: Change Data Capture" />
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18 }}>
          <div style={{
            background: 'rgba(249,115,22,0.12)', border: '2px solid #f97316',
            borderRadius: 10, padding: '6px 14px',
            fontSize: 13, fontWeight: 900, color: '#f97316',
            fontFamily: 'var(--font-mono)',
          }}>CDC</div>
          <h2 style={{
            fontSize: 'clamp(20px,2.5vw,26px)', fontWeight: 900,
            letterSpacing: '-1px', color: 'var(--text)', margin: 0,
            fontFamily: 'var(--font-display)',
          }}>Change Data Capture — Capabilities and Operational Boundaries</h2>
        </div>

        <Para>
          Log-based CDC reads committed changes from a database log or supported
          change stream. In PostgreSQL, logical decoding can expose row changes to
          a connector such as Debezium. CDC can report deletes that a query for
          currently existing rows cannot see, but capture depends on configured
          tables, privileges, replica identity, connector offsets, log retention,
          and downstream processing. It is asynchronous; “near-real-time” latency
          is an observed service level, not a guarantee that every source change
          is immediately delivered.
        </Para>

        <SubSubTitle>From a database operation to a Kafka message</SubSubTitle>

        <CodeBox label="One UPDATE, traced from SQL to WAL to the event a consumer receives">{`-- Application writes:
UPDATE orders SET status = 'delivered' WHERE order_id = 9284751;

-- Logical-decoding output (simplified; the old fields available depend on
-- the table's REPLICA IDENTITY configuration):
-- {LSN: 0/1A3F2B8, op: UPDATE, table: orders,
--  old: {order_id: 9284751}, new: {..., status: 'delivered'}}

-- Illustrative JSON without schema envelopes; a full before image requires
-- suitable replica identity and connector configuration:
{
  "before": {"order_id": 9284751, "status": "confirmed"},
  "after":  {"order_id": 9284751, "status": "delivered"},
  "op": "u",   // c=create, u=update, d=delete, r=read/snapshot
  "source": {"lsn": 28437128, "txId": 847291}
}

-- A DELETE is represented as a delete event; the before image depends on
-- REPLICA IDENTITY and connector configuration.
-- A full before image is not implied by CDC.`}</CodeBox>

        <Para>
          PostgreSQL logical replication requires a replica identity for published
          UPDATE and DELETE operations. With the default identity and a primary key,
          old values generally include the key needed to identify the row, not
          necessarily every previous column. <code>REPLICA IDENTITY FULL</code> can
          expose the old row, with storage and processing trade-offs. Choose the
          setting from the consumer requirement and verify the event payload.
        </Para>

        <Output>{`For configured tables and supported operations:
✓ INSERT / UPDATE / DELETE events can be emitted from committed changes
✓ Delete and update before-values depend on REPLICA IDENTITY and connector behavior
✓ Schema-change history and transaction metadata require separate configuration
✓ Kafka ordering is per partition; it does not make multi-topic sink writes atomic
✓ Debezium can emit a table-level TRUNCATE event (op='t'); this consumer fails closed
  until a sink strategy handles it and its ordering/partition implications`}</Output>

        <SubSubTitle>Setting up Debezium on PostgreSQL</SubSubTitle>

        <CodeBox label="Step 1-3 — source-side setup (version and service dependent)">{`# Check the supported PostgreSQL version and managed-service requirements first.
# wal_level must be set at server start when an explicit change is required.
# On newer PostgreSQL versions, logical slots can affect the effective WAL level;
# verify the documented behavior for the exact server version/provider.
# Size slots and senders for every connector and other replication consumer;
# these example values are not production sizing recommendations.
wal_level = logical
max_replication_slots = 10
max_wal_senders = 10

CREATE ROLE debezium_user WITH LOGIN REPLICATION;
-- Provision credentials through the approved secret manager, not in source code.
GRANT USAGE ON SCHEMA public TO debezium_user;
GRANT SELECT ON ALL TABLES IN SCHEMA public TO debezium_user;
-- Configure privileges for future tables as required by the ownership model.

SELECT pg_create_logical_replication_slot('debezium_slot', 'pgoutput');`}</CodeBox>

        <CodeBox label="Step 4 — the Debezium connector config">{`        // Schematic POST to http://kafka-connect:8083/connectors; provide database.user,
        // database.password via an approved secret mechanism and network settings.
        // Configure and test the Connect JSON converters and schema settings shown.
{
  "name": "freshcart-orders-cdc",
  "config": {
    "connector.class": "io.debezium.connector.postgresql.PostgresConnector",
    "database.hostname": "postgres-primary",
    "database.dbname": "freshcart_prod",
    "table.include.list": "public.orders,public.customers,public.payments",
    "plugin.name": "pgoutput",
    "slot.name": "debezium_slot",
    "snapshot.mode": "initial",
    "topic.prefix": "freshcart.cdc",
    "key.converter": "org.apache.kafka.connect.json.JsonConverter",
    "key.converter.schemas.enable": "false",
    "value.converter": "org.apache.kafka.connect.json.JsonConverter",
    "value.converter.schemas.enable": "false"
  }
}
// creates Kafka topics: freshcart.cdc.public.{orders,customers,payments}`}</CodeBox>

        <CodeBox label="Step 5 — consuming events with explicit error and tombstone handling">{`import json
from confluent_kafka import Consumer, KafkaError

consumer = Consumer({'bootstrap.servers': 'kafka:9092', 'group.id': 'freshcart-cdc-pipeline',
                     'enable.auto.commit': False})
consumer.subscribe(['freshcart.cdc.public.orders'])

def commit_after_processing(message):
    committed = consumer.commit(message=message, asynchronous=False)
    if any(partition.error is not None for partition in committed):
        raise RuntimeError('Kafka offset commit failed')

while True:
    msg = consumer.poll(timeout=1.0)
    if msg is None:
        continue
    if msg.error():
        if msg.error().code() == KafkaError._PARTITION_EOF:
            continue
        raise RuntimeError(f'Kafka consumer error: {msg.error()}')

    # With the JSON key converter assumed here, a tombstone retains the primary key
    # but has no value. Apply the delete idempotently; never silently discard it.
    if msg.value() is None:
        if msg.key() is None:
            raise RuntimeError('Delete tombstone has no key')
        key = json.loads(msg.key())
        soft_delete_in_silver(key['order_id'])
        commit_after_processing(msg)
        continue

    # This example assumes unwrapped JSON key/value converters; other converters need
    # their matching deserializers and schema/configuration.
    event = json.loads(msg.value())
    if event['op'] in ('c', 'u', 'r'):
        # This sink operation must be durable/idempotent before committing Kafka.
        upsert_to_silver(event['after'])
    elif event['op'] == 'd':
        soft_delete_in_silver(event['before']['order_id'])
    else:
        # This also stops on Debezium op='t' (table truncate). It needs an
        # explicit table-level sink strategy; it is not an ordinary row event.
        raise RuntimeError(
            f'Unsupported Debezium operation {event["op"]}; define sink semantics first'
        )
    commit_after_processing(msg)  # sink success first; a crash can still replay`}</CodeBox>

        <SubSubTitle>The initial snapshot — bootstrapping a large table</SubSubTitle>

        <Para>
          A new CDC pipeline usually needs a consistent baseline as well as future
          changes. In Debezium, <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>snapshot.mode: initial</code>
          performs an initial consistent snapshot and then streams changes from
          the corresponding log position. Snapshot modes and defaults are connector-
          and version-specific; a mode that skips a snapshot is safe only when the
          required history is still available from the stored offset or log. A
          snapshot of 500 million rows can take hours, but actual duration depends
          on row size, database load, snapshot configuration, network, and sink
          throughput. Measure it on the target environment.
        </Para>

        <CodeBox label="Bootstrap options and consistency requirements">{`# Debezium PostgreSQL supports versioned snapshot modes such as:
# initial, initial_only, never, no_data, when_needed, and always.
# Confirm names, defaults, and behavior for the connector version you deploy.

# For a separately bulk-loaded baseline, coordinate a consistent database
# snapshot with a replication slot/LSN using the documented protocol for the
# source and connector. A pg_dump and an independently sampled LSN are not
# automatically a matching snapshot; changes can be missed or applied twice.
# Benchmark snapshot and catch-up time; do not assume a fixed duration or speedup.`}</CodeBox>

        <SubSubTitle>Operational concerns every DE must know</SubSubTitle>

        <CodeBox label="Replication slot health — monitor retained WAL and recovery headroom">{`-- Inspect slot activity and retained-WAL indicators for your PostgreSQL version:
SELECT slot_name, active, restart_lsn, confirmed_flush_lsn,
       wal_status, safe_wal_size
FROM pg_replication_slots;

-- Track disk headroom and WAL generation/retention rate alongside slot lag.
-- Set alerts from the server's capacity, acceptable recovery point, and
-- measured workload. A single universal byte/minute threshold is not safe.
-- max_slot_wal_keep_size can bound retained WAL on supported versions, but a
-- slot may become unusable if required WAL is removed. Validate recovery and
-- resnapshot/reconciliation before dropping or recreating a slot.`}</CodeBox>

        <Output>{`CDC LATENCY IS A MEASURED PIPELINE PROPERTY:
Source commit → connector capture → Kafka publish → consumer → destination
Measure each stage under normal and peak load, including retries and catch-up.
Use the resulting SLO to decide whether the pipeline is suitable for dashboards,
operational decisions, or neither. CDC is asynchronous; do not use it as a
synchronous request/response mechanism.`}</Output>

        <Callout type="warning">
          Delivery guarantees depend on the source connector, Kafka configuration,
          consumer offset strategy, and destination. A consumer that commits its
          Kafka offset only after a sink write can replay an event if it crashes
          between those steps. Make sink writes idempotent (for example, deduplicate
          on a stable event identity or upsert by a suitable key) and test failure
          windows. Kafka transactions do not automatically make writes to an
          unrelated database atomic.
        </Callout>
      </section>

      <Divider />

      {/* ── Part 05 — Full Comparison ─────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 05 — Complete Comparison" />
        <SectionTitle>Full Load vs Incremental vs CDC — Every Dimension</SectionTitle>

        <CompareTable
          headers={[
            { label: 'Dimension' },
            { label: 'Full Load', color: '#00e676' },
            { label: 'Incremental', color: '#7b61ff' },
            { label: 'CDC', color: '#f97316' },
          ]}
          keys={['dim', 'full', 'incremental', 'cdc']}
          rows={[
            { dim: 'What is read', full: 'A full result or consistent snapshot', incremental: 'Rows matching a source change signal and checkpoint', cdc: 'Committed changes exposed by the configured log/connector' },
            { dim: 'Captures hard deletes', full: 'Reflected in a completed snapshot; not as individual delete events', incremental: 'Not from a query of surviving rows alone', cdc: 'Can emit deletes when source, publication, identity, and connector support them' },
            { dim: 'Source load', full: 'Potentially scans the full result; measure source impact', incremental: 'Depends on indexes, query plan, change volume, and pagination', cdc: 'Reads/retains log data; overhead and retention depend on source and lag' },
            { dim: 'Latency', full: 'Depends on schedule, processing, failures and publish', incremental: 'Depends on polling, query, processing and failures', cdc: 'Asynchronous; measure end-to-end latency for the configured pipeline' },
            { dim: 'Before image available', full: 'Not as an individual event by default', incremental: 'Not from a current-row query alone', cdc: 'Depends on replica identity and connector configuration' },
            { dim: 'Complexity', full: 'Low', incremental: 'Medium', cdc: 'High' },
            { dim: 'Requires source config', full: 'Usually low; snapshot/permissions still matter', incremental: 'Watermark, cursor, query, and permissions', cdc: 'Logical decoding/slot or source-specific CDC configuration' },
            { dim: 'Recovery from failure', full: 'Re-read a consistent source snapshot and republish', incremental: 'Replay an overlap/checkpoint range idempotently', cdc: 'Resume connector from source LSN/offset and consumer from Kafka offsets as applicable' },
            { dim: 'Best for', full: 'Bounded snapshots and reconciliation', incremental: 'A complete, queryable source change signal with replay/reconciliation', cdc: 'Configured log changes when fidelity or freshness justifies the operational cost' },
          ]}
        />
      </section>

      <Divider />

      {/* ── Part 06 — Decision Framework ─────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 06 — Decision Framework" />
        <SectionTitle>How to Choose a Pattern for a Specific Source Table</SectionTitle>

        <Para>
          Start from the source contract, change visibility, consistency needs,
          freshness objective, source capacity, and recovery plan. The questions
          below are a decision aid, not universal row-count or latency cutoffs.
        </Para>

        <CodeBox label="Questions to answer before choosing">{`1. What is the source's size, growth, row width, and query capacity?
   Benchmark a full snapshot and a change query; row count alone is not a cutoff.

2. Which changes can the source reliably expose?
   Timestamp/cursor → confirm update semantics, precision, indexing, and lateness.
   Append-only key   → confirm commit ordering and late-arriving inserts.
   Log/CDC           → confirm table, operation, replica-identity, and retention support.

3. How must updates and deletes appear downstream?
   Current-state snapshot or periodic reconciliation may be sufficient.
   If delete events and low-latency propagation are required, evaluate CDC;
   soft-delete columns and source tombstones may also satisfy the contract.

4. What freshness, recovery, and availability objectives apply?
   Include polling delay, snapshot/catch-up time, source load, log retention,
   sink idempotency, retries, and the time to rebuild after a gap.

5. Which measurable design meets those requirements at acceptable total cost?
   Validate with production-like volume and explicit failure/replay tests.`}</CodeBox>

        <CodeBox label="Illustrative routing for FreshCart — validate each source contract">{`product_categories    (small reference data; periodic current state) → Full Load
orders                (reliable updated_at; replayable query window) → Incremental
customers             (delete propagation required; CDC supported)   → CDC
payment_transactions  (ordered changes; audit/replay requirements)   → CDC or governed batch
delivery_events       (append-only; reliable commit cursor)          → Incremental
inventory             (updates + deletes; low-latency consumers)     → CDC

These choices are assumptions for the example, not size- or domain-based rules.
Confirm privacy, retention, transaction ordering, source capacity, and recovery
requirements with the owners of each table.`}</CodeBox>

        <SubSubTitle>Most production platforms use all three at once</SubSubTitle>

        <CodeBox label="Illustrative FreshCart ingestion schedule">{`        FULL LOAD (nightly, measured runtime depends on source and table size):
  reference.store_master, reference.product_categories, reference.city_tier_mapping

INCREMENTAL (scheduled to its freshness objective, with a validated watermark):
  orders (500M rows), delivery_events (2B rows, created_at), customer_reviews (created_at)

CDC (continuous capture; end-to-end latency is measured, not guaranteed):
  customers (GDPR deletes), payments (financial), merchant_accounts, inventory_live

TOTAL INFRASTRUCTURE:
  Full load: 2 cron jobs. Incremental: 3 Airflow tasks.
  CDC: 1 Debezium connector, 4 Kafka topics, 1 consumer group.
  → This illustrative schedule should be load-tested and sized to the actual
    source, retention, freshness objective, and failure-recovery window.`}</CodeBox>
      </section>

      <Divider />

      {/* ── Part 07 — Misconceptions ──────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="myth">
        <SectionTag text="// Part 07 — Misconceptions" />
        <SectionTitle>Five Misconceptions About Ingestion Patterns</SectionTitle>

        {[
          {
            wrong: '"Incremental ingestion is strictly better than full load — always prefer it"',
            right: 'Full load can be a good fit for bounded reference data, reconciliation, or a source without a usable change signal. Choose it only when the measured scan, snapshot consistency, destination publish, and freshness meet the requirement; table size alone is not the decision.',
          },
          {
            wrong: '"If a table has an updated_at column, incremental ingestion captures everything that matters"',
            right: 'It can capture updates only if the source reliably advances the field for every relevant change and extraction handles ties, late commits, and replay. A query over surviving rows still cannot reveal a hard delete without a tombstone, deletion feed, CDC, or reconciliation.',
          },
          {
            wrong: '"CDC is just a faster version of incremental ingestion"',
            right: 'CDC reads configured committed changes from a log or change stream; a polling query reads the rows exposed by its query. CDC is asynchronous, requires source and connector support, and does not guarantee a complete before image or a particular end-to-end latency by itself.',
          },
          {
            wrong: '"A replication slot is just Debezium\'s internal bookkeeping — nothing to actively monitor"',
            right: 'A stalled slot can retain WAL and consume disk, depending on PostgreSQL version and retention settings. A configured retention cap can instead make the slot unusable if it falls behind. Monitor slot state, WAL headroom, and disk capacity, and rehearse recovery.',
          },
          {
            wrong: '"Once you pick full load, incremental, or CDC for a table, that\'s a permanent architectural decision"',
            right: 'Revisit the choice when source volume, change semantics, cost, freshness objective, or recovery requirements change. Use measured runtime and the available SLA headroom as a review trigger; there is no universal percentage that applies to every pipeline.',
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

      {/* ── Part 08 — Real World ──────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="story">
        <SectionTag text="// Part 08 — Real World" />
        <div style={{
          fontSize: 10, fontWeight: 700, letterSpacing: '.12em',
          textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 12,
          fontFamily: 'var(--font-mono)',
        }}>
          💼 What This Looks Like at Work
        </div>
        <SectionTitle>Diagnosing Missing Data — Tracing It to the Ingestion Pattern</SectionTitle>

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
            Scenario — FreshCart · Data quality incident
          </div>

          <Para>
            The customer success team reports that cancelled orders are still
            showing up as &ldquo;active&rdquo; on the dashboard. Orders customers cancelled
            yesterday appear as &ldquo;placed&rdquo; in the Silver layer.
          </Para>

          <CodeBox label="Diagnosis — confirming the gap and finding the checkpoint">{`SELECT order_id, status, updated_at FROM production.orders WHERE order_id = 9284751;
-- {status: 'cancelled', updated_at: '2026-03-17 13:32:00'}
SELECT order_id, status, updated_at FROM silver.orders WHERE order_id = 9284751;
-- {status: 'placed', updated_at: '2026-03-17 08:14:00'}   ← 5h 18m older

-- checkpoint file: {"watermark": "2026-03-17T08:00:00+00:00"} — hasn't moved in 6 hours

$ tail -100 /var/log/airflow/orders_incremental_20260317.log | grep ERROR
08:15:42 ERROR Connection to source database timed out
08:15:42 ERROR Pipeline failed — checkpoint NOT advanced
14:00:00 INFO  Database connection restored`}</CodeBox>

          <Output>{`14:00:02 INFO Loaded watermark: 2026-03-17T08:00:00+00:00
14:00:03 INFO Extracted 284,721 rows (checkpoint range plus configured replay overlap)
14:00:47 INFO 284,721 rows processed; destination transaction committed
14:00:47 INFO Saved watermark: 2026-03-17T14:00:00+00:00

SELECT status FROM silver.orders WHERE order_id = 9284751;
-- 'cancelled' ← correct now`}</Output>

          <Para>
            This was not a bug in the ingestion pattern — it was a 6-hour source
            database outage. The incremental pattern with checkpointing
            recovered this bounded incident: it resumed from the saved checkpoint,
            replayed the relevant extraction window, and the idempotent sink
            corrected the example order after the source recovered. A full load
            could also reconcile the current state, at the cost of a complete
            source read and a tested publish. CDC recovery would depend on the
            connector's retained source history, Kafka retention, offsets, and
            sink behavior. No strategy is inherently outage-proof; test the full
            recovery path against the actual outage and retention objectives.
          </Para>
        </div>
      </section>

      <Divider />

      {/* ── Part 09 — Interview Prep ──────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="prep">
        <SectionTag text="// Part 09 — Interview Prep" />
        <SectionTitle>5 Interview Questions — With Complete Answers</SectionTitle>

        {[
          {
            q: 'Q1. What are the three main data ingestion patterns and when would you use each?',
            a: `Full load reads a complete result or consistent snapshot and refreshes the destination. It can reflect the source's current state, including rows no longer present, but does not by itself emit individual change events or preserve history. Use it when measured scan cost, source impact, publish behavior, and freshness meet the requirement—for example, a small reference table or periodic reconciliation.

Incremental extraction reads changes after a saved watermark or cursor, often an updated_at value. It is appropriate only when the source maintains a complete, queryable change signal and the pipeline handles ties, late commits, retries, and deletes. Querying current rows alone cannot reveal a hard-deleted row; use source tombstones, soft deletes, CDC, or periodic reconciliation when deletes must propagate.

Log-based CDC reads committed changes exposed by a database log or change stream for configured tables. It can emit update and delete events when the source, publication, privileges, replica identity, and connector support them. It is asynchronous, and a full before image is not guaranteed by default. Use it when measured change fidelity or freshness justifies the source configuration, log-retention risk, connector, and downstream operational cost.

Teams can combine the strategies: an initial full snapshot followed by CDC, full loads for bounded reference data, incremental extraction for a reliable source cursor, and reconciliation to verify completeness. The best design is determined per source contract and recovery objective—not by table category alone.`,
          },
          {
            q: 'Q2. Why can\'t incremental ingestion detect hard deletes? What are the solutions?',
            a: `A query that selects only rows currently present and filters on updated_at cannot return a row after the source has hard-deleted it. This is a limitation of that extraction query, not of every process called “incremental”: the source could expose a tombstone table, audit log, deletion feed, or another change record that the pipeline consumes.

Choose a delete strategy from the freshness and audit requirements. With soft deletes, the source retains a row and marks it deleted; the change signal must advance reliably and the pipeline must propagate the deletion state. With log-based CDC, a configured connector can emit a delete event, but source identity, connector behavior, log retention, and downstream tombstone handling matter. A periodic full snapshot can reconcile current state, though it may be expensive and does not preserve the exact delete event or its time. A dedicated deletion feed or audit table is another option.

For periodic reconciliation, compare stable keys and define how to safely remove destination-only keys; do not blindly overwrite a table if consumers need transactional availability or historical data. If reconciliation runs weekly, the deletion-detection delay can approach a week, but actual delay depends on the schedule and successful completion. Test each method with a delete, a retry, and a failure between capture and destination update.`,
          },
          {
            q: 'Q3. What is a WAL and why is it the basis for CDC?',
            a: `PostgreSQL's Write-Ahead Log (WAL) supports crash recovery and replication. Logical decoding exposes committed table changes in a logical form through an output plugin; it is not a promise that a CDC consumer receives every physical database operation or every prior value. A logical replication slot tracks a stream of changes and a restart position so a client can resume while the required WAL remains available.

Debezium connects through PostgreSQL's logical replication protocol, decodes configured row changes, and publishes change-event records to Kafka. LSNs identify positions in the source log. Connector source offsets, replication-slot progress, Kafka producer records, and downstream consumer offsets are separate progress points; recovery must coordinate them.

The available UPDATE/DELETE old values depend on REPLICA IDENTITY. With PostgreSQL's default identity and a primary key, the key is generally available to identify the row, but all old column values are not guaranteed. REPLICA IDENTITY FULL can make the full old row available at a cost. Configure and test the exact event shape required by the sink.

Transaction boundaries and schema history also require care. Debezium can provide transaction metadata when configured, but events for different tables may go to different Kafka topics/partitions; consumers do not automatically apply a multi-table transaction atomically to an unrelated database. Schema Registry checks schemas only when compatible serializers and registry configuration are used; it is not automatically wired to every Debezium source change.

Logical decoding and WAL settings vary by PostgreSQL version and managed provider. Check the versioned PostgreSQL and Debezium setup documentation rather than assuming a universal wal_level change or restart procedure. Replication slots can retain WAL and consume disk; configured retention caps can instead make a lagging slot unusable. Monitor both outcomes and maintain a resnapshot/reconciliation plan.`,
          },
          {
            q: 'Q4. An orders table has 800 million rows and no updated_at column — only created_at. How would you design the ingestion?',
            a: `First establish whether orders are truly insert-only, whether updates are stored in another table, and how late inserts or corrections are recorded. If the table is append-only and created_at is reliable, a created_at cursor can capture new rows, subject to indexing, timestamp ties, commit ordering, and a replay window.

If the table is mutable but exposes only created_at, that field cannot identify later updates. Do not treat PostgreSQL's xmax or ctid as a durable update timestamp: they are transaction/tuple metadata, not a supported application-level change cursor. Work with the source owner to add a maintained update/version field, expose an audit/change feed, or use supported CDC.

For a large table, a hybrid design may use the insert cursor for new rows and reconcile a bounded recent window, but it will only catch updates covered by that window and cannot establish a universal accuracy percentage. Measure the true correction-delay distribution and compare keys/versions against the source. If the required completeness cannot be demonstrated, expand the reconciliation history or use CDC; document any unrecoverable history before rollout.`,
          },
          {
            q: 'Q5. What is a Debezium replication slot and what happens if you forget to monitor it?',
            a: `A PostgreSQL replication slot records progress for a replication or logical-decoding consumer and prevents required WAL from being recycled while the slot remains valid and retains that history. In common deployments, a stalled slot can therefore grow retained WAL and consume source disk. Exact retention behavior depends on PostgreSQL version and settings such as max_slot_wal_keep_size; a cap can protect disk at the cost of invalidating a slot that falls too far behind.

Monitor the slot's activity, restart_lsn, confirmed_flush_lsn, WAL status and remaining safe WAL headroom where those fields are available, along with disk free space and WAL generation rate. Do not interpret confirmed_flush_lsn alone as the complete storage/recovery signal: restart_lsn indicates older WAL that may still be needed. Choose alert thresholds from the environment's write rate, disk capacity, recovery objective, and configured retention cap, and test the alert under a stopped connector.

If a slot is stale, first determine whether the connector can resume from retained WAL and stored offsets. Dropping a slot can remove the ability to continue from that point; it is not routine cleanup. If required WAL is gone or the slot is unusable, follow a documented rebootstrap, consistent snapshot, and reconciliation procedure before recreating it. Coordinate the recovery with the database owner and downstream consumers.`,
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
            q: 'Choosing incremental for a table without checking whether hard deletes actually happen there',
            a: 'A table that looks append-heavy today can start receiving deletes later (GDPR requests, a new "remove account" feature) with nobody revisiting the ingestion pattern — Part 03\'s Pitfall 1 becomes a silent, growing data gap. Ask specifically about deletes, not just updates, before picking incremental.',
          },
          {
            q: 'Using the pipeline server\'s clock instead of the source database\'s clock for the extraction upper bound',
            a: 'Using a source-side upper bound avoids comparing clocks from different hosts, but it does not solve every late-data case. A timestamp assigned before commit can become visible after the extraction query has passed it, and backdated updates can arrive outside the replay overlap. Use an overlap based on measured lateness, idempotent writes, a source sequence/CDC feed, or reconciliation as the source contract requires.',
          },
          {
            q: 'Setting up a Debezium connector without a monitoring alert on the replication slot',
            a: 'A stalled slot can retain WAL and consume source disk, depending on retention settings; a cap can instead make the slot unusable after enough lag. Monitor slot state, retained-WAL headroom, and disk capacity with thresholds derived from measured write rate and recovery objectives, and rehearse the alert and recovery path before production.',
          },
          {
            q: 'Saving the checkpoint before confirming the destination write succeeded',
            a: 'If the write then fails, the watermark has already advanced — the unwritten rows are silently skipped forever on the next run. Part 03\'s run_incremental() saves the watermark as the LAST step specifically to avoid this, matching the same rule taught in this track\'s idempotency module.',
          },
          {
            q: 'Treating a stale prod reference table as evidence full load "isn\'t needed anymore" for it',
            a: 'Low change frequency alone does not mean a pipeline is unnecessary or that another pattern is better. Reconfirm who consumes the table, required freshness, source scan cost, and the operational cost of its current pattern before changing it.',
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
            error: `Incremental ingestion: a source hard delete remains present in the destination`,
            cause: 'The extraction queries surviving source rows by a watermark, but the source does not expose a tombstone, deletion feed, or log event for the removed key. The row therefore cannot be returned by that query, and a destination upsert does not remove it.',
            fix: 'First compare source and destination keys over the same scope and a consistent-enough snapshot, accounting for filters and intentional retention differences. Then reconcile the affected keys under an approved deletion policy. For future runs, use a source soft-delete/tombstone, a supported CDC delete event, or scheduled snapshot/key reconciliation. A snapshot replacement requires a tested publish strategy; table renames alone are not a universal zero-downtime swap.',
          },
          {
            error: `Debezium connector error: ERROR: replication slot "debezium_slot" already exists — cannot start CDC connector`,
            cause: 'The connector is configured to create a slot name that already exists, perhaps because a previous connector used it or a manual slot was created. An active slot must not be disrupted; a new connection cannot safely take over an active consumer\'s progress simply by reusing the name.',
            fix: 'Inspect pg_replication_slots and the Kafka Connect connector state, then compare slot.name, slot ownership, stored connector offsets, and the intended recovery procedure. If the original connector is healthy, restore it with its existing configuration. If the slot is inactive, determine whether its retained WAL and offsets permit resume. Drop/recreate only as an approved rebootstrap plan: that can discard continuity and require a consistent snapshot plus downstream reconciliation. Do not drop a slot merely to clear this error.',
          },
          {
            error: `PostgreSQL reader sees an unexpected empty result after a truncate-and-reload`,
            cause: 'TRUNCATE takes an ACCESS EXCLUSIVE lock and is transactional, so a concurrent READ COMMITTED statement does not normally see the uncommitted intermediate empty table; it waits and then sees committed state. PostgreSQL documents a separate MVCC caveat: a transaction using a snapshot taken before TRUNCATE can see the table as empty after the truncation. This is not the same as TRUNCATE committing before INSERT when both are in one transaction.',
            fix: 'Confirm transaction boundaries, isolation level, lock waits, and the reader\'s snapshot before changing the load. If long-lived snapshots must continue to see the old rows, use a tested MVCC-safe method such as transactional DELETE where appropriate, or an engine-specific publish design validated for dependencies and consumers. A pair of ALTER TABLE renames does not automatically retarget PostgreSQL views, grants, foreign keys, or other dependencies.',
          },
          {
            error: `CDC pipeline: same event processed twice — duplicate rows in destination despite ON CONFLICT clause`,
            cause: 'The consumer can replay an event if the destination write succeeds but the Kafka offset is not committed before a crash. That is expected in an at-least-once flow. If the sink has no matching unique constraint or idempotency key, replay can create a duplicate. Committing the Kafka offset before the sink write instead risks losing the event.',
            fix: 'Use a stable event identity or business key with a matching unique constraint and an idempotent upsert, and commit the consumer offset only after the sink transaction succeeds. Before adding a uniqueness constraint, back up and reconcile duplicates according to business rules; do not arbitrarily discard rows by physical tuple location. Test crashes both before and after the sink commit, including null/key semantics.',
          },
          {
            error: `Incremental pipeline: watermark not advancing despite successful runs — Silver table shows no new data after 3 hours`,
            cause: 'The pipeline extracted rows but the checkpoint file write failed silently (disk full, permissions error), or the checkpoint save code runs before the write to destination is confirmed. The pipeline reports success but the watermark stays at the old value. On the next run, it re-extracts the same rows it already processed.',
            fix: 'Save the checkpoint only after confirming the destination write succeeded. If checkpoint persistence fails, fail the run and surface the error; the next run can replay the batch only if the sink is idempotent. Monitor checkpoint progress against the pipeline freshness objective and alert before the allowed recovery/freshness window is exhausted. For file-backed state, validate permissions and available storage; for concurrent workers, use a coordination mechanism that prevents conflicting checkpoint updates.',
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

      <DEWorkshop title="Do not lose rows that share a watermark"
        objective="Use a deterministic pagination boundary and explain what a timestamp watermark cannot capture."
        prerequisites="ORDER BY, WHERE and incremental loading; familiarity with transactions and checkpoints.">
        <p>You fetch two rows per page ordered by updated_at. The last row has timestamp 10. A third row also has timestamp 10. Saving only the timestamp and asking for updated_at &gt; 10 loses that third row. A tie breaker makes pagination deterministic within a stable extraction snapshot.</p>
        <WorkshopCode language="python" expectedOutput={"timestamp_only=[4]\ncomposite_cursor=[3, 4]\nabove_upper=[5]"}>{`rows = [(10, 1), (10, 2), (10, 3), (11, 4), (12, 5)]
last = rows[1]
upper = (11, 4)  # fixed once at the start of this extraction run
timestamp_only = [
    row_id for ts, row_id in rows if last[0] < ts <= upper[0]
]
composite_cursor = [
    cursor[1] for cursor in rows if last < cursor <= upper
]
above_upper = [cursor[1] for cursor in rows if cursor > upper]
print(f"timestamp_only={timestamp_only}")
print(f"composite_cursor={composite_cursor}")
print(f"above_upper={above_upper}")`}</WorkshopCode>
        <p>Use the same ordering in the query and checkpoint. In this example, <code>last &lt; cursor &lt;= upper</code> returns rows 3 and 4, while row 5 is above the captured upper boundary and waits for the next run. Advance progress to that fixed upper boundary only after durable output. This protects ties and rows beyond the run boundary, but not a later-committed or backdated row whose cursor falls below the boundary; a lookback plus idempotent merge covers only bounded lateness. Use CDC or reconciliation when the source contract requires stronger completeness, and use a consistent snapshot where the source supports it.</p>
        <h3>Practice: choose per source table</h3>
        <p>Pick a pattern for a 200-row reference table, a mutable billion-row table with a reliable update sequence, and a customer table requiring tracked hard deletes.</p>
        <WorkshopAnswer>
          <p>A full snapshot is often simplest for the reference table. A reliable monotonic change sequence can support incremental extraction for the large mutable table. For customer deletes, use CDC, a reliable deletion feed, tombstones or snapshot reconciliation. An updated_at predicate alone cannot find a row that no longer exists.</p>
          <p>Assessment: inject a crash after sink commit but before checkpoint advancement and demonstrate safe replay. Then state exactly how long a source outage can last before the source's retained change history is insufficient.</p>
        </WorkshopAnswer>
        <p>Related tutorial: <a href="/learn/data-engineering/change-data-capture">snapshot and change-log coordination</a>.</p>
      </DEWorkshop>

      <KeyTakeaways items={[
        'Full load, incremental extraction, and CDC are common relational-table strategies, not a taxonomy for every source or transport. Files, APIs, SaaS connectors, and event streams can need different mechanisms; a pipeline can also combine a baseline snapshot with incremental updates or CDC.',
        'A full load reads a complete result or consistent snapshot and refreshes destination state. It can reconcile rows absent from the source at the snapshot point, but scan cost, source impact, snapshot consistency, destination publish, availability, and history retention must all be designed and measured.',
        'A transactional PostgreSQL TRUNCATE and reload does not expose its uncommitted intermediate table state to ordinary concurrent READ COMMITTED statements; TRUNCATE takes an ACCESS EXCLUSIVE lock. PostgreSQL separately documents an MVCC caveat for transactions whose snapshot predates the truncate. Check lock behavior, isolation, and engine-specific semantics.',
        'Staging and renaming tables is not a universal zero-downtime swap. PostgreSQL dependencies such as views and grants follow relation objects, so renaming a new relation into an old name does not automatically retarget dependencies. Validate the complete replacement schema and use a publish mechanism tested for the target database.',
        'Incremental extraction is correct only when its source cursor/change signal captures the changes required by the contract and the query can use it efficiently. Timestamp ties, late commits, backdated updates, transaction visibility, retries, and checkpoint durability require explicit handling; an overlap only covers bounded lateness.',
        'A query of currently surviving rows cannot discover a hard-deleted row. Use a source tombstone/soft delete, deletion feed, supported CDC delete event, or periodic key/snapshot reconciliation. Each has different freshness, history, source-load, and operational costs.',
        'A created_at cursor is appropriate only for an append-only contract with explicit handling for late inserts; later corrections require a separate change signal or reconciliation. PostgreSQL xmax and ctid are not durable application-level update timestamps. If mutable rows lack a reliable change field, add a maintained version/update signal, expose an audit feed, use CDC, or reconcile.',
        'CDC is asynchronous and captures only the configured scope and change data the source, connector, and permissions expose. PostgreSQL UPDATE/DELETE old values depend on REPLICA IDENTITY; the default primary-key identity does not promise every old column, while REPLICA IDENTITY FULL has trade-offs.',
        'Debezium snapshot modes and defaults are connector-version-specific. A consistent baseline must be coordinated with the change-stream position; an independent table dump and separately sampled LSN are not automatically a matching snapshot.',
        'Source LSN/slot progress, Debezium offsets, Kafka producer records, consumer offsets, and destination commits are distinct recovery points. Test crashes between each step, make sink effects idempotent, and do not assume Kafka transactions make an unrelated destination database atomic.',
        'Replication slots can retain WAL; a configured retention cap can instead cause required WAL to be removed and a slot to become unusable. Monitor slot state, restart position, retained-WAL headroom, WAL generation, and disk capacity using thresholds based on measured workload and recovery objectives—not universal byte or time values.',
        'Schema Registry is an optional, separately configured schema-management component. Its compatibility checks apply to registered schemas and configured serializers/subjects; it does not automatically validate every source DDL change or guarantee that all downstream consumers are safe.',
        'Choose and revisit each table strategy using its source contract, change visibility, consistency, freshness objective, source capacity, total cost, and recovery plan. Validate the design with production-like volume and explicit delete, late-data, outage, replay, and sink-failure tests.',
      ]} />

      <section style={{ marginBottom: 48 }} data-toc-kind="plain">
        <SectionTag text="// Official References" />
        <SectionTitle>Primary Documentation for the Behaviors in This Lesson</SectionTitle>
        <Para>
          These references describe product behavior, not a substitute for checking
          the exact database, connector, managed-service, and library versions used
          in a deployment.
        </Para>
        <ul style={{ color: 'var(--text)', fontSize: 14, lineHeight: 2, paddingLeft: 24 }}>
          <li><a href="https://www.postgresql.org/docs/current/sql-truncate.html">PostgreSQL: TRUNCATE</a> — locking, transaction safety, and the MVCC caveat.</li>
          <li><a href="https://www.postgresql.org/docs/current/logical-replication.html">PostgreSQL: Logical Replication</a> — publications, replica identity, and row-change behavior.</li>
          <li><a href="https://www.postgresql.org/docs/current/view-pg-replication-slots.html">PostgreSQL: pg_replication_slots</a> — slot progress, WAL status, and safe WAL headroom.</li>
          <li><a href="https://debezium.io/documentation/reference/stable/connectors/postgresql.html">Debezium: PostgreSQL Connector</a> — snapshots, logical decoding, connector configuration, and recovery behavior.</li>
          <li><a href="https://debezium.io/documentation/reference/stable/transformations/event-flattening.html">Debezium: Event flattening and tombstones</a> — delete and tombstone handling when configuring the flattening transformation.</li>
          <li><a href="https://debezium.io/documentation/reference/stable/transformations/applying-transformations-selectively.html">Debezium: Selective transformations</a> — applying transformations selectively to records.</li>
          <li><a href="https://debezium.io/documentation/reference/stable/configuration/topic-routing.html">Debezium: Topic Routing</a> — how emitted events are routed to Kafka topics.</li>
          <li><a href="https://docs.confluent.io/platform/current/clients/confluent-kafka-python/html/index.html">Confluent Kafka Python client</a> — synchronous commit return values and per-partition errors.</li>
          <li><a href="https://docs.confluent.io/platform/current/schema-registry/fundamentals/schema-evolution.html">Confluent Schema Registry: Schema Evolution and Compatibility</a> — compatibility modes and their configured scope.</li>
        </ul>
      </section>


      {/* ── Next Module CTA ──────────────────────────────────────────────── */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '24px', marginTop: 40 }}>
        <p style={{ fontSize: 10, color: 'var(--muted)', letterSpacing: '.12em', textTransform: 'uppercase', fontFamily: 'var(--font-mono)', fontWeight: 700, margin: '0 0 10px' }}>
          What comes next
        </p>
        <p style={{ fontSize: 15, color: 'var(--text)', lineHeight: 1.85, margin: '0 0 20px' }}>
          Lesson 27 goes deep on Change Data Capture — log-based, trigger-based, and query-based CDC from the inside, including production gotchas around replication lag, schema changes, and log retention.
        </p>
        <Link href="/learn/data-engineering/change-data-capture" style={{ background: '#00e676', color: '#000', padding: '11px 24px', borderRadius: 7, fontWeight: 700, fontSize: 13, textDecoration: 'none', display: 'inline-block' }}>
          Lesson 27 → Change Data Capture (CDC) — How It Works Under the Hood
        </Link>
      </div>
    </LearnLayout>
  )
}
