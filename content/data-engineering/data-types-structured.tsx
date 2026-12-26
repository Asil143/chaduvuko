import type { Metadata } from 'next'
import { LearnLayout } from '@/components/content/LearnLayout'
import Link from 'next/link'
import { Callout } from '@/components/content/Callout'
import { KeyTakeaways } from '@/components/content/KeyTakeaways'
import { DEWorkshop, WorkshopCode, WorkshopAnswer } from '@/components/content/DEWorkshop'

export const metadata: Metadata = {
  title: 'Structured, Semi-Structured and Unstructured Data — Data Engineering | Chaduvuko',
  description:
    'The three categories every data engineer works with daily — what makes each one different, how each is stored, and what each demands from your pipeline and architecture.',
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

// ── Page ────────────────────────────────────────────────────────────────────

export default function DataTypesStructuredModule() {
  return (
    <LearnLayout
      title="Structured, Semi-Structured and Unstructured Data"
      description="The three categories every data engineer works with — what each demands from your pipeline."
      section="Data Engineering — Lesson 07"
      readTime="45 min"
    >

      {/* ── Part 01 — Why the Categories Matter ──────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 01 — Why These Categories Matter" />
        <SectionTitle>The Three Categories — Why Every Data Engineer Must Know Them</SectionTitle>

        <Para>
          A dataset's structure helps determine how to parse, validate, store, and query it.
          These categories are useful descriptions, not rigid rules for choosing a database.
        </Para>

        <Para>
          A single source can combine structured fields, nested records, and free text or
          media. Inspect the actual format, contract, access patterns, and constraints
          before designing a pipeline.
        </Para>

        <HighlightBox>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 20 }}>
            {[
              {
                type: 'Structured',
                color: '#00e676',
                oneline: 'Data organized according to a regular model, often rows and typed columns.',
                examples: 'PostgreSQL tables, CSV files, Excel sheets, Parquet, ORC',
                pct: 'Validate column types and constraints',
              },
              {
                type: 'Semi-Structured',
                color: '#7b61ff',
                oneline: 'Data with organizational markers or nesting; records may vary, even when a schema is enforced.',
                examples: 'Nested JSON or XML, some logs, schema-based Avro records',
                pct: 'Validate nested structure and schema versions',
              },
              {
                type: 'Unstructured',
                color: '#f97316',
                oneline: 'Content without a uniform tabular model, often accompanied by structured metadata.',
                examples: 'Images, audio, video, free-text, PDFs, emails',
                pct: 'Preserve content and version extracted signals',
              },
            ].map((item) => (
              <div key={item.type} style={{
                borderLeft: `3px solid ${item.color}`,
                paddingLeft: 16,
              }}>
                <div style={{
                  fontSize: 15, fontWeight: 800, color: item.color,
                  fontFamily: 'var(--font-display)', marginBottom: 6,
                }}>{item.type}</div>
                <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.7, marginBottom: 8 }}>
                  {item.oneline}
                </div>
                <div style={{ fontSize: 11, color: 'var(--muted)', fontFamily: 'var(--font-mono)', marginBottom: 4 }}>
                  e.g. {item.examples}
                </div>
                <div style={{
                  fontSize: 11, fontWeight: 700, color: item.color,
                  fontFamily: 'var(--font-mono)',
                }}>{item.pct}</div>
              </div>
            ))}
          </div>
        </HighlightBox>

        <Callout type="info">
          <strong>These categories overlap:</strong> A CSV can have a tabular layout without
          enforcing types, JSON can be validated against a schema, and an image can carry
          structured metadata. Do not assume a universal percentage for any category.
        </Callout>

        <TryThis>
          Pick any five data sources you interact with regularly — an app, a
          spreadsheet, an email inbox, a chat log, a database table — and sort
          each into one of the three categories before reading further. Then
          check your answers against Part 05&rsquo;s comparison table.
        </TryThis>
      </section>

      <Divider />

      {/* ── Part 02 — Structured Data ────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 02 — Category One" />
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18 }}>
          <div style={{
            width: 40, height: 40, borderRadius: 10, flexShrink: 0,
            background: 'rgba(0,230,118,0.12)', border: '2px solid #00e676',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 20,
          }}>📋</div>
          <h2 style={{
            fontSize: 'clamp(20px, 2.5vw, 28px)', fontWeight: 900,
            letterSpacing: '-1px', color: '#00e676', margin: 0,
            fontFamily: 'var(--font-display)', lineHeight: 1.2,
          }}>Structured Data</h2>
        </div>

        <Para>
          Structured data follows a regular model such as a relational table. Its schema
          describes columns and types; actual enforcement depends on the system and
          configured constraints. A CSV can look tabular without enforcing either.
        </Para>

        <SubSubTitle>What makes it &ldquo;structured&rdquo;</SubSubTitle>

        <Para>
          A relational database table defining orders might have columns
          named <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>order_id</code>, <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>customer_id</code>, <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>order_amount</code>,
          and <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>created_at</code>, among others. <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>order_id</code> might be
          an integer. <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>order_amount</code> might be a decimal and <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>created_at</code> a timestamp.
          The database enforces declared constraints, but valid types alone do not prove
          the values are complete or correct for the business.
        </Para>

        <CodeBox label="Structured data — a relational table with strict schema">{`Table: orders (PostgreSQL)

Schema (the contract):
  order_id      BIGINT       NOT NULL PRIMARY KEY
  customer_id   BIGINT       NOT NULL
  restaurant_id INTEGER      NOT NULL
  order_amount  DECIMAL(10,2) NOT NULL
  status        VARCHAR(20)  NOT NULL CHECK (status IN ('placed','confirmed','delivered','cancelled'))
  created_at    TIMESTAMPTZ  NOT NULL DEFAULT NOW()

Row 1: [9284751, 4201938, 7823, 380.00, 'delivered', '2026-03-17T20:14:32-07:00']
Row 2: [9284752, 1092847, 2341, 220.00, 'cancelled', '2026-03-17T20:15:01-07:00']

Properties:
  ✓ Every row has exactly the same columns
  ✓ Each column has a fixed data type enforced by the database
  ✓ Invalid data is REJECTED — try inserting order_amount='abc' and it fails
  ✓ CHECK constraints enforce business rules (valid status values)

The schema helps validation and querying, but performance and correctness
also depend on data, indexes, query plans, and business rules.`}</CodeBox>

        <SubSubTitle>Where structured data lives</SubSubTitle>

        <Para>
          Structured data primarily lives in relational databases — PostgreSQL, MySQL,
          SQL Server, Oracle — and in structured file formats like CSV (Comma-Separated
          Values) and TSV (Tab-Separated Values). Columnar formats like Parquet and ORC
          are also structured — they have a defined schema — but they store data in a
          columnar layout optimised for analytics rather than the row-oriented layout
          of operational databases.
        </Para>

        <SubTitle>What structured data demands from your pipeline</SubTitle>

        {[
          {
            demand: 'Schema change handling',
            detail: `A new source column may be omitted, rejected, or propagated depending on the extraction query and destination configuration; a full load alone does not ensure propagation. Compare schemas against the agreed contract, alert on changes, and review the impact with consumers.`,
          },
          {
            demand: 'Type fidelity',
            detail: `Preserve required precision and meaning across systems. Decimal money values may lose precision when converted to binary floating point. Preserve the represented instant and document timezone conventions: PostgreSQL timestamptz stores an instant, not the original timezone name or offset. Test conversions and retain the original zone separately if needed.`,
          },
          {
            demand: 'NULL semantics',
            detail: `SQL NULL represents a missing or unknown value according to the data model; it is not the number zero or an empty string. CSV null representation depends on export and import settings. Test the mapping and SQL three-valued logic explicitly.`,
          },
          {
            demand: 'Incremental extraction',
            detail: `For changing tables, compare full loads, reliable update watermarks, source change feeds, and reconciliation. An increasing ID alone can miss updates or deletes; timestamps can have ties or late commits. Use a documented ordering and replay strategy, and account for source retention and load.`,
          },
        ].map((item, i) => (
          <div key={i} style={{
            background: 'var(--surface)', border: '1px solid rgba(0,230,118,0.2)',
            borderRadius: 10, padding: '16px 20px', marginBottom: 12,
          }}>
            <div style={{
              fontSize: 13, fontWeight: 800, color: '#00e676',
              fontFamily: 'var(--font-display)', marginBottom: 6,
            }}>{item.demand}</div>
            <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.8 }}>
              {item.detail}
            </div>
          </div>
        ))}

        <SubTitle>The CSV trap — structured format, unstructured reality</SubTitle>

        <Para>
          CSV files look like structured data — they have rows and columns, often with
          a header row that names the columns. But CSV has no schema enforcement. Nothing
          stops a row from having more or fewer columns than the header. Nothing enforces
          data types — everything is text. Nothing prevents nulls from appearing in any
          field. A data engineer who treats CSV as reliably structured has not yet
          encountered a CSV file from a vendor, a finance team, or an ERP export.
        </Para>

        <CodeBox label="CSV — what looks structured but is not enforced">{`"correct" CSV file:
order_id,customer_id,amount,status
9284751,4201938,380.00,delivered
9284752,1092847,220.00,cancelled

Reality of vendor-supplied CSV files:
  Row with wrong column count:
    9284753,8374621,540.00,confirmed,extra_column_nobody_warned_you_about

  Row with wrong data type:
    9284754,4201938,N/A,delivered    ← amount is text, not decimal

  Row with ambiguous null:
    9284755,,380.00,delivered         ← customer_id is empty — null or 0?

  Row with embedded delimiter:
    9284756,4201938,"1,380.00",delivered  ← amount contains a comma
                                            needs quoting — did the exporter handle it?

  Row with encoding issue:
    9284757,4201938,380.00,délivré     ← accented character — what encoding?

Pipeline rule: always validate CSV structure before processing.
Never assume a CSV is well-formed because it came from a "reliable" source.`}</CodeBox>
      </section>

      <Divider />

      {/* ── Part 03 — Semi-Structured Data ───────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 03 — Category Two" />
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18 }}>
          <div style={{
            width: 40, height: 40, borderRadius: 10, flexShrink: 0,
            background: 'rgba(123,97,255,0.12)', border: '2px solid #7b61ff',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 20,
          }}>🔀</div>
          <h2 style={{
            fontSize: 'clamp(20px, 2.5vw, 28px)', fontWeight: 900,
            letterSpacing: '-1px', color: '#7b61ff', margin: 0,
            fontFamily: 'var(--font-display)', lineHeight: 1.2,
          }}>Semi-Structured Data</h2>
        </div>

        <Para>
          Semi-structured data can represent nested and variable records. Some formats
          carry field names, while others rely on a separately supplied schema. A schema
          or contract may still be enforced at the source, transport, or destination.
        </Para>

        <Para>
          The strength: semi-structured formats can represent hierarchical, nested, and
          variable-length data directly. Relational tables can also model these relationships
          through child tables and, in many engines, JSON or array types. A JSON object can
          represent an order with a nested array of items, a nested customer object, and
          optional fields that only appear for some order types — all in one document
          without needing six related tables.
        </Para>

        <Para>
          A field may be absent, change type, or gain nesting between versions. Whether
          the source accepts a change depends on its validation; consumers should still
          validate their own assumptions and monitor incompatible changes.
        </Para>

        <SubTitle>JSON — the dominant semi-structured format</SubTitle>

        <Para>
          JSON (JavaScript Object Notation) is the most common data format a data engineer
          encounters. Many APIs return JSON; others use XML or binary representations.
          Streams may use Avro or Protobuf, and NoSQL includes models beyond documents.
          Learn the actual format and validation contract for each source.
        </Para>

        <SubSubTitle>A fictional order payload</SubSubTitle>

        <CodeBox label="Illustrative order as JSON — not a company's API contract">{`{
  "order_id": 9284751,
  "created_at": "2026-03-17T20:14:32-07:00",
  "customer": {
    "id": 4201938,
    "name": "Sarah Chen",
    "phone": "+1-206-555-0142",
    "address": {
      "unit": "4B",
      "building": "Skyline Lofts",
      "city": "Seattle",
      "zip_code": "98122",
      "lat": 47.6231,
      "lng": -122.3141
    }
  },
  "restaurant": { "id": 7823, "name": "Punjabi Dhaba", "city": "Seattle" },
  "items": [
    { "id": "MI-001", "name": "Butter Chicken", "quantity": 1,
      "unit_price": 18.99, "customisations": ["extra gravy"] },
    { "id": "MI-002", "name": "Garlic Naan", "quantity": 2,
      "unit_price": 4.50, "customisations": [] }
  ],
  "payment": { "method": "card", "card_last4": "4242",
               "amount": 27.99, "status": "captured" },
  "delivery": { "agent_id": 83921, "estimated_time_mins": 35, "actual_time_mins": 42 },
  "promo_code": null
}`}</CodeBox>

        <SubSubTitle>The five engineering challenges this single JSON creates</SubSubTitle>

        <CodeBox label="Nesting, arrays, optional fields, type inconsistency, and timestamp format">{`1. NESTING — customer.address.city is 3 levels deep.
   To get city into a flat table you must flatten the hierarchy.
   SQL: customer['address']['city'] or JSON_EXTRACT()

2. ARRAYS — items is a list of variable length.
   1 order = 1 JSON object but potentially many items rows.
   Must EXPLODE/UNNEST the array to get one row per item.

3. OPTIONAL FIELDS — promo_code is null here.
   Other orders might not have the promo_code key at all.
   Code that does order['promo_code'] crashes on those.
   order.get('promo_code') returns None for both missing and null.
   Use 'promo_code' in order to distinguish them when necessary.

4. TYPE INCONSISTENCY — actual_time_mins might be null
   for orders still in progress. Your pipeline must handle
   both integer and null for the same field.

5. TIMESTAMP FORMAT — "2026-03-17T20:14:32-07:00"
   is ISO 8601 with timezone. Some records might have
   "2026-03-17 20:14:32" (no timezone). Parse explicitly.`}</CodeBox>

        <SubTitle>The flattening problem — from nested JSON to flat tables</SubTitle>

        <Para>
          Relational tables can model related entities, and many engines also support
          nested values. <strong>Flattening</strong> extracts nested fields into columns
          or rows; database normalization is a related but distinct design concept.
        </Para>

        <CodeBox label="Flattening the nested JSON order into four relational tables">{`Table: orders (one row per order)
  order_id | created_at          | customer_id | restaurant_id | total_amount | promo_code
  9284751  | 2026-03-17T20:14:32-07:00 | 4201938 | 7823 | 27.99 | NULL

Table: order_items (one row per item — EXPLODED from items array)
  order_id | item_id | item_name      | quantity | unit_price
  9284751  | MI-001  | Butter Chicken | 1        | 18.99
  9284751  | MI-002  | Garlic Naan    | 2        | 4.50

Table: customers (one row per customer — EXTRACTED from nested customer object)
  customer_id | name        | city    | zip_code | lat      | lng
  4201938     | Sarah Chen  | Seattle | 98122    | 47.6231  | -122.3141

Table: deliveries (one row per delivery)
  order_id | agent_id | estimated_mins | actual_mins
  9284751  | 83921    | 35             | 42`}</CodeBox>

        <Output>{`Key decision: how deep to flatten?
Deep flatten:    extract every nested field into its own column
  → Easy for analysts to query, but breaks when nested structure changes
Shallow flatten: keep some nesting as a JSON column in the warehouse
  → More resilient to schema changes, but requires JSON functions to query

Most teams use a hybrid: flatten the top-level fields you know you need,
keep rarely-needed deep nesting as a JSON column for flexibility.`}</Output>

        <SubTitle>XML — the older semi-structured format</SubTitle>

        <Para>
          XML (Extensible Markup Language) represents nested documents with elements,
          attributes, and namespaces. It is used in many data exchanges, including some
          healthcare formats. Size depends on the representation and compression.
        </Para>

        <CodeBox label="The same order data in XML">{`<?xml version="1.0" encoding="UTF-8"?>
<order id="9284751">
  <created_at>2026-03-17T20:14:32-07:00</created_at>
  <customer id="4201938">
    <name>Sarah Chen</name>
    <address><city>Seattle</city><zip_code>98122</zip_code></address>
  </customer>
  <items>
    <item id="MI-001"><name>Butter Chicken</name><quantity>1</quantity><unit_price>18.99</unit_price></item>
    <item id="MI-002"><name>Garlic Naan</name><quantity>2</quantity><unit_price>4.50</unit_price></item>
  </items>
  <payment method="card" amount="27.99" status="captured"/>
</order>`}</CodeBox>

        <Output>{`XML-specific engineering challenges:
→ Namespaces: <ns0:order xmlns:ns0="http://schema.example.com/orders">
  Prefixes can differ for the same namespace URI. Match the URI and
  local name; stripping namespaces can conflate distinct elements.
→ Attributes vs elements: both <amount>380</amount> and
  <payment amount="380"/> are valid XML for the same data — your parser
  must handle both.
→ CDATA sections: text content that may contain special characters is
  wrapped in <![CDATA[...]]> — must be unwrapped before use.
→ Choose a streaming parser for large documents when memory requires it.
→ Check parser security guidance before accepting untrusted XML.`}</Output>

        <SubTitle>Log files — semi-structured but barely</SubTitle>

        <Para>
          Application log files are technically semi-structured — each line has a
          timestamp, a severity, and a message — but the structure is inconsistently
          applied and the message content is free text. Log files are the most
          challenging form of semi-structured data because the &ldquo;schema&rdquo; is defined
          by developers writing log statements, not by a formal specification.
        </Para>

        <CodeBox label="Log file — semi-structured but requiring careful parsing">{`Raw application log (what you receive):
2026-03-17 20:14:32.847 INFO  [OrderService] Order 9284751 placed by customer 4201938
2026-03-17 20:15:02.119 WARN  [OrderService] Delivery estimate exceeding threshold: order 9284751
2026-03-17 20:16:41.003 ERROR [PaymentService] Refund failed for order 9284754: timeout after 3s

Parsing this requires: regex to extract timestamp/level/service/message,
further parsing of the message field for IDs and values, handling
multi-line stack traces, encoding variations, and log rotation.

Structured log (what modern applications emit — much easier):
  {"timestamp":"2026-03-17T20:14:32.847Z","level":"INFO",
   "service":"OrderService","event":"order_placed",
   "order_id":9284751,"customer_id":4201938}

Structured logging can make known fields easier to parse, but message
content may still need parsing. Avoid logging sensitive data unnecessarily.`}</CodeBox>

        <SubTitle>What semi-structured data demands from your pipeline</SubTitle>

        {[
          {
            demand: 'Schema inference and evolution',
            detail: 'A schema may be enforced, inferred, or supplied separately. Detect changes and validate them against expectations. Inference over a sample can miss rare fields; decide whether incompatible records should be quarantined or supported during a documented transition.',
          },
          {
            demand: 'Explosion of arrays',
            detail: 'When a JSON document contains an array (like the items array in an order), you often need one database row per array element, not one row per document. This explosion is done with UNNEST (SQL), explode() (PySpark), or equivalent functions. Always check whether the explosion is appropriate for the use case — sometimes you want to keep arrays as a JSON column rather than exploding into many rows.',
          },
          {
            demand: 'Handling missing fields gracefully',
            detail: 'A missing JSON key and an explicit null can have different meanings. In Python, use key membership or a sentinel when that distinction matters. Validate nested types before traversal; SQL JSON behavior depends on the engine and function.',
          },
          {
            demand: 'Depth decisions — flatten or preserve',
            detail: 'Not every nested field needs to be flattened into its own column. Flatten the fields your analysts query most frequently. Keep rarely-accessed deep nesting as a JSON column that analysts can query with JSON functions when needed. This balance between accessibility and schema flexibility is one of the most important architectural decisions in semi-structured data pipelines.',
          },
        ].map((item, i) => (
          <div key={i} style={{
            background: 'var(--surface)', border: '1px solid rgba(123,97,255,0.2)',
            borderRadius: 10, padding: '16px 20px', marginBottom: 12,
          }}>
            <div style={{
              fontSize: 13, fontWeight: 800, color: '#7b61ff',
              fontFamily: 'var(--font-display)', marginBottom: 6,
            }}>{item.demand}</div>
            <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.8 }}>
              {item.detail}
            </div>
          </div>
        ))}
      </section>

      <Divider />

      {/* ── Part 04 — Unstructured Data ──────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 04 — Category Three" />
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18 }}>
          <div style={{
            width: 40, height: 40, borderRadius: 10, flexShrink: 0,
            background: 'rgba(249,115,22,0.12)', border: '2px solid #f97316',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 20,
          }}>🌊</div>
          <h2 style={{
            fontSize: 'clamp(20px, 2.5vw, 28px)', fontWeight: 900,
            letterSpacing: '-1px', color: '#f97316', margin: 0,
            fontFamily: 'var(--font-display)', lineHeight: 1.2,
          }}>Unstructured Data</h2>
        </div>

        <Para>
          Unstructured data lacks a uniform tabular schema for its content. Images,
          audio, free text, and PDFs nevertheless have file formats or internal structure
          that software can parse. Their metadata may be structured.
        </Para>

        <Para>
          Depending on the use case, teams can extract metadata, search text, use
          deterministic parsers, or apply models such as OCR and speech recognition.
          Derived outputs need quality checks and access controls.
        </Para>

        <SubTitle>Types of unstructured data and where they appear</SubTitle>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12, marginBottom: 28 }}>
          {[
            {
              type: 'Images',
              examples: 'Product photos (Amazon), KYC documents (fintechs), food photos (Uber Eats), satellite imagery (agricultural analytics)',
              pipeline: 'Store as-is in object storage. Extract metadata (dimensions, format, size). ML models extract structure (product category, face detection, OCR for document text).',
            },
            {
              type: 'Audio and Video',
              examples: 'Customer service call recordings, video KYC sessions, platform content (YouTube, streaming)',
              pipeline: 'Store compressed in object storage. Extract duration, format, bitrate as metadata. Speech-to-text models produce structured transcripts for analysis.',
            },
            {
              type: 'Free Text',
              examples: 'Customer reviews, support tickets, social media comments, email content, chatbot conversations',
              pipeline: 'Store raw text. NLP models extract sentiment, topic, intent, named entities. Output is structured (sentiment: positive, topic: delivery, entity: [Capitol Hill]).',
            },
            {
              type: 'PDFs and Documents',
              examples: 'Contracts, invoices, bank statements, regulatory filings, research papers',
              pipeline: 'Extract text with PDF parsers (pdfplumber, PyMuPDF). For scanned PDFs, OCR first. Structure extraction identifies tables, headers, and key fields.',
            },
            {
              type: 'Binary Files',
              examples: 'Proprietary formats, CAD files, medical imaging (DICOM), sensor binary streams',
              pipeline: 'Requires format-specific parsers. Store raw, extract what metadata is possible (file size, creation date, format version).',
            },
            {
              type: 'Emails',
              examples: 'Customer communications, vendor invoices, internal business correspondence',
              pipeline: 'Parse headers (from, to, date, subject) as structured fields. Body and attachments remain unstructured. NLP for classification and entity extraction.',
            },
          ].map((item) => (
            <div key={item.type} style={{
              background: 'var(--surface)', border: '1px solid rgba(249,115,22,0.2)',
              borderRadius: 10, padding: '16px 18px',
            }}>
              <div style={{
                fontSize: 13, fontWeight: 800, color: '#f97316',
                fontFamily: 'var(--font-display)', marginBottom: 6,
              }}>{item.type}</div>
              <div style={{
                fontSize: 12, color: 'var(--muted)', lineHeight: 1.6,
                marginBottom: 8, fontStyle: 'italic',
              }}>{item.examples}</div>
              <div style={{
                fontSize: 11, color: 'var(--muted)', lineHeight: 1.6,
                borderTop: '1px solid var(--border)', paddingTop: 8,
              }}>{item.pipeline}</div>
            </div>
          ))}
        </div>

        <SubTitle>How data engineers handle unstructured data</SubTitle>

        <Para>
          A data engineer&rsquo;s relationship with unstructured data has three distinct
          responsibilities, each requiring different skills and tools.
        </Para>

        <SubSubTitle>Responsibility 1-2 — store and organise, then extract metadata</SubSubTitle>

        <CodeBox label="A clear storage scheme, and the metadata worth extracting before any ML runs">{`RESPONSIBILITY 1: Store and Organise
  Bad:  s3://company-data/uploads/file1.jpg
  Good: s3://company-data/raw/product-images/category=electronics/
          sku=SKU-00283741/2026-03-17/image_001.jpg

  Choose key prefixes based on access patterns and lifecycle needs.
  Opaque identifiers can reduce exposed information in object names.

RESPONSIBILITY 2: Extract Metadata
  Even before ML processing, extract the metadata that IS structured:
  For images:    file_size, format, dimensions, creation_date, associated_entity_id
  For audio:     file_size, format, duration_seconds, call_id, agent_id, customer_id
  For documents: file_size, page_count, creation_date, document_type

  This metadata is structured and immediately useful for filtering,
  capacity planning, and processing queue management.`}</CodeBox>

        <SubSubTitle>Responsibility 3 — build the processing pipelines</SubSubTitle>

        <CodeBox label="Orchestrating ML models that convert raw content into structured signals">{`Image pipeline:
  Raw image → resize/normalise → ML model → structured output
  {sku: "SKU-283741", category: "electronics", has_watermark: false,
   background: "white", product_visible: true, quality_score: 0.94}

Customer review pipeline:
  Raw text → clean/normalise → NLP model → structured output
  {review_id: 8734, sentiment: "negative", score: 0.23,
   topics: ["delivery", "packaging"], urgency: "high", requires_response: true}

Call recording pipeline:
  Audio file → speech-to-text → transcript → NLP → structured output
  {call_id: "CALL-83921", duration_secs: 247,
   sentiment_overall: "frustrated", resolution: "refund_initiated"}`}</CodeBox>

        <SubTitle>The data lakehouse for unstructured data</SubTitle>

        <Para>
          Object storage is a common choice for large binary assets. Some warehouses also
          support binary values, managed files or external object access. Choose using
          size, access patterns, extraction and lifecycle controls. The engineer's job includes building
          a metadata layer that makes the unstructured data discoverable and processable
          alongside the structured and semi-structured data.
        </Para>

        <Para>
          The practical pattern: store raw unstructured data in object storage, extract
          metadata into a table, and optionally store derived signals for analysis.
          The storage and query path depends on the platform and access requirements,
          not on the consumer's job title.
        </Para>
      </section>

      <Divider />

      {/* ── Part 05 — Side-by-Side Comparison ───────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 05 — Direct Comparison" />
        <SectionTitle>All Three Categories — The Complete Comparison</SectionTitle>

        <div style={{ overflowX: 'auto', marginBottom: 28 }}>
          <table style={{
            width: '100%', borderCollapse: 'collapse',
            fontSize: 13, lineHeight: 1.6,
          }}>
            <thead>
              <tr>
                <th style={{
                  padding: '10px 16px', textAlign: 'left',
                  fontSize: 10, fontWeight: 700, letterSpacing: '.12em',
                  textTransform: 'uppercase', color: 'var(--muted)',
                  fontFamily: 'var(--font-mono)',
                  borderBottom: '1px solid var(--border)',
                  background: 'var(--bg2)',
                  minWidth: 140,
                }}>Dimension</th>
                {[
                  { label: 'Structured', color: '#00e676' },
                  { label: 'Semi-Structured', color: '#7b61ff' },
                  { label: 'Unstructured', color: '#f97316' },
                ].map((col) => (
                  <th key={col.label} style={{
                    padding: '10px 16px', textAlign: 'left',
                    fontSize: 11, fontWeight: 800, color: col.color,
                    fontFamily: 'var(--font-mono)', letterSpacing: '.06em',
                    borderBottom: `2px solid ${col.color}`,
                    background: `${col.color}08`,
                    minWidth: 180,
                  }}>{col.label}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                {
                  dimension: 'Schema',
                  structured: 'Regular model; enforcement varies',
                  semi: 'Nested or variable; may have an enforced schema',
                  unstructured: 'No uniform tabular model for the content',
                },
                {
                  dimension: 'Examples',
                  structured: 'SQL tables, CSV with headers, Excel, Parquet, ORC',
                  semi: 'JSON, XML, Avro, log files',
                  unstructured: 'Images, audio, video, free text, PDFs, emails',
                },
                {
                  dimension: 'Primary storage',
                  structured: 'Relational DB, Data Warehouse',
                  semi: 'Object store (S3/ADLS) + document store',
                  unstructured: 'Object storage, files, or supported database storage',
                },
                {
                  dimension: 'Query method',
                  structured: 'SQL',
                  semi: 'SQL + JSON functions',
                  unstructured: 'Format-specific tools, text search, SQL extensions, or ML',
                },
                {
                  dimension: 'Schema change',
                  structured: 'Assess compatibility of changed columns and constraints',
                  semi: 'Assess compatibility of fields, types, and nested structure',
                  unstructured: 'Content formats and metadata contracts can change',
                },
                {
                  dimension: 'Best for',
                  structured: 'Transactional data, reporting, analytics',
                  semi: 'Events, APIs, configs, logs, hierarchical data',
                  unstructured: 'Content, media, documents, sensor raw streams',
                },
                {
                  dimension: 'Transformation',
                  structured: 'SQL CTEs, dbt models',
                  semi: 'Flatten, explode, parse, normalise',
                  unstructured: 'OCR, speech-to-text, image classification, NLP, embedding',
                },
                {
                  dimension: 'Warehouse ready?',
                  structured: 'Yes — native table storage',
                  semi: 'Many engines support nested or JSON values',
                  unstructured: 'Depends on file, binary, and external-data support',
                },
                {
                  dimension: 'Compression',
                  structured: 'Depends on encoding, data, and codec',
                  semi: 'Depends on representation and codec',
                  unstructured: 'Varies; media may already be compressed',
                },
                {
                  dimension: 'Pipeline failures',
                  structured: 'Schema drift, type mismatches, NULL propagation',
                  semi: 'Missing fields, type changes, array explosion',
                  unstructured: 'Model drift, storage costs, processing time',
                },
              ].map((row, i) => (
                <tr key={row.dimension} style={{ background: i % 2 === 0 ? 'transparent' : 'var(--bg2)' }}>
                  <td style={{
                    padding: '10px 16px', fontWeight: 700,
                    fontFamily: 'var(--font-mono)', fontSize: 11,
                    color: 'var(--muted)', letterSpacing: '.06em',
                    borderBottom: '1px solid var(--border)',
                  }}>{row.dimension}</td>
                  {[
                    { val: row.structured, color: '#00e676' },
                    { val: row.semi, color: '#7b61ff' },
                    { val: row.unstructured, color: '#f97316' },
                  ].map((cell) => (
                    <td key={cell.color} style={{
                      padding: '10px 16px', fontSize: 13,
                      color: 'var(--text)', lineHeight: 1.6,
                      borderBottom: '1px solid var(--border)',
                      borderLeft: `2px solid ${cell.color}20`,
                    }}>{cell.val}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <Divider />

      {/* ── Part 06 — Storage Implications ───────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 06 — Storage Decisions" />
        <SectionTitle>Storage Implications — Which Category Goes Where</SectionTitle>

        <Para>
          Choose storage using workload, size limits, query patterns, retention, access
          controls, and cost. A category alone does not determine the answer.
        </Para>

        {[
          {
            storage: 'Relational Databases',
            color: '#00e676',
            best: 'Structured data for operational workloads',
            works: 'Small semi-structured data (PostgreSQL supports JSONB columns)',
            avoid: 'Workloads beyond the chosen database configuration or budget',
            why: 'Relational systems support transactions and SQL, and may also support JSON, binary values, and analytics. Evaluate the specific engine and workload.',
          },
          {
            storage: 'Data Warehouses (Snowflake, BigQuery, Redshift)',
            color: '#7b61ff',
            best: 'Structured data for analytics, flattened semi-structured data',
            works: 'JSON/semi-structured data stored in VARIANT/JSON columns with JSON functions',
            avoid: 'Assuming every engine supports the same file types and access patterns',
            why: 'Warehouses are designed for analytics; many support nested data or external files. Compare actual capabilities, limits, and cost.',
          },
          {
            storage: 'Object Storage (S3, ADLS, GCS)',
            color: '#f97316',
            best: 'All three categories at scale — the universal storage layer',
            works: 'Everything from raw CSV to Parquet to images to audio to video',
            avoid: 'Assuming object access provides database indexing or transactions by itself',
            why: 'Object storage can hold many file formats. Costs, quotas, latency, and consistency guarantees depend on the provider; table formats and compatible engines can add transactional table behavior.',
          },
          {
            storage: 'Document Databases (MongoDB, Firestore, DynamoDB)',
            color: '#facc15',
            best: 'Semi-structured data for operational workloads with flexible schemas',
            works: 'Product catalogues (variable attributes per product), user profiles, CMS content',
            avoid: 'Assuming every product has the same query or join capabilities',
            why: 'These systems support flexible attributes or documents. Storage formats and aggregation support vary by product; DynamoDB, for example, stores typed items and attributes rather than native JSON documents.',
          },
        ].map((item, i) => (
          <div key={i} style={{
            background: 'var(--surface)', border: '1px solid var(--border)',
            borderRadius: 12, overflow: 'hidden', marginBottom: 16,
          }}>
            <div style={{ height: 3, background: item.color, opacity: 0.8 }} />
            <div style={{ padding: '20px 24px' }}>
              <div style={{
                fontSize: 14, fontWeight: 800, color: item.color,
                fontFamily: 'var(--font-display)', marginBottom: 12,
              }}>{item.storage}</div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 14, marginBottom: 12 }}>
                <div>
                  <div style={{
                    fontSize: 10, fontWeight: 700, color: '#00e676',
                    fontFamily: 'var(--font-mono)', letterSpacing: '.1em',
                    textTransform: 'uppercase', marginBottom: 4,
                  }}>Best for</div>
                  <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.6 }}>{item.best}</div>
                </div>
                <div>
                  <div style={{
                    fontSize: 10, fontWeight: 700, color: '#facc15',
                    fontFamily: 'var(--font-mono)', letterSpacing: '.1em',
                    textTransform: 'uppercase', marginBottom: 4,
                  }}>Also works</div>
                  <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.6 }}>{item.works}</div>
                </div>
                <div>
                  <div style={{
                    fontSize: 10, fontWeight: 700, color: '#ff4757',
                    fontFamily: 'var(--font-mono)', letterSpacing: '.1em',
                    textTransform: 'uppercase', marginBottom: 4,
                  }}>Avoid for</div>
                  <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.6 }}>{item.avoid}</div>
                </div>
              </div>
              <div style={{
                fontSize: 12, color: 'var(--muted)', lineHeight: 1.7,
                borderTop: '1px solid var(--border)', paddingTop: 12,
                fontStyle: 'italic',
              }}>{item.why}</div>
            </div>
          </div>
        ))}
      </section>

      <Divider />

      {/* ── Part 07 — Real Company Examples ─────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="story">
        <SectionTag text="// Part 07 — Illustrative Examples" />
        <SectionTitle>How Different Organizations Might Handle Data</SectionTitle>

        <Para>
          These fictional examples illustrate possible data sources, not verified
          descriptions of any company's systems, volumes, or practices.
        </Para>

        {[
          {
            company: 'Fictional e-commerce company',
            color: '#f97316',
            structured: [
              'Orders table: order_id, customer_id, product_id, quantity, price, status, created_at',
              'Inventory table: sku, warehouse_id, quantity_available, reorder_threshold',
              'Pricing table: sku, price, discount_pct, valid_from, valid_to',
              'Seller settlements: seller_id, settlement_amount, bank_account, settlement_date',
            ],
            semi: [
              'Product catalogue: JSON documents with variable attributes per category (electronics have RAM/storage, clothing has size/color/fabric)',
              'User behaviour events: JSON events from the app (page_viewed, product_clicked, add_to_cart, search_query)',
              'Seller API responses: JSON from third-party seller systems with inconsistent schemas',
              'Search logs: semi-structured text with query, results, and click data',
            ],
            unstructured: [
              'Product images: images classified by models for search and discovery',
              'Customer review text: free-text reviews, NLP models extract sentiment and topic',
              'Seller onboarding documents: PDFs of business licenses, tax ID (EIN) forms — OCR extracts structured fields',
            ],
          },
          {
            company: 'Fictional payments company',
            color: '#7b61ff',
            structured: [
              'Transaction table: txn_id, sender_id, receiver_id, amount, type, status, timestamp',
              'Recurring payment mandate table: mandate_id, customer_id, merchant_id, amount_limit, frequency',
              'Settlement table: settlement_id, bank_id, amount, settlement_time, status',
              'Fraud labels: txn_id, is_fraud, fraud_type, reviewed_by, review_timestamp',
            ],
            semi: [
              'Transaction metadata: JSON blob with payment rail details, device fingerprint, session context',
              'Bank API responses: JSON responses with varying schemas',
              'Push notification events: JSON events tracking delivery, opens, clicks per notification',
              'Compliance logs: structured + semi-structured audit trail of every system action',
            ],
            unstructured: [
              'Video KYC recordings: stored in S3, ML models verify liveness and identity document authenticity',
              'Customer support call recordings: speech-to-text, then NLP for intent classification and resolution tagging',
              'Dispute document uploads: images and PDFs of transaction receipts for chargeback handling',
            ],
          },
          {
            company: 'Fictional healthcare organization',
            color: '#00e676',
            structured: [
              'Patient table: patient_id, name, DOB, blood_type, allergies, primary_doctor_id',
              'Appointment table: appointment_id, patient_id, doctor_id, scheduled_at, status',
              'Billing table: bill_id, patient_id, total_amount, insurance_claimed, paid_amount',
              'Lab results table: result_id, patient_id, test_type, value, unit, reference_range, abnormal_flag',
            ],
            semi: [
              'EHR (Electronic Health Records): HL7 FHIR format — XML/JSON documents with nested clinical observations',
              'Prescription data: semi-structured drug names, dosages, and instructions — inconsistent across doctors',
              'Medical device outputs: JSON streams from monitoring equipment (ECG, blood pressure monitors)',
            ],
            unstructured: [
              'X-rays and MRI scans: DICOM format images, AI models assist in radiology interpretation',
              'Doctor notes: free-text clinical notes, NLP extracts diagnoses, medications, and procedures for coding',
              'Pathology report PDFs: scanned and digital, OCR extracts test results into structured records',
            ],
          },
        ].map((company) => (
          <div key={company.company} style={{
            background: 'var(--surface)', border: '1px solid var(--border)',
            borderRadius: 12, overflow: 'hidden', marginBottom: 20,
          }}>
            <div style={{ height: 3, background: company.color }} />
            <div style={{ padding: '20px 24px' }}>
              <div style={{
                fontSize: 14, fontWeight: 800, color: company.color,
                fontFamily: 'var(--font-display)', marginBottom: 16,
              }}>{company.company}</div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>
                {[
                  { label: 'Structured', color: '#00e676', items: company.structured },
                  { label: 'Semi-Structured', color: '#7b61ff', items: company.semi },
                  { label: 'Unstructured', color: '#f97316', items: company.unstructured },
                ].map((cat) => (
                  <div key={cat.label}>
                    <div style={{
                      fontSize: 10, fontWeight: 700, color: cat.color,
                      fontFamily: 'var(--font-mono)', letterSpacing: '.1em',
                      textTransform: 'uppercase', marginBottom: 8,
                    }}>{cat.label}</div>
                    {cat.items.map((item, i) => (
                      <div key={i} style={{
                        fontSize: 12, color: 'var(--muted)', lineHeight: 1.6,
                        marginBottom: 6, paddingLeft: 10,
                        borderLeft: `2px solid ${cat.color}40`,
                      }}>{item}</div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </section>

      <Divider />

      {/* ── Misconceptions ────────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="myth">
        <SectionTag text="// Misconceptions" />
        <SectionTitle>Five Misconceptions About Data Categories</SectionTitle>

        {[
          {
            wrong: '"A CSV file with a header row is structured data, the same way a database table is"',
            right: 'Part 02\'s CSV trap section is direct about this: a CSV\'s "structure" is a visual convention, not an enforced contract — nothing stops a wrong column count, a text value in a numeric field, or an ambiguous empty cell. This lesson\'s Error Library shows the exact failure this produces (ValueError converting a vendor\'s "N/A" to a float).',
          },
          {
            wrong: '"If a JSON field was present in the last 10,000 records, it\'s safe to access it directly"',
            right: 'Check the source contract. For optional fields, membership tests or a sentinel can distinguish an absent key from an explicit null; required fields may appropriately raise an error.',
          },
          {
            wrong: '"Deeply flattening every nested JSON field into its own column is always the more analyst-friendly choice"',
            right: 'Part 03\'s flattening section and Interview Prep Q5 both argue the opposite for fields that are rarely queried or whose source schema changes often — flattening those adds schema clutter and ongoing maintenance for a field nobody asks for, while keeping it as a JSON column stays resilient and is still queryable when someone does need it.',
          },
          {
            wrong: '"Unstructured data can\'t really be analyzed until someone builds a custom ML pipeline for it"',
            right: 'Part 04\'s three responsibilities show real value exists before any ML model runs — metadata extraction alone (file size, duration, page count, associated entity IDs) is fully structured and immediately useful for filtering and capacity planning, independent of whether sentiment or OCR processing ever gets built.',
          },
          {
            wrong: '"Storing semi-structured data in a data warehouse\'s JSON/VARIANT column is basically the same as flattening it into columns"',
            right: 'Nested values and flattened columns have different query and modeling trade-offs. Indexing and pruning depend on the specific engine, data, and query; measure them rather than assuming.',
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
        <SectionTitle>Designing a Pipeline That Handles All Three Types at Once</SectionTitle>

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
            Fictional scenario — Insurance Tech Startup · New Data Pipeline Task
          </div>

          <Para>
            Your manager gives you a task: &ldquo;Build a pipeline that ingests all data
            from our new claim processing workflow and makes it available for
            analysis. The workflow generates a claim record in PostgreSQL, a
            JSON event payload from the mobile app, and a scanned PDF of the
            supporting document.&rdquo;
          </Para>

          <Para>
            One business process, three data types. Here is how you approach it.
          </Para>

          <Para>
            <strong>Step 1 — Classify each source:</strong> The PostgreSQL claim
            record is structured — fixed schema, enforced types, reliable. The
            JSON event from the app is semi-structured and may vary across app
            versions. The scanned PDF contains image content; OCR may help extract
            text, but results require validation.
          </Para>

          <Para>
            <strong>Step 2 — Design separate ingestion paths for each type:</strong>
            The PostgreSQL record goes through standard incremental SQL extraction
            into the Bronze layer as Parquet. The JSON event goes through a
            Kafka consumer that reads the event stream and lands raw JSON files in
            the Bronze layer. The PDF goes through an S3 PUT event trigger that
            fires an OCR pipeline when a new document is uploaded.
          </Para>

          <Para>
            <strong>Step 3 — Design converging transformation:</strong> In the
            Silver layer, all three inputs transform into structured tables.
            The PostgreSQL data cleans directly into a claims_silver table.
            The JSON event is flattened — claim_id, device_type, app_version,
            GPS coordinates, timestamp — into a claim_events_silver table.
            The OCR output proposes fields such as document_type and issue_date,
            with extraction version and confidence or review status where available.
            OCR alone does not verify a document.
          </Para>

          <Para>
            <strong>Step 4 — Join in Gold:</strong> A single Gold table joins
            summaries of events and documents to claims at a defined grain.
            Check cardinality before joining: multiple events and documents per claim
            can multiply rows. Keep document references protected by access controls;
            an object URL alone does not authorize an auditor.
          </Para>

          <Para>
            <strong>The lesson:</strong> A data engineer who only knows one data
            type is blocked at step one. A data engineer who understands all
            three can design the architecture, identify the tools needed for
            each path, and deliver a unified output that hides the complexity
            from the analyst who just sees a clean SQL table.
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
            q: 'Q1. What is the difference between structured and semi-structured data? Give an example of each.',
            a: `A PostgreSQL orders table is a structured example: it has defined columns, types, and constraints. A JSON event with nested, optional fields is a semi-structured example. JSON syntax alone does not guarantee that the event meets its business contract.

The distinction is descriptive, not absolute: a JSON schema may be enforced, and a relational table can include JSON columns. Inspect the actual source and validation rules.`,
          },
          {
            q: 'Q2. You receive a JSON file from a vendor where some records have a nested address object and some records have the address fields at the top level. How do you handle this?',
            a: `This is a schema inconsistency problem — two different record layouts in the same dataset — and it needs to be handled explicitly at the ingestion or transformation stage rather than assumed away.

My first step is to measure each format, check whether both are present or disagree, and confirm their meaning with the vendor. A minority format alone does not establish its cause.

I would validate that address is an object when present, preserve the difference between missing and null, and define an explicit precedence rule. Flag conflicting non-null cities and invalid types rather than silently selecting one. The runnable workshop below demonstrates missing versus null; SQL JSON functions differ between engines.

Long term, I document this dual-format handling and include it in the data contract with the vendor, requesting they standardise to one format. The normalisation logic becomes a maintenance liability if it persists indefinitely.`,
          },
          {
            q: 'Q3. How would you approach building a pipeline to process customer reviews (free text) and make the sentiment available for analysis?',
            a: `This is an unstructured-to-structured pipeline — raw text as input, structured sentiment scores as output. I would design it in three stages.

Stage one is ingestion and storage. Customer reviews come from the product database as raw text strings. I ingest them into the Bronze layer as-is, along with the structured metadata I already have: review_id, product_id, customer_id, rating (1–5 stars), timestamp, and language. The raw text is stored alongside its structured context.

Stage two is processing. I build a processing pipeline that reads unreviewed records from Bronze, runs them through a sentiment model — either a pre-trained model like a fine-tuned BERT variant for product reviews, or the OpenAI API for simpler use cases — and produces structured output per review: sentiment_label (positive/neutral/negative), sentiment_score (0–1 continuous), primary_topic (delivery/product_quality/customer_service/pricing extracted by topic modelling), and language_detected.

Stage three is storage in Silver and Gold. Join model output to review metadata at a defined grain, then aggregate by product and time. Compare labeled examples across relevant languages and segments; correlation with star ratings alone does not validate model quality.

The key engineering decisions are: how to handle the processing cost (run in batch nightly rather than in real-time unless live monitoring is needed), how to version the model so re-processing with a new model is possible, and how to handle multilingual reviews (Spanish, Mandarin, Vietnamese alongside English) which may require different model versions.`,
          },
          {
            q: 'Q4. A new column is added to a source database table without notifying the data team. How does this break your pipeline and how do you prevent it?',
            a: `The impact of an unannounced schema change depends entirely on how the ingestion was designed.

SELECT * may expose the new column to the extractor, but serializers, destination schemas, and downstream consumers may reject or ignore it. Parquet files have schemas; storage on S3 does not eliminate compatibility checks.

An explicit column list will not extract the new column until updated. That can be intentional: not every source column belongs in the agreed dataset.

If the ingestion writes to a strict destination schema (a relational database with defined columns) and the source schema does not match the destination, the pipeline either fails with a column mismatch error or succeeds but drops the new column depending on the tool configuration.

Prevention requires two mechanisms. First, schema comparison monitoring: on each pipeline run, compare the source schema against the last known schema and alert when they differ. This can be as simple as storing the column list from the previous run and comparing it to the current run. Tools like Great Expectations support schema validation natively.

Second, a data contract with the source team: any schema change to a table that data engineering ingests must be communicated and reviewed before deployment. This is a process control, not a technical one, but it is the most effective prevention because it catches changes before they reach production.`,
          },
          {
            q: 'Q5. What is JSON flattening and when would you choose NOT to flatten a nested JSON field?',
            a: `JSON flattening is the process of converting a hierarchical nested JSON structure into a flat relational table structure — extracting nested fields into their own columns so analysts can query them with simple SQL without using JSON functions.

For example, a customer.address.city nested field gets flattened into a top-level city column. An items array containing multiple items gets exploded into multiple rows — one per item — joined to the parent order via order_id. The result is a structure that looks like a traditional relational table and can be queried with basic SQL.

I would choose not to flatten in four situations.

First, when the nested structure is deeply hierarchical and rarely queried. If a JSON payload contains a nested configuration object accessed only by one report per quarter, flattening it into 30 columns that are mostly NULL adds schema clutter without proportionate analytical value. Keep it as a JSON column, accessible to those who need it via JSON functions.

Second, when the schema changes frequently. If a vendor changes their JSON structure every few weeks, maintaining a flattening transformation that tracks every change is expensive. Storing as JSON and letting analysts access fields they need with JSON_EXTRACT is more resilient.

Third, when the array explosion multiplies rows in a way that distorts aggregations. If an order has 20 items and you explode into item rows, any aggregation at the order level requires de-duplication or GROUP BY. Keeping the items array as a JSON column and using UNNEST only when needed prevents this distortion in the main orders table.

Fourth, when downstream consumers need the original nested shape. Retaining it can aid inspection and replay, provided access and retention controls are appropriate.`,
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
            q: 'Trusting a vendor CSV\'s header row and column count without validating the actual rows',
            a: 'Part 02\'s CSV trap section shows the full range of what "looks structured" hides — wrong column counts, text where numbers are expected, ambiguous nulls, unquoted delimiters inside a field. This lesson\'s Error Library shows the concrete failure: a "N/A" null indicator crashing a float conversion nobody expected to fail.',
          },
          {
            q: 'Treating optional, null, and invalid JSON fields as the same case',
            a: 'Use direct access for fields required by the contract, and membership tests or a sentinel when missing and null have different meanings. Validate nested types before traversing them.',
          },
          {
            q: 'Joining a semi-structured document store to a fact table without checking cardinality first',
            a: 'This lesson\'s Error Library documents exactly this: joining orders to a product catalogue stored as one document per variant (not one per SKU) triples the row count silently, because nothing enforced that each product_id maps to exactly one catalogue row.',
          },
          {
            q: 'Assuming OCR output is reliable text without checking a confidence score',
            a: 'This lesson\'s Error Library shows garbled OCR output from a low-resolution or skewed scan being stored as if it were trustworthy data. Image pre-processing (deskew, contrast, upscaling) plus logging the confidence score alongside the extracted text is what lets downstream consumers know when to distrust a result.',
          },
          {
            q: 'Storing unstructured data with no metadata extraction, planning to "deal with it later" once an ML pipeline exists',
            a: 'Part 04\'s three responsibilities are sequential for a reason — file size, format, duration, and associated entity IDs are all extractable immediately and are useful for filtering and capacity planning long before any sentiment or OCR model gets built. Skipping this step means reprocessing the entire raw archive just to answer "how much of this do we even have."',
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
            error: `KeyError: 'promo_code' — when processing JSON events from the mobile app`,
            cause: 'The code accesses a JSON field with direct key syntax: event["promo_code"]. This works for events where the key exists but raises a KeyError for events where promo_code was never included in the payload — because the order had no promo applied. Semi-structured data allows optional fields; direct key access assumes all fields are always present.',
            fix: 'Check the contract. If promo_code is optional, use membership tests to distinguish missing from explicit null when needed. For nested fields, verify each parent has the expected type; .get("customer", {}) does not handle an explicitly null customer. Fail or quarantine invalid required fields.',
          },
          {
            error: `PySpark AnalysisException: cannot resolve 'items' given input columns — after exploding a JSON array`,
            cause: 'The column name used in the explode() call does not match the actual field name in the JSON schema after parsing. This happens when JSON keys use camelCase (orderItems) but the code expects snake_case (order_items), or when the JSON structure was nested differently than expected and the array is inside another object.',
            fix: 'Print the schema of the parsed DataFrame before writing transformation code: df.printSchema(). This shows the exact field names and nesting as Spark sees them. Match your column references exactly to this schema. If the schema varies between records, use schema inference with a sample of records and validate the result before processing the full dataset.',
          },
          {
            error: `ValueError: could not convert string to float: 'N/A' — when processing a CSV from a vendor`,
            cause: 'The vendor uses "N/A" to represent a missing amount, but the conversion expects a number. CSV has no universal null representation.',
            fix: `Agree on the vendor's null tokens and configure the parser accordingly. Validate the resulting values and reject unexpected tokens; for currency, use an appropriate decimal type instead of assuming binary float is exact.`,
          },
          {
            error: `Pipeline produces 3× more rows than expected after joining orders to product_catalogue`,
            cause: 'The product catalogue is stored as a JSON document store (MongoDB) where each product has multiple variant documents — size S, M, L of the same SKU each have their own document. When joined to orders on product_id, each order row matches three catalogue rows, tripling the output. This is a fan-out join caused by not understanding the cardinality of the semi-structured source.',
            fix: 'Always check the cardinality of your join keys before writing a JOIN in a pipeline. Run SELECT product_id, COUNT(*) FROM product_catalogue GROUP BY product_id HAVING COUNT(*) > 1 to identify multi-row keys. For this case: pre-aggregate the catalogue to one row per product_id (selecting the active or default variant) before joining to orders. Or join on a more specific key (product_id + variant_id) if that data is available in the orders table.',
          },
          {
            error: `OCR pipeline extracts garbled text from scanned PDFs — characters appear as symbols or wrong letters`,
            cause: 'Possible causes include low effective image resolution, skew, poor contrast, or fonts outside the OCR model’s training. Investigate the actual image and extraction output before choosing a remedy.',
            fix: 'Evaluate deskewing or contrast adjustments on representative samples. Upscaling or changing DPI metadata cannot recreate missing detail. Record model version and confidence where available, validate important fields, and route uncertain results to human review.',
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
            }}>
              {item.error}
            </div>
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

      <DEWorkshop title="Flatten an order without multiplying its revenue"
        objective="Separate a document's structure from its validation contract and preserve grain when expanding nested arrays."
        prerequisites="Data fundamentals; basic Python dictionaries and lists, or follow the printed example before the Python track.">
        <p>An order document contains a customer object, an item array and a total. Flattening it into one row per item repeats the order-level total. Summing that repeated total would overstate revenue. First name the grain of each output: one row per order in orders, and one row per order line in order_items.</p>
        <WorkshopCode language="python" expectedOutput={"orders=[(7, 900)]\nitems=[(7, 1, 'A', 2), (7, 2, 'B', 1)]\norder revenue=900"}>{`order = {"order_id": 7, "total_minor": 900,
         "items": [{"sku": "A", "qty": 2}, {"sku": "B", "qty": 1}]}
orders = [(order["order_id"], order["total_minor"])]
items = [(order["order_id"], line, item["sku"], item["qty"])
         for line, item in enumerate(order["items"], start=1)]
print(f"orders={orders}")
print(f"items={items}")
print(f"order revenue={sum(row[1] for row in orders)}")`}</WorkshopCode>
        <p>The example keeps the order identifier as a relationship key. In production prefer a stable source line ID; array positions can change when an order is edited. Validate required fields, types and acceptable values before publishing. JSON syntax alone does not enforce an order contract, but JSON Schema or application validation can.</p>
        <h3>Worked example: missing is not null</h3>
        <p>Run this self-contained example. A membership test separates an absent key from an explicit null; an empty string remains a value to validate against the contract.</p>
        <WorkshopCode language="python" expectedOutput={`missing
null
value: ''`}>{`events = [{}, {"promo_code": None}, {"promo_code": ""}]
for event in events:
    if "promo_code" not in event:
        print("missing")
    elif event["promo_code"] is None:
        print("null")
    else:
        print(f"value: {event['promo_code']!r}")`}</WorkshopCode>
        <h3>Practice: handle empty, missing and malformed arrays</h3>
        <p>Decide what to do with an empty items array, a missing items field and items set to the string “unknown.” Are these three cases equivalent? State whether an order is retained or quarantined in each case.</p>
        <WorkshopAnswer>
          <p>An empty array can represent a valid zero-item state if the business contract allows it: retain the order and publish no item rows. A missing field may mean an older schema version; handle it according to that version's contract. A string in place of the expected array is a type violation and should be quarantined with a reason. Do not quietly convert all three to an empty list.</p>
          <p>For images and PDFs, retain object references, checksums, extraction version and confidence alongside extracted fields. OCR text is an interpretation, not proof that the original document contained an accurate fact.</p>
        </WorkshopAnswer>
        <p>References: <a href="https://docs.python.org/3/library/json.html">Python JSON parsing</a>, <a href="https://docs.python.org/3/library/xml.etree.elementtree.html#parsing-xml-with-namespaces">Python XML namespaces</a>, <a href="https://www.postgresql.org/docs/current/datatype-datetime.html">PostgreSQL date/time types</a>, and <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.CoreComponents.html">DynamoDB items and attributes</a>. Follow <a href="/learn/data-engineering/data-modelling">data modeling</a> for parent/child grain and relationships.</p>
      </DEWorkshop>

      <KeyTakeaways items={[
        'Structured, semi-structured, and unstructured describe useful aspects of data; one source can contain more than one category.',
        'Validate formats, schema contracts, null semantics, and business rules. A CSV header or JSON syntax alone does not prove a record is valid.',
        'JSON may distinguish a missing key, explicit null, and an empty value. Preserve those distinctions when the contract requires them.',
        'When expanding nested arrays, define the output grain and check join cardinality to avoid inflated aggregates.',
        'Choose storage and transformations based on workload, platform capabilities, privacy, and cost rather than assigning each category to one product.',
        'Track schema and format changes, preserve appropriate source evidence, and test downstream compatibility.',
      ]} />


      {/* ── Next Module CTA ──────────────────────────────────────────────── */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '24px', marginTop: 40 }}>
        <p style={{ fontSize: 10, color: 'var(--muted)', letterSpacing: '.12em', textTransform: 'uppercase', fontFamily: 'var(--font-mono)', fontWeight: 700, margin: '0 0 10px' }}>
          What comes next
        </p>
        <p style={{ fontSize: 15, color: 'var(--text)', lineHeight: 1.85, margin: '0 0 20px' }}>
          Lesson 08 covers every major data format — not just what each one is, but what it costs in storage and compute, and what breaks when you choose the wrong format for your workload.
        </p>
        <Link href="/learn/data-engineering/data-formats" style={{ background: '#00e676', color: '#000', padding: '11px 24px', borderRadius: 7, fontWeight: 700, fontSize: 13, textDecoration: 'none', display: 'inline-block' }}>
          Lesson 08 → Data Formats — CSV, JSON, Parquet, Avro, ORC
        </Link>
      </div>
    </LearnLayout>
  )
}
