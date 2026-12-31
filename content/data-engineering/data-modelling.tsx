import type { Metadata } from 'next'
import { LearnLayout } from '@/components/content/LearnLayout'
import Link from 'next/link'
import { Callout } from '@/components/content/Callout'
import { KeyTakeaways } from '@/components/content/KeyTakeaways'
import { DEWorkshop, WorkshopCode, WorkshopAnswer } from '@/components/content/DEWorkshop'

export const metadata: Metadata = {
  title: 'Data Modelling — Dimensional Modelling, Star Schema, Facts and Dimensions | Chaduvuko',
  description: 'Data modelling for analytics — dimensional modelling from first principles, star schema, fact table types, dimension attributes, surrogate keys, conformed dimensions, and the modern wide-table pattern.',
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

export default function DataModellingModule() {
  return (
    <LearnLayout
      title="Data Modelling — Dimensional Modelling, Star Schema, Facts and Dimensions"
      description="Dimensional modelling from first principles — grain, fact types, dimension design, surrogate keys, conformed dimensions, and the modern wide-table pattern."
      section="Data Engineering — Lesson 37"
      readTime="65 min"
    >

      {/* ── Part 01 ───────────────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 01 — Why the Model Determines Everything Downstream" />
        <SectionTitle>Data Modelling — The Design Decision That Compounds</SectionTitle>

        <Para>
          Data modelling is the discipline of organising data into structures that
          serve analytical questions efficiently and accurately. A poorly modelled
          Gold layer means analysts write complex SQL for simple questions, BI tools
          are slow, metrics disagree across reports, and the platform accrues
          technical debt that compounds every quarter. A well-modelled Gold layer
          means analysts answer new questions with familiar patterns, and the model
          can support responsive dashboards when the workload, engine, storage
          layout, and caching permit it. A shared metric definition helps teams
          produce consistent results for the same data snapshot and time basis;
          it does not make changing data or different business assumptions identical.
        </Para>

        <Para>
          This lesson covers dimensional modelling — a widely used approach for
          analytical data modelling that Ralph Kimball and other practitioners
          developed and documented through the 1990s and beyond. It remains useful
          in 2026, but it is not the only valid framework for every data platform,
          team, or workload. It also covers the wide-table pattern as a possible
          complement to a star schema or, when its trade-offs fit, an alternative
          serving model in lakehouse architectures.
        </Para>

        <HighlightBox>
          <div style={{ fontSize: 14, fontWeight: 800, color: 'var(--text)', fontFamily: 'var(--font-display)', marginBottom: 16 }}>
            The three foundational concepts of dimensional modelling
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
            {[
              { concept: 'Facts', color: '#00e676', def: 'Measurements recorded at a declared grain — often numeric measures such as revenue, quantity, or duration. Factless fact tables instead record that an event or relationship existed.', example: 'One row per order. Columns: order_amount, discount_amount, delivery_fee.' },
              { concept: 'Dimensions', color: '#7b61ff', def: 'The context around a fact — who, what, where, when, why. Descriptive attributes joined to the fact table.', example: 'dim_customer: customer_id, name, city, tier. dim_store: store_id, name, city, region.' },
              { concept: 'Grain', color: '#f97316', def: 'The precise definition of what one row in the fact table represents. The most important design decision — all others follow from it.', example: '"One row per order line item" is a different grain from "one row per order."' },
            ].map((item) => (
              <div key={item.concept} style={{ background: 'var(--bg2)', border: `1px solid ${item.color}30`, borderTop: `3px solid ${item.color}`, borderRadius: 10, padding: '16px 18px' }}>
                <div style={{ fontSize: 14, fontWeight: 800, color: item.color, fontFamily: 'var(--font-display)', marginBottom: 6 }}>{item.concept}</div>
                <div style={{ fontSize: 12, color: 'var(--text)', lineHeight: 1.6, marginBottom: 8 }}>{item.def}</div>
                <div style={{ fontSize: 11, color: item.color, fontFamily: 'var(--font-mono)', borderTop: '1px solid var(--border)', paddingTop: 8 }}>e.g. {item.example}</div>
              </div>
            ))}
          </div>
        </HighlightBox>

        <TryThis>
          Pick any table you query regularly and try to state its grain in one
          sentence: &ldquo;each row represents ___.&rdquo; If you can&rsquo;t state it cleanly, or
          if two columns seem to disagree about what one row means, that table
          has a grain problem — exactly what Part 02 is about.
        </TryThis>
      </section>

      <Divider />

      {/* ── Part 02 ───────────────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 02 — Grain" />
        <SectionTitle>Grain — The Most Important Decision in Dimensional Modelling</SectionTitle>

        <Para>
          The grain of a fact table is the precise definition of what one row
          represents. Declaring the grain before any other design decision is the
          first and most critical step. Every column must be true at that grain.
          Violating the grain — mixing measurements at different levels of
          granularity — is the most common modelling mistake and the hardest to fix.
        </Para>

        <SubSubTitle>Three grain options for the same platform</SubSubTitle>

        <CodeBox label="Order grain vs. line-item grain — what's valid at each">{`OPTION A: One row per order
  Grain declaration: "Each row represents one order placed by a customer"
  Valid fact columns: order_amount, discount_amount, delivery_fee, num_items
  Valid dimension FKs: customer_sk, store_sk, order_date_sk, payment_method_sk

  VIOLATES this grain:
    product_id  ✗ — an order has many products (that is the line-item grain)
    promo_code  ✗ — an order might have multiple promos

OPTION B: One row per order line item
  Grain declaration: "Each row represents one product line within one order"
  Valid facts: line_quantity, line_amount, line_discount
  Valid FKs:   order_sk, product_sk, customer_sk, store_sk, date_sk

  VIOLATES this grain:
    delivery_fee  ✗ — delivery applies to the whole order, not each line`}</CodeBox>

        <SubSubTitle>A third option, and how to choose</SubSubTitle>

        <CodeBox label="Delivery-event grain, and the rule for picking the right one">{`OPTION C: One row per delivery event
  Grain: "Each row represents one delivery attempt for one order"
  Valid facts: delivery_duration_mins, distance_km, driver_rating

CHOOSING THE GRAIN:
  Ask: what business questions must be answered at the most atomic level?
  "What is total revenue by store per day?" → order grain ✓
  "Which products sell most?" → line item grain ✓

  RULE: declare the atomic grain first. Higher-level summaries are derived
  by aggregating. You CANNOT disaggregate — a sum at order level cannot
  tell you which product within the order contributed what.`}</CodeBox>

        <Output>{`Common mistake: choosing order grain, then adding product_id "sometimes."
Adding product_id forces multiple rows per order → secretly changes grain
to line-item without declaring it → SUM(order_amount) double-counts.
Declare the grain explicitly and keep every column honest to it.`}</Output>
      </section>

      <Divider />

      {/* ── Part 03 ───────────────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 03 — Fact Table Types" />
        <SectionTitle>Fact Tables — Three Process Types, Plus Factless Patterns</SectionTitle>

        <Para>
          Fact tables are not all alike. Kimball's classic process-grain
          classification distinguishes transaction, periodic snapshot, and
          accumulating snapshot fact tables. Factless fact tables are another
          important pattern: they record events or relationships without numeric
          measures, but are not a fourth mutually exclusive process type. Choosing
          a grain and pattern that do not match the business process makes the
          resulting model harder to use correctly.
        </Para>

        <SubSubTitle>Transaction facts and periodic snapshots</SubSubTitle>

        <CodeBox label="One row per event, vs. one row per entity per period">{`TYPE 1: TRANSACTION FACT TABLE (most common)
  One row per business transaction event. Often append-oriented; corrections,
  reversals, or source restatements need an explicit audit and replay policy.
  Row count grows with business volume.

  fct_orders:
    order_sk, customer_sk, store_sk, order_date_sk, payment_method_sk
    order_amount DECIMAL, discount_amount DECIMAL, delivery_fee DECIMAL
    num_items INT, is_first_order BOOLEAN, status VARCHAR(20)

  Use when: measuring events that occurred — orders, payments, clicks.


TYPE 2: PERIODIC SNAPSHOT FACT TABLE
  One row per reporting entity per predefined time period.
  Measures may describe period-end state or activity during the period;
  label those meanings separately because their aggregation rules differ.
  Usually appends a new snapshot for each period; restatement and replacement
  behavior must be stated when a period is recomputed.
  Dense coverage row count = eligible entities × time periods; eligibility
  rules and deliberately sparse snapshots must be documented.

  fct_daily_inventory:
    snapshot_date_sk INT, product_sk BIGINT, store_sk BIGINT
    units_on_hand INT (period-end balance)
    units_received INT, units_sold INT (daily activity flows)

  Use when: reporting recurring state or period totals — inventory levels,
            account balances, open tickets, units received/sold.
            Ask "how many at the period end?" vs. "how much during the period?"`}</CodeBox>

        <SubSubTitle>Accumulating snapshots and factless fact tables</SubSubTitle>

        <CodeBox label="One row per process lifecycle, vs. no numeric facts at all">{`TYPE 3: ACCUMULATING SNAPSHOT FACT TABLE
  One row per business process instance — updated as process progresses.
  Row count = number of process instances (not events).

  fct_order_fulfillment:
    order_sk BIGINT
    placed_date_sk INT, confirmed_date_sk INT, picked_up_date_sk INT,
    delivered_date_sk INT, cancelled_date_sk INT
    current_status VARCHAR(20)
    confirm_lag_minutes DECIMAL, delivery_minutes DECIMAL

  Use when: tracking multi-step processes — order fulfillment, loan approvals.
  Rows are updated as stages complete — unlike the usual append-oriented
  transaction fact. Keep the process key, milestone rules, and correction
  history explicit if prior states must be reconstructed.


FACTLESS FACT TABLE:
  No numeric facts — just dimension FKs recording that an event occurred.

  fct_promotional_coverage:
    promo_date_sk INT, product_sk BIGINT, store_sk BIGINT, promotion_sk BIGINT
    (no numeric columns — the ROW EXISTING is the fact)

  Use when: "Did this product run this promotion at this store on this date?"
            Or to record eligible coverage / a many-to-many relationship.
  A bridge table is a related modeling pattern, not automatically the same
  thing as a factless event table; it may need weights or effective dates.
  Query shape (pseudocode; use a sales fact at the matching product/store/date grain):
    LEFT JOIN a sales model at product/store/date grain
      ON sales.date_sk = promo.promo_date_sk
     AND sales.product_sk = promo.product_sk
     AND sales.store_sk = promo.store_sk
    WHERE sales.product_sk IS NULL
  An order-grain fact cannot answer this product-grain question unless its
  line items are modeled or aggregated to the matching grain first.`}</CodeBox>

        <SubTitle>Additive, semi-additive, and non-additive facts</SubTitle>

        <CodeBox label="Which facts can be summed across which dimensions">{`ADDITIVE: can be summed across ALL dimensions
  order_amount, delivery_fee: fully additive.
          This assumes compatible units, currencies, and business definitions, and
          that joins preserve the declared grain. Many numeric measures are not additive.
          Preserve atomic detail when it is needed for future questions; aggregates
          are also valid when their grain and intended use are explicitly declared.

SEMI-ADDITIVE: can be summed across SOME dimensions (not time)
  units_on_hand (inventory):
    SUM across stores ✓ (total inventory across all stores on one day)
    SUM across dates  ✗ (Mon + Tue + Wed inventory is meaningless)
            Across time, choose a measure that matches the question: period-end balance,
            time-weighted average, minimum, or maximum may each be useful in context.
            AVG, MAX, and MIN are not interchangeable defaults.

NON-ADDITIVE: cannot be meaningfully summed across ANY dimension
  is_first_order (boolean):  COUNT(WHERE is_first_order = TRUE)
  cancellation_rate (ratio): compute from numerator/denominator at query time

          RULE: do not sum or casually average a stored ratio across a different grain.
          Keep the numerator and denominator available, and recompute the ratio when
          rolling up or when the denominator can change. A ratio may be materialized
          for a declared grain and snapshot, provided its meaning and refresh policy
          are explicit and consumers do not treat it as an additive measure.

DEGENERATE DIMENSIONS:
  A dimension with only one attribute (the key itself), no descriptive context.
  Store it directly in the fact table — no separate dimension table needed.
  Examples: order_number, invoice_number, transaction_id.
  fct_orders.order_number VARCHAR(50) — no dim_order_number table.`}</CodeBox>
      </section>

      <Divider />

      {/* ── Part 04 ───────────────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 04 — Dimension Tables" />
        <SectionTitle>Dimension Tables — The Context That Makes Facts Meaningful</SectionTitle>

        <Para>
          A fact without context is just a number. $38 has no analytical value
          until you know it was an order from a premium customer in Seattle at
          a FreshCart store on a weekday evening. Dimension tables provide that
          context. Understanding what belongs in dimensions, how to structure them,
          and how surrogate keys work is essential for building models analysts can
          use intuitively.
        </Para>

        <SubSubTitle>dim_customer — SCD2-tracked attributes and a pseudonymous identifier</SubSubTitle>

        <CodeBox label="PostgreSQL-style dimension DDL with a hashed key and version tracking">{`CREATE TABLE gold.dim_customer (
    customer_sk         VARCHAR(32) NOT NULL PRIMARY KEY,  -- hash key in this dbt example
    customer_id         BIGINT      NOT NULL,              -- natural key
    customer_name       VARCHAR(200),
    email_hashed        VARCHAR(64) NOT NULL,   -- pseudonymous; still sensitive data
    registration_date   DATE,
    city                VARCHAR(100),
    state               VARCHAR(50),
    region              VARCHAR(50),            -- hierarchy: city → state → region
    tier                VARCHAR(20),            -- standard/silver/gold/platinum
    acquisition_channel VARCHAR(50),
    -- SCD Type 2 tracking:
    valid_from          TIMESTAMPTZ NOT NULL,   -- example assumes normalized UTC timestamps
    valid_to            TIMESTAMPTZ,            -- exclusive end; NULL = current version
    is_current          BOOLEAN     NOT NULL DEFAULT TRUE,
    dim_updated_at      TIMESTAMPTZ NOT NULL
);`}</CodeBox>

        <SubSubTitle>dim_date — often pre-built and conformed where calendar meanings agree</SubSubTitle>

        <CodeBox label="A complete calendar dimension, generated once">{`CREATE TABLE gold.dim_date (
    date_sk        INT  NOT NULL PRIMARY KEY,  -- integer YYYYMMDD: 20260317
    full_date      DATE NOT NULL,
    day_of_week    INT  NOT NULL,   -- 1=Monday, 7=Sunday
    day_name       VARCHAR(10),
    week_of_year   INT,
    month_number   INT,
    month_name     VARCHAR(10),
    quarter        INT,
    year           INT,
    fiscal_year    INT,
    is_weekday     BOOLEAN,
    is_holiday     BOOLEAN,
    holiday_name   VARCHAR(100),   -- 'Thanksgiving', 'Independence Day', ...
    season         VARCHAR(20)     -- 'holiday', 'regular', 'summer'
);
-- Inclusive range 2000-01-01 through 2030-12-31 contains 11,323 dates.
-- dbt_utils.date_spine excludes end_date, so use 2031-01-01 to include 2030-12-31.
-- dbt: {{ dbt_utils.date_spine(datepart="day", start_date="'2000-01-01'",
--         end_date="'2031-01-01'") }}`}</CodeBox>

        <SubSubTitle>dim_store — a denormalised hierarchy in one table</SubSubTitle>

        <CodeBox label="Why the hierarchy lives in one table, not three">{`CREATE TABLE gold.dim_store (
    store_sk       BIGINT      NOT NULL PRIMARY KEY,
    store_id       VARCHAR(10) NOT NULL,   -- natural key: 'ST001'
    store_name     VARCHAR(200),
    store_type     VARCHAR(50),            -- 'dark_store', 'franchise', 'owned'
    city           VARCHAR(100),
    market_size    VARCHAR(20),            -- 'major_metro', 'mid_size', 'small_market'
    state          VARCHAR(50),
    region         VARCHAR(50),            -- hierarchy all in ONE table (not snowflaked)
    latitude       DECIMAL(9,6),
    longitude      DECIMAL(9,6),
    opening_date   DATE,
    is_active      BOOLEAN
);

-- This example embeds city, state, and region directly (denormalised).
-- A separate dim_city creates a snowflaked hierarchy and another join.
-- Choose that shape only when reuse, ownership, storage, or query needs justify it;
-- measure the actual workload instead of treating either shape as universally best.
-- Analysts can filter by dim_store.region without a separate city join.`}</CodeBox>

        <Para>
          The hashed email column above is not a masking or anonymization guarantee.
          Email addresses have guessable structure, so an unsalted deterministic
          hash can often be tested against candidate addresses; a token may still
          identify a person when it can be linked back or combined with other data.
          Minimize collection, restrict access, define retention, and select an
          approved tokenization or pseudonymization design for the applicable
          privacy regime. Hashing alone does not remove privacy obligations.
        </Para>

        <SubTitle>Surrogate keys vs natural keys — choose the identifier for the model</SubTitle>

        <SubSubTitle>Reason 1-2 — SCD2 support and source-system independence</SubSubTitle>

        <CodeBox label="Why point-in-time accuracy and schema-change resilience both depend on surrogates">{`        NATURAL KEY: identifier from a source system (customer_id = 4201938)
        SURROGATE KEY: a generated model identifier for a dimension row/version.
          It is often an integer, but a deterministic hash may be a string key.
          It is one option for row identity, not a requirement for every dimension.

REASON 1: SCD Type 2 — each historical version needs a unique key
  Customer 4201938 moved from Seattle to Austin on 2026-02-01.
  dim_customer has two rows:
    customer_sk=1, city='Seattle', valid_from=2024-01-15, valid_to=2026-02-01
    customer_sk=2, city='Austin',  valid_from=2026-02-01, valid_to=NULL

  Fact table stores customer_sk at load time:
    Order placed 2026-01-10: stored customer_sk=1 → city='Seattle' ✓
    Order placed 2026-03-01: stored customer_sk=2 → city='Austin' ✓

  A fact can store the version's surrogate key, or a query can use an explicit
  natural-key plus effective-time range predicate to select that version.
  Joining only on customer_id matches BOTH dimension rows.
  Filtering that join to is_current=TRUE makes past orders show 'Austin';
  filtering a fact's stored historical surrogate key to current rows can instead
  drop those past facts entirely.

REASON 2: Source system independence
  Source migrates customer_id from integer to UUID in 2027.
  A stable warehouse key or mapping layer can keep fact references independent
  of that source change. Without one, a durable source-qualified key or explicit
  migration may be needed; the impact depends on how identifiers are modeled.
  With the example's customer_sk, fact references remain unchanged while the
  source identifier mapping in dim_customer is updated.`}</CodeBox>

        <SubSubTitle>Reason 3-4 — multi-source integration and key-representation trade-offs</SubSubTitle>

        <CodeBox label="Preventing key collisions across systems, and why integer joins win">{`REASON 3: Multiple source system integration
  FreshCart acquires a competitor. Both had customer_id = 4201938.
          Include source identity in the natural-key mapping, or assign distinct
          warehouse keys to distinct entities. A surrogate key avoids a key collision,
          but it does NOT decide whether two source records represent the same person;
          entity resolution still needs its own rules and evidence.

REASON 4: Join performance
          Key width and comparison costs depend on the database and its storage/optimizer.
          For example, BigQuery documents INT64 joins as cheaper than STRING joins, but
          that is product-specific guidance—not a universal complexity or speed guarantee.
          Inspect query plans and benchmark representative data before choosing a key
          representation solely for performance.

SURROGATE KEY GENERATION in dbt:
  {{ dbt_utils.generate_surrogate_key(['customer_id', 'valid_from']) }}
          Returns a deterministic hashed key, not the BIGINT used by some warehouse
          sequences. Same normalized inputs produce the same hash under the macro's
          encoding and null rules. A hash is not encryption and is not collision-proof;
          test uniqueness and document input, null, and package-version assumptions.`}</CodeBox>

                <Para>
                  This lesson uses both integer surrogate keys and dbt-utils hashed keys
                  to compare designs; do not mix their SQL types in one physical model.
                  A deterministic hash can make reruns stable, but it does not guarantee
                  entity identity, prevent every collision, or make source corrections
                  automatically idempotent. A dbt table materialization also does not
                  enforce uniqueness just because a model config contains a unique_key;
                  add an explicit uniqueness test for the declared grain.
                </Para>
      </section>

      <Divider />

      {/* ── Part 05 ───────────────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 05 — Star Schema" />
        <SectionTitle>Star Schema — The Centrepiece of Dimensional Modelling</SectionTitle>

        <Para>
          A star schema places one fact table at the centre, surrounded by
          dimension tables connected to it via foreign keys. The shape resembles
          a star. It is a common structure for analytical models because it
          is queryable with simple, predictable SQL patterns and explains itself
          visually to analysts who are not data engineers.
        </Para>

        <SubSubTitle>The shape — one fact table, four dimensions</SubSubTitle>

        <CodeBox label="FreshCart orders star schema">{`                        dim_date
                       (date_sk PK)
                            │ order_date_sk FK
                            │
dim_customer ── customer_sk FK ── fct_orders ── store_sk FK ── dim_store
(customer_sk PK)               ┌───────────────────┐        (store_sk PK)
                               │ order_sk        PK │
    payment_method_sk FK──────┤ customer_sk         │
                    │          │ store_sk            │
dim_payment_method │          │ date_sk             │
 (payment_sk PK) ──┘          │ payment_method_sk   │
                               │ order_amount        │ ← FACTS
                               │ discount_amt        │
                               │ delivery_fee        │
                               └───────────────────┘`}</CodeBox>

        <SubSubTitle>A common query pattern, and how to measure its performance</SubSubTitle>

        <CodeBox label="A star-schema query — filter dimensions, join, and aggregate">{`SELECT
    d.year, d.month_name, s.city, s.region,
    c.tier AS customer_tier_at_order, p.payment_method_name,
            SUM(f.order_amount)                      AS gross_order_value,
            SUM(f.order_amount - COALESCE(f.discount_amount, 0))
                                                      AS net_order_value_before_refunds,
    COUNT(DISTINCT f.order_sk)               AS order_count
FROM gold.fct_orders f
JOIN gold.dim_date           d  ON f.order_date_sk    = d.date_sk
JOIN gold.dim_store          s  ON f.store_sk          = s.store_sk
JOIN gold.dim_customer       c  ON f.customer_sk       = c.customer_sk
JOIN gold.dim_payment_method p  ON f.payment_method_sk = p.payment_sk
WHERE d.year = 2026 AND d.quarter = 1
  AND s.region = 'Pacific Northwest'
-- f.customer_sk resolves the dimension version assigned to the fact.
-- Do not filter to is_current for event-time analysis: that can discard old versions.
-- Assumes one row per order, order_amount is pre-discount, discount_amount is
-- not already deducted, and currency/amount bases are compatible.
GROUP BY 1, 2, 3, 4, 5, 6
ORDER BY 1, 2;`}</CodeBox>

        <Output>{`WHY STAR SCHEMAS ARE OFTEN PRACTICAL:
1. The fact grain and dimension roles are visible in a predictable join pattern.
2. Narrow keys can reduce storage and comparison cost in some engines; key type
   and performance are platform-specific, not a universal ranking.
3. A selective dimension filter may reduce work, but the optimizer and physical
   layout determine whether it prunes scans or changes the join strategy.
4. Columnar engines can avoid reading unrelated projected columns, while still
   reading columns needed by filters, joins, grouping, and aggregates.
5. Inspect the actual execution plan, bytes scanned, shuffle, and latency before
   claiming that a star, snowflake, or wide-table shape is faster.

STAR VS SNOWFLAKE SCHEMA:
Snowflaked dimensions normalize attributes into related tables; star dimensions
keep commonly used descriptive attributes together. The trade-off includes
query complexity, reuse, governance, storage, update behavior, and the target
engine's optimizer. There is no universal row-count threshold for choosing one.
Use representative query plans and maintenance costs—not "always star"—to decide.`}</Output>

        <Para>
          The join above assumes that each fact foreign key matches at most one
          row in its dimension and that the stored keys follow the intended
          attribution policy. Test dimension-key uniqueness and unmatched fact
          keys. If a customer report should use today's attributes rather than
          the attributes effective when an event occurred, model that as a
          separately named current-profile view; do not silently mix the two
          time interpretations in one SCD Type 2 join.
        </Para>
      </section>

      <Divider />

      {/* ── Part 06 ───────────────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 06 — Conformed Dimensions" />
        <SectionTitle>Conformed Dimensions — The Integration Layer</SectionTitle>

        <Para>
          A conformed dimension provides compatible attribute definitions,
          value domains, and identity rules across business processes. Teams may
          share one physical table or maintain governed copies that are tested
          for conformance; matching surrogate-key numbers by accident is not
          enough. If facts join directly on a key, that key must resolve to the
          same member/version under the chosen attribution policy, or an explicit
          mapping is needed. This enables drill-across reporting when each fact
          is first summarized at the intended common grain and attribution policy.
        </Para>

        <SubSubTitle>What conformance enables, and what breaks it</SubSubTitle>

        <CodeBox label="An intentionally unsafe raw fact-to-fact join to diagnose">{`  fct_orders        dim_customer         fct_payments
  customer_sk ────────► customer_sk ◄──────── customer_sk
  order_amount           tier, city           payment_amt

-- ANTI-PATTERN: raw facts can have multiple rows per customer/order.
-- This direct join can multiply rows and distort totals or denominators.
SELECT c.tier,
    COUNT(DISTINCT o.order_sk)   AS total_orders,
    COUNT(DISTINCT p.payment_sk) AS successful_payments
FROM gold.fct_orders o
JOIN gold.dim_customer c USING (customer_sk)
LEFT JOIN gold.fct_payments p ON o.order_sk = p.order_sk
WHERE p.status = 'captured' OR p.status IS NULL
GROUP BY c.tier;
-- The WHERE clause also drops orders that have failed-only payment rows.
-- Matching customer_sk values helps identity alignment; it does not prevent fan-out.`}</CodeBox>

        <Output>{`WHAT BREAKS CROSS-PROCESS ANALYSIS:
If separate marts assign customer keys independently, the same number can mean
different entities:
  customer_sk=1 in orders mart   = customer 4201938
  customer_sk=1 in payments mart = customer 4201939  ← DIFFERENT CUSTOMER
Cross-mart join produces nonsense silently unless identities are conformed.

CONFORMED CALENDAR:
Use shared calendar attributes when their date, fiscal-period, timezone, and
holiday semantics agree. Role-playing dates (order date, ship date, payment
date) can reference the same calendar through separate foreign keys. A business
with different fiscal or operational calendars should model those differences
explicitly rather than assume one dim_date is universally correct.
date_sk=20260317 can mean March 17, 2026 wherever that calendar contract applies.`}</Output>

        <CodeBox label="Safer order-grain drill-across: aggregate payments before joining">{`WITH payments_by_order AS (
    SELECT order_sk,
        SUM(CASE WHEN status = 'captured' THEN 1 ELSE 0 END) AS captured_attempts
    FROM gold.fct_payments
    GROUP BY order_sk
),
orders_by_customer_version AS (
    SELECT o.customer_sk,
        COUNT(*) AS total_orders,
        SUM(CASE WHEN COALESCE(p.captured_attempts, 0) > 0
                 THEN 1 ELSE 0 END) AS orders_with_capture
    FROM gold.fct_orders o
    LEFT JOIN payments_by_order p ON o.order_sk = p.order_sk
    GROUP BY o.customer_sk
)
SELECT c.tier,
    SUM(o.total_orders) AS total_orders,
    SUM(o.orders_with_capture) AS orders_with_capture,
    1.0 * SUM(o.orders_with_capture) / NULLIF(SUM(o.total_orders), 0)
        AS share_of_orders_with_capture
FROM orders_by_customer_version o
JOIN gold.dim_customer c ON o.customer_sk = c.customer_sk
GROUP BY c.tier;

-- Assumptions: fct_orders is one row per order; payment rows reference order_sk;
-- customer_sk denotes the intended historical/customer attribution version.
-- This metric is not the same as a payment-attempt success rate.`}</CodeBox>

        <SubSubTitle>Junk dimensions — consolidating low-cardinality flags</SubSubTitle>

        <CodeBox label="Replacing four boolean columns with one small dimension">{`-- Low-cardinality flags that don't belong in any existing dimension:
-- is_promo_order (Y/N), is_late_delivery (Y/N), is_first_order (Y/N)

CREATE TABLE gold.dim_order_flags (
    order_flags_sk   INT  PRIMARY KEY,  -- pre-built all combinations
    is_promo_order   BOOLEAN NOT NULL,
    is_late_delivery BOOLEAN NOT NULL,
    is_first_order   BOOLEAN NOT NULL,
    is_weekend_order BOOLEAN NOT NULL
);
-- 16 rows for 4 non-null binary flags (2^4); NULL/unknown states need a policy.
-- Fact table: one FK order_flags_sk → replaces 4 individual columns`}</CodeBox>
        <Para>
          A four-flag dimension has at most 16 combinations, but real data may
          use only a subset. A junk dimension is useful only when the flags have
          compatible grain and lifecycle; high-cardinality or independently
          changing attributes belong elsewhere. A bridge for a many-to-many
          relationship may also require allocation weights or effective dates,
          so it should not be treated as an interchangeable junk dimension.
        </Para>
      </section>

      <Divider />

      {/* ── Part 07 ───────────────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 07 — Wide Table Pattern" />
        <SectionTitle>Wide Tables — The Practical Alternative to Star Schemas</SectionTitle>

        <Para>
          A wide table (One Big Table / OBT) places attributes from related
          entities beside a fact for a simpler serving query. Star schemas were
          not designed only for row-oriented databases, and modern columnar
          engines can optimize both star joins and denormalized layouts. BigQuery
          guidance, for example, notes that star schemas are often already
          optimized and that further denormalization may not improve every query.
          A wide table is therefore a workload-specific complement or alternative,
          not an automatic replacement for dimensional models.
        </Para>

        <SubSubTitle>Structure and query</SubSubTitle>

        <CodeBox label="fct_orders_wide — an illustrative denormalized serving table">{`fct_orders_wide:
  ORDER: order_id, order_amount, discount_amount, delivery_fee, num_items, status
  CUSTOMER: customer_id, customer_tier, customer_city, region, acquisition_channel
  STORE: store_id, store_name, store_city, store_type, store_region
  PAYMENT: payment_method, payment_status, captured_at
  DELIVERY: delivery_minutes, delivery_partner, driver_rating

SELECT store_region, customer_tier, SUM(order_amount) AS revenue
FROM gold.fct_orders_wide
WHERE order_date = '2026-03-17'
GROUP BY 1, 2;
-- This query needs three selected columns plus the filter column. A columnar
-- engine may prune unrelated columns, but layout and bytes read are engine-specific.`}</CodeBox>

        <SubSubTitle>When each pattern wins</SubSubTitle>

        <CodeBox label="Wide table strengths, and where star schema still wins">{`WHEN WIDE TABLES WIN:
  ✓ Non-technical analysts / auto-generated BI SQL — no joins to learn
          ✓ Workloads where measured join complexity outweighs duplication/refresh cost
          ✓ Columnar engines when projection and layout suit the actual query pattern
  ✓ Attributes change slowly — SCD2 in a wide table is complex

WHEN STAR SCHEMA WINS:
  ✓ Attributes change frequently — SCD2 simpler with separate dim tables
          ✓ Multiple fact tables at different grains — keep incompatible grains explicit
          ✓ When duplication, refresh, and history costs outweigh query simplification
  ✓ Complex cross-process analysis via conformed dimensions`}</CodeBox>

        <SubSubTitle>The pragmatic hybrid</SubSubTitle>

        <CodeBox label="Star schema for rigour, a derived wide table for BI consumption">{`-- models/gold/fct_orders_wide.sql
SELECT
    f.*,
    c.tier AS customer_tier, c.city AS customer_city, c.region AS customer_region,
    s.store_name, s.region AS store_region,
    p.payment_method_name AS payment_method
FROM gold.fct_orders f
JOIN gold.dim_customer       c ON f.customer_sk       = c.customer_sk
JOIN gold.dim_store          s ON f.store_sk          = s.store_sk
JOIN gold.dim_payment_method p ON f.payment_method_sk = p.payment_sk

-- Analysts query fct_orders_wide. Modelling rigour lives in the star
-- schema, subject to a tested refresh and historical-attribution policy.`}</CodeBox>
      </section>

      <Divider />

      {/* ── Part 08 ───────────────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 08 — dbt for Dimensional Modelling" />
        <SectionTitle>Implementing Dimensional Models in dbt</SectionTitle>

        <SubSubTitle>The snapshot — observed history for an SCD2-style dim_customer</SubSubTitle>

        <CodeBox label="SQL snapshot example — dbt v1.9+ and a compatible adapter">{`{% snapshot customers_snapshot %}
{{ config(
    schema        = 'snapshots',
    unique_key    = 'customer_id',
    strategy      = 'check',
    check_cols    = ['city', 'state', 'tier', 'acquisition_channel'],
    updated_at    = 'updated_at',
    hard_deletes  = 'invalidate',
) }}
SELECT customer_id, customer_name, email_hashed, city, state, tier,
       acquisition_channel, registration_date, updated_at
FROM {{ source('silver', 'customers') }}
WHERE is_current = TRUE
{% endsnapshot %}`}</CodeBox>

        <Para>
          Snapshot configurations are version- and adapter-specific. In dbt
          v1.9+, <code>schema</code> replaces the old <code>target_schema</code>
          behavior, and <code>hard_deletes</code> replaces the legacy
          <code>invalidate_hard_deletes</code> option on adapters that support
          it. Current dbt documentation lists PostgreSQL, BigQuery, Snowflake,
          and Redshift for <code>hard_deletes</code>; check the selected adapter
          before using this example. <code>invalidate</code> closes a version
          when a row is absent; use a supported tombstone policy if deletion
          itself must remain an explicit historical record.
        </Para>

        <Para>
          A snapshot records states observed on its runs, not every change in a
          source transaction log. Several updates between runs can collapse to
          the latest observed state, and a delete followed by a reinsert between
          runs may not be seen. This example's <code>updated_at</code> is assumed
          to be reliable and to match the chosen change-time policy; otherwise
          dbt falls back to snapshot run time. Snapshot time is not automatically
          the business-effective time an event needs for historical reporting.
          The source filter also assumes <code>is_current</code> identifies the
          current source row and does not hide records needed for the deletion
          policy. This check strategy watches only the listed columns: changes
          to <code>customer_name</code> or <code>email_hashed</code> alone do
          not create a new version. Include an attribute in the tracked set when
          its changes must be historized, and define the privacy and retention
          policy for any sensitive history.
        </Para>

        <SubSubTitle>Building dim_customer from the snapshot</SubSubTitle>

        <CodeBox label="models/gold/dims/dim_customer.sql">{`        {{ config(materialized='table') }}

        -- A table materialization is not a uniqueness constraint.
        -- Add a dbt unique test for customer_sk and validate the intended row grain.
WITH snapshot AS (SELECT * FROM {{ ref('customers_snapshot') }})
SELECT
    {{ dbt_utils.generate_surrogate_key(['customer_id', 'dbt_valid_from']) }}
        AS customer_sk,
    customer_id,
    INITCAP(TRIM(customer_name)) AS customer_name,
    email_hashed,
    LOWER(TRIM(city))  AS city,
    LOWER(TRIM(state)) AS state,
    -- Illustrative US-only mapping; use a governed, locale-aware region definition.
    CASE
        WHEN state IN ('Texas','Georgia','Florida','Alabama','Tennessee') THEN 'South'
        WHEN state IN ('California','Oregon','Washington') THEN 'West'
        WHEN state IN ('New York','Massachusetts','Pennsylvania','New Jersey','Connecticut') THEN 'Northeast'
        WHEN state IN ('Illinois','Ohio','Michigan','Wisconsin','Minnesota') THEN 'Midwest'
        ELSE 'Other'
    END AS region,
    tier, acquisition_channel, registration_date,
    dbt_valid_from AS valid_from,
    dbt_valid_to   AS valid_to,
    CASE WHEN dbt_valid_to IS NULL THEN TRUE ELSE FALSE END AS is_current,
    CURRENT_TIMESTAMP() AS dim_updated_at
FROM snapshot`}</CodeBox>

        <Para>
          The <code>dbt_valid_from</code> and <code>dbt_valid_to</code> values
          in this model describe the snapshot's configured change-time policy.
          If a trustworthy source timestamp is used, retain its timezone and
          precision; if dbt falls back to run time, label the result as
          observation-time history. For true business-effective history, use a
          source effective timestamp or CDC history that records those transitions.
          This distinction matters when a change is discovered after an order was
          created or when several changes occur between snapshot runs.
        </Para>

        <SubSubTitle>fct_orders — incremental config and the base CTE</SubSubTitle>

        <CodeBox label="models/gold/facts/fct_orders.sql — dbt-databricks / Delta illustration">{`{{ config(
    materialized='incremental',
    unique_key='order_sk',
    incremental_strategy='merge',
    file_format='delta',
) }}

WITH orders AS (
    SELECT * FROM {{ ref('silver_orders') }}
    {% if is_incremental() %}
        WHERE updated_at >= (
            SELECT COALESCE(
                MAX(order_updated_at),
                CAST('1900-01-01 00:00:00' AS TIMESTAMP)
            )
            FROM {{ this }}
        )
    {% endif %}
)`}</CodeBox>

        <Para>
          The inclusive watermark reprocesses rows tied at the current maximum;
          a merge with a stable, non-null unique key can make that replay safe.
          It still misses a late-arriving update whose <code>updated_at</code> is
          older than the target maximum. Choose a bounded lookback from measured
          lateness, consume a durable source CDC position, and periodically
          reconcile older ranges when completeness requires it. A dbt
          <code>unique_key</code> controls merge matching; it does not choose the
          input rows or prove that the key is unique.
        </Para>

        <SubSubTitle>fct_orders — the surrogate key lookups and the SELECT</SubSubTitle>

        <CodeBox label="...continued — resolving every dimension FK at load time">{`SELECT
    {{ dbt_utils.generate_surrogate_key(['o.order_id']) }} AS order_sk,
    c.customer_sk, s.store_sk, d.date_sk AS order_date_sk,
    COALESCE(p.payment_sk, -1) AS payment_method_sk,
    o.order_id,                                  -- degenerate dimension
    o.order_amount, o.discount_amount, o.delivery_fee, o.num_items,
    o.order_amount - o.discount_amount AS net_order_value_before_refunds,
    o.status,                                    -- current source status at this update
    o.is_first_order, o.has_promo,               -- non-additive flags
    o.created_at AS order_created_at, o.updated_at AS order_updated_at,
    CURRENT_TIMESTAMP() AS fact_loaded_at
FROM orders o
JOIN {{ ref('dim_date') }}     d ON DATE(o.created_at) = d.full_date
JOIN {{ ref('dim_customer') }} c ON o.customer_id = c.customer_id
                                 AND o.created_at >= c.valid_from
                                 AND (c.valid_to IS NULL OR o.created_at < c.valid_to)
JOIN {{ ref('dim_store') }}    s ON o.store_id = s.store_id
LEFT JOIN {{ ref('dim_payment_method') }} p ON o.payment_method = p.payment_method_name`}</CodeBox>

        <Para>
          The half-open validity interval (<code>valid_from ≤ event_time &lt;
          valid_to</code>) assigns a boundary event to at most one adjacent
          version when the timestamps and version boundaries use the same clock.
          Do not use <code>BETWEEN</code> for adjacent inclusive endpoints: an
          event exactly at the change timestamp can match both rows. Convert
          <code>created_at</code> to the dimension's documented timezone before
          deriving <code>date_sk</code>; the <code>DATE()</code> cast can depend
          on the SQL engine or session timezone.
        </Para>
        <Para>
          This dbt example uses a hashed <code>order_sk</code> based on
          <code>order_id</code>, so it assumes that identifier is stable and
          unique in the modeled source. Multi-source orders need a source-qualified
          input or an explicit cross-source identity map. The
          <code>COALESCE(p.payment_sk, -1)</code> line assumes an integer key and
          an agreed unknown-member row; use a type-compatible sentinel when that
          dimension instead uses a string/hash key. The timestamp and
          <code>CURRENT_TIMESTAMP()</code> expressions also need adapter-specific
          syntax and timezone behavior verified before copying this SQL.
        </Para>
        <Para>
          The inner joins above can silently omit an order when a date, store,
          or effective customer version is missing; overlapping customer versions
          can duplicate it. Before publishing, check that each input order has
          exactly one intended match, quarantine or fail on unresolved keys, and
          reconcile counts and amounts at the same source boundary. Late
          dimension corrections may also require affected facts to be re-resolved
          even when their order timestamps did not change.
        </Para>
      </section>

      <Divider />

      {/* ── Misconceptions ────────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="myth">
        <SectionTag text="// Misconceptions" />
        <SectionTitle>Five Misconceptions About Data Modelling</SectionTitle>

        {[
          {
            wrong: '"The grain is a documentation detail — you can add columns first and formalize it later"',
            right: 'Part 02 explains why grain comes first: repeating an order-grain amount for multiple products can multiply rows and inflate SUM(order_amount). The Error Library illustrates about 59 joined rows per distinct order on average; the revenue multiplier depends on the amounts and duplication per order.',
          },
          {
            wrong: '"Snowflaking a dimension (normalizing dim_store into dim_store → dim_city → dim_region) is the more correct, professional design"',
            right: 'Part 05 compares the trade-offs rather than treating one shape as universally correct. Keeping city/state/region together can simplify common filters; separating them can help with reuse, ownership, shared definitions, or measured storage/query needs. Decide with the workload, governance requirements, and actual plans—not a fixed dimension-row threshold.',
          },
          {
            wrong: '"Joining a fact table to a dimension on the natural key (customer_id) is basically equivalent to joining on the surrogate key (customer_sk)"',
            right: 'Part 04 and the Error Library show that a natural-key-only join can match several SCD2 versions and multiply facts. The illustrated row-count ratio is roughly 59×, but the inflation of a sum depends on which orders are duplicated and by how much. Use a version key or a validated effective-time range.',
          },
          {
            wrong: '"Storing a pre-computed ratio like cancellation_rate in the fact table is fine as long as it\'s accurate when written"',
            right: 'Part 03 explains why a ratio cannot be summed or averaged blindly: its numerator, denominator, grain, and population must remain aligned. Store the components and recompute when rolling up or when inputs change; a materialized ratio can still be useful at an explicitly declared grain and snapshot if its refresh and interpretation are clear.',
          },
          {
            wrong: '"Wide tables (OBT) are strictly the modern replacement for star schemas — dimensional modelling is legacy"',
            right: 'Part 07 treats a wide table as a workload-dependent serving option. A canonical dimensional model can make history, grain, and shared definitions explicit, while a derived wide table can simplify selected BI queries. Either choice needs measured performance, refresh, duplication, and historical-attribution trade-offs; there is no one-size-fits-all 2026 pattern.',
          },
        ].map((item, i) => (
          <div key={i} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '20px 24px', marginBottom: 16 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--red)', marginBottom: 8, fontFamily: 'var(--font-mono)' }}>✕ &quot;{item.wrong}&quot;</div>
            <div style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.7 }}>{item.right}</div>
          </div>
        ))}
      </section>

      <Divider />

      {/* ── Part 09 ───────────────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="story">
        <SectionTag text="// Part 09 — Real World" />
        <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 12, fontFamily: 'var(--font-mono)' }}>
          💼 What This Looks Like at Work
        </div>
        <SectionTitle>Two Dashboards, Same Month, Different Revenue — The Modelling Root Cause</SectionTitle>

        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: '24px 28px', marginBottom: 24 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--accent)', background: 'rgba(0,230,118,0.1)', border: '1px solid rgba(0,230,118,0.2)', borderRadius: 6, padding: '4px 10px', fontFamily: 'var(--font-mono)', display: 'inline-block', marginBottom: 20, letterSpacing: '.1em', textTransform: 'uppercase' }}>
            Scenario — FreshCart · Finance and Operations report different March revenue
          </div>

          <Para>
            Finance reports March revenue as $4.21 million. Operations reports $3.87 million.
            Same company, same month — $340 thousand difference. The CEO asks for an explanation.
          </Para>
          <Para>
            Scenario assumptions: FreshCart is fictional; amounts are USD with no
            tax, refund, or foreign-exchange adjustments; <code>fct_orders</code>
            has one row per order; and each order has one non-null status at
            query time. Both queries filter by order date. The Operations result
            therefore means “value of March orders currently marked delivered,”
            not necessarily revenue recognized or deliveries completed during March.
          </Para>

          <SubSubTitle>Diagnosing the disagreement</SubSubTitle>

          <CodeBox label="Two dashboards, two different SQL definitions of 'revenue'">{`-- Finance: value of March orders, before excluding any current status:
SELECT SUM(f.order_amount)
FROM fct_orders f
JOIN dim_date d ON f.order_date_sk = d.date_sk
WHERE d.full_date >= '2026-03-01' AND d.full_date < '2026-04-01';
-- Returns: 4.21 million

          -- Operations: March orders whose status is currently delivered:
SELECT SUM(order_amount) FROM fct_orders f
JOIN dim_date d ON f.order_date_sk = d.date_sk
WHERE d.month_name = 'March' AND d.year = 2026
  AND f.status = 'delivered';
-- Returns: 3.87 million
          -- This is not a delivery-date or accounting-recognition measure.

-- Check status breakdown:
SELECT f.status, SUM(f.order_amount) AS order_value
FROM fct_orders f
JOIN dim_date d ON f.order_date_sk = d.date_sk
WHERE d.full_date >= '2026-03-01' AND d.full_date < '2026-04-01'
GROUP BY f.status ORDER BY order_value DESC;`}</CodeBox>

          <Output>{`placed:     0.12 million  ← Finance includes (not yet delivered)
confirmed:  0.08 million  ← Finance includes
delivering: 0.06 million  ← Finance includes
delivered:  3.87 million  ← Operations reports only this ✓
cancelled:  0.08 million  ← Finance includes CANCELLED orders!

Root cause: under the stated assumptions, both queries reconcile but measure
different things. Finance: value of all March orders, including those later
cancelled. Operations: value of March orders whose current status is delivered.
Both were labelled "March revenue" without defining order date, delivery date,
status-as-of time, refunds, or recognition policy — that ambiguity is the problem.`}</Output>

          <SubSubTitle>The modelling fix — one canonical definition</SubSubTitle>

          <CodeBox label="models/gold/metrics/mrt_monthly_revenue.sql">{`SELECT
    d.year, d.month_number, d.month_name,
    SUM(CASE WHEN f.status = 'delivered' THEN f.order_amount ELSE 0 END)
        AS order_value_for_march_orders_currently_delivered,
    SUM(CASE WHEN f.status IN ('placed', 'confirmed', 'delivering', 'delivered')
             THEN f.order_amount ELSE 0 END)
        AS non_cancelled_order_value_for_march_orders,
    SUM(CASE WHEN f.status = 'cancelled' THEN f.order_amount ELSE 0 END)
        AS cancelled_order_value
FROM fct_orders f
JOIN dim_date d ON f.order_date_sk = d.date_sk
GROUP BY 1, 2, 3;

-- These measures are grouped by order date and use status at query time.
-- A delivery-date or accounting-revenue measure needs its own date/event and
-- a business-approved recognition, refund, tax, and currency policy.
-- Consumers select a specifically named measure rather than both using
-- the ambiguous label "March revenue".`}</CodeBox>

          <Para>
            In this scenario, the displayed disagreement comes from missing
            metric definitions, not from the arithmetic. A canonical dbt Gold
            model makes the order-date/status measures explicit, while separate
            source, join-cardinality, currency, and reconciliation tests still
            verify that the inputs and totals are trustworthy.
          </Para>
        </div>
      </section>

      <Divider />

      {/* ── Part 10 ───────────────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="prep">
        <SectionTag text="// Part 10 — Interview Prep" />
        <SectionTitle>5 Interview Questions — With Complete Answers</SectionTitle>

        {[
          {
            q: 'Q1. What is a star schema? How does it differ from a normalised 3NF model and why is it preferred for analytics?',
            a: `A star schema is a dimensional modelling design that places one fact table at the centre, surrounded by dimension tables connected via foreign key relationships. Each dimension table contains all attributes related to one business entity fully denormalised — store, customer, product, date each in their own wide flat table.

A normalised 3NF model organizes relations around functional dependencies to reduce update anomalies and redundancy. A customer's city might be represented through related customer and city tables, requiring additional joins for some analytical questions. This structure is often useful for transactional workloads and integrity rules, but neither "3NF is optimal for OLTP" nor a particular number of joins is a universal performance law; actual schemas and engines differ.

For analytics, a star schema is often chosen for three practical reasons. First, query readability: analysts can learn the declared fact grain and join descriptive dimensions using a repeatable pattern. A normalized design may require more joins for a given question, but the actual count depends on that design. Second, performance can benefit from appropriate projections, filters, keys, partitions, and join strategies; a star is not automatically faster in every columnar warehouse. BigQuery documents that star schemas are often already optimized, while additional denormalization may or may not improve a particular workload. Third, a dimensional semantic layer can make business entities and measures easier to discover in BI tools, but tool behavior and modeling needs vary.

The trade-off includes storage duplication, refresh work, history handling, and query complexity. Compression and dictionary encoding can reduce repeated values, but storage and compute costs still depend on data size and platform. Measure representative queries and maintenance effort before deciding that the analytical benefit outweighs the duplication cost.`,
          },
          {
            q: 'Q2. What is the grain of a fact table and why must it be declared before any other design decision?',
            a: `The grain is the precise declaration of what one row represents — "each row represents one order line item placed by one customer at one store on one date." State and validate this definition before selecting measures and dimension keys; revisit it explicitly if the business process or source data changes.

The grain guides subsequent decisions because every fact and dimension relationship must be true at that row level. If grain is "one row per order" and you add a single product_id, an order with multiple products cannot be represented faithfully in that column. Repeating the order row to include every product changes the grain to order-line level; leaving order_amount repeated then makes SUM(order_amount) overcount. A nested collection or bridge is another possible representation, but it still needs an explicit grain and aggregation rule.

The grain also determines which facts are valid. At order grain, order_amount and delivery_fee are valid single values per order. At line-item grain, line_amount and line_quantity are valid, but delivery_fee is not — delivery applies to the whole order.

Practically, record the grain in model documentation or beside the dbt model SQL before implementation. This helps reviewers detect grain drift as columns are added; a proposed measure should be checked for a single, well-defined value at that grain or accompanied by an explicit allocation rule.`,
          },
          {
            q: 'Q3. Why are surrogate keys used in dimensional models instead of natural keys from source systems?',
            a: `A surrogate key is an identifier assigned by the analytical model rather than copied directly as the entity's source identifier. It may be an integer sequence, a deterministic hash, or another stable representation. It is a useful design choice, not a requirement for every dimension or a guarantee of better performance.

For SCD Type 2, each historical version must be distinguishable. A warehouse can store a version-specific customer_sk on each fact, which makes the later join straightforward. Another valid design can select the version using a natural key plus a correctly bounded effective-time range. In either design, customer 4201938's Seattle and Austin versions must not be confused. The surrogate-key approach is common, but it is not the only way to preserve point-in-time identity.

A model key can decouple fact references from a source system's identifier migration when a durable mapping is maintained. Without it, source-qualified natural keys or a controlled migration can also preserve relationships; a surrogate does not eliminate the need to map old and new identifiers.

For multiple-source integration, include source identity when natural identifiers can collide. Assigning different surrogate keys prevents key-number collisions, but does not determine whether two records describe the same real-world customer; that requires separate identity-resolution rules.

Key representation can affect storage and join cost, but performance is platform-specific. BigQuery, for example, documents INT64 joins as cheaper than STRING joins; that guidance should not be restated as a universal O(1) comparison rule. The dbt-utils generate_surrogate_key macro produces a deterministic hashed key, not an integer sequence. Test uniqueness, define null/input normalization, and remember that a hash is neither encryption nor collision-proof.`,
          },
          {
            q: 'Q4. What is a conformed dimension and why does it matter for enterprise analytics?',
            a: `A conformed dimension has compatible definitions, domains, and identity rules for the attributes used across fact tables. A shared dim_date is a common example: when the calendar contract is the same, date_sk=20260317 can mean March 17, 2026 in orders, payments, and inventory. Role-playing keys can point to order date, payment date, or inventory snapshot date. Different fiscal, timezone, or operational calendars must be modeled explicitly rather than assumed equivalent.

Conformance enables drill-across analysis — comparing measures from different business processes under shared descriptive attributes. Independent surrogate-key sequences do not conform dimensions: key 1 can identify different entities in different marts. A common key mapping or tested, governed conformed copy is needed. SCD Type 2 versions and the attribution date also matter: two facts for one person at different times may correctly reference different version keys.

In Kimball's terminology, conformed dimensions form the integration points in a data warehouse bus architecture — a coherent analytical platform rather than disconnected data marts.

In practice, publish ownership, semantic definitions, key mapping, change policy, and conformance tests. Teams can reuse a shared dimension or maintain compatible copies; either approach needs coordination. When joining facts, aggregate each fact to a common declared grain before joining if raw rows can multiply. A conformed dimension aligns identities and descriptions but does not itself prevent many-to-many fan-out.`,
          },
          {
            q: 'Q5. When would you use a wide table (OBT) instead of a star schema? What are the trade-offs?',
            a: `A wide table (One Big Table) places descriptive attributes beside fact columns in a derived or directly maintained serving model. A single-table query can avoid explicit joins for its consumers, but it does not remove the upstream work needed to define grain, handle updates, preserve history, and keep duplicated attributes consistent.

A wide table can be useful when a specific BI workflow benefits from a simpler query surface, when attributes are stable enough for the refresh policy, and when measured query savings justify duplicated storage and maintenance. Columnar engines can prune unused projected columns, but filters, joins, grouping, partitioning, clustering, nested fields, and execution plans also affect bytes read and runtime. A query selecting five columns does not necessarily read only five columns in every engine.

A star or separate fact/dimension model may be easier to govern when several facts have different grains, attributes need SCD Type 2 history, or multiple teams share dimensions. A wide table can still be derived per workload from that model; no row-count threshold such as 100 million or one billion determines the choice by itself. Benchmark representative workloads and include refresh latency, history correctness, storage, operational ownership, and BI usability in the comparison.

A hybrid is one possible design: keep a canonical model with explicit grain and history, then publish a selected wide view for BI consumers. It is not automatically best for every 2026 platform. Validate that the derived model preserves the chosen as-of attribution policy, avoids row multiplication, and has an observable refresh/reconciliation contract.`,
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
            q: 'Adding a column to a fact table without checking whether it\'s actually true at the declared grain',
            a: 'Part 02 shows how repeating order amounts for multiple products changes the effective grain and can inflate a sum without a SQL error. The Error Library illustrates a roughly 59× row-count ratio; it does not prove that the revenue sum has exactly the same multiplier.',
          },
          {
            q: 'Joining a fact table to an SCD Type 2 dimension on the natural key instead of the surrogate key',
            a: 'Joining only on the natural key can match multiple SCD Type 2 versions and fan out a fact. For event-time analysis, store the selected dimension-version key or include a validated effective-time range; filtering to is_current=TRUE describes the current profile, not necessarily the attributes at event time.',
          },
          {
            q: 'Building a separate dim_city or dim_product_category table to "properly normalize" a dimension',
            a: 'Part 05 compares the real trade-offs: a flattened dimension may simplify common queries, while a snowflaked hierarchy may support reuse, independent ownership, shared definitions, or measured storage needs. Choose from tested query plans and maintenance requirements; a fixed row-count threshold is not a reliable rule.',
          },
          {
            q: 'Storing a computed metric like average_order_value or conversion_rate directly in a fact or aggregate table',
            a: 'Part 03 explains the failure mode: a ratio can become invalid if its numerator, denominator, population, or grain changes. Keep the components and recompute for rollups; a materialized ratio can be appropriate for a clearly declared snapshot/grain when its refresh and consumer contract are tested.',
          },
          {
            q: 'Letting two teams write independent SQL that both claim to compute the same named metric',
            a: 'The Real World section shows how two metric definitions can disagree. If the source data and joins reconcile, a governed canonical model can make the business definitions explicit; data-quality checks are still needed to verify source completeness, status history, currency, and totals.',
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
            error: `Revenue dashboard is inflated — COUNT(order_id) returns 2,847,291 but COUNT(DISTINCT order_id) returns 48,234 in the joined result`,
            cause: 'One possible cause is a join to a dimension with multiple rows per natural key, such as an SCD Type 2 customer dimension, without a version key or effective-time condition. The ratio is about 59 joined rows per distinct order on average, not proof that every order has 59 matches or that the revenue sum is inflated by exactly 59 times. Investigate the actual join cardinalities, order amounts, missing keys and source duplicates before deciding the cause.',
            fix: 'For the standard star-schema pattern, resolve and store the correct dimension-version key on the fact at load time. A natural-key join can also be valid when paired with a unique, half-open effective-time range; joining on the natural key alone is not enough. Use `o.event_time >= c.valid_from AND (c.valid_to IS NULL OR o.event_time < c.valid_to)` with compatible timestamp types. For this order-grain example, test the declared row key (such as order_sk) for uniqueness and test the dimension-version lookup for exactly one match. COUNT(DISTINCT order_id) = COUNT(*) is only an appropriate assertion when the declared fact grain is one row per order.',
          },
          {
            error: `Point-in-time join fails — all orders show the customer\'s current city even for orders placed years ago when the customer lived in a different city`,
            cause: 'The fct_orders model joins to dim_customer using the natural key customer_id and filters WHERE c.is_current = TRUE. This always joins to the current version of each customer, so all historical orders — even those placed five years ago — show the customer\'s current city. The point-in-time accuracy that SCD Type 2 is designed to provide is completely lost.',
            fix: 'For event-time reporting, the usual star-schema design stores the selected customer_sk on the fact at load time and joins that version without an is_current filter. An on-demand temporal join can instead use customer_id plus a validated half-open range. If a report intentionally groups old orders by today\'s city, use a current-profile mapping and label that attribution clearly; do not present it as the city at order time.',
          },
          {
            error: `Finance and Operations both query "revenue" but return different numbers for the same month — one shows $4.21 million, the other $3.87 million`,
            cause: 'There is no single canonical definition of "revenue" in the data model. Finance sums every March order; Operations filters March orders by their current delivered status. The results can both be arithmetically correct while using different status, date, refund, currency, or recognition rules. In particular, filtering current status by order date does not by itself measure revenue recognized or deliveries completed during that month.',
            fix: 'Create a governed metrics model that gives each measure a precise name and contract: event/date basis, status-as-of time, currency/FX policy, refunds/tax treatment, grain, and source freshness. The illustrative Gold model separates order value by current status; a recognized-revenue measure needs its own approved accounting definition and appropriate event/date fields. Reconcile its inputs and outputs rather than assuming a canonical model alone proves data quality.',
          },
          {
            error: `dbt snapshot is not capturing dimension changes — dim_customer always shows original values, never reflects updates to customer city or tier`,
            cause: 'The dbt snapshot is configured with check_cols=[\'city\', \'tier\'], but the selected source relation may not expose the authoritative changes, the snapshot may not run while a state is observable, or the configured columns may not include the changed attribute. A snapshot records states observed at run time; it is not a complete transaction log.',
            fix: 'First verify source ownership, the snapshot SELECT, check_cols/updated_at behavior, run cadence, unique_key, adapter/version support, and snapshot execution history. Update the source model if it omits authoritative address or tier changes. If every intermediate state or exact business-effective time is required, use a source CDC/history feed or another source of effective timestamps; running a periodic snapshot cannot recover transitions it never observed.',
          },
          {
            error: `Star schema query that used to run in 30 seconds now takes 12 minutes after new analysts were given access — the query plan shows a Cartesian product`,
            cause: 'An analyst wrote a cross-mart query that forgot the JOIN condition between fct_orders and dim_customer. Without ON f.customer_sk = c.customer_sk, the query produces a Cartesian product: every order row × every customer row. With 48,000 orders and 10,000 customers, the result is 480,000,000 rows before any filter. The missing JOIN condition is a classic SQL error that becomes catastrophic at scale.',
            fix: 'Specify each join condition and verify its expected cardinality. For an unfiltered many-to-one dimension join with complete key coverage, preserving fact-row count is a useful check; it is not a universal invariant for filtered or intentionally one-to-many joins. In dbt, test dimension-key uniqueness, fact-key not-null requirements, and relationships where appropriate, then inspect unmatched keys and the warehouse execution plan. Query timeouts and scan/cost controls are provider-specific guardrails, not substitutes for correcting the join.',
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

      <DEWorkshop title="Catch revenue fan-out before it reaches a dashboard"
        objective="Choose fact grain and aggregation rules that preserve amounts and ratios across joins."
        prerequisites="SQL JOIN/GROUP BY and the difference between a business key and surrogate key.">
        <p>One order worth 900 minor units has two item rows. Joining orders to items repeats 900 twice. The query can be syntactically correct and still report double revenue. Write the grain beside every table before drawing the star schema.</p>
        <WorkshopCode language="python" expectedOutput={"wrong_order_total=1800\ncorrect_order_total=900\nline_item_total=900\nweighted_conversion=10.00%\nunweighted_segment_average=29.59%"}>{`order = {"id": 7, "total_minor": 900}
items = [
    {"order_id": 7, "sku": "A", "line_minor": 400},
    {"order_id": 7, "sku": "B", "line_minor": 500},
]
wrong = sum(order["total_minor"] for item in items if item["order_id"] == order["id"])
line_total = sum(item["line_minor"] for item in items)
print(f"wrong_order_total={wrong}")
print(f"correct_order_total={order['total_minor']}")
print(f"line_item_total={line_total}")
segments = [{"conversions": 1, "visits": 2}, {"conversions": 9, "visits": 98}]
rate = sum(s["conversions"] for s in segments) / sum(s["visits"] for s in segments)
print(f"weighted_conversion={rate:.2%}")
unweighted = sum(s["conversions"] / s["visits"] for s in segments) / len(segments)
print(f"unweighted_segment_average={unweighted:.2%}")`}</WorkshopCode>
        <p>The item values sum to the order total in this fixture; real models must verify item completeness and define discounts, refunds, fees and other allocation rules before treating line amounts as reconciled revenue. Conversion rate is a ratio of summed numerator and denominator: the weighted result is 10.00%, while the simple average of the two segment rates is 29.59%. Inventory balance is often additive across locations but not across dates.</p>
        <h3>Practice: drill across two fact tables</h3>
        <p>You need orders and refunds by customer and month. Why can directly joining both raw fact tables on customer_id multiply rows? Design a safer query shape.</p>
        <WorkshopAnswer>
          <p>Multiple orders and multiple refunds create a many-to-many join at customer grain. Aggregate each fact independently to the shared customer/month grain, then join those aggregates using conformed definitions. Preserve whether the date means order date, refund date or an attribution date.</p>
          <p>Assessment: test fact uniqueness, relationship cardinality, unknown-dimension handling and reconciled measures. A surrogate dimension key helps version joins but does not remove the need for a stable business identity and an explicit grain.</p>
        </WorkshopAnswer>
        <p>Continue with <a href="/learn/data-engineering/slowly-changing-dimensions">historical dimension joins</a>.</p>
      </DEWorkshop>

      <Divider />

      <section style={{ marginBottom: 48 }}>
        <SectionTag text="// Primary References" />
        <SectionTitle>Source Material for Modeling and dbt Behavior</SectionTitle>
        <Para>
          Dimensional patterns are design guidance, not a guarantee of query
          speed. Provider behavior and dbt configuration change by product,
          adapter, and version; verify the current documentation for the actual
          environment before adopting a production claim.
        </Para>
        <ul style={{ paddingLeft: 22, color: 'var(--text)', lineHeight: 1.9 }}>
          <li>
            Kimball Group:
            {' '}<a href="https://www.kimballgroup.com/2008/11/fact-tables/">fact-table grain and process types</a>,
            {' '}<a href="https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/">dimensional modeling techniques</a>,
            {' '}and <a href="https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/conformed-dimension/">conformed dimensions</a>.
          </li>
          <li>
            dbt:
            {' '}<a href="https://docs.getdbt.com/docs/build/snapshots">snapshots</a>,
            {' '}<a href="https://docs.getdbt.com/reference/resource-configs/hard-deletes">hard-delete configuration and adapter support</a>,
            {' '}<a href="https://docs.getdbt.com/reference/resource-configs/target_schema">snapshot schema configuration</a>,
            {' '}and <a href="https://docs.getdbt.com/docs/build/incremental-models">incremental models</a>.
          </li>
          <li>
            dbt Labs:
            {' '}<a href="https://github.com/dbt-labs/dbt-utils/blob/main/macros/sql/generate_surrogate_key.sql">dbt-utils hashed surrogate-key macro</a>
            {' '}and <a href="https://github.com/dbt-labs/dbt-utils/blob/main/macros/sql/date_spine.sql">date_spine macro source</a>.
          </li>
          <li>
            Google Cloud:
            {' '}<a href="https://docs.cloud.google.com/bigquery/docs/best-practices-performance-compute">BigQuery query plans and join/key performance guidance</a>
            {' '}and <a href="https://docs.cloud.google.com/bigquery/docs/best-practices-performance-nested">nested fields, denormalization, and star-schema guidance</a>.
          </li>
          <li>
            European Union:
            {' '}<a href="https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng">GDPR text, including pseudonymisation and identifiable data</a>.
          </li>
        </ul>
      </section>

      <KeyTakeaways items={[
        'Dimensional modelling organizes analytical data around declared-grain facts and descriptive dimensions. Most facts record measures; factless facts record events or relationships. State what one row represents before selecting measures and keys, then revise the contract when the business process changes.',
        'Declare the grain first and keep every column honest to it. Every fact column must be a single value at the declared grain. Every dimension FK must apply at that grain. Mixing measurements at different granularities in the same fact table corrupts aggregations and is the hardest modelling error to fix after the fact.',
        'The three classic process fact-table types are transaction, periodic snapshot, and accumulating snapshot. Factless facts are an additional pattern for event/coverage or relationship records; they are not a fourth mutually exclusive process type.',
        'Additive measures sum only across dimensions with compatible units, currency, grain, and join cardinality. Inventory balances are commonly semi-additive across time; choose period-end, time-weighted average, minimum, or maximum according to the question. Ratios need their numerator, denominator, population, and grain; do not blindly sum or average them.',
        'A surrogate key can identify a dimension version and decouple a fact from source identifiers, but it is not mandatory in every model and does not perform entity resolution. Key types and join costs are platform-specific; dbt-utils generates a hashed key, which is not an integer, encryption, or collision-proof.',
        'Star and snowflake schemas trade query simplicity, reuse, governance, storage, and maintenance differently. No design is universally fastest, and no fixed dimension-size threshold decides the shape; profile representative queries and document why a model fits.',
        'Conformed dimensions align shared definitions, value domains, and identity rules. Calendar roles and SCD Type 2 attribution require explicit time semantics. Aggregate raw facts to a compatible grain before drill-across joins when their rows can multiply.',
        'Wide tables can simplify a selected serving query but add duplication, refresh, and history concerns. Column pruning and join performance depend on the engine and query; compare execution plans and cost rather than assuming an OBT or star schema wins.',
        'For dbt snapshots, distinguish observed snapshot time from source/business-effective time and verify version/adapter support for deletion handling. Incremental merge keys support matched updates but do not recover rows excluded by a watermark; account for ties, lateness, replay, and reconciliation.',
        'Use half-open temporal intervals such as valid_from <= event_time < valid_to with consistent timestamp precision/timezone, so an event at a version boundary is assigned at most once.',
        'A named revenue measure needs its date basis, status-as-of time, currency, tax/refund treatment, recognition policy, grain, and source freshness. A canonical model clarifies definitions; data-quality and reconciliation checks still establish whether the inputs are trustworthy.',
      ]} />


      {/* ── Next Module CTA ──────────────────────────────────────────────── */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '24px', marginTop: 40 }}>
        <p style={{ fontSize: 10, color: 'var(--muted)', letterSpacing: '.12em', textTransform: 'uppercase', fontFamily: 'var(--font-mono)', fontWeight: 700, margin: '0 0 10px' }}>
          What comes next
        </p>
        <p style={{ fontSize: 15, color: 'var(--text)', lineHeight: 1.85, margin: '0 0 20px' }}>
          Lesson 38 covers Slowly Changing Dimensions — what happens when a customer moves city or changes job title, and the three SCD types that handle historical tracking correctly, partially, or not at all.
        </p>
        <Link href="/learn/data-engineering/slowly-changing-dimensions" style={{ background: '#00e676', color: '#000', padding: '11px 24px', borderRadius: 7, fontWeight: 700, fontSize: 13, textDecoration: 'none', display: 'inline-block' }}>
          Lesson 38 → Slowly Changing Dimensions — SCD Types 1, 2 and 3
        </Link>
      </div>
    </LearnLayout>
  )
}
