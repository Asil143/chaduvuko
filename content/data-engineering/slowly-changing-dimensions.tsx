import type { Metadata } from 'next'
import { LearnLayout } from '@/components/content/LearnLayout'
import Link from 'next/link'
import { Callout } from '@/components/content/Callout'
import { KeyTakeaways } from '@/components/content/KeyTakeaways'
import { DEWorkshop, WorkshopCode, WorkshopAnswer } from '@/components/content/DEWorkshop'

export const metadata: Metadata = {
  title: 'Slowly Changing Dimensions — SCD Types 0–7 | Data Engineering | Chaduvuko',
  description:
    'Learn SCD Types 0–7, point-in-time Type 2 modeling, dbt snapshot behavior, late corrections, implementation trade-offs, and operational tests.',
}

const SectionTag = ({ text }: { text: string }) => (
  <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--muted)', fontFamily: 'var(--font-mono)', marginBottom: 10 }}>{text}</div>
)

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 style={{ fontSize: 'clamp(20px, 2.5vw, 28px)', fontWeight: 900, letterSpacing: '-1px', color: 'var(--text)', marginBottom: 18, fontFamily: 'var(--font-display)', lineHeight: 1.2 }}>{children}</h2>
)

const SubTitle = ({ children }: { children: React.ReactNode }) => (
  <h3 style={{ fontSize: 'clamp(16px, 1.8vw, 20px)', fontWeight: 700, letterSpacing: '-0.3px', color: 'var(--text)', marginBottom: 12, fontFamily: 'var(--font-display)' }}>{children}</h3>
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
            <th key={h.label} style={{ padding: '10px 16px', textAlign: 'left', fontSize: i === 0 ? 10 : 11, fontWeight: 700, letterSpacing: i === 0 ? '.12em' : '.06em', textTransform: 'uppercase', color: h.color ?? 'var(--muted)', fontFamily: 'var(--font-mono)', borderBottom: h.color ? `2px solid ${h.color}` : '1px solid var(--border)', background: h.color ? `${h.color}08` : 'var(--bg2)', minWidth: i === 0 ? 120 : 140 }}>{h.label}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={i} style={{ background: i % 2 === 0 ? 'var(--surface)' : 'var(--bg2)' }}>
            {keys.map((k, ki) => (
              <td key={k} style={{ padding: '10px 16px', color: ki === 0 ? 'var(--muted)' : 'var(--text)', fontSize: ki === 0 ? 11 : 13, fontFamily: ki === 0 ? 'var(--font-mono)' : 'inherit', fontWeight: ki === 0 ? 700 : 400, textTransform: ki === 0 ? 'uppercase' : 'none', letterSpacing: ki === 0 ? '.06em' : 'normal', borderBottom: '1px solid var(--border)', borderLeft: ki > 0 && headers[ki]?.color ? `2px solid ${headers[ki].color}40` : ki > 0 ? '1px solid var(--border)' : 'none', verticalAlign: 'top' }}>{row[k]}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)

export default function SlowlyChangingDimensionsModule() {
  return (
    <LearnLayout
      title="Slowly Changing Dimensions — SCD Types 0–7"
      description="Choose and implement SCD patterns with explicit time semantics, dbt snapshot limits, late-correction handling, and operational tests."
      section="Data Engineering — Lesson 38"
      readTime="60 min"
    >

      {/* ── Part 01 — The Core Problem ────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 01 — The Core Problem" />
        <SectionTitle>The Problem SCD Solves — When Dimension Attributes Change</SectionTitle>

        <Para>
          Dimension tables describe business entities — customers, stores, products,
          employees. These entities are not static. A customer moves from Seattle
          to Austin. A store changes its manager. A product gets recategorised
          from &ldquo;snacks&rdquo; to &ldquo;premium snacks.&rdquo; A salesperson moves from one region
          to another.
        </Para>

        <Para>
          When a dimension attribute changes, you face a design question: what
          should happen to the historical facts that reference the old value? Should
          past orders show the customer&rsquo;s old city or their new city? Should
          historical sales reports show the product in its old category or its
          new one? The answer depends on the business question being answered —
          and &ldquo;slowly changing dimension&rdquo; patterns are the formalised set of answers.
        </Para>

        <HighlightBox>
          <div style={{ fontSize: 14, fontWeight: 800, color: 'var(--text)', fontFamily: 'var(--font-display)', marginBottom: 16 }}>
            SCD type patterns 0–7 — one-line summary each
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12 }}>
            {[
              { type: 'Type 0', color: '#888888', summary: 'Retain original — keep the value designated as original.' },
              { type: 'Type 1', color: '#00e676', summary: 'Overwrite — update in place, no history kept.' },
              { type: 'Type 2', color: '#7b61ff', summary: 'Add row — retained captured versions represent history.' },
              { type: 'Type 3', color: '#f97316', summary: 'Add column — keep one level of history in a separate column.' },
              { type: 'Type 4', color: '#4285f4', summary: 'Mini-dimension — profile attributes are split from the base dimension.' },
              { type: 'Type 5', color: '#06b6d4', summary: 'Type 4 + Type 1 — expose the current mini-dimension profile through an outrigger.' },
              { type: 'Type 6', color: '#ffd700', summary: 'Hybrid (1+2+3) — current and historical in the same row.' },
              { type: 'Type 7', color: '#ff4757', summary: 'Dual keys — retain the Type 2 version key and a durable key for current-state lookup.' },
            ].map((item) => (
              <div key={item.type} style={{ background: 'var(--bg2)', border: `1px solid ${item.color}30`, borderLeft: `3px solid ${item.color}`, borderRadius: 8, padding: '12px 14px' }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: item.color, fontFamily: 'var(--font-mono)', letterSpacing: '.1em', textTransform: 'uppercase', marginBottom: 4 }}>{item.type}</div>
                <div style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 1.5 }}>{item.summary}</div>
              </div>
            ))}
          </div>
        </HighlightBox>

        <Callout type="tip">
          Kimball&rsquo;s numbered techniques include Type 5: a Type 4
          mini-dimension plus a Type 1 current-profile reference (an outrigger)
          on the base dimension. Type numbers describe patterns, not a universal
          maturity ladder or a claim that every warehouse must implement every
          type. Choose according to the required historical and current-state
          questions, the model&rsquo;s grain, and the cost of maintaining the
          chosen representation.
        </Callout>

        <TryThis>
          Pick one dimension attribute you work with regularly and ask: if this
          value changes, should past facts show the old value or the new one?
          Whichever answer you gave is the exact question Part 08&rsquo;s decision
          tree formalizes — keep your answer in mind as you read through
          Types 1 and 2.
        </TryThis>
      </section>

      <Divider />

      {/* ── Part 02 — SCD Type 0 and 1 ───────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 02 — Type 0 and Type 1" />
        <SectionTitle>Type 0 — Fixed, and Type 1 — Overwrite</SectionTitle>

        <SubTitle>SCD Type 0 — Fixed attributes</SubTitle>

        <Para>
          Type 0 retains a value explicitly designated as original or durable;
          later changes do not overwrite that retained value. This is a modeling
          and governance policy, not proof that the source field can never be
          corrected. If a correction is received, retain the original-value
          record only when that is the agreed meaning, and preserve correction
          evidence in an appropriate audit or source-history layer.
        </Para>

        <CodeBox label="Type 0 — examples and the load rule">{`TYPE 0 EXAMPLES:
  customer.original_registration_date  ← first-registration value, by contract
  customer.original_city                ← city recorded at sign-up, if that is the
                                           intended "original" business definition
  store.opening_date                    ← opening date retained as originally recorded
  product.sku_at_launch                 ← launch SKU, if the source may later reuse SKUs
  employee.original_hire_date           ← original hire date, with corrections governed

TYPE 0 RULE: Do not overwrite the designated original value during routine loads.
If the original value itself was erroneous, follow an explicit correction policy;
Type 0 does not make a mistaken source value factually true.`}</CodeBox>

        <CodeBox label="Type 0 — the upsert that omits Type 0 columns, and a verification query">{`-- dbt Silver model for customers:
INSERT INTO silver.customers (customer_id, registration_date, ...)
VALUES (...)
ON CONFLICT (customer_id) DO UPDATE SET
    -- Type 0 columns NOT in the update list:
    -- registration_date = EXCLUDED.registration_date  ← omitted intentionally
    -- Type 1 columns in the update list:
    city    = EXCLUDED.city,
    tier    = EXCLUDED.tier,
    updated_at = EXCLUDED.updated_at
;
-- registration_date is never overwritten even if source sends a different value.

-- Verification needs an independently retained authoritative original value:
SELECT c.customer_id, c.registration_date, b.original_registration_date
FROM silver.customers c
JOIN original_registration_baseline b ON b.customer_id = c.customer_id
WHERE c.registration_date IS DISTINCT FROM b.original_registration_date;
-- Also check baseline completeness and uniqueness; unmatched records need review.`}</CodeBox>

        <Output>{`-- Zero rows means the matched current values agree with the baseline.
-- It cannot prove that no intermediate value was changed and later restored;
-- that requires retained audit history. Include NULLs in the comparison.`}</Output>

        <SubTitle>SCD Type 1 — Overwrite</SubTitle>

        <Para>
          Type 1 overwrites the existing value with the new value. No history
          is preserved — the dimension always shows the current state. Historical
          fact rows that were loaded when the old value was active now show the
          new value when joined to the dimension.
        </Para>

        <CodeBox label="Type 1 — examples and when to use it">{`TYPE 1 EXAMPLES:
  customer.phone_number  ← updated when customer changes phone
  customer.email         ← updated when customer updates email
  store.manager_name     ← current manager (past manager irrelevant to most reports)
  product.description    ← updated when product copy is revised
  store.is_active        ← current operational status

TYPE 1 WHEN TO USE:
  ✓ The old value was genuinely wrong (data correction)
  ✓ History is not needed — reports always want current value
  ✓ The attribute has no analytical significance historically
  ✗ When historical accuracy matters for past events (then use Type 2 instead)`}</CodeBox>

        <CodeBox label="Type 1 — the overwrite upsert, and its effect on historical facts">{`-- Upsert that overwrites changed attributes:
INSERT INTO dim_store
    (store_sk, store_id, store_name, manager_name, is_active, updated_at)
VALUES
    (1, 'ST001', 'FreshCart Midtown', 'Marcus Bennett', TRUE, NOW())
ON CONFLICT (store_id)
DO UPDATE SET
    manager_name = EXCLUDED.manager_name,   -- Type 1: always overwrite
    is_active    = EXCLUDED.is_active,       -- Type 1: always overwrite
    updated_at   = EXCLUDED.updated_at
;

-- EFFECT ON HISTORICAL FACT ROWS:
-- Before update: manager = 'Olivia Brown'.  After update: manager = 'Marcus Bennett'.
-- fct_orders joined to dim_store WHERE store_id = 'ST001': ALL historical orders
-- now show manager_name = 'Marcus Bennett' — even orders placed when Olivia
-- Brown was the manager. This IS the correct behaviour for Type 1 — if you
-- want historical orders to show who the manager was at the time, you need
-- Type 2 instead.`}</CodeBox>

        <Output>{`-- TYPE 1 IN dbt: Silver models use incremental merge with no special SCD
-- logic — all tracked columns are in the merge update set. No valid_from,
-- valid_to, or is_current needed for Type 1.
{{ config(materialized='incremental', unique_key='store_id',
          incremental_strategy='merge') }}`}</Output>
      </section>

      <Divider />

      {/* ── Part 03 — SCD Type 2 ─────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 03 — SCD Type 2 (the most important)" />
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18 }}>
          <div style={{ background: 'rgba(123,97,255,0.12)', border: '2px solid #7b61ff', borderRadius: 10, padding: '6px 14px', fontSize: 13, fontWeight: 900, color: '#7b61ff', fontFamily: 'var(--font-mono)' }}>TYPE 2</div>
          <h2 style={{ fontSize: 'clamp(20px,2.5vw,26px)', fontWeight: 900, letterSpacing: '-1px', color: 'var(--text)', margin: 0, fontFamily: 'var(--font-display)' }}>SCD Type 2 — Version History by Captured State</h2>
        </div>

        <Para>
          Type 2 is a common choice when reports must attribute each fact to the
          dimension state effective at the event time. When a tracked business
          change takes effect, a new version row is inserted and the previous
          version is closed. A version-specific surrogate key can let a fact
          store the selected version at load time; an effective-time lookup is
          another option when that is the chosen model contract. Neither method
          reconstructs history that the source never retained.
        </Para>

        <SubSubTitle>The change mechanics</SubSubTitle>

        <CodeBox label="A customer moves — use a shared, exclusive validity boundary">{`This date-grain example uses half-open intervals: [valid_from, valid_to).
The new version starts on 2026-02-01, so the old version ends at that same
exclusive boundary. Timestamp-grain models should retain timestamp precision
and normalize time zones instead of converting event times to dates.

Initial state — customer 4201938 registered from Seattle:
  customer_sk  customer_id  city      tier    valid_from   valid_to    is_current
  1            4201938      Seattle   silver  2024-01-15   NULL        TRUE

Customer places order 9284751 on 2024-06-10:
  fct_orders: order_sk=..., customer_sk=1, order_amount=380  ← joins to row 1

Customer moves to Austin, updates profile on 2026-02-01:

BEGIN;

-- Step 1: expire the current row at the new version's exclusive start boundary.
UPDATE dim_customer
SET valid_to = DATE '2026-02-01', is_current = FALSE
WHERE customer_id = 4201938 AND is_current = TRUE;

-- Step 2: insert the new version at that same boundary.
INSERT INTO dim_customer
    (customer_sk, customer_id, city, tier, valid_from, valid_to, is_current)
VALUES
    (2, 4201938, 'Austin', 'silver', DATE '2026-02-01', NULL, TRUE);

COMMIT;`}</CodeBox>

        <Output>{`RESULTING TABLE STATE:
customer_sk  customer_id  city     tier    valid_from   valid_to    is_current
1            4201938      Seattle  silver  2024-01-15   2026-02-01  FALSE  ← exclusive end
2            4201938      Austin   silver  2026-02-01   NULL        TRUE   ← current

Customer places order 9284755 on 2026-03-01:
fct_orders: order_sk=..., customer_sk=2, order_amount=460  ← joins to row 2

An event on 2026-02-01 belongs only to the Austin version: the Seattle interval
excludes its valid_to boundary, and the Austin interval includes its valid_from.`}</Output>

        <CodeBox label="Event-time lookup when the fact does not already store the version key">{`-- Use this lookup while assigning the dimension version to a new fact.
-- Once assigned, retaining customer_sk on the fact makes later joins explicit.
-- :name is illustrative named-bind syntax; adapt it to your client.
-- Psycopg 3 uses %(customer_id)s and %(event_date)s for named parameters.
SELECT c.customer_sk
FROM dim_customer AS c
WHERE c.customer_id = :customer_id
  AND :event_date >= c.valid_from
  AND (c.valid_to IS NULL OR :event_date < c.valid_to);

-- A correct interval model returns exactly one row for an in-scope event.
-- Zero matches indicate missing history or an out-of-range event; multiple
-- matches indicate overlapping versions. Do not silently pick one with LIMIT 1.`}</CodeBox>

        <SubSubTitle>Point-in-time queries — the payoff</SubSubTitle>

        <CodeBox label="Three queries that only work correctly because the surrogate key is versioned">{`-- What city was customer 4201938 in when they placed order 9284751 (2024-06-10)?
SELECT c.city FROM fct_orders f
JOIN dim_customer c ON f.customer_sk = c.customer_sk
WHERE f.order_sk = <order_sk_for_9284751>;
-- Returns: 'Seattle' ← correct — the fact stored customer_sk=1 at load time

-- Revenue by customer city, historically accurate:
SELECT c.city, SUM(f.order_amount)
FROM fct_orders f JOIN dim_customer c ON f.customer_sk = c.customer_sk
GROUP BY c.city;
-- order_sk from 2024: joins to customer_sk=1 → Seattle
-- order_sk from 2026: joins to customer_sk=2 → Austin
-- Both cities get credit for orders placed when the customer was there ✓

-- WRONG APPROACH (joining on natural key with is_current):
JOIN dim_customer c ON f.customer_id = c.customer_id AND c.is_current = TRUE
-- This joins ALL orders (including 2024 ones) to the CURRENT version —
-- the 2024 Seattle order now shows 'Austin' — historically wrong ✗`}</CodeBox>

        <SubTitle>Choosing which attributes to track</SubTitle>

        <Para>
          Not every dimension attribute should be Type 2. Applying Type 2 to
          all attributes creates excessive historical versions and makes queries
          complex. The decision rule is simple: does a change in this attribute
          affect the interpretation of historical facts?
        </Para>

        {[
          { attr: 'customer.city', type2: 'Yes', reason: 'Revenue attribution by city requires knowing where the customer was when they ordered. A customer who moved from Seattle to Austin should have their Seattle-period orders counted in Seattle\'s revenue.' },
          { attr: 'customer.tier', type2: 'Yes', reason: 'Customer tier at the time of purchase drives cohort analysis. Was this order placed when they were a silver or gold customer? The answer affects churn and upgrade analysis.' },
          { attr: 'store.manager_name', type2: 'Maybe', reason: 'If the business asks "how did each manager perform during their tenure?" — Type 2. If historical manager accuracy is never needed — Type 1.' },
          { attr: 'customer.phone_number', type2: 'No', reason: 'Contact information — reports never ask "what was the customer\'s phone number when they placed that order?" Type 1 is correct.' },
          { attr: 'product.price', type2: 'Careful', reason: 'Record the actual charged price at the transaction grain. A separately governed list price can also be modeled as a dimension attribute when that is the business question; history and refresh requirements still matter.' },
          { attr: 'store.is_active', type2: 'No', reason: 'Operational flag. Historical orders from a closed store are still valid historical data. Type 1 is fine — the store\'s current active status does not affect the historical analysis.' },
        ].map((row, i) => (
          <div key={i} style={{ display: 'grid', gridTemplateColumns: '1fr auto 2fr', gap: 12, padding: '10px 16px', background: i % 2 === 0 ? 'var(--surface)' : 'var(--bg2)', borderRadius: 6, marginBottom: 4, alignItems: 'start' }}>
            <div style={{ fontSize: 12, fontFamily: 'var(--font-mono)', color: 'var(--text)' }}>{row.attr}</div>
            <div style={{ fontSize: 11, fontWeight: 800, color: row.type2 === 'Yes' ? '#7b61ff' : row.type2 === 'No' ? 'var(--muted)' : '#f97316', fontFamily: 'var(--font-mono)' }}>{row.type2}</div>
            <div style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 1.6 }}>{row.reason}</div>
          </div>
        ))}

        <div style={{ marginTop: 24 }}>
          <SubTitle>Handling multiple changes in one load</SubTitle>
        </div>

        <CodeBox label="Illustrative PostgreSQL loader — explicit source-time and transaction assumptions">{`# PostgreSQL + Psycopg 3; configure the connection with dict_row.
# Inputs are deduplicated source changes, ordered by effective_at per customer
# across batches as well as within a batch. All events are full after-images.
# Serialize writes per customer (or lock keys); route late corrections to a
# history-repair path rather than pretending they are new current changes.
# customer_sk is a database identity, not a hand-built hash.
def load_dim_customer_scd2(source_rows, dest_conn):
    stats = {
        'new': 0,
        'type2_change': 0,
        'type1_change': 0,
        'unchanged': 0,
        'replayed': 0,
    }

    with dest_conn.transaction():
        for row in source_rows:
            customer_id = row['customer_id']
            effective_at = row['effective_at']  # timezone-aware business time
            if effective_at is None:
                raise ValueError('Missing source effective time')
            # A progress row also locks new customers, for which there is no
            # existing dimension row to lock. Bootstrap progress for existing
            # customers from authoritative event history before using this loader.
            dest_conn.execute("""
                INSERT INTO customer_scd_progress (customer_id, last_effective_at)
                VALUES (%s, NULL) ON CONFLICT (customer_id) DO NOTHING
            """, (customer_id,))
            progress = dest_conn.execute("""
                SELECT last_effective_at FROM customer_scd_progress
                WHERE customer_id = %s FOR UPDATE
            """, (customer_id,)).fetchone()
            seen = dest_conn.execute("""
                SELECT 1 FROM processed_scd_events
                WHERE source_system = %s AND source_change_id = %s
            """, (row['source_system'], row['source_change_id'])).fetchone()
            if seen is not None:
                stats['replayed'] += 1
                continue
            existing = dest_conn.execute("""
                SELECT customer_sk, city, tier, phone_masked, email_hashed,
                       valid_from
                FROM dim_customer
                WHERE customer_id = %s AND is_current = TRUE
                FOR UPDATE
            """, (customer_id,)).fetchone()

            last_effective_at = progress['last_effective_at']
            if (existing is None) != (last_effective_at is None):
                raise ValueError('Dimension and event progress need reconciliation')
            if last_effective_at is not None and effective_at <= last_effective_at:
                raise ValueError('Late or same-time event needs history repair')

            if existing is None:
                dest_conn.execute("""
                    INSERT INTO dim_customer
                        (customer_id, city, tier, phone_masked, email_hashed,
                         valid_from, valid_to, is_current)
                    VALUES (%s, %s, %s, %s, %s, %s, NULL, TRUE)
                """, (customer_id, row['city'], row['tier'],
                      row['phone_masked'], row['email_hashed'], effective_at))
                stats['new'] += 1
            else:
                if effective_at <= existing['valid_from']:
                    raise ValueError(
                        'Out-of-order or same-time event needs an explicit '
                        'correction and tie-breaking policy'
                    )

                type2_changed = any(
                    row[column] != existing[column]
                    for column in ('city', 'tier')
                )
                type1_changed = any(
                    row[column] != existing[column]
                    for column in ('phone_masked', 'email_hashed')
                )

                if type1_changed:
                    # Type 1 values apply across all retained versions.
                    dest_conn.execute("""
                        UPDATE dim_customer
                        SET phone_masked = %s, email_hashed = %s
                        WHERE customer_id = %s
                    """, (row['phone_masked'], row['email_hashed'], customer_id))
                    stats['type1_change'] += 1

                if type2_changed:
                    closed = dest_conn.execute("""
                        UPDATE dim_customer
                        SET valid_to = %s, is_current = FALSE
                        WHERE customer_sk = %s AND is_current = TRUE
                    """, (effective_at, existing['customer_sk']))
                    if closed.rowcount != 1:
                        raise RuntimeError('Expected exactly one current version')

                    dest_conn.execute("""
                        INSERT INTO dim_customer
                            (customer_id, city, tier, phone_masked, email_hashed,
                             valid_from, valid_to, is_current)
                        VALUES (%s, %s, %s, %s, %s, %s, NULL, TRUE)
                    """, (customer_id, row['city'], row['tier'],
                          row['phone_masked'], row['email_hashed'], effective_at))
                    stats['type2_change'] += 1
                elif not type1_changed:
                    stats['unchanged'] += 1

            # Advance progress even for Type 1-only and unchanged events.
            dest_conn.execute("""
                UPDATE customer_scd_progress SET last_effective_at = %s
                WHERE customer_id = %s
            """, (effective_at, customer_id))
            # This ledger insert shares the dimension transaction. A retry
            # after commit is skipped; a failed batch rolls back both writes.
            dest_conn.execute("""
                INSERT INTO processed_scd_events (source_system, source_change_id)
                VALUES (%s, %s)
            """, (row['source_system'], row['source_change_id']))

    return stats`}</CodeBox>

        <Para>
          This is an illustrative PostgreSQL/Psycopg 3 batch, not a portable
          warehouse procedure. Its contract requires a mapping row factory,
          timezone-aware <code>effective_at</code>, a unique source change ID,
          complete after-images, ordered changes per customer across all
          batches, a <code>customer_scd_progress</code> table keyed by customer
          ID with nullable <code>last_effective_at TIMESTAMPTZ</code>, a
          <code>processed_scd_events</code>
          ledger with a unique key on <code>(source_system, source_change_id)</code>,
          and one serialized writer per customer. The source must guarantee that
          a change ID always names the same immutable event; otherwise detect
          conflicting reuses before treating them as replay. Batch transactions
          must also handle database deadlocks with a bounded safe retry. Existing dimensions require a
          trusted initial progress value from their complete event history; the
          version start alone is insufficient when later Type 1 or unchanged
          events occurred. This example stops rather than guessing that value.
          A source <code>updated_at</code>
          value is not automatically business-effective time. If the source
          cannot provide event time, record observation time separately and do
          not claim point-in-time business accuracy.
        </Para>

        <CodeBox label="PostgreSQL invariants — one current row and unique version starts">{`-- These constraints catch duplicate current versions and duplicate start times.
CREATE UNIQUE INDEX uq_customer_current
    ON dim_customer (customer_id)
    WHERE is_current = TRUE;

CREATE UNIQUE INDEX uq_customer_version_start
    ON dim_customer (customer_id, valid_from);

ALTER TABLE dim_customer
    ADD CONSTRAINT ck_customer_interval
    CHECK (valid_to IS NULL OR valid_to > valid_from);

-- A partial unique index enforces at most one current row. A CHECK constraint
-- cannot enforce a condition across multiple rows. Interval overlap and gap
-- policy still need separate tests; these indexes do not prove full coverage.`}</CodeBox>
      </section>

      <Divider />

      {/* ── Part 04 — SCD Type 2 in dbt ─────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 04 — Type 2 in dbt" />
        <SectionTitle>SCD Type 2 in dbt — Snapshots</SectionTitle>

        <Para>
          dbt provides first-class support for SCD Type 2 through its snapshot
          feature. A snapshot compares one query result per unique key at each
          run and records changed row states. It does not consume an event stream
          or guarantee that every intermediate source change was observed.
          Snapshot metadata includes <code>dbt_valid_from</code>,
          <code>dbt_valid_to</code>, and <code>dbt_scd_id</code>; dbt does not
          automatically add an <code>is_current</code> column. With the timestamp
          strategy, the configured source <code>updated_at</code> drives version
          timestamps. With the check strategy and no configured
          <code>updated_at</code>, dbt uses the snapshot run time when a change is
          detected. Verify dbt version, adapter, and metadata policy before
          deriving a current-row flag.
        </Para>

        <SubSubTitle>Strategy 1 — timestamp</SubSubTitle>

        <CodeBox label="Legacy SQL-file form using current snapshot config names">{`-- Use when: source table has a reliable updated_at timestamp.
-- SQL-file config blocks are the legacy definition style in dbt v1.9+;
-- new snapshots should use the properties YAML form shown below.

-- snapshots/customers_snapshot.sql
{% snapshot customers_snapshot %}
{{ config(
    database        = 'freshcart_prod',
    schema          = 'snapshots',
    unique_key      = 'customer_id',
    strategy        = 'timestamp',
    updated_at      = 'updated_at',
    hard_deletes    = 'invalidate',      -- dbt v1.9+; adapter support varies
) }}
SELECT customer_id, customer_name, email_hashed, city, state, tier,
       acquisition_channel, registration_date, updated_at
FROM {{ source('silver', 'customers') }}
WHERE is_current = TRUE
{% endsnapshot %}

-- dbt adds these columns automatically:
--   dbt_scd_id       VARCHAR   — unique ID per version (hash of key + dbt_valid_from)
--   dbt_updated_at   TIMESTAMP — strategy/config-dependent update timestamp
--   dbt_valid_from   TIMESTAMP — source updated_at for this timestamp strategy
--   dbt_valid_to     TIMESTAMP — next version boundary; NULL = current by default`}</CodeBox>

        <CodeBox label="Recommended properties YAML form for new dbt v1.9+ snapshots">{`# snapshots/customers_snapshot.yml
snapshots:
  - name: customers_snapshot
    relation: source('silver', 'customers')
    config:
      database: freshcart_prod
      schema: snapshots
      unique_key: customer_id
      strategy: timestamp
      updated_at: updated_at
      hard_deletes: invalidate

# For check strategy, use a separate snapshot definition:
# strategy: check
# check_cols:
#   - city
#   - tier
# If the source contains multiple rows per customer_id, deduplicate it in a
# staging/ephemeral model before snapshotting; unique_key must identify one row.`}</CodeBox>

        <SubSubTitle>Strategy 2 — check</SubSubTitle>

        <CodeBox label="Comparing column values directly, when no reliable timestamp exists">{`{% snapshot customers_snapshot %}
{{ config(
    schema         = 'snapshots',
    unique_key     = 'customer_id',
    strategy       = 'check',
    check_cols     = ['city', 'tier'],   -- ONLY these columns trigger a new version
    -- Changing phone_masked alone does NOT create a new snapshot version.
    -- A separate downstream policy is needed to overwrite it as Type 1.
    hard_deletes   = 'invalidate',      -- dbt v1.9+; verify adapter support
) }}
SELECT * FROM {{ source('silver', 'customers') }}
{% endsnapshot %}`}</CodeBox>

        <Output>{`HOW dbt SNAPSHOT RUNS:
- Reads one current result row per unique_key.
- Timestamp strategy: compares source updated_at with the last snapshotted
  version. That source timestamp supplies the version boundary.
- Check strategy: compares check_cols. With no configured updated_at,
  dbt uses the snapshot run time for dbt_updated_at and dbt_valid_from.
- If a tracked state changed: expires the prior version and inserts the
  observed state. Current dbt_valid_to is NULL by default; a configured
  dbt_valid_to_current value changes that end marker.
- If unchanged: no action.
- hard_deletes='invalidate' closes a missing row when the adapter supports it.
  hard_deletes='new_record' records a deletion state; a delete/reinsert cycle
  between snapshot runs may still be invisible.`}</Output>

        <SubSubTitle>Building dim_customer from the snapshot</SubSubTitle>

        <CodeBox label="models/gold/dims/dim_customer.sql">{`{{ config(materialized='table') }}

WITH snapshot AS (
    SELECT * FROM {{ ref('customers_snapshot') }}
)
SELECT
    {{ dbt_utils.generate_surrogate_key(['customer_id', 'dbt_valid_from']) }}
        AS customer_sk,
    customer_id, customer_name, email_hashed, city,
    CASE
        WHEN state IN ('Texas','Georgia','Florida','Alabama','Tennessee') THEN 'South'
        WHEN state IN ('California','Oregon','Washington') THEN 'West'
        WHEN state IN ('New York','New Jersey','Massachusetts','Pennsylvania','Connecticut') THEN 'Northeast'
        ELSE 'Midwest'
    END AS region,
    tier, acquisition_channel, registration_date,
    dbt_valid_from AS valid_from,
    dbt_valid_to   AS valid_to,
    CASE WHEN dbt_valid_to IS NULL THEN TRUE ELSE FALSE END AS is_current
FROM snapshot
-- This example uses the default NULL end marker. If dbt_valid_to_current is
-- configured to a sentinel, derive is_current using that configured policy.
-- Preserve timestamp precision when facts are timestamp-grain.`}</CodeBox>

        <Output>{`-- RUNNING SNAPSHOTS:
dbt snapshot                          # run all snapshots
dbt snapshot -s customers_snapshot    # run one snapshot

-- Schedule snapshots to meet the dimension's freshness and history-capture
-- requirements, then order downstream models after a successful snapshot.
-- Timestamp and check strategies both see only the state returned at each
-- run. If two changes occur between runs, the intermediate state is missed;
-- use source CDC/audit history when every transition must be retained.`}</Output>

        <SubTitle>Bootstrapping and backfilling Type 2 history safely</SubTitle>

        <Para>
          You are deploying SCD Type 2 on the customers dimension for the first
          time. The dimension currently exists as a Type 1 table with no retained
          change history. Separate three cases: initializing a snapshot from
          current state, building historical versions from a complete event
          source, and migrating an already-managed snapshot table. They have
          different guarantees. dbt snapshots ignore <code>--full-refresh</code>;
          the command runs the snapshot normally and does not drop or recreate
          its history table.
        </Para>

        <CodeBox label="Case A — initialize from current state without inventing earlier history">{`dbt snapshot --select customers_snapshot

-- The first run creates one observed version per unique customer_id.
-- Its start time is source updated_at for timestamp strategy, or the run
-- time for check strategy when updated_at is not configured.
-- This establishes history from the available baseline; it cannot infer
-- changes that occurred before this first observation.

-- Do not use this as a reset command:
dbt snapshot --full-refresh
-- dbt snapshots ignore --full-refresh. It will not drop/recreate the table
-- or erase existing history. Snapshots are history-bearing data.`}</CodeBox>

        <CodeBox label="Case B — build a separate Type 2 projection from complete CDC history">{`-- Illustrative SQL for after-image CDC with an effective timestamp,
-- source sequence, and explicit INSERT/UPDATE/DELETE operations.
-- Resolve duplicate deliveries by source_change_id before this step.
WITH ranked_events AS (
    SELECT source_system, customer_id, source_change_id, source_sequence,
           operation, effective_at, city, tier,
           ROW_NUMBER() OVER (
               PARTITION BY source_system, customer_id, effective_at
               ORDER BY source_sequence DESC, source_change_id DESC
           ) AS same_time_rank
    FROM bronze.customer_cdc
),
one_state_per_effective_time AS (
    SELECT source_system, customer_id, source_change_id, operation,
           effective_at, city, tier
    FROM ranked_events
    WHERE same_time_rank = 1
),
timeline AS (
    SELECT *,
           LEAD(effective_at) OVER (
               PARTITION BY source_system, customer_id
               ORDER BY effective_at
           ) AS valid_to
    FROM one_state_per_effective_time
)
SELECT source_system, customer_id, city, tier,
       effective_at AS valid_from, valid_to,
       (valid_to IS NULL) AS is_current
FROM timeline
WHERE operation IN ('INSERT', 'UPDATE');

-- A delete event closes the preceding interval but is not emitted as an
-- active version. A later insert can begin a new interval. If multiple
-- meaningful changes share one effective timestamp, define a business
-- tie policy; a zero-duration version cannot be represented by this interval.
-- This is a separate model over complete CDC history, not a snapshot query
-- containing duplicate customer_id rows.`}</CodeBox>

        <Para>
          Before cutover, validate event identity, source ordering, effective
          timestamp meaning, delete/reinsert behavior, duplicate timestamps,
          interval boundaries, and fact-to-version coverage. A late correction
          can change several later interval boundaries and may require
          reattributing affected facts. Preserve the raw event ledger and record
          the correction policy; do not manufacture past states from a
          current-state-only table.
        </Para>

        <CodeBox label="Case C — migrate an existing dbt snapshot deliberately">{`# Current dbt v1.9+ snapshot properties use names such as schema,
# database, hard_deletes, dbt_valid_to_current, and snapshot_meta_column_names.
# Older SQL-file configs used target_schema / invalidate_hard_deletes.

# Before adopting new config or changing delete semantics:
# 1. Back up the existing snapshot table and record its current schema.
# 2. Read the current snapshot configuration-migration guide.
# 3. Apply required DDL/config changes in a staging environment.
# 4. Run the snapshot, compare old/new history and deletion behavior,
#    then promote only after downstream as-of tests pass.
# 5. Never assume a config/strategy change migrates the existing table
#    automatically; verify the exact dbt version and adapter.`}</CodeBox>

        <CodeBox label="Monitoring version volume and interval quality">{`-- Inspect high version counts; choose alert limits from observed source
-- behavior and business expectations, not a universal number like 50.
SELECT source_system, customer_id, COUNT(*) AS version_count
FROM dim_customer
GROUP BY source_system, customer_id
ORDER BY version_count DESC
LIMIT 20;

-- For entities whose contract requires continuous valid time, compare each
-- interval's exclusive end with the next start. Intentional retirement/delete
-- gaps need their own expected-state rule.
WITH ordered_versions AS (
    SELECT source_system, customer_id, valid_from, valid_to,
           LEAD(valid_from) OVER (
               PARTITION BY source_system, customer_id
               ORDER BY valid_from
           ) AS next_valid_from
    FROM dim_customer
)
SELECT source_system, customer_id, valid_from, valid_to, next_valid_from
FROM ordered_versions
WHERE next_valid_from IS NOT NULL
  AND (valid_to IS NULL OR valid_to <> next_valid_from);

-- This test checks adjacency only where continuity is part of the contract.
-- Separate tests should detect overlaps and more than one current row.`}</CodeBox>
      </section>

      <Divider />

      {/* ── Part 05 — SCD Type 3 ─────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 05 — SCD Type 3" />
        <SectionTitle>SCD Type 3 — Previous Value in a Separate Column</SectionTitle>

        <Para>
          Type 3 adds a column to store the previous value of a tracked attribute,
          alongside the current value. It captures exactly one change — the current
          value and the immediately preceding value. It sacrifices full history for
          simplicity and the ability to query both current and previous values from
          a single row without any joins.
        </Para>

        <SubSubTitle>Structure and the change operation</SubSubTitle>

        <CodeBox label="Table structure, and updating the row when the customer moves">{`TYPE 3 TABLE STRUCTURE:
  dim_customer:
    customer_sk       BIGINT PRIMARY KEY
    customer_id       BIGINT
    city              VARCHAR(100)         ← CURRENT city
    previous_city     VARCHAR(100)         ← PREVIOUS city (one level back)
    city_changed_at   DATE                 ← when the city last changed
    tier              VARCHAR(20)          ← CURRENT tier
    previous_tier     VARCHAR(20)          ← PREVIOUS tier

INITIAL STATE:
  customer_sk  customer_id  city     previous_city  tier    previous_tier
  1            4201938      Seattle  NULL           silver  NULL

CUSTOMER MOVES TO AUSTIN (2026-02-01):
  UPDATE dim_customer
  SET previous_city   = city,          -- save current → previous
      city            = 'Austin',      -- new current
      city_changed_at = '2026-02-01'
  WHERE customer_id = 4201938;`}</CodeBox>

        <Output>{`RESULTING ROW:
customer_sk  customer_id  city    previous_city  tier    previous_tier
1            4201938      Austin  Seattle        silver  NULL`}</Output>

        <SubSubTitle>What Type 3 enables, and where it breaks down</SubSubTitle>

        <CodeBox label="A query Type 3 enables, and its three structural limitations">{`-- Revenue from customers who recently moved to each city:
SELECT city AS current_city,
    SUM(CASE WHEN f.order_date >= c.city_changed_at THEN f.order_amount ELSE 0 END)
        AS revenue_after_move,
    previous_city AS came_from
FROM fct_orders f JOIN dim_customer c USING (customer_sk)
WHERE c.city_changed_at IS NOT NULL   -- only customers who have moved
GROUP BY 1, 3;

TYPE 3 LIMITATIONS:
  ✗ Only one level of history — if the customer moves again (Austin → New
    York), previous_city becomes Austin and Seattle is LOST.
  ✗ No point-in-time accuracy for fact table joins — all orders always join
    to the same single row, so a 2024 Seattle order and a 2026 Austin order
    both join to the same row.
  ✗ Works only for a two-state trajectory (old → new), not attributes that
    change frequently.`}</CodeBox>

        <SubSubTitle>When Type 3 is genuinely the right choice</SubSubTitle>

        <CodeBox label="The narrow case Type 3 fits well">{`TYPE 3 WHEN TO USE:
  ✓ A simple "compare current vs previous" view is all that's needed
  ✓ The attribute changes at most once or twice in the entity's lifetime
  ✓ Simplicity matters more than full history
  ✓ Common case: sales territory reassignment — salesperson.territory shows
    current + previous territory, answering "how did revenue change after
    the territory reshuffle?"

Type 1: history not needed. Type 2: full point-in-time history needed.
Type 3: somewhere between — often superseded by Type 6 (hybrid).`}</CodeBox>
      </section>

      <Divider />

      {/* ── Part 06 — SCD Types 4, 5 and 6 ────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 06 — Types 4, 5 and 6" />
        <SectionTitle>Mini-Dimensions, Current-Profile Outriggers, and the Type 6 Hybrid</SectionTitle>

        <SubTitle>SCD Type 4 — the mini-dimension</SubTitle>

        <Para>
          Type 4 solves a different problem than Types 1&ndash;3: how to separate
          a selected group of attributes into a mini-dimension. The pattern is
          useful when attributes change at very different rates, and can also
          help when frequently queried attributes in a very large dimension
          warrant a separate profile structure even if they change less often.
          customer.city and customer.tier change rarely — maybe once or twice
          a year. A behavioural attribute like a recalculated risk score or
          engagement tier can change daily. Tracking the fast-changing
          attributes as Type 2 on the main dimension would make dim_customer
          grow a new version row every single day for every customer, even
          though city and tier have not changed in years. Type 4 splits the
          rapidly changing attributes into their own smaller dimension &mdash;
          a <strong>mini-dimension</strong> &mdash; with its own surrogate key,
          referenced directly by the fact table alongside the main dimension.
        </Para>

        <CodeBox label="Type 4 — a mini-dimension for fast-changing attributes, referenced directly by the fact table">{`dim_customer (main dimension — Type 2, changes rarely):
  customer_sk  customer_id  city     tier    valid_from   valid_to    is_current
  1            4201938      Seattle  silver  2024-01-15   2026-02-01  FALSE
  2            4201938      Austin   silver  2026-02-01   NULL        TRUE

dim_customer_profile (MINI-DIMENSION — selected profile attributes):
  profile_sk  risk_score_band  engagement_tier
  501         low              casual
  502         low              engaged
  503         medium           engaged
  504         high             at_risk
  ...         (governed combinations, created or curated as needed)

fct_orders (references BOTH the main dimension AND the mini-dimension):
  order_sk  customer_sk  profile_sk  order_amount  order_date
  100       1            502         380.00        2024-06-10
  101       2            504         460.00        2026-03-01

WHY BANDING MAKES THIS WORK:
  risk_score and engagement_tier are BANDED into a small number of buckets
  (low/medium/high, casual/engaged/at_risk) rather than stored as raw,
  continuously changing values. Deliberate bands can keep the mini-dimension
  manageable, but do not assume every possible combination is valid or must be
  pre-populated; define and test the allowed profile domain. Each fact row
  records the profile_sk selected under the agreed event-time policy. The
  mini-dimension can be a stable lookup of profile combinations without its own
  validity interval; if profile definitions themselves change and that history
  matters, version or otherwise govern those definitions separately.

WHEN TYPE 4 IS USEFUL:
  ✓ A dimension mixes slow-changing attributes (city, tier) with rapidly
    changing ones (behavioural scores, computed segments)
  ✓ The selected profile attributes have a manageable, governed domain
  ✓ Tracking the fast attributes as Type 2 on the main dimension would
    bloat it with version rows that have nothing to do with city or tier
  ✓ A frequently queried profile deserves an independent structure in a
    very large base dimension, even if it is not highly volatile

LIMITATION: every query that needs both slow and fast attributes requires
a second join (to the mini-dimension). Choosing the bands is itself a
design decision — too coarse loses signal, too fine defeats the point of
keeping the mini-dimension small. Do not band a continuous measure unless the
business accepts the information loss and the band boundaries are governed.`}</CodeBox>

        <SubTitle>SCD Type 5 — Type 4 plus a current-profile outrigger</SubTitle>

        <Para>
          Type 5 extends Type 4 when consumers need both the profile recorded
          with each fact and the customer&rsquo;s currently assigned profile.
          The fact retains its Type 4 <code>profile_sk</code> for
          event-time analysis. The base dimension also stores a
          <code>current_profile_sk</code> pointing to the mini-dimension, and
          the pipeline overwrites that Type 1 reference when the customer&rsquo;s
          current profile changes. A presentation view can expose the base
          dimension and current-profile attributes together as an outrigger.
        </Para>

        <CodeBox label="Type 5 — retain event-time profile on facts and current profile on the base dimension">{`dim_customer_profile (profile combinations):
  profile_sk  risk_score_band  engagement_tier
  502         low              engaged
  504         high             at_risk

dim_customer (Type 2 history plus a Type 1 current-profile reference):
  customer_sk  customer_id  city     current_profile_sk  valid_from   valid_to    is_current
  1            4201938      Seattle  504                 2024-01-15   2026-02-01  FALSE
  2            4201938      Austin   504                 2026-02-01   NULL        TRUE

fct_orders (Type 4 event-time profile key remains unchanged):
  order_sk  customer_sk  profile_sk  order_date
  100       1            502         2024-06-10
  101       2            504         2026-03-01

-- Historical profile when the order occurred:
SELECT p.risk_score_band, p.engagement_tier, COUNT(*) AS orders
FROM fct_orders f
JOIN dim_customer_profile p ON f.profile_sk = p.profile_sk
GROUP BY p.risk_score_band, p.engagement_tier;

-- Current profile alongside the customer's dimension attributes:
SELECT c.customer_id, c.city, current_profile.engagement_tier
FROM dim_customer c
JOIN dim_customer_profile current_profile
  ON c.current_profile_sk = current_profile.profile_sk
WHERE c.is_current = TRUE;

-- When the customer's current profile changes, update current_profile_sk on
-- every retained base-dimension version if the Type 1 policy promises one
-- consistent current-profile value from any version row. Facts keep profile_sk.`}</CodeBox>

        <Para>
          Type 5 does not replace Type 4&rsquo;s event-time profile key. It adds
          a current-profile path through the base dimension, avoiding a
          fact-table join for questions about the current profile. Compared
          with Type 6, it points to a mini-dimension row rather than copying
          each current profile attribute into every base-dimension row.
          Updating the Type 1 reference across historical base rows and
          publishing clearly named current-profile attributes are part of the
          pattern, not optional cosmetic details.
        </Para>

        <SubTitle>SCD Type 6 — the hybrid (Type 1 + Type 2 + Type 3)</SubTitle>

        <Para>
          Type 6 combines Types 1, 2, and 3 in a single row. It preserves full
          historical accuracy (Type 2) while also making the current value of
          a tracked attribute available in every row (Type 1 overwrite) and
          storing the previous value in a separate column (Type 3). The result
          is a dimension that supports both historical analysis and simple
          current-state queries without joins to the current row.
        </Para>

        <CodeBox label="Type 6 structure — current_city lives in every row, city stays version-specific">{`-- Half-open validity intervals: valid_to is exclusive.
dim_customer (Type 6 — history + current value in every row):
  customer_sk      BIGINT PK      ← unique per version (surrogate)
  customer_id      BIGINT         ← natural key
  city             VARCHAR        ← city AS OF THIS VERSION (historical accuracy)
  current_city     VARCHAR        ← current city for all versions (Type 1 overwrite)
  previous_city    VARCHAR        ← previous city (Type 3)
  valid_from       DATE           ← when this version became active
  valid_to         DATE           ← when this version expired (NULL = current)
  is_current       BOOLEAN

TABLE STATE (customer moved Seattle → Austin):
  customer_sk  customer_id  city     current_city  valid_from   valid_to    is_current
  1            4201938      Seattle  Austin        2024-01-15   2026-02-01  FALSE
  2            4201938      Austin   Austin        2026-02-01   NULL        TRUE

NOTE: current_city = 'Austin' in BOTH rows, even the historical row.
      city = 'Seattle' in the historical row (point-in-time accurate).`}</CodeBox>

        <CodeBox label="Type 6 — both query shapes from a single fact-to-dimension join">{`-- Historical revenue by city (point-in-time accurate):
SELECT c.city AS historical_city, SUM(f.order_amount)
FROM fct_orders f JOIN dim_customer c ON f.customer_sk = c.customer_sk
GROUP BY c.city;
-- Uses c.city (version-specific) ← historically correct ✓

-- Current revenue by city (where customers ARE TODAY):
SELECT c.current_city, SUM(f.order_amount)
FROM fct_orders f JOIN dim_customer c ON f.customer_sk = c.customer_sk
GROUP BY c.current_city;
-- Uses c.current_city ← all orders attributed to Austin (where customer is now) ✓
-- No is_current=TRUE filter needed — current_city is in every row.
-- Both queries from ONE join — this is Type 6's key advantage over Type 2 alone.`}</CodeBox>

        <CodeBox label="Type 6 update procedure — Type 1 overwrite across all rows, then Type 2 expire+insert">{`-- Step 1: update current_city in ALL existing rows for this customer:
UPDATE dim_customer
SET current_city = 'Austin'    -- Type 1 overwrite on all versions
WHERE customer_id = 4201938;

-- Step 2: expire the current row at the new version's exclusive boundary.
UPDATE dim_customer
SET valid_to = '2026-02-01', is_current = FALSE
WHERE customer_id = 4201938 AND is_current = TRUE;

INSERT INTO dim_customer
    (customer_sk, customer_id, city, current_city, valid_from, valid_to, is_current)
VALUES (2, 4201938, 'Austin', 'Austin', '2026-02-01', NULL, TRUE);

-- Run the dimension updates in one transaction and serialize writes per
-- customer. The unique-current-row constraint shown in Part 03 is a guard,
-- not a replacement for transactional and concurrency control.

-- dbt snapshots produce Type 2 history. A downstream model can derive Type 6
-- current attributes, but the all-version Type 1 update is a separate policy
-- and transformation; snapshots do not create it automatically.`}</CodeBox>
      </section>

      <Divider />

      {/* ── Part 07 — SCD Type 7 ─────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 07 — SCD Type 7" />
        <SectionTitle>SCD Type 7 — Dual Keys Without Routine Fact Rewrites</SectionTitle>

        <Para>
          Type 7 solves the same problem as Type 6 — enabling both historical
          and current-state queries — but uses dual fact foreign keys rather
          than overwriting current attributes into every Type 2 row. The
          dimension carries a <strong>durable key</strong> that identifies the
          governed entity across its versions, while the Type 2 surrogate key
          identifies one version. A fact stores the version key for
          point-in-time analysis and the durable key for a current-row lookup.
          Ordinary attribute changes do not require rewriting old facts.
          Entity merges/splits, identity corrections, or erroneous fact
          assignments can still require a governed restatement; “durable” is
          an identity policy, not a guarantee that business identity never
          changes.
        </Para>

        <SubSubTitle>Structure — a pure Type 2 dimension with a durable key, dual keys in the fact</SubSubTitle>

        <CodeBox label="dim_customer stays pure Type 2 plus one durable key column; fct_orders stores both keys once, at load time">{`        dim_customer (Type 2 versions + a durable key copied onto each version):
  customer_sk  customer_durable_key  customer_id  city     tier    valid_from   valid_to    is_current
          1            DK-4201938            4201938      Seattle  silver  2024-01-15   2026-02-01  FALSE
  2            DK-4201938            4201938      Austin   silver  2026-02-01   NULL        TRUE

          customer_durable_key: identical across versions under the identity policy.
          Define how merges, splits, source-key reuse, and identity corrections are
          handled; do not assume a source natural key is globally unique or immutable.

        fct_orders (dual keys assigned under the fact-load policy):
  order_sk  history_customer_sk  customer_durable_key  order_amount  order_date
  100       1                    DK-4201938             380.00       2024-06-10
  101       2                    DK-4201938             460.00       2026-03-01

  history_customer_sk:   the version key selected for the order's event time
  customer_durable_key:  the entity key used for current-state analysis`}</CodeBox>

        <CodeBox label="Two query paths — routine attribute changes need no fact rewrite">{`-- Historical revenue by city (point-in-time accurate):
SELECT c.city, SUM(f.order_amount) FROM fct_orders f
JOIN dim_customer c ON f.history_customer_sk = c.customer_sk
GROUP BY c.city;
-- Order 100 → SK=1 → 'Seattle'. Order 101 → SK=2 → 'Austin' ✓

-- Current revenue by city (where customers are TODAY):
SELECT c.city, SUM(f.order_amount) FROM fct_orders f
JOIN dim_customer c
  ON f.customer_durable_key = c.customer_durable_key
 AND c.is_current = TRUE
GROUP BY c.city;
-- Both orders' durable key resolves, via is_current, to the SAME current
-- row (SK=2, Austin) — "revenue from customers now in Austin" ✓
-- A routine city/profile change does not rewrite fct_orders. The current
-- answer comes from filtering the dimension at query time. Identity merges,
-- splits, and corrections remain separate governed restatement cases.`}</CodeBox>

        <Output>{`TYPE 7'S ADVANTAGE OVER TYPE 6: routine dimension changes do not require
rewriting old fact rows. The fact keeps the version key selected for event-time
analysis and the durable key used to reach the current dimension row. Type 6,
by contrast, overwrites current attributes on existing dimension versions.

THE TRADE-OFF, STATED PRECISELY:
  Type 6: one join, no is_current filter needed, but the DIMENSION requires
    a write across all of a customer's rows on every change.
  Type 7: two joins for the two query shapes (one filtered on is_current),
    while routine attribute changes avoid a FACT TABLE rewrite. Identity
    corrections and late fact corrections may still require restatement.

Choose between Type 6 and Type 7 by measuring query patterns, write/refresh
cost, identity governance, and operational complexity. Neither is universally
simpler or faster; an extra join can be a reasonable trade when it avoids
maintaining duplicated current attributes.`}</Output>
      </section>

      <Divider />

      {/* ── Part 08 — Comparison and Decision ────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 08 — Complete Comparison and Decision Framework" />
        <SectionTitle>Choosing the Right SCD Type — The Decision Framework</SectionTitle>

        <CompareTable
          headers={[
            { label: 'SCD Type' },
            { label: 'History preserved', color: '#00e676' },
            { label: 'Point-in-time joins', color: '#7b61ff' },
            { label: 'Current-state queries', color: '#f97316' },
            { label: 'Complexity', color: '#4285f4' },
            { label: 'Best for', color: '#facc15' },
          ]}
          keys={['type', 'history', 'pit', 'current', 'complexity', 'best']}
          rows={[
            { type: 'Type 0 (Retain Original)', history: 'Original value retained by policy', pit: 'Depends on the retained attribute', current: '✓ Simple', complexity: 'Low', best: 'Attributes explicitly defined as original or durable' },
            { type: 'Type 1 (Overwrite)', history: '✗ No history', pit: '✗ No — joins always to current', current: '✓ Simple — one row', complexity: 'Low', best: 'Corrections, contact info, flags where history irrelevant' },
            { type: 'Type 2 (Add Row)', history: 'Retained captured versions', pit: '✓ Yes — via version key or time-range lookup', current: 'Current-row lookup or separate current view', complexity: 'Medium', best: 'Attributes needing event-time values, such as city or tier' },
            { type: 'Type 3 (Add Column)', history: '✓ Bounded previous value', pit: '✗ No — one row, no version control', current: '✓ Current column', complexity: 'Low–Medium', best: 'A defined current-versus-previous reporting question' },
            { type: 'Type 4 (Mini-Dimension)', history: 'Profile history via the fact key if retained', pit: '✓ Via profile_sk stored on the fact row', current: 'Requires a current entity-to-profile mapping', complexity: 'Medium', best: 'Separating selected profile attributes from the base dimension' },
            { type: 'Type 5 (Type 4 + Type 1)', history: 'Type 4 fact profile plus current profile reference', pit: '✓ Via the fact profile_sk', current: '✓ Via current-profile outrigger', complexity: 'Medium–High', best: 'Current profile attributes must be available from the base dimension' },
            { type: 'Type 6 (1+2+3)', history: 'Retained Type 2 versions', pit: '✓ Via city column', current: '✓ Via current_city column (no filter)', complexity: 'High', best: 'Consumers frequently need both event-time and current attributes' },
            { type: 'Type 7 (Dual Keys)', history: 'Retained Type 2 versions', pit: '✓ Via Type 2 version key', current: '✓ Via durable key + current-row join', complexity: 'High', best: 'Both views are needed without copying current attributes to every version' },
          ]}
        />

        <SubSubTitle>The decision tree</SubSubTitle>

        <CodeBox label="Choose the history contract before choosing a numbered pattern">{`First: is this a correction to a value that was never true, or a real
business state that changed? Record the correction/valid-time policy.

No change should overwrite the designated original value?
  Yes → Type 0 (retain original under an explicit policy)

Does the business need historical values for prior facts?
  No → Type 1 (overwrite; document that historical reports may change)
  Yes → How much history is required?
    Current plus one previous value only → Type 3
    Full point-in-time history → Type 2 as the base pattern

Does a selected profile need a separate fact-time key?
  Yes → Type 4 mini-dimension
    Also expose the current profile from the base dimension?
      Yes → Type 5 (Type 4 + Type 1 current-profile outrigger)

Do consumers need both event-time and current attributes?
  Current attributes copied into each retained dimension version → Type 6
  Dual fact keys, with a durable entity key for current-row lookup → Type 7

These patterns solve different query and maintenance needs. A model may use
different policies for different attributes; type numbers are not a ranking.`}</CodeBox>

        <Output>{`PRACTICAL GUIDANCE — design questions, not prevalence percentages:
  Type 2 is a common starting pattern when point-in-time attribution matters.
  Type 1 is appropriate when history is not needed or a governed correction
    intentionally changes prior reporting.
  Type 3 fits a narrow current-versus-previous requirement.
  Types 4 and 5 separate profile history from the base dimension and can
    expose both event-time and current profile views.
  Types 6 and 7 add current-state analysis to Type 2 history with different
    write, key-management, and query trade-offs.
  No universal 80/15/5 split or Type 7 adoption rate is supported here.

ILLUSTRATIVE FRESHCART EXAMPLES (fictional teaching data; policies vary):
  customer.city: Type 2 if revenue must use city effective at order time
  customer.tier: Type 2 if historical cohort analysis needs tier at purchase
  customer.phone_masked: Type 1 only if no approved history use requires it
  customer.original_registration_date: Type 0 if the original value is retained
  store.manager_name: Type 1 or 2 according to manager-performance reporting
  transaction price: record the charged amount on the fact; a current/list
    price may also be a dimension attribute when that separate question matters`}</Output>
      </section>

      <Divider />

      {/* ── Misconceptions ────────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="myth">
        <SectionTag text="// Misconceptions" />
        <SectionTitle>Five Misconceptions About Slowly Changing Dimensions</SectionTitle>

        {[
          {
            wrong: '"Type 2 is strictly the safer default — apply it to every dimension attribute"',
            right: 'Choose history per attribute and documented consumer need. Type 2 adds useful point-in-time context only when that history is required; applying it to every field can add storage, processing and query complexity. Do not assume phone, status or manager history is irrelevant—confirm privacy, audit and analytical requirements before selecting Type 1 or Type 2.',
          },
          {
            wrong: '"Joining a fact table to a dimension\'s natural key with an is_current filter is basically the same as joining on the surrogate key"',
            right: 'A current-row filter answers a current-state question; it does not select the version that was effective when each historical fact occurred. For historical attribution, use the version-specific key already stored on the fact or a half-open event-time range lookup, and verify that each fact matches exactly one version.',
          },
          {
            wrong: '"A dbt snapshot with strategy=\'timestamp\' is always the safer, more accurate choice over strategy=\'check\'"',
            right: 'This lesson\'s Error Library shows the opposite happening in production: when a Silver pipeline sets updated_at=NOW() on every upsert regardless of whether values actually changed, the timestamp strategy creates a new version on every single run. The check strategy, comparing actual column values, is what catches this correctly.',
          },
          {
            wrong: '"Once a customer\'s row is expired in a Type 2 dimension, the historical row is basically frozen and never touched again"',
            right: 'Part 06\'s Type 6 update procedure is a direct counterexample — the current_city column is deliberately overwritten on ALL rows, including already-expired historical ones, precisely so that "where is this customer now?" can be answered without a separate lookup.',
          },
          {
            wrong: '"If a value was wrong for months before anyone noticed, the fix is always a Type 2 correction so the wrong period is preserved"',
            right: 'Interview Prep Q4 draws the actual distinction that matters: a genuine data-entry error (the value was NEVER really true) calls for a Type 1 correction that overwrites history, while a real historical business state (the value WAS true for a period, then legitimately changed) calls for Type 2 — conflating the two produces either lost-but-real history or preserved-but-fictional history.',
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
        <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 12, fontFamily: 'var(--font-mono)' }}>
          💼 What This Looks Like at Work
        </div>
        <SectionTitle>Discovering That a Key Dimension Was Never Type 2 — The Revenue Attribution Fix</SectionTitle>

        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: '24px 28px', marginBottom: 24 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--accent)', background: 'rgba(0,230,118,0.1)', border: '1px solid rgba(0,230,118,0.2)', borderRadius: 6, padding: '4px 10px', fontFamily: 'var(--font-mono)', display: 'inline-block', marginBottom: 20, letterSpacing: '.1em', textTransform: 'uppercase' }}>
            Fictional teaching scenario — FreshCart · City revenue attribution is wrong
          </div>

          <Para>
            The growth team presents a report showing Austin revenue growing
            50% in Q1 2026. The Seattle team disputes the numbers — several
            major customers they know personally appear to be attributed to
            Austin. You are asked to investigate.
          </Para>

          <SubSubTitle>Step 1-2 — checking the dimension, then Bronze CDC history</SubSubTitle>

          <CodeBox label="Confirming the dimension has no version history">{`SELECT customer_id, city, valid_from, valid_to, is_current
FROM dim_customer
WHERE customer_id IN (4201938, 4201939, 4201940, 4201941)
ORDER BY customer_id;`}</CodeBox>

          <Output>{`-- Returns only ONE row per customer:
4201938  Austin  2024-01-15  NULL  TRUE
4201939  Austin  2024-03-02  NULL  TRUE

-- Only one row per customer — no version history. is_current=TRUE for all
-- (only one version exists). valid_from = registration date (no Type 2
-- tracking). dim_customer was built with Type 1 (overwrite) — not Type 2.`}</Output>

          <CodeBox label="Cross-checking against Bronze CDC to find the real history">{`SELECT customer_id, city, updated_at, _change_type
FROM bronze.customers_cdc
WHERE customer_id = 4201938
ORDER BY updated_at;`}</CodeBox>

          <Output>{`4201938  Seattle  2024-01-15  insert  ← registered in Seattle
4201938  Austin   2026-02-01  update  ← moved to Austin

Confirmed: customer 4201938 was in Seattle until 2026-02-01. dim_customer
overwrote 'Seattle' with 'Austin' (Type 1). ALL historical orders from
2024 and 2025 now show city = 'Austin' — this is why Austin revenue looks
inflated and Seattle looks deflated.`}</Output>

          <SubSubTitle>Step 3 — estimating the impact, and the migration plan</SubSubTitle>

          <CodeBox label="Estimating misattribution for the one verified customer">{`SELECT c.city AS wrong_city, DATE_PART('year', f.order_date) AS year,
    COUNT(*) AS affected_orders, SUM(f.order_amount) AS misattributed_revenue
FROM fct_orders f
JOIN dim_customer c ON f.customer_sk = c.customer_sk
WHERE f.customer_id = 4201938
  AND f.order_date >= DATE '2024-01-15'
  AND f.order_date < DATE '2026-02-01'
  AND c.city = 'Austin'  -- current Type 1 attribution
  AND EXISTS (
      SELECT 1 FROM bronze.customers_cdc cdc
      WHERE cdc.customer_id = f.customer_id
        AND cdc.city = 'Seattle' AND cdc._change_type = 'insert'
  )
GROUP BY 1, 2;`}</CodeBox>

          <Output>{`MODELED OUTPUT FOR THIS FICTIONAL DATASET:
For this modeled customer: 18,234 orders and $1.47 million attributed to
Austin instead of Seattle, summed across the illustrated years.
These values are assumptions for the exercise, not measurements from a real
company or a claim about industry incidence.
This estimate assumes the inspected customer has exactly the verified city
timeline shown above; generalizing to other customers requires their own
validated event-time intervals. EXISTS prevents duplicate CDC rows from
multiplying orders, but does not itself establish a complete timeline.

MIGRATION PLAN:
1. Validate that Bronze contains complete, ordered change events and an
   effective-time field whose meaning matches the reporting policy.
2. Build a separate Type 2 interval model from CDC history; do not point a
   dbt snapshot at multiple event rows with the same customer_id.
3. Rebuild dim_customer with version rows and half-open intervals.
4. Reload fct_orders — assign customer_sk using the event-time interval join.
5. Rebuild Gold revenue models.
6. Reconcile row counts, interval matches, totals, and downstream reports.

An actual delivery estimate depends on source history completeness, data
volume, warehouse, downstream models, rollback needs, and validation scope.

PREVENTION:
  If the source exposes a complete CDC/change log, preserve it and derive
  historical intervals from its ordered events.
  A dbt snapshot on a mutable current-state table can capture observed states;
  choose its schedule from the freshness/history SLA. It cannot guarantee
  every intermediate change between runs.`}</Output>

          <Para>
            This fictional case illustrates a recurring failure mode: a
            dimension uses Type 1 even though a report needs event-time
            attribution. Before selecting a pattern, ask whether historical
            facts must reflect the value effective when each event occurred.
            The proposed repair depends on complete, trustworthy source history;
            preserving Bronze CDC is useful only when the captured events and
            their timestamps are sufficient for the required business timeline.
          </Para>
        </div>
      </section>

      <Divider />

      {/* ── Part 10 — Interview Prep ─────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="prep">
        <SectionTag text="// Part 10 — Interview Prep" />
        <SectionTitle>7 Interview Questions — With Complete Answers</SectionTitle>

        {[
          {
            q: 'Q1. What is a Slowly Changing Dimension? Explain Type 1 and Type 2 and when you would use each.',
            a: `A Slowly Changing Dimension (SCD) describes how to handle changes to dimension attributes over time. Business entities — customers, stores, products — change their attributes periodically. When a customer moves cities, a store changes managers, or a product is recategorised, the question is: what should happen to the historical fact rows that joined to the old attribute value?

Type 1 overwrites the existing value with the new value. No history is preserved in that dimension attribute, so historical reports that group or filter by it can change. Use Type 1 when the business explicitly does not need that history, or when a governed correction changes a value that was never true. Contact information may be a Type 1 candidate when no approved historical use requires it and privacy/retention policies permit the stored value. Record corrections separately when auditability is required.

Type 2 adds a row for each retained version. In a half-open interval model, the prior row's valid_to equals the next row's valid_from and is exclusive. That boundary should represent the business-effective time when it is known; an observation or load timestamp is not automatically the same thing. A version-specific surrogate key can be stored on each fact at load time, or the dimension version can be selected by an effective-time range lookup. The chosen contract must make each in-scope event match exactly one version.

Use Type 2 when historical accuracy matters for analysis. If the business asks "how much revenue came from customers in Seattle?" — they mean Seattle at the time of the order, not their current city. A customer who moved from Seattle to Austin should have their Seattle-period orders counted in Seattle. Type 2 enables this. Type 1 would reassign all their historical orders to Austin as soon as they moved.

The practical rule: if a business analyst would be confused by historical numbers changing when an attribute changes, ask whether point-in-time attribution is required. If only current state matters, Type 1 may be simpler; if a correction or legal/audit requirement is involved, first define how that history is preserved.`,
          },
          {
            q: 'Q2. How does dbt implement SCD Type 2 with snapshots? What are the two strategies and when would you choose each?',
            a: `dbt snapshots implement Type 2-style history by comparing the rows returned by a source query across runs. The query must return one row per configured unique_key. A snapshot records observed states; it is not a CDC stream and does not guarantee that every intermediate source event will be captured. dbt adds metadata such as dbt_valid_from, dbt_valid_to, dbt_scd_id, and dbt_updated_at. It does not automatically create an is_current column; derive one using the configured current-end-marker policy.

The timestamp strategy uses a reliable source updated_at value to detect changes and, by default, to set version timestamps. Use it when that field changes reliably with source updates and its meaning is appropriate for the history contract. A timestamp still cannot reveal multiple changes that occurred between snapshot runs.

The check strategy compares specified check_cols. If no updated_at is configured, dbt uses the snapshot run time for detected changes; if updated_at is configured, it can supply the timestamp. Choose check when the source lacks a reliable timestamp or when the tracked column set is intentional. Unlisted changes do not create a new version.

In dbt v1.9+, new snapshot definitions can use properties YAML and the current schema/database and hard_deletes configs. The hard_deletes options are adapter-dependent; the current dbt docs list PostgreSQL, BigQuery, Snowflake, and Redshift support. Verify the deployed dbt version and adapter. Schedule the snapshot to meet the freshness and observed-history SLA, and order downstream models after a successful run.

dbt snapshots ignore --full-refresh; that flag does not drop or recreate the history table. For existing snapshots, follow the configuration-migration guide, back up the relation, make schema/config changes carefully, and test the resulting history before promotion.`,
          },
          {
            q: 'Q3. What is SCD Type 6 and how does it differ from Type 2? When would you use it?',
            a: `SCD Type 6 is a hybrid of Types 1, 2, and 3. It preserves full historical accuracy like Type 2 (multiple version rows with valid_from/valid_to), but also stores the current value of tracked attributes in every row — including historical rows — as a separate column.

In Type 2, a query for "revenue by city where customers are currently" requires filtering dim_customer WHERE is_current = TRUE and joining only current rows. Historical orders cannot show what city their customer is in today without a separate lookup. In Type 6, a current_city column is maintained in all rows via Type 1 overwrite — when a customer changes city, current_city is updated to the new city in every row (past and current versions). The city column still contains the historically accurate value for each version.

This enables two different queries from the same fact-to-dimension join without needing separate lookups. Using city gives historically accurate attribution — a Seattle-period order shows Seattle. Using current_city gives current-state attribution — the same Seattle-period order shows Austin (where the customer is now). Both are useful for different analytical questions.

Use Type 6 when you genuinely need both historical and current-state city queries with equal frequency and you want to serve both from a single join. The trade-off is complexity: updating current_city across all version rows when a customer changes city is an additional operation, and the column is denormalised in the dimension table.

One design keeps Type 2 and obtains the current profile through a current-row lookup or separate current dimension. Type 6 is appropriate when both historical and current attributes are frequently needed from a single fact-to-dimension join and the team accepts maintaining current attributes across retained versions. The decision depends on workload, governance, and update cost rather than a universal team preference.`,
          },
          {
            q: 'Q4. A product was miscategorised as "beverages" for 6 months before the error was discovered. It should have been "snacks" all along. How should you handle this in the dimension?',
            a: `This is a data correction scenario, and the answer depends on the business interpretation of the error.

First, establish whether this is a genuine correction (the category was always wrong — a data entry error) or a legitimate historical state (the product really was categorised as beverages, but the categorisation policy changed). This distinction determines the SCD type.

If it is a genuine correction — someone typed "beverages" when they meant "snacks" and the product was always intended to be in snacks — then use Type 1 (overwrite). Correct the dimension table: UPDATE dim_product SET category = 'snacks' WHERE product_id = ... The historical period of incorrect categorisation does not represent a real business state. All historical reports showing this product in "beverages" were wrong. After the Type 1 fix, all reports will correctly show it in "snacks," which reflects what was always true. This is the appropriate response for a data correction.

If, however, the categorisation was a legitimate business decision for 6 months (the product was considered a beverage, then reclassified), it depends on whether historical accuracy matters. If historical revenue reports by category need to show the product in "beverages" for that 6-month period and "snacks" thereafter, use Type 2. The expired row preserves the "beverages" classification for the historical period, and the new row shows "snacks" going forward. Analysts can then accurately see that "beverages" revenue included this product until the reclassification date.

If the decision is Type 1 (correction), determine whether an audit log or retained Bronze source preserves the original input and correction evidence. A layer name alone does not guarantee immutable retention. A dbt run also does not necessarily rebuild or overwrite every downstream table: select the required full-refresh, incremental correction, or targeted backfill strategy, then reconcile aggregates and notify report consumers when previously published figures change.`,
          },
          {
            q: 'Q5. What are the risks of running a dbt snapshot too infrequently? What operational problems does this cause?',
            a: `A snapshot schedule trades freshness and observed-state detail against run cost. Neither strategy can recover source states that were overwritten between runs.

First, intermediate states can be lost. A customer changes city from Seattle to Austin on Monday and then to New York on Wednesday. If a snapshot runs only on Sunday, it can observe Seattle followed by New York; it cannot infer the Austin interval. Facts from that interval cannot be attributed to Austin from the snapshot alone. Use a complete source CDC/audit stream when every transition matters.

Second, timestamp meaning must be explicit. With dbt's timestamp strategy, dbt_valid_from is based on the configured source updated_at by default, not universally on snapshot invocation time. With check strategy and no configured updated_at, the detected version uses the snapshot run time. If updated_at represents pipeline observation rather than business-effective time, it cannot establish the earlier business boundary. Keep effective_at and observed_at separately when both timelines matter.

Third, downstream analysis can be stale until the next successful snapshot and dependent model run. Define the freshness target with consumers and schedule accordingly; no universal 15- or 30-minute interval fits every source, adapter, or workload.

The remedy is to match the tool to the requirement: use snapshots for observed changes in mutable tables, a trustworthy source timestamp for the intended timeline, and CDC/audit history for complete transitions. Test the resulting half-open intervals and event-to-version matches; frequency alone does not repair missing event history.`,
          },
          {
            q: 'Q6. How do Types 4 and 5 differ, and how do you choose between them?',
            a: `Type 4 separates selected, rapidly changing profile attributes into a mini-dimension. A fact can retain the mini-dimension surrogate key that represents the profile at event time, while a separate base dimension continues to describe the durable entity. This supports historical analysis of the profile without creating a new base-dimension row for every profile change.

Type 5 builds on Type 4 by also exposing a reference to the current profile from the base dimension. The fact's mini-dimension key answers what the profile was for that event; the base dimension's current-profile reference supports questions about the entity's profile now. That current reference is maintained as Type 1 state, so it must be updated when the current profile changes.

Choose Type 4 when profile history and event-time profile attribution are needed, but current-profile access can be handled separately. Choose Type 5 when consumers also need current-profile attributes through the base dimension and that convenience justifies maintaining the outrigger reference. In both designs, define the mini-dimension's attribute combinations, unknown/default handling, and key assignment; do not assume every possible combination must be pre-populated.`,
          },
          {
            q: 'Q7. How should you handle a late-arriving correction to a Type 2 attribute?',
            a: `First distinguish the business-effective time from the time the warehouse learned about the change. A correction may say that a real attribute change became effective last week, even though the source or pipeline reported it today. Store both timestamps when the distinction is important; one valid_from column cannot honestly represent both timelines.

If complete source history is available, reconstruct the affected half-open intervals from the authoritative events, then repair the dimension versions and any fact surrogate keys or event-time joins that depend on those intervals. Check that intervals do not overlap, that adjacent boundaries are consistent, and that each in-scope fact matches exactly one version. Re-run dependent aggregates and document whether previously published results changed.

If only the latest state is available, the missing historical state cannot be recovered by a dbt snapshot or by guessing a date. Record the limitation, follow the correction and audit policy, and avoid fabricating a historical interval. For regulatory or audit requirements that distinguish what was true from what the warehouse knew at the time, model both valid time and recorded/system time (a bitemporal design) rather than overwriting the evidence.`,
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
            q: 'Joining a fact table to a Type 2 dimension using the natural key plus an is_current filter, instead of the surrogate key',
            a: 'A current-row filter is suitable for a current-state query, not historical attribution. For an event-time answer, join through the version key stored on the fact or use a tested half-open time-range lookup; do not silently choose the current version for every past event.',
          },
          {
            q: 'Applying Type 2 to every dimension attribute "to be safe"',
            a: 'Choose per attribute after checking consumer, audit, privacy, and retention requirements. Type 2 can add storage and processing cost, but a phone number or status may still require history for a valid business or compliance question; do not label fields as Type 1 without confirming the contract.',
          },
          {
            q: 'Deploying a dbt snapshot without checking whether the source updated_at column is trustworthy',
            a: 'If a source refreshes updated_at on no-op writes, timestamp snapshots can record versions even though the business attributes did not change. Check strategy can compare a declared set of columns, but it deliberately ignores unlisted fields and cannot recover intermediate states. Verify timestamp semantics and the intended tracked-column set before choosing.',
          },
          {
            q: 'Running a dbt snapshot at the same cadence as the dbt run that consumes it',
            a: 'A snapshot only observes source states when it runs, so it can miss intermediate states that were overwritten between runs. Timestamp strategy uses its configured source updated_at by default; check strategy without updated_at uses the snapshot run time for detected changes. Choose cadence from freshness needs, and use CDC or source audit history when every transition matters.',
          },
          {
            q: 'Treating a Type 6 dimension\'s current_city column as write-once instead of updating it across all existing rows on every change',
            a: 'Type 6 current-profile attributes are maintained across retained historical versions so those rows can support current-state analysis. If the update misses old versions, current_city becomes stale there; that is distinct from having duplicate rows marked is_current. Use a transaction and separately enforce at most one current version where the schema has that flag.',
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
            error: `Revenue by city looks wrong — customers who moved cities have ALL their historical orders attributed to their new city, not the city they were in when they placed the order`,
            cause: 'The customer dimension was built with SCD Type 1 (overwrite), or the reporting query resolves historical facts through the current natural-key row. A Type 1 update changes the attribute on that one row, so old facts can now appear under the new city. A version-specific surrogate key only preserves history if it identifies an immutable dimension version.',
            fix: 'First establish whether retained CDC or another authoritative history source contains the complete changes and their effective timestamps. If it does, reconstruct Type 2 intervals, validate event-time matches, correct affected fact keys or joins, and rebuild dependent aggregates. A dbt snapshot of today\'s Silver state does not recreate changes from before it began observing them. If history is incomplete, document that limitation rather than inventing prior versions.',
          },
          {
            error: `dbt snapshot creates a new version row every run — dim_customer has hundreds of version rows per customer despite no real changes`,
            cause: 'The snapshot uses strategy="timestamp", but the source pipeline refreshes updated_at on every upsert, including no-op writes. dbt therefore observes a newer timestamp and records another version even though the business attributes did not change.',
            fix: 'Make updated_at represent a real source change, or use strategy="check" with an intentional check_cols list such as city and tier when those are the only attributes whose changes matter. Check strategy ignores unlisted fields, so document that contract and test both real changes and no-op refreshes. Neither strategy recovers multiple overwritten source states between snapshot runs.',
          },
          {
            error: `Point-in-time join returns NULL for customer_sk — some fact rows have no matching dimension row even though the customer exists`,
            cause: 'The fact timestamp is outside every known dimension interval, or the interval join has incorrect boundary semantics. Inclusive BETWEEN can match two adjacent versions at their shared boundary. A snapshot deployed after source changes also cannot supply missing pre-deployment history by itself.',
            fix: 'Use a half-open predicate: f.order_date >= c.valid_from AND (c.valid_to IS NULL OR f.order_date < c.valid_to). Backfill from authoritative history only when it contains the required events and effective times; do not substitute registration_date unless it is known to be the valid start. Quarantine or explicitly map unmatched facts to an Unknown member under a documented policy, and expose the unmatched count as a data-quality failure rather than silently hiding it.',
          },
          {
            error: `Changing a snapshot's detection strategy changes what future source changes are observed`,
            cause: 'Timestamp and check strategies have different change-detection contracts. Switching them does not recreate source states that were missed under the previous strategy, and a changed configuration should not be assumed to rewrite prior history into a new meaning.',
            fix: 'Review the dbt version-specific snapshot migration guidance and preserve a backup of the existing relation. Test the proposed configuration on a copy, compare old and new version boundaries, and plan downstream model updates before deployment. Use a new snapshot identity only when the migration design requires it, and do not manually copy rows without validating metadata and uniqueness.',
          },
          {
            error: `Type 6 dimension update procedure creates duplicate current rows — two rows have is_current = TRUE for the same customer after a city change`,
            cause: 'A non-atomic or non-idempotent Type 2 write may expire one current version and insert another without protecting against partial failure or duplicate retries. A stale current_city value on old rows is a separate Type 6 maintenance defect; it does not itself create duplicate is_current rows.',
            fix: 'Perform the Type 6 update atomically: maintain current-profile attributes across the intended retained versions, expire the prior current version, insert the new version, and commit only when all steps succeed. Make retry behavior safe and enforce one current row with a database-supported partial unique index, such as CREATE UNIQUE INDEX uq_customer_current ON dim_customer(customer_id) WHERE is_current = TRUE in PostgreSQL. A CHECK constraint alone cannot enforce a cross-row uniqueness rule.',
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

      <DEWorkshop title="Join a fact to the version valid when it happened"
        objective="Use non-overlapping half-open validity intervals and handle boundary events without duplicate matches."
        prerequisites="Dimensional modeling, joins and event timestamps.">
        <p>A customer moves from Chennai to Hyderabad at 12:00. An order exactly at 12:00 should match one version. If both intervals include the boundary, the join produces two rows. If neither includes it, the order loses its dimension.</p>
        <WorkshopCode language="python" expectedOutput={"order_at_11=Chennai\norder_at_12=Hyderabad"}>{`versions = [
    {"city": "Chennai", "valid_from": 0, "valid_to": 12},
    {"city": "Hyderabad", "valid_from": 12, "valid_to": 24},
]
for order_hour in [11, 12]:
    matches = [v for v in versions if v["valid_from"] <= order_hour < v["valid_to"]]
    assert len(matches) == 1
    print(f"order_at_{order_hour}={matches[0]['city']}")`}</WorkshopCode>
        <p>Now a correction arrives at 14:00 saying the move took effect at 10:00. Keep those timestamps distinct and repair the business-valid boundary:</p>
        <WorkshopCode language="python" expectedOutput={"before_correction_order_at_11=Chennai\nafter_correction_order_at_11=Hyderabad\ncorrection_valid_from=10\ncorrection_observed_at=14"}>{`as_observed = [
    {"city": "Chennai", "valid_from": 0, "valid_to": 12},
    {"city": "Hyderabad", "valid_from": 12, "valid_to": 24},
]
correction = {"valid_from": 10, "observed_at": 14}
corrected = [
    {"city": "Chennai", "valid_from": 0, "valid_to": correction["valid_from"]},
    {"city": "Hyderabad", "valid_from": correction["valid_from"], "valid_to": 24},
]

def city_at(rows, hour):
    matches = [v for v in rows if v["valid_from"] <= hour < v["valid_to"]]
    assert len(matches) == 1
    return matches[0]["city"]

print(f"before_correction_order_at_11={city_at(as_observed, 11)}")
print(f"after_correction_order_at_11={city_at(corrected, 11)}")
print(f"correction_valid_from={correction['valid_from']}")
print(f"correction_observed_at={correction['observed_at']}")`}</WorkshopCode>
        <p>The historical order at 11:00 changes from Chennai to Hyderabad after the valid-time repair. Preserve observation/recorded time separately if users must also ask what the warehouse knew before 14:00; this example demonstrates valid-time reattribution, not a complete bitemporal storage design. Use the same timezone and precision for fact time and validity bounds. A NULL end can represent an open-ended version when the join handles it explicitly. Test that intervals do not overlap and that at most one current version exists per entity.</p>
        <h3>Practice: the move is reported tomorrow</h3>
        <p>The source tells you tomorrow that the move actually took effect at 10:00 today. Decide whether valid_from means business-effective time or the time the platform first observed the change. What happens to orders from 10:00 to 12:00?</p>
        <WorkshopAnswer>
          <p>If the model tracks business validity, split or repair the intervals and reattribute affected facts according to policy. If it tracks observation time, do not silently pretend the earlier state was known. For both questions retain effective time and recorded time separately. A polling snapshot cannot reconstruct changes that happened and disappeared between polls unless the source supplies history.</p>
          <p>Completion evidence: tests for exact-boundary joins, overlapping versions, late facts, deleted entities and out-of-order corrections. Do not fabricate historical versions when bootstrapping a Type 2 dimension from a current-state-only source.</p>
        </WorkshopAnswer>
        <p>Further tutorial: <a href="/learn/dbt">dbt snapshots and tests</a>; compare source-effective timestamps with snapshot observation semantics.</p>
      </DEWorkshop>

      <section style={{ marginBottom: 64 }} data-toc-kind="plain">
        <SectionTag text="// Primary References" />
        <SectionTitle>Primary References and Further Reading</SectionTitle>
        <Para>
          Use the dimensional-modeling references for the numbered SCD techniques
          and the dbt, PostgreSQL, and Psycopg documentation for implementation
          behavior. Adapter support and configuration can change, so verify the
          linked product documentation against the version deployed in your
          environment.
        </Para>
        <ul style={{ color: 'var(--muted)', fontSize: 14, lineHeight: 1.9, paddingLeft: 24 }}>
          <li>
            <a href="https://www.kimballgroup.com/2008/08/slowly-changing-dimensions/" target="_blank" rel="noreferrer">
              Kimball Group — Slowly Changing Dimensions
            </a>
            {' '}— foundational discussion of Types 1, 2, and 3.
          </li>
          <li>
            <a href="https://www.kimballgroup.com/2013/02/design-tip-152-slowly-changing-dimension-types-0-4-5-6-7/" target="_blank" rel="noreferrer">
              Kimball Group — Design Tip #152: SCD Types 0, 4, 5, 6, and 7
            </a>
            {' '}— original-value retention, mini-dimensions, current-profile outriggers, current attributes, and dual keys.
          </li>
          <li>
            <a href="https://docs.getdbt.com/docs/build/snapshots" target="_blank" rel="noreferrer">
              dbt Developer Hub — Add snapshots to your DAG
            </a>
            {' '}— timestamp/check strategies, observed-state limitations, and snapshot configuration.
          </li>
          <li>
            <a href="https://docs.getdbt.com/reference/resource-configs/hard-deletes" target="_blank" rel="noreferrer">
              dbt Developer Hub — hard_deletes
            </a>
            {' '}— supported adapters, deletion options, and migration considerations.
          </li>
          <li>
            <a href="https://docs.getdbt.com/reference/commands/snapshot" target="_blank" rel="noreferrer">
              dbt Developer Hub — snapshot command
            </a>
            {' '}— scheduling, captured states, and full-refresh behavior.
          </li>
          <li>
            <a href="https://www.postgresql.org/docs/current/indexes-partial.html" target="_blank" rel="noreferrer">
              PostgreSQL Documentation — Partial Indexes
            </a>
            {' '}— unique partial indexes for enforcing one current row.
          </li>
          <li>
            <a href="https://www.psycopg.org/psycopg3/docs/basic/transactions.html" target="_blank" rel="noreferrer">
              Psycopg 3 Documentation — Transactions Management
            </a>
            {' '}— transaction context managers and commit/rollback behavior.
          </li>
        </ul>
      </section>

      <KeyTakeaways items={[
        'SCD patterns answer the question: when a dimension attribute changes, what should happen to the facts and reports that use the old value? Decide per attribute and consumer whether the requirement is current state, event-time history, original-value retention, correction auditability, or a combination. A type number is a design technique, not a guarantee that source history exists.',
        'Type 0 retains an explicitly designated original value under a policy. Type 1 overwrites a value and does not preserve its history in that attribute. Type 2 adds a version row for each captured state. Type 3 stores a bounded previous value in another column. Type 4 separates selected profile attributes into a mini-dimension. Type 5 adds a Type 1 current-profile outrigger to Type 4. Type 6 combines Type 1 current attributes with Type 2 version history. Type 7 exposes dual fact keys for Type 2 version-time and durable-entity current-state analysis.',
        'Type 2 captures history only to the extent that its source, loader, retention policy, and correction process provide it. Expire the prior version and insert a new version within an atomic, concurrency-safe operation. Use a consistent boundary convention, such as valid_from inclusive and valid_to exclusive; the new version boundary should mean business-effective time when that is the model contract, not automatically the date the row was loaded.',
        'Correct Type 2 attribution with either a version-specific surrogate key stored on the fact or a validated half-open time-range lookup. A current-row filter is appropriate for a current-state question, not for re-attributing every historical fact. Test exact-boundary events, missing intervals, overlaps, out-of-order changes, and zero-or-one version matches.',
        'dbt snapshots compare the current result of a source query across runs and record observed changes; they are not a CDC stream and cannot reconstruct overwritten intermediate states. Timestamp strategy relies on a meaningful configured updated_at. Check strategy compares only its configured check_cols; without updated_at, detected versions use snapshot run time. Derive current state according to dbt_valid_to_current and adapter/version configuration rather than assuming an is_current column exists.',
        'Do not choose Type 2 for every attribute automatically, and do not assume contact, status, or manager history is irrelevant. Ask which historical reports, audit controls, privacy rules, retention limits, and correction workflows apply. A Type 1 choice is a deliberate statement that the modeled attribute will not answer historical questions from that dimension row.',
        'Type 3 adds a previous-value column alongside a current value and therefore represents bounded history, commonly one preceding value. It may suit a narrow current-versus-previous question, but it is not a substitute for a full event-time timeline when repeated changes or fact attribution matter.',
        'Type 4 puts profile combinations in a separate mini-dimension and can store its profile key on facts for event-time analysis. Type 5 additionally lets the base dimension point to the current profile. Define unknown/default behavior and the profile-combination keying process; avoid assuming that every theoretical attribute combination must be pre-populated.',
        'Type 6 keeps historically valid Type 2 attributes while propagating selected current-state attributes to all retained versions. The current attributes must be maintained on old and new rows; stale values on old versions undermine current-state reporting. This denormalization has write and governance costs and should answer a real query need.',
        'Snapshot cadence is a freshness and observation policy, not a universal number. Choose it based on the consumer SLA, source change rate, adapter capacity, and cost. A timestamp snapshot can use source updated_at for version timestamps; a check snapshot without updated_at uses run time for detected changes. Neither strategy can restore transitions that occurred and disappeared between runs.',
        'Late-arriving corrections require distinguishing business-effective time from warehouse-recorded time. Reconstruct and repair intervals or affected facts only from authoritative history. If both what was true and what the warehouse knew at the time matter, model valid time and recorded/system time separately; never invent a missing prior state from a current-only source.',
        'A Type 1 dimension can misattribute historical analysis when the business question requires event-time context. If a complete retained CDC or audit trail exists, it may support a Type 2 reconstruction and fact reattribution; a dbt snapshot started today does not backfill old transitions. Preserve source change evidence according to explicit privacy, retention, and governance requirements.',
      ]} />


      {/* ── Next Module CTA ──────────────────────────────────────────────── */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '24px', marginTop: 40 }}>
        <p style={{ fontSize: 10, color: 'var(--muted)', letterSpacing: '.12em', textTransform: 'uppercase', fontFamily: 'var(--font-mono)', fontWeight: 700, margin: '0 0 10px' }}>
          What comes next
        </p>
        <p style={{ fontSize: 15, color: 'var(--text)', lineHeight: 1.85, margin: '0 0 20px' }}>
          Lesson 39 covers Data Vault 2.0 — hubs, links, and satellites from first principles, hash keys, parallel loading patterns, and when Data Vault beats dimensional modelling for enterprise integration.
        </p>
        <Link href="/learn/data-engineering/data-vault" style={{ background: '#00e676', color: '#000', padding: '11px 24px', borderRadius: 7, fontWeight: 700, fontSize: 13, textDecoration: 'none', display: 'inline-block' }}>
          Lesson 39 → Data Vault 2.0 — Hubs, Links and Satellites
        </Link>
      </div>
    </LearnLayout>
  )
}
