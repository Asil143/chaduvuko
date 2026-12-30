import type { Metadata } from 'next'
import { LearnLayout } from '@/components/content/LearnLayout'
import Link from 'next/link'
import { Callout } from '@/components/content/Callout'
import { KeyTakeaways } from '@/components/content/KeyTakeaways'
import { DEWorkshop, WorkshopCode, WorkshopAnswer } from '@/components/content/DEWorkshop'

export const metadata: Metadata = {
  title: 'SQL for Data Engineers — Beyond the Basics — Data Engineering | Chaduvuko',
  description:
    'Window functions, complex CTEs, deduplication patterns, NULL handling, SCD in SQL, and query patterns commonly useful in data engineering interviews.',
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

export default function SQLForDEModule() {
  return (
    <LearnLayout
      title="SQL for Data Engineers — Beyond the Basics"
      description="Window functions, CTEs, deduplication, NULL handling, and query patterns commonly useful in interviews. Actual questions vary by role and employer."
      section="Data Engineering — Lesson 15"
      readTime="80 min"
    >

      {/* ── Part 01 — This Is Not Basic SQL ──────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 01 — What DE SQL Actually Looks Like" />
        <SectionTitle>The SQL a Data Engineer Writes Is Not the SQL You Learned First</SectionTitle>

        <Para>
          Basic SQL — SELECT, WHERE, GROUP BY, JOINs — gets you far enough to query
          a database. It does not get you far enough to build the transformation layer
          of a production data platform. The SQL a data engineer writes daily is
          different in kind, not just complexity.
        </Para>

        <Para>
          <strong>Prerequisites:</strong> Be comfortable with SELECT/FROM, WHERE,
          JOINs, and GROUP BY before starting this advanced lesson. If any of those
          are new, review <a href="/learn/sql/select-from">SELECT and FROM</a>,
          <a href="/learn/sql/where-clause"> WHERE</a>,
          <a href="/learn/sql/joins-intro"> JOINs</a>, and
          <a href="/learn/sql/group-by"> GROUP BY</a> first. This lesson teaches
          the more advanced CTE, window-function, and deduplication patterns.
        </Para>

        <Para>
          A data engineer&rsquo;s SQL calculates running totals and moving averages without
          self-joins. It can select versions from large datasets using ranking
          functions, although the query plan and cost depend on the engine and data.
          It tracks slowly changing dimensions across historical snapshots.
          It handles NULL in ways that prevent silent aggregation errors. It is written
          as modular, testable CTEs rather than nested subqueries. And it is written
          with query performance in mind — because a query that takes 4 minutes instead
          of 4 seconds is a pipeline SLA violation.
        </Para>

        <HighlightBox>
          <div style={{
            fontSize: 14, fontWeight: 800, color: 'var(--text)',
            fontFamily: 'var(--font-display)', marginBottom: 14,
          }}>
            Eight skills this lesson builds
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
            {[
              { num: '01', name: 'Window functions', desc: 'RANK, ROW_NUMBER, LAG, LEAD, running totals, moving averages.' },
              { num: '02', name: 'CTEs', desc: 'Modular, readable, testable query structure using WITH clauses.' },
              { num: '03', name: 'Deduplication', desc: 'Row-level dedup using ROW_NUMBER and QUALIFY.' },
              { num: '04', name: 'NULL handling', desc: 'COALESCE, NULLIF, three-valued logic, and NULL in aggregations.' },
              { num: '05', name: 'Set operations', desc: 'UNION, INTERSECT, EXCEPT — when to use each.' },
              { num: '06', name: 'SCD in SQL', desc: 'Implementing Slowly Changing Dimensions Type 1 and 2 in SQL.' },
              { num: '07', name: 'Date/time SQL', desc: 'Date arithmetic, truncation, timezone conversion across warehouses.' },
              { num: '08', name: 'Query optimisation', desc: 'Reading query plans, index usage, partition pruning.' },
            ].map((item) => (
              <div key={item.num} style={{
                background: 'var(--bg2)', border: '1px solid var(--border)',
                borderRadius: 8, padding: '12px 14px',
              }}>
                <div style={{
                  fontSize: 10, fontWeight: 700, color: 'var(--accent)',
                  fontFamily: 'var(--font-mono)', letterSpacing: '.1em',
                  textTransform: 'uppercase', marginBottom: 4,
                }}>{item.num} — {item.name}</div>
                <div style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 1.6 }}>{item.desc}</div>
              </div>
            ))}
          </div>
        </HighlightBox>

        <Callout type="info">
          <strong>All examples use FreshCart data</strong> — our fictional grocery chain
          with 10 stores across the US. You will see the same tables throughout:
          <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}> silver.orders</code>,{' '}
          <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>silver.customers</code>,{' '}
          <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>silver.stores</code>.
          Examples are primarily PostgreSQL; Snowflake, BigQuery, dbt/Jinja, and
          other dialect examples are explicitly identified. Syntax and behavior
          should be checked against the version and engine you use.
        </Callout>

        <TryThis>
          Take any GROUP BY query you&rsquo;ve written and ask: could I get the same
          aggregated number on every individual row instead of collapsing to one
          row per group? If yes, that&rsquo;s a window function — Part 02 is built
          entirely around that one shift in thinking.
        </TryThis>
      </section>

      <Divider />

      {/* ── Part 02 — Window Functions ───────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 02 — Window Functions" />
        <SectionTitle>Window Functions — The Most Powerful SQL Feature You Must Know</SectionTitle>

        <Para>
          Window functions perform calculations across a set of rows that are related
          to the current row — without collapsing those rows into a single group the
          way GROUP BY does. They are the feature that separates junior SQL writers
          from senior ones, and they appear in virtually every data engineering
          interviews, though requirements vary by role and employer.
        </Para>

        <Para>
          The fundamental structure is:{' '}
          <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>
            function() OVER (PARTITION BY ... ORDER BY ... ROWS/RANGE BETWEEN ...)
          </code>. The OVER clause is what makes it a window function rather than a
          regular aggregation.
        </Para>

        <CodeBox label="Window function anatomy — every clause explained">{`SELECT
    order_id, store_id, order_amount,
    SUM(order_amount) OVER (
        PARTITION BY store_id          -- divide rows into groups by store
        ORDER BY order_date            -- within each partition, sort by date
        ROWS BETWEEN
            UNBOUNDED PRECEDING        -- from the first row of the partition
            AND CURRENT ROW            -- to the current row
    ) AS running_total_by_store
FROM silver.orders;

-- PARTITION BY is optional — omit it to treat all rows as one partition:
SUM(order_amount) OVER (ORDER BY order_date) AS running_total_all_stores

-- ORDER BY inside OVER is optional — omit it for unordered aggregations:
SUM(order_amount) OVER (PARTITION BY store_id) AS store_total
-- gives every row the store's total; compare plans before claiming a speedup

-- For PostgreSQL aggregate windows: ORDER BY defaults to RANGE UNBOUNDED
-- PRECEDING THROUGH CURRENT ROW (including peers); without ORDER BY the
-- default frame covers the partition. Defaults can differ across engines.`}</CodeBox>

        <SubSubTitle>Ranking functions — ROW_NUMBER, RANK, DENSE_RANK</SubSubTitle>

        <CodeBox label="The three ranking functions, and how they differ on ties">{`SELECT order_id, store_id, order_amount,

    -- ROW_NUMBER: sequential unique number within partition, no ties
    ROW_NUMBER() OVER (PARTITION BY store_id ORDER BY order_amount DESC) AS row_num,

    -- RANK: tied rows get the same rank, then skips numbers
    -- Scores: 100, 100, 80 → ranks: 1, 1, 3
    RANK() OVER (PARTITION BY store_id ORDER BY order_amount DESC) AS rank_with_gaps,

    -- DENSE_RANK: tied rows get the same rank, no skipping
    -- Scores: 100, 100, 80 → ranks: 1, 1, 2
    DENSE_RANK() OVER (PARTITION BY store_id ORDER BY order_amount DESC) AS rank_no_gaps

FROM silver.orders
WHERE order_date = '2026-03-17';`}</CodeBox>

        <CodeBox label="Real use case — top 3 orders per store, and why ROW_NUMBER for dedup">{`WITH ranked AS (
    SELECT order_id, store_id, order_amount,
        ROW_NUMBER() OVER (PARTITION BY store_id ORDER BY order_amount DESC, order_id) AS rn
    FROM silver.orders
    WHERE order_date = '2026-03-17'
)
SELECT order_id, store_id, order_amount
FROM ranked
WHERE rn <= 3;   -- keep only top 3 per store

-- WHY ROW_NUMBER FOR DEDUP vs RANK:
-- ROW_NUMBER plus rn = 1 returns one row per group, even when values tie.
-- Include a stable unique tie-breaker to choose the same winner on every run.
-- RANK may return 2 rows when two rows tie for position 1.
-- ROW_NUMBER is one common choice for selecting a single version per key.`}</CodeBox>

        <SubSubTitle>LAG and LEAD — comparing current row to previous or next</SubSubTitle>

        <CodeBox label="Row-to-row comparisons without self-joins">{`-- LAG: access the value from a previous row in the partition
-- LEAD: access the value from a following row in the partition

SELECT store_id, order_date, daily_revenue,

    -- Previous available row. Args: (column, offset, default_if_no_row)
    LAG(daily_revenue, 1, 0) OVER (PARTITION BY store_id ORDER BY order_date)
        AS prev_day_revenue,

    -- Day-over-day change
    daily_revenue - LAG(daily_revenue, 1, 0) OVER (PARTITION BY store_id ORDER BY order_date)
        AS day_over_day_change,

    -- Tomorrow's revenue
    LEAD(daily_revenue, 1) OVER (PARTITION BY store_id ORDER BY order_date)
        AS next_day_revenue

FROM gold.daily_store_revenue
WHERE order_date BETWEEN '2026-03-01' AND '2026-03-17'
ORDER BY store_id, order_date;`}</CodeBox>

        <Para>
          <code>LAG</code> returns the previous available row, not necessarily
          yesterday. Its third argument is used when the offset row does not exist,
          not when that row exists but its revenue is NULL. Filtering dates before
          the window also excludes earlier rows from the comparison. A calendar
          spine is needed when missing dates must be represented explicitly.
        </Para>

        <CodeBox label="Real DE use case — detecting gaps in daily data">{`-- Careful with % change — LAG can be 0, so guard the division:
SELECT store_id, order_date, daily_revenue,
    CASE
        WHEN LAG(daily_revenue, 1) OVER (PARTITION BY store_id ORDER BY order_date) IS NULL
          OR LAG(daily_revenue, 1) OVER (PARTITION BY store_id ORDER BY order_date) = 0
        THEN NULL
        ELSE ROUND(
            (daily_revenue - LAG(daily_revenue, 1) OVER (PARTITION BY store_id ORDER BY order_date))::NUMERIC
            / LAG(daily_revenue, 1) OVER (PARTITION BY store_id ORDER BY order_date) * 100, 2)
    END AS pct_change
FROM gold.daily_store_revenue;

-- Find dates where a store had no data at all (gap detection):
WITH store_dates AS (
    SELECT store_id, order_date,
        LEAD(order_date) OVER (PARTITION BY store_id ORDER BY order_date) AS next_date
    FROM gold.daily_store_revenue
)
SELECT store_id, order_date, next_date, next_date - order_date - 1 AS missing_days
FROM store_dates
WHERE next_date - order_date > 1   -- gap of more than 1 day
ORDER BY missing_days DESC;`}</CodeBox>

        <SubSubTitle>Running totals and moving averages</SubSubTitle>

        <CodeBox label="Cumulative sum, 7-day moving average, and rolling sum">{`SELECT store_id, order_date, daily_revenue,

    -- Running total (cumulative sum from start of partition to current row)
    SUM(daily_revenue) OVER (
        PARTITION BY store_id ORDER BY order_date
        ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
    ) AS cumulative_revenue,

    -- Average of up to 7 observed rows, including the current row
    AVG(daily_revenue) OVER (
        PARTITION BY store_id ORDER BY order_date
        ROWS BETWEEN 6 PRECEDING AND CURRENT ROW
    ) AS moving_avg_7_observed_rows,

    -- Month-to-date total (from first day of current month to today)
    SUM(daily_revenue) OVER (
        PARTITION BY store_id, DATE_TRUNC('month', order_date)
        ORDER BY order_date
        ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
    ) AS mtd_revenue,

    -- Percentage of store's total monthly revenue
    daily_revenue::NUMERIC / NULLIF(SUM(daily_revenue) OVER (
        PARTITION BY store_id, DATE_TRUNC('month', order_date)
    ), 0) * 100 AS pct_of_monthly_total

FROM gold.daily_store_revenue
ORDER BY store_id, order_date;`}</CodeBox>

        <Output>{`ROWS vs RANGE — an important distinction:

ROWS BETWEEN 6 PRECEDING AND CURRENT ROW
  → at most 6 rows before current row, regardless of value gaps
  → correct for "last 7 rows"

RANGE BETWEEN INTERVAL '6 days' PRECEDING AND CURRENT ROW
  → all rows within the last 6 calendar days by value
  → correct for "last 7 calendar days" even if some days have no data
  → interval offsets and supported ORDER BY types vary by SQL engine

RANGE includes available rows in the date range, not invented missing days.
For a calendar-day average where missing days mean zero, first join a date
spine and apply that business rule. ROWS describes a sequence of rows.
Use a unique ordering when more than one row can share an order date;
otherwise a ROWS frame can choose tied rows in an unspecified order.`}</Output>

        <SubSubTitle>NTILE and PERCENT_RANK — distribution functions</SubSubTitle>

        <CodeBox label="Bucketing and percentile calculations">{`SELECT customer_id, total_spend_ytd,

    -- NTILE(n): distribute rows as evenly as possible across n buckets
    NTILE(4) OVER (ORDER BY total_spend_ytd DESC) AS spend_quartile,
    -- 1 = top 25%, 2 = next 25%, 3 = next 25%, 4 = bottom 25%

    -- PERCENT_RANK: what percentile is this row in? (0.0 to 1.0)
    ROUND((PERCENT_RANK() OVER (ORDER BY total_spend_ytd) * 100)::numeric, 1) AS percentile_rank,

    -- CUME_DIST: cumulative distribution (fraction of rows <= current)
    ROUND((CUME_DIST() OVER (ORDER BY total_spend_ytd) * 100)::numeric, 1) AS cumulative_pct

FROM silver.customer_annual_stats
ORDER BY total_spend_ytd DESC;

-- REAL USE CASE: customer segmentation for marketing
SELECT customer_id, total_orders, total_spend_ytd,
    CASE NTILE(5) OVER (ORDER BY total_spend_ytd DESC)
        WHEN 1 THEN 'Platinum' WHEN 2 THEN 'Gold' WHEN 3 THEN 'Silver'
        WHEN 4 THEN 'Bronze'   WHEN 5 THEN 'Standard'
    END AS customer_tier
FROM silver.customer_annual_stats;`}</CodeBox>
        <Para>
          PostgreSQL returns double precision from <code>PERCENT_RANK</code> and{' '}
          <code>CUME_DIST</code>, so the example casts to numeric for two-argument{' '}
          <code>ROUND</code>. Buckets may differ in size by one and ties can be
          split; provide a stable tie-breaker if row assignment must be repeatable.
          A percentile rank is a rank-based measure, not necessarily a percentile
          threshold or the exact percentage of customers below a value.
        </Para>
      </section>

      <Divider />

      {/* ── Part 03 — CTEs ───────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 03 — CTEs" />
        <SectionTitle>Common Table Expressions — The Foundation of Readable SQL</SectionTitle>

        <Para>
          A CTE (Common Table Expression) is a named temporary result set defined
          within a query using the WITH clause. CTEs transform a single deeply-nested
          subquery mess into a series of named, readable, independently-understandable
          steps. They are how data engineers write SQL that other engineers can
          review, debug, and modify.
        </Para>

        <Para>
          In dbt, many teams use CTE chains to name logical transformation steps,
          while models can also use other valid SQL structures. Clear, modular SQL
          is a valuable skill for reviewing and maintaining transformations.
        </Para>

        <CodeBox label="Nested subquery — an alternative that can be harder to follow">{`SELECT s.store_name, ranked.daily_revenue, ranked.revenue_rank
FROM (
    SELECT store_id, SUM(order_amount) AS daily_revenue,
        RANK() OVER (ORDER BY SUM(order_amount) DESC) AS revenue_rank
    FROM (
        SELECT order_id, store_id, order_amount
        FROM silver.orders
        WHERE order_date = '2026-03-17' AND status = 'delivered'
    ) filtered
    GROUP BY store_id
) ranked
JOIN silver.stores s ON ranked.store_id = s.store_id
WHERE ranked.revenue_rank <= 5;`}</CodeBox>

        <CodeBox label="GOOD — the same query as a CTE chain, each step named and testable">{`WITH
-- Step 1: filter to the orders we care about
delivered_orders AS (
    SELECT order_id, store_id, order_amount
    FROM silver.orders
    WHERE order_date = '2026-03-17' AND status = 'delivered'
),
-- Step 2: aggregate by store
store_revenue AS (
    SELECT store_id, SUM(order_amount) AS daily_revenue, COUNT(*) AS order_count
    FROM delivered_orders
    GROUP BY store_id
),
-- Step 3: rank stores by revenue
ranked_stores AS (
    SELECT store_id, daily_revenue, order_count,
        RANK() OVER (ORDER BY daily_revenue DESC) AS revenue_rank
    FROM store_revenue
)
-- Final: join to store names and filter top 5
SELECT s.store_name, s.city, rs.daily_revenue, rs.order_count, rs.revenue_rank
FROM ranked_stores rs
JOIN silver.stores s ON rs.store_id = s.store_id
WHERE rs.revenue_rank <= 5
ORDER BY rs.revenue_rank;`}</CodeBox>

        <SubSubTitle>Building a full transformation pipeline in SQL</SubSubTitle>

        <CodeBox label="A typical dbt Gold model — base orders, cohort dates, delivered filter">{`WITH
-- Base: all orders in the analysis window
base_orders AS (
    SELECT o.order_id, o.customer_id, o.store_id, o.order_amount, o.status,
           o.order_date, o.created_at
    FROM silver.orders o
    WHERE o.order_date BETWEEN '2026-01-01' AND '2026-03-17'
      AND o.status IN ('delivered', 'cancelled')
),
-- Customer first order date (for cohort analysis)
customer_first_order AS (
    SELECT customer_id, MIN(order_date) AS first_order_date
    FROM base_orders
    WHERE status = 'delivered'
    GROUP BY customer_id
),
-- Delivered orders only (for revenue metrics)
delivered AS (
    SELECT * FROM base_orders WHERE status = 'delivered'
),`}</CodeBox>

        <CodeBox label="...continued — customer-level aggregation">{`customer_metrics AS (
    SELECT
        d.customer_id,
        COUNT(DISTINCT d.order_id) AS total_orders,
        SUM(d.order_amount)        AS total_revenue,
        AVG(d.order_amount)        AS avg_order_value,
        MAX(d.order_date)          AS last_order_date,
        COUNT(DISTINCT d.store_id) AS stores_visited,
        cfo.first_order_date,
        ('2026-03-17'::DATE - cfo.first_order_date) AS customer_age_days,
        -- Order frequency (orders per month since first order):
        ROUND(
            COUNT(DISTINCT d.order_id)::NUMERIC
            / GREATEST(('2026-03-17'::DATE - cfo.first_order_date) / 30.0, 1), 2
        ) AS orders_per_month
    FROM delivered d
    JOIN customer_first_order cfo USING (customer_id)
    GROUP BY d.customer_id, cfo.first_order_date
),`}</CodeBox>

        <CodeBox label="...continued — adding dimension attributes and value/recency segments">{`final AS (
    SELECT
        cm.*, c.customer_name, c.city, c.tier,
        CASE
            WHEN cm.total_revenue >= 50000 THEN 'high_value'
            WHEN cm.total_revenue >= 10000 THEN 'mid_value'
            ELSE 'low_value'
        END AS value_segment,
        CASE
            WHEN '2026-03-17'::DATE - cm.last_order_date <= 30 THEN 'active'
            WHEN '2026-03-17'::DATE - cm.last_order_date <= 90 THEN 'at_risk'
            ELSE 'churned'
        END AS recency_segment
    FROM customer_metrics cm
    JOIN silver.customers c USING (customer_id)
)
SELECT * FROM final;`}</CodeBox>

        <Para>
          The cohort above uses the first delivered order <em>within the selected
          analysis window</em>, not necessarily the customer&rsquo;s first-ever
          order. Use full history or a trusted persisted first-order dimension when
          lifetime cohort assignment is required.
        </Para>
        <SubSubTitle>Recursive CTEs — for hierarchical and graph data</SubSubTitle>

        <CodeBox label="Traversing a product category hierarchy">{`-- categories table: (category_id, name, parent_category_id)
-- Root categories have parent_category_id = NULL

WITH RECURSIVE category_tree AS (
    -- Base case: start with root categories (no parent)
    SELECT category_id, name, parent_category_id,
           name::TEXT AS full_path, 0 AS depth
    FROM silver.categories
    WHERE parent_category_id IS NULL

    UNION ALL

    -- Recursive case: join each category to its children
    SELECT c.category_id, c.name, c.parent_category_id,
           ct.full_path || ' > ' || c.name AS full_path,
           ct.depth + 1 AS depth
    FROM silver.categories c
    JOIN category_tree ct ON c.parent_category_id = ct.category_id
)
SELECT category_id, name, full_path, depth
FROM category_tree
ORDER BY full_path;`}</CodeBox>

        <Output>{`Electronics                              depth=0
Electronics > Laptops                    depth=1
Electronics > Phones                     depth=1
Electronics > Phones > Feature Phones    depth=2
Electronics > Phones > Smartphones       depth=2

Illustrative paths; output ordering follows full_path.
For untrusted graphs, guard recursion with cycle detection and a depth limit.
A depth limit is a safety bound, not proof that all hierarchy levels were returned.`}</Output>
      </section>

      <Divider />

      {/* ── Part 04 — Deduplication ───────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 04 — Deduplication" />
        <SectionTitle>Deduplication — The Most Common Data Engineering SQL Task</SectionTitle>

        <Para>
          Duplicate records are one of the most frequent data quality problems in
          any pipeline. They come from source systems that emit the same event twice
          during retries, from CDC tools that deliver at-least-once, from pipeline
          reruns that re-insert already-loaded records, and from UNION operations
          that do not account for shared rows between sources. SQL deduplication
          using window functions is the standard, efficient approach — it handles
          all three scenarios below in a single pass without expensive self-joins.
        </Para>

        <SubSubTitle>Scenario 1 — exact duplicates (all columns identical)</SubSubTitle>

        <CodeBox label="Keeping one copy of each fully-identical row">{`SELECT DISTINCT * FROM silver.orders;
        -- Exact duplicates have identical projected values; DISTINCT returns one value set.

        -- For a chosen projection, a CTE can also retain one representative:
WITH deduped AS (
    SELECT *,
                ROW_NUMBER() OVER (
                    PARTITION BY order_id, customer_id, store_id, order_amount,
                                 status, order_date, created_at, updated_at
                ) AS rn
    FROM silver.orders
)
SELECT * EXCLUDE (rn) FROM deduped WHERE rn = 1;
        -- This is exact only if the listed columns are the entire comparison grain.
        -- Other columns can differ; choose the complete business rule explicitly.
-- NOTE: SELECT * EXCLUDE (...) is Snowflake/DuckDB-specific syntax — it does
-- NOT exist in PostgreSQL. PostgreSQL-portable alternative: list columns
-- explicitly instead of *, e.g.
-- SELECT order_id, customer_id, store_id, order_amount, status, order_date,
--        created_at, updated_at
-- FROM deduped WHERE rn = 1;`}</CodeBox>

        <SubSubTitle>Scenario 2 — same key, keep the most recent version</SubSubTitle>

        <CodeBox label="Multiple rows share order_id — keep the latest updated_at">{`WITH deduped AS (
    SELECT *,
        ROW_NUMBER() OVER (
            PARTITION BY order_id          -- group by business key
            ORDER BY updated_at DESC NULLS LAST,
                     ingested_at DESC NULLS LAST, source_sequence DESC
        ) AS rn
    FROM silver.orders
)
SELECT * EXCLUDE (rn) FROM deduped WHERE rn = 1;
-- Assumes source_sequence is stable, non-null, and unique per order.
-- For each order_id, keeps one row using the documented ordering.
-- NOTE: EXCLUDE (...) is Snowflake/DuckDB only — not valid PostgreSQL syntax.
-- In PostgreSQL, list the columns you want explicitly instead of SELECT *, e.g.
-- SELECT order_id, customer_id, store_id, order_amount, status, updated_at
-- FROM deduped WHERE rn = 1;`}</CodeBox>

        <SubSubTitle>Scenario 3 — same key, keep the first seen version</SubSubTitle>

        <CodeBox label="Keep the original record, ignore later duplicates">{`WITH deduped AS (
    SELECT *,
        ROW_NUMBER() OVER (
            PARTITION BY order_id
            ORDER BY created_at ASC,    -- oldest first
                     ingested_at ASC,
                     source_sequence ASC    -- stable unique final tie-breaker
        ) AS rn
    FROM silver.orders
)
SELECT * EXCLUDE (rn) FROM deduped WHERE rn = 1;
-- NOTE: EXCLUDE (...) is Snowflake/DuckDB only, not valid PostgreSQL syntax.
-- PostgreSQL alternative — list columns explicitly instead of *:
-- SELECT order_id, customer_id, store_id, order_amount, status, created_at, ingested_at
-- FROM deduped WHERE rn = 1;`}</CodeBox>

        <SubSubTitle>Snowflake&rsquo;s QUALIFY, and cleaning up an existing table</SubSubTitle>

        <CodeBox label="QUALIFY skips the wrapping CTE entirely">{`-- Snowflake supports QUALIFY to filter on window function results directly:
SELECT *
FROM silver.orders
QUALIFY ROW_NUMBER() OVER (
    PARTITION BY order_id ORDER BY updated_at DESC NULLS LAST,
    ingested_at DESC NULLS LAST, source_sequence DESC
) = 1;
-- Cleaner than wrapping in a CTE — equivalent result`}</CodeBox>

        <CodeBox label="In-place deduplication of a table that already has duplicates">{`-- PostgreSQL only. Test on a copy first and preserve a recoverable backup.
-- Exclude concurrent writes during this transaction; assess foreign keys,
-- triggers, locks, permissions, and the intended business-key ordering.
BEGIN;
LOCK TABLE silver.orders IN EXCLUSIVE MODE;
WITH duplicates AS (
    SELECT ctid, ROW_NUMBER() OVER (
        PARTITION BY order_id
        ORDER BY updated_at DESC NULLS LAST, ingested_at DESC NULLS LAST,
                 source_sequence DESC
    ) AS rn
    FROM silver.orders
)
DELETE FROM silver.orders
WHERE ctid IN (SELECT ctid FROM duplicates WHERE rn > 1);
-- Verify counts and survivors within the transaction before COMMIT.
-- Use ROLLBACK instead if verification fails.
COMMIT;

-- ctid is a PostgreSQL physical row locator, not a durable identifier and not
-- Snowflake syntax. For partitioned tables, use a validated engine-specific
-- strategy including table identity, or rebuild from a reviewed staging table.
-- TRUNCATE + INSERT swaps require separate engine-specific transaction, safety,
-- constraint and concurrency analysis; do not assume Snowflake DDL rolls back.`}</CodeBox>

        <Para>
          These examples assume a stable source sequence that orders ties per order.
          If that contract does not exist, preserve the unresolved versions and
          define a business resolution policy instead of pretending the winner is
          known. Row-number selection does not prevent new duplicates; enforce an
          appropriate uniqueness rule at the destination where supported.
        </Para>
      </section>

      <Divider />

      {/* ── Part 05 — NULL Handling ───────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 05 — NULL Handling" />
        <SectionTitle>NULL — The Most Misunderstood Value in SQL</SectionTitle>

        <Para>
          NULL in SQL does not mean zero. It does not mean empty string. It means
          <em> unknown</em>. This single semantic distinction causes more silent
          data errors in data engineering than almost any other SQL concept. When
          you add NULL to a number, the result is NULL. When you compare NULL to
          anything — even another NULL — the result is neither TRUE nor FALSE,
          but UNKNOWN. And UNKNOWN in a WHERE clause means the row is excluded.
        </Para>

        <SubSubTitle>Three-valued logic, and the silent WHERE-clause trap</SubSubTitle>

        <CodeBox label="NULL arithmetic, comparisons, and boolean logic">{`-- NULL arithmetic — results are always NULL
SELECT 380 + NULL;          -- NULL
SELECT NULL * 0;            -- NULL (not 0!)
SELECT 'hello' || NULL;     -- NULL (not 'hello')

-- NULL comparisons — never use = NULL
SELECT * FROM orders WHERE promo_code = NULL;   -- WRONG: returns 0 rows
SELECT * FROM orders WHERE promo_code IS NULL;  -- CORRECT

-- NULL in three-valued logic:
-- TRUE  AND NULL = NULL (not FALSE)     FALSE AND NULL = FALSE
-- TRUE  OR  NULL = TRUE                 FALSE OR  NULL = NULL (not FALSE)
-- NOT NULL       = NULL`}</CodeBox>

        <CodeBox label="Why WHERE silently drops NULL rows, and the fix">{`-- Consequence: WHERE clause excludes rows where the condition is NULL.
-- If promo_code is NULL, these rows are silently excluded:
SELECT * FROM orders WHERE promo_code != 'SAVE10';
-- Rows where promo_code IS NULL are NOT returned — they fail the != comparison

-- FIX:
SELECT * FROM orders WHERE promo_code != 'SAVE10' OR promo_code IS NULL;`}</CodeBox>

        <SubSubTitle>NULL in aggregations</SubSubTitle>

        <CodeBox label="NULLs in common aggregate functions">{`SELECT
    COUNT(*)              AS total_rows,         -- counts ALL rows including NULL
    COUNT(promo_code)     AS rows_with_promo,    -- counts only non-NULL promo_code
    COUNT(*) - COUNT(promo_code) AS rows_without_promo,
    AVG(order_amount)     AS avg_amount,         -- NULL amounts excluded from avg
    SUM(discount_amount)  AS total_discount      -- NULL discounts IGNORED, not treated as 0
FROM silver.orders;

-- Safe pattern: use COALESCE to treat NULL as 0 in sums
SELECT SUM(COALESCE(discount_amount, 0)) AS total_discount FROM silver.orders;`}</CodeBox>

        <SubSubTitle>COALESCE and NULLIF</SubSubTitle>

        <CodeBox label="Returning a default, and turning a sentinel value into NULL">{`-- COALESCE: return the first non-NULL value
SELECT order_id,
    COALESCE(promo_code, 'NO_PROMO')  AS promo_code_safe,
    COALESCE(delivery_fee, 0)          AS delivery_fee_safe,
    COALESCE(notes, special_inst, '') AS display_notes  -- try notes, then special_inst, then ''
FROM silver.orders;

-- NULLIF: return NULL if the value equals a specific value — prevents /0 elegantly
SELECT store_id, total_revenue / NULLIF(total_orders, 0) AS avg_order_value
FROM gold.store_metrics;
-- if total_orders = 0, NULLIF returns NULL → NULL/anything = NULL (not a division error)

-- Clean up placeholder values:
SELECT NULLIF(phone_number, 'N/A') AS phone_clean FROM customers;`}</CodeBox>

        <SubSubTitle>NULL in JOINs</SubSubTitle>

        <CodeBox label="NULL join keys never match, and how to tell the two kinds of NULL apart">{`-- NULL = NULL is UNKNOWN, so NULL join keys never match
SELECT o.*, c.name
FROM orders o
LEFT JOIN customers c ON o.customer_id = c.customer_id;
-- If o.customer_id IS NULL → no match → c.name IS NULL in the result

-- Common mistake: assuming every LEFT JOIN null comes from a missing match.
-- Some come from a NULL join key in the left table itself — distinguish them:
SELECT o.order_id, o.customer_id, c.name,
    CASE
        WHEN o.customer_id IS NULL THEN 'null_key_in_orders'
        WHEN c.customer_id IS NULL THEN 'missing_customer'
        ELSE 'matched'
    END AS join_status
FROM orders o
LEFT JOIN customers c ON o.customer_id = c.customer_id;`}</CodeBox>
      </section>

      <Divider />

      {/* ── Part 06 — Set Operations ──────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 06 — Set Operations" />
        <SectionTitle>Set Operations — UNION, INTERSECT, EXCEPT</SectionTitle>

        <Para>
          Set operations combine the results of two queries that have the same
          columns. They are essential for a data engineer who combines data from
          multiple sources, audits for data completeness, or identifies records
          that appear in one dataset but not another.
        </Para>

        <SubSubTitle>UNION ALL vs. UNION</SubSubTitle>

        <CodeBox label="Combining rows, with and without deduplication">{`-- UNION ALL: include all rows from both queries (keeps duplicates)
-- Use UNION ALL when every source row must be retained; it needs no set deduplication.
SELECT order_id, order_amount, 'online' AS channel FROM silver.online_orders
UNION ALL
SELECT order_id, order_amount, 'instore' AS channel FROM silver.instore_orders;

-- UNION (without ALL): deduplicate — removes rows that appear in both results
-- Deduplication can add work; inspect the plan and measure the actual query.
SELECT customer_id FROM silver.email_subscribers
UNION
SELECT customer_id FROM silver.sms_subscribers;
-- Returns unique customer_ids who subscribed to either channel`}</CodeBox>

        <SubSubTitle>INTERSECT and EXCEPT</SubSubTitle>

        <CodeBox label="Rows in both queries, and rows in only the first">{`-- INTERSECT: rows that appear in BOTH queries
SELECT customer_id FROM silver.email_subscribers
INTERSECT
SELECT customer_id FROM silver.sms_subscribers;

-- Equivalent with JOIN (sometimes more explicit):
SELECT DISTINCT e.customer_id
FROM silver.email_subscribers e
INNER JOIN silver.sms_subscribers s USING (customer_id);
-- For nullable IDs, this equality join does not match NULLs; INTERSECT can.

-- EXCEPT: rows in the first query but NOT in the second (MINUS in Oracle)
SELECT customer_id FROM silver.email_subscribers
EXCEPT
SELECT customer_id FROM silver.sms_subscribers;`}</CodeBox>

        <SubSubTitle>Real DE use cases — completeness checks and multi-source unions</SubSubTitle>

        <CodeBox label="Finding a pipeline gap with EXCEPT">{`-- Find order_ids in the source (PostgreSQL) but missing from the warehouse
SELECT order_id FROM source.orders WHERE order_date = '2026-03-17'
EXCEPT
SELECT order_id FROM silver.orders WHERE order_date = '2026-03-17';
-- Returns order_ids present in the source query but absent from the warehouse query.
-- If this returns rows: the pipeline has a gap.`}</CodeBox>
        <Para>
          The comparison assumes both datasets are queryable in the same engine and
          represent comparable snapshots, filters, and time boundaries. Set operations
          remove duplicates by default, so also reconcile counts and duplicate keys
          when multiplicity matters. A matching key set alone does not prove equal values.
        </Para>

        <CodeBox label="Combining payments from multiple providers with UNION ALL">{`WITH all_payments AS (
    SELECT payment_id, merchant_id, amount, 'stripe' AS provider, created_at
    FROM silver.stripe_payments
    UNION ALL
    SELECT payment_id, merchant_id, amount, 'paypal' AS provider, created_at
    FROM silver.paypal_payments
    UNION ALL
    SELECT payment_id, merchant_id, amount, 'square' AS provider, created_at
    FROM silver.square_payments
)
SELECT provider, DATE_TRUNC('day', created_at) AS payment_date,
    COUNT(*) AS transaction_count, SUM(amount) AS total_volume
FROM all_payments
GROUP BY 1, 2
ORDER BY 2, 1;`}</CodeBox>
      </section>

      <Divider />

      {/* ── Part 07 — SCD in SQL ─────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 07 — SCD in SQL" />
        <SectionTitle>Slowly Changing Dimensions in SQL — Types 1, 2, and 3</SectionTitle>

        <Para>
          A Slowly Changing Dimension (SCD) is a dimension table where the attribute
          values change over time — a customer changes their city, a product changes
          its category, a store changes its manager. How you handle these changes
          determines whether historical analysis produces correct or misleading results.
          SCD handling is one of the most-tested topics in data engineering interviews.
        </Para>

        <CodeBox label="SCD Type 1 — overwrite, no history preserved">{`-- Use when: you only care about current state, history is not needed
INSERT INTO silver.customers (customer_id, name, city, updated_at)
VALUES (4201938, 'Emily Johnson', 'Austin', NOW())
ON CONFLICT (customer_id)
DO UPDATE SET city = EXCLUDED.city, updated_at = EXCLUDED.updated_at;

-- PROBLEM: all historical analysis now shows Austin.
-- "How much did Emily spend while she lived in Seattle?" → impossible to answer.
-- Use SCD Type 2 if that question matters to the business.`}</CodeBox>

        <SubSubTitle>SCD Type 2 — table structure and the expire+insert steps</SubSubTitle>

        <CodeBox label="Full history preserved via versioned rows">{`CREATE TABLE silver.customers_scd2 (
    customer_sk    BIGSERIAL PRIMARY KEY,   -- surrogate key (new per version)
    customer_id    BIGINT    NOT NULL,      -- business key (same across versions)
    name           VARCHAR   NOT NULL,
    city           VARCHAR   NOT NULL,
    tier           VARCHAR   NOT NULL,
    valid_from     DATE      NOT NULL,      -- when this version became active
    valid_to       DATE,                    -- exclusive end date (NULL = current)
    is_current     BOOLEAN   NOT NULL DEFAULT TRUE,
    UNIQUE (customer_id, valid_from),
    CHECK (valid_to IS NULL OR valid_to > valid_from),
    CHECK (is_current = (valid_to IS NULL))
);
CREATE UNIQUE INDEX one_current_customer
ON silver.customers_scd2 (customer_id) WHERE is_current;

-- Existing customer, one change per day: coordinate concurrent writers.
BEGIN;
SELECT customer_sk FROM silver.customers_scd2
WHERE customer_id = 4201938 AND is_current FOR UPDATE;

-- STEP 1: expire the current row at the new version's exclusive boundary
UPDATE silver.customers_scd2
SET valid_to = CURRENT_DATE, is_current = FALSE
WHERE customer_id = 4201938 AND is_current = TRUE
  AND valid_from < CURRENT_DATE;
-- Application must verify that exactly one row was updated; otherwise ROLLBACK.

-- STEP 2: insert the new version
INSERT INTO silver.customers_scd2
    (customer_id, name, city, tier, valid_from, valid_to, is_current)
VALUES
    (4201938, 'Emily Johnson', 'Austin', 'Gold', CURRENT_DATE, NULL, TRUE);
COMMIT;`}</CodeBox>
        <Para>
          The application must enforce the update-count check before the insert and
          handle transaction errors, retries, and concurrent writers. This date-grain
          example cannot represent multiple changes on the same day. For those or
          late-arriving corrections, define timestamp precision, effective-time
          ordering, interval-overlap constraints, and a backfill policy. A unique
          current-row index alone does not prevent all historical overlaps.
        </Para>

        <SubSubTitle>Point-in-time queries, and the dbt snapshot equivalent</SubSubTitle>

        <CodeBox label="Joining a fact to the version that was active at the time">{`-- QUERY: "What city was Emily in when she placed order 9284751?"
SELECT c.city
FROM silver.orders o
JOIN silver.customers_scd2 c
  ON o.customer_id = c.customer_id
 AND o.order_date >= c.valid_from
 AND (o.order_date < c.valid_to OR c.valid_to IS NULL)
WHERE o.order_id = 9284751;
-- Returns 'Seattle' if placed before the move, 'Austin' if placed after

-- dbt snapshot pattern (change tracking; configure for your dbt version/adapter):
-- {% snapshot customers_snapshot %}
-- {{ config(target_schema='snapshots', unique_key='customer_id',
--           strategy='check', check_cols=['city', 'tier']) }}
-- SELECT customer_id, name, city, tier FROM {{ source('prod', 'customers') }}
-- {% endsnapshot %}`}</CodeBox>

        <CodeBox label="SCD Type 3 — add column, limited history">{`-- Use when: you only need to track one change back (current + previous)
CREATE TABLE silver.customers_scd3 (
    customer_id      BIGINT  PRIMARY KEY,
    name             VARCHAR NOT NULL,
    current_tier     VARCHAR NOT NULL,
    previous_tier    VARCHAR,          -- NULL if never changed
    tier_changed_at  TIMESTAMPTZ,
    city             VARCHAR NOT NULL
);

UPDATE silver.customers_scd3
SET previous_tier = current_tier,   -- save current as previous
    current_tier   = 'Platinum',    -- set new current
    tier_changed_at = NOW()
WHERE customer_id = 4201938;

-- LIMITATION: only tracks one previous value. After a second change,
-- previous_tier is overwritten — cannot answer "two changes ago?"
-- Use SCD Type 2 for full history.`}</CodeBox>
      </section>

      <Divider />

      {/* ── Part 08 — Date and Time SQL ───────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 08 — Date and Time SQL" />
        <SectionTitle>Date and Time SQL — Arithmetic, Truncation, and Timezone Handling</SectionTitle>

        <Para>
          Date and time manipulation is in almost every data engineering query.
          Daily aggregations, week-over-week comparisons, cohort analysis by
          signup month, session duration calculations — all require solid date
          SQL skills. The syntax varies slightly between databases; we cover
          PostgreSQL with notes on Snowflake and BigQuery differences.
        </Para>

        <SubSubTitle>Date truncation and arithmetic</SubSubTitle>

        <CodeBox label="DATE_TRUNC across warehouses, and PostgreSQL date arithmetic">{`SELECT order_id, created_at,
    DATE_TRUNC('day',   created_at) AS order_day,        -- 2026-03-17 00:00:00
    DATE_TRUNC('week',  created_at) AS order_week_start, -- 2026-03-16 (Monday)
    DATE_TRUNC('month', created_at) AS order_month,      -- 2026-03-01 00:00:00
    DATE_TRUNC('year',  created_at) AS order_year        -- 2026-01-01 00:00:00
FROM silver.orders;
-- Snowflake: DATE_TRUNC('month', created_at) — same syntax
-- BigQuery: DATE_TRUNC(order_date, MONTH) for DATE; use TIMESTAMP_TRUNC
-- or DATETIME_TRUNC for the corresponding timestamp/datetime type.

SELECT
    CURRENT_DATE - INTERVAL '7 days'  AS week_ago,
    CURRENT_DATE + INTERVAL '30 days' AS thirty_ahead,
    EXTRACT(DOW FROM CURRENT_DATE)    AS day_of_week,   -- 0=Sunday, 6=Saturday
    EXTRACT(EPOCH FROM created_at)    AS unix_ts,       -- seconds since 1970
    CURRENT_DATE - order_date         AS days_since_order,
    AGE(CURRENT_DATE, order_date)     AS age_interval   -- interval '14 days'
FROM silver.orders;`}</CodeBox>

        <SubSubTitle>Common date-range patterns</SubSubTitle>

        <CodeBox label="Last 7 days, month-to-date, previous month, same day last year">{`-- Last 7 days (inclusive of today):
WHERE order_date >= CURRENT_DATE - INTERVAL '6 days'
          AND order_date < CURRENT_DATE + INTERVAL '1 day'

-- Month-to-date:
WHERE order_date >= DATE_TRUNC('month', CURRENT_DATE)
  AND order_date <  CURRENT_DATE + INTERVAL '1 day'

-- Previous full month:
WHERE order_date >= DATE_TRUNC('month', CURRENT_DATE - INTERVAL '1 month')
  AND order_date <  DATE_TRUNC('month', CURRENT_DATE)

-- Last complete week (Monday–Sunday):
WHERE order_date >= DATE_TRUNC('week', CURRENT_DATE - INTERVAL '7 days')
  AND order_date <  DATE_TRUNC('week', CURRENT_DATE)`}</CodeBox>

        <SubSubTitle>Timezone handling</SubSubTitle>

        <CodeBox label="Converting UTC storage to local time for display and reporting">{`-- PostgreSQL example assumes created_at is TIMESTAMPTZ (an instant).
-- Use a business timezone for local reporting boundaries, not only display.

-- PostgreSQL:
SELECT order_id,
    created_at AT TIME ZONE 'America/New_York' AS created_at_local
FROM silver.orders;

-- Snowflake:  SELECT CONVERT_TIMEZONE('UTC', 'America/New_York', created_at) ...
-- BigQuery:   SELECT DATETIME(created_at, 'America/New_York') ...

-- Safe local-day grouping (orders placed between midnight and midnight local time):
SELECT DATE(created_at AT TIME ZONE 'America/New_York') AS order_date_local,
    COUNT(*) AS order_count
FROM silver.orders
GROUP BY 1 ORDER BY 1;`}</CodeBox>
        <Para>
          PostgreSQL <code>timestamptz</code> represents an instant; conversion to
          local wall time depends on the named timezone and daylight-saving rules.
          A <code>timestamp without time zone</code> needs its source timezone
          interpreted first. Date filters and <code>CURRENT_DATE</code> also depend
          on the session or reporting timezone; choose it explicitly.
        </Para>

        <SubTitle>Cohort analysis — the classic date SQL challenge</SubTitle>

        <CodeBox label="Assigning cohorts, and listing every active month per customer">{`-- Monthly cohort retention: for each signup month cohort,
-- what % of customers are still ordering in month N?

WITH
-- Step 1: assign each customer to their signup cohort (month of first order)
cohort_assignment AS (
    SELECT customer_id, DATE_TRUNC('month', MIN(order_date)) AS cohort_month
    FROM silver.orders
    WHERE status = 'delivered'
    GROUP BY customer_id
),
-- Step 2: for each customer, list every month they had at least one order
active_months AS (
    SELECT DISTINCT customer_id, DATE_TRUNC('month', order_date) AS active_month
    FROM silver.orders
    WHERE status = 'delivered'
),`}</CodeBox>

        <CodeBox label="...continued — computing cohort_period and the retention percentage">{`-- Step 3: join and calculate cohort_period (0 = cohort month, 1 = one month later)
cohort_data AS (
    SELECT ca.cohort_month, am.active_month,
        EXTRACT(YEAR FROM AGE(am.active_month, ca.cohort_month)) * 12
        + EXTRACT(MONTH FROM AGE(am.active_month, ca.cohort_month)) AS cohort_period,
        COUNT(DISTINCT am.customer_id) AS customers_active
    FROM cohort_assignment ca
    JOIN active_months am USING (customer_id)
    WHERE am.active_month >= ca.cohort_month
    GROUP BY 1, 2, 3
),
-- Step 4: calculate cohort size (customers in month 0)
cohort_sizes AS (
    SELECT cohort_month, customers_active AS cohort_size
    FROM cohort_data WHERE cohort_period = 0
)
-- Final: retention rates
SELECT cd.cohort_month, cs.cohort_size, cd.cohort_period, cd.customers_active,
    ROUND(cd.customers_active::NUMERIC / cs.cohort_size * 100, 1) AS retention_pct
FROM cohort_data cd
JOIN cohort_sizes cs USING (cohort_month)
ORDER BY cohort_month, cohort_period;`}</CodeBox>
      </section>

      <Divider />

      {/* ── Part 09 — Query Optimisation ─────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 09 — Query Optimisation" />
        <SectionTitle>Query Optimisation — Writing SQL That Is Fast, Not Just Correct</SectionTitle>

        <Para>
          Correct SQL and fast SQL are not the same thing. A data engineer whose
          queries take 40 minutes when they should take 40 seconds is a pipeline
          SLA risk. Query optimisation is not premature optimisation — it is the
          difference between a pipeline that meets its morning SLA and one that
          does not.
        </Para>

        <SubSubTitle>Reading EXPLAIN ANALYZE in PostgreSQL</SubSubTitle>

        <CodeBox label="A query plan, and the signals that matter">{`EXPLAIN ANALYZE
SELECT s.store_name, COUNT(*) AS order_count, SUM(o.order_amount) AS total_revenue
FROM silver.orders o
JOIN silver.stores s ON o.store_id = s.store_id
WHERE o.order_date >= '2026-01-01'
GROUP BY s.store_name;

-- Sample output:
-- HashAggregate (actual time=892ms rows=10)
--   ->  Hash Join (actual time=24ms rows=482k)
--         ->  Index Scan using idx_orders_date on orders o (rows=482193)
--         ->  Hash -> Seq Scan on stores s (rows=10)
-- Execution Time: 896 ms`}</CodeBox>

        <Output>{`KEY THINGS TO LOOK FOR:
"Seq Scan" on a large table       → may be appropriate or worth investigating
"Index Scan"                      → index is used; not automatically fastest
"Hash Join" / "Nested Loop"       → inspect actual rows, loops and resource use
large estimate/actual differences  → investigate statistics, skew, correlations
node timing                        → interpret alongside loops and child timings`}</Output>

        <SubSubTitle>Reading EXPLAIN in Snowflake</SubSubTitle>

        <CodeBox label="Snowflake uses micro-partition pruning, not traditional indexes">{`EXPLAIN
SELECT store_name, SUM(amount) FROM orders WHERE order_date >= '2026-01-01'
GROUP BY store_name;

-- EXPLAIN shows a logical plan with estimated assigned partitions and bytes.
-- Inspect the executed query's Query Profile for actual scan and spill metrics.
-- Investigate pruning, data layout and filter selectivity before changing
-- clustering; compare rewrite cost and warehouse size if actual spill occurs.`}</CodeBox>

        <SubSubTitle>Ten impactful optimisation rules — 1 through 5</SubSubTitle>

        <CodeBox label="Filter early, avoid SELECT *, don't wrap indexed columns, prefer JOINs, COUNT(*)">{`-- 1. FILTER EARLY — push WHERE conditions as early as possible in CTEs
-- GOOD: filter before the JOIN, reducing rows joining
WITH recent_orders AS (SELECT * FROM orders WHERE order_date >= '2026-03-01')
SELECT * FROM recent_orders o JOIN customers c USING (customer_id);

-- 2. AVOID SELECT * — on columnar warehouses it reads every column,
-- negating the columnar benefit
SELECT order_id, customer_id, amount FROM orders;

-- 3. CONSIDER FILTER SHAPE — functions may affect indexes or pruning.
-- PostgreSQL expression indexes and optimizers can change the outcome.
-- Example: WHERE EXTRACT(YEAR FROM order_date) = 2026
-- GOOD: WHERE order_date >= '2026-01-01' AND order_date < '2027-01-01'

-- 4. COMPARE JOINS AND CORRELATED SUBQUERIES using actual plans.
-- Optimizers may transform or decorrelate a query; neither form always wins.

-- 5. COUNT(*) is the SQL standard — no practical difference from COUNT(1)
-- in modern databases. Use COUNT(*).`}</CodeBox>

        <SubSubTitle>Ten impactful optimisation rules — 6 through 10</SubSubTitle>

        <CodeBox label="Avoid unneeded DISTINCT, materialise reused CTEs, prune partitions, join order, approximation">{`-- 6. AVOID DISTINCT WHEN NOT NEEDED — it triggers an extra sort/hash step.
-- If the join is known to produce unique rows, omit DISTINCT.

-- 7. COMPARE MATERIALISATION when reusing complex CTEs — engine behavior
-- varies. A temporary table may help or add I/O and operational costs.

-- 8. PARTITION PRUNING — when appropriate, filter partition columns and
-- inspect the plan; other optimizations and table layouts also affect scans.

-- 9. JOIN ORDER — inspect the chosen plan. Cost-based optimizers may reorder
-- joins; query text position alone is not a portable build-side hint.

-- 10. APPROXIMATE FUNCTIONS for exploration on very large datasets:
SELECT APPROX_COUNT_DISTINCT(customer_id) FROM orders;              -- Snowflake
SELECT APPROX_COUNT_DISTINCT(customer_id) FROM orders;              -- BigQuery (simplest option)

-- BigQuery's HLL_COUNT functions expose the underlying sketch — useful when you
-- want to pre-compute one sketch per partition (e.g. per day) and merge them
-- later without rescanning raw data. HLL_COUNT.INIT must run in an inner query,
-- producing one sketch per group; HLL_COUNT.MERGE aggregates those sketches in
-- an outer query — the two cannot be nested inside each other at the same level:
SELECT HLL_COUNT.MERGE(daily_sketch) AS approx_distinct_customers
FROM (
    SELECT order_date, HLL_COUNT.INIT(customer_id) AS daily_sketch
    FROM orders
    GROUP BY order_date
);
-- Approximation error, resources, and speed depend on implementation and data;
-- validate the error budget and benchmark the actual workload.`}</CodeBox>
      </section>

      <Divider />

      {/* ── Part 10 — Warehouse-Specific SQL ─────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 10 — Warehouse-Specific SQL" />
        <SectionTitle>Warehouse-Specific SQL — Snowflake, BigQuery, Redshift Differences</SectionTitle>

        <Para>
          SQL is standardised but every warehouse adds its own extensions and has
          its own quirks. When you switch warehouses or work across multiple, these
          differences cause silent errors or failed queries. Here are the most
          important differences a data engineer needs to know.
        </Para>

        <SubSubTitle>JSON / semi-structured data, and array handling</SubSubTitle>

        <CodeBox label="Three warehouses, three JSON path syntaxes and array-unpacking styles">{`-- PostgreSQL:
SELECT payload->>'order_id' AS order_id, (payload->>'amount')::DECIMAL
FROM orders WHERE payload IS NOT NULL;

-- Snowflake (VARIANT column):
SELECT payload:order_id::INTEGER          AS order_id,
       payload:customer.city::VARCHAR     AS city,        -- nested path
       payload:items[0]:name::VARCHAR     AS first_item   -- array index
FROM orders;

-- BigQuery (JSON column):
SELECT JSON_VALUE(payload, '$.order_id') AS order_id,
       JSON_VALUE(payload, '$.customer.city') AS city
FROM orders;

-- ARRAY UNPACKING:
SELECT order_id, UNNEST(items) AS item FROM orders;                    -- PostgreSQL
SELECT o.order_id, f.value:item_name::VARCHAR FROM orders o,
       LATERAL FLATTEN(input => o.items) f;                            -- Snowflake
SELECT order_id, item FROM orders, UNNEST(items) AS item;              -- BigQuery`}</CodeBox>

        <SubSubTitle>QUALIFY, string functions, and regex</SubSubTitle>

        <CodeBox label="Filtering window results, concatenation, splitting, and pattern matching">{`-- PostgreSQL requires a CTE to filter on a window function:
WITH ranked AS (SELECT *, ROW_NUMBER() OVER (...) AS rn FROM orders)
SELECT * FROM ranked WHERE rn = 1;

-- Snowflake / BigQuery — QUALIFY filters window results directly:
SELECT * FROM orders
QUALIFY ROW_NUMBER() OVER (PARTITION BY order_id ORDER BY updated_at DESC) = 1;

-- String splitting:
-- PostgreSQL/Snowflake: SPLIT_PART(str, delimiter, field_number)
-- BigQuery:             SPLIT(str, delimiter)[OFFSET(0)]  — returns an array

-- Regex:
-- PostgreSQL: ~ for match, regexp_replace(), regexp_match()
-- Snowflake:  REGEXP_LIKE(), REGEXP_REPLACE(), REGEXP_SUBSTR()
-- BigQuery:   REGEXP_CONTAINS(), REGEXP_REPLACE(), REGEXP_EXTRACT()`}</CodeBox>

        <SubSubTitle>Date functions and row limiting</SubSubTitle>

        <CodeBox label="The same operation, three different function names">{`        -- Date truncation — choose the function for the input type:
        DATE_TRUNC('month', order_date) -- PostgreSQL, Snowflake
        DATE_TRUNC(order_date, MONTH)   -- BigQuery DATE
        TIMESTAMP_TRUNC(ts, MONTH, 'UTC') -- BigQuery TIMESTAMP
        DATETIME_TRUNC(local_dt, MONTH)  -- BigQuery DATETIME

-- Adding intervals:
ts + INTERVAL '7 days'          -- PostgreSQL
DATEADD('day', 7, ts)           -- Snowflake
        DATE_ADD(order_date, INTERVAL 7 DAY) -- BigQuery DATE
        TIMESTAMP_ADD(ts, INTERVAL 7 DAY)  -- BigQuery TIMESTAMP

-- Limiting rows:
SELECT * FROM orders LIMIT 10;                    -- PostgreSQL, Snowflake, BigQuery
SELECT TOP 10 * FROM orders;                       -- SQL Server / Redshift (also supports LIMIT)
SELECT * FROM orders FETCH FIRST 10 ROWS ONLY;     -- SQL standard`}</CodeBox>
      </section>

      <Divider />

      {/* ── Misconceptions ────────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="myth">
        <SectionTag text="// Misconceptions" />
        <SectionTitle>Five Misconceptions About SQL for Data Engineering</SectionTitle>

        {[
          {
            wrong: '"A window function is basically a GROUP BY with extra syntax"',
            right: 'Part 02 draws the actual distinction: GROUP BY collapses rows into one per group, while a window function returns a value on every individual row without collapsing anything — that\'s exactly why "each order alongside its store\'s total revenue" is trivial with a window function and impossible with GROUP BY alone.',
          },
          {
            wrong: '"RANK() is fine for deduplication — it and ROW_NUMBER() do basically the same thing"',
            right: 'Part 02 and Part 04 are both explicit that RANK() can return more than one row per group when values tie, while ROW_NUMBER() guarantees exactly one — deduplication logic that uses RANK() silently keeps duplicate rows whenever a tie happens to occur.',
          },
          {
            wrong: '"SUM() and AVG() treat NULL the same way COALESCE(x, 0) would"',
            right: 'Part 05 explains that common aggregates ignore NULL inputs. For SUM, replacing NULL with zero does not change the result when at least one non-NULL input exists, but changes an all-NULL group to zero. AVG changes because zero inputs affect the denominator. Neither substitution reconstructs unknown values.',
          },
          {
            wrong: '"UNION is the safe default when combining data from multiple sources"',
            right: 'Part 06 is explicit that UNION ALL should be the default in data pipelines — UNION\'s deduplication can silently drop a legitimate record from one source that happens to share every column value with a record from another, which is exactly the kind of coincidental collision multi-source payment data can produce.',
          },
          {
            wrong: '"WHERE status != \'cancelled\' returns every non-cancelled row"',
            right: 'Part 05 and this lesson\'s Interview Prep Q4 both walk through the same trap: because NULL != anything evaluates to NULL rather than TRUE, any row where status IS NULL is silently excluded from that filter — the query looks like it means "everything except cancelled" but actually means "everything except cancelled and anything with unknown status."',
          },
        ].map((item, i) => (
          <div key={i} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '20px 24px', marginBottom: 16 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--red)', marginBottom: 8, fontFamily: 'var(--font-mono)' }}>✕ &quot;{item.wrong}&quot;</div>
            <div style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.7 }}>{item.right}</div>
          </div>
        ))}
      </section>

      <Divider />

      {/* ── Part 11 — Real World ─────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="story">
        <SectionTag text="// Part 11 — Real World" />
        <div style={{
          fontSize: 10, fontWeight: 700, letterSpacing: '.12em',
          textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 12,
          fontFamily: 'var(--font-mono)',
        }}>
          💼 What This Looks Like at Work
        </div>
        <SectionTitle>A Complete dbt Gold Model — Revenue Dashboard SQL</SectionTitle>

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
            Task — FreshCart Daily Revenue Dashboard model
          </div>

          <Para>
            The analytics team needs a Gold layer table that powers the daily revenue
            dashboard. Requirements: daily revenue per store per category, with
            running month-to-date totals, day-over-day change, and store ranking
            within category. This is an illustrative PostgreSQL-oriented dbt model,
            not a production-ready model or evidence of live FreshCart operations.
            It assumes one row per item line and an exact numeric{' '}
            <code>oi.line_amount</code> representing that line&rsquo;s allocated net
            merchandise revenue. Define treatment of discounts, refunds, tax, shipping,
            and late changes before using real data.
          </Para>

          <SubSubTitle>Base and daily aggregation</SubSubTitle>

          <CodeBox label="gold/daily_store_category_metrics.sql — steps 1-2">{`-- Refresh: daily at 06:00 AM ET

WITH
-- Step 1: Base — delivered orders in the analysis window,
-- filter pushed down to Silver before any aggregation
base AS (
    SELECT o.order_id, o.store_id, p.category, oi.line_amount,
        DATE(o.created_at AT TIME ZONE 'America/New_York') AS order_date
    FROM silver.orders o
    JOIN silver.order_items oi ON o.order_id = oi.order_id
    JOIN silver.products p    ON oi.product_id = p.product_id
    WHERE o.status = 'delivered'
      AND o.created_at >= (
          DATE_TRUNC('month',
              (CURRENT_TIMESTAMP AT TIME ZONE 'America/New_York') - INTERVAL '2 months')
          AT TIME ZONE 'America/New_York'
      )
    -- Local month boundary converted to an instant; two months of context
),
-- Step 2: Daily aggregation by store + category
daily_agg AS (
    SELECT store_id, category, order_date,
        COUNT(DISTINCT order_id) AS order_count,
        SUM(line_amount)         AS daily_revenue
    FROM base
    GROUP BY 1, 2, 3
),`}</CodeBox>

          <SubSubTitle>The window function layer</SubSubTitle>

          <CodeBox label="...continued — step 3, running totals, day-over-day, and ranking">{`-- Step 3: Window function layer — running totals, comparisons, rankings
enriched AS (
    SELECT store_id, category, order_date, order_count, daily_revenue,

        -- Running month-to-date revenue
        SUM(daily_revenue) OVER (
            PARTITION BY store_id, category, DATE_TRUNC('month', order_date)
            ORDER BY order_date
            ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
        ) AS mtd_revenue,

        -- Compare only when the previous available row is the previous day.
        CASE WHEN LAG(order_date) OVER (
            PARTITION BY store_id, category ORDER BY order_date
        ) = order_date - 1
        THEN daily_revenue - LAG(daily_revenue) OVER (
            PARTITION BY store_id, category ORDER BY order_date
        ) ELSE NULL END AS dod_revenue_change,

        -- Average of up to 7 observed daily rows, not necessarily calendar days
        ROUND(AVG(daily_revenue) OVER (
            PARTITION BY store_id, category ORDER BY order_date
            ROWS BETWEEN 6 PRECEDING AND CURRENT ROW
        ), 2) AS moving_avg_7_observed_rows,

        -- Rank within category on each day (which store performed best?)
        RANK() OVER (
            PARTITION BY category, order_date ORDER BY daily_revenue DESC
        ) AS store_rank_in_category

    FROM daily_agg
),`}</CodeBox>

          <SubSubTitle>Final dimension join</SubSubTitle>

          <CodeBox label="...continued — step 4, adding store attributes">{`final AS (
    SELECT e.*, s.store_name, s.city, s.store_manager
    FROM enriched e
    JOIN silver.stores s USING (store_id)
)
SELECT * FROM final
ORDER BY order_date DESC, category, store_rank_in_category;`}</CodeBox>

          <Para>
            This model uses every major pattern from this lesson: CTE chain for
            readability and testability, filter pushdown in the base CTE, window
            functions for running totals and rankings, a date-aware LAG comparison,
            and a final JOIN to dimension attributes. Order counts are distinct
            within each category; an order spanning categories appears in each
            category and must not be summed across categories as a unique count.
            Validate line uniqueness, product and store join cardinality, currency,
            time boundaries, completeness, and metric definitions before deployment.
            To report zero-sales calendar days or a true seven-calendar-day average,
            add a calendar spine and define how missing observations are treated.
          </Para>
        </div>
      </section>

      <Divider />

      {/* ── Part 12 — Interview Prep ─────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="prep">
        <SectionTag text="// Part 12 — Interview Prep" />
        <SectionTitle>5 Interview Questions — With Complete Answers</SectionTitle>

        {[
          {
            q: 'Q1. What is a window function and how does it differ from GROUP BY?',
            a: `Both window functions and GROUP BY perform calculations across multiple rows. The critical difference is that GROUP BY collapses multiple rows into one output row per group, while window functions perform the calculation but return a value for each individual input row without collapsing them.

A GROUP BY query that calculates total revenue per store returns one row per store — the individual order rows disappear. A window function SUM(amount) OVER (PARTITION BY store_id) returns the store's total revenue on every single order row, alongside all the other order fields.

This makes window functions indispensable for calculations that need both the individual row detail and an aggregated value at the same time. For example: "show me each order alongside the percentage of that order's store's total revenue" — impossible with GROUP BY alone, straightforward with a window function.

Window functions also enable calculations that are logically difficult with GROUP BY: running totals (cumulative sum as you move through rows in order), moving averages (average of the last N rows), row-to-row comparisons (compare each row to the previous row using LAG), and ranking within groups (identify the top 3 orders per store using ROW_NUMBER).

The OVER clause is what defines the window: PARTITION BY divides rows into independent groups (like GROUP BY), ORDER BY defines the sequence within the partition, and the optional frame clause (ROWS/RANGE BETWEEN) defines exactly which rows are included in the calculation for each row.`,
          },
          {
            q: 'Q2. Write a SQL query to find duplicate records in a table and keep only the most recent version of each.',
            a: `The standard approach uses ROW_NUMBER() with PARTITION BY on the business key and ORDER BY on the timestamp you want to use as the tie-breaker.

The query structure: wrap the table in a CTE that assigns a row number to each record within its duplicate group. Row number 1 in each group gets the "keep" designation based on the ORDER BY clause inside the window. Then the outer query filters to only keep row number 1.

Using order_id as the business key and updated_at as the recency indicator:

WITH deduped AS (
  SELECT *, ROW_NUMBER() OVER (
    PARTITION BY order_id ORDER BY updated_at DESC NULLS LAST,
    ingested_at DESC NULLS LAST, source_sequence DESC
  ) AS rn
  FROM silver.orders
)
SELECT * EXCLUDE (rn) FROM deduped WHERE rn = 1;

Note: SELECT * EXCLUDE (...) is Snowflake/DuckDB-specific syntax — it does not exist in PostgreSQL. In PostgreSQL, list the columns you want explicitly instead of using *: SELECT order_id, customer_id, store_id, order_amount, status, updated_at FROM deduped WHERE rn = 1.

The choice of ORDER BY inside the window determines which copy is kept. DESC on updated_at keeps the most recently modified version; specify NULL ordering. ASC keeps the earliest version. Adding ingested_at can break some ties, but a stable unique source sequence is needed to resolve any remaining ties deterministically. If the source offers no valid ordering, retain and investigate the ambiguity.

In Snowflake, QUALIFY simplifies this to a single SELECT without a wrapping CTE: SELECT * FROM silver.orders QUALIFY ROW_NUMBER() OVER (PARTITION BY order_id ORDER BY updated_at DESC NULLS LAST, ingested_at DESC NULLS LAST, source_sequence DESC) = 1.

The key distinction to understand: ROW_NUMBER should be used for deduplication rather than RANK or DENSE_RANK, because ROW_NUMBER guarantees exactly one row per partition group regardless of ties. RANK can return multiple rows with rank=1 when two rows tie on the ORDER BY column.`,
          },
          {
            q: 'Q3. Explain SCD Type 2. Write the SQL to insert a new version of a customer record when their city changes.',
            a: `A Slowly Changing Dimension Type 2 tracks the full history of changes to a dimension by adding a new row for each change rather than overwriting the existing row. Each row in the table represents one version of the entity during a specific time period.

The table has three metadata columns: valid_from (the date this version became active), valid_to (the date this version was superseded — NULL for the current version), and is_current (a boolean flag for easy filtering of current records).

When a customer's city changes from Seattle to Austin, two operations are needed in a single transaction. With the half-open date intervals used in Part 07, expire the active row at today's date, then insert a new row beginning today. Lock the current row, verify exactly one row was updated before inserting, and roll back on failure. This date-grain example assumes at most one change per day.

BEGIN;
SELECT customer_sk FROM silver.customers_scd2
WHERE customer_id = 4201938 AND is_current FOR UPDATE;
UPDATE silver.customers_scd2
SET valid_to = CURRENT_DATE, is_current = FALSE
WHERE customer_id = 4201938 AND is_current = TRUE AND valid_from < CURRENT_DATE;
-- Verify one row was updated; otherwise ROLLBACK instead of continuing.

INSERT INTO silver.customers_scd2 (customer_id, name, city, tier, valid_from, valid_to, is_current)
VALUES (4201938, 'Emily Johnson', 'Austin', 'Gold', CURRENT_DATE, NULL, TRUE);
COMMIT;

The value of this pattern becomes clear when you need to answer time-sensitive questions. To find the city a customer lived in when they placed a specific order, join the order to the SCD2 table on both customer_id and the condition that the order date falls within the row's valid_from to valid_to range. This correctly returns Seattle for orders placed before the move and Austin for orders placed after.

dbt snapshots are one option for change tracking; their behavior and transactional guarantees depend on the adapter and configuration. Snapshot cadence also determines which intermediate changes can be observed.`,
          },
          {
            q: 'Q4. A query is returning wrong results when filtering with WHERE status != "cancelled". What might be wrong and how do you fix it?',
            a: `The most likely cause is NULL values in the status column. This is a classic SQL three-valued logic problem.

In SQL, comparison operators — including != — return NULL (not FALSE) when either operand is NULL. The expression NULL != "cancelled" evaluates to NULL, not TRUE. And in a WHERE clause, rows where the condition evaluates to NULL are excluded from the result — they are treated the same as rows where the condition is FALSE.

So if status IS NULL for some rows, those rows will not appear in the result of WHERE status != "cancelled". The query says "give me everything except cancelled orders" but the result is actually "give me delivered and placed orders, and silently drop all orders with NULL status."

The fix is to explicitly handle the NULL case:
WHERE status != 'cancelled' OR status IS NULL

This returns all rows where status is not "cancelled" including rows where status is NULL. Whether NULL status rows should be included depends on the business logic — but the point is that the developer should make this decision explicitly, not have it silently made by NULL comparison semantics.

This same trap appears in many other contexts: LEFT JOIN filtering, NOT IN with NULL values (a query like WHERE customer_id NOT IN (SELECT customer_id FROM blacklist) silently returns no rows if any blacklist customer_id is NULL), and aggregate filters. The rule is: whenever you see a filter that involves NOT or != on a nullable column, check whether NULL handling is correct.`,
          },
          {
            q: 'Q5. What is the difference between UNION and UNION ALL? When should you use each in a data pipeline?',
            a: `Both UNION and UNION ALL combine the result sets of two queries with the same column structure. The difference is that UNION ALL includes all rows from both queries — including duplicates — while UNION deduplicates the result, returning only distinct rows.

UNION removes duplicate projected rows, which can add sorting or hashing work. UNION ALL preserves multiplicity. Actual execution plans and performance depend on the engine and workload; benchmark the query instead of assuming a fixed speed difference.

In data engineering, UNION ALL should be the default choice in almost all cases, for three reasons.

First, performance: UNION ALL avoids set-level deduplication, which can reduce work when both forms otherwise meet the requirement. Measure the actual plan.

Second, correctness for source combination: when you are combining data from multiple sources into one unified table — all payments from Stripe, Square, and Venmo into a single payments table — you typically want all records from all sources. A legitimate payment in Stripe that happens to have the same amount and timestamp as a Square payment would be silently removed by UNION but correctly preserved by UNION ALL.

Third, explicit deduplication: if deduplication is needed, it is better to do it explicitly and intentionally — using ROW_NUMBER or DISTINCT with specific column-level logic — rather than implicitly through UNION. Explicit deduplication lets you control which duplicate copy is kept and makes the deduplication intent visible to code reviewers.

Use UNION (without ALL) only when you genuinely want to find the set of distinct values that appear in either result — like finding unique customer IDs who appear in either the email or SMS subscriber list. Even then, consider whether UNION ALL followed by a SELECT DISTINCT gives you more control.`,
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
            q: 'Wrapping every window function call in its own repeated OVER (...) instead of naming it once',
            a: 'Part 02\'s LAG examples show this compounding fast — the same PARTITION BY store_id ORDER BY order_date gets typed three or four times in one query. It works, but it\'s also exactly how a day-over-day calculation quietly drifts out of sync with the row it\'s supposed to compare against when only one copy gets edited.',
          },
          {
            q: 'Reaching for a nested subquery instead of a CTE chain when a query has more than one logical step',
            a: 'Part 03 compares nested and CTE versions of the same approach, although the illustrated output columns differ. Either can be tested in isolation; naming logical stages can make review and debugging easier when it improves clarity.',
          },
          {
            q: 'Assuming SUM() or AVG() over a column with NULLs is equivalent to treating those NULLs as zero',
            a: 'Part 05 is explicit that aggregate functions ignore NULLs rather than substituting zero — a revenue total can look "off by a suspiciously small amount" for months before anyone notices, which is exactly the failure mode in this lesson\'s Error Library\'s first entry.',
          },
          {
            q: 'Filtering with a plain != or NOT IN on a column that can contain NULL',
            a: 'Three-valued logic makes NULL != x evaluate to UNKNOWN, so those rows are excluded. Add OR column IS NULL only when the business rule includes them. NOT IN also behaves unexpectedly if its subquery returns NULL; consider a carefully specified NOT EXISTS and test nullable keys on both sides.',
          },
          {
            q: 'Defaulting to UNION instead of UNION ALL when combining rows from multiple sources',
            a: 'Part 06 and this lesson\'s Misconceptions section both flag the same risk — UNION\'s deduplication can silently drop a genuinely distinct record from one source that happens to match another source\'s row on every visible column, which is a real risk when combining payment data from multiple providers.',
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
            error: `Incorrect revenue total — SUM(order_amount) returns less than expected; COUNT(*) and COUNT(order_amount) return different numbers`,
            cause: 'COUNT(*) counts rows while COUNT(order_amount) counts non-NULL values; their difference identifies missing amounts. SUM and AVG ignore NULLs, but the missing true amounts are unknown, so the correct total cannot be inferred from the aggregate alone.',
            fix: 'Investigate and restore missing values from an authoritative source. Use SUM(COALESCE(order_amount, 0)) only when the business contract says NULL means zero; an empty input still yields NULL. Add a NOT NULL constraint when appropriate and audit ingestion metadata and reprocessing.',
          },
          {
            error: `Window function error: column "store_id" must appear in GROUP BY or be used in an aggregate function`,
            cause: 'A window function was mixed with a GROUP BY in the same SELECT, and a column was referenced that belongs to neither. Window functions can be used alongside GROUP BY but the window function must operate on the aggregated result, not on individual rows. The query tried to partition by a column that was not part of the GROUP BY.',
            fix: 'Separate the aggregation and the window function into two CTEs: first GROUP BY to aggregate, then apply window functions over the aggregated result. Never try to use raw row-level columns in window functions within the same query as GROUP BY unless those columns are in the GROUP BY list.',
          },
          {
            error: `Snowflake query scanned ALL partitions despite a WHERE clause on the date column — partition pruning not occurring`,
            cause: 'Limited pruning may reflect data distribution, filter selectivity, clustering, expression support, or query shape. A missing clustering key or a function in a filter does not by itself prove why pruning did not occur.',
            fix: 'Inspect the actual query profile and partition metrics, then test direct range filters and assess clustering costs and benefit for the workload. For partitioned data lakes, verify the engine recognizes partition columns and filters; layout and pruning behavior are engine-specific.',
          },
          {
            error: `A recursive hierarchy query keeps running or exceeds its resource or timeout limit`,
            cause: 'A reachable cycle or an incorrect recursive join can repeatedly generate rows. PostgreSQL does not guarantee that such a query automatically raises the quoted rules-recursion error; a root-only tree traversal may not reach a disconnected cycle at all.',
            fix: 'Track visited identifiers or use the PostgreSQL CYCLE clause where supported; set an appropriate depth bound and statement timeout as additional safeguards. A bound may truncate legitimate results. Separately audit disconnected or cyclic components and repair source data.',
          },
          {
            error: `dbt model fails: column "rn" does not exist — after refactoring a CTE that used ROW_NUMBER() AS rn`,
            cause: 'The SELECT alias was used in a WHERE clause at the same query level, or the CTE that exposes it was no longer referenced. In PostgreSQL, a SELECT alias is not available in that same level\'s WHERE clause; an outer query can reference it when the CTE projects it.',
            fix: 'Wrap the window result in a CTE or subquery and reference the projected alias from the outer WHERE: WITH ranked AS (SELECT *, ROW_NUMBER() OVER (...) AS rn FROM orders) SELECT * FROM ranked WHERE rn = 1. Snowflake QUALIFY offers an engine-specific alternative.',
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

      <DEWorkshop title="Deduplicate updates with a deterministic winner"
        objective="Use ROW_NUMBER with an explicit tie breaker to build current state without losing event history."
        prerequisites="SELECT, CTEs, GROUP BY, JOIN and window functions. This local Python example executes SQL in SQLite.">
        <p>
          This workshop assumes the advanced query concepts taught above. For a
          foundation refresher, review <a href="/learn/sql/select-from">SELECT and FROM</a>,
          <a href="/learn/sql/group-by"> GROUP BY</a>, and
          <a href="/learn/sql/window-functions-intro"> window functions</a>.
        </p>
        <p>Order 7 arrives three times: two updates share the same timestamp but have different source sequence numbers. Ordering only by timestamp lets the engine choose either tied row. Declare a stable ordering derived from source semantics and keep raw events separately from current state.</p>
        <WorkshopCode language="python" expectedOutput={"7 paid\n8 new"}>{`import sqlite3
db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE updates (order_id INTEGER, updated_at TEXT, seq INTEGER, status TEXT);
INSERT INTO updates VALUES
 (7, '2026-01-01T10:00:00Z', 1, 'new'),
 (7, '2026-01-01T11:00:00Z', 2, 'pending'),
 (7, '2026-01-01T11:00:00Z', 3, 'paid'),
 (8, '2026-01-01T09:00:00Z', 1, 'new');
""")
query = """
WITH ranked AS (
  SELECT *, ROW_NUMBER() OVER (
    PARTITION BY order_id ORDER BY updated_at DESC, seq DESC
  ) AS rn
  FROM updates
)
SELECT order_id, status FROM ranked WHERE rn = 1 ORDER BY order_id
"""
for order_id, status in db.execute(query):
    print(order_id, status)`}</WorkshopCode>
        <p>The source sequence is meaningful here; an arbitrary hash is not evidence that an update happened later. If the source cannot order tied updates, preserve the ambiguity and define a resolution policy. SELECT DISTINCT removes identical rows but does not choose the correct business version.</p>
        <h3>Practice: add a delete</h3>
        <p>Add a newer deletion event. Should you filter deletes before or after ranking when constructing current state? Explain why one choice can resurrect a deleted entity.</p>
        <WorkshopAnswer>
          <p>Rank all versions first, then exclude entities whose winning event is a deletion. Filtering deletes first leaves an older live version as the winner. Preserve tombstones for as long as replay needs them, and keep historical events in their own model.</p>
          <p>Assessment: add a uniqueness test at the output grain, compare the input key set with the output, and explain why event counts cannot be reconciled directly to current-state row counts.</p>
        </WorkshopAnswer>
        <p>Reference: <a href="https://www.postgresql.org/docs/current/tutorial-window.html">PostgreSQL window functions</a>.</p>
      </DEWorkshop>

      <KeyTakeaways items={[
        'Window functions perform calculations across related rows without collapsing them like GROUP BY does. The OVER clause defines the window: PARTITION BY divides rows into groups, ORDER BY sequences them, and the frame clause (ROWS/RANGE BETWEEN) defines which rows are included per calculation.',
        'ROW_NUMBER, RANK, and DENSE_RANK all assign sequential numbers within a partition. To keep one row per key, filter ROW_NUMBER() to rn = 1 and use a stable, meaningful ordering with a unique tie-breaker when the selected row must be reproducible. RANK and DENSE_RANK can keep multiple rows when values tie.',
        'LAG and LEAD access previous and next rows, not necessarily adjacent dates. Their optional third argument applies when the offset row does not exist, not when its value is NULL. Choose a default only when it matches the business meaning.',
        'CTEs (WITH clauses) can make multi-step data engineering SQL readable and maintainable. Name meaningful stages, and compare alternatives and actual plans; nested subqueries are also valid when they make the query clearer.',
        'Deduplication can use ROW_NUMBER() over a business key and a stable, meaningful ordering. Add explicit NULL handling and a unique tie-breaker, or surface unresolved ties. In Snowflake and BigQuery, QUALIFY can eliminate a wrapping CTE.',
        'NULL in SQL means unknown — not zero, not empty. NULL != "anything" evaluates to NULL (not TRUE), causing rows to be silently excluded from WHERE clauses. Always handle NULL explicitly: use IS NULL / IS NOT NULL for comparison, COALESCE for defaults, NULLIF for converting values to NULL.',
        'SCD Type 1 overwrites — simple but loses history. SCD Type 2 adds a new row with valid_from/valid_to dates — preserves full history, enables point-in-time queries. SCD Type 3 adds a previous-value column — simple but only one change back. Use SCD2 for dimensions where historical analysis matters.',
        'Choose appropriate temporal types and reporting timezones. PostgreSQL TIMESTAMPTZ represents an instant; local time conversion is also needed for local-day reporting, not only display. DATE_TRUNC signatures and supported types vary between warehouses.',
        'Query optimisation begins with measured plans, data distribution, and workload. Evaluate filter shape, projection, indexes, partition pruning, joins, and materialisation; optimizer behavior varies by engine and no single rule guarantees a faster query.',
        'Use UNION ALL when source-row multiplicity must be preserved; use UNION when distinct projected values are required. If selecting a business version, define the key and stable ordering explicitly. Measure actual performance rather than assuming a fixed speed difference.',
      ]} />

      <HighlightBox>
        <SubSubTitle>Official references for further study</SubSubTitle>
        <Para>
          Consult <a href="https://www.postgresql.org/docs/16/functions-window.html">PostgreSQL window functions</a>,{' '}
          <a href="https://www.postgresql.org/docs/16/functions-datetime.html">PostgreSQL date and time functions</a>,{' '}
          <a href="https://docs.snowflake.com/en/sql-reference/sql/explain">Snowflake EXPLAIN</a>,{' '}
          <a href="https://docs.snowflake.com/en/sql-reference/transactions">Snowflake transactions</a>, and{' '}
          <a href="https://cloud.google.com/bigquery/docs/reference/standard-sql/date_functions">BigQuery date functions</a>.
          Use the documentation for your engine and version.
        </Para>
      </HighlightBox>


      {/* ── Next Module CTA ──────────────────────────────────────────────── */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '24px', marginTop: 40 }}>
        <p style={{ fontSize: 10, color: 'var(--muted)', letterSpacing: '.12em', textTransform: 'uppercase', fontFamily: 'var(--font-mono)', fontWeight: 700, margin: '0 0 10px' }}>
          What comes next
        </p>
        <p style={{ fontSize: 15, color: 'var(--text)', lineHeight: 1.85, margin: '0 0 20px' }}>
          Lesson 16 covers the Linux terminal for data engineers — navigating the file system, processing files with grep, awk, and sed, writing bash scripts, and monitoring running processes.
        </p>
        <Link href="/learn/data-engineering/linux-shell" style={{ background: '#00e676', color: '#000', padding: '11px 24px', borderRadius: 7, fontWeight: 700, fontSize: 13, textDecoration: 'none', display: 'inline-block' }}>
          Lesson 16 → Linux and Shell Scripting for Data Engineers
        </Link>
      </div>
    </LearnLayout>
  )
}
