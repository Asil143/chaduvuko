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
          Walk into any data engineering interview and say "I can handle all types of
          data" — be prepared to explain how you would handle it. Different kinds of
          data can call for different parsing, validation, transformation, and storage
          approaches. Confusing their contracts can cause silent bugs. A poor storage
          choice can create performance, cost, or maintenance problems, though the
          appropriate remedy depends on the system and workload.
        </Para>

        <Para>
          Structured, semi-structured and unstructured are useful descriptions, not
          exclusive rules that determine the tools to use. A single source can contain
          several kinds of structure: an email has headers, free text and attachments;
          a database row can contain a JSON document. Examine the actual contract,
          access pattern and consumers before choosing an ingestion approach.
        </Para>

        <HighlightBox>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 20 }}>
            {[
              {
                type: 'Structured',
                color: '#00e676',
                oneline: 'Data organized according to a defined model, often in rows and columns; enforcement depends on the system.',
                examples: 'PostgreSQL tables, CSV files, Excel sheets, Parquet, ORC',
                pct: 'Validate column types and constraints',
              },
              {
                type: 'Semi-Structured',
                color: '#7b61ff',
                oneline: 'Data with explicit organization, often nested or variable across records; contracts may also be enforced.',
                examples: 'JSON, XML, Avro, log files',
                pct: 'Validate nested structure and schema versions',
              },
              {
                type: 'Unstructured',
                color: '#f97316',
                oneline: 'Content without a fixed tabular model for its meaning; files and associated metadata may still have structure.',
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
          <strong>Evidence note:</strong> The familiar 20%/80% figures for enterprise
          data and analysis have no supporting dataset in this lesson. The proportions
          depend on what is counted, where and when. Structured, semi-structured and
          unstructured content can all be valuable, and many tasks can analyze text or
          metadata without specialized ML models.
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
          Structured data follows a defined organization, such as a relational table
          with named columns and types. Constraints and their enforcement vary by
          system; a CSV can be tabular even when no reader has validated its types.
          A stable model helps querying and validation, but a pipeline still needs a
          plan for missing values, invalid records and changes over time.
        </Para>

        <SubSubTitle>What makes it &ldquo;structured&rdquo;</SubSubTitle>

        <Para>
          In the following database example, the table definition describes the
          expected columns before you read a row. A relational orders table has columns
          named <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>order_id</code>, <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>customer_id</code>, <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>order_amount</code>,
          and <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>created_at</code>. The example below also includes restaurant and status columns. <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>order_id</code> is
          always an integer. <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>order_amount</code> is always a decimal. <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>created_at</code> is always
          a timestamp. The database enforces its declared types and constraints;
          additional business rules need their own checks.
        </Para>

        <CodeBox label="Structured data — a relational table with strict schema">{`Table: orders (PostgreSQL)

Schema (the contract):
  order_id      BIGINT       NOT NULL PRIMARY KEY
  customer_id   BIGINT       NOT NULL
  restaurant_id INTEGER      NOT NULL
  order_amount  DECIMAL(10,2) NOT NULL
  status        VARCHAR(20)  NOT NULL CHECK (status IN ('placed','confirmed','delivered','cancelled'))
  created_at    TIMESTAMP    NOT NULL DEFAULT NOW()

Row 1: [9284751, 4201938, 7823, 380.00, 'delivered', '2026-03-17 20:14:32']
Row 2: [9284752, 1092847, 2341, 220.00, 'cancelled', '2026-03-17 20:15:01']
Row 3: [9284753, 8374621, 7823, 540.00, 'confirmed', '2026-03-17 20:15:12']

Properties:
  ✓ Every row has exactly the same columns
  ✓ Each column has a fixed data type enforced by the database
  ✓ Invalid data is REJECTED — try inserting order_amount='abc' and it fails
  ✓ NOT NULL constraints reject missing required values in this table
  ✓ CHECK constraints enforce business rules (valid status values)

The schema helps validation and query planning. Query performance
still depends on the engine, layout, indexes, data and workload.`}</CodeBox>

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
            detail: `When a developer adds a column, the effect depends on the query, connector, destination and schema configuration. A full load or SELECT * does not guarantee that the destination accepts or retains the new field. An explicit column list can omit it until updated. Compare the source and expected schemas, alert on changes, and test the actual connector and destination behavior.`,
          },
          {
            demand: 'Type fidelity',
            detail: `Preserve the precision and meaning required by the destination. Loading a fixed-precision DECIMAL amount into binary FLOAT can introduce rounding error; check currency and rounding rules. Preserve the instant represented by a timestamp and document the timezone used for display. PostgreSQL timestamptz stores an instant, not the original named timezone; preserve that separately if needed. Test each conversion.`,
          },
          {
            demand: 'NULL semantics',
            detail: `SQL NULL represents a missing or unknown value; it is not the same as zero or an empty string. CSV has no universal null representation: an exporter may write an empty field or a configured marker, and a loader may interpret it differently. Test comparisons, aggregations and round-trip behavior with your actual export and import settings.`,
          },
          {
            demand: 'Incremental extraction',
            detail: `Operational databases can be under active transactional load. Full extraction may be reasonable for small datasets but can become expensive as data grows. Incremental extraction requires a reliable change indicator and careful handling of ties, late updates and deletes; a growing ID alone may miss updates to existing rows. CDC is one possible approach when supported, not the only option. Evaluate source capabilities, snapshot consistency and recovery.`,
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

  Header row missing entirely:
    9284758,4201938,540.00,confirmed   ← data row or headers?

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
          Semi-structured data has organization such as named fields, hierarchy or
          tags, but records need not share one flat relational shape. JSON and XML
          contain structural markers; Avro uses a schema to interpret encoded data.
          Applications, JSON Schema, XML schemas or registries can enforce contracts.
          The representation alone does not tell you what validation actually ran.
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
          The complexity: where source contracts permit change, or validation is absent,
          the structure can change. A field that was always present in past records
          can be absent in new ones. A field that was always a string becomes an array.
          A new nested object appears. Depending on source validation and consumer
          behavior, a change may be rejected, cause an error, or affect downstream
          results silently.
        </Para>

        <SubTitle>JSON — the dominant semi-structured format</SubTitle>

        <Para>
          JSON (JavaScript Object Notation) is a common data format. Many APIs return
          JSON; others use XML or binary representations.
          Streams may use Avro or Protobuf, and NoSQL includes models beyond documents.
          Learn the actual format and validation contract for each source.
        </Para>

        <SubSubTitle>A fictional order in an API-style representation</SubSubTitle>

        <CodeBox label="A single DoorDash-style order as JSON">{`{
  "order_id": 9284751,
  "created_at": "2026-03-17T20:14:32-07:00",
  "customer": {
    "id": 4201938,
    "name": "Sarah Chen",
    "phone": "+1-206-555-0142",
    "address": {
      "unit": "4B",
      "building": "Skyline Lofts",
      "area": "Capitol Hill",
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
   order.get('promo_code') returns None for both missing and null;
   use 'promo_code' in order when the distinction matters.

4. NULLABILITY — actual_time_mins might be null for orders
   still in progress. A contract may explicitly allow both
   an integer and null; validate unexpected types separately.

5. TIMESTAMP FORMAT — "2026-03-17T20:14:32-07:00"
   is ISO 8601 with timezone. Some records might have
   "2026-03-17 20:14:32" (no timezone). Parse explicitly.`}</CodeBox>

        <SubTitle>The flattening problem — from nested JSON to flat tables</SubTitle>

        <Para>
          JSON is hierarchical. Relational systems may also support nested values or
          child tables. Extracting nested values into columns and expanding arrays into
          related rows is often called <strong>flattening</strong>; database normalization
          is a related but distinct modeling concept. Choose the output grain deliberately.
        </Para>

        <CodeBox label="Flattening the nested JSON order into four relational tables">{`Table: orders (one row per order)
  order_id | created_at                | customer_id | restaurant_id | total_amount | payment_method | promo_code
  9284751  | 2026-03-17T20:14:32-07:00 | 4201938     | 7823          | 27.99        | card           | NULL

Table: order_items (one row per item — EXPLODED from items array)
  order_id | item_id | item_name      | quantity | unit_price | customisations
  9284751  | MI-001  | Butter Chicken | 1        | 18.99      | extra gravy
  9284751  | MI-002  | Garlic Naan    | 2        | 4.50       | (empty)

Table: customers (one row per customer — EXTRACTED from nested customer object)
  customer_id | name        | phone           | city    | zip_code | lat      | lng
  4201938     | Sarah Chen  | +1-206-555-0142 | Seattle | 98122    | 47.6231  | -122.3141

Table: deliveries (one row per delivery)
  order_id | agent_id | estimated_mins | actual_mins
  9284751  | 83921    | 35             | 42`}</CodeBox>

        <Output>{`Key decision: how deep to flatten?
Deep flatten:    extract nested fields into dedicated columns
  → Can simplify queries; transformations need schema-change handling
Shallow flatten: keep some nesting as a JSON column in the warehouse
  → More resilient to schema changes, but requires JSON functions to query

A hybrid is also possible: flatten fields needed by consumers and
keep other nested values as JSON where the platform supports it.
Preserve the timestamp offset, or explicitly convert to an agreed
timezone; do not silently drop it during transformation.
Avoid summing an order total after joining it to multiple item rows.`}</Output>

        <SubTitle>XML — the older semi-structured format</SubTitle>

        <Para>
          XML (Extensible Markup Language) predates JSON and can be more verbose; actual
          size depends on representation and compression. XML remains relevant in many
          enterprise, government, healthcare and financial exchanges. HL7 FHIR supports
          XML and JSON; other standards and integrations may use different formats.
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
  Prefixes can differ while namespace URIs identify the same vocabulary.
  Parse namespace-aware; stripping namespaces can conflate distinct names.
→ Attributes vs elements: both <amount>380</amount> and
  <payment amount="380"/> are valid XML for the same data — your parser
  handles whichever representation the applicable contract permits.
→ CDATA sections: text content that may contain special characters is
  wrapped in <![CDATA[...]]>; an XML parser normally exposes its text.
→ For large files, assess memory and consider a streaming parser such
  as SAX. Limits depend on resources, not a universal file-size cutoff.
→ For untrusted XML, apply parser-specific security guidance and limits
  on entities, external resources and input size.`}</Output>

        <SubTitle>Log files — semi-structured but barely</SubTitle>

        <Para>
          Application logs vary: some follow a documented schema, while others mix
          timestamps, severity and free-text messages inconsistently. Some events
          span multiple lines. Parsing difficulty depends on the producer and format.
        </Para>

        <CodeBox label="Log file — semi-structured but requiring careful parsing">{`Raw application log (what you receive):
2026-03-17 20:14:32.847 INFO  [OrderService] Order 9284751 placed by customer 4201938
2026-03-17 20:14:33.012 INFO  [PaymentService] Payment captured: $27.99 via card
2026-03-17 20:14:33.241 DEBUG [RestaurantService] Notifying restaurant 7823
2026-03-17 20:15:02.119 WARN  [OrderService] Delivery estimate exceeding threshold: order 9284751
2026-03-17 20:16:41.003 ERROR [PaymentService] Refund failed for order 9284754: timeout after 3s

Parsing this requires: regex to extract timestamp/level/service/message,
further parsing of the message field for IDs and values, handling
multi-line stack traces, encoding variations, and log rotation.

Structured JSON log (one possible application format):
  {"timestamp":"2026-03-17T20:14:32.847Z","level":"INFO",
   "service":"OrderService","event":"order_placed",
   "order_id":9284751,"customer_id":4201938}

Structured JSON logging can simplify extraction of known fields.
Free-text messages, malformed records and legacy logs may still
require parsing. Avoid logging sensitive values unnecessarily.`}</CodeBox>
        <CodeBox label="Example pattern for the single-line log format above">{`^(\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2}\\.\\d{3})\\s+
(INFO|DEBUG|WARN|ERROR)\\s+\\[([^\\]]+)\\]\\s+(.+)$

The groups represent timestamp, level, service and message.
Join the pattern lines when using it as one regular expression.
This only matches the illustrated format: test actual logs and
handle multiline stack traces, encoding and rotation separately.
Do not assume the message text follows a stable schema.`}</CodeBox>

        <SubTitle>What semi-structured data demands from your pipeline</SubTitle>

        {[
          {
            demand: 'Schema inference and evolution',
            detail: 'Semi-structured records may be validated against an explicit schema. Detect and review additions and type changes rather than assuming all should pass automatically. Inference and autodetection can help explore data, but samples can miss rare fields; validate inferred schemas and handle incompatible versions according to the agreed contract.',
          },
          {
            demand: 'Explosion of arrays',
            detail: 'When a JSON document contains an array (like the items array in an order), you often need one database row per array element, not one row per document. This explosion is done with UNNEST (SQL), explode() (PySpark), or equivalent functions. Always check whether the explosion is appropriate for the use case — sometimes you want to keep arrays as a JSON column rather than exploding into many rows.',
          },
          {
            demand: 'Handling missing fields gracefully',
            detail: 'A JSON key can be absent, explicitly null, empty, or contain the wrong type. These states can mean different things. Python dict.get() returns the same default for a missing key and does not replace an explicitly present None; test membership and types where the distinction matters. SQL behavior and JSON null handling differ by engine.',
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
          Unstructured data usually means content whose meaning is not organized into a
          predefined tabular model: an image, audio waveform, customer review or PDF.
          These files still have formats and may contain structured metadata. Search,
          parsing, statistics and ML can each be useful depending on the question.
          Its share varies by workload; no universal percentage is needed.
        </Para>

        <Para>
          Organizations have long analyzed text, documents and media using many methods.
          Examples of extracted signals include review sentiment, topics in transaction
          descriptions, product categories in images and call-recording transcripts.
          Whether these methods fit depends on data rights, quality, cost and the task.
        </Para>

        <SubTitle>Types of unstructured data and where they appear</SubTitle>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12, marginBottom: 28 }}>
          {[
            {
              type: 'Images',
              examples: 'Product photos (Amazon), KYC documents (fintechs), food photos (Uber Eats), satellite imagery (agricultural analytics)',
              pipeline: 'Object storage is one option. Extract metadata (dimensions, format, size). Where appropriate, models can derive categories, detect faces, or perform OCR; evaluate privacy and quality.',
            },
            {
              type: 'Audio and Video',
              examples: 'Customer service call recordings, video KYC sessions, platform content (YouTube, streaming)',
              pipeline: 'Store in a suitable format and location. Extract duration, format and bitrate as metadata. Speech-to-text can produce a transcript, but accuracy varies and needs evaluation.',
            },
            {
              type: 'Free Text',
              examples: 'Customer reviews, support tickets, social media comments, email content, chatbot conversations',
              pipeline: 'Store raw text where permitted. Search, rules, statistics or NLP can extract signals such as sentiment, topic and named entities. Validate derived labels before use.',
            },
            {
              type: 'PDFs and Documents',
              examples: 'Contracts, invoices, bank statements, regulatory filings, research papers',
              pipeline: 'Extract text with PDF parsers (pdfplumber, PyMuPDF). For scanned PDFs, OCR first. Structure extraction identifies tables, headers, and key fields.',
            },
            {
              type: 'Binary Files',
              examples: 'Proprietary formats, CAD files, medical imaging (DICOM), sensor binary streams',
              pipeline: 'Use format-specific parsers and retain permitted raw data. Extract useful metadata such as file size and format version; binary does not automatically mean unstructured.',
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

  Choose stable keys and a consistent naming convention. Date or
  category prefixes may help some access patterns; opaque IDs can
  protect sensitive information and avoid collisions. Object-store
  prefixes are not automatically database partitions.

RESPONSIBILITY 2: Extract Metadata
  Even before ML processing, extract the metadata that IS structured:
  For images:    file_size, format, dimensions, creation_date,
                 source_system, associated_entity_id
  For audio:     file_size, format, duration, sample_rate,
                 call_id, agent_id, customer_id, call_timestamp
  For documents: file_size, page_count, creation_date, author,
                 document_type, associated_case_id

  Extract only fields needed and permitted. Embedded metadata may
  be absent, inaccurate or sensitive; apply access and retention rules.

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
   topics: ["delivery", "packaging"], entities: ["Seattle"],
   urgency: "high", requires_response: true}

Call recording pipeline:
  Audio file → speech-to-text → transcript → NLP → structured output
  {call_id: "CALL-83921", duration_secs: 247,
   transcript: "...", sentiment_overall: "frustrated",
   resolution: "refund_initiated"}

These are illustrative model outputs, not verified facts. Assess
error rates, model version, sensitive-data handling and review needs
before using derived scores to make decisions about people.`}</CodeBox>

        <SubTitle>The data lakehouse for unstructured data</SubTitle>

        <Para>
          Object storage is a common choice for large binary assets. Some warehouses also
          support binary values, managed files or external object access. Choose using
          size, access patterns, extraction and lifecycle controls. The engineer's job includes building
          a metadata layer that makes the unstructured data discoverable and processable
          alongside the structured and semi-structured data.
        </Para>

        <Para>
          One practical pattern stores raw files in object storage and metadata and
          derived signals in tables. Analysts and ML engineers can access either layer
          when the platform and permissions allow it. Keep source references, processing
          versions, lineage and access controls alongside the derived results.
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
                  structured: 'Defined model; enforcement depends on the system',
                  semi: 'Nested or flexible; contracts can still be enforced',
                  unstructured: 'Content lacks a fixed tabular meaning; metadata can be structured',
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
                  semi: 'Object stores, document stores, databases or warehouses',
                  unstructured: 'Object stores, filesystems, databases or supported managed files',
                },
                {
                  dimension: 'Query method',
                  structured: 'SQL',
                  semi: 'SQL with nested-data functions or format-specific tools',
                  unstructured: 'Search, metadata, parsers, SQL functions or ML, depending on platform',
                },
                {
                  dimension: 'Schema change',
                  structured: 'Depends on compatibility and consumers',
                  semi: 'New fields can be accepted, ignored or rejected',
                  unstructured: 'File formats, metadata and extraction contracts can change',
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
                  semi: 'Some warehouses support JSON or nested values directly',
                  unstructured: 'Depends on binary, file and external-access capabilities',
                },
                {
                  dimension: 'Compression',
                  structured: 'Depends on data, encoding, layout and codec',
                  semi: 'Depends on representation and codec; measure the workload',
                  unstructured: 'Format-dependent; already-compressed media may shrink little',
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
          Data category informs, but does not determine, storage choice. Consider access
          patterns, size limits, latency, transaction needs, governance, supported
          formats, cost and operations. Not every system can store every value or file,
          and an unsuitable choice may introduce performance or maintenance problems.
        </Para>

        {[
          {
            storage: 'Relational Databases',
            color: '#00e676',
            best: 'Structured data for operational workloads',
            works: 'Semi-structured data (for example PostgreSQL JSONB), and some binary values',
            avoid: 'Workloads that exceed the chosen system’s size, latency or cost requirements',
            why: 'Relational systems support structured queries and transactions, with capabilities varying by engine. They can also perform analytical scans and store binary data, subject to their workload and limits. Benchmark rather than assuming a universal cutoff.',
          },
          {
            storage: 'Data Warehouses (Snowflake, BigQuery, Redshift)',
            color: '#7b61ff',
            best: 'Analytical workloads over structured and supported nested data',
            works: 'JSON/semi-structured data stored in VARIANT/JSON columns with JSON functions',
            avoid: 'Workloads outside the platform’s supported file, size, performance or cost limits',
            why: 'Many warehouses optimize analytical scans and support semi-structured values. Some also support binary types or access to files; capabilities and costs differ. Benchmark nested queries and review permissions and limits.',
          },
          {
            storage: 'Object Storage (S3, ADLS, GCS)',
            color: '#f97316',
            best: 'All three categories at scale — the universal storage layer',
            works: 'Everything from raw CSV to Parquet to images to audio to video',
            avoid: 'Workloads requiring database-style record updates or latency guarantees the chosen service does not provide',
            why: 'Object storage commonly underlies data lakes and supports many file types, subject to service limits and charges. Compatible engines and table formats such as Delta Lake or Iceberg can add transactional table behavior; object storage alone does not provide a SQL table.',
          },
          {
            storage: 'Document Databases (MongoDB, Firestore, DynamoDB)',
            color: '#facc15',
            best: 'Semi-structured data for operational workloads with flexible schemas',
            works: 'Product catalogues (variable attributes per product), user profiles, CMS content',
            avoid: 'Workloads whose joins, transaction needs, file sizes or analytical demands exceed the selected product’s capabilities',
            why: 'Document-oriented systems support document-like records, often with optional validation. Query and aggregation support varies; some also offer SQL-like interfaces. DynamoDB is a key-value and document database, not simply a JSON document store.',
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
        <SectionTag text="// Part 07 — Real World Examples" />
        <SectionTitle>Explore Three Industry Scenarios and a Published Example</SectionTitle>

        <Para>
          The following Amazon-, Venmo- and Providence-inspired examples are hypothetical
          teaching scenarios, not verified descriptions of those organizations' internal
          systems, vendors, record counts, practices or current operations. The named
          organizations are research leads; the fields and processing steps illustrate
          possible industry workloads, not statements about actual customer data.
        </Para>

        {[
          {
            company: 'Amazon — E-commerce (illustrative)',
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
              'Product images: example image files may be classified for a search workload; storage and volumes are not verified',
              'Customer review text: free-text reviews, NLP models extract sentiment and topic',
              'Seller onboarding documents: PDFs of business licenses, tax ID (EIN) forms — OCR extracts structured fields',
            ],
          },
          {
            company: 'Venmo — Fintech (illustrative)',
            color: '#7b61ff',
            structured: [
              'Transaction table: txn_id, sender_id, receiver_id, amount, type, status, timestamp',
              'Recurring payment mandate table: mandate_id, customer_id, merchant_id, amount_limit, frequency',
              'Settlement table: settlement_id, bank_id, amount, settlement_time, status',
              'Fraud labels: txn_id, is_fraud, fraud_type, reviewed_by, review_timestamp',
            ],
            semi: [
              'Transaction metadata: JSON blob with payment rail details, device fingerprint, session context',
              'Bank API responses: hypothetical JSON responses with schemas that differ across providers',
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
            company: 'Providence Health — Healthcare (illustrative)',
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
        <SubTitle>Published case study: DoorDash event processing</SubTitle>
        <Para>
          In an <a href="https://careersatdoordash.com/blog/building-scalable-real-time-event-processing-with-kafka-and-flink-2/">August 2, 2022 engineering article</a>,
          DoorDash described its Iguazu event-processing architecture. The article explains
          that its events used an envelope with context and schema references; mobile and
          web events arrived as raw JSON and went through schema validation and transformation.
          It also describes a path using Flink to write Parquet to S3 before loading
          Snowflake. This is a dated account of a particular system, not a claim about its
          current implementation or all DoorDash data.
        </Para>
        <TryThis>
          In the published account, identify where JSON is validated, where Parquet appears,
          and why the team described an intermediate S3 layer. Which details would you
          need to verify before designing a similar pipeline today?
        </TryThis>
      </section>

      <Divider />

      {/* ── Misconceptions ────────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="myth">
        <SectionTag text="// Misconceptions" />
        <SectionTitle>Five Misconceptions About Data Categories</SectionTitle>

        {[
          {
            wrong: '"A CSV file with a header row is structured data, the same way a database table is"',
            right: 'CSV is tabular, but the file format alone does not enforce a database-like type contract. A reader must validate column count, types and empty fields. The Error Library illustrates a possible conversion failure for "N/A".',
          },
          {
            wrong: '"If a JSON field was present in the last 10,000 records, it\'s safe to access it directly"',
            right: 'Past records do not establish a contract. Direct access raises KeyError if the key is absent; get() avoids that error but can conflate missing with null. Validate required fields and distinguish states when the contract requires it.',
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
            right: 'The representations expose different interfaces and can have different pruning, storage and maintenance behavior. These details depend on the platform and data; measure representative queries instead of assuming JSON columns cannot be optimized.',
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
            Scenario — Insurance Tech Startup · New Data Pipeline Task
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
            record is structured — defined schema and enforced types, subject to
            its declared constraints and validation. The
            JSON event from the app is semi-structured — structured but
            potentially inconsistent across app versions. The scanned PDF is
            unstructured content; a scanned image may require OCR to extract
            text, while file metadata can be available without OCR.
          </Para>

          <Para>
            <strong>Step 2 — Design separate ingestion paths for each type:</strong>
            The PostgreSQL record goes through standard incremental SQL extraction
            into the Bronze layer as Parquet. The JSON event goes through a
            Kafka consumer that reads the event stream and lands raw JSON files in
            the Bronze layer. In this example, an S3 PUT event triggers an OCR
            pipeline when a new document is uploaded. Account for duplicate or
            delayed notifications and make processing idempotent.
          </Para>

          <Para>
            <strong>Step 3 — Design converging transformation:</strong> In the
            Silver layer, all three inputs transform into structured tables.
            The PostgreSQL data cleans directly into a claims_silver table.
            The JSON event is flattened — claim_id, device_type, app_version,
            GPS coordinates, timestamp — into a claim_events_silver table.
            The OCR output extracts document_type, issue_date, insured_name,
            extracted fields, OCR confidence and processing version into a
            claim_documents_silver table. Extraction does not prove document authenticity;
            verification requires a separately defined process and, where needed, review.
          </Para>

          <Para>
            <strong>Step 4 — Join in Gold:</strong> A single Gold table joins
            the Silver tables on claim_id after selecting or aggregating events and
            documents to the agreed claim-level grain. Joining multiple events and
            documents directly can multiply rows. Keep a controlled object reference
            for authorized auditors; a raw URL does not itself enforce access.
            Protect sensitive data and apply the organization's retention policy.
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
            q: 'Q1. What is the difference between structured and semi-structured data? Give an example of each from a real application.',
            a: `Structured data follows a defined model. A PostgreSQL orders table, for example, defines columns and types and enforces the declared constraints. CSV can also be tabular, but its format alone does not enforce the same types or business rules.

Semi-structured data can represent nested or varying fields. A JSON event payload might include a promo_code in one record and omit it in another. Both may be valid JSON, but an application or JSON Schema contract can require or reject fields independently of syntax.

In a fictional payment application, a transaction table might have typed columns for ID, amount and status alongside JSON metadata for payment details. Both forms can coexist in one system. This is an illustration, not a verified description of Stripe's internal schema.`,
          },
          {
            q: 'Q2. You receive a JSON file from a vendor where some records have a nested address object and some records have the address fields at the top level. How do you handle this?',
            a: `This is a schema inconsistency problem — two different record layouts in the same dataset — and it needs to be handled explicitly at the ingestion or transformation stage rather than assumed away.

My first step is to understand the scope: how many records have each format? If a sample contains 95% in one format and 5% in another, those are sample-specific observations, not proof of a legacy version. I would confirm the intended contract and version history with the vendor.

For transformation, I check whether address is absent, null, an object or an invalid type before accessing its city. I distinguish an absent city from null and an empty string, then apply the agreed fallback policy for the top-level city. A chained record.get('address', {}).get('city') can fail when address is explicitly null or a string; using "or" also treats an empty string as false. See the executable state-checking example in the workshop below.

For a Snowflake VARIANT column, an inspection query can select payload:address.city AS nested_city and payload:city AS flat_city. Snowflake's GET_PATH / colon syntax is not the same as a BigQuery JSON_EXTRACT_SCALAR example. Check missing paths, JSON null and types using the chosen engine's documented behavior before choosing a fallback.

I flag records that violate the contract or cannot be resolved and record why they need investigation instead of silently converting them to a valid-looking value.

Long term, I document this dual-format handling and include it in the data contract with the vendor, requesting they standardise to one format. The normalisation logic becomes a maintenance liability if it persists indefinitely.`,
          },
          {
            q: 'Q3. How would you approach building a pipeline to process customer reviews (free text) and make the sentiment available for analysis?',
            a: `This is an unstructured-to-structured pipeline — raw text as input, structured sentiment scores as output. I would design it in three stages.

Stage one is ingestion and storage. Customer reviews come from the product database as raw text strings. I ingest them into the Bronze layer as-is, along with the structured metadata I already have: review_id, product_id, customer_id, rating (1–5 stars), timestamp, and language. The raw text is stored alongside its structured context.

Stage two is processing. I build a processing pipeline that reads unreviewed records from Bronze, runs them through a sentiment model — either a pre-trained model like a fine-tuned BERT variant for product reviews, or the OpenAI API where an external service is approved — and produces structured output per review: sentiment_label (positive/neutral/negative), sentiment_score (0–1 continuous), primary_topic (delivery/product_quality/customer_service/pricing extracted by topic modelling), and language_detected. The score is a model output, not automatically a calibrated probability. Topic extraction may require a separate model.

Before any external API call, confirm the permitted purpose and data-sharing rights, service terms, approved retention and transfer arrangements, and access controls with the responsible teams. Minimize the payload: avoid sending customer IDs or unnecessary personal information; assess whether text needs redaction. Restrict access and retention in Bronze and downstream outputs as well. If the external service is not approved, do not send the reviews: use an approved alternative or pause processing.

Stage three is storage in Silver and Gold. The structured model output joins with the original structured metadata in the Silver layer: one row per review with all fields, subject to access and retention rules. In the Gold layer, I aggregate: daily sentiment scores per product category, weekly trending topics, sentiment correlation with star rating as a diagnostic, and alert thresholds for sudden sentiment drops on a product. Evaluate against a representative human-labeled set, including languages and relevant error cases; star ratings alone are not ground truth.

The key engineering decisions are: how to handle the processing cost (run in batch nightly rather than in real-time unless live monitoring is needed), how to version the model so re-processing with a new model is possible, and how to handle multilingual reviews (Spanish, Mandarin, Vietnamese alongside English) which may require different model versions.`,
          },
          {
            q: 'Q4. A new column is added to a source database table without notifying the data team. How does this break your pipeline and how do you prevent it?',
            a: `The impact of an unannounced schema change depends entirely on how the ingestion was designed.

If the ingestion uses SELECT * to read all columns, whether a new column arrives and remains usable depends on the connector, serialization, destination schema and consumer. Parquet files have schemas; changing them can require compatible readers or explicit schema handling. A VARIANT column can hold different structures, but ingestion and consumers still need validation. Test this path rather than assuming it is automatically safe.

If the ingestion uses an explicit column list — SELECT order_id, customer_id, amount, status FROM orders — the new column is not selected unless the query or mapping changes. That may be intentional; monitoring helps determine whether a required field is missing.

If the ingestion writes to a strict destination schema (a relational database with defined columns) and the source schema does not match the destination, the pipeline either fails with a column mismatch error or succeeds but drops the new column depending on the tool configuration.

Prevention requires two mechanisms. First, schema comparison monitoring: on each pipeline run, compare the source schema against the last known schema and alert when they differ. This can be as simple as storing the column list from the previous run and comparing it to the current run. Tools like Great Expectations support schema validation natively.

Second, agree on a data contract and a change-review process with the source team. Combine those process controls with compatibility testing, monitoring, rollout and recovery; no process guarantees that every change will be caught before production.`,
          },
          {
            q: 'Q5. What is JSON flattening and when would you choose NOT to flatten a nested JSON field?',
            a: `JSON flattening is the process of converting a hierarchical nested JSON structure into a flat relational table structure — extracting nested fields into their own columns so analysts can query them with simple SQL without using JSON functions.

For example, a customer.address.city nested field gets flattened into a top-level city column. An items array containing multiple items gets exploded into multiple rows — one per item — joined to the parent order via order_id. The result is a structure that looks like a traditional relational table and can be queried with basic SQL.

I would choose not to flatten in four situations.

First, when the nested structure is deeply hierarchical and rarely queried. If a JSON payload contains a nested configuration object accessed only by one report per quarter, flattening it into 30 columns that are mostly NULL adds schema clutter without proportionate analytical value. Keep it as a JSON column, accessible to those who need it via JSON functions.

Second, when the schema changes frequently. If a vendor changes their JSON structure every few weeks, maintaining a flattening transformation that tracks every change can be expensive. Preserving JSON can defer some changes, but consumers still need to handle changing paths and types; the extraction function depends on the SQL engine.

Third, when the array explosion multiplies rows in a way that distorts aggregations. If an order has 20 items and you explode into item rows, sum order totals from the parent table or first reduce the joined data to one row per order using an appropriate key. GROUP BY alone does not repair an already-multiplied sum. Keeping the items array as a JSON column and using UNNEST only when needed can avoid this distortion in the main orders table.

Fourth, consider storage and query costs as part of the choice. Text JSON can repeat keys, but compression, internal representations and query behavior vary by platform. Retaining nested JSON is not automatically cheaper than flattening it: benchmark representative data, storage and queries before deciding.`,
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
            q: 'Using direct key access (dict[\'field\']) on JSON instead of .get() with a default',
            a: 'An optional field that is absent raises KeyError with direct access. Use membership tests and get() as appropriate, but validate intermediate types and keep missing distinct from null when the contract requires it.',
          },
          {
            q: 'Joining a semi-structured document store to a fact table without checking cardinality first',
            a: 'This lesson\'s Error Library documents exactly this: joining orders to a product catalogue stored as one document per variant (not one per SKU) triples the row count silently, because nothing enforced that each product_id maps to exactly one catalogue row.',
          },
          {
            q: 'Assuming OCR output is reliable text without assessing extraction quality',
            a: 'This lesson\'s Error Library shows garbled OCR output from a low-resolution or skewed scan being stored as if it were trustworthy data. Evaluate preprocessing against representative examples, record confidence when available, and validate it against actual errors. A high score alone does not prove correctness; route critical or uncertain fields for review.',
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
            cause: 'The code accesses a JSON field with direct key syntax: event["promo_code"]. This works when the key exists but raises KeyError when it is absent. Absence could mean no promo, a different producer version or another condition; confirm the source contract before assigning a meaning.',
            fix: 'For an optional top-level key, event.get("promo_code") returns None for both absent and null. Use "promo_code" in event to distinguish them; validate required keys. For nested fields, check that each intermediate value is an object before calling get(). SQL missing-path and JSON-null behavior depends on the engine. Document required fields, types and the fallback policy.',
          },
          {
            error: `PySpark AnalysisException: cannot resolve 'items' given input columns — after exploding a JSON array`,
            cause: 'The column name used in the explode() call does not match the actual field name in the JSON schema after parsing. This happens when JSON keys use camelCase (orderItems) but the code expects snake_case (order_items), or when the JSON structure was nested differently than expected and the array is inside another object.',
            fix: 'Print the schema of the parsed DataFrame before writing transformation code: df.printSchema(). This shows the exact field names and nesting as Spark sees them. Match your column references exactly to this schema. If the schema varies between records, use schema inference with a sample of records and validate the result before processing the full dataset.',
          },
          {
            error: `ValueError: could not convert string to float: 'N/A' — when processing a CSV from a vendor`,
            cause: 'A reader attempted to convert the text "N/A" to float without recognizing it as a null marker. CSV does not specify a universal null marker, so "N/A" is not inherently an invalid convention. The observed behavior depends on parser configuration.',
            fix: `Agree on the vendor's null markers and configure the reader accordingly, for example pd.read_csv("file.csv", na_values=["N/A"]) or a suitable Spark CSV nullValue option. Check other markers against the contract rather than automatically treating every hyphen or empty string as null. Validate counts and types after loading; use fixed-precision decimal types for monetary amounts where required.`,
          },
          {
            error: `Pipeline produces 3× more rows than expected after joining orders to product_catalogue`,
            cause: 'The product catalogue is stored as a JSON document store (MongoDB) where each product has multiple variant documents — size S, M, L of the same SKU each have their own document. When joined to orders on product_id, each order row matches three catalogue rows, tripling the output. This is a fan-out join caused by not understanding the cardinality of the semi-structured source.',
            fix: 'Check the cardinality of join keys before joining. Run SELECT product_id, COUNT(*) FROM product_catalogue GROUP BY product_id HAVING COUNT(*) > 1 to identify multi-row keys. Join on product_id plus variant_id if the source provides the correct key. Otherwise agree on a deterministic, business-valid rule for selecting or aggregating variants before joining; do not arbitrarily discard records.',
          },
          {
            error: `OCR pipeline extracts garbled text from scanned PDFs — characters appear as symbols or wrong letters`,
            cause: 'Possible causes include low effective image resolution, skew, blur, contrast, language, layout or a mismatch with the OCR model. A DPI metadata value by itself does not establish available image detail or prove the cause.',
            fix: 'Inspect the source and consider deskewing, contrast adjustment or resampling; evaluate changes against representative examples. Upscaling or changing DPI metadata cannot recreate lost detail. Record model version and confidence when available, validate confidence against actual errors, and route uncertain or critical fields for review.',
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
        <WorkshopCode language="python" expectedOutput={"orders=[(7, 900)]\nitems=[(7, 1, 'A', 2), (7, 2, 'B', 1)]\norder revenue=900"}>{`order = {"order_id": 7, "total_minor": 900, "customer": {"id": 12},
         "items": [{"sku": "A", "qty": 2}, {"sku": "B", "qty": 1}]}
orders = [(order["order_id"], order["total_minor"])]
items = [(order["order_id"], line, item["sku"], item["qty"])
         for line, item in enumerate(order["items"], start=1)]
print(f"orders={orders}")
print(f"items={items}")
print(f"order revenue={sum(row[1] for row in orders)}")`}</WorkshopCode>
        <p>The example keeps the order identifier as a relationship key. In production prefer a stable source line ID; array positions can change when an order is edited. Validate required fields, types and acceptable values before publishing. JSON syntax alone does not enforce an order contract, but JSON Schema or application validation can.</p>
        <h3>Practice: handle empty, missing and malformed arrays</h3>
        <p>Decide what to do with an empty items array, a missing items field and items set to the string “unknown.” Are these three cases equivalent? State whether an order is retained or quarantined in each case.</p>
        <WorkshopAnswer>
          <p>An empty array can represent a valid zero-item state if the business contract allows it: retain the order and publish no item rows. A missing field may mean an older schema version; handle it according to that version's contract. A string in place of the expected array is a type violation and should be quarantined with a reason. Do not quietly convert all three to an empty list.</p>
          <p>For images and PDFs, retain object references, checksums, extraction version and confidence alongside extracted fields. OCR text is an interpretation, not proof that the original document contained an accurate fact.</p>
        </WorkshopAnswer>
        <h3>Practice: distinguish missing, null, empty and invalid values</h3>
        <p>This small validation example classifies a nested address without treating null or a string as an object. The labels describe the observation; a real contract decides which states are allowed and whether to use the top-level fallback, reject or quarantine the record.</p>
        <WorkshopCode language="python" expectedOutput={"address missing\naddress null\naddress invalid\ncity missing\ncity null\ncity empty\ncity invalid\ncity present"}>{`def city_state(record):
    if "address" not in record:
        return "address missing"
    address = record["address"]
    if address is None:
        return "address null"
    if not isinstance(address, dict):
        return "address invalid"
    if "city" not in address:
        return "city missing"
    city = address["city"]
    if city is None:
        return "city null"
    if not isinstance(city, str):
        return "city invalid"
    if city == "":
        return "city empty"
    return "city present"

samples = [{}, {"address": None}, {"address": "unknown"},
           {"address": {}}, {"address": {"city": None}},
           {"address": {"city": ""}}, {"address": {"city": 42}},
           {"address": {"city": "Seattle"}}]
for sample in samples:
    print(city_state(sample))`}</WorkshopCode>
        <p>References: <a href="https://docs.python.org/3/library/json.html">Python JSON parsing</a>, <a href="https://docs.python.org/3/library/csv.html">Python CSV parsing</a>, <a href="https://json-schema.org/understanding-json-schema/reference/object">JSON Schema object validation</a>, <a href="https://docs.snowflake.com/en/sql-reference/functions/get_path">Snowflake path extraction</a>, <a href="https://cloud.google.com/bigquery/docs/json-data">BigQuery JSON</a>, <a href="https://www.w3.org/TR/xml-names/">W3C XML namespaces</a>, <a href="https://docs.python.org/3/library/xml.html#xml-security">Python XML security</a>, and <a href="https://www.postgresql.org/docs/18/datatype-datetime.html">PostgreSQL date/time types</a>. Follow <a href="/learn/data-engineering/data-modelling">data modeling</a> for parent/child grain and relationships.</p>
      </DEWorkshop>

      <KeyTakeaways items={[
        'Structured, semi-structured and unstructured are useful descriptions, not mutually exclusive categories for every source. Choose tools using the contract, workload and consumers.',
        'A relational schema can enforce declared types and constraints; CSV is tabular but does not itself enforce the same contract. Monitor source schemas and handle changes explicitly.',
        'CSV looks structured but is not enforced — nothing prevents wrong column counts, wrong types, or inconsistent null representations. Always validate CSV structure before processing. Never assume vendor CSVs are well-formed.',
        'JSON, XML, Avro and logs use different representations and can have enforced contracts. Validate missing, null and malformed values explicitly; Python and SQL behavior varies by operation and engine.',
        'JSON arrays must be explicitly exploded (one row per array element) when relational representation is needed. Always check join cardinality before exploding — unexpected fan-out multiplies rows and corrupts aggregations.',
        'Images, audio, video, free text and PDFs can have structured metadata. Search, parsers and ML are possible processing approaches; assess quality, privacy and access controls.',
        'Storage choice depends on workload and platform capabilities. Databases, warehouses, object stores and filesystems can each support multiple data representations with different constraints.',
        'The flattening decision for nested JSON: flatten frequently-queried fields into columns, keep rarely-accessed deep nesting as JSON columns. Flatten too much and schema maintenance becomes burdensome. Flatten too little and analysts cannot query data without JSON functions.',
        'Use schema contracts and change monitoring appropriate to the source and risk. Compare versions or observed data at a suitable cadence, investigate meaningful differences, and guard against silently dropping required data.',
        'The Amazon, Venmo and Providence scenarios are illustrative, not verified internal architectures. DoorDash’s dated engineering article provides a sourced example of JSON validation and Parquet-based event processing.',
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
