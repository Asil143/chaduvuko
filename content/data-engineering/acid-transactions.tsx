import type { Metadata } from 'next'
import { LearnLayout } from '@/components/content/LearnLayout'
import Link from 'next/link'
import { Callout } from '@/components/content/Callout'
import { KeyTakeaways } from '@/components/content/KeyTakeaways'
import { DEWorkshop, WorkshopCode, WorkshopAnswer } from '@/components/content/DEWorkshop'

export const metadata: Metadata = {
  title: 'ACID Properties and Transactions — Data Engineering | Chaduvuko',
  description:
    'Why ACID exists, what each property means at the implementation level, what actually happens when a transaction fails halfway, and why every data engineer must understand this deeply.',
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

// ── Page ────────────────────────────────────────────────────────────────────

export default function ACIDTransactionsModule() {
  return (
    <LearnLayout
      title="ACID Properties and Transactions"
      description="Why ACID exists, what each property means, and what happens when it breaks."
      section="Data Engineering — Lesson 13"
      readTime="50 min"
    >

      {/* ── Part 01 — The Problem ACID Solves ────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 01 — The Problem" />
        <SectionTitle>The Problem ACID Was Invented to Solve</SectionTitle>

        <Para>
          Imagine a bank transfer. Emily sends $5,000 to Marcus. Two things must happen:
          subtract $5,000 from Emily's account, add $5,000 to Marcus's account. Simple.
          Now imagine the server crashes after the subtraction but before the addition.
          Emily's account is $5,000 lighter. Marcus's account shows nothing. The money
          has vanished.
        </Para>

        <Para>
          Or consider a different failure: while the bank transfer is being processed,
          another query reads both account balances at the exact moment between the
          subtraction and the addition. It sees Emily's balance already reduced but
          Marcus's not yet increased. It calculates total money in the system as $5,000
          less than the actual total. It is seeing a reality that never truly existed.
        </Para>

        <Para>
          These examples illustrate real risks when related operations lack an
          appropriate transaction boundary or isolation level. ACID describes four
          properties of transactional systems; their scope and guarantees depend on
          the database, configuration, workload and failure being considered.
          Understanding those boundaries helps engineers design reliable pipelines.
        </Para>

        <HighlightBox>
          <div style={{
            fontSize: 14, fontWeight: 800, color: 'var(--text)',
            fontFamily: 'var(--font-display)', marginBottom: 16, letterSpacing: '-0.3px',
          }}>
            The four problems ACID solves
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>
            {[
              { problem: 'Partial update', solution: 'Atomicity — all or nothing', color: '#00e676' },
              { problem: 'Constraint violation after update', solution: 'Consistency — valid before and after', color: '#7b61ff' },
              { problem: 'Concurrent anomalies', solution: 'Isolation — guarantees depend on level', color: '#f97316' },
              { problem: 'Losing committed data on crash', solution: 'Durability — committed data survives', color: '#4285f4' },
            ].map((item) => (
              <div key={item.problem} style={{
                borderLeft: `3px solid ${item.color}`, paddingLeft: 14,
              }}>
                <div style={{
                  fontSize: 11, fontWeight: 700, color: '#ff4757',
                  fontFamily: 'var(--font-mono)', marginBottom: 4,
                }}>Problem: {item.problem}</div>
                <div style={{
                  fontSize: 12, fontWeight: 700, color: item.color,
                  fontFamily: 'var(--font-mono)', letterSpacing: '.06em',
                }}>→ {item.solution}</div>
              </div>
            ))}
          </div>
        </HighlightBox>
      </section>

      <Divider />

      {/* ── Part 02 — Atomicity ───────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 02 — A: Atomicity" />
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 18 }}>
          <div style={{
            width: 44, height: 44, borderRadius: 10, flexShrink: 0,
            background: 'rgba(0,230,118,0.12)', border: '2px solid #00e676',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 20, fontWeight: 900, color: '#00e676',
            fontFamily: 'var(--font-display)',
          }}>A</div>
          <h2 style={{
            fontSize: 'clamp(20px, 2.5vw, 26px)', fontWeight: 900,
            letterSpacing: '-1px', color: '#00e676', margin: 0,
            fontFamily: 'var(--font-display)',
          }}>Atomicity — All or Nothing</h2>
        </div>

        <Para>
          Atomicity is the guarantee that a transaction — which may contain dozens
          of individual operations — is treated as a commit or rollback unit. Either
          the intended transactional changes are committed together, or the
          transaction's transactional database changes are rolled
          back. Other committed transactions can still change the database, and
          external API calls or nontransactional operations are outside this boundary.
          A successful statement alone does not mean the transaction has committed.
        </Para>

        <Para>
          The word "atomic" comes from the Greek word for indivisible. An atomic
          transaction's committed changes are applied as a unit. What another
          transaction can observe still depends on the database and isolation level;
          atomicity should not be confused with a guarantee of serial execution.
        </Para>

        <SubTitle>How atomicity works internally</SubTitle>

        <Para>
          Atomicity is implemented using the Write-Ahead Log (WAL) we covered in
          Lesson 09, together with transaction status and MVCC. In PostgreSQL, WAL
          describing a change must reach durable storage before its modified data
          page is written to storage; the page may already be modified in memory.
          With synchronous commit and reliable storage, commit WAL is flushed before
          success is acknowledged. Recovery replays necessary WAL and transaction
          status determines visibility; it is not simply an application-level undo
          of every data-page write. Asynchronous commit has different guarantees.
        </Para>

        <CodeBox label="Atomicity — what happens at each failure point">{`BANK TRANSFER TRANSACTION:
  BEGIN;
    UPDATE accounts SET balance = balance - 5000 WHERE account_id = 'A001'; -- Step 1
    UPDATE accounts SET balance = balance + 5000 WHERE account_id = 'B001'; -- Step 2
  COMMIT;

SCENARIO 1: Server crashes AFTER step 1, BEFORE step 2
  WAL contains: Step 1 operation, NO commit record
  On restart: transaction has no durable commit → its changes are not visible
  Result: A001 balance unchanged, B001 balance unchanged
  Money is NOT lost. ✓

SCENARIO 2: Server crashes AFTER commit WAL is durably flushed
  WAL contains the required change and COMMIT records
  On restart: database replays WAL as needed for recovery
  Result: A001 reduced by 5000, B001 increased by 5000
  Transaction is fully applied. ✓

SCENARIO 3: Step 2 fails due to a constraint violation
  (e.g. B001 account has been frozen and cannot receive funds)
  PostgreSQL marks the transaction aborted; application issues ROLLBACK
  Result: A001 balance unchanged (step 1 reversed)
  Error returned to application: transaction failed. ✓
  No partial state. ✓

WITHOUT ATOMICITY (naive implementation):
  Step 1 executes and modifies A001 directly
  Step 2 fails for any reason
  Result: A001 reduced, B001 unchanged — balances are inconsistent
  This is why atomicity is not optional for financial systems.`}</CodeBox>

        <Para>
          Atomicity alone does not establish that the transfer is correct. An UPDATE
          that matches no account can succeed without an error, and a valid commit
          can still apply the wrong amount or repeat a prior request. Validate the
          amount and account identities, check affected-row counts, enforce the
          applicable balance rules under concurrency, and use a stable transfer
          request key. Roll back when a required check fails. If the connection
          fails during COMMIT, reconcile the outcome before attempting the transfer again.
        </Para>

        <SubTitle>Atomicity in data pipelines</SubTitle>

        <Para>
          Atomicity in data pipelines means: either the entire batch of rows
          is written or none of them are. If your pipeline writes 100,000 rows
          in a transaction and fails on row 73,241, the entire batch is rolled
          back. The next run must use a deliberate replay and checkpoint policy.
          This only applies if all writes actually share that transaction and
          errors are handled by rolling it back.
        </Para>

        <Para>
          <strong>Idempotency</strong> is a separate requirement: repeating a committed operation
          must not apply its effect twice. Atomicity prevents partial commits, but a retry after
          a successful commit whose acknowledgement was lost still needs a stable request key
          and a deliberate merge or replacement policy.
        </Para>

        <SubSubTitle>An atomic batch write using a connection context and error propagation</SubSubTitle>
        <CodeBox label="Atomic batch write in a data pipeline">{`# Python pipeline — atomic batch insert using a transaction
import psycopg2

def load_orders_batch(orders: list[dict], conn) -> None:
    """Load one batch using an idle, non-autocommit connection."""
    if conn.autocommit or conn.get_transaction_status() != psycopg2.extensions.TRANSACTION_STATUS_IDLE:
        raise ValueError("An idle, non-autocommit connection is required")
    try:
        # The connection context commits on success and rolls back on error.
        with conn:
            with conn.cursor() as cur:
                for order in orders:
                    cur.execute(
                        """INSERT INTO silver.orders
                           (order_id, customer_id, amount, status, created_at)
                           VALUES (%s, %s, %s, %s, %s)
                           ON CONFLICT (order_id) DO UPDATE
                           SET status = EXCLUDED.status,
                               updated_at = NOW()""",
                        (order['id'], order['customer_id'],
                         order['amount'], order['status'], order['created_at'])
                    )

        print(f"Successfully committed {len(orders)} orders")
    except Exception as e:
        print(f"Batch failed or commit outcome is unknown: {e}")
        raise  # let the orchestrator reconcile and retry safely`}</CodeBox>
        <Output>{`Without the transaction:
  With autocommit per statement, rows 1–73,240 may already be committed
  Next run re-inserts rows 1–73,240 → duplicates
  With ON CONFLICT this is handled, but messy

With the transaction:
  If row 73,241 fails before commit, earlier rows in the batch roll back
  If commit acknowledgement is lost, the commit outcome can be unknown.
  Reconcile before retrying; guard against stale source versions in the upsert.`}</Output>

        <TryThis>
          Find a batch-writing pipeline you maintain and check whether its writes are
          wrapped in an explicit transaction. If not, work out concretely what a
          failure at row 50,000 of 100,000 would leave behind in the target table —
          and whether the next run would handle that state correctly.
        </TryThis>
      </section>

      <Divider />

      {/* ── Part 03 — Consistency ─────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 03 — C: Consistency" />
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 18 }}>
          <div style={{
            width: 44, height: 44, borderRadius: 10, flexShrink: 0,
            background: 'rgba(123,97,255,0.12)', border: '2px solid #7b61ff',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 20, fontWeight: 900, color: '#7b61ff',
            fontFamily: 'var(--font-display)',
          }}>C</div>
          <h2 style={{
            fontSize: 'clamp(20px, 2.5vw, 26px)', fontWeight: 900,
            letterSpacing: '-1px', color: '#7b61ff', margin: 0,
            fontFamily: 'var(--font-display)',
          }}>Consistency — Valid Before and After</h2>
        </div>

        <Para>
          Consistency is the guarantee that a transaction takes the database from
          one valid state to another valid state. Every constraint, rule, and
          invariant that the system actually enforces must hold at the applicable
          check or commit boundary. Constraint enforcement, deferred checks and
          error behavior depend on the database; atomicity alone does not prove
          that a business invariant was specified correctly.
        </Para>

        <Para>
          Consistency is the only ACID property that is partly the application's
          responsibility. PostgreSQL enforces supported constraints such as foreign
          keys, CHECK, NOT NULL and UNIQUE, subject to their rules and timing.
          Business rules also need an appropriate application or database enforcement
          design, including protection against concurrent races.
        </Para>

        <SubTitle>What consistency means in practice</SubTitle>

        <SubSubTitle>Examples of constraints enforced by PostgreSQL</SubSubTitle>
        <CodeBox label="Database-enforced consistency — checked on every transaction">{`Examples of enforced PostgreSQL schema constraints:
  NOT NULL:    customer_id cannot be NULL
  UNIQUE:      order_id cannot repeat
  FOREIGN KEY: customer_id must exist in customers table
  CHECK:       order_amount must be > 0
               status must be in ('placed','confirmed','delivered','cancelled')

Example: trying to insert an order with amount = -100
  INSERT INTO orders (order_id, customer_id, amount, status)
  VALUES (9284751, 4201938, -100.00, 'placed');

  → ERROR: new row violates check constraint "chk_order_amount"
  → Transaction aborted. No partial state. ✓`}</CodeBox>

        <SubSubTitle>Business rules need an explicit enforcement design</SubSubTitle>
        <CodeBox label="Business consistency — application and database responsibilities">{`Business rules requiring a deliberate enforcement design:
  "A delivered order cannot be cancelled"
  "A customer cannot have more than 5 active orders simultaneously"
  "An order amount cannot exceed the customer's credit limit"
  "Delivery time cannot be set before the order was placed"

Some rules can be expressed using CHECK constraints, triggers, conditional
updates or transactional logic. Others require application checks. A separate
read followed by a write can race; choose suitable locks or isolation.

Example of a consistency violation the DB cannot catch:
  -- Order was already 'delivered' at 8:14 PM
  -- At 8:45 PM, a bug in the status service sends 'cancelled'
  UPDATE orders SET status = 'cancelled'
  WHERE order_id = 9284751;
  → DB allows this (no constraint prevents it)
  → But it violates a business rule: you cannot cancel a delivered order
  → A conditional UPDATE or locked transactional check can enforce the rule
    when all writers follow the same design; check the affected row count.`}</CodeBox>
        <Output>{`This is why data quality checks in pipelines matter: the database
enforces supported, enabled constraints; the application and database
must jointly enforce the remaining business rules without race conditions.`}</Output>

        <SubTitle>Consistency and data pipelines</SubTitle>

        <Para>
          For data engineers, consistency means your pipeline must leave the
          data in a valid state after every run. This includes not just database
          constraints but business-level invariants: row counts that match expected
          volumes, referential completeness (every order_id in order_items has
          a corresponding row in orders), and value distributions within expected
          ranges. Data quality tests in dbt can detect violations after a test runs;
          they do not automatically prevent a bad write or ensure all business rules.
        </Para>
      </section>

      <Divider />

      {/* ── Part 04 — Isolation ───────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 04 — I: Isolation" />
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 18 }}>
          <div style={{
            width: 44, height: 44, borderRadius: 10, flexShrink: 0,
            background: 'rgba(249,115,22,0.12)', border: '2px solid #f97316',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 20, fontWeight: 900, color: '#f97316',
            fontFamily: 'var(--font-display)',
          }}>I</div>
          <h2 style={{
            fontSize: 'clamp(20px, 2.5vw, 26px)', fontWeight: 900,
            letterSpacing: '-1px', color: '#f97316', margin: 0,
            fontFamily: 'var(--font-display)',
          }}>Isolation — Transactions Do Not Interfere</h2>
        </div>

        <Para>
          Isolation defines how concurrent transactions interact and which anomalies
          are permitted. For example, the SQL standard permits dirty reads at READ
          UNCOMMITTED, while PostgreSQL maps that level to READ COMMITTED. Serializable
          execution is equivalent to some serial order; weaker levels permit specific
          concurrency anomalies that applications must account for.
        </Para>

        <Para>
          Isolation is the most complex ACID property to implement and the one with
          the most engineering nuance. A stable snapshot does not necessarily prevent
          all serialization anomalies. Databases offer different <strong>isolation levels</strong>
          with different concurrency guarantees, contention and retry costs.
        </Para>

        <SubTitle>The four isolation problems — what happens without isolation</SubTitle>

        {[
          {
            problem: 'Dirty Read',
            color: '#ff4757',
            desc: 'Transaction A reads data that Transaction B has modified but not yet committed. If B rolls back, A has read data that never officially existed.',
            example: `T1 (payment service):  BEGIN; UPDATE balance = 50000; -- not committed yet
T2 (report query):     SELECT balance → reads 50000   ← DIRTY READ
T1:                    ROLLBACK;  -- balance was never actually 50000
T2 used a value that never existed.`,
          },
          {
            problem: 'Non-Repeatable Read',
            color: '#f97316',
            desc: 'Transaction A reads the same row twice during its execution and gets different results because Transaction B modified and committed the row between the two reads.',
            example: `T1 (order report):  SELECT amount FROM orders WHERE id=9284751 → 380.00
T2 (price update):  UPDATE orders SET amount=420.00 WHERE id=9284751; COMMIT;
T1:                 SELECT amount FROM orders WHERE id=9284751 → 420.00
Same query, same transaction, different result. Inconsistent.`,
          },
          {
            problem: 'Phantom Read',
            color: '#facc15',
            desc: 'Transaction A runs a range query twice. Between the two reads, Transaction B inserts or deletes rows that match the range. The second read returns different rows than the first.',
            example: `T1 (daily report): SELECT COUNT(*) FROM orders WHERE date='2026-03-17' → 48,234
T2 (new orders):   inserts 657 matching orders; COMMIT;
T1:                SELECT COUNT(*) FROM orders WHERE date='2026-03-17' → 48,891
New "phantom" rows appeared during T1's execution.`,
          },
          {
            problem: 'Lost Update',
            color: '#7b61ff',
            desc: 'Two transactions read the same value, both compute an update based on the value they read, and both write back. The second write overwrites the first without knowing it existed.',
            example: `T1 reads inventory: quantity = 100
T2 reads inventory: quantity = 100
T1: UPDATE SET quantity = 100 - 10 = 90; COMMIT;
T2: UPDATE SET quantity = 100 - 5  = 95; COMMIT;   ← overwrites T1!
Result: 95 (wrong). Should be 100 - 10 - 5 = 85.`,
          },
        ].map((item, i) => (
          <div key={i} style={{
            background: 'var(--surface)', border: '1px solid var(--border)',
            borderRadius: 12, overflow: 'hidden', marginBottom: 14,
          }}>
            <div style={{ height: 3, background: item.color, opacity: 0.8 }} />
            <div style={{ padding: '18px 22px' }}>
              <div style={{
                fontSize: 13, fontWeight: 800, color: item.color,
                fontFamily: 'var(--font-display)', marginBottom: 8,
              }}>⚠ {item.problem}</div>
              <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.7, marginBottom: 12 }}>
                {item.desc}
              </div>
              <pre style={{
                background: 'var(--bg2)', border: '1px solid var(--border)',
                borderRadius: 8, padding: '12px 16px',
                fontSize: 12, lineHeight: 1.8, color: 'var(--muted)',
                fontFamily: 'var(--font-mono)', margin: 0, whiteSpace: 'pre-wrap',
              }}>{item.example}</pre>
            </div>
          </div>
        ))}

        <SubTitle>Isolation levels — the trade-off between correctness and performance</SubTitle>

        <Para>
          Rather than providing maximum isolation always (which is expensive),
          SQL databases offer four isolation levels. Each level prevents certain
          anomalies while allowing others, trading consistency guarantees for
          higher concurrency.
        </Para>

        <CompareTable
          headers={[
            { label: 'Isolation Level' },
            { label: 'Dirty Read', color: '#ff4757' },
            { label: 'Non-Repeatable Read', color: '#f97316' },
            { label: 'Phantom Read', color: '#facc15' },
            { label: 'Use when', color: '#00e676' },
          ]}
          keys={['level', 'dirty', 'nonrep', 'phantom', 'use']}
          rows={[
            {
              level: 'READ UNCOMMITTED',
              dirty: '✗ Possible',
              nonrep: '✗ Possible',
              phantom: '✗ Possible',
              use: 'SQL standard permits dirty reads; PostgreSQL maps this level to READ COMMITTED. Evaluate engine-specific behavior and risk.',
            },
            {
              level: 'READ COMMITTED (default in PostgreSQL)',
              dirty: '✓ Prevented',
              nonrep: '✗ Possible',
              phantom: '✗ Possible',
              use: 'Most OLTP applications. Each statement sees only committed data, but two reads in same transaction may differ.',
            },
            {
              level: 'REPEATABLE READ (default in MySQL InnoDB)',
              dirty: '✓ Prevented',
              nonrep: '✓ Prevented',
              phantom: '✗ Possible (standard) ✓ Prevented (PostgreSQL)',
              use: 'Financial reports, bank statements — where same-row reads must be consistent within one transaction.',
            },
            {
              level: 'SERIALIZABLE',
              dirty: '✓ Prevented',
              nonrep: '✓ Prevented',
              phantom: '✓ Prevented',
              use: 'When invariants require serial-equivalent execution; handle retries and measure contention and performance.',
            },
          ]}
        />

        <SubTitle>What isolation level should data pipelines use?</SubTitle>

        <SubSubTitle>Reading from production — REPEATABLE READ for a stable snapshot</SubSubTitle>
        <CodeBox label="Isolation for ingestion queries">{`INGESTION QUERIES (reading from production databases):
  Use: READ COMMITTED (PostgreSQL default) or REPEATABLE READ
  Why: you want to read committed data, not in-progress changes
       READ COMMITTED: each of your SELECT statements sees a fresh snapshot
       REPEATABLE READ: your entire transaction sees one consistent snapshot
                        (better for long-running analytical extractions)

  PostgreSQL example:
    BEGIN TRANSACTION ISOLATION LEVEL REPEATABLE READ;
    -- All reads within this transaction see the same snapshot
    SELECT * FROM orders WHERE created_at >= '2026-03-17';
    -- In PostgreSQL, the snapshot is established by the first
    -- non-transaction-control statement, not necessarily at BEGIN.
    -- Later commits from other transactions are not seen in that snapshot.
    COMMIT;`}</CodeBox>

        <SubSubTitle>Writing to shared tables — when SERIALIZABLE prevents a real duplicate</SubSubTitle>
        <CodeBox label="Isolation for write pipelines, and the practical rule">{`WRITE PIPELINES (loading data into warehouse/lake tables):
  Use: READ COMMITTED or SERIALIZABLE depending on conflict risk
  For simple appends: READ COMMITTED may suffice with appropriate key controls
  For read-modify-write patterns (count then insert):
    Use SERIALIZABLE to prevent lost updates

  Example of dangerous read-modify-write without SERIALIZABLE:
    -- Two pipeline instances run simultaneously:
    T1: SELECT COUNT(*) FROM daily_summary WHERE date='2026-03-17' → 0
    T2: SELECT COUNT(*) FROM daily_summary WHERE date='2026-03-17' → 0
    T1: INSERT INTO daily_summary (date, count) VALUES ('2026-03-17', 48234)
    T2: INSERT INTO daily_summary (date, count) VALUES ('2026-03-17', 48234)
    Result: DUPLICATE ROW in daily_summary
    With SERIALIZABLE: a transaction may fail with a serialization error.
    Retry the whole transaction and recheck the condition; use a UNIQUE
    constraint where the business grain requires one.

PRACTICAL RULE FOR DATA ENGINEERS:
  For reading: choose an isolation level based on required guarantees;
               PostgreSQL maps READ UNCOMMITTED to READ COMMITTED.
  For long analytical reads: use REPEATABLE READ for snapshot consistency
  For concurrent writes: choose constraints, locking and isolation based on
                         the invariant; SERIALIZABLE requires whole-transaction retry.
  Even a single writer needs replay and commit-outcome handling.`}</CodeBox>

        <TryThis>
          Check the default isolation level for a database your pipelines query —
          in PostgreSQL, <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>SHOW TRANSACTION ISOLATION LEVEL;</code>.
          If you have a long-running analytical extraction, confirm it's actually
          running with the intended snapshot semantics. In PostgreSQL, one SELECT at READ COMMITTED
          uses a statement snapshot; separate statements can see newer commits. REPEATABLE READ
          lets several extraction queries use the same transaction snapshot.
        </TryThis>
      </section>

      <Divider />

      {/* ── Part 05 — Durability ─────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 05 — D: Durability" />
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 18 }}>
          <div style={{
            width: 44, height: 44, borderRadius: 10, flexShrink: 0,
            background: 'rgba(66,133,244,0.12)', border: '2px solid #4285f4',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 20, fontWeight: 900, color: '#4285f4',
            fontFamily: 'var(--font-display)',
          }}>D</div>
          <h2 style={{
            fontSize: 'clamp(20px, 2.5vw, 26px)', fontWeight: 900,
            letterSpacing: '-1px', color: '#4285f4', margin: 0,
            fontFamily: 'var(--font-display)',
          }}>Durability — Committed Data and Failure Boundaries</h2>
        </div>

        <Para>
          Durability is the guarantee that once a transaction is committed, its
          changes survive the failures covered by the database's durability
          configuration and storage assumptions. A synchronous local commit is
          intended to survive a database or operating-system crash when storage
          honors flushes. It is not a backup or a guarantee against every
          hardware, regional, operator or configuration failure.
        </Para>

        <Para>
          Durability is implemented through the Write-Ahead Log. Before the database
          sends the "committed" response to the application, the commit record is
          flushed to durable storage for a synchronous commit, subject to configuration
          and reliable storage. WAL replay recovers committed changes after a covered
          crash. PostgreSQL uses configurable synchronization methods; group commit can
          share a flush. With asynchronous commit, acknowledgement can precede the flush.
        </Para>

        <SubSubTitle>The commit sequence, and what fsync actually costs</SubSubTitle>
        <CodeBox label="Durability implementation and its performance impact">{`DURABILITY IMPLEMENTATION:
  Illustrative synchronous PostgreSQL commit:
    1. Changes generate WAL; data pages can be modified in memory.
    2. Commit WAL is flushed using the configured sync method.
    3. Success is acknowledged after required local/replica waits.
    4. Dirty data pages can be written before or after commit, subject
       to the write-ahead rule; checkpoints coordinate recovery.

  The ordering depends on synchronous_commit, replication and storage.
  An acknowledgement is not itself a backup or protection from site loss.

PERFORMANCE IMPACT OF DURABILITY:
  Storage synchronization can add latency; measurements vary by hardware,
  configuration and workload. Group commit can amortize a flush across commits.

  PostgreSQL synchronous_commit settings:
    on (default):  wait for local flush and configured synchronous standbys
    off:           do not wait for commit WAL flush before acknowledging;
                   recent acknowledged commits can be lost after a crash.
                   PostgreSQL documents a maximum delay of three times the
                   configured wal_writer_delay, not a universal 0.6 seconds.
    local:         wait for local flush, not synchronous replica confirmation

  Choose settings from recovery objectives and test the actual deployment.
  synchronous_commit=off is different from disabling fsync; disabling fsync
  can risk database corruption after a crash.`}</CodeBox>

        <SubSubTitle>How managed cloud databases and warehouses implement durability</SubSubTitle>
        <CodeBox label="Durability in managed cloud databases and warehouses">{`CLOUD DATABASE DURABILITY:
  RDS PostgreSQL, Cloud SQL, Azure Database for PostgreSQL:
    → Availability, replication and acknowledgement depend on the service,
      deployment mode and configured settings; verify failover guarantees.

  Snowflake / BigQuery:
    → Managed storage and recovery policies are product-specific.
    → Consult current service documentation and test recovery objectives;
      do not assume a particular replica count or acknowledgement protocol.`}</CodeBox>

        <SubTitle>Durability vs performance — the real trade-off</SubTitle>

        <Para>
          Durable synchronization has a performance cost, but workload, grouping,
          storage and replication determine its impact.
          Some high-throughput data systems deliberately relax durability guarantees
          for better performance — accepting that some recently committed data might
          be lost on crash because it can be reprocessed from the source.
        </Para>

        <Para>
          As a data engineer, you must make this trade-off consciously for each
          pipeline. Financial data often requires strict recovery objectives.
          Reprocessable analytics might tolerate a different trade-off, but only
          after checking source retention, replay, downstream effects and approval.
        </Para>
      </section>

      <Divider />

      {/* ── Part 06 — Transactions in Practice ───────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 06 — Transactions in Practice" />
        <SectionTitle>Writing and Managing Transactions — The Practical Patterns</SectionTitle>

        <Para>
          Understanding ACID conceptually is necessary. Using transactions correctly
          in code is what actually protects your data. Here are the practical patterns
          every data engineer must know.
        </Para>

        <SubTitle>Basic transaction syntax</SubTitle>

        <SubSubTitle>BEGIN, COMMIT, ROLLBACK, and partial rollback with SAVEPOINT</SubSubTitle>
        <CodeBox label="SQL transaction syntax">{`-- SQL transaction syntax:
BEGIN;                     -- start transaction (also: START TRANSACTION)
  UPDATE accounts SET balance = balance - 5000 WHERE id = 'A001';
  UPDATE accounts SET balance = balance + 5000 WHERE id = 'B001';
  INSERT INTO transfer_log (from_id, to_id, amount, ts)
    VALUES ('A001', 'B001', 5000, NOW());
COMMIT;                    -- make all changes permanent

-- If something goes wrong:
BEGIN;
  UPDATE accounts SET balance = balance - 5000 WHERE id = 'A001';
  -- Something fails here...
ROLLBACK;                  -- undo all changes in this transaction

-- SAVEPOINT — partial rollback within a transaction:
BEGIN;
  UPDATE orders SET status = 'confirmed' WHERE order_id = 9284751;
  SAVEPOINT after_confirm;

  UPDATE inventory SET stock = stock - 1 WHERE item_id = 'MI-001';
  -- If inventory update fails:
  ROLLBACK TO SAVEPOINT after_confirm;  -- undo only inventory update
  -- Order confirmation is preserved, inventory update is rolled back
COMMIT;`}</CodeBox>

       <Para>
         This illustrates savepoint mechanics, not a safe order workflow. If a
         confirmed order requires inventory to be reserved, committing after the
         inventory failure violates that business invariant. Roll back the entire
         transaction, or explicitly move the order to a valid pending state before
         committing according to the application's rules.
       </Para>

        <SubSubTitle>The same pattern in Python with psycopg2</SubSubTitle>
        <CodeBox label="Python transaction syntax">{`# Python with psycopg2:
with psycopg2.connect(conn_string) as conn:
    with conn.cursor() as cur:
        try:
            cur.execute("UPDATE accounts SET balance = balance - 5000 WHERE id = 'A001'")
            cur.execute("UPDATE accounts SET balance = balance + 5000 WHERE id = 'B001'")
            conn.commit()      # explicit commit
        except Exception:
            conn.rollback()    # explicit rollback on any error
            raise

# Python with context manager (autocommit=False by default in psycopg2):
with psycopg2.connect(conn_string) as conn:
    # conn is automatically committed on __exit__ if no exception
    # conn is automatically rolled back on __exit__ if exception occurs
    with conn.cursor() as cur:
        cur.execute("UPDATE ...")

# A psycopg2 connection context manages the transaction, not connection
# lifetime. Close or return the connection to its pool when finished.`}</CodeBox>

        <SubTitle>Transaction scope — the most common mistake</SubTitle>

        <Para>
          The most common transaction mistake in data pipelines is making transactions
          too large for the workload. A million-row transaction can hold locks,
          generate substantial WAL, retain an old snapshot, delay some vacuum cleanup,
          and increase recovery or retry work. The exact effect depends on operations,
          isolation, concurrent queries and PostgreSQL configuration; ordinary MVCC
          reads are not necessarily blocked.
        </Para>

        <SubSubTitle>One transaction for a million rows — what it costs</SubSubTitle>
        <CodeBox label="Transaction scope — too large">{`TOO LARGE (one transaction for the entire batch):
  BEGIN;
  INSERT INTO orders VALUES (row 1);
  INSERT INTO orders VALUES (row 2);
  ...
  INSERT INTO orders VALUES (row 1,000,000);  -- after 45 minutes...
  COMMIT;`}</CodeBox>
        <Output>{`Problems:
→ May hold conflicting locks until commit; ordinary reads can still use MVCC
→ If row 900,000 fails, ALL 900,000 previous rows are rolled back
→ Generates WAL throughout; retention and checkpoint behavior vary
→ Other queries may see an earlier committed state rather than these changes`}</Output>

        <SubSubTitle>One transaction per micro-batch, with checkpoint tracking</SubSubTitle>
        <CodeBox label="Transaction scope — correctly sized">{`CORRECTLY SIZED (one transaction per micro-batch):
  BATCH_SIZE = 10_000

  # Conceptual example: data and checkpoint live in the same PostgreSQL DB.
  # The connection is idle, autocommit is off, and each batch is replay-safe.
  for batch in chunks(all_orders, BATCH_SIZE):
      with conn:
          with conn.cursor() as cur:
              for order in batch:
                  cur.execute("INSERT INTO orders ...", order)
              cur.execute("UPDATE pipeline_checkpoint SET offset = %s WHERE name = %s",
                          (batch.end_offset, 'orders'))
              # Verify the checkpoint row was updated, then commit both together.
              if cur.rowcount != 1:
                  raise RuntimeError("Checkpoint row missing")
      # On error, the transaction rolls back; reconcile an unknown commit outcome.

RULE: select a transaction boundary that preserves the required invariant.
      Independent micro-batches expose partial progress; use staging plus
      atomic publication if the entire dataset must appear at once.
      When checkpoints live outside the target DB, design for the crash gap
      with idempotent writes and reconciliation; an offset needs stable ordering.`}</CodeBox>
        <Output>{`Benefits:
→ Shorter batches can reduce lock duration; measure the workload
→ On a pre-commit failure, the current transaction needs replay
→ Committed data is visible progressively
→ A durable, correctly coordinated checkpoint supports resumable pipelines`}</Output>

        <TryThis>
          Find the batch size a pipeline you maintain actually uses per transaction.
          If it's "the whole run" rather than a bounded chunk, estimate how long a
          single transaction holds locks — and how much work a mid-run failure
          would force you to redo.
        </TryThis>

        <SubTitle>Autocommit — the hidden default that catches beginners</SubTitle>

        <Para>
          Some database clients operate in autocommit mode by default — every
          statement is automatically wrapped in its own transaction and committed
          immediately. This means there is no "undo" for a plain
          <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}> UPDATE</code> or
          <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}> DELETE</code> run without explicit
          <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}> BEGIN</code>. Understanding
          this prevents the classic mistake of running a bulk update, realising it
          was wrong, and discovering there is nothing to roll back.
        </Para>

        <SubSubTitle>psql's autocommit default, and the safe pattern for destructive statements</SubSubTitle>
        <CodeBox label="Autocommit in psql, and the safe practice for destructive operations">{`PSQL (PostgreSQL command line) — autocommit is ON by default:
  UPDATE orders SET status = 'cancelled';  -- Runs and commits immediately
  -- There is no ROLLBACK possible after this.
  -- If you meant to add a WHERE clause, the data is already modified.

  Safer practice in a disposable environment with an approved change:
  SELECT order_id FROM orders
  WHERE batch_id = 'example-batch' AND status = 'pending'; -- inspect first
  BEGIN;
  UPDATE orders SET status = 'cancelled'
  WHERE batch_id = 'example-batch' AND status = 'pending'
  RETURNING order_id;                       -- inspect affected rows
  -- Compare returned IDs/count with the approved scope.
  ROLLBACK;   -- when the result is wrong; otherwise COMMIT after verification

  A transaction is not a substitute for backups, access controls, coordination
  or a recovery plan. Updates can acquire locks and invoke triggers; rollback
  does not necessarily undo external effects.

  A preview SELECT and the subsequent UPDATE may see different data if other
  sessions make concurrent changes. Use an appropriate isolation/locking plan
  and compare the actual returned IDs with the authorized set. Stop and roll
  back if anything is unexpected; investigate before retrying.`}</CodeBox>

        <SubSubTitle>psycopg2 and SQLAlchemy default the opposite way — and the rule that covers both</SubSubTitle>
        <CodeBox label="Autocommit in psycopg2 and SQLAlchemy, and the safest rule">{`PYTHON / psycopg2 — autocommit is OFF by default:
  conn = psycopg2.connect(...)
  cur = conn.cursor()
  cur.execute("UPDATE orders SET status = 'cancelled'")
  # NOT committed yet! Still in an implicit transaction.
  # conn.commit() must be called explicitly.
  # Without conn.commit(), changes are LOST when connection closes.

SQLALCHEMY — autocommit behaviour:
  session.execute(update_stmt)     # not committed
  session.commit()                 # committed
  # or
  with session.begin():
      session.execute(update_stmt) # commits when with block exits cleanly
                                   # rolls back if exception raised

THE SAFEST RULE:
  Know the driver's transaction and autocommit behavior.
  Use the appropriate explicit transaction or connection context manager.
  Handle errors and unknown commit outcomes; test rollback and retry paths.`}</CodeBox>
      </section>

      <Divider />

      {/* ── Part 07 — ACID in Data Warehouses ────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 07 — ACID Beyond PostgreSQL" />
        <SectionTitle>ACID in Data Warehouses, Lakehouses, and NoSQL</SectionTitle>

        <Para>
          ACID was first implemented in traditional relational databases. As the
          data landscape expanded, different systems made different choices about
          which ACID properties to support, how strictly, and at what performance
          cost. Understanding these choices tells you what you can and cannot rely
          on in each system.
        </Para>

        <CompareTable
          headers={[
            { label: 'System' },
            { label: 'Atomicity', color: '#00e676' },
            { label: 'Consistency', color: '#7b61ff' },
            { label: 'Isolation', color: '#f97316' },
            { label: 'Durability', color: '#4285f4' },
          ]}
          keys={['sys', 'a', 'c', 'i', 'd']}
          rows={[
            {
              sys: 'PostgreSQL',
              a: 'Transactional writes commit or roll back as a unit',
              c: 'Supported constraints enforced; business rules need design',
              i: '✓ MVCC — configurable isolation levels',
              d: 'Depends on WAL, storage, replication and commit settings',
            },
            {
              sys: 'MySQL (InnoDB)',
              a: 'Transactional writes use redo and undo mechanisms',
              c: 'Supported constraints and business rules depend on design',
              i: '✓ MVCC — Repeatable Read default',
              d: 'Depends on log flush, storage and replication settings',
            },
            {
              sys: 'Snowflake',
              a: '✓ Full — multi-statement transactions',
              c: 'Standard-table PK/UNIQUE/FK informational; hybrid keys enforced',
              i: 'READ COMMITTED for supported transactions; verify statement behavior',
              d: 'Managed storage; review service recovery guarantees',
            },
            {
              sys: 'BigQuery',
              a: 'Supports multi-statement transactions with documented scope',
              c: 'PK/FK informational; validate business rules independently',
              i: 'Snapshot isolation within supported transactions',
              d: 'Managed storage; review service recovery guarantees',
            },
            {
              sys: 'Delta Lake (Lakehouse)',
              a: 'Supported table commits are atomic; scope depends on integration',
              c: 'Enforces supported NOT NULL and CHECK constraints',
              i: 'Optimistic concurrency and snapshots; behavior depends on engine',
              d: 'Depends on underlying storage and configuration',
            },
            {
              sys: 'Cassandra',
              a: 'Single-partition operations have documented atomicity; LWT adds conditional guarantees',
              c: 'Tunable consistency; conflicts use timestamps and reconciliation',
              i: 'Scope and isolation depend on operation and LWT use',
              d: 'Depends on commit log, replication and acknowledgement settings',
            },
            {
              sys: 'MongoDB',
              a: 'Multi-document transactions on replica sets and sharded clusters',
              c: '⚠ Schema validation optional — not enforced by default',
              i: 'Transaction read concern and topology determine visibility',
              d: 'Depends on write concern, journaling and configuration',
            },
          ]}
        />

        <Callout type="warning">
          <strong>The warehouse consistency trap:</strong> Snowflake standard tables
          and Redshift do not enforce declared primary, unique or foreign keys;
          BigQuery primary and foreign keys are informational. Snowflake hybrid
          tables enforce their keys. Verify each system's supported constraints
          and table type. Incorrect informational keys can affect query optimization.
          dbt tests detect violations when run; prevention also requires appropriate
          write and publication controls.
        </Callout>
      </section>

      <Divider />

      {/* ── Part 08 — BASE — The Alternative ─────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 08 — BASE: The Alternative to ACID" />
        <SectionTitle>BASE — Availability and Eventual Consistency</SectionTitle>

        <Para>
          BASE is a high-level description of availability and eventual convergence,
          not a single transaction specification. Cassandra, DynamoDB and CouchDB
          provide different operation-level guarantees and consistency options.
          Some also support transactional operations: do not classify a whole
          product as exclusively ACID or BASE.
        </Para>

        <HighlightBox>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 20 }}>
            {[
              {
                letter: 'BA',
                name: 'Basically Available',
                color: '#f97316',
                desc: 'The system is designed to remain available under some failures, subject to its configuration and failure conditions. Requests can still time out or fail; availability is not an unconditional promise.',
              },
              {
                letter: 'S',
                name: 'Soft State',
                color: '#facc15',
                desc: 'The state of the system may change over time even without any new input, as the system converges toward consistency. Different nodes may temporarily have different versions of the same data.',
              },
              {
                letter: 'E',
                name: 'Eventually Consistent',
                color: '#00e676',
                desc: 'Under suitable assumptions, if updates stop and replication and repair succeed, replicas converge. The elapsed time depends on failures, network behavior, replication and repair; it has no universal bound.',
              },
            ].map((item) => (
              <div key={item.letter} style={{
                borderLeft: `3px solid ${item.color}`, paddingLeft: 14,
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                  <div style={{
                    width: 28, height: 28, borderRadius: 6, flexShrink: 0,
                    background: `${item.color}18`, border: `1px solid ${item.color}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 12, fontWeight: 900, color: item.color,
                    fontFamily: 'var(--font-display)',
                  }}>{item.letter}</div>
                  <div style={{
                    fontSize: 13, fontWeight: 800, color: item.color,
                    fontFamily: 'var(--font-display)',
                  }}>{item.name}</div>
                </div>
                <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.7 }}>
                  {item.desc}
                </div>
              </div>
            ))}
          </div>
        </HighlightBox>

        <SubTitle>What BASE means for data engineering pipelines</SubTitle>

        <Para>
          When ingesting from a system with eventually consistent reads, results may
          temporarily differ across replicas. Behavior depends on the selected
          consistency level, topology, operation and connector. The practical implications:
        </Para>

        <SubSubTitle>Cassandra — duplicates, stale reads, and tombstones</SubSubTitle>
        <CodeBox label="Cassandra — what to expect when ingesting">{`CASSANDRA (replicated data with tunable consistency):

  Problem 1 — Retries and source grain:
    A source application or connector may deliver an event more than once.
    Cassandra normally reconciles writes to the same primary key rather than
    returning one logical row per replica. Identify the connector's delivery
    semantics and the business event key; deduplicate when actually required.
    WRITETIME is per cell and is not automatically business-event ordering.

  Problem 2 — Slightly stale reads:
    A read at LOCAL_ONE can contact one local replica that has not received
    a recent write. QUORUM requires responses from a quorum, not identical
    votes on a value. Read/write quorum overlap helps under stated topology,
    timestamp and failure assumptions; it is not a universal freshness guarantee.

  Problem 3 — Tombstones (delete markers):
    Cassandra "deletes" rows by writing a tombstone marker.
    The actual data is still present until compaction removes it.
    Normal CQL reads reconcile tombstones and do not return a tombstone as
    an extra row to filter. Repair, grace periods and missed deletes affect
    correctness; CDC connectors have their own deletion-event semantics.`}</CodeBox>

        <SubSubTitle>DynamoDB — the strongly-consistent-read option</SubSubTitle>
        <CodeBox label="DynamoDB — consistency options for extraction">{`DYNAMODB (operation- and topology-specific consistency):
  Default: eventually consistent reads (may be slightly stale)
  Option: strongly consistent reads on tables and local secondary indexes.
  GSIs and streams do not support strongly consistent reads.
  A strongly consistent read consumes more read capacity; verify current pricing.
  A scan over many pages is not automatically a point-in-time table snapshot.
  Global tables offer MREC and MRSC modes with different regional guarantees.`}</CodeBox>
      </section>

      <Divider />

      {/* ── Misconceptions ────────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="myth">
        <SectionTag text="// Misconceptions" />
        <SectionTitle>Five Misconceptions About ACID and Transactions</SectionTitle>

        {[
          {
            wrong: '"Snowflake and BigQuery are ACID compliant, so my data is automatically clean"',
            right: 'Transaction guarantees do not prove data is clean. Constraint support and enforcement differ by product and table type; tests can detect violations when run but do not by themselves prevent bad writes.',
          },
          {
            wrong: '"Autocommit means every operation is automatically safe and reversible"',
            right: 'Part 06\'s autocommit section says the opposite: autocommit means every statement commits immediately with nothing to roll back. The safe pattern — explicit BEGIN, verify, then COMMIT or ROLLBACK — exists precisely because autocommit gives you no undo by default.',
          },
          {
            wrong: '"Wrapping the whole pipeline run in one big transaction is safer because it\'s \'more atomic\'"',
            right: 'A large transaction can increase locking, retention and retry cost. Smaller batches may help, but make partial progress visible; if the full dataset must appear atomically, stage and publish it with the appropriate transaction boundary.',
          },
          {
            wrong: '"Eventual consistency just means the data shows up a little late, nothing else changes"',
            right: 'Staleness is one concern. Source and connector retry behavior may introduce duplicates or deletion events, but normal Cassandra CQL reads reconcile tombstones rather than returning them as extra rows. Verify the actual source and connector contracts.',
          },
          {
            wrong: '"REPEATABLE READ and SERIALIZABLE are basically interchangeable — pick whichever is convenient"',
            right: 'PostgreSQL REPEATABLE READ prevents phantom reads but can still permit serialization anomalies such as write skew. SERIALIZABLE provides serial-equivalent results for committed transactions and requires handling retries.',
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
        <div style={{
          fontSize: 10, fontWeight: 700, letterSpacing: '.12em',
          textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 12,
          fontFamily: 'var(--font-mono)',
        }}>
          💼 What This Looks Like at Work
        </div>
        <SectionTitle>A Payment Pipeline Failure — Tracing it Through ACID</SectionTitle>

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
            Hypothetical Scenario — Fintech Company · Month-End Reconciliation
          </div>

          <Para>
            It is the last day of March 2026. The finance team is running the
            month-end reconciliation between the payment gateway's records and
            your data warehouse. The payment gateway shows $48,273,841 in
            settlements for March. Your warehouse shows $48,198,293. A
            $75,548 discrepancy. You are assigned to find it.
          </Para>

          <Para>
            <strong>Investigation step 1 — check for pipeline failures:</strong>
            You look at the Airflow dashboard. March 14th's settlement ingestion
            pipeline shows a yellow warning — it completed but with a retry.
            The first attempt failed at 3:17 AM, the retry succeeded at 3:24 AM.
          </Para>

          <Para>
            <strong>Investigation step 2 — check atomicity:</strong> You look at
            the pipeline logs for March 14th's first attempt. It failed with a
            database connection timeout at row 8,241 of 15,892. Because the
            pipeline was not using explicit transactions, the first 8,240 rows
            were committed before the failure. The retry then loaded all 15,892
            rows again. Rows 1–8,240 exist twice. Their duplicated amounts total
            $24,452 in this illustration, inflating the warehouse total.
          </Para>

          <Para>
            <strong>Investigation step 3 — check missing inputs:</strong> A separate
            failed file contains $100,000 of legitimate settlements not yet loaded.
            Together the effects explain the discrepancy: gateway $48,273,841 minus
            $100,000 missing plus $24,452 duplicated equals warehouse $48,198,293.
            Duplicate positive settlements alone cannot explain a lower warehouse total.
          </Para>

          <Para>
            <strong>The root cause:</strong> The pipeline was loading settlement
            rows with plain INSERT statements committed individually in this example.
            When the connection timed out, 8,240 rows were already committed.
            The retry used plain INSERT, and no constraint or merge policy stopped duplicates.
            In PostgreSQL, ON CONFLICT with a specified key lacking a suitable unique index
            would instead raise an error; it would not silently become a plain insert.
            The missing input is a separate failure that also needs remediation.
          </Para>

          <Para>
            <strong>The fix:</strong> Reconcile duplicate keys with the payment source,
            preserve evidence and recover the missing file. After resolving existing
            duplicates, add a suitable UNIQUE constraint and use a tested, replay-safe
            transaction per chosen unit of work. Recalculate both totals and verify
            completeness before publishing; the hypothetical discrepancy then resolves.
          </Para>

          <Para>
            <strong>The lesson:</strong> Two missing things — an explicit
            transaction wrapping the batch and a UNIQUE constraint on the
            business key — allowed a normal operational failure (connection
            timeout) to produce duplicate entries. The separate missing file
            also shows why source completeness checks matter. ACID properties
            are not academic. They are what makes the difference between data
            you can trust for financial decisions and data that quietly diverges
            from reality.
          </Para>
        </div>
      </section>

      <Divider />

      {/* ── Part 10 — Interview Prep ─────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="prep">
        <SectionTag text="// Part 10 — Interview Prep" />
        <SectionTitle>5 Interview Questions — With Complete Answers</SectionTitle>

        {[
          {
            q: 'Q1. Explain the four ACID properties with a real example from data engineering.',
            a: `I will use a daily settlement pipeline that loads payment data from Stripe into a PostgreSQL database.

Atomicity: the pipeline loads one day's settlements as a single transaction — either all 15,892 intended changes commit together, or the transaction's changes roll back. If it fails on record 8,000 before commit, the batch's earlier changes are rolled back; previously committed data for that date may still exist. A lost commit acknowledgement requires reconciliation before a replay-safe retry.

Consistency: the settlements table has a CHECK constraint that settlement_amount must be greater than zero and a FOREIGN KEY constraint that merchant_id must exist in the merchants table. If any record violates these constraints, the entire transaction is rejected. The database is always in a valid state — no negative settlements, no settlements for non-existent merchants.

Isolation: while the settlements pipeline is loading March 14th data, a plain PostgreSQL READ COMMITTED reconciliation SELECT sees rows committed before that statement began, plus its own transaction's changes. It does not see the loader's uncommitted changes. Other operations may still contend for locks, and later statements can see newer commits.

Durability: a committed transaction is expected to survive failures covered by the database's durability configuration. Persistence depends on settings such as WAL flushing, storage guarantees, and replication policy. A successful COMMIT is not a backup and does not by itself protect against every hardware, operator, or site failure; verify the deployed configuration and recovery objectives.`,
          },
          {
            q: 'Q2. What is the difference between READ COMMITTED and REPEATABLE READ isolation levels? When would a data engineer use each?',
            a: `The difference is in what snapshot of the database each statement in a transaction sees.

In READ COMMITTED (PostgreSQL's default), each individual SQL statement within a transaction sees a fresh snapshot of the database — the latest committed state at the moment that statement starts executing. This means if two SELECT statements run within the same transaction and a concurrent transaction commits changes between them, the two SELECTs can return different results. This is called a non-repeatable read.

In PostgreSQL REPEATABLE READ, the transaction sees the snapshot established by its first non-transaction-control statement, plus its own changes. Later commits from other transactions are invisible to ordinary reads. A repeated SELECT can still differ if the transaction itself changes data or the query uses volatile expressions.

For a data engineer: READ COMMITTED is appropriate for most pipeline writes — you want to see the latest committed data in each read but do not need perfect consistency across multiple reads within the same transaction.

REPEATABLE READ can help a multi-query analytical extraction use one snapshot. If extracting yesterday's orders in chunks over 15 minutes, establish the snapshot, use stable pagination, and account for long-snapshot impact on vacuum. It does not by itself guarantee correct pagination, downstream deduplication or business consistency.`,
          },
          {
            q: 'Q3. Your pipeline loads 1 million rows into a PostgreSQL table in one transaction. What are the problems with this and how would you fix it?',
            a: `Loading 1 million rows in a single transaction creates five significant problems.

First, lock duration. The transaction holds locks on the target table for the entire duration of the load — potentially 30–60 minutes. Any other query that needs an exclusive lock (like an ALTER TABLE or VACUUM FULL) is blocked for that entire period.

Second, failure cost. If the load fails at row 900,000, all 900,000 previous rows are rolled back. The retry must start from row 1 and repeat all 900,000 rows of work. At large scale this means a single transient failure can cost hours of re-processing.

Third, WAL volume and retention. A large load can generate significant WAL and increase pressure on storage, archiving or replication. Checkpoints may occur while the transaction is open; actual WAL retention depends on checkpoints, replication slots and archiving.

Fourth, resource consumption. Transaction state, locks and the specific query plan can consume resources. The amount is workload-dependent; PostgreSQL does not generally allocate one heavyweight row-lock entry per inserted row.

Fifth, visibility delay. No rows are visible to other queries until the entire 1 million row load commits. Analytics queries cannot start reading partial results until the full load completes.

One option is bounded batches sized by measurement, such as a trial of 10,000–100,000 rows. Each batch commits independently, so partial results become visible. Coordinate checkpoints with writes, handle unknown commit outcomes and make replays safe. If the full dataset must appear at once, stage batches and publish them atomically instead. Measure locks, WAL, vacuum and recovery rather than assuming batching eliminates them.`,
          },
          {
            q: 'Q4. What does "eventually consistent" mean and why does it create extra work for data engineers ingesting from Cassandra?',
            a: `Eventual consistency means that if no new updates are made to a distributed system, all nodes will eventually converge to the same state — but there is no guarantee about when, and during the convergence period different nodes may have different versions of the same data.

Cassandra replicates partitions across nodes, with configurable read and write consistency levels. A write at LOCAL_ONE waits for one local replica's acknowledgement. Other replicas receive writes through the replication and repair mechanisms; gossip is used for cluster membership and failure detection, not as the generic mechanism for copying the write. Driver defaults vary.

This creates three concrete challenges for data engineers.

The first is duplicate events from the application or extraction connector. Cassandra reconciles replicas for a CQL query; it does not normally return a separate logical row for each replica. Determine the event identity and connector retry semantics before choosing a deduplication policy.

The second is potentially stale reads. A quorum read obtains enough replica responses; it does not require the replicas to vote for identical values. Read/write quorum overlap can help under appropriate topology and timestamp assumptions, but review cross-region writes, clock behavior, failures and the actual consistency requirement.

The third is out-of-order delivery. Cassandra reconciles conflicting cell mutations by timestamp; WRITETIME describes a cell's write timestamp, not necessarily event time or a global sequence. Retain the source's business ordering or version where required, and test late events and deletes.`,
          },
          {
            q: 'Q5. A colleague says "Snowflake is fully ACID compliant so I don\'t need to add data quality checks in my dbt models." How do you respond?',
            a: `This is a common and consequential misunderstanding. Snowflake does provide some ACID guarantees, but in a way that is meaningfully different from PostgreSQL, and the difference is precisely what makes dbt data quality tests necessary.

Snowflake supports multi-statement transactions and READ COMMITTED isolation. A failed statement does not necessarily abort the entire active transaction, so application error handling must explicitly decide whether to roll back. DDL can implicitly commit an active transaction. Review the service's documented durability and recovery guarantees rather than inferring them from time travel or a replica count.

Snowflake standard tables do not enforce PRIMARY KEY, UNIQUE and FOREIGN KEY constraints, while hybrid tables do. Standard tables enforce NOT NULL and supported CHECK constraints. RELY is a constraint property that can allow optimization and must be used only when the data actually satisfies the constraint; it is not automatically a validation step.

The business invariants required by a workload therefore need an explicit enforcement and validation design. An ACID transaction does not imply that every possible business constraint is checked.

dbt unique, relationships and not_null tests document and detect violations when they run on the relevant data. They are not automatically write-time constraints and only run before publication if the workflow explicitly gates publication on their results. Pair them with ingestion controls, quarantine, monitoring and reconciliation.`,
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
            q: 'Running a bulk UPDATE or DELETE with autocommit still on, with no verification query before it commits',
            a: 'Part 06\'s autocommit section is direct about the risk: psql commits every statement immediately, so there is nothing to roll back once a wrong WHERE clause has run. Inspect the intended scope first, use a constrained transaction, verify the actual affected IDs, and commit only after the result is approved. A transaction does not replace backups or undo every external side effect.',
          },
          {
            q: 'Wrapping an entire pipeline\'s writes — a million rows — in a single transaction',
            a: 'A large transaction can increase locking, WAL and retry costs and delay visibility. Measure the actual workload. Bounded transactions with coordinated checkpoints are an option when partial publication is acceptable; otherwise stage and publish atomically.',
          },
          {
            q: 'Opening a database transaction before making an external API call inside it',
            a: 'This lesson\'s Error Library shows the direct consequence — idle_in_transaction_session_timeout killing a connection that sat open for 2 hours because the pipeline was waiting on an API response mid-transaction. Fetch external data before opening the transaction; keep only the actual database write inside BEGIN/COMMIT.',
          },
          {
            q: 'Relying on ON CONFLICT DO UPDATE to prevent duplicates without an actual UNIQUE constraint on the conflict column',
            a: 'PostgreSQL rejects ON CONFLICT (settlement_id) when no matching unique index exists. Plain INSERT without that constraint can accept duplicates. Test the actual schema and the upsert statement together.',
          },
          {
            q: 'Using TRUNCATE + INSERT to reload a table without wrapping both steps in one transaction',
            a: 'A truncate followed by a failed reload can leave a table empty when the operations commit separately. PostgreSQL can roll back TRUNCATE and INSERT in one transaction, but TRUNCATE takes a strong lock. Staging and publication strategies vary by engine; an upsert is not automatically equivalent to a full replacement.',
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
            error: `ERROR: could not serialize access due to concurrent update — ERROR: could not serialize access due to concurrent update (SQLState: 40001)`,
            cause: 'PostgreSQL aborted the transaction because of a concurrent update or serialization conflict. SQLSTATE 40001 can occur under REPEATABLE READ or SERIALIZABLE; the application must account for the isolation level and operation.',
            fix: 'Retry the entire transaction, including reads and decisions, using bounded retries and backoff. In Python, catch psycopg2.errors.SerializationFailure; ensure external effects are idempotent and outside the retry boundary or coordinated through an outbox. Investigate frequent failures and preserve the required invariant before changing isolation.',
          },
          {
            error: `Pipeline produced duplicate settlements — settlement_id 9847291 appears 2 times in the settlements table`,
            cause: 'The pipeline loaded settlements without an explicit transaction and without a UNIQUE constraint on settlement_id. When a connection failure occurred partway through the load, the successfully-written rows were already committed. The retry re-inserted all rows including those already committed. Since there was no UNIQUE constraint to reject the duplicate insert, both copies were accepted silently.',
            fix: 'First inspect duplicate business keys, NULLs, amounts and source versions; reconcile with the authoritative records and preserve evidence before changing data. After approved remediation, add a suitable UNIQUE constraint if the engine enforces it. Then design an ON CONFLICT policy that handles source ordering and wrap the intended batch in a transaction. An upsert alone does not remove existing duplicates or guarantee idempotency, and blindly keeping the lowest ctid can discard the correct record.',
          },
          {
            error: `Transaction timeout: transaction has been running for 7200 seconds — idle_in_transaction_session_timeout exceeded`,
            cause: 'A pipeline opened a database transaction (explicitly or implicitly) and then stopped executing SQL — either because the pipeline code is doing a long computation between queries, waiting for an API response, or crashed in a way that left the connection open with an uncommitted transaction. The database\'s idle_in_transaction_session_timeout setting terminated the connection after 2 hours of inactivity within an open transaction.',
            fix: 'Review the pipeline code for long operations between SQL statements that should not be inside a transaction. Pattern to fix: fetch data from API (outside transaction) → open transaction → write to database → commit (inside transaction is only the write, not the fetch). Never open a database transaction before an external API call. If the pipeline genuinely needs a long transaction, increase idle_in_transaction_session_timeout on the database — but first verify that holding locks for that duration is acceptable.',
          },
          {
            error: `Read inconsistency: COUNT(*) of today's orders ran twice within the same script and returned 48,234 and 48,891 respectively`,
            cause: 'The script is running two separate queries without a transaction or with READ COMMITTED isolation. Between the two COUNT queries, new orders were inserted and committed by the application. Each COUNT query sees a fresh snapshot (READ COMMITTED), so the second count includes the newly committed orders. This is a non-repeatable read — expected behaviour under READ COMMITTED but undesirable for a report that needs a consistent point-in-time count.',
            fix: 'In PostgreSQL, use BEGIN TRANSACTION ISOLATION LEVEL REPEATABLE READ; then run both SELECT COUNT(*) queries with an explicit date and COMMIT. The snapshot is established by the first non-transaction-control statement, not necessarily at BEGIN. Stable query inputs and no changes by the transaction itself are also necessary for comparable counts.',
          },
          {
            error: `Data loss after pipeline restart: pipeline wrote 80,000 rows, crashed, restarted, and now table has only 23,000 rows`,
            cause: 'The pipeline was wrapping its entire load in one large transaction and writing data to a temporary table, then doing a TRUNCATE + INSERT to replace the target table at the end. The restart path has a bug: on restart it truncates the target table (removing the 80,000 committed rows) but then fails before loading the new data, leaving the table empty or with only partial rows from the current run.',
            fix: 'After validating a complete staging dataset, PostgreSQL can publish it with BEGIN; TRUNCATE target_table; INSERT INTO target_table SELECT * FROM staging_table; COMMIT. Roll back on failure; assess TRUNCATE locking, dependencies and concurrency before use. Verify engine-specific DDL semantics. An upsert handles some incremental workloads but does not automatically remove rows absent from a replacement dataset.',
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

      <DEWorkshop title="Crash between the debit and the credit"
        objective="Show rollback and demonstrate why a successful transaction still needs an idempotency key for retries."
        prerequisites="Database keys, constraints and basic INSERT/UPDATE. Run the local example with standard-library Python 3.">
        <p>Atomicity prevents a half-transfer inside a transaction. It does not prevent the same complete transfer from being committed twice. A client can lose the acknowledgement after commit and retry a request whose first execution actually succeeded.</p>
        <WorkshopCode language="python" expectedOutput={"after rollback=[(1, 1000), (2, 1000)]\nafter retry=[(1, 900), (2, 1100)]"}>{`import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE balances (id INTEGER PRIMARY KEY, cents INTEGER NOT NULL);
INSERT INTO balances VALUES (1, 1000), (2, 1000);
CREATE TABLE transfers (request_id TEXT PRIMARY KEY);
""")
try:
    with db:
        db.execute("UPDATE balances SET cents = cents - 100 WHERE id = 1")
        raise RuntimeError("crash before credit")
except RuntimeError:
    pass
print(f"after rollback={list(db.execute('SELECT * FROM balances ORDER BY id'))}")
for _ in range(2):
    with db:
        first = db.execute("INSERT OR IGNORE INTO transfers VALUES ('r1')").rowcount
        if first:
            db.execute("UPDATE balances SET cents = cents - 100 WHERE id = 1")
            db.execute("UPDATE balances SET cents = cents + 100 WHERE id = 2")
print(f"after retry={list(db.execute('SELECT * FROM balances ORDER BY id'))}")`}</WorkshopCode>
        <p>The request record and balance changes share one transaction. If the process fails before commit, neither survives; if it commits but the acknowledgement is lost, the repeated request ID prevents a second transfer. This small example omits authorization, insufficient-funds rules and currency handling, which a payment system must add.</p>
        <h3>Practice: move one write outside the boundary</h3>
        <p>Explain why sending an email or charging an external API inside this database transaction cannot be undone by a database rollback.</p>
        <WorkshopAnswer>
          <p>The database controls its own state only. Use an outbox record committed with the business update, then an independently retried publisher and an idempotent receiver. State the guarantee at each boundary. Isolation levels determine which concurrent anomalies are prevented; ordinary read committed is not the same as serial execution. Durability also depends on configured storage, replication and the failure being considered.</p>
        </WorkshopAnswer>
        <h3>PostgreSQL lab: commit a batch and its checkpoint together</h3>
        <p>This disposable-session exercise models a destination balance and a pipeline checkpoint in the same PostgreSQL database. The temporary tables are visible only to this session. The first transaction represents a failed batch; the second represents a successful retry. The example uses integer cents to make the arithmetic easy to verify.</p>
        <WorkshopCode language="sql">{`CREATE TEMP TABLE lab_balance (account_id INTEGER PRIMARY KEY, cents INTEGER NOT NULL);
CREATE TEMP TABLE lab_checkpoint (name TEXT PRIMARY KEY, batch_no INTEGER NOT NULL);
INSERT INTO lab_balance VALUES (1, 1000);
INSERT INTO lab_checkpoint VALUES ('orders', 0);

-- A failure before commit: both updates are discarded.
BEGIN;
UPDATE lab_balance SET cents = cents - 100 WHERE account_id = 1;
UPDATE lab_checkpoint SET batch_no = 1 WHERE name = 'orders';
ROLLBACK;
SELECT cents, batch_no FROM lab_balance CROSS JOIN lab_checkpoint;

-- A successful retry: the data and checkpoint commit as one unit.
BEGIN;
UPDATE lab_balance SET cents = cents - 100 WHERE account_id = 1;
UPDATE lab_checkpoint SET batch_no = 1 WHERE name = 'orders';
COMMIT;
SELECT cents, batch_no FROM lab_balance CROSS JOIN lab_checkpoint;

DROP TABLE lab_checkpoint;
DROP TABLE lab_balance;`}</WorkshopCode>
        <p>Expected results: after rollback, cents is 1000 and batch_no is 0; after commit, cents is 900 and batch_no is 1. This demonstrates transaction scope, not a complete payment implementation. A real loader should verify affected-row counts, use a stable batch identity, apply constraints and handle authorization, insufficient funds and currency rules.</p>
        <p>Now consider three failure points. If the process fails before COMMIT, neither update becomes a committed result. If COMMIT succeeds but the acknowledgement is lost, the client must reconnect and inspect the durable checkpoint before deciding whether to replay. If the checkpoint is instead stored in an external service, the database cannot atomically commit both systems by itself: a crash can occur between the two writes. Use replay-safe destination writes, a documented ordering and reconciliation or an appropriate coordination protocol.</p>
        <p>Do not assume a monotonically increasing ID is always a safe checkpoint: late arrivals, gaps, reordering and multiple source partitions can invalidate that assumption. Define what the offset represents, retain enough source data for replay, and test the crash and retry paths against the deployed driver and isolation settings.</p>
        <p>References: <a href="https://docs.python.org/3/library/sqlite3.html">Python SQLite transaction control</a>, <a href="https://www.postgresql.org/docs/16/transaction-iso.html">PostgreSQL isolation</a>, <a href="https://www.postgresql.org/docs/16/runtime-config-wal.html">PostgreSQL WAL settings</a>, <a href="https://www.psycopg.org/docs/connection.html">psycopg2 connection contexts</a>, <a href="https://cloud.google.com/bigquery/docs/transactions">BigQuery transactions</a>, and <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadConsistency.html">DynamoDB read consistency</a>.</p>
      </DEWorkshop>

      <KeyTakeaways items={[
        'ACID describes atomicity, consistency, isolation and durability. Each guarantee must be understood in the context of a particular database, transaction boundary, configuration and failure model.',
        'Atomicity groups transactional database changes into a commit or rollback unit; it does not automatically include external calls, guarantee serial execution or prevent a committed request from being retried twice.',
        'Consistency depends on the invariants a system actually enforces. Database constraints, transactional application logic and validation complement one another; tests detect violations when they run.',
        'Isolation levels describe permitted concurrent behavior. PostgreSQL READ COMMITTED uses statement snapshots; REPEATABLE READ uses a transaction snapshot but can still have serialization anomalies; SERIALIZABLE transactions may require retries.',
        'Durability depends on commit, storage and replication settings. Synchronous WAL flush can protect against covered crashes, while asynchronous commit can lose recent acknowledged transactions. A commit is not a backup.',
        'Choose batch size and transaction scope based on correctness and measured operations. Independent batches need coordinated checkpoints and replay safety; full-dataset publication may require staging and a separate atomic step.',
        'Autocommit differs by client: psql enables it by default, while psycopg2 disables it. Understand driver context managers, explicit transaction boundaries, rollback and unknown commit outcomes.',
        'Snowflake standard-table keys and BigQuery PK/FK constraints may be informational, while Snowflake hybrid keys are enforced. Check product-specific behavior and do not treat dbt tests as automatic write-time constraints.',
        'BASE describes availability and eventual convergence at a high level. Cassandra and DynamoDB offer different configurable guarantees; validate source and connector behavior before choosing deduplication or read consistency.',
        'A retry after partial or uncertain processing can cause financial discrepancies without appropriate transaction boundaries, business keys, reconciliation and idempotency. The hypothetical settlement example also demonstrates that missing records and duplicates can have opposing effects.',
      ]} />


      {/* ── Next Module CTA ──────────────────────────────────────────────── */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '24px', marginTop: 40 }}>
        <p style={{ fontSize: 10, color: 'var(--muted)', letterSpacing: '.12em', textTransform: 'uppercase', fontFamily: 'var(--font-mono)', fontWeight: 700, margin: '0 0 10px' }}>
          What comes next
        </p>
        <p style={{ fontSize: 15, color: 'var(--text)', lineHeight: 1.85, margin: '0 0 20px' }}>
          Lesson 14 covers Python for data pipelines — file I/O at scale, REST APIs, exponential backoff, generators, and the patterns that separate scripts that break from pipelines that survive production.
        </p>
        <Link href="/learn/data-engineering/python-for-de" style={{ background: '#00e676', color: '#000', padding: '11px 24px', borderRadius: 7, fontWeight: 700, fontSize: 13, textDecoration: 'none', display: 'inline-block' }}>
          Lesson 14 → Python for Data Engineering
        </Link>
      </div>
    </LearnLayout>
  )
}
