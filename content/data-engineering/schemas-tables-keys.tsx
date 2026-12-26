import type { Metadata } from 'next'
import Link from 'next/link'
import { LearnLayout } from '@/components/content/LearnLayout'
import { Callout } from '@/components/content/Callout'
import { KeyTakeaways } from '@/components/content/KeyTakeaways'
import { DEWorkshop, WorkshopCode, WorkshopAnswer } from '@/components/content/DEWorkshop'

export const metadata: Metadata = {
  title: 'Schemas, Tables, Keys and Indexes — Data Engineering | Chaduvuko',
  description: 'Learn relational schemas, data types, constraints, keys, indexes, and practical data-quality checks.',
}

const sectionStyle = { marginBottom: 56 }
const paragraphStyle = { fontSize: 15, lineHeight: 1.9, marginBottom: 18 }
const headingStyle = { fontSize: 'clamp(20px, 2.5vw, 28px)', fontWeight: 900, marginBottom: 18 }
const subheadingStyle = { fontSize: 18, fontWeight: 800, margin: '28px 0 12px' }
const cardStyle = { background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: '20px 24px', marginBottom: 16 }

export default function SchemasTablesKeysModule() {
  return (
    <LearnLayout
      title="Schemas, Tables, Keys and Indexes"
      description="Model data at the right grain, protect relationships, and understand index trade-offs."
      section="Data Engineering — Lesson 12"
      readTime="40 min"
    >
      <section style={sectionStyle}>
        <h2 style={headingStyle}>Start with the meaning of a row</h2>
        <p style={paragraphStyle}>
          A fictional marketplace serves many independent shops. Each shop issues
          its own order numbers, so shop A and shop B can both have order 1.
          Before selecting a key or writing a join, state the <strong>grain</strong>:
          one order row represents one order within one shop. One order-line row
          represents one line within that order.
        </p>
        <p style={paragraphStyle}>
          Schemas, types, keys, constraints, and indexes describe and protect
          different parts of that design. Their behavior varies by database. SQL
          examples below use PostgreSQL syntax unless explicitly marked otherwise.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>1. Schemas and tables</h2>
        <p style={paragraphStyle}>
          In PostgreSQL, a database schema is a namespace containing objects such
          as tables and views. A table schema also means its structure: columns,
          types, and declared rules. Other systems use the word differently.
          Namespaces help organize objects, but permissions and retention must be
          configured explicitly; naming a schema "private" does not secure it.
        </p>
        <WorkshopCode language="sql">{`CREATE SCHEMA sales;

CREATE TABLE sales.orders (
    shop_id       BIGINT NOT NULL,
    order_id      BIGINT NOT NULL,
    amount_cents  BIGINT NOT NULL CHECK (amount_cents >= 0),
    status        TEXT NOT NULL CHECK (status IN ('placed', 'completed', 'cancelled')),
    created_at    TIMESTAMPTZ NOT NULL,
    updated_at    TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (shop_id, order_id)
);

SELECT shop_id, order_id, amount_cents
FROM sales.orders
WHERE shop_id = 10;`}</WorkshopCode>
        <p style={paragraphStyle}>
          The primary key is composite because order numbers are shop-scoped.
          The amount uses integer minor units for this example; real currency
          definitions, tax rules, refunds, and precision must be agreed with the
          business. A default is used when an insert omits a column; it does not
          automatically update <code>updated_at</code> on later updates. Use an
          explicit update policy and test it.
        </p>
        <Callout type="info">
          Constraints check specified rules, not whether an order is genuine or
          correctly priced. Some analytical systems accept informational constraints
          without enforcing them. Verify behavior for the actual table type.
        </Callout>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>2. Choose data types deliberately</h2>
        <h3 style={subheadingStyle}>Numbers and money</h3>
        <p style={paragraphStyle}>
          Integer types have finite ranges. Choose an ID or counter type for its
          source contract and expected growth, not a universal rule. Binary
          floating-point is approximate; for exact monetary accounting, use
          appropriately sized decimal values or integer minor units, with explicit
          currency, scale, and rounding rules. A decimal type cannot recover precision
          already lost in an earlier floating-point calculation.
        </p>
        <WorkshopCode>{`PostgreSQL examples:
SMALLINT       -32,768 to 32,767
INTEGER        -2,147,483,648 to 2,147,483,647
BIGINT         -9,223,372,036,854,775,808 to 9,223,372,036,854,775,807
NUMERIC(10,2)  up to 8 digits before and 2 after the decimal point
REAL / DOUBLE PRECISION  approximate binary floating-point

Example: 1250 minor units at scale 2 represents 12.50.
Store the currency and agree how rounding and refunds work.`}</WorkshopCode>
        <p style={paragraphStyle}>
          PostgreSQL identity columns and SERIAL use sequences to generate values.
          Generated values need a unique or primary-key constraint when uniqueness
          must be enforced; sequence values are not a gapless count of business
          events. For externally supplied identifiers, preserve the source's type
          and scope instead of assuming every identifier is a number.
        </p>
        <h3 style={subheadingStyle}>Dates and times</h3>
        <p style={paragraphStyle}>
          A date is a calendar date. A timestamp without time zone represents a
          local date and time but does not identify an instant without additional
          context. In PostgreSQL, <code>TIMESTAMPTZ</code> represents an instant:
          it is stored internally in UTC and displayed in the session time zone.
          The original zone name is not retained; store it separately if needed.
          Grouping an instant by day requires an explicit business time zone.
        </p>
        <WorkshopCode language="sql">{`-- PostgreSQL: choose the business day explicitly.
SELECT (created_at AT TIME ZONE 'America/New_York')::date AS business_day,
       COUNT(*)
FROM sales.orders
GROUP BY 1
ORDER BY 1;`}</WorkshopCode>
        <p style={paragraphStyle}>
          When migrating a naive timestamp, establish the original zone and
          investigate ambiguous or nonexistent daylight-saving times first. Do not
          silently attach a guessed zone. Some values, such as a future local
          appointment, legitimately require a local time and zone together.
        </p>
        <h3 style={subheadingStyle}>Text, JSON, and missing values</h3>
        <p style={paragraphStyle}>
          Use length limits when they express a real contract. PostgreSQL supports
          <code> TEXT</code>, <code>VARCHAR</code>, JSON, and JSONB with different
          properties; JSONB can be indexed, while JSON preserves input text details.
          An index is not created merely by choosing JSONB. NULL means a value is
          absent or unknown in context, not zero or an empty string. SQL comparisons
          with NULL use three-valued logic: use <code>IS NULL</code> to test it.
        </p>
        <WorkshopCode>{`TEXT / VARCHAR(n)  variable-length text; n is a character limit
CHAR(n)            fixed-length, blank-padded text in PostgreSQL
BOOLEAN            TRUE, FALSE, or NULL if the column is nullable
UUID               128-bit identifier; choose a generation strategy
DATE               calendar date without a time zone
INTERVAL           duration or calendar-relative interval
ARRAY / ENUM        useful for some domains; consider constraints and evolution`}</WorkshopCode>
        <p style={paragraphStyle}>
          A UUID can be generated without a shared sequence, but its version and
          generation method affect ordering, index behavior, and collision risk.
          Arrays and JSON can represent useful structured values; separate related
          tables can be preferable when elements need their own constraints,
          lifecycle, or frequent joins. Choose from access patterns and integrity needs.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>3. Primary, unique, and foreign keys</h2>
        <p style={paragraphStyle}>
          A primary key identifies a row using one or more columns. PostgreSQL
          permits at most one primary-key constraint per table, enforces non-null
          and uniqueness for it, and creates a unique B-tree index. Other unique
          constraints can protect alternate business keys. A table can exist without
          a primary key, but pipelines that require stable identity must define
          and test a suitable key.
        </p>
        <p style={paragraphStyle}>
          A <strong>natural key</strong> comes from the domain; a
          <strong> surrogate key</strong> is introduced for identification.
          Either can be appropriate. Generated IDs do not by themselves prevent
          two rows from representing the same business event. Document the source,
          scope, stability, and version of the key, and enforce or test the actual
          business grain separately.
        </p>
        <WorkshopCode language="sql">{`CREATE TABLE sales.order_lines (
    shop_id      BIGINT NOT NULL,
    order_id     BIGINT NOT NULL,
    line_number  INTEGER NOT NULL,
    quantity     INTEGER NOT NULL CHECK (quantity > 0),
    PRIMARY KEY (shop_id, order_id, line_number),
    FOREIGN KEY (shop_id, order_id)
      REFERENCES sales.orders (shop_id, order_id)
      ON DELETE RESTRICT
);

-- Join on the complete parent key, not order_id alone.
SELECT o.shop_id, o.order_id, l.line_number, l.quantity
FROM sales.orders AS o
JOIN sales.order_lines AS l
  ON l.shop_id = o.shop_id AND l.order_id = o.order_id;`}</WorkshopCode>
        <p style={paragraphStyle}>
          A PostgreSQL foreign key can reference an eligible unique key as well as a
          primary key. Nullable foreign-key columns may allow missing relationships;
          use NOT NULL when the relationship is required. Delete actions such as
          RESTRICT, CASCADE, or SET NULL have different consequences; choose from
          the lifecycle and retention requirements, not convenience.
        </p>
        <p style={paragraphStyle}>
          NULL behavior in unique constraints is engine-specific. PostgreSQL normally
          permits multiple NULLs in a unique column; supported versions also provide
          <code> NULLS NOT DISTINCT</code> for a different rule. Composite and
          nullable foreign keys also have match rules worth checking.
        </p>
        <h3 style={subheadingStyle}>Delete actions are business decisions</h3>
        <WorkshopCode>{`RESTRICT   Reject a parent deletion when dependent rows exist.
CASCADE    Delete dependent rows with the parent.
SET NULL   Clear referencing columns; they must permit NULL.
SET DEFAULT Apply column defaults; the resulting reference must be valid.
NO ACTION  Check referential integrity; PostgreSQL can defer the check
           when the constraint is declared deferrable.`}</WorkshopCode>
        <p style={paragraphStyle}>
          For example, retaining an order after a customer is removed may require a
          distinct anonymization or archival workflow. Test the chosen action and
          data-retention policy; do not assume CASCADE is appropriate for financial records.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>4. Constraints and validation</h2>
        <p style={paragraphStyle}>
          NOT NULL, CHECK, UNIQUE, PRIMARY KEY, and FOREIGN KEY express different
          rules. In PostgreSQL a CHECK succeeds when its expression is true
          <em> or unknown</em>; add NOT NULL if NULL must be rejected. A rejected
          write must be surfaced and handled by the pipeline. Constraints are not
          a substitute for reconciliation or business-level validation.
        </p>
        <WorkshopCode language="sql">{`-- Detect duplicate business keys before adding a constraint.
SELECT shop_id, order_id, COUNT(*) AS copies
FROM staging.orders
GROUP BY shop_id, order_id
HAVING COUNT(*) > 1;

-- Detect non-null references with no matching parent.
SELECT l.shop_id, l.order_id, l.line_number
FROM staging.order_lines AS l
LEFT JOIN staging.orders AS o
  ON o.shop_id = l.shop_id AND o.order_id = l.order_id
WHERE o.order_id IS NULL;`}</WorkshopCode>
        <p style={paragraphStyle}>
          The second query assumes both child key columns and the matched parent
          order ID should be non-null; test missing keys separately. Resolve
          existing duplicates, nulls, and orphans before enforcing a new rule.
          In Snowflake standard tables, primary, unique, and foreign keys are
          informational, while NOT NULL and CHECK are enforced; hybrid-table rules
          differ. Scheduled tests detect problems but are not the same as
          rejecting every invalid write at insertion time.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>5. Indexes and query plans</h2>
        <p style={paragraphStyle}>
          An index is an additional access structure, not the table itself. A
          PostgreSQL B-tree can help locate rows for equality and range predicates,
          but each index takes storage and can add write and maintenance cost.
          The planner may prefer a sequential scan when many rows are needed or
          a table is small. A foreign key does not automatically create an index
          on its referencing columns in PostgreSQL.
        </p>
        <WorkshopCode language="sql">{`CREATE INDEX orders_shop_created_idx
ON sales.orders (shop_id, created_at);

EXPLAIN (ANALYZE, BUFFERS)
SELECT order_id, amount_cents
FROM sales.orders
WHERE shop_id = 10
  AND created_at >= TIMESTAMPTZ '2026-03-01 00:00:00+00'
  AND created_at <  TIMESTAMPTZ '2026-04-01 00:00:00+00';`}</WorkshopCode>
        <p style={paragraphStyle}>
          The leading equality on shop_id and range on created_at are a plausible
          match for this B-tree order, not a promise that the optimizer will choose
          it. Use representative data, current statistics, and measured plans.
          EXPLAIN ANALYZE executes the statement: use extra care with writes.
          Query plans and index capabilities differ across engines.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>6. Modeling, traceability, and safe changes</h2>
        <p style={paragraphStyle}>
          Normalization can reduce duplicated facts and update anomalies by separating
          related entities. Denormalized or aggregated models can simplify recurring
          analytical queries, but need clear refresh, history, and reconciliation
          rules. Neither a "silver" nor a "gold" label mandates one design.
          Joining multiple one-to-many tables can multiply rows and inflate sums;
          aggregate at the intended grain before combining them.
        </p>
        <h3 style={subheadingStyle}>Normalization through an order example</h3>
        <WorkshopCode>{`Starting point: order_id, shop_id, shop_name, product_id,
                product_name, quantity, unit_price
One row represents one product line on an order.

Separate stable entities and relationships:
shops        (shop_id, shop_name)
products     (product_id, product_name)
orders       (shop_id, order_id, created_at)
order_lines  (shop_id, order_id, line_number, product_id,
              quantity, unit_price_at_order)

The price at the time of purchase is a historical fact. It need not
change when the current product price changes.`}</WorkshopCode>
        <p style={paragraphStyle}>
          Informally, first normal form uses values appropriate to each attribute's
          domain rather than repeating groups; second normal form avoids partial
          dependencies of non-key attributes on a composite candidate key; third
          normal form addresses inappropriate transitive dependencies. These are
          design principles, not an instruction to remove useful historical facts.
          Record the grain and candidate keys before judging a particular design.
        </p>
        <p style={paragraphStyle}>
          For a frequently used dashboard, a daily summary can pre-aggregate order
          totals by shop and day. Specify whether the shop name reflects the order
          date or the current name, how late orders and refunds are handled, and
          how the summary is rebuilt. A fast query with an undefined grain can be
          wrong even if its underlying tables are normalized.
        </p>
        <p style={paragraphStyle}>
          Traceability may include source identifiers, source event time, ingestion
          time, and run ID. Define what each timestamp means and how it is populated;
          a database insertion timestamp is not necessarily when an event happened.
          Not every table needs the same audit fields, and a soft-delete flag does
          not physically remove data from backups or downstream copies.
        </p>
        <h3 style={subheadingStyle}>Versioned source records</h3>
        <p style={paragraphStyle}>
          When an upstream system changes field names, retain a schema-version
          identifier and a link to the original batch where policy permits. Map
          known versions explicitly, validate the resulting types, and quarantine
          unknown versions. Do not silently map an unrecognized version to NULL
          and publish the result as valid.
        </p>
        <WorkshopCode>{`Source v1: {"orderId": 101, "total_cents": 1250}
Source v2: {"order_id": 101, "total_cents": 1250}
Canonical:  order_id = 101, amount_cents = 1250

Unknown v3 → quarantine batch or records, alert owner, review contract.
After a mapping is approved → replay and reconcile affected records.`}</WorkshopCode>
        <h3 style={subheadingStyle}>A cautious migration</h3>
        <ol style={{ ...paragraphStyle, paddingLeft: 24 }}>
          <li>Document the business key, current quality, null handling, and expected consumers.</li>
          <li>Check for duplicates, missing references, invalid values, and incompatible timestamps.</li>
          <li>Plan backfill and deployment for concurrent writers; test locks and rollback in staging.</li>
          <li>Apply the change using the engine's supported migration method and verify constraints.</li>
          <li>Reconcile counts and business totals, monitor failures, and retain a tested recovery plan.</li>
        </ol>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>Common failures and how to investigate</h2>
        {[
          {
            q: 'A unique constraint rejects an order during a replay',
            a: 'Check the complete source key and compare payloads. An exact replay may be safely ignored or upserted under a documented policy; a different event with an incorrectly chosen key must not be discarded. Protect newer versions from out-of-order updates.',
          },
          {
            q: 'A foreign-key insert fails',
            a: 'The referenced parent may not have arrived, the key may be wrong, or the source may contain an orphan. Check the full composite key and load order, quarantine or retry where appropriate, and reconcile. Do not disable the constraint simply to make the load appear successful.',
          },
          {
            q: 'A numeric field overflows',
            a: 'Inspect the incoming value, currency and units, then compare them with the declared precision and scale. Correct a unit or source error if present; if the domain genuinely needs a wider type, plan a tested migration and validate consumers.',
          },
          {
            q: 'Two analysts report different daily counts',
            a: 'Check the reporting time zone, cutoff, daylight-saving transition, source timestamp meaning, filters, and data freshness. Agree on the business-day definition before changing timestamp types.',
          },
          {
            q: 'SUM differs from the expected total',
            a: 'Check NULL counts, currency and units, filters, missing source rows, duplicates, and join fan-out. COUNT(*) and COUNT(amount) reveal different things; neither alone establishes the correct financial total.',
          },
        ].map((item) => (
          <div key={item.q} style={cardStyle}>
            <h3 style={{ fontSize: 15, fontWeight: 800, marginBottom: 10 }}>{item.q}</h3>
            <p style={{ ...paragraphStyle, marginBottom: 0 }}>{item.a}</p>
          </div>
        ))}
      </section>

      <section style={sectionStyle} data-toc-kind="prep">
        <h2 style={headingStyle}>Interview practice</h2>
        {[
          {
            q: 'Why is order_id alone not a safe key in this marketplace?',
            a: 'Order numbers are unique only within a shop. A join or deduplication using order_id alone can merge different shops or multiply rows. Use the complete business scope, such as (shop_id, order_id).',
          },
          {
            q: 'Does a surrogate key prevent duplicate business events?',
            a: 'No. Two rows can have different generated IDs and still describe the same event. Define and enforce or test a separate stable event or business key.',
          },
          {
            q: 'Does CHECK (amount > 0) reject NULL in PostgreSQL?',
            a: 'No. A CHECK passes when its expression is true or unknown. Add NOT NULL if a missing amount is invalid.',
          },
          {
            q: 'Why might a database ignore an index?',
            a: 'The optimizer estimates that another plan costs less. Table size, selectivity, statistics, join shape, and available indexes matter. Inspect a representative plan rather than assuming an index guarantees speed.',
          },
          {
            q: 'What does TIMESTAMPTZ preserve in PostgreSQL?',
            a: 'It represents an instant, stored internally in UTC and rendered in the session time zone. It does not retain the input zone name; retain that separately if the business needs it.',
          },
        ].map((item) => (
          <div key={item.q} style={cardStyle}>
            <h3 style={{ fontSize: 15, fontWeight: 800, marginBottom: 10 }}>{item.q}</h3>
            <p style={{ ...paragraphStyle, marginBottom: 0 }}>{item.a}</p>
          </div>
        ))}
      </section>

      <DEWorkshop title="Find the key that is unique only inside one tenant"
        objective="Declare keys at the business grain and test a concrete referential-integrity failure."
        prerequisites="Basic SQL and Python. This example uses Python's built-in SQLite.">
        <p>Two shops both issue order number 1. The composite key preserves both valid orders. SQLite foreign-key enforcement is enabled explicitly for this connection; behavior can differ in other databases.</p>
        <WorkshopCode language="python" expectedOutput={"orders=2\nrejected orphan line"}>{`import sqlite3

db = sqlite3.connect(":memory:")
db.execute("PRAGMA foreign_keys = ON")
db.executescript("""
CREATE TABLE orders (
  tenant_id TEXT NOT NULL, order_id INTEGER NOT NULL,
  PRIMARY KEY (tenant_id, order_id)
);
CREATE TABLE lines (
  tenant_id TEXT NOT NULL, order_id INTEGER NOT NULL, line_id INTEGER NOT NULL,
  PRIMARY KEY (tenant_id, order_id, line_id),
  FOREIGN KEY (tenant_id, order_id) REFERENCES orders(tenant_id, order_id)
);
""")
db.executemany("INSERT INTO orders VALUES (?, ?)", [("A", 1), ("B", 1)])
print(f"orders={db.execute('SELECT COUNT(*) FROM orders').fetchone()[0]}")
try:
    db.execute("INSERT INTO lines VALUES ('C', 1, 1)")
except sqlite3.IntegrityError:
    print("rejected orphan line")
else:
    raise AssertionError("foreign key was not enforced")
db.close()`}</WorkshopCode>
        <h3>Practice: see join fan-out</h3>
        <p>This separate in-memory example joins one order with two lines and three payment attempts. Count the resulting rows and compare the incorrect order-total sum with the independent order total.</p>
        <WorkshopCode language="python" expectedOutput={"joined_rows=6\nincorrect_sum=6000\norder_total=1000"}>{`import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE orders (id INTEGER PRIMARY KEY, amount_cents INTEGER);
CREATE TABLE lines (order_id INTEGER, line_id INTEGER);
CREATE TABLE attempts (order_id INTEGER, attempt_id INTEGER);
INSERT INTO orders VALUES (1, 1000);
INSERT INTO lines VALUES (1, 1), (1, 2);
INSERT INTO attempts VALUES (1, 1), (1, 2), (1, 3);
""")
rows, inflated = db.execute("""
SELECT COUNT(*), SUM(o.amount_cents)
FROM orders o
JOIN lines l ON l.order_id = o.id
JOIN attempts a ON a.order_id = o.id
""").fetchone()
total = db.execute("SELECT SUM(amount_cents) FROM orders").fetchone()[0]
print(f"joined_rows={rows}")
print(f"incorrect_sum={inflated}")
print(f"order_total={total}")
db.close()`}</WorkshopCode>
        <p>Aggregate each child at the order grain before joining, and define which payment attempts count as completed. Do not repair fan-out by blindly applying DISTINCT to a monetary amount: different orders can have the same amount.</p>
        <h3>Practice: identity and retries</h3>
        <p>A retry inserts the same shop order twice, each time with a different generated row ID. Will the surrogate key prevent double-counting? How should the pipeline respond?</p>
        <WorkshopAnswer>
          <p>No. The IDs identify stored rows, not necessarily different orders. Keep a unique constraint or quality test at the actual business grain, and make retries idempotent. Decide whether events represent current state or versioned history before choosing a merge key.</p>
          <p>For a late or out-of-order update, do not blindly overwrite a newer record: use source-defined versions or ordering and reconcile against the source. A duplicate-key error deserves investigation, not automatic deletion of a potentially distinct event.</p>
        </WorkshopAnswer>
        <h3>Official references</h3>
        <ul>
          <li><a href="https://www.postgresql.org/docs/17/ddl-constraints.html">PostgreSQL constraints</a> and <a href="https://www.postgresql.org/docs/17/ddl-default.html">default values</a></li>
          <li><a href="https://www.postgresql.org/docs/17/datatype-datetime.html">PostgreSQL date/time types</a> and <a href="https://www.postgresql.org/docs/17/datatype-json.html">JSON types</a></li>
          <li><a href="https://www.postgresql.org/docs/17/indexes-multicolumn.html">PostgreSQL multicolumn indexes</a> and <a href="https://www.postgresql.org/docs/17/using-explain.html">EXPLAIN</a></li>
          <li><a href="https://www.sqlite.org/foreignkeys.html">SQLite foreign-key support</a> and <a href="https://docs.snowflake.com/en/sql-reference/constraints-overview">Snowflake constraint behavior</a></li>
        </ul>
      </DEWorkshop>

      <KeyTakeaways items={[
        'Define row grain and the scope of identity before choosing keys or joining tables.',
        'A namespace organizes objects; permissions, retention, and quality policies require explicit configuration.',
        'Choose types for their domain: money needs explicit precision and rounding, while time analysis needs a defined time zone.',
        'A surrogate row ID does not guarantee uniqueness of the underlying business event.',
        'Constraint enforcement and NULL behavior vary across databases and table types; validate the actual target.',
        'Indexes can speed suitable queries but add write and storage costs; inspect representative plans.',
        'Normalize or denormalize according to workload, update semantics, history, and reconciliation requirements.',
      ]} />

      <div style={{ ...cardStyle, marginTop: 40 }}>
        <p style={{ ...paragraphStyle, marginBottom: 20 }}>Lesson 13 explores ACID properties and transactions.</p>
        <Link href="/learn/data-engineering/acid-transactions" style={{ background: '#00e676', color: '#000', padding: '11px 24px', borderRadius: 7, fontWeight: 700, fontSize: 13, textDecoration: 'none', display: 'inline-block' }}>
          Lesson 13 → ACID Properties and Transactions
        </Link>
      </div>
    </LearnLayout>
  )
}
