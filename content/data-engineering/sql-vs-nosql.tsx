import type { Metadata } from 'next'
import { LearnLayout } from '@/components/content/LearnLayout'
import Link from 'next/link'
import { Callout } from '@/components/content/Callout'
import { KeyTakeaways } from '@/components/content/KeyTakeaways'
import { DEWorkshop, WorkshopCode, WorkshopAnswer } from '@/components/content/DEWorkshop'

export const metadata: Metadata = {
  title: 'SQL vs NoSQL — The Real Difference — Data Engineering | Chaduvuko',
  description:
    'Why the choice matters, what each one trades off, the four NoSQL families explained from first principles, and how to pick the right store for any situation without cargo-culting trends.',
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

export default function SQLvsNoSQLModule() {
  return (
    <LearnLayout
      title="SQL vs NoSQL — The Real Difference"
      description="What each one trades off, four NoSQL families from first principles, and how to choose."
      section="Data Engineering — Lesson 10"
      readTime="55 min"
    >

      {/* ── Part 01 — The Misconception ──────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 01 — The Misconception That Causes Bad Decisions" />
        <SectionTitle>The "SQL vs NoSQL" Framing Is Wrong</SectionTitle>

        <Para>
          The phrase "SQL vs NoSQL" implies a competition — one wins, one loses,
          you pick a side. This framing has misled entire teams into wrong
          architectural decisions for over a decade. Companies rewrote perfectly
          fine relational databases into MongoDB because NoSQL was "web-scale."
          Others kept cramming document data into rigid relational schemas because
          SQL felt familiar.
        </Para>

        <Para>
          Compare access patterns, consistency, transactions, operations, cost,
          and team experience. SQL is a language; relational and document are
          models. Products can overlap in capabilities and compete for the same work.
        </Para>

        <HighlightBox>
          <div style={{
            fontSize: 15, fontWeight: 800, color: 'var(--text)',
            fontFamily: 'var(--font-display)', letterSpacing: '-0.3px', marginBottom: 14,
          }}>The correct framing</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
            <div>
              <div style={{
                fontSize: 11, fontWeight: 700, color: '#00e676',
                fontFamily: 'var(--font-mono)', letterSpacing: '.1em',
                textTransform: 'uppercase', marginBottom: 8,
              }}>Relational (SQL) databases</div>
              <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.8 }}>
                Use tables and relational operations, often with SQL, transactions,
                and declared constraints. Performance and guarantees depend on the
                database, schema, query and configuration.
              </div>
            </div>
            <div>
              <div style={{
                fontSize: 11, fontWeight: 700, color: '#7b61ff',
                fontFamily: 'var(--font-mono)', letterSpacing: '.1em',
                textTransform: 'uppercase', marginBottom: 8,
              }}>Non-relational (NoSQL) databases</div>
              <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.8 }}>
                Include several models such as key-value, document, wide-column,
                and graph. Query features, consistency and transactions differ by
                product and operation.
              </div>
            </div>
          </div>
        </HighlightBox>

        <Para>
          As a data engineer, you are a consumer of both types of systems —
          you ingest from them, you understand their data models, and you know
          what can and cannot be efficiently extracted from each. Knowing the
          trade-offs deeply means you can design ingestion strategies that work
          with each system's strengths rather than fighting against its limitations.
        </Para>
      </section>

      <Divider />

      {/* ── Part 02 — Relational Model ───────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 02 — The Relational Model" />
        <SectionTitle>Relational Databases — What Makes Them Relational</SectionTitle>

        <Para>
          The relational model was invented by Edgar Codd at IBM in 1970. Its central
          insight: represent data using <strong>relations</strong>. SQL databases
          provide declarative queries over tables, but a feasible query is not
          necessarily efficient without suitable data modeling and access paths.
        </Para>

        <SubTitle>The core properties of relational databases</SubTitle>

        {[
          {
            prop: 'Schema enforcement',
            color: '#00e676',
            detail: 'Tables have defined columns and types, and databases enforce declared constraints according to their rules. Valid types and constraints alone do not prove that business values are correct.',
          },
          {
            prop: 'Referential integrity',
            color: '#7b61ff',
            detail: 'When declared and enforced, a foreign key checks references according to its null and timing rules. Undeclared constraints do not automatically protect relationships.',
          },
          {
            prop: 'ACID transactions',
            color: '#f97316',
            detail: 'Transactions can group database changes atomically. Isolation and durability depend on the selected database and settings; external systems require separate coordination.',
          },
          {
            prop: 'Flexible ad-hoc queries',
            color: '#4285f4',
            detail: 'SQL allows any combination of filters, JOINs, aggregations, and ordering over any columns. The same data can answer thousands of different business questions without redesigning the schema. This flexibility is what makes relational databases the standard for analytical systems.',
          },
          {
            prop: 'Normalisation',
            color: '#facc15',
            detail: 'Normalization can reduce duplication by storing facts once and referring to them. Historical facts and deliberate denormalization may still require separate copies and update rules.',
          },
        ].map((item, i) => (
          <div key={i} style={{
            background: 'var(--surface)', border: '1px solid var(--border)',
            borderRadius: 10, overflow: 'hidden', marginBottom: 10,
            display: 'flex',
          }}>
            <div style={{ width: 4, background: item.color, flexShrink: 0 }} />
            <div style={{ padding: '14px 18px', flex: 1 }}>
              <div style={{
                fontSize: 13, fontWeight: 800, color: item.color,
                fontFamily: 'var(--font-display)', marginBottom: 6,
              }}>{item.prop}</div>
              <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.7 }}>
                {item.detail}
              </div>
            </div>
          </div>
        ))}

        <SubTitle>The relational model's weakness — why NoSQL exists</SubTitle>

        <Para>
          Joins can be expensive depending on data size, indexes, join algorithm,
          distribution, and workload. Engines can use nested-loop, hash, or merge
          joins among other strategies; scale alone does not determine the right model.
        </Para>

        <Para>
          The other limitation: rigid schema. When your data is genuinely variable
          in structure — a product catalogue where each product category has
          completely different attributes — forcing everything into fixed columns
          can produce sparse tables or complex EAV models. Alternatives include
          category-specific tables and JSON columns where the engine supports them.
        </Para>

        <SubSubTitle>Forcing variable-structure data into fixed columns</SubSubTitle>
        <CodeBox label="The schema rigidity problem — forcing every category into one table">{`Problem: E-commerce product catalogue
  Electronics: RAM, storage, display_size, processor, battery_life
  Clothing:    size, colour, fabric, gender, sleeve_length, care_instructions
  Books:       author, isbn, pages, publisher, genre, language, edition
  Food:        weight, expiry_date, allergens, nutritional_info, storage_temp

Forcing this into one relational table:
  CREATE TABLE products (
    id INT, name VARCHAR, price DECIMAL, category VARCHAR,
    -- Electronics
    ram VARCHAR, storage VARCHAR, display_size DECIMAL, processor VARCHAR,
    battery_life INT,
    -- Clothing
    size VARCHAR, colour VARCHAR, fabric VARCHAR, gender VARCHAR,
    sleeve_length VARCHAR, care_instructions TEXT,
    -- Books
    author VARCHAR, isbn VARCHAR, pages INT, publisher VARCHAR,
    genre VARCHAR, language VARCHAR, edition VARCHAR,
    -- Food
    weight DECIMAL, expiry_date DATE, allergens TEXT,
    nutritional_info TEXT, storage_temp VARCHAR
    -- ... and 50 more product-specific columns
  );`}</CodeBox>
        <Output>{`This illustrative single-table design leaves fields empty for
other categories. Related tables or JSON columns are alternatives.`}</Output>

        <SubSubTitle>The document database alternative — no forced-NULL columns</SubSubTitle>
        <CodeBox label="Document database solution — only the fields relevant to each product">{`Document database solution (MongoDB):
  Electronics product: {"id":1, "name":"iPhone 15", "ram":"6GB", "storage":"128GB"}
  Clothing product:    {"id":2, "name":"Cotton T-Shirt", "size":"M", "fabric":"cotton"}
  Each document contains only the fields relevant to it.
  Whether a new category needs a migration depends on validation and consumers.`}</CodeBox>
      </section>

      <Divider />

      {/* ── Part 03 — The Four NoSQL Families ───────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 03 — The Four NoSQL Families" />
        <SectionTitle>Four Common NoSQL Models</SectionTitle>

        <Para>
          "NoSQL" is an umbrella term for several overlapping database models.
          The four examples below are useful starting points, not an exhaustive
          taxonomy or a substitute for checking each product's capabilities.
        </Para>

        {/* ── Key-Value ── */}
        <div style={{
          background: 'var(--surface)', border: '1px solid var(--border)',
          borderRadius: 12, overflow: 'hidden', marginBottom: 20,
        }}>
          <div style={{ height: 3, background: '#00e676', opacity: 0.8 }} />
          <div style={{ padding: '24px 28px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
              <div style={{
                background: 'rgba(0,230,118,0.12)', border: '1px solid rgba(0,230,118,0.3)',
                borderRadius: 8, padding: '4px 12px',
                fontSize: 11, fontWeight: 700, color: '#00e676',
                fontFamily: 'var(--font-mono)', letterSpacing: '.1em',
                textTransform: 'uppercase',
              }}>Family 1</div>
              <h3 style={{
                fontSize: 18, fontWeight: 800, color: 'var(--text)',
                fontFamily: 'var(--font-display)', margin: 0,
              }}>Key-Value Stores</h3>
            </div>

            <Para>
              Key-value systems provide access using keys. Specific products can
              also offer data structures, indexes, range queries, or transactions.
            </Para>

            <Para>
              Redis primarily keeps its working dataset in memory and supports
              multiple data structures. Persistence is configurable. Throughput and
              latency depend on workload, deployment, and configuration.
            </Para>

            <SubSubTitle>Basic operations and Redis's richer data structures</SubSubTitle>
            <CodeBox label="Redis operations — strings, hashes, lists, sets, sorted sets">{`Redis operations:
  SET session:user_4201938 '{"user_id":4201938,"name":"Emily","cart":[...]}' EX 3600
  GET session:user_4201938  → returns the JSON string (or nil if expired)
  DEL session:user_4201938

  SET rate_limit:ip_192.168.1.1 0 EX 60
  INCR rate_limit:ip_192.168.1.1  → returns 1, 2, 3... (atomic increment)

Redis data structures (beyond plain strings):
  Hash:   HSET user:4201938 name "Emily" email "emily@example.com"
          HGET user:4201938 email         → "emily@example.com"
  List:   LPUSH order_queue 9284751      → add to queue
          RPOP order_queue               → take from queue (FIFO)
  Set:    SADD active_users 4201938      → track unique active users
          SCARD active_users             → count unique users
  Sorted Set: ZADD leaderboard 9800 "user_4201938"  → score-ranked set
              ZRANGE leaderboard 0 9 REV             → top 10 users`}</CodeBox>

            <SubSubTitle>What Redis is genuinely good for, and what to avoid</SubSubTitle>
            <CodeBox label="Redis use cases and anti-patterns">{`USE CASES:
  ✓ Session storage (user is logged in, shopping cart)
  ✓ Caching (product details, API responses — avoid hitting DB every request)
  ✓ Rate limiting (N requests per minute per IP)
  ✓ Real-time leaderboards (sorted sets)
  ✓ Pub/sub messaging between services
  ✓ Serving precomputed features where latency requirements fit

AVOID FOR:
  Evaluate durability, query features, and recovery before using it
  as a primary store or for complex relationships.`}</CodeBox>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 10 }}>
              {[
                { label: 'Best databases', value: 'Redis, DynamoDB (key-value mode), Memcached' },
                { label: 'Latency', value: 'Measure for the workload and deployment' },
                { label: 'Query flexibility', value: 'Varies by product and data structure' },
                { label: 'DE ingestion', value: 'Evaluate snapshots or application-published events' },
              ].map((item) => (
                <div key={item.label} style={{
                  background: 'var(--bg2)', border: '1px solid var(--border)',
                  borderRadius: 8, padding: '10px 14px',
                }}>
                  <div style={{
                    fontSize: 10, fontWeight: 700, color: '#00e676',
                    fontFamily: 'var(--font-mono)', letterSpacing: '.1em',
                    textTransform: 'uppercase', marginBottom: 3,
                  }}>{item.label}</div>
                  <div style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 1.5 }}>{item.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Document ── */}
        <div style={{
          background: 'var(--surface)', border: '1px solid var(--border)',
          borderRadius: 12, overflow: 'hidden', marginBottom: 20,
        }}>
          <div style={{ height: 3, background: '#7b61ff', opacity: 0.8 }} />
          <div style={{ padding: '24px 28px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
              <div style={{
                background: 'rgba(123,97,255,0.12)', border: '1px solid rgba(123,97,255,0.3)',
                borderRadius: 8, padding: '4px 12px',
                fontSize: 11, fontWeight: 700, color: '#7b61ff',
                fontFamily: 'var(--font-mono)', letterSpacing: '.1em', textTransform: 'uppercase',
              }}>Family 2</div>
              <h3 style={{
                fontSize: 18, fontWeight: 800, color: 'var(--text)',
                fontFamily: 'var(--font-display)', margin: 0,
              }}>Document Stores</h3>
            </div>

            <Para>
              Document stores organise data as self-contained JSON (or BSON) documents.
              Documents can vary in structure; schema validation may also be configured.
              A document can contain nested objects and arrays, so an entire entity and
              all its related data can be stored as one document rather than spread across
              multiple related tables.
            </Para>

            <Para>
              Related product data can sometimes be retrieved in one document. Embedding,
              document size, indexing, and update frequency affect the trade-off.
            </Para>

            <SubSubTitle>A product across relational tables</SubSubTitle>
            <CodeBox label="Relational approach — five tables joined for one product">{`RELATIONAL approach for a product catalogue:
  Table: products       (id, name, price, category_id)
  Table: categories     (id, name, parent_id)
  Table: product_attrs  (product_id, attr_name, attr_value)
  Table: product_images (product_id, url, alt_text, is_primary)
  Table: product_reviews (product_id, user_id, rating, text, created_at)

Query to get one product with all details:
  SELECT p.*, c.name as category, a.*, i.*, r.*
  FROM products p
  JOIN categories c ON p.category_id = c.id
  LEFT JOIN product_attrs a ON a.product_id = p.id
  LEFT JOIN product_images i ON i.product_id = p.id
  LEFT JOIN product_reviews r ON r.product_id = p.id
  WHERE p.id = 'SKU-00283741'
  → One SQL request with four JOINs; multiple child collections
    can multiply rows. Aggregate each child at its intended grain.`}</CodeBox>

            <SubSubTitle>A MongoDB document with a review summary</SubSubTitle>
            <CodeBox label="Document approach — one self-contained document, one read">{`DOCUMENT approach (MongoDB):
{
  "_id": "SKU-00283741",
  "name": "Samsung Galaxy S24",
  "price": 899,
  "category": "Electronics > Smartphones",
  "attributes": {
    "ram": "8GB", "storage": "256GB",
    "display": "6.2 inch FHD+", "battery": "4000mAh"
  },
  "images": [
    {"url": "img/s24_front.jpg", "is_primary": true},
    {"url": "img/s24_back.jpg",  "is_primary": false}
  ],
  "reviews_summary": {"avg_rating": 4.3, "count": 847}
}

This document has a review summary, not the full review rows above.
Query to get the product: db.products.findOne({_id: "SKU-00283741"})
→ One document lookup; actual latency depends on deployment and query plan.

MONGODB QUERY LANGUAGE:
  db.products.find({category: "Electronics > Smartphones", price: {$lt: 1000}})
  db.products.find({"attributes.ram": "8GB"}).sort({price: 1}).limit(20)
  db.products.updateOne({_id: "SKU-00283741"}, {$set: {price: 799}})`}</CodeBox>

            <SubTitle>Where document stores break down</SubTitle>
            <Para>
              Cross-document queries and aggregations are supported by many document
              stores. Their cost depends on indexes, data volume, query shape, and
              implementation; benchmark against alternatives.
            </Para>

            <Para>
              The deeper problem: documents that store related data together
              (embedding) become inconsistent when that data changes. If a user's name
              is embedded in every review they wrote, updating the name requires
              updating copies or accepting a period of inconsistency. Some document
              databases support multi-document transactions with specific limits and
              costs. Choose embedding or references using actual access patterns.
            </Para>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 10 }}>
              {[
                { label: 'Best databases', value: 'MongoDB, Firestore, CouchDB, Amazon DocumentDB' },
                { label: 'Best for', value: 'Product catalogues, user profiles, CMS content, configs' },
                { label: 'Evaluate', value: 'Query indexes, transaction scope and embedded-data updates' },
                { label: 'DE ingestion', value: 'Change streams (MongoDB), Firestore exports, REST API polling' },
              ].map((item) => (
                <div key={item.label} style={{
                  background: 'var(--bg2)', border: '1px solid var(--border)',
                  borderRadius: 8, padding: '10px 14px',
                }}>
                  <div style={{
                    fontSize: 10, fontWeight: 700, color: '#7b61ff',
                    fontFamily: 'var(--font-mono)', letterSpacing: '.1em',
                    textTransform: 'uppercase', marginBottom: 3,
                  }}>{item.label}</div>
                  <div style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 1.5 }}>{item.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Column-Family ── */}
        <div style={{
          background: 'var(--surface)', border: '1px solid var(--border)',
          borderRadius: 12, overflow: 'hidden', marginBottom: 20,
        }}>
          <div style={{ height: 3, background: '#f97316', opacity: 0.8 }} />
          <div style={{ padding: '24px 28px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
              <div style={{
                background: 'rgba(249,115,22,0.12)', border: '1px solid rgba(249,115,22,0.3)',
                borderRadius: 8, padding: '4px 12px',
                fontSize: 11, fontWeight: 700, color: '#f97316',
                fontFamily: 'var(--font-mono)', letterSpacing: '.1em', textTransform: 'uppercase',
              }}>Family 3</div>
              <h3 style={{
                fontSize: 18, fontWeight: 800, color: 'var(--text)',
                fontFamily: 'var(--font-display)', margin: 0,
              }}>Column-Family Stores</h3>
            </div>

            <Para>
              Wide-column stores such as Cassandra are distinct from columnar
              analytical formats such as Parquet. Their data models and query
              capabilities differ by product.
            </Para>

            <Para>
              The key design principle: data is organised by a <strong>partition key</strong>
              (determines replica placement) and <strong>clustering columns</strong>
              (order rows within a partition). A coordinator contacts replicas according
              to the consistency level. Some queries without a full partition key are
              possible, but may need indexing or filtering and can be costly.
            </Para>

            <SubSubTitle>Designing the table around the query, not the entity</SubSubTitle>
            <CodeBox label="Cassandra table design, write path, and read path">{`PROBLEM: Store delivery tracking events for millions of deliveries.
  Requirements:
    - Write GPS events for many deliveries
    - Read all events for a specific delivery in time order
    - Events never updated once written

CASSANDRA TABLE DESIGN (designed around the query, not the entity):
  CREATE TABLE delivery_events (
    delivery_id    TEXT,
    event_time     TIMESTAMP,
    event_id       UUID,
    event_type     TEXT,
    lat            DOUBLE,
    lng            DOUBLE,
    PRIMARY KEY (delivery_id, event_time, event_id)
  ) WITH CLUSTERING ORDER BY (event_time ASC, event_id ASC);

WRITE (reuse the same primary key when retrying the same event):
  INSERT INTO delivery_events (delivery_id, event_time, event_id, event_type, lat, lng)
  VALUES ('delivery-123', '2026-03-17T20:01:00Z',
          123e4567-e89b-12d3-a456-426614174000, 'in_transit', 30.2672, -97.7431);

READ (replicas serve this partition):
  SELECT * FROM delivery_events
  WHERE delivery_id = 'delivery-123'
  AND event_time >= '2026-03-17T20:00:00Z';`}</CodeBox>

            <SubSubTitle>What Cassandra refuses to do, and the "one table per query" rule</SubSubTitle>
            <CodeBox label="What Cassandra cannot do efficiently, and the design rule that follows">{`WHAT CASSANDRA CANNOT DO EFFICIENTLY:
  -- "Find all deliveries that failed today"
  SELECT * FROM delivery_events WHERE event_type = 'failed';
  → May be rejected without a suitable index or filtering.
  → Consider a separate table designed for this query pattern.

CASSANDRA RULE: design one table per query pattern.
  "Get events for delivery X" → delivery_events table (above)
  "Get failed deliveries today" → failed_deliveries_by_date table
  "Get all deliveries for agent Y" → deliveries_by_agent table
  Data is often stored multiple times in different tables for different queries.`}</CodeBox>

            <Callout type="info">
              <strong>The Cassandra mental model shift:</strong> In a relational database,
              you design tables to represent entities, then write queries to answer any
              question. In Cassandra, you design tables to answer specific queries —
              you know the queries in advance and build the data model around them.
              This is the single most important thing to understand about column-family stores.
            </Callout>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 10 }}>
              {[
                { label: 'Best databases', value: 'Apache Cassandra, Amazon DynamoDB, HBase, ScyllaDB' },
                { label: 'Best for', value: 'IoT event streams, time-series data, write-heavy workloads at global scale' },
                { label: 'Avoid for', value: 'Ad-hoc queries, complex aggregations, anything requiring non-partition-key scans' },
                { label: 'DE ingestion', value: 'Cassandra CDC, Spark Cassandra Connector, periodic full exports' },
              ].map((item) => (
                <div key={item.label} style={{
                  background: 'var(--bg2)', border: '1px solid var(--border)',
                  borderRadius: 8, padding: '10px 14px',
                }}>
                  <div style={{
                    fontSize: 10, fontWeight: 700, color: '#f97316',
                    fontFamily: 'var(--font-mono)', letterSpacing: '.1em',
                    textTransform: 'uppercase', marginBottom: 3,
                  }}>{item.label}</div>
                  <div style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 1.5 }}>{item.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Graph ── */}
        <div style={{
          background: 'var(--surface)', border: '1px solid var(--border)',
          borderRadius: 12, overflow: 'hidden', marginBottom: 20,
        }}>
          <div style={{ height: 3, background: '#4285f4', opacity: 0.8 }} />
          <div style={{ padding: '24px 28px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
              <div style={{
                background: 'rgba(66,133,244,0.12)', border: '1px solid rgba(66,133,244,0.3)',
                borderRadius: 8, padding: '4px 12px',
                fontSize: 11, fontWeight: 700, color: '#4285f4',
                fontFamily: 'var(--font-mono)', letterSpacing: '.1em', textTransform: 'uppercase',
              }}>Family 4</div>
              <h3 style={{
                fontSize: 18, fontWeight: 800, color: 'var(--text)',
                fontFamily: 'var(--font-display)', margin: 0,
              }}>Graph Databases</h3>
            </div>

            <Para>
              Graph databases model nodes and relationships explicitly. They can make
              traversal queries natural to express for social networks, fraud analysis,
              and recommendations.
            </Para>

            <Para>
              Cost depends on traversal depth, connectivity, indexes, query plan, and
              implementation. Relational joins can use indexes; graph traversals can
              also expand rapidly. Benchmark representative workloads.
            </Para>

            <SubSubTitle>Nodes, edges, and a friend-of-friend recommendation query</SubSubTitle>
            <CodeBox label="Neo4j — nodes, edges, and the Cypher traversal query">{`Neo4j graph model for a social commerce network:

NODES (entities):
  (:User {id: 4201938, name: "Emily"})
  (:User {id: 1092847, name: "Marcus"})
  (:Product {id: "SKU-001", name: "Cotton T-Shirt", category: "Clothing"})
  (:Product {id: "SKU-002", name: "Shoes",  category: "Footwear"})

EDGES (relationships — stored directly, not derived):
  (Emily)-[:FRIENDS_WITH]->(Marcus)
  (Emily)-[:PURCHASED {date: "2026-03-01"}]->(SKU-001)
  (Marcus)-[:PURCHASED {date: "2026-03-10"}]->(SKU-001)
  (Marcus)-[:PURCHASED {date: "2026-02-28"}]->(SKU-002)
  (SKU-001)-[:FREQUENTLY_BOUGHT_WITH]->(SKU-002)

CYPHER QUERY — "Recommend products to Emily":
  MATCH (emily:User {id: 4201938})
        -[:FRIENDS_WITH]->(:User)
        -[:PURCHASED]->(product:Product)
  WHERE NOT (emily)-[:PURCHASED]->(product)
  RETURN product.name, count(*) AS purchase_count
  ORDER BY purchase_count DESC
  LIMIT 5`}</CodeBox>

            <SubSubTitle>Why this stays fast as the network grows, and where graph databases fit</SubSubTitle>
            <CodeBox label="Why graph traversal scales, and real use cases">{`This query: finds Emily's friends, finds what they bought,
            filters out what Emily already bought,
            ranks by friend purchase frequency.

The cost of either model depends on the query and data.
Inspect plans and benchmark realistic graph sizes and connectivity.

REAL USE CASES:
  ✓ Social network friend-of-friend recommendations
  ✓ Fraud detection (find rings of connected fraudulent accounts)
  ✓ Knowledge graphs (how are these concepts related?)
  ✓ Network topology (how are servers in a data centre connected?)`}</CodeBox>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 10 }}>
              {[
                { label: 'Best databases', value: 'Neo4j, Amazon Neptune, ArangoDB, TigerGraph' },
                { label: 'Best for', value: 'Social graphs, fraud detection, recommendation engines, knowledge graphs' },
                { label: 'Avoid for', value: 'General-purpose data storage, tabular analytics, high write throughput' },
                { label: 'DE ingestion', value: 'Neo4j APOC export, Bolt protocol streaming, periodic snapshots' },
              ].map((item) => (
                <div key={item.label} style={{
                  background: 'var(--bg2)', border: '1px solid var(--border)',
                  borderRadius: 8, padding: '10px 14px',
                }}>
                  <div style={{
                    fontSize: 10, fontWeight: 700, color: '#4285f4',
                    fontFamily: 'var(--font-mono)', letterSpacing: '.1em',
                    textTransform: 'uppercase', marginBottom: 3,
                  }}>{item.label}</div>
                  <div style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 1.5 }}>{item.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <TryThis>
          For a NoSQL store you use (or one from this Part), write down the exact
          query pattern it was originally chosen for. Then check whether the queries
          actually running against it today still match that pattern — a Cassandra
          table that has grown ad-hoc "WHERE event_type = X" queries bolted on is a
          sign the access pattern has drifted from the design.
        </TryThis>
      </section>

      <Divider />

      {/* ── Part 04 — CAP Theorem ────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 04 — CAP Theorem" />
        <SectionTitle>CAP Theorem — Why Every Distributed Database Makes a Trade-off</SectionTitle>

        <Para>
          The CAP theorem, stated by Eric Brewer in 2000 and proved by Gilbert and
          Lynch in 2002, describes a trade-off in a specific distributed-system
          model: under a network partition, a system cannot guarantee both
          linearizability and availability for every operation.
        </Para>

        <HighlightBox>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 20 }}>
            {[
              {
                letter: 'C',
                name: 'Consistency',
                color: '#00e676',
                def: 'Linearizability: operations appear to occur atomically in an order consistent with real time. This does not require every replica to be identical at every instant.',
                example: 'You update your cart. The next page load shows the updated cart, not the old one.',
              },
              {
                letter: 'A',
                name: 'Availability',
                color: '#7b61ff',
                def: 'In the theorem, every request to a non-failed node eventually receives a non-error response. This is stronger and more specific than an uptime percentage.',
                example: 'Even if one data centre is unreachable, the app keeps working — maybe with slightly stale data.',
              },
              {
                letter: 'P',
                name: 'Partition Tolerance',
                color: '#f97316',
                def: 'The model permits messages between nodes to be lost or delayed by a network partition.',
                example: 'Two groups of nodes temporarily cannot communicate.',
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
                    fontSize: 14, fontWeight: 900, color: item.color,
                    fontFamily: 'var(--font-display)',
                  }}>{item.letter}</div>
                  <div style={{ fontSize: 14, fontWeight: 800, color: item.color, fontFamily: 'var(--font-display)' }}>
                    {item.name}
                  </div>
                </div>
                <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.7, marginBottom: 6 }}>
                  {item.def}
                </div>
                <div style={{ fontSize: 12, color: item.color, fontStyle: 'italic', lineHeight: 1.5 }}>
                  {item.example}
                </div>
              </div>
            ))}
          </div>
        </HighlightBox>

        <Para>
          During a partition, affected operations may wait or fail to preserve their
          guarantees, or return without coordinating and risk stale results. "CP"
          and "AP" are shorthand for particular guarantees and failure conditions,
          not reliable labels for every operation in an entire product.
        </Para>

        <CompareTable
          headers={[
            { label: 'Database' },
            { label: 'Capability', color: '#00e676' },
            { label: 'Important qualification', color: '#7b61ff' },
            { label: 'Why this matters to DEs', color: '#f97316' },
          ]}
          keys={['db', 'type', 'behaviour', 'de']}
          rows={[
            {
              db: 'PostgreSQL',
              type: 'Primary and replicas',
              behaviour: 'Failover and possible data loss depend on replication and promotion configuration',
              de: 'Monitor CDC lag and test failover and recovery',
            },
            {
              db: 'MongoDB (default)',
              type: 'Replica sets',
              behaviour: 'Read preference, read concern and write concern affect visibility and durability',
              de: 'Check snapshot and change-stream guarantees for the chosen configuration',
            },
            {
              db: 'Cassandra',
              type: 'Tunable consistency',
              behaviour: 'Replication and per-operation consistency levels affect acknowledgements and availability',
              de: 'Specify read/write levels and design replay and reconciliation around stable identities',
            },
            {
              db: 'DynamoDB',
              type: 'Read options',
              behaviour: 'Strong reads are supported on tables and local secondary indexes, not global secondary indexes or streams',
              de: 'Check global-table consistency mode and extraction requirements',
            },
            {
              db: 'Redis Cluster',
              type: 'Cluster replication',
              behaviour: 'Availability and durability depend on topology, failover and persistence settings',
              de: 'Test failure and recovery, including possible lost writes',
            },
          ]}
        />

        <TryThis>
          For a source you use, document the specific read and write settings,
          failure behavior, replay guarantees, and recovery procedure.
        </TryThis>
      </section>

      <Divider />

      {/* ── Part 05 — Decision Framework ─────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 05 — The Decision Framework" />
        <SectionTitle>How to Choose the Right Database for Any Use Case</SectionTitle>

        <Para>
          Begin with access patterns, guarantees and expected scale; also consider
          operational expertise, cost, recovery, security and compliance.
        </Para>

        <SubSubTitle>Question 1 — what is the primary access pattern?</SubSubTitle>
        <CodeBox label="Selection framework, question 1 — access pattern">{`"Give me this specific entity by its ID"
  → Key-value (Redis) if speed and simplicity are priorities
  → Document (MongoDB) if the entity has variable structure

"Give me this document with all its related data in one read"
  → Document store (MongoDB, Firestore)

"Give me all records matching these criteria with arbitrary filters"
  → Relational (PostgreSQL, MySQL)
  → OLAP warehouse (Snowflake, BigQuery) for analytical queries

"Write millions of events per second, query by a known key"
  → Column-family (Cassandra, DynamoDB)
  → Time-series (InfluxDB, TimescaleDB) for temporal data

"How are these entities connected? Find N-hop relationships"
  → Graph database (Neo4j, Neptune)`}</CodeBox>

        <SubSubTitle>Questions 2 and 3 — consistency guarantees, and genuine scale</SubSubTitle>
        <CodeBox label="Selection framework, questions 2 and 3 — consistency and scale">{`QUESTION 2: How strong must the consistency guarantees be?

  "Financial transactions — partial updates are catastrophic"
    → Define transaction boundaries and isolation; evaluate candidate databases.
  "Product catalogue — slight staleness is acceptable"
    → Define acceptable staleness and verify the chosen read mode.
  "User session data — stale session is acceptable, availability must be high"
    → Evaluate expiry, durability, failover and security requirements.
  "Delivery GPS events — eventual consistency acceptable"
    → Evaluate read/write consistency, event identity and replay requirements.

QUESTION 3: What scale is genuinely needed?

  Estimate data size, read/write rates, growth, latency targets,
  failure recovery and cost. Benchmark realistic workloads; row count
  alone does not determine the correct database.`}</CodeBox>

        <TryThis>
          Pick one NoSQL database choice your team has already made and run it back
          through these three questions. If the current answers no longer match why
          it was originally chosen — the access pattern changed, or the scale never
          actually arrived — that's worth raising, not just noting.
        </TryThis>

        <SubTitle>The polyglot persistence pattern — using multiple databases together</SubTitle>

        <Para>
          Different parts of an application may benefit from different databases.
          Polyglot persistence adds operational and integration costs, so introduce
          each additional system only when its benefits justify them.
        </Para>

        <SubSubTitle>Five databases, five jobs, at one representative marketplace</SubSubTitle>
        <CodeBox label="Polyglot persistence — fictional marketplace example">{`FICTIONAL MARKETPLACE — illustrative polyglot architecture:

  PostgreSQL (relational):
    → Orders, payments, settlements, user accounts
    → Needs ACID. Cannot tolerate inconsistency. Normalised.

  MongoDB (document):
    → Product catalogue (variable attributes per category)
    → Seller profiles and store configurations
    → Flexible schema — categories change frequently

  Redis (key-value):
    → User sessions (logged in / cart contents)
    → API rate limiting per seller per minute
    → Caching product details (avoid DB hit per page load)
    → Real-time inventory counters (INCR/DECR atomic operations)

  Cassandra (column-family):
    → User activity events (page views, searches, clicks)
    → Notification delivery logs
    → Write-heavy, partition-key access only needed

  Elasticsearch (search index — a fifth type!):
    → Full-text product search ("vintage leather jacket under 200")
    → Inverted index — not relational, not a traditional NoSQL type
    → Synced from MongoDB product catalogue via pipeline`}</CodeBox>

        <SubSubTitle>The data engineer's job across all five systems</SubSubTitle>
        <CodeBox label="The data engineer's role — ingesting from every system in the stack">{`DATA ENGINEER'S ROLE IN THIS ARCHITECTURE:
  → Ingest from ALL five systems into the data lake
  → Each has a different extraction approach:
    PostgreSQL: logical-decoding CDC where supported
    MongoDB:    change streams with retained resume tokens
    Redis:      snapshots or explicitly published application events
    Cassandra:  a compatible connector or supported CDC integration
    Search:     usually ingest from the authoritative source instead
  Each option needs a tested initial snapshot and recovery plan.`}</CodeBox>
      </section>

      <Divider />

      {/* ── Part 06 — DE Ingestion Patterns ─────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 06 — Ingesting From Each Type" />
        <SectionTitle>How Data Engineers Ingest From Each Database Type</SectionTitle>

        <Para>
          Every database type has different capabilities and constraints for data
          extraction. A data engineer who knows only SQL ingestion will be blocked
          when the team needs data from MongoDB or Cassandra. Here are the practical
          extraction patterns for each type.
        </Para>

        <CompareTable
          headers={[
            { label: 'Database Type' },
            { label: 'Best ingestion method', color: '#00e676' },
            { label: 'Incremental approach', color: '#7b61ff' },
            { label: 'Main challenge', color: '#ff4757' },
          ]}
          keys={['type', 'method', 'incremental', 'challenge']}
          rows={[
            {
              type: 'Relational (PostgreSQL)',
              method: 'CDC via Debezium reading WAL logical replication; or JDBC incremental extraction',
              incremental: 'CDC position, or a carefully designed update watermark with reconciliation',
              challenge: 'Monitor slot lag and retained WAL; polling must account for ties, late commits and deletes',
            },
            {
              type: 'Document (MongoDB)',
              method: 'MongoDB Change Streams API for real-time; mongodump or Spark connector for bulk',
              incremental: 'Persist a resume token after durable sink processing; retention limits apply',
              challenge: 'Coordinate snapshot and stream; recover explicitly if the token is no longer resumable',
            },
            {
              type: 'Key-Value (Redis)',
              method: 'Supported snapshot export, or application-published events',
              incremental: 'Streams only contain explicitly published events; retention and consumer recovery matter',
              challenge: 'Persistence is configurable; expiry and non-atomic scans can omit historical state',
            },
            {
              type: 'Column-Family (Cassandra)',
              method: 'Compatible bulk connector or CDC integration for the deployed version',
              incremental: 'Use a supported CDC position and recovery procedure, not writetime() as a universal watermark',
              challenge: 'Handle replay, deletes, retention and reconciliation using source-specific guarantees',
            },
            {
              type: 'Graph (Neo4j)',
              method: 'APOC export procedures (JSON/CSV); Bolt protocol streaming; Neo4j to Kafka connector',
              incremental: 'Supported change capture, or carefully maintained timestamps with reconciliation',
              challenge: 'Graph-native queries do not map naturally to tabular format; flattening relationships for DE use requires design decisions',
            },
          ]}
        />
      </section>

      <Divider />

      {/* ── Misconceptions ────────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="myth">
        <SectionTag text="// Misconceptions" />
        <SectionTitle>Five Misconceptions About SQL and NoSQL</SectionTitle>

        {[
          {
            wrong: '"NoSQL is one thing — you either adopt it or you don\'t"',
            right: 'NoSQL covers multiple overlapping models, including key-value, document, wide-column and graph. Compare specific products and features.',
          },
          {
            wrong: '"MongoDB scales better than PostgreSQL, so it\'s the safer default for a new product"',
            right: 'Neither product is universally the safer or more scalable choice. Test the data model, transaction requirements, workload and operating costs.',
          },
          {
            wrong: '"Cassandra scales well, so it\'s a good fit for an analytics dashboard"',
            right: 'A dashboard with predictable key-based lookups may fit Cassandra; flexible cross-partition aggregation may suit an analytical system better. Evaluate the actual queries.',
          },
          {
            wrong: '"CAP theorem means a well-engineered system can just deliver all three guarantees"',
            right: 'The theorem rules out simultaneously guaranteeing linearizability and its defined availability under partitions. Product labels alone do not describe individual operation guarantees.',
          },
          {
            wrong: '"Since Cassandra and DynamoDB are designed to scale, data extracted from them is already as clean as a relational extract"',
            right: 'All extraction pipelines need source-specific checks for retries, ordering, completeness and reconciliation. A database category does not determine the correct deduplication key.',
          },
        ].map((item, i) => (
          <div key={i} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '20px 24px', marginBottom: 16 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--red)', marginBottom: 8, fontFamily: 'var(--font-mono)' }}>✕ &quot;{item.wrong}&quot;</div>
            <div style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.7 }}>{item.right}</div>
          </div>
        ))}
      </section>

      <Divider />

      {/* ── Part 07 — Real World ─────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="story">
        <SectionTag text="// Part 07 — Real World" />
        <div style={{
          fontSize: 10, fontWeight: 700, letterSpacing: '.12em',
          textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 12,
          fontFamily: 'var(--font-mono)',
        }}>
          💼 What This Looks Like at Work
        </div>
        <SectionTitle>Choosing a Database — A Fictional Architectural Review</SectionTitle>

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
            Fictional scenario — Health-Tech Startup · Architectural Review
          </div>

          <Para>
            A fictional health-tech startup chose its storage early. In the excitement of
            building fast, their backend team chose MongoDB for everything — user accounts,
            appointments, prescriptions, billing, lab results, doctor notes. "NoSQL is
            web-scale," someone said. "We might have millions of users someday."
          </Para>

          <Para>
            Later, their data team was asked to build a monthly
            billing report — total revenue by insurance provider, doctor specialty,
            and city. The report times out; its execution plan and workload need investigation.
          </Para>

          <Para>
            You are brought in as the data engineer to fix this. Your analysis:
          </Para>

          <Para>
            <strong>Investigate:</strong> inspect indexes, query plans, data shape and
            report workload. Specify billing reconciliation and appointment-booking
            invariants before deciding whether any migration is justified.
          </Para>

          <Para>
            <strong>Evaluate options:</strong> improve the existing query or move reporting
            to an analytical system. Compare transaction and constraint support across
            candidates; model booking conflicts explicitly and test concurrent requests.
          </Para>

          <Para>
            <strong>Validate:</strong> benchmark representative data, reconcile financial
            totals, test recovery and concurrency, and protect patient information.
          </Para>

          <Para>
            This scenario illustrates a decision process, not a measured migration
            outcome or a claim that one product cannot support these workloads.
          </Para>
        </div>
      </section>

      <Divider />

      {/* ── Part 08 — Interview Prep ─────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="prep">
        <SectionTag text="// Part 08 — Interview Prep" />
        <SectionTitle>5 Interview Questions — With Complete Answers</SectionTitle>

        {[
          {
            q: 'Q1. When would you choose MongoDB over PostgreSQL for a data source?',
            a: `Compare the actual model, queries, indexes, transactions, consistency, change capture and operational costs. MongoDB can suit entity-centric documents with variable fields; PostgreSQL also supports JSON and relational constraints. Both have transaction capabilities with product-specific behavior. Test representative queries and recovery before deciding.`,
          },
          {
            q: 'Q2. What is the CAP theorem and what does it mean for a data pipeline that reads from Cassandra?',
            a: `Under a partition, the CAP model cannot guarantee both linearizability and availability for every operation. Cassandra's replication and chosen consistency levels influence which operations succeed and what they observe. Its last-write-wins conflict resolution uses mutation timestamps.

For extraction, document the source's read guarantees and supported CDC semantics. Use stable event identities, durable checkpoints, idempotent sink writes, delete handling and reconciliation. A cell's writetime is not a general-purpose complete change log.`,
          },
          {
            q: 'Q3. A team wants to use Cassandra for their analytics dashboard because "it scales well." What would you tell them?',
            a: `Ask for the dashboard's queries. Precomputed key-based lookups can fit a query-driven Cassandra table; flexible scans and aggregations across many partitions may be better served by an analytical engine. Benchmark and account for pipeline freshness and operational cost.`,
          },
          {
            q: 'Q4. How would you extract data from MongoDB into a data lake incrementally?',
            a: `For a supported replica set or sharded cluster, coordinate an initial snapshot with a change stream so changes during the snapshot are not lost. Persist the resume token only after the sink has durably processed the corresponding event; make replay idempotent and handle deletes. Monitor lag and oplog retention. If a token is no longer resumable, alert and follow a tested resnapshot and reconciliation procedure.

An _id watermark does not capture updates or deletes and ObjectId ordering is not a universal commit order. An updatedAt poll requires a reliable source contract, tie handling, late-write strategy, delete handling and reconciliation; it is not automatically equivalent to CDC.`,
          },
          {
            q: 'Q5. What is the difference between a graph database and a relational database with JOINs for relationship data?',
            a: `Both models represent relationships. A graph query can express multi-hop paths naturally; SQL can express joins and recursive queries, often using indexes. Either approach may encounter rapidly expanding intermediate results. Compare query semantics, indexes, data connectivity and measured plans rather than assuming a universal winner.`,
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
            q: 'Reaching for $where in MongoDB or ALLOW FILTERING in Cassandra because it "makes the query work"',
            a: 'Server-side JavaScript and filtering can be expensive or restricted. Prefer suitable native predicates and indexes, and inspect the plan; filtering cost depends on the query and data.',
          },
          {
            q: 'Querying Cassandra by a clustering key without providing the partition key',
            a: 'Without a suitable partition restriction or index, a query may be rejected or require costly filtering. Check the actual CQL restrictions and plan for your version.',
          },
          {
            q: 'Using plain insert instead of upsert on a pipeline that might rerun against a uniquely-indexed MongoDB collection',
            a: 'An upsert can help, but idempotency also depends on a stable key, operation semantics and event ordering. Incrementing a counter or applying an older update again can still produce wrong results.',
          },
          {
            q: 'Running an open-ended graph traversal with no hop limit',
            a: 'Unbounded traversals can explore large numbers of paths. Set bounds appropriate to the question, filter early where possible, and inspect the query plan.',
          },
          {
            q: 'Assuming replay and deduplication are solved by the database category',
            a: 'Define stable event identities and ordering, account for deletes, and reconcile source and sink. Deduplication alone cannot recover missing changes.',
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
            error: `MongoDB query using $where is rejected or runs slowly`,
            cause: 'Server-side JavaScript may be disabled or restricted, and $where itself cannot use an index.',
            fix: 'Where possible, replace {$where: "this.amount > 500"} with {amount: {$gt: 500}}. Create an appropriate index and inspect the execution plan; an operator alone does not guarantee index use.',
          },
          {
            error: `Cassandra InvalidRequest: query may involve data filtering`,
            cause: 'The query lacks a suitable restriction or index for the requested access pattern.',
            fix: 'Review the complete partition key, query restrictions and available indexes. Consider a query-specific table; assess filtering with realistic data rather than assuming it is safe.',
          },
          {
            error: `Redis connection pool exhausted — TimeoutError: Command timed out after 100ms waiting for a connection from the pool`,
            cause: 'The application or pipeline is creating more Redis connections than the pool allows. Each request that cannot get a connection from the pool waits until one is freed or the timeout expires. This happens when: connection pool size is too small for concurrent load, connections are not being returned to the pool (missing finally block or context manager), or Redis server is slow and connections are held longer than usual.',
            fix: 'Release resources using the client library’s documented lifecycle, inspect server latency and pool utilization, and size the pool for measured concurrency. Avoid depending on private client attributes.',
          },
          {
            error: `Neo4j MemoryLimitExceededException: An estimation of the memory required to execute the query exceeded allowed limits — consider using LIMIT or SKIP`,
            cause: 'A Cypher traversal query is attempting to load a very large subgraph into memory for processing. This often happens with open-ended traversal patterns like MATCH (n)-[*]->(m) with no depth limit, or MATCH queries that return millions of nodes before filtering.',
            fix: 'Bound traversal depth where appropriate, filter early and inspect the execution plan. LIMIT does not necessarily bound all intermediate work; evaluate supported export options for bulk extraction.',
          },
          {
            error: `DuplicateKeyError: E11000 duplicate key error collection: orders.order_events index: order_id_1 dup key: {order_id: 9284751}`,
            cause: 'A MongoDB collection has a unique index on order_id, and the pipeline is attempting to insert a document with an order_id that already exists. This happens during pipeline reruns that re-process already-ingested records, or when the source system generates duplicate events.',
            fix: 'Use a stable event or entity key and an idempotent write strategy. An upsert may help, but also handle concurrent and out-of-order updates; distinct events must not be collapsed into one order.',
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

      <DEWorkshop title="Choose a store from access patterns"
        objective="Compare data stores using query shape, consistency, transaction scope and operational requirements."
        prerequisites="Database internals and the difference between a key lookup, a join and an analytical scan.">
        <p>A checkout service needs a conditional inventory decrement. An account page needs a user's latest preferences. Finance needs revenue by month across every customer. These are different access patterns; selecting one fashionable database for all three does not remove their different requirements.</p>
        <WorkshopCode>{`Operation                 Requirement to establish before choosing a store
Reserve last item         Atomic conditional write; prevent overselling
Read preferences          Key lookup latency; acceptable stale-read window
Monthly revenue           Large scans, exact amounts, joins and reconciled totals
Update customer address   Which copies exist, and how do they converge?
Replay a change feed      Ordering, delete representation, lag and retention`}</WorkshopCode>
        <p>SQL describes a query language, while relational and document describe data models. Many systems cross those boundaries. A document store can validate schemas and offer transactions; a relational store can keep JSON; a key-value service may support strong reads or transactional operations with specific limits. Verify the chosen operation and consistency mode instead of inferring guarantees from “NoSQL.”</p>
        <h3>Practice: repair denormalized copies</h3>
        <p>A customer address is copied into a profile document, a search index and historical orders. The customer edits the profile. Decide which copies should change and how a pipeline verifies convergence.</p>
        <WorkshopAnswer>
          <p>The current profile and search representation may need updates, but an order's shipping address may intentionally remain the address used at purchase. Name those meanings separately. Send versioned changes, make updates idempotent, observe propagation lag and periodically reconcile current-state copies. Do not overwrite historical facts merely because a current entity changed.</p>
          <p>Assessment: state the transaction boundary for inventory reservation, the acceptable staleness for profile reads and the extraction method that keeps analytical scans off the checkout database.</p>
        </WorkshopAnswer>
        <h3>Practice: replay without losing newer state</h3>
        <p>This self-contained simulation uses stable event IDs and per-entity versions. It includes a replay, a late older update, and a delete. Real pipelines also need a durable checkpoint, a source-defined ordering contract, retained history, and recovery after retention expires.</p>
        <WorkshopCode language="python" expectedOutput={"current={}\nprocessed_events=4"}>{`events = [
    ("e1", "customer-1", 1, "old address"),
    ("e2", "customer-1", 2, "new address"),
    ("e2", "customer-1", 2, "new address"),  # replay
    ("e3", "customer-1", 3, None),           # delete
    ("e4", "customer-1", 1, "old address"),  # delayed older change
]
seen = set()
versions = {}
current = {}
for event_id, key, version, value in events:
    if event_id in seen:
        continue
    if version > versions.get(key, 0):
        versions[key] = version  # retain tombstone version after deletion
        if value is None:
            current.pop(key, None)
        else:
            current[key] = value
    seen.add(event_id)
print(f"current={current}")
print(f"processed_events={len(seen)}")`}</WorkshopCode>
        <p>In production, persist the sink state, event identity, and checkpoint consistently; this in-memory example does not survive a restart.</p>
        <p>Further reading: <a href="/learn/data-engineering/distributed-systems">consistency and replication</a> and <a href="/learn/data-engineering/slowly-changing-dimensions">historical dimensions</a>.</p>
        <p>Primary references: <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadConsistency.html">DynamoDB read consistency</a>, <a href="https://www.mongodb.com/docs/manual/changeStreams/">MongoDB change streams</a>, <a href="https://cassandra.apache.org/doc/stable/cassandra/architecture/dynamo.html">Cassandra replication</a>, and <a href="https://redis.io/docs/latest/operate/oss_and_stack/management/persistence/">Redis persistence</a>.</p>
      </DEWorkshop>

      <KeyTakeaways items={[
        'SQL is a language; compare database models and products by access patterns, transaction guarantees, recovery, cost and team expertise.',
        'Key-value, document, wide-column and graph are useful model categories, but their capabilities overlap and vary by product.',
        'Redis offers multiple data structures and configurable persistence; assess durability and recovery rather than assuming it is cache-only.',
        'Document databases can support validation, aggregations and transactions. Embedding requires clear rules for updating copies.',
        'Cassandra uses partition and clustering keys; replicas and consistency settings affect reads, writes and availability.',
        'Graph and relational queries both require measurement; traversal depth and connectivity can produce large intermediate results.',
        'CAP describes the impossibility of guaranteeing both linearizability and its defined availability under partitions, not a universal product label.',
        'Coordinate snapshots with change capture, persist checkpoints after durable processing, handle replay and deletes, and reconcile.',
        'Additional databases add operational complexity. Benchmark realistic workloads before introducing them.',
      ]} />


      {/* ── Next Module CTA ──────────────────────────────────────────────── */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '24px', marginTop: 40 }}>
        <p style={{ fontSize: 10, color: 'var(--muted)', letterSpacing: '.12em', textTransform: 'uppercase', fontFamily: 'var(--font-mono)', fontWeight: 700, margin: '0 0 10px' }}>
          What comes next
        </p>
        <p style={{ fontSize: 15, color: 'var(--text)', lineHeight: 1.85, margin: '0 0 20px' }}>
          Lesson 11 compares the three main enterprise data storage strategies — the traditional warehouse, the data lake, and the emerging lakehouse — with honest trade-offs for each.
        </p>
        <Link href="/learn/data-engineering/warehouse-lake-lakehouse" style={{ background: '#00e676', color: '#000', padding: '11px 24px', borderRadius: 7, fontWeight: 700, fontSize: 13, textDecoration: 'none', display: 'inline-block' }}>
          Lesson 11 → Data Warehouse vs Data Lake vs Lakehouse
        </Link>
      </div>
    </LearnLayout>
  )
}
