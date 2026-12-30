import type { Metadata } from 'next'
import { LearnLayout } from '@/components/content/LearnLayout'
import Link from 'next/link'
import { Callout } from '@/components/content/Callout'
import { KeyTakeaways } from '@/components/content/KeyTakeaways'
import { DEWorkshop, WorkshopCode, WorkshopAnswer } from '@/components/content/DEWorkshop'

export const metadata: Metadata = {
  title: 'Schemas, Tables, Keys and Indexes — Data Engineering | Chaduvuko',
  description:
    'The building blocks of every database — what a schema is, how tables are structured, what every key type does, how indexes work, and the design patterns that make databases reliable and fast.',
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

export default function SchemasTablesKeysModule() {
  return (
    <LearnLayout
      title="Schemas, Tables, Keys and Indexes — The Building Blocks"
      description="The foundation of every database — what each concept is and why it matters."
      section="Data Engineering — Lesson 12"
      readTime="50 min"
    >

      {/* ── Part 01 — Why This Matters ───────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 01 — The Foundation Everything Else Builds On" />
        <SectionTitle>Why Building Blocks Matter More Than Advanced Techniques</SectionTitle>

        <Para>
          A data engineer who does not deeply understand schemas, keys, and constraints
          builds pipelines that produce incorrect data — silently, without errors.
          A missing foreign key lets orphaned records accumulate. A missing NOT NULL
          constraint lets NULLs propagate into calculations that produce wrong totals.
          A wrong data type converts a DECIMAL to a FLOAT and silently loses precision
          in financial data.
        </Para>

        <Para>
          These are not theoretical problems. Schema design can contribute to data
          quality incidents alongside ingestion, transformation, source-system and
          operational failures. An investigation should trace the actual cause rather
          than assuming every incident started with a schema decision.
        </Para>

        <Para>
          This lesson builds a complete, precise mental model of every database
          building block: what it is, how it works internally, what happens when
          it is missing, and what the best practice is. By the end, you will read
          a database schema the way a senior engineer reads it — seeing not just
          what is there, but understanding the implications of every design choice.
        </Para>

        <HighlightBox>
          <div style={{
            fontSize: 14, fontWeight: 800, color: 'var(--text)',
            fontFamily: 'var(--font-display)', marginBottom: 14,
          }}>
            The six building blocks of every relational database
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12 }}>
            {[
              { num: '01', name: 'Schema', desc: 'The container that groups related tables and sets the namespace boundary.' },
              { num: '02', name: 'Table', desc: 'The structure that holds rows and columns — the fundamental unit of relational storage.' },
              { num: '03', name: 'Data Types', desc: 'The rules that govern what values each column can hold.' },
              { num: '04', name: 'Keys', desc: 'The identifiers and relationships that connect tables and enforce uniqueness.' },
              { num: '05', name: 'Constraints', desc: 'The rules that enforce data integrity at the database level.' },
              { num: '06', name: 'Indexes', desc: 'The structures that make queries fast — covered in depth in Lesson 09.' },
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
      </section>

      <Divider />

      {/* ── Part 02 — Schemas ────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 02 — Schemas" />
        <SectionTitle>What a Schema Is — And Why It Is More Than Just a Container</SectionTitle>

        <Para>
          The word "schema" means different things in different contexts, which creates
          confusion. In the context of a relational database, a schema is a namespace —
          a named collection of database objects (tables, views, functions, sequences)
          that belong together. In the context of a table, schema means the definition
          of the table's structure — its columns, types, and constraints. In the context
          of a data lake, schema can describe the structure of stored records or
          files, whether validated at ingestion or interpreted at read time.
        </Para>

        <Para>
          We will cover all three meanings because you will encounter all three in
          a data engineering career. For this lesson, we focus primarily on the first
          two — the database-level schema and the table-level schema definition.
        </Para>

        <SubTitle>Database-level schemas — namespaces and organisation</SubTitle>

        <Para>
          In PostgreSQL, a database can contain multiple schemas. Each schema is a
          namespace — tables with the same name can exist in different schemas without
          conflict. The default schema is called <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>public</code>.
          Most simple applications use only the public schema. Data engineering
          platforms use multiple schemas deliberately to organise their layers.
        </Para>

        <CodeBox label="Schemas as namespaces — organising PostgreSQL tables in layers">{`-- PostgreSQL example: schemas as layer namespaces.
-- Other systems, including Snowflake, have their own SQL and storage semantics:

CREATE SCHEMA landing;   -- raw files loaded from sources, not cleaned
CREATE SCHEMA bronze;    -- raw or lightly processed tables
CREATE SCHEMA silver;    -- cleaned, deduplicated, validated
CREATE SCHEMA gold;      -- aggregated, business-ready metrics
CREATE SCHEMA staging;   -- temporary tables for in-progress transformations
CREATE SCHEMA audit;     -- data quality logs, pipeline run metadata

-- Tables in different schemas can have the same name without conflict:
silver.orders    ← cleaned orders, one row per valid order
gold.orders      ← does NOT exist here — gold has aggregated metrics
staging.orders   ← temporary version while transformation runs

-- Referencing a table with its full qualified name:
SELECT * FROM silver.orders WHERE created_at >= '2026-03-01';

-- Setting the search path so you don't need full qualification:
SET search_path = silver, gold, public;
SELECT * FROM orders;   -- PostgreSQL looks in silver first, then gold`}</CodeBox>
        <Output>{`Why schema separation matters for data engineering:
  dbt models write to specific schemas defined in dbt_project.yml
  Schema USAGE permits name lookup; table privileges are also needed for access
  Different datasets can have different documented retention policies
  Pipeline monitoring groups metrics by schema to track each layer's health`}</Output>

        <SubTitle>Table-level schema — the structure definition</SubTitle>

        <Para>
          At the table level, a schema is the complete definition of what that table
          contains: every column's name, data type, nullability, default value, and
          any constraints. Enforcement depends on the database and constraint type:
          PostgreSQL enforces these examples, while some warehouses treat particular
          key constraints as informational.
          Understanding exactly what goes into a table schema — and why each element
          matters — is what separates a data engineer who builds reliable pipelines
          from one who builds fragile ones.
        </Para>

        <SubSubTitle>A complete table definition — columns and business rules</SubSubTitle>
        <CodeBox label="Complete table schema — columns and business rules">{`CREATE TABLE silver.orders (
    -- PRIMARY KEY: unique identifier for this record
    order_id        BIGINT          NOT NULL,

    -- FOREIGN KEYS: references to related tables
    customer_id     BIGINT          NOT NULL,
    restaurant_id   INTEGER         NOT NULL,

    -- BUSINESS DATA columns
    order_amount    DECIMAL(10, 2)  NOT NULL,
    delivery_fee    DECIMAL(6, 2)   NOT NULL DEFAULT 0.00,
    discount_amount DECIMAL(8, 2)   NOT NULL DEFAULT 0.00,

    -- CATEGORICAL column with value constraint
    status          VARCHAR(20)     NOT NULL
                    DEFAULT 'placed'
                    CHECK (status IN ('placed','confirmed','preparing',
                                     'picked_up','delivered','cancelled')),

    -- OPTIONAL columns (nullable) — not every order has these
    promo_code      VARCHAR(50)     NULL,
    special_instructions TEXT       NULL,

    -- EXAMPLE audit columns — choose them to fit the dataset
    created_at      TIMESTAMPTZ     NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ     NOT NULL DEFAULT NOW(),
    ingested_at     TIMESTAMPTZ     NOT NULL DEFAULT NOW(),
    pipeline_run_id UUID            NOT NULL
);`}</CodeBox>

        <SubSubTitle>The constraints for the same table, and what each element answers</SubSubTitle>
        <CodeBox label="The same table's constraints, and the question each element answers">{`        ALTER TABLE silver.orders
            ADD CONSTRAINT pk_orders            PRIMARY KEY (order_id),
            ADD CONSTRAINT fk_orders_customer   FOREIGN KEY (customer_id)
                                    REFERENCES silver.customers(customer_id)
                                    ON DELETE RESTRICT,
    ADD CONSTRAINT fk_orders_restaurant FOREIGN KEY (restaurant_id)
                                    REFERENCES silver.restaurants(restaurant_id)
                                    ON DELETE RESTRICT,
    ADD CONSTRAINT chk_order_amount     CHECK (order_amount > 0),
    ADD CONSTRAINT chk_delivery_fee     CHECK (delivery_fee >= 0);

-- Each element answers a question:
--   BIGINT vs INTEGER    → how large can this ID grow?
--   NOT NULL vs NULL     → is this field always present or sometimes missing?
--   DEFAULT              → what value if nothing is provided?
--   CHECK                → what values are valid for this field?
--   FOREIGN KEY          → what table does this reference?
--   ON DELETE RESTRICT   → what happens if the referenced row is deleted?`}</CodeBox>

        <Callout type="info">
          <strong>The audit columns pattern:</strong> consider{' '}
          <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>created_at</code>,{' '}
          <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>updated_at</code>,{' '}
          <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>ingested_at</code> and{' '}
          <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>pipeline_run_id</code> when
          they answer useful lineage and debugging questions for a dataset.
          Define whether each timestamp is source event time, source modification time
          or pipeline time. A PostgreSQL DEFAULT NOW() supplies an insert-time default;
          it does not automatically update the column on later updates or capture
          the original event time. Applications or triggers must maintain the intended value.
        </Callout>
      </section>

      <Divider />

      {/* ── Part 03 — Data Types ──────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 03 — Data Types" />
        <SectionTitle>Data Types — Why Every Column's Type Is a Real Decision</SectionTitle>

        <Para>
          Choosing a data type is not a formality — it is a decision that affects
          storage cost, query performance, the range of valid values, the precision
          of calculations, and what happens when values are compared or sorted. Wrong
          type choices produce subtle bugs that are hard to find and expensive to fix
          once data is in production.
        </Para>

        <SubTitle>Numeric types — the most common source of silent bugs</SubTitle>

        <SubSubTitle>Integer sizes — and where they silently run out of room</SubSubTitle>
        <CodeBox label="Integer types — sizes, ranges, and where each overflows">{`SMALLINT    2 bytes   -32,768 to 32,767
                      Use: age, small counters, status codes
                      Danger: auto-increment IDs that might exceed 32k

INTEGER     4 bytes   -2,147,483,648 to 2,147,483,647 (~2.1 billion)
                      Use: most IDs, counts, quantities
                      Danger: a growing sequence can exceed 2.1 billion

BIGINT      8 bytes   -9.2 quintillion to 9.2 quintillion
                      Use: high-range auto-increment keys, timestamps
                           as milliseconds, transaction IDs at scale
                      Select based on expected range and interoperability`}</CodeBox>

        <SubSubTitle>Why FLOAT is wrong for money, and what to use instead</SubSubTitle>
        <CodeBox label="Floating point vs exact numeric types, and auto-increment">{`FLOATING POINT TYPES (approximate — avoid for exact monetary amounts):
  REAL        4 bytes   about 6 decimal digits of precision
  DOUBLE      8 bytes   ~15 significant decimal digits
                        Use: scientific measurements, ML feature values
                        Avoid for exact monetary amounts and exact rates;
                        approximate scientific percentages can use float
                        Reason: 0.1 + 0.2 = 0.30000000000000004 in IEEE 754

EXACT NUMERIC TYPES (use for money):
  DECIMAL(p, s) / NUMERIC(p, s)
                        p = total digits, s = digits after decimal point
                        DECIMAL(10, 2) → up to 99,999,999.99
                        DECIMAL(15, 4) → up to 99,999,999,999.9999
                        Use: monetary values and rates needing decimal precision;
                             choose precision and scale for the currency and rules
                        0.1 + 0.2 = 0.3 exactly; division and scale can round

SERIAL / AUTO-INCREMENT (PostgreSQL):
  SERIAL      = INTEGER with auto-increment sequence
  BIGSERIAL   = BIGINT with auto-increment sequence
  Choose BIGSERIAL, identity, UUID or a business key for the workload
  Note: SERIAL is PostgreSQL-specific; SQL standard uses
        GENERATED ALWAYS AS IDENTITY`}</CodeBox>

        <SubTitle>Text types — size matters more than you think</SubTitle>

        <SubSubTitle>VARCHAR, CHAR, TEXT — and the recommended length for common fields</SubSubTitle>
        <CodeBox label="Text types — choosing the right one and the right length">{`VARCHAR(n)    Variable length, max n characters
              Storage: only uses space for actual content + overhead
              Use: names (VARCHAR(200)), emails (VARCHAR(320)),
                   phone numbers (VARCHAR(20)), status codes (VARCHAR(20))
              Specify n when a verified business rule requires a length limit

CHAR(n)       Fixed length, always n characters (padded with spaces)
              Use: country codes (CHAR(2)), currency codes (CHAR(3))
              Avoid: most use cases — VARCHAR is almost always better

TEXT          Variable length, no limit
              Storage: similar to VARCHAR in PostgreSQL, with implementation limits
              Use: free-form text (notes, descriptions, review text),
                   JSON stored as text, long URLs
              A CHECK constraint can also express a justified length bound

Key rules:
  Email:      VARCHAR(320)  — example application limit, not universal validation
  Phone:      VARCHAR(20)   — international format + formatting chars
  Country:    CHAR(2)       — ISO 3166-1 alpha-2 always exactly 2 chars
  URL:        TEXT          — long values, subject to database and app limits
  Status:     VARCHAR(20)   — short vocabulary; enforce it separately
  Review:     TEXT          — free text subject to database and app limits
  UUID:       UUID or CHAR(36) — canonical dashed text uses 36 characters

The VARCHAR vs TEXT debate in PostgreSQL:
  PostgreSQL documents no general performance advantage for VARCHAR(n)
  over TEXT; VARCHAR(n) adds a character-length check.
  Choose a length limit when it expresses a real data contract.`}</CodeBox>

        <SubTitle>Date and time types — the most mishandled category</SubTitle>

        <SubSubTitle>DATE, TIME, TIMESTAMP, and TIMESTAMPTZ — what each stores</SubSubTitle>
        <CodeBox label="Date and time types — what each one actually stores">{`DATE          Calendar date only: 2026-03-17
              Storage: 4 bytes
              Use: birthdates, event dates, report dates
              No timezone — just a calendar date

TIME          Time of day only: 20:14:32
              Rarely used alone. Usually combined with date.

TIMESTAMP     Local date + time without timezone: 2026-03-17 20:14:32
              Storage: 8 bytes
              Use: local wall-clock values whose zone is recorded separately,
                   such as an appointment tied to a named location
              Problem: a timestamp alone cannot identify an instant.
              On 2026-03-17, 20:14 in New York is 00:14 UTC on March 18;
              20:14 in London is 20:14 UTC on March 17.
              Stored without a zone, the local values are indistinguishable.

TIMESTAMPTZ   Date + time WITH timezone: 2026-03-17T20:14:32-04:00
(TIMESTAMP    Storage: 8 bytes (PostgreSQL stores internally as UTC)
WITH TIME     Use: event instants with a known offset or timezone
ZONE)         Why: represents an instant; output uses the session timezone.
                   PostgreSQL does not retain the input zone name or offset.

THE RULE: use TIMESTAMPTZ for instants; explicitly choose a reporting timezone.
          Preserve the original zone separately when business meaning requires it.
          Use DATE when you genuinely only need a calendar date
          (e.g., birth_date, report_date, expiry_date).

INTERVAL      Duration: '3 days', '2 hours 30 minutes', '1 year'
              Use: date arithmetic, scheduling intervals`}</CodeBox>
        <Output>{`Common bugs from TIMESTAMP without timezone:
  - Orders from West Coast US users at 11:30 PM appear to be from "the next day"
    when analysed by a European team in UTC
  - Comparing a timestamp to a date or time-zone-aware value can depend on
    type conversions and session settings; verify the query plan and boundaries.
  - Daylight saving time transitions produce duplicate or missing hours`}</Output>

        <SubTitle>Special types worth knowing</SubTitle>

        <SubSubTitle>UUID and BOOLEAN — identity and three-valued logic</SubSubTitle>
        <CodeBox label="UUID and BOOLEAN — identity across systems, and NULL as a third value">{`UUID          Universally Unique Identifier
              Format: 550e8400-e29b-41d4-a716-446655440000
              Storage: 16 bytes (as UUID type) or 36 bytes (as CHAR(36))
              Use: globally unique IDs across distributed systems,
                   order IDs, payment IDs, user IDs at large scale
              Advantage: generated independently by any system,
                         no central sequence required
              Disadvantage: random UUIDs can reduce index locality.
              Time-ordered UUIDv7 can improve locality for some workloads;
              check generator and database-version support and benchmark.

BOOLEAN       TRUE / FALSE / NULL
              Storage: 1 byte
              Use: flags, feature toggles, yes/no fields
              Note: three-valued logic — NULL means "unknown",
                    not FALSE. WHERE is_premium = TRUE excludes NULLs.`}</CodeBox>

        <SubSubTitle>JSONB, ARRAY, and ENUM — semi-structured and constrained values</SubSubTitle>
        <CodeBox label="JSONB, ARRAY, and ENUM — when each earns its place in a relational table">{`JSONB         Binary JSON, indexed
              Storage: variable
              Use: semi-structured data within a relational table
                   (metadata, config, variable attributes per record)
              Supports: GIN indexes for fast key/value queries
              vs JSON: JSONB parses and stores in binary (faster queries),
                       JSON stores original text (preserves whitespace/key order)
              Choose JSONB for queryable structure; JSON can preserve original
              whitespace and key ordering when that behavior is required.

ARRAY         Column containing an array of a specific type
              Example: tags TEXT[], phone_numbers VARCHAR(20)[]
              Use: tags, labels, multi-value attributes
              Caution: separate rows may be more appropriate when elements
                       need independent constraints, joins, or updates.
                       An array can be appropriate for a bounded value domain.

ENUM          User-defined type with a fixed set of values
              Example: CREATE TYPE order_status AS ENUM ('placed', 'delivered')
              Advantage: storage-efficient, enforces values at type level
              Disadvantage: adding values requires ALTER TYPE (can be slow)
              Recommendation: use VARCHAR + CHECK constraint instead for flexibility`}</CodeBox>

        <TryThis>
          Open a table you work with regularly and check two things: are monetary
          columns DECIMAL or FLOAT, and are event-timestamp columns TIMESTAMPTZ or
          plain TIMESTAMP? Trace the precision and timezone contract end to end;
          an approximate monetary representation or an undocumented local timestamp
          can produce subtle reconciliation or reporting problems.
        </TryThis>
      </section>

      <Divider />

      {/* ── Part 04 — Keys ───────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 04 — Keys" />
        <SectionTitle>Keys — The Identifiers and Relationships That Hold Data Together</SectionTitle>

        <Para>
          Keys are the mechanism by which a relational database enforces identity
          and relationships. Without keys, a database is just a collection of
          independent rows with no way to identify a specific record or connect
          related records across tables. Keys are what give the "relational" in
          relational database its meaning.
        </Para>

        <SubTitle>Primary Key — the identity of a row</SubTitle>

        <Para>
          A primary key is the column or combination of columns that uniquely identifies
          each row in a table. A table can have at most one declared primary key;
          a suitable key is strongly recommended where rows need stable identity.
          PostgreSQL enforces uniqueness and NOT NULL for a primary key and creates
          a unique index. Some analytical engines treat declared keys as metadata,
          while staging or append-only data may instead need a different identity strategy.
        </Para>

        <SubSubTitle>Surrogate keys — synthetic, stable, and the usual default</SubSubTitle>
        <CodeBox label="Surrogate primary keys — generated, stable, meaningless">{`SURROGATE KEY (synthetic, auto-generated):
  order_id BIGSERIAL PRIMARY KEY
  -- or --
  order_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY
  -- or --
  order_id UUID DEFAULT gen_random_uuid() PRIMARY KEY

  Advantages:
    → Usually stable when the application preserves it through migrations
    → Simple — single column, always a known type
    → Integer PKs are smaller than UUIDs; actual performance depends on workload

  Disadvantages:
    → Meaningless — tells you nothing about the row
    → Requires a separate business key for deduplication`}</CodeBox>

        <SubSubTitle>Natural and composite keys — and the practical recommendation</SubSubTitle>
        <CodeBox label="Natural and composite keys, and the recommended default">{`NATURAL KEY (from the domain):
  email VARCHAR(320) PRIMARY KEY  -- for a users table
  isbn  CHAR(13)     PRIMARY KEY  -- for a books table

  Advantages:
    → Meaningful — also serves as a lookup key
    → No extra column needed

  Disadvantages:
    → Can change (user changes email → cascading update everywhere)
    → Must be truly unique and immutable in the real world
    → Longer values create larger, slower indexes

COMPOSITE KEY (multiple columns together):
  PRIMARY KEY (order_id, item_sequence)  -- for an order_items table
  PRIMARY KEY (student_id, course_id)    -- for an enrollment table

  Use when: no single column uniquely identifies a row, but a
            combination does. Common in junction/association tables.

RECOMMENDATION: consider a surrogate PK plus a UNIQUE business key when
business identifiers can change. A stable natural or composite key may
also be appropriate; select the key based on grain and update requirements.`}</CodeBox>

        <SubTitle>Foreign Key — the relationship between tables</SubTitle>

        <Para>
          A foreign key is a column (or set of columns) in one table that references
          a primary or eligible unique key in the same or another table. When enforced,
          it provides <strong>referential integrity</strong>: a non-null child key
          must match an eligible parent key. A nullable foreign key can be NULL;
          add NOT NULL if every order must name an existing customer.
        </Para>

        <SubSubTitle>Defining a foreign key, and the ON DELETE / ON UPDATE options</SubSubTitle>
        <CodeBox label="Foreign keys — cascade options for delete and update">{`-- Child table with foreign key references to two parent tables:
CREATE TABLE silver.orders (
    order_id      BIGINT PRIMARY KEY,
    customer_id   BIGINT NOT NULL,
    restaurant_id INTEGER NOT NULL,

    CONSTRAINT fk_customer   FOREIGN KEY (customer_id)
                             REFERENCES silver.customers(customer_id)
                             ON DELETE RESTRICT   -- prevent deleting customer with orders
                             ON UPDATE CASCADE,   -- if customer_id changes, update here too

    CONSTRAINT fk_restaurant FOREIGN KEY (restaurant_id)
                             REFERENCES silver.restaurants(restaurant_id)
                             ON DELETE RESTRICT
                             ON UPDATE CASCADE
);

ON DELETE options — what happens when the parent row is deleted:
  RESTRICT    → PREVENT the delete if child rows reference it (safest for DE)
  CASCADE     → DELETE all child rows when parent is deleted (dangerous — use carefully)
  SET NULL    → Set foreign key column to NULL when parent deleted (requires nullable FK)
  SET DEFAULT → Set to default value (rare)
  NO ACTION   → Checked immediately by default; a deferrable constraint
                can postpone checking until later in the transaction

ON UPDATE options — what happens when the parent primary key changes:
  CASCADE     → UPDATE the foreign key value in all child rows automatically
  RESTRICT    → PREVENT the update if child rows reference it
  (Same other options as ON DELETE)`}</CodeBox>

        <SubSubTitle>What actually breaks without a foreign key, and warehouse behavior</SubSubTitle>
        <CodeBox label="FK violations without enforcement, and FKs in data warehouses">{`REAL IMPACT: what FK violations look like without enforcement:
  Without FK constraint on customer_id:
    Customer 4201938 gets deleted (GDPR request)
    All their orders still exist with customer_id = 4201938
    JOIN query: SELECT o.*, c.name FROM orders o JOIN customers c
                ON o.customer_id = c.id
    → All of customer 4201938's orders vanish from the result
       (no matching customer row → JOIN returns nothing)
    → Metrics show fewer orders than actually exist — silent data loss

  With FK constraint ON DELETE RESTRICT:
    Attempt to delete customer 4201938 → ERROR: violates foreign key
    Constraint forces you to handle the orders first (archive or anonymise)
    before the customer record can be removed

FK in data warehouses (check the product and table type):
  Snowflake standard-table keys and BigQuery PK/FK declarations are not
  enforced; Snowflake hybrid-table foreign keys are enforced.
  Informational keys can influence optimization; invalid declarations may
  produce incorrect results. Validate relationships continuously.
  dbt relationship tests can detect violations after a test runs; they do
  not by themselves prevent an invalid write between test runs.`}</CodeBox>

        <SubTitle>Unique Key — uniqueness without being the primary key</SubTitle>

        <Para>
          A unique constraint enforces that no two rows in a table have the same value
          in the constrained column (or combination of columns). Unlike a primary key,
          a table can have multiple unique constraints, and unique constraint columns can
          be nullable. NULL uniqueness depends on the engine: ordinary PostgreSQL UNIQUE
          permits multiple NULLs; NULLS NOT DISTINCT changes that behavior.
        </Para>

        <CodeBox label="Unique keys — when and how to use them">{`-- Table with multiple unique constraints:
CREATE TABLE silver.customers (
    customer_id  BIGINT      PRIMARY KEY,           -- PK: supplied by the writer
    email        VARCHAR(320) NOT NULL UNIQUE,      -- business key: email must be unique
    phone        VARCHAR(20)  NULL     UNIQUE,      -- optional but unique if present
    external_id  VARCHAR(50)  NOT NULL UNIQUE       -- ID from source system (Shopify etc.)
);

-- Composite unique constraint:
CREATE TABLE silver.restaurant_menus (
    menu_id       BIGINT  PRIMARY KEY,
    restaurant_id INTEGER NOT NULL,
    menu_name     VARCHAR(100) NOT NULL,
    UNIQUE (restaurant_id, menu_name)   -- a restaurant can't have two menus with the same name
);

USE CASES for unique constraints:
  ✓ email address in a users table
  ✓ external_id from source system (prevents duplicate ingestion)
  ✓ slug in a CMS (URL must be unique)
  ✓ (user_id, product_id) in a wishlist table (one wishlist entry per product)

UNIQUE vs PRIMARY KEY:
  Primary key: at most one per table; its columns cannot be NULL
  Unique:      multiple allowed; NULL handling depends on the database.
               PostgreSQL allows multiple NULLs by default.`}</CodeBox>
        <Output>{`UNIQUE in data engineering pipelines:
  Where source IDs are stable and unique at the chosen business grain,
  enforce or test that grain, including source or tenant scope if needed.
  Without it, a pipeline bug that re-inserts the same record creates duplicates
  that are invisible until someone notices metrics are inflated.
  With the constraint, the duplicate insert fails visibly with an error.`}</Output>

        <SubTitle>Natural key vs surrogate key — a deeper look</SubTitle>

        <Para>
          The choice between natural keys and surrogate keys is one of the most
          debated schema design questions. Here is the practical answer from a
          data engineering perspective.
        </Para>

        <CompareTable
          headers={[
            { label: 'Dimension' },
            { label: 'Natural Key', color: '#7b61ff' },
            { label: 'Surrogate Key', color: '#00e676' },
          ]}
          keys={['dim', 'natural', 'surrogate']}
          rows={[
            { dim: 'Definition', natural: 'A domain identifier whose uniqueness is established for the chosen entity and scope, such as a verified ISBN', surrogate: 'A generated identifier with no meaning outside the database (auto-increment integer, UUID)' },
            { dim: 'Stability', natural: 'Can change — users change email, companies rebrand', surrogate: 'Designed to stay stable; migrations and key management still matter' },
            { dim: 'Join performance', natural: 'String keys can make indexes larger; benchmark actual joins', surrogate: 'Integer keys are compact; workload and access paths also matter' },
            { dim: 'Readability', natural: 'Self-documenting — you can see what the row represents from the key', surrogate: 'Opaque — "47291" means nothing without looking up the row' },
            { dim: 'Deduplication', natural: 'Use only if the business confirms uniqueness, scope and change behavior', surrogate: 'Cannot deduplicate on its own — need a separate business key column' },
            { dim: 'Recommended for', natural: 'A PK or UNIQUE business key when its contract is suitable', surrogate: 'A stable PK when a generated identity suits the workload' },
          ]}
        />

        <Para>
          A common design uses a surrogate key (BIGSERIAL or UUID) as the primary
          key and a UNIQUE constraint on a verified natural business key. This can
          provide stable row identity while enforcing business uniqueness. It is not
          the only valid design: composite keys and scoped uniqueness are useful when
          they represent the actual grain, such as tenant plus order number.
        </Para>
      </section>

      <Divider />

      {/* ── Part 05 — Constraints ─────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 05 — Constraints" />
        <SectionTitle>Constraints — The Rules That Keep Data Honest</SectionTitle>

        <Para>
          A constraint describes a data rule. Enforcement and timing depend on the
          database, table type and constraint. PostgreSQL rejects a write that violates
          an enforced constraint; an error ordinarily leaves the transaction aborted
          until rollback, unless handled with a savepoint. Deferrable constraints may
          be checked later. Constraints complement, but do not replace, validation.
        </Para>

        <Para>
          The five common constraint types below are important to data engineering.
          PostgreSQL also supports exclusion constraints; the exact set differs by
          engine. Understand what each protects and when it is enforced.
        </Para>

        {[
          {
            constraint: 'NOT NULL',
            color: '#00e676',
            protects: 'Prevents a column from ever containing a NULL value. The most basic and most frequently needed constraint.',
            example: `customer_id BIGINT NOT NULL`,
            when: 'Any column that must always have a value — IDs, required business fields, audit timestamps. If the business logic says "every order must have a customer," make customer_id NOT NULL.',
            what_breaks: 'Without NOT NULL: a pipeline bug inserts orders with NULL customer_id. JOINs on customer_id silently return no matching rows. Aggregations exclude NULL rows. Metrics are wrong.',
          },
          {
            constraint: 'UNIQUE',
            color: '#7b61ff',
            protects: 'Ensures no two rows have the same value in the constrained column(s). Prevents duplicates.',
            example: `email VARCHAR(320) NOT NULL UNIQUE`,
            when: 'Any column or combination of columns that must be unique: email addresses, external IDs from source systems, (order_id, item_id) pairs in an order_items table.',
            what_breaks: 'Without UNIQUE on external_id: a pipeline that reruns inserts the same source records again. Counts double. Aggregations double. Users appear twice in reports.',
          },
          {
            constraint: 'CHECK',
            color: '#f97316',
            protects: 'An enforced CHECK rejects rows when its condition is FALSE. In PostgreSQL, TRUE or NULL passes, so combine it with NOT NULL when the value is required.',
            example: `CHECK (order_amount > 0)\nCHECK (status IN ('placed','confirmed','delivered','cancelled'))`,
            when: 'Numeric bounds (amount must be positive), categorical values (status must be a known value), date logic (end_date must be after start_date), cross-column relationships.',
            what_breaks: 'Without CHECK on status: a typo in the pipeline ("deliverd" instead of "delivered") is stored silently. Reports grouping by status show an unexpected "deliverd" category with some orders that appear to be in no known status.',
          },
          {
            constraint: 'FOREIGN KEY',
            color: '#4285f4',
            protects: 'An enforced foreign key requires non-NULL references to match an eligible parent key. Pair it with NOT NULL if the relationship is mandatory.',
            example: `FOREIGN KEY (customer_id) REFERENCES customers(customer_id) ON DELETE RESTRICT`,
            when: 'Use for required relationships where the engine enforces them and the load workflow supports them. If informational, declare only valid relationships and add independent validation.',
            what_breaks: 'Without FK constraint: customer 4201938 is deleted. Their orders remain. Queries joining orders to customers silently drop those orders from results. Metrics show fewer orders than actually occurred.',
          },
          {
            constraint: 'PRIMARY KEY',
            color: '#facc15',
            protects: 'Combines NOT NULL and UNIQUE on the designated identifier column. Ensures every row has a unique, non-null identity.',
            example: `order_id BIGINT PRIMARY KEY`,
            when: 'Define a suitable key when the dataset needs stable row identity. Some staging or append-only datasets have a different grain or identity strategy; PostgreSQL permits tables without a declared PK.',
            what_breaks: 'Without PK: two rows can have the same "ID." A CDC pipeline that delivers an UPDATE for order 9284751 cannot identify which row to update — there might be two of them. Both get updated, or neither.',
          },
        ].map((item, i) => (
          <div key={i} style={{
            background: 'var(--surface)', border: '1px solid var(--border)',
            borderRadius: 12, overflow: 'hidden', marginBottom: 14,
          }}>
            <div style={{ height: 3, background: item.color, opacity: 0.8 }} />
            <div style={{ padding: '18px 22px' }}>
              <div style={{
                fontSize: 14, fontWeight: 800, color: item.color,
                fontFamily: 'var(--font-display)', marginBottom: 8,
              }}>{item.constraint} Constraint</div>
              <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.7, marginBottom: 10 }}>
                <strong style={{ color: 'var(--text)' }}>Protects against:</strong> {item.protects}
              </div>
              <div style={{
                fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text)',
                background: 'var(--bg2)', border: '1px solid var(--border)',
                borderRadius: 6, padding: '6px 12px', marginBottom: 12,
                whiteSpace: 'pre',
              }}>{item.example}</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div>
                  <div style={{
                    fontSize: 10, fontWeight: 700, color: item.color,
                    fontFamily: 'var(--font-mono)', letterSpacing: '.1em',
                    textTransform: 'uppercase', marginBottom: 4,
                  }}>When to add it</div>
                  <div style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 1.6 }}>{item.when}</div>
                </div>
                <div>
                  <div style={{
                    fontSize: 10, fontWeight: 700, color: '#ff4757',
                    fontFamily: 'var(--font-mono)', letterSpacing: '.1em',
                    textTransform: 'uppercase', marginBottom: 4,
                  }}>What breaks without it</div>
                  <div style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 1.6 }}>{item.what_breaks}</div>
                </div>
              </div>
            </div>
          </div>
        ))}

        <Callout type="warning">
          <strong>The data warehouse constraint trap:</strong> Snowflake standard
          tables do not enforce primary, unique or foreign keys; Snowflake hybrid
          tables do. BigQuery primary and foreign keys and Redshift primary, unique
          and foreign keys are informational. NOT NULL behavior is separate:
          Snowflake and Redshift enforce it. Verify the exact product and table type.
          Optimizers may rely on declared keys, so incorrect declarations can produce
          wrong results. Pipeline controls and scheduled dbt tests can validate data,
          but a test detects violations only when it runs; it is not a write-time constraint.
        </Callout>

        <TryThis>
          Pick a table in your warehouse whose DDL declares a foreign key or primary
          key constraint. With appropriate permission and workload limits, run a
          read-only validation query for orphaned references or duplicate key values.
          Returned violations reveal data inconsistent with the declaration; check
          the product's enforcement rules and coordinate remediation with the owner.
        </TryThis>
      </section>

      <Divider />

      {/* ── Part 06 — Normalisation ───────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 06 — Normalisation" />
        <SectionTitle>Normalisation — Organising Data to Eliminate Redundancy</SectionTitle>

        <Para>
          Normalisation is the process of organising a database to reduce data
          redundancy and improve data integrity. It is done by decomposing tables
          into smaller, more focused tables and defining relationships between them
          with foreign keys. The goal is to store each fact in exactly one place.
        </Para>

        <Para>
          As a data engineer you need to understand normalisation because: the
          operational databases you ingest from may be normalised (which is why you
          may need JOINs to get complete data); Silver may use normalized or other
          validated models; and Gold may denormalise for analytical access. Knowing
          when to normalise and when to denormalise is a core skill.
        </Para>

        <SubTitle>The normal forms — intuitive explanation</SubTitle>

        <SubSubTitle>Starting from one messy table, and fixing it through 1NF and 2NF</SubSubTitle>
        <CodeBox label="From an unnormalised table through 1NF and 2NF">{`UNNORMALISED TABLE (everything in one table):
  order_id | customer_name | customer_email       | restaurant_name | items
  ─────────────────────────────────────────────────────────────────────────
  9284751  | Emily Johnson | emily@example.com    | Punjabi Dhaba   | Butter Chicken, Naan
  9284752  | Emily Johnson | emily@example.com    | Spice Garden    | Masala Dosa
  9284753  | Marcus Bennett| marcus@example.com   | Punjabi Dhaba   | Dal Makhani, Rice

  Problems:
  → "Emily Johnson" and "emily@example.com" stored 2 times
    If her email changes, must update 2 rows (or more if she orders again)
  → "Punjabi Dhaba" stored 2 times — same duplication problem
  → "items" combines multiple values in text — individual items need parsing

FIRST NORMAL FORM (1NF):
  Teaching rule: each field represents one value in its chosen domain.
  A comma-separated list is hard to query as individual items.
  Whether an array is appropriate depends on the domain and access needs.

  Fix the "items" column by creating one row per item:
  order_id | customer_name | restaurant_name | item_name
  9284751  | Emily Johnson | Punjabi Dhaba   | Butter Chicken
  9284751  | Emily Johnson | Punjabi Dhaba   | Naan

  Better but still has customer/restaurant duplication.

SECOND NORMAL FORM (2NF):
  Teaching rule: non-prime attributes must not depend on part of a
        candidate key. (Relevant when candidate keys are composite.)

  In our order_items table with PK (order_id, item_name):
    customer_name depends only on order_id, not on item_name
    → move customer_name to the orders table (depends on order_id only)`}</CodeBox>

        <SubSubTitle>Third normal form — the fully normalised, no-duplication design</SubSubTitle>
        <CodeBox label="Third normal form (3NF) — the target for OLTP">{`THIRD NORMAL FORM (3NF) — the target for OLTP:
  Teaching shortcut: avoid non-key attributes depending on other
        non-key attributes rather than a key. Formal 3NF considers all
        candidate keys and has exceptions for prime attributes.

  FULLY NORMALISED DESIGN (3NF):

  customers:    customer_id | name         | email
                4201938     | Emily Johnson | emily@example.com
                1092847     | Marcus Bennett | marcus@example.com

  restaurants:  restaurant_id | name
                7823           | Punjabi Dhaba
                2341           | Spice Garden

  orders:       order_id | customer_id | restaurant_id | created_at
                9284751  | 4201938     | 7823           | 2026-03-17 20:14
                9284752  | 4201938     | 2341           | 2026-03-17 21:05
                9284753  | 1092847     | 7823           | 2026-03-17 20:45

  order_items:  order_id | item_name      | quantity | unit_price
                9284751  | Butter Chicken | 1        | 320.00
                9284751  | Naan           | 2        | 30.00`}</CodeBox>
        <Output>{`Now: Emily's email is stored exactly ONCE → update in one place
     "Punjabi Dhaba" is stored exactly ONCE → update in one place
     Each table represents one entity, each column depends on its PK`}</Output>

        <SubTitle>Denormalisation — when to deliberately undo normalisation</SubTitle>

        <Para>
          Normalisation is often useful for operational databases. Analytical
          databases may use normalized, star, denormalized or other models depending
          on the workload. Normalised schemas require JOINs to reconstruct data,
          and JOINs on large tables can be expensive. A Gold layer can be pre-joined
          or pre-aggregated so analysts can query with simpler SELECT statements.
          Measure benefits, freshness and maintenance rather than assuming every JOIN is slow.
        </Para>

        <SubSubTitle>The normalised query vs the denormalised Gold table it feeds</SubSubTitle>
        <CodeBox label="Normalised Silver query vs a denormalised Gold table">{`        NORMALISED (one possible Silver design):
  To answer "total revenue by restaurant category":
  SELECT r.category, SUM(o.order_amount)
  FROM silver.orders o
  JOIN silver.restaurants r ON o.restaurant_id = r.restaurant_id
  GROUP BY r.category;
  → Requires JOIN on every query execution

DENORMALISED (one possible Gold design):
  CREATE TABLE gold.daily_order_metrics AS
  SELECT
    DATE(o.created_at AT TIME ZONE 'UTC') AS order_date,
    r.name                      AS restaurant_name,
    r.category                  AS restaurant_category,
    r.city                      AS city,
    COUNT(*)                    AS order_count,
    SUM(o.order_amount)         AS total_revenue,
    AVG(o.order_amount)         AS avg_order_value
  FROM silver.orders o
  JOIN silver.restaurants r ON o.restaurant_id = r.restaurant_id
  GROUP BY 1, 2, 3, 4;

  Analyst query: SELECT restaurant_category, SUM(total_revenue)
                 FROM gold.daily_order_metrics
                 WHERE order_date >= '2026-01-01'
                 GROUP BY restaurant_category;
  → No JOIN. Reads from one pre-aggregated table; benchmark actual performance.
  → This example groups by UTC date; use the required business timezone.`}</CodeBox>
        <Output>{`Trade-off: restaurant_category is stored once per grouped day, restaurant,
category and city in this Gold table, not once per order. A category change may
require an incremental correction or rebuild, depending on the history policy.
Measure refresh cost and query performance for the actual workload.`}</Output>
      </section>

      <Divider />

      {/* ── Part 07 — Schema Design Patterns ─────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 07 — Schema Design Patterns" />
        <SectionTitle>Schema Design Patterns Every Data Engineer Must Know</SectionTitle>

        <SubTitle>The audit columns pattern — choose useful lineage fields</SubTitle>

        <Para>
          Many tables benefit from a standard set of audit columns. These columns
          capture metadata about when and how a row was created, modified or
          processed. Choose the fields and their meanings for the dataset; immutable
          events, aggregate tables and source snapshots may need different lineage.
        </Para>

        <CodeBox label="Example audit columns — adapt to the dataset">{`-- Possible audit columns for OLTP source tables:
created_at      TIMESTAMPTZ  NOT NULL DEFAULT NOW()
updated_at      TIMESTAMPTZ  NOT NULL DEFAULT NOW()

-- Additional audit columns for data platform tables:
ingested_at     TIMESTAMPTZ  NOT NULL DEFAULT NOW()  -- when pipeline ran
pipeline_run_id UUID         NOT NULL                -- which specific run
source_system   VARCHAR(50)  NOT NULL                -- which source this came from
record_hash     CHAR(64)     NULL                    -- SHA-256 of canonical fields

-- DEFAULT NOW() does not maintain updated_at on subsequent updates.
-- Define the writer or trigger that updates it, and test that behavior.`}</CodeBox>
        <Output>{`Why each one matters:
created_at:      "When was this source record created?" — not necessarily event time
updated_at:      "When was this record last modified in the source?"
ingested_at:     "When did our pipeline process this row?"
pipeline_run_id: "Which pipeline run produced this row?" — when a bug is
                  found: re-run that specific run with a fix
source_system:   "Which of our 15 data sources did this come from?"
record_hash:     "Do these canonicalized fields match a previous fingerprint?"
                  Confirm equality and business grain; hashes alone are not proof.

The difference between created_at and ingested_at:
  An order was placed at 2026-03-17 20:14:32 (created_at)
  Our pipeline processed it at 2026-03-18 02:14:47 (ingested_at)
  These are different by 6 hours — both are useful for different analysis.`}</Output>

        <SubTitle>The soft delete pattern — preserve application history deliberately</SubTitle>

        <Para>
          A deleted_at column or is_deleted flag preserves application deletion history.
          It can support CDC and historical analysis, but does not physically remove data.
          Define physical deletion, archival or anonymization separately, including downstream
          tables, snapshots and the treatment of deleted records after backup restoration.
        </Para>

        <CodeBox label="Soft delete pattern — mark as deleted instead of removing">{`-- Add to any table where rows "go away":
is_deleted  BOOLEAN     NOT NULL DEFAULT FALSE
deleted_at  TIMESTAMPTZ NULL

-- Mark as deleted instead of DELETE:
UPDATE silver.orders
SET is_deleted = TRUE,
    deleted_at = NOW()
WHERE order_id = 9284751;

-- All queries filter to active records:
SELECT * FROM silver.orders WHERE is_deleted = FALSE;

-- Create a view that hides deleted rows:
CREATE VIEW silver.active_orders AS
SELECT * FROM silver.orders WHERE is_deleted = FALSE;

-- Analysts always query the view, never the raw table directly.`}</CodeBox>

        <SubTitle>The versioned schema pattern — for tables that change often</SubTitle>

        <Para>
          When a source system frequently changes its schema — adding columns,
          changing types, renaming fields — maintain a versioned schema approach.
          Instead of breaking your pipeline every time the source changes, store
          the schema version alongside each batch of data and handle multiple
          schema versions explicitly in your transformation code. Handle unknown
          versions explicitly instead of silently turning their values into NULL.
        </Para>

        <CodeBox label="Versioned schema tracking — schematic PostgreSQL/dbt example">{`-- Landing zone table with schema version tracking:
CREATE TABLE landing.orders_raw (
    batch_id        UUID        NOT NULL,
    schema_version  VARCHAR(10) NOT NULL,  -- "v1", "v2", "v3"
    received_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    raw_payload     JSONB       NOT NULL   -- store as JSON, parse in Silver
);

-- Transformation handles each version:
-- dbt model: silver/orders.sql
SELECT
    batch_id,
    received_at,
    CASE schema_version
        WHEN 'v1' THEN (raw_payload->>'orderId')::BIGINT
        WHEN 'v2' THEN (raw_payload->>'order_id')::BIGINT  -- renamed in v2
        WHEN 'v3' THEN (raw_payload->>'order_id')::BIGINT  -- same as v2
    END AS order_id,
    CASE schema_version
        WHEN 'v1' THEN NULL                                -- didn't exist in v1
        WHEN 'v2' THEN (raw_payload->>'delivery_fee')::DECIMAL(6,2)
        WHEN 'v3' THEN (raw_payload->>'delivery_fee')::DECIMAL(6,2)
    END AS delivery_fee
    -- Additional fields omitted; reject unknown schema versions separately.
FROM landing.orders_raw;`}</CodeBox>
        <Output>{`Benefits:
  → New source schema version? Add a new CASE branch.
  → Old data is still processable with its original schema version.
  → Schema change history is explicit and auditable.`}</Output>

        <TryThis>
          Pick three tables in your own data platform and check which of the four
          audit columns (created_at, updated_at, ingested_at, pipeline_run_id) each
          one is missing. For every missing column, name the debugging question you
          would not be able to answer during an incident.
        </TryThis>
      </section>

      <Divider />

      {/* ── Misconceptions ────────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="myth">
        <SectionTag text="// Misconceptions" />
        <SectionTitle>Five Misconceptions About Schemas, Keys, and Constraints</SectionTitle>

        {[
          {
            wrong: '"FLOAT is fine for money as long as you\'re careful to round the results"',
            right: 'IEEE 754 floating point cannot represent many decimal fractions exactly, and aggregation can accumulate approximation error. Decimal or integer minor units are suitable for exact monetary amounts, with explicit scale and rounding rules. Rounding a FLOAT after the fact cannot reliably recover precision already lost.',
          },
          {
            wrong: '"A foreign key constraint in a Snowflake or BigQuery table means the database enforces it, same as PostgreSQL"',
            right: 'Check the exact product and table type: BigQuery PK/FK and Snowflake standard-table keys are informational, while Snowflake hybrid-table keys are enforced. dbt relationship tests detect violations when run; they are not write-time enforcement.',
          },
          {
            wrong: '"A table doesn\'t strictly need a primary key if the pipeline never updates existing rows"',
            right: 'A declared primary key is not mandatory for every table, but identify the business grain and protect it where needed. Duplicate inserts can inflate joins and metrics; an enforced key or suitable validation and reconciliation can detect or prevent the relevant problem.',
          },
          {
            wrong: '"3NF is the correct design everywhere — denormalising is just cutting corners"',
            right: 'Normalisation and denormalisation both have legitimate uses. Silver and Gold can use different models depending on their grain, history, workload, freshness and maintenance requirements; benchmark joins instead of treating layer names as rules.',
          },
          {
            wrong: '"TIMESTAMP and TIMESTAMPTZ are interchangeable as long as the whole company is in one timezone"',
            right: 'A timestamp without timezone does not identify an instant on its own; its documented source zone and DST rules matter. TIMESTAMPTZ represents an instant but reporting dates still depend on the timezone selected for the query.',
          },
        ].map((item, i) => (
          <div key={i} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '20px 24px', marginBottom: 16 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--red)', marginBottom: 8, fontFamily: 'var(--font-mono)' }}>✕ &quot;{item.wrong}&quot;</div>
            <div style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.7 }}>{item.right}</div>
          </div>
        ))}
      </section>

      <Divider />

      {/* ── Part 08 — Real World ─────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="story">
        <SectionTag text="// Part 08 — Real World" />
        <div style={{
          fontSize: 10, fontWeight: 700, letterSpacing: '.12em',
          textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 12,
          fontFamily: 'var(--font-mono)',
        }}>
          💼 What This Looks Like at Work
        </div>
        <SectionTitle>Reviewing a Schema and Finding Four Silent Data Quality Risks</SectionTitle>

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
            Scenario — New Data Engineer · Schema Review Task
          </div>

          <Para>
            Your manager asks you to review the schema for the orders table in your
            new company's staging database and flag any data quality risks. Here is
            the schema you find:
          </Para>

          <CodeBox label="Schema to review — find the problems">{`CREATE TABLE staging.orders (
    id           INT,
    cust         VARCHAR,
    rest_id      INT,
    amount       FLOAT,
    status       VARCHAR,
    created      TIMESTAMP,
    updated      TIMESTAMP
);`}</CodeBox>

          <Para>
            <strong>Problem 1 — No primary key:</strong> The <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>id</code> column
            has no PRIMARY KEY constraint. Two rows can have the same id. Any CDC
            pipeline that receives an UPDATE for a specific order ID cannot reliably
            identify which row to update if duplicates exist. A JOIN using the
            duplicated id can produce fan-out when matching rows exist.
          </Para>

          <Para>
            <strong>Problem 2 — FLOAT for money:</strong> <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>amount FLOAT</code> can
            introduce floating point approximation errors in financial calculations.
            $349.99 stored as FLOAT may be retrieved as 349.99000000000001.
            Aggregation can differ from the payment processor's exact totals.
            Use an appropriately sized decimal or integer minor units, with the
            currency's scale and rounding policy explicitly defined.
          </Para>

          <Para>
            <strong>Problem 3 — TIMESTAMP without timezone:</strong> Both <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>created</code> and{' '}
            <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>updated</code> are TIMESTAMP (no timezone).
            This company serves customers across every US timezone, and the headquarters
            is on the West Coast, which uses Pacific time with seasonal DST. When a report counts "orders placed today" using{' '}
            <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>WHERE DATE(created) = CURRENT_DATE</code>,
            the session's CURRENT_DATE can differ between Pacific time and UTC.
            The cast of the stored timestamp itself does not convert it to another
            timezone. Late-night local orders can belong to the next UTC date; decide
            which business date the report needs. For instants, migrate to TIMESTAMPTZ
            only after identifying each source timezone and addressing DST ambiguity.
          </Para>

          <Para>
            <strong>Problem 4 — No NOT NULL constraints:</strong> No column has
            a NOT NULL constraint. A pipeline bug that omits customer IDs will
            insert rows with NULL <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>cust</code> silently.
            Revenue calculations that JOIN to the customers table will silently
            exclude these orders (JOIN returns nothing for NULL foreign keys).
            Metrics will be understated and nobody will know why.
          </Para>

          <Para>
            <strong>Your rewritten schema:</strong>
          </Para>

          <CodeBox label="Proposed schema — constraints and explicit types">{`CREATE TABLE silver.orders (
    order_id        BIGINT          NOT NULL,
    customer_id     BIGINT          NOT NULL,
    restaurant_id   INTEGER         NOT NULL,
    order_amount    DECIMAL(10, 2)  NOT NULL CHECK (order_amount > 0),
    status          VARCHAR(20)     NOT NULL
                    CHECK (status IN ('placed','confirmed','preparing',
                                     'picked_up','delivered','cancelled')),
    created_at      TIMESTAMPTZ     NOT NULL,
    updated_at      TIMESTAMPTZ     NOT NULL,
    ingested_at     TIMESTAMPTZ     NOT NULL DEFAULT NOW(),
    pipeline_run_id UUID            NOT NULL,

    CONSTRAINT pk_orders            PRIMARY KEY (order_id),
    CONSTRAINT fk_orders_customer   FOREIGN KEY (customer_id)
                                    REFERENCES silver.customers(customer_id)
                                    ON DELETE RESTRICT,
    CONSTRAINT fk_orders_restaurant FOREIGN KEY (restaurant_id)
                                    REFERENCES silver.restaurants(restaurant_id)
                                    ON DELETE RESTRICT
);`}</CodeBox>

          <Para>
            This proposed new schema adds a PRIMARY KEY, uses DECIMAL and TIMESTAMPTZ,
            adds NOT NULL and CHECK constraints, renames columns and adds lineage fields.
            Before migrating existing data, validate duplicates, NULLs, decimal precision,
            source timezone and downstream compatibility. These controls reduce specific
            risks but do not by themselves guarantee correct business data.
          </Para>
        </div>
      </section>

      <Divider />

      {/* ── Part 09 — Interview Prep ─────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="prep">
        <SectionTag text="// Part 09 — Interview Prep" />
        <SectionTitle>5 Interview Questions — With Complete Answers</SectionTitle>

        {[
          {
            q: 'Q1. What is referential integrity and why is it important for data pipelines?',
            a: `Referential integrity means that an enforced non-NULL foreign key in a child table corresponds to an eligible key in the parent table. A nullable FK can be NULL; add NOT NULL if every order must reference a customer. Enforcement depends on the database and table type.

For data pipelines, referential integrity is important in two directions. First, it protects data quality in OLTP source systems: without foreign key constraints, application bugs can create orphaned records — orders with no corresponding customer, payments with no corresponding order. These orphaned records cause problems when you ingest the data because JOINs that expect every foreign key to have a match silently drop the orphaned rows from the result.

Second, it affects how you design ingestion pipelines. Where FKs are enforced immediately, loading an order before its customer may fail. One approach is to load parents first — customers before orders, restaurants before dependent records — and handle late arrivals with retries or quarantine. A deferrable constraint can support different ordering within a transaction. Where a warehouse key is informational, a separate publication check is needed.

In Snowflake standard tables and BigQuery, declared foreign keys are not enforced. Snowflake hybrid tables enforce them. Orphans can cause inner joins to exclude records, and optimizers may trust informational constraints. dbt relationship tests can detect violations when they run; prevention also requires appropriate ingestion and publication controls.`,
          },
          {
            q: 'Q2. Why should you never use FLOAT for monetary values in a database?',
            a: `Floating point numbers (FLOAT, REAL, DOUBLE PRECISION) use binary fractions to approximate decimal values. The IEEE 754 floating point standard stores numbers as a binary mantissa and exponent — and most decimal fractions cannot be represented exactly in binary. The decimal value 0.1 is stored as an infinite repeating binary fraction, approximated to the nearest representable value.

When you store monetary amounts as FLOAT and then perform arithmetic, small approximation errors can accumulate or offset each other. A single $349.99 stored as FLOAT might have an underlying approximation even when displayed as 349.99. Aggregation may differ from an exact total; its direction and magnitude depend on values, operations and rounding.

In regulated financial contexts — payment reconciliation, tax calculations, settlement reports — even a one-cent discrepancy can trigger a compliance investigation. The reconciliation system compares the database total against the payment gateway's exact total, they do not match, and hours are spent investigating a problem that was caused by a type choice made on day one.

An appropriate DECIMAL(p, s), also called NUMERIC, or integer minor units can represent exact monetary values. Here p is precision and s is scale; define rounding, overflow and currency rules. DECIMAL 0.1 + 0.2 is exactly 0.3, though division or assignment to a fixed scale can round. DECIMAL(12, 2) handles values up to $9,999,999,999.99. BIGINT cents are one option when the currency and application use cents.`,
          },
          {
            q: 'Q3. What is the difference between a primary key and a unique key?',
            a: `Both a primary key and a unique key enforce that no two rows have the same value in the constrained column or columns. They differ in three important ways.

A table can have at most one primary key, but multiple unique keys. The primary key is a designated identifier. PostgreSQL foreign keys can reference an eligible unique key as well; exact rules differ by engine.

A primary key cannot contain NULL. A nullable UNIQUE column follows its database's NULL uniqueness rules. PostgreSQL ordinarily permits multiple NULLs; NULLS NOT DISTINCT treats them as equal. Test the target engine rather than assuming a universal rule.

In PostgreSQL, both create a unique B-tree index automatically. Index creation and lookup performance are engine- and workload-dependent.

One common design uses a surrogate primary key (BIGSERIAL or UUID) and a unique constraint on a verified natural business key. Include tenant or source scope where required, and verify whether email, external ID or phone is actually unique and stable. A suitable natural or composite PK is another option.`,
          },
          {
            q: 'Q4. What is normalisation and when would you deliberately denormalise in a data platform?',
            a: `Normalisation is the process of organising data into tables that each represent a single entity, with each non-key column depending directly on the primary key of its table. The goal is to store each fact in exactly one place, eliminating redundancy and the update anomalies it causes. In a normalised schema, updating a customer's name requires updating exactly one row in the customers table — not hundreds of rows wherever that customer's name was stored.

The three commonly referenced normal forms are introduced here as: 1NF (values treated as atomic for the chosen domain), 2NF (no partial dependency of a non-key attribute on a candidate key), and 3NF (no inappropriate transitive dependency on a key). These are teaching summaries; formal definitions consider all candidate keys. Choose the model for the workload rather than requiring 3NF in every Silver layer.

I would deliberately denormalise in the Gold layer of a data warehouse or data lake. Analysts writing ad-hoc queries should not need to JOIN eight tables to answer a simple business question. Pre-joining the most commonly needed dimensions into a wide, flat table — what data modelling calls a "one big table" or a denormalised fact — makes analyst queries simpler, faster, and less error-prone.

The specific trade-offs of denormalisation include duplicated attributes, refresh or incremental-update work, potentially wider tables, freshness and historical interpretation. In the example above, restaurant_category appears once per grouped day, restaurant, category and city, not once per order. Evaluate those costs against query and usability benefits.`,
          },
          {
            q: 'Q5. You inherit a table with no constraints — no primary key, no NOT NULL, no foreign keys. What are the three most important things you would add first and why?',
            a: `If I inherited a table with no constraints, I would add them in this priority order based on the severity of the data quality problems each one prevents.

First, identify the actual row and business grain and consider a primary key. Without a reliable unique identifier, UPDATEs, JOINs and CDC can target the wrong rows or fan out. For a PostgreSQL table where order_id is the correct key and contains no duplicates or NULLs, ALTER TABLE orders ADD PRIMARY KEY (order_id) enforces that identity. Resolve existing violations and assess locking before applying it; a different key or enforcement strategy may fit another system.

Second, NOT NULL on all columns that should never be empty. These are the foreign key columns (customer_id, restaurant_id) and the core business fields (order_amount, created_at). NULL values in foreign key columns cause JOINs to silently drop rows. NULL values in amount cause SUM to return wrong totals. NULL values in timestamps make time-based analysis unreliable. The impact of missing NOT NULL constraints is usually not visible until metrics are questioned, making it particularly dangerous.

Third, evaluate a DECIMAL type correction if financial amounts are stored as FLOAT. A migration can add a new decimal column, backfill using an approved currency-specific rounding rule, reconcile against authoritative transaction records, compare reports, then switch consumers with a rollback plan. ROUND(old_float_column::DECIMAL, 2) is only an illustration for a two-decimal policy: it cannot recover precision already lost and is not suitable for every currency. Keep the original until reconciliation and retention requirements are satisfied.`,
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
            q: 'Storing money as FLOAT "because it\'s just easier" than dealing with DECIMAL precision arguments',
            a: 'Approximation can make reconciliation differ from an authoritative payment total; the size and direction of the error depend on the operations. Choose DECIMAL(p,s) or integer minor units with an appropriate range, currency scale and explicit rounding policy for exact monetary amounts.',
          },
          {
            q: 'Skipping NOT NULL because "the application already validates required fields"',
            a: 'Part 05\'s constraint table and this lesson\'s Error Library both show the gap: a pipeline bug, not the application, is what actually inserts the NULL — and SUM/AVG silently exclude those NULL rows rather than erroring, so the metric looks plausible while quietly being wrong. Database-level NOT NULL catches what pipeline code alone cannot.',
          },
          {
            q: 'Choosing a natural key like email without checking its stability and uniqueness',
            a: 'A natural key can change, such as when a user changes email; the effect on references depends on the FK action and application. A surrogate PK plus a validated UNIQUE business key is one option. Stable natural and composite keys can also be appropriate.',
          },
          {
            q: 'Assuming a foreign key constraint declared in a Snowflake or BigQuery table is actually enforced',
            a: 'Snowflake standard tables and BigQuery do not enforce the specified keys, while Snowflake hybrid tables do. Verify each product and table type; declared keys may affect optimization. dbt tests detect problems when run, so add controls that prevent or quarantine invalid publication where needed.',
          },
          {
            q: 'Treating audit columns (ingested_at, pipeline_run_id) as unnecessary overhead since they aren\'t business data',
            a: 'Fields such as ingested_at and pipeline_run_id can help answer when a pipeline processed a record and which run produced it. Other lineage mechanisms may also provide this information; select and maintain fields that fit the dataset.',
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
            error: `ERROR: insert or update on table "orders" violates foreign key constraint "fk_orders_customer" — Key (customer_id)=(4201938) is not present in table "customers"`,
            cause: 'The pipeline is loading orders before loading the customers they reference, or a customer record was deleted before its associated orders were handled. The foreign key constraint is doing exactly what it is designed to do — preventing orphaned records from entering the database.',
            fix: 'Ensure required parent keys exist before committing dependent orders, or use a supported deferred-constraint design. Record dependencies in the orchestration graph and handle late arrivals. For deletion requests, follow an approved retention and privacy process; a placeholder or archive is not automatically anonymization or compliance. Review ON DELETE actions carefully, especially for financial records.',
          },
          {
            error: `psycopg2.errors.UniqueViolation: duplicate key value violates unique constraint "pk_orders" — Key (order_id)=(9284751) already exists`,
            cause: 'The pipeline is attempting to INSERT a record that already exists in the table. This happens when a pipeline is rerun after a partial failure — some records were already inserted in the first run, and the rerun tries to insert them again.',
            fix: 'Design an idempotent write using the correct business key, source version and ordering rules. PostgreSQL INSERT ... ON CONFLICT DO UPDATE or DO NOTHING can help, but an unconditional update may overwrite newer data with an older retry. Decide how late events and duplicates are handled; test retries and stale updates explicitly.',
          },
          {
            error: `DataError: numeric field overflow — A field with precision 10, scale 2 must round to an absolute value less than 10^8`,
            cause: 'A value being inserted into a DECIMAL(10,2) column exceeds the column\'s defined range. DECIMAL(10,2) stores up to 99,999,999.99 — any value with more than 8 digits before the decimal point causes this error. This typically happens when a large order amount or a currency conversion produces a value outside the expected range.',
            fix: 'Investigate the input, including whether the rounded value exceeds the limit, before increasing precision. For example, ALTER TABLE orders ALTER COLUMN order_amount TYPE DECIMAL(14,2) allows up to 999,999,999,999.99. Check both minimum and maximum, currency scale and expected growth; choose a range from documented requirements and assess lock, rewrite and downstream compatibility before migration.',
          },
          {
            error: `Unexpected NULL values in order_amount — SUM(order_amount) returns less revenue than expected, COUNT(*) vs COUNT(order_amount) differ`,
            cause: 'The order_amount column does not have a NOT NULL constraint, and a pipeline bug has inserted rows with NULL in order_amount. SUM() and AVG() ignore NULL values, so the results omit unknown amounts and may differ from the true totals. COUNT(*) counts all rows; COUNT(order_amount) counts only non-NULL amounts. Their difference reveals the number of missing amounts.',
            fix: 'Immediate: quantify the damage: SELECT COUNT(*) - COUNT(order_amount) AS null_count FROM orders. Investigate which pipeline run introduced the NULLs using ingested_at and pipeline_run_id. Correct the NULL rows if the original amount can be recovered from the source system, or mark them as invalid records. Long-term: add NOT NULL to the column: ALTER TABLE orders ALTER COLUMN order_amount SET NOT NULL. This prevents future NULLs but will fail if NULL rows already exist — fix the existing NULLs first.',
          },
          {
            error: `Wrong date grouping — "orders placed today" report shows different totals depending on which analyst runs it`,
            cause: 'The created_at column is TIMESTAMP without timezone, while CURRENT_DATE depends on the session timezone. DATE(created_at) extracts its stored calendar date without converting it; CURRENT_DATE can differ across sessions. A Pacific local event after 4 PM in standard time or 5 PM in daylight time falls on the next UTC date, so reporting must explicitly define the intended business timezone.',
            fix: 'First identify the original timezone of each record and the intended reporting timezone. If every value is known to be New York local time, an illustrative conversion is ALTER TABLE orders ALTER COLUMN created_at TYPE TIMESTAMPTZ USING created_at AT TIME ZONE \'America/New_York\'. Resolve ambiguous or nonexistent DST local times using source evidence; mixed or unknown zones cannot safely use one assumption. Test a backfill and report boundaries before cutover. PostgreSQL stores the instant in UTC and displays it in the session timezone; preserve the original zone separately if needed.',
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

      <DEWorkshop title="Find the key that is unique only inside one tenant"
        objective="Declare keys at the real business grain and test referential integrity with a concrete failure."
        prerequisites="Basic SQL, schemas and primary/foreign key concepts. The example runs with Python's built-in SQLite.">
        <p>Two shops both issue order number 1. A primary key on order_id alone would reject valid data or merge unrelated orders. Use the source's actual scope: tenant_id plus order_id. Carry the same scope into dependent tables, deduplication keys and CDC merges.</p>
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
    print("rejected orphan line")`}</WorkshopCode>
        <p>A declared warehouse key may be informational rather than enforced; add explicit tests when that is the engine's behavior. NULL uniqueness also varies: PostgreSQL's ordinary UNIQUE permits multiple NULLs, while NULLS NOT DISTINCT changes that behavior. Never assume all engines implement identical rules.</p>
        <h3>Practice: distinguish identity from convenience</h3>
        <p>You add a surrogate row ID for joins. Does that eliminate the need to test the tenant/order business key? What happens when an ingestion retry creates a second surrogate row for the same order?</p>
        <WorkshopAnswer>
          <p>The surrogate ID uniquely identifies a stored row, not necessarily a business fact. Two generated IDs can represent the same order and double revenue. Retain a uniqueness check or constraint at the business grain. Decide whether updates overwrite current state or create versioned history; each requires a different key.</p>
          <p>Soft deletion records an application state but does not itself remove personal data. Physical deletion, archival and restoration behavior must follow the dataset's actual retention policy.</p>
        </WorkshopAnswer>
        <h3>PostgreSQL lab: NULL checks and out-of-order retries</h3>
        <p>Run this self-contained example in a disposable PostgreSQL session. It uses temporary tables and rolls back its changes. The first table shows that CHECK accepts an unknown result and that ordinary UNIQUE allows multiple NULLs. The second protects the current order from an older retry using a source version.</p>
        <WorkshopCode language="sql">{`BEGIN;

CREATE TEMP TABLE lab_checks (
  amount NUMERIC CHECK (amount > 0),
  external_id TEXT UNIQUE
) ON COMMIT DROP;
INSERT INTO lab_checks VALUES (NULL, NULL), (NULL, NULL), (10, 'A');
SELECT COUNT(*) AS accepted_rows FROM lab_checks;

CREATE TEMP TABLE lab_orders (
  order_id BIGINT PRIMARY KEY,
  status TEXT NOT NULL,
  source_version INTEGER NOT NULL
) ON COMMIT DROP;
INSERT INTO lab_orders VALUES (1, 'preparing', 3);

-- A late replay must not overwrite version 3 with version 2.
INSERT INTO lab_orders VALUES (1, 'confirmed', 2)
ON CONFLICT (order_id) DO UPDATE
SET status = EXCLUDED.status, source_version = EXCLUDED.source_version
WHERE EXCLUDED.source_version > lab_orders.source_version;

-- A newer version is eligible for the update.
INSERT INTO lab_orders VALUES (1, 'delivered', 4)
ON CONFLICT (order_id) DO UPDATE
SET status = EXCLUDED.status, source_version = EXCLUDED.source_version
WHERE EXCLUDED.source_version > lab_orders.source_version;
SELECT order_id, status, source_version FROM lab_orders;
ROLLBACK;`}</WorkshopCode>
        <p>Expected: the first query returns 3 accepted rows; the second returns order 1, delivered, version 4. To require an amount, add NOT NULL as well as CHECK. This version comparison assumes the source provides a trustworthy ordering per order; handle equal-version conflicts, deletes and concurrent writers according to the source contract. A deduplication key and a conflict clause alone do not guarantee an entire pipeline is idempotent.</p>
        <p>References: <a href="https://www.postgresql.org/docs/16/ddl-constraints.html">PostgreSQL constraints</a>, <a href="https://www.postgresql.org/docs/16/datatype-datetime.html">PostgreSQL date/time types</a>, <a href="https://docs.snowflake.com/en/sql-reference/constraints-overview">Snowflake constraints</a>, and <a href="https://cloud.google.com/bigquery/docs/primary-foreign-keys">BigQuery primary and foreign keys</a>.</p>
      </DEWorkshop>

      <KeyTakeaways items={[
        'In PostgreSQL, a schema is a namespace that groups database objects. Data platforms may use schemas for landing, bronze, silver and gold; schema USAGE and object-level privileges are both relevant to access.',
        'Choose types for actual range and meaning: integer widths for identifiers, suitable DECIMAL precision and scale for exact money, TIMESTAMPTZ for instants, and a text length limit when it expresses a verified contract.',
        'Floating point cannot represent many decimal fractions exactly. For monetary amounts needing exactness, use suitable DECIMAL or integer minor units with explicit rounding and overflow rules; fixed-scale decimal assignments can round.',
        'PostgreSQL TIMESTAMPTZ represents an instant and displays it in the session timezone, but does not preserve the original timezone name. Reporting dates require an explicit business timezone; local schedules may need a separate named zone.',
        'A table can have at most one declared primary key. Choose an enforced or otherwise validated identity appropriate to its grain; duplicate business keys can cause update ambiguity and join fan-out.',
        'An enforced foreign key checks non-NULL references against an eligible parent key; NOT NULL is needed for a required relationship. Warehouse enforcement varies by product and table type.',
        'Five common constraint types are NOT NULL, UNIQUE, CHECK, FOREIGN KEY and PRIMARY KEY. In PostgreSQL, CHECK accepts NULL unless another constraint excludes it; nullable UNIQUE behavior is engine-specific.',
        'Fields such as created_at, updated_at, ingested_at and pipeline_run_id can support debugging and lineage. Define their meanings and maintenance: DEFAULT NOW() alone does not update updated_at or recover original event time.',
        'Normalisation and denormalisation both have useful roles. Choose Silver and Gold models according to grain, history, correctness, workload and measured maintenance cost rather than a universal layer rule.',
        'Snowflake standard tables and BigQuery have informational key constraints, while Snowflake hybrid tables enforce keys. Validate declared relationships, including uniqueness, required values and references; tests detect problems when run rather than automatically preventing writes.',
      ]} />


      {/* ── Next Module CTA ──────────────────────────────────────────────── */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '24px', marginTop: 40 }}>
        <p style={{ fontSize: 10, color: 'var(--muted)', letterSpacing: '.12em', textTransform: 'uppercase', fontFamily: 'var(--font-mono)', fontWeight: 700, margin: '0 0 10px' }}>
          What comes next
        </p>
        <p style={{ fontSize: 15, color: 'var(--text)', lineHeight: 1.85, margin: '0 0 20px' }}>
          Lesson 13 explains ACID properties and transactions — what each guarantee means in practice, and exactly what breaks in each real failure scenario when those guarantees are violated.
        </p>
        <Link href="/learn/data-engineering/acid-transactions" style={{ background: '#00e676', color: '#000', padding: '11px 24px', borderRadius: 7, fontWeight: 700, fontSize: 13, textDecoration: 'none', display: 'inline-block' }}>
          Lesson 13 → ACID Properties and Transactions
        </Link>
      </div>
    </LearnLayout>
  )
}
