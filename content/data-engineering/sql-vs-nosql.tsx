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
          A more useful question than picking a side is:
          <strong> what are the access patterns, consistency needs, and operational
          constraints, and which system serves them best?</strong> SQL is a query
          language, whereas relational and document describe data models.
          Capabilities overlap, and some production systems use multiple stores.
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
                Model <strong style={{ color: 'var(--text)' }}>data as relations</strong> and commonly
                support SQL, joins, transactions, and declarative constraints.
                Guarantees depend on the database, schema, isolation, and configuration;
                flexible queries still need appropriate design and resources.
              </div>
            </div>
            <div>
              <div style={{
                fontSize: 11, fontWeight: 700, color: '#7b61ff',
                fontFamily: 'var(--font-mono)', letterSpacing: '.1em',
                textTransform: 'uppercase', marginBottom: 8,
              }}>Non-relational (NoSQL) databases</div>
              <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.8 }}>
                Include <strong style={{ color: 'var(--text)' }}>several data models</strong> with
                different query, transaction, consistency, and scaling capabilities.
                Some support flexible queries, schema validation, and ACID transactions;
                evaluate each product and configuration rather than assuming a trade-off.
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
          insight: organise data into <strong>relations</strong> (roughly, tables of
          rows and columns). SQL, developed later, provides declarative queries
          including joins. It permits varied queries, but indexes, data layout,
          resources, and query complexity still determine their practical cost.
        </Para>

        <SubTitle>The core properties of relational databases</SubTitle>

        {[
          {
            prop: 'Schema enforcement',
            color: '#00e676',
            detail: 'Tables have defined columns and types, and the database enforces declared constraints. That does not automatically validate every business rule or guarantee the accuracy of source data.',
          },
          {
            prop: 'Referential integrity',
            color: '#7b61ff',
            detail: 'When declared and enforced, a foreign key can prevent an order from referencing a nonexistent customer. NULL handling, deferred checks, and engine settings matter. Undeclared relationships do not gain that protection automatically.',
          },
          {
            prop: 'ACID transactions',
            color: '#f97316',
            detail: 'Multiple operations across tables can be grouped in one atomic transaction. Correct error handling, isolation, constraints and business logic are still necessary; a transaction does not automatically make external side effects atomic.',
          },
          {
            prop: 'Flexible ad-hoc queries',
            color: '#4285f4',
            detail: 'SQL supports varied filters, JOINs, aggregations, and ordering. The same model can answer many questions, although performance and query capabilities depend on the engine, indexes, data, and resources.',
          },
          {
            prop: 'Normalisation',
            color: '#facc15',
            detail: 'Normalization can reduce unnecessary duplication: a customer name might live in customers and be referenced from orders. Historical snapshots and other intentional denormalization can still be appropriate.',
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
          The relational model's greatest strength — flexible querying through
          arbitrary JOINs — can also introduce costs at scale. A database may use
          hash, merge, or nested-loop joins, among other strategies, depending on
          indexes and statistics. Some workloads benefit from denormalization or
          partitioning, while relational systems can also scale to large workloads;
          measure the particular query rather than assuming a universal limit.
        </Para>

        <Para>
          The other limitation: rigid schema. When your data is genuinely variable
          in structure — a product catalogue where each product category has
          different attributes — a single wide table can contain many NULLs.
          Alternatives include related subtype tables, JSON columns, or EAV
          (Entity-Attribute-Value), each with its own validation and query trade-offs.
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
        <Output>{`Illustrative expanded catalogue (not a measured production schema):
A clothing row has 40+ NULL columns for electronics/books/food fields
Adding a new category requires ALTER TABLE (schema migration)
Table has 80+ columns, 75% NULL for any given row`}</Output>

        <SubSubTitle>The document database alternative — no forced-NULL columns</SubSubTitle>
        <CodeBox label="Document database solution — only the fields relevant to each product">{`Document database solution (MongoDB):
  Electronics product: {"id":1, "name":"iPhone 15", "ram":"6GB", "storage":"128GB"}
  Clothing product:    {"id":2, "name":"Cotton T-Shirt", "size":"M", "fabric":"cotton"}
  Each document contains only the fields relevant to it.
  New categories may be added without a fixed-column migration.
  Collection validators and application consumers may still need changes.`}</CodeBox>
      </section>

      <Divider />

      {/* ── Part 03 — The Four NoSQL Families ───────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 03 — The Four NoSQL Families" />
        <SectionTitle>NoSQL Is Not One Thing — It Is Four Completely Different Things</SectionTitle>

        <Para>
          "NoSQL" is an umbrella term that includes several data models. Four
          useful families are key-value, document, wide-column, and graph, though
          products can support multiple models and other categories exist.
          Compare the actual operations, guarantees, and workload of each system.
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
              The basic key-value model stores and retrieves values by key.
              Implementations may be local or distributed and may offer richer
              structures or query capabilities. Redis, for example, supports{' '}
              <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>SET</code>,{' '}
              <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>GET</code>, and{' '}
              <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>DEL</code>,
              as well as many other commands.
            </Para>

            <Para>
              Redis primarily serves data from memory, and performance depends on
              commands, network, hardware, persistence, and workload. Basic key
              lookup differs from querying arbitrary values; additional data
              structures and search capabilities can support other access patterns.
              Persistence can be configured with snapshots, an append-only file, or both.
            </Para>

            <SubSubTitle>Basic operations and Redis's richer data structures</SubSubTitle>
            <CodeBox label="Redis operations — strings, hashes, lists, sets, sorted sets">{`Redis operations:
  SET session:user_4201938 '{"user_id":4201938,"name":"Emily","cart":[]}' EX 3600
  GET session:user_4201938  → returns the JSON string (or nil if expired)
  DEL session:user_4201938

  # Example fixed-window counter, called once per request:
  EVAL "local n = redis.call('INCR', KEYS[1]); if n == 1 then redis.call('EXPIRE', KEYS[1], 60) end; return n" 1 rate_limit:ip_192.168.1.1
  # The application rejects the request when the returned count exceeds
  # its configured limit. The window starts with the first request.
  # Repeating SET key 0 on each request would reset the counter.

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
  ✓ Feature store serving (measure actual latency against your requirements)

AVOID FOR:
  △ Complex relationships or JOINs may need another model or search capability
  △ As a primary store, evaluate persistence, recovery, failover and data-loss budget
  △ Multi-key operations and cluster behavior depend on command and key placement`}</CodeBox>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 10 }}>
              {[
                { label: 'Best databases', value: 'Redis, DynamoDB (key-value mode), Memcached' },
                { label: 'Read speed', value: 'Often low-latency; measure the deployed workload' },
                { label: 'Write speed', value: 'Depends on command, load, network and persistence' },
                { label: 'Query flexibility', value: 'Key access plus data structures and optional search capabilities' },
                { label: 'DE ingestion', value: 'Snapshots or application-published Streams, depending on requirements' },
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
          <Para>
            The counter and its initial expiry are set in one Redis script to avoid
            a client failure between separate INCR and EXPIRE calls. This is a fixed
            window, not a sliding-window limiter. Choose a failure policy, key
            identity, eviction and failover behavior, and test concurrency before
            relying on it for enforcement. See the <a href="https://redis.io/docs/latest/commands/incr/">Redis counter and rate-limiter documentation</a>.
          </Para>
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
              Each document can have a different structure by default; MongoDB can
              enforce collection validation rules when configured.
              A document can contain nested objects and arrays, so an entire entity and
              all its related data can be stored as one document rather than spread across
              multiple related tables.
            </Para>

            <Para>
              A useful design insight is to embed data that is commonly read together.
              A product document can include its price, images, and a review summary
              in one read; keeping all individual reviews in the same document may
              introduce size and update concerns. A relational design can use joins
              or precomputed views. Compare each approach with the actual workload.
            </Para>

            <SubSubTitle>The same product, five relational tables vs one document</SubSubTitle>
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
  → 5 tables, 4 joins in one SQL statement; the plan and round trips vary.
  Joining multiple one-to-many tables can multiply rows; aggregate carefully.`}</CodeBox>

            <SubSubTitle>The MongoDB document — one read, no joins</SubSubTitle>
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

Query to get the same product: db.products.findOne({_id: "SKU-00283741"})
→ 1 document read for the embedded fields; latency depends on the workload.
  This document contains a review summary, not all individual reviews.

MONGODB QUERY LANGUAGE:
  db.products.find({category: "Electronics > Smartphones", price: {$lt: 1000}})
  db.products.find({"attributes.ram": "8GB"}).sort({price: 1}).limit(20)
  db.products.updateOne({_id: "SKU-00283741"}, {$set: {price: 749}})`}</CodeBox>

            <SubTitle>Where document stores break down</SubTitle>
            <Para>
              Document stores are fast when you query by document ID or a known
              field, particularly with suitable indexes. Search, aggregation, and
              joins across collections are also possible, but their performance
              depends on indexes, data distribution, query design, and the engine.
              Compare representative workloads rather than assuming one model wins.
            </Para>

            <Para>
              The deeper problem: documents that store related data together
              (embedding) become inconsistent when that data changes. If a user's name
              is embedded in every review they wrote, updating the name requires
              updating many copies or accepting a period of inconsistency. MongoDB
              supports multi-document transactions, but they have operational costs
              and limits. Embedding versus referencing depends on access patterns,
              update frequency, consistency needs, and document size.
            </Para>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 10 }}>
              {[
                { label: 'Best databases', value: 'MongoDB, Firestore, CouchDB, Amazon DocumentDB' },
                { label: 'Best for', value: 'Product catalogues, user profiles, CMS content, configs' },
                { label: 'Evaluate carefully', value: 'Cross-document workloads, consistency requirements and frequent relationship updates' },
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
              Column-family stores (also called wide-column stores) are the most
              complex NoSQL family to understand. Despite having "column" in
              the name, their partition-oriented model is different from columnar
              analytics storage such as Parquet. Cassandra is often used for
              partition-oriented, write-heavy workloads; actual scalability and
              query flexibility depend on the workload and configuration.
            </Para>

            <Para>
              The key design principle: data is organised by a <strong>partition key</strong>
              (determines which replicas own a partition) and optional <strong>clustering
              columns</strong> (determine ordering within it). A partition can have
              multiple replicas. Partition-key queries are a common efficient
              pattern; indexes, token-range scans, and filtering allow other patterns
              with different costs and restrictions.
            </Para>

            <SubSubTitle>Designing the table around the query, not the entity</SubSubTitle>
            <CodeBox label="Cassandra table design, write path, and read path">{`PROBLEM: Store delivery tracking events for millions of deliveries.
  Requirements:
    - Illustrative target: high-volume GPS events (not an Uber Eats benchmark)
    - Read all events for a specific delivery in time order
    - Events never updated once written

CASSANDRA TABLE DESIGN (designed around the query, not the entity):
  CREATE TABLE delivery_events (
    delivery_id    UUID,          -- partition key: maps to replica set
    event_time     TIMESTAMP,     -- clustering key: sorted order within partition
    event_type     TEXT,          -- 'pickup', 'in_transit', 'delivered', 'failed'
    lat            DOUBLE,
    lng            DOUBLE,
    agent_id       UUID,
    PRIMARY KEY (delivery_id, event_time)
  ) WITH CLUSTERING ORDER BY (event_time ASC);

WRITE (an example event):
  INSERT INTO delivery_events (delivery_id, event_time, event_type, lat, lng, agent_id)
  VALUES (9f8e7d6c-1234-4567-89ab-0123456789ab, '2026-03-17 20:05:00+0000',
          'in_transit', 30.2672, -97.7431, 12345678-1234-4567-89ab-0123456789ab);

READ (targets the partition and a clustering-key range):
  SELECT * FROM delivery_events
  WHERE delivery_id = 9f8e7d6c-1234-4567-89ab-0123456789ab
  AND event_time >= '2026-03-17 20:00:00+0000';

Two events with the same delivery_id and event_time address the same
primary key. Add a suitable tie-breaker if timestamps can collide.`}</CodeBox>

            <SubSubTitle>What Cassandra refuses to do, and the "one table per query" rule</SubSubTitle>
            <CodeBox label="What Cassandra cannot do efficiently, and the design rule that follows">{`WHAT CASSANDRA CANNOT DO EFFICIENTLY:
  -- "Find all deliveries that failed today"
  SELECT * FROM delivery_events WHERE event_type = 'failed';
  → Without a suitable index or allowed filtering, Cassandra rejects the query.
  → Consider a query-specific table or a supported index, and measure its cost.

CASSANDRA GUIDELINE: design tables around important query patterns.
  "Get events for delivery X" → delivery_events table (above)
  "Get failed deliveries today" → failed_deliveries_by_date table
  "Get all deliveries for agent Y" → deliveries_by_agent table
  Data is often stored multiple times in different tables for different queries.`}</CodeBox>

            <Callout type="info">
              <strong>The Cassandra mental model shift:</strong> In a relational database,
              normalized entity models can support many queries. In Cassandra, design
              partition and clustering keys around important queries; indexes and
              additional tables offer other choices with their own costs.
              This is the single most important thing to understand about column-family stores.
            </Callout>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 10 }}>
              {[
                { label: 'Examples', value: 'Apache Cassandra, HBase, ScyllaDB; DynamoDB is a related key-value/document service' },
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
              Graph databases store data as nodes (entities) and edges (relationships
              between entities).               Relationships are first-class objects in a property-graph model.
              Implementations vary, but graph access can suit traversal workloads —
              following connections
              across a social network, finding fraud rings, or recommending products
              through association chains.
            </Para>

            <Para>
              The problem that graph databases solve: in a relational database, a
              query that asks "find all friends of friends of user X who have purchased
              product Y in the last 30 days" can be expressed with relational joins
              or graph traversal. The number of paths can grow quickly in either
              model; indexes, branching, query shape, implementation, and hardware
              affect actual performance.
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

The same relationship question can be expressed using SQL joins.
Neither joins nor graph traversal guarantee a particular runtime:
compare indexed plans, branching, result size, and measured latency.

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
          Lynch in 2002, makes a precise claim about distributed databases:
          in its formal model, a distributed read/write system cannot guarantee both
          linearizability and availability when network partitions occur.
          Understanding the assumptions helps explain failure behavior; it does not
          classify every feature or configuration of a product with one label.
        </Para>

        <HighlightBox>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 20 }}>
            {[
              {
                letter: 'C',
                name: 'Consistency',
                color: '#00e676',
                def: 'CAP consistency means linearizability: completed operations appear to occur atomically in an order consistent with real time. It is not the same as ACID consistency.',
                example: 'You update your cart. The next page load shows the updated cart, not the old one.',
              },
              {
                letter: 'A',
                name: 'Availability',
                color: '#7b61ff',
                def: 'In the theorem, every request to a non-failing node eventually receives a non-error response. This is stronger and more specific than an uptime percentage or a latency SLA.',
                example: 'Even if one data centre is unreachable, the app keeps working — maybe with slightly stale data.',
              },
              {
                letter: 'P',
                name: 'Partition Tolerance',
                color: '#f97316',
                def: 'The model allows messages between parts of the system to be lost or delayed. A real network can partition; applications must decide what behavior is acceptable during the failure.',
                example: 'A network split can isolate two data centres; some operations may fail or wait.',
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
          During a partition, a design that preserves linearizability may reject
          or delay some requests; a design that remains available under CAP's
          definition may return results that are not linearizable. Actual behavior
          varies by operation, replica placement, read and write settings, quorum,
          and failure. Ordinary eventual consistency and ordinary availability
          metrics are not interchangeable with CAP's formal definitions.
        </Para>

        <CompareTable
          headers={[
            { label: 'Database' },
            { label: 'Type', color: '#00e676' },
            { label: 'Partition behaviour', color: '#7b61ff' },
            { label: 'Why this matters to DEs', color: '#f97316' },
          ]}
          keys={['db', 'type', 'behaviour', 'de']}
          rows={[
            {
              db: 'PostgreSQL',
              type: 'Primary + replicas',
              behaviour: 'Primary and failover behavior depend on replication and HA configuration; a partition does not inherently stop an isolated primary from accepting writes.',
              de: 'Account for failover, fencing, replication lag, durability settings and CDC recovery.',
            },
            {
              db: 'MongoDB (default)',
              type: 'Replica set',
              behaviour: 'Read preference, read concern, write concern and election behavior determine the guarantees; primary reads alone do not imply linearizability.',
              de: 'Use documented change stream and snapshot settings; monitor resume history and lag.',
            },
            {
              db: 'Cassandra',
              type: 'Tunable consistency',
              behaviour: 'Read/write consistency levels, replicas and partition location affect whether operations succeed and what versions can be observed.',
              de: 'Track source keys, versions and replay semantics; deduplicate only when the ingestion contract calls for it.',
            },
            {
              db: 'DynamoDB',
              type: 'Read modes vary',
              behaviour: 'Tables and local secondary indexes support eventual or strong reads; global secondary indexes and streams are eventually consistent.',
              de: 'Choose consistency and cost for the requirement; a strongly consistent scan is not a table-wide point-in-time snapshot.',
            },
            {
              db: 'Redis Cluster',
              type: 'Cluster + replicas',
              behaviour: 'Availability and data loss depend on slot ownership, failover, replication and configuration; some keys or operations may be unavailable.',
              de: 'Plan fallback, recovery, timeout and retry behavior rather than assuming every partition is available.',
            },
          ]}
        />

        <TryThis>
          For each source, document the specific read and write operation, configured
          consistency, partition behavior, lag tolerance, and recovery strategy.
          Decide how to detect replay or duplicates from the actual source and
          connector contract; a CAP label alone does not determine that behavior.
        </TryThis>
      </section>

      <Divider />

      {/* ── Part 05 — Decision Framework ─────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 05 — The Decision Framework" />
        <SectionTitle>How to Choose the Right Database for Any Use Case</SectionTitle>

        <Para>
          These three questions provide a starting point for choosing a database.
          Access patterns, consistency, and scale matter alongside operational
          expertise, existing systems, security, cost, and migration constraints.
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
  → Column-family (Cassandra); DynamoDB is a key-value/document service
  → Time-series (InfluxDB, TimescaleDB) for temporal data

"How are these entities connected? Find N-hop relationships"
  → Graph database (Neo4j, Neptune)`}</CodeBox>

        <SubSubTitle>Questions 2 and 3 — consistency guarantees, and genuine scale</SubSubTitle>
        <CodeBox label="Selection framework, questions 2 and 3 — consistency and scale">{`QUESTION 2: How strong must the consistency guarantees be?

  "Financial transactions — partial updates are catastrophic"
    → Evaluate the transaction boundary, isolation and durability; multiple
      products support ACID transactions with different limits.
  "Product catalogue — slight staleness is acceptable"
    → Consider documented read modes and stale-data tolerance.
  "User session data — stale session is acceptable, availability must be high"
    → Evaluate expiry, persistence, failover and session security.
  "Delivery GPS events — eventual consistency acceptable"
    → Evaluate Cassandra consistency levels and availability needs.

QUESTION 3: What scale is genuinely needed?

  10M, 100M or 1B rows alone do not determine the answer.
  Measure row size, throughput, latency, indexes, query complexity,
  retention, distribution, operational skills and cost.
  PostgreSQL, Cassandra and warehouses can each fit different large workloads.

  Rule: start with requirements and benchmark plausible options;
        count the operational cost of every additional system.`}</CodeBox>

        <TryThis>
          Pick one NoSQL database choice your team has already made and run it back
          through these three questions. If the current answers no longer match why
          it was originally chosen — the access pattern changed, or the scale never
          actually arrived — that's worth raising, not just noting.
        </TryThis>

        <SubTitle>The polyglot persistence pattern — using multiple databases together</SubTitle>

        <Para>
          Different parts of an application can have different access patterns and
          consistency requirements. Polyglot persistence uses multiple stores where
          their benefits justify the additional operations and integration cost.
        </Para>

        <SubSubTitle>Five databases, five jobs, at one representative marketplace</SubSubTitle>
        <CodeBox label="Polyglot persistence — illustrative marketplace architecture">{`HYPOTHETICAL e-commerce marketplace — not a claim about Etsy's architecture:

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
    PostgreSQL: CDC via Debezium WAL reading
    MongoDB:    Change streams API
    Redis:      Periodic snapshots (no built-in CDC)
    Cassandra:  configured CDC consumer or Spark Cassandra Connector bulk export
    Elasticsearch: supported bulk extraction; check the version's pagination guidance

Each method has its own consistency, retention, replay, and operational limits.`}</CodeBox>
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
              incremental: 'CDC offset/LSN; or a reliable updated_at watermark with overlap and tie handling',
              challenge: 'Monitor slot lag and WAL disk usage; timestamp polling needs a deletion and reconciliation strategy',
            },
            {
              type: 'Document (MongoDB)',
              method: 'MongoDB Change Streams API for real-time; mongodump or Spark connector for bulk',
              incremental: 'Persist a change stream resume token; alternatively use a reliable updatedAt watermark',
              challenge: 'Resume requires retained history; timestamp polling needs deletion handling and reconciliation',
            },
            {
              type: 'Key-Value (Redis)',
              method: 'Supported snapshot export, application-published Redis Streams, or SCAN for selected keys',
              incremental: 'Streams can carry events when the application publishes them; verify retention and consumer recovery',
              challenge: 'SCAN is not a consistent snapshot and may return duplicates; expiry and persistence configuration matter',
            },
            {
              type: 'Column-Family (Cassandra)',
              method: 'Spark Cassandra Connector for bulk extraction; a compatible CDC consumer for enabled tables',
              incremental: 'CDC consumes commit-log data; writetime() is per-cell metadata, not a complete change feed',
              challenge: 'Plan deletes, replay and reconciliation; monitor CDC disk consumption and configured consistency',
            },
            {
              type: 'Graph (Neo4j)',
              method: 'APOC export procedures (JSON/CSV); Bolt protocol streaming; Neo4j to Kafka connector',
              incremental: 'Supported change capture for the deployed version; or reliable timestamp properties',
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
            right: 'Key-value, document, wide-column, and graph are useful families, but products can support multiple models. Compare actual query patterns, consistency, transactions and operations rather than treating NoSQL as one uniform choice.',
          },
          {
            wrong: '"MongoDB scales better than PostgreSQL, so it\'s the safer default for a new product"',
            right: 'The illustrative startup scenario compares competing designs, not a measured product benchmark. PostgreSQL and MongoDB have different modeling and operational trade-offs; test the actual workload and required guarantees.',
          },
          {
            wrong: '"Cassandra scales well, so it\'s a good fit for an analytics dashboard"',
            right: 'Cassandra can serve dashboards built around suitable precomputed queries, but flexible cross-partition analytics may need additional systems. Evaluate the queries, consistency and operational costs.',
          },
          {
            wrong: '"CAP theorem means a well-engineered system can just deliver all three guarantees"',
            right: 'Under CAP’s assumptions, a partition prevents a system from guaranteeing both linearizability and availability. Product behavior varies by operation, settings and failure; simple product-wide labels hide these details.',
          },
          {
            wrong: '"Since Cassandra and DynamoDB are designed to scale, data extracted from them is already as clean as a relational extract"',
            right: 'Any pipeline must account for source consistency and its connector’s retry, snapshot and replay semantics. Deduplication is useful when duplicate delivery is possible, but it does not repair every stale read or guarantee a consistent snapshot.',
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
        <SectionTitle>Choosing a Database — An Illustrative Architectural Review</SectionTitle>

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
            Hypothetical Scenario — Health-Tech Startup · Architectural Review
          </div>

          <Para>
            A health-tech startup joined an accelerator in 2023. In the excitement of
            building fast, their backend team chose MongoDB for everything — user accounts,
            appointments, prescriptions, billing, lab results, doctor notes. "NoSQL is
            web-scale," someone said. "We might have millions of users someday."
          </Para>

          <Para>
            By 2025 they had 80,000 users. Their data team was asked to build a monthly
            billing report — total revenue by insurance provider, doctor specialty,
            and city. In this fictional example, the query took 45 seconds across
            2 million documents and sometimes exceeded the team's timeout.
            The numbers are illustrative, not a measured comparison of products.
          </Para>

          <Para>
            You are brought in as the data engineer to fix this. Your analysis:
          </Para>

          <Para>
            <strong>The questions to investigate:</strong> Variable patient records
            and notes may fit a document model, while billing relationships and
            appointment booking require carefully designed constraints and transaction
            boundaries. MongoDB supports transactions; PostgreSQL can store JSON.
            Compare real queries, integrity requirements, team skills and costs.
          </Para>

          <Para>
            <strong>What you recommend:</strong> Migrate billing and appointment data to
            PostgreSQL, which has proper FOREIGN KEY constraints, fast aggregation on
            indexed columns, and ACID transactions for booking operations. Keep patient
            records and doctor notes in MongoDB where the flexible schema genuinely adds
            value. Build a data pipeline that ingests from both into Snowflake for
            reporting. This is one possible design, not an automatic requirement.
          </Para>

          <Para>
            <strong>Hypothetical outcome to measure:</strong> The team targets an
            800-millisecond report in Snowflake and fewer double bookings. Neither
            outcome follows automatically from the products: measure a comparable
            workload and enforce booking invariants with an appropriate constraint
            or concurrency design, tests, and operational safeguards.
          </Para>

          <Para>
            The lesson: identify the actual bottleneck and test alternatives before
            undertaking a migration. Either model requires deliberate transaction,
            integrity, privacy, and recovery design.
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
            a: `I would compare MongoDB and PostgreSQL against access patterns, transaction boundaries, schema evolution, scale, team skills, and cost. Variable documents and entity-oriented reads can make MongoDB attractive; PostgreSQL also supports JSON, and MongoDB supports queries across documents.

One example is an e-commerce product catalogue. Electronics, clothing, and food have different attributes. A single wide relational table could contain many NULLs; subtype tables or JSON columns are alternatives. MongoDB can store category-specific document fields, but validators and application consumers may still need migration when the model changes.

For billing or financial transactions, compare transaction semantics, declared constraints, integrity enforcement, and measured workloads. MongoDB supports multi-document transactions but does not provide the same foreign-key mechanism as PostgreSQL. MongoDB change streams and PostgreSQL logical decoding are both possible incremental-ingestion approaches, each with retention and recovery requirements.`,
          },
          {
            q: 'Q2. What is the CAP theorem and what does it mean for a data pipeline that reads from Cassandra?',
            a: `Under CAP's formal assumptions, a partitioned distributed read/write system cannot guarantee both linearizability and availability. Availability means every request to a non-failing node eventually gets a non-error response; it is not the same as a service uptime percentage.

Cassandra offers tunable read and write consistency levels. Whether a request succeeds during a partition depends on replica placement and the chosen level. Consult the guarantees for the exact operation rather than assigning one label to every Cassandra request.

For a data pipeline, replicas can temporarily differ. Cassandra uses timestamp-based last-write-wins reconciliation for mutations, including at the cell level; its coordinator and consistency level influence the response. A timestamp is not necessarily a business event order.

Second, duplicate events can arise from a connector's snapshot, replay, or retry contract. Cassandra's primary key identifies a row; retrying an upsert with the same key does not by itself prove duplicate rows exist. Non-idempotent operations have different retry risks.

The practical implication: preserve source primary keys, event identifiers, ordering and delete information where available. Make downstream processing idempotent and reconcile according to the connector contract; per-cell writetime() is not a universal row-level ordering or deletion marker.`,
          },
          {
            q: 'Q3. A team wants to use Cassandra for their analytics dashboard because "it scales well." What would you tell them?',
            a: `            I would compare the dashboard's specific queries with Cassandra's access patterns; a modeled or precomputed dashboard may fit, while flexible cross-partition analysis may need a different design.

Cassandra distributes partitions across replica nodes. Queries designed around a partition key are often efficient; indexes, token-range scans and filtering also exist, with different costs and restrictions.

Some dashboards need flexible aggregations across dimensions, such as revenue by city or delivery time by restaurant category. These can be poor fits for an operational Cassandra table unless data is precomputed or modeled for those queries.

Additionally, Cassandra has a restricted GROUP BY compared with analytical SQL engines and does not provide arbitrary relational JOINs. Check the deployed version's CQL and index capabilities rather than assuming a feature is entirely absent.

A columnar analytical system such as Snowflake, BigQuery, Redshift, or ClickHouse may suit flexible scan-and-aggregate work. Another option is a purpose-built precomputed serving table. Compare freshness, throughput, cost and operational complexity.`,
          },
          {
            q: 'Q4. How would you extract data from MongoDB into a data lake incrementally?',
            a: `MongoDB offers two mechanisms for incremental extraction, and the choice between them depends on the freshness requirement.

For near-real-time extraction, MongoDB change streams expose supported collection, database or deployment events with resume tokens. Persist the token only after durable downstream processing and use idempotent writes: crashes between processing and checkpointing can replay events. Resumption requires sufficient retained oplog history and can fail after certain invalidating events. Check deployment and version requirements and plan reconciliation or resnapshot if history is lost.

For batch extraction, an application-maintained updatedAt watermark can help if every relevant write updates it reliably. Use a stable tie-breaker, overlap and idempotent processing for equal timestamps, late arrivals and clock skew. Polling present documents does not capture hard deletes without tombstones or another feed.

Two important caveats: ObjectIds are only approximately time-ordered, can be generated by clients with different clocks, and do not change on update or deletion. A strict _id watermark can miss inserts as well as updates and deletes; use it only with a proven source contract and reconciliation. Documents can also have different fields, so handle missing and nested values explicitly in the downstream schema.`,
          },
          {
            q: 'Q5. What is the difference between a graph database and a relational database with JOINs for relationship data?',
            a: `Both relational databases and graph databases can model relationships between entities. The critical difference is in how those relationships are stored and how query performance scales with traversal depth.

In a relational database, relationships can be represented by keys and joins. A user_friendships table can support direct or multi-hop queries with joins or recursive SQL. Indexes and the optimizer can avoid scanning the entire relationships table for every hop, though the number of paths can still grow quickly.

In a property-graph database, relationships are first-class edges and graph query languages express traversals naturally. Physical representations and query plans vary by engine. Branching factor, traversal depth, indexes, filtering and result size can make either approach expensive.

Graph systems may be attractive for social networks, fraud rings and knowledge graphs with repeated traversal queries. Relational tables can also store relationship properties and serve graph-like queries. Benchmark representative data and workloads before declaring a winner.

In practice, most data engineering work involves the relational model. Graph databases appear in specialised use cases — recommendation engines, fraud detection, and network analysis — and represent a small fraction of overall data platform work.`,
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
            a: 'Server-side JavaScript and ALLOW FILTERING can be costly or restricted depending on product and configuration. Prefer supported indexed operators or a suitable data model, and examine the actual query plan and limits before accepting a filtering workload.',
          },
          {
            q: 'Querying Cassandra by a clustering key without providing the partition key',
            a: 'A clustering-key-only query often cannot use the efficient partition lookup shown in Part 03. Depending on version, indexes and filtering, Cassandra may reject it or allow a more expensive query. Check the actual access path.',
          },
          {
            q: 'Using plain insert instead of upsert on a pipeline that might rerun against a uniquely-indexed MongoDB collection',
            a: 'A unique-key conflict can indicate a replay, a genuine duplicate, or a modeling mistake. An upsert can help for current-state records, but idempotency also requires correct keys, deterministic updates, ordering, and safe handling of concurrent or older events.',
          },
          {
            q: 'Running an open-ended graph traversal with no hop limit',
            a: 'An open-ended graph traversal can visit a very large number of paths. Use appropriate depth bounds, selective starting points and filters, inspect the plan, and test with representative data.',
          },
          {
            q: 'Assuming a database consistency label proves an extract is complete and replay-free',
            a: 'Check the source and connector contracts for snapshots, pagination, retries, ordering, deletes and replay. Deduplicate using a valid event identity when needed, but do not assume that deduplication repairs missing or stale data.',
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
            error: `MongoServerError: Executor error during find command — $where is not allowed in this context (Atlas Free Tier)`,
            cause: 'The deployment or context may restrict server-side JavaScript. $where evaluates JavaScript and cannot itself use an index; exact availability and restrictions vary by deployment and version.',
            fix: 'Where equivalent, replace $where with native query operators, for example {amount: {$gt: 500}}. Create and evaluate appropriate indexes, and inspect explain output; a native operator does not guarantee index use.',
          },
          {
            error: `Illustrative Cassandra InvalidRequest: query requires filtering or a suitable index`,
            cause: 'A clustering-key filter without the partition key may be rejected or need an expensive access path. Exact error text and index behavior depend on Cassandra version and query.',
            fix: 'For the demonstrated table, provide the full partition key when possible. For other access patterns evaluate a query-specific table or a supported index, including write and operational costs. Use filtering only after measuring and explicitly accepting its workload impact.',
          },
          {
            error: `Redis connection pool exhausted — TimeoutError: Command timed out after 100ms waiting for a connection from the pool`,
            cause: 'The application or pipeline is creating more Redis connections than the pool allows. Each request that cannot get a connection from the pool waits until one is freed or the timeout expires. This happens when: connection pool size is too small for concurrent load, connections are not being returned to the pool (missing finally block or context manager), or Redis server is slow and connections are held longer than usual.',
            fix: 'Ensure client resources are returned according to the library API and bound application concurrency. Investigate latency, leaks, and the total server connection budget before resizing a pool. Use supported client and service metrics rather than private attributes that can change.',
          },
          {
            error: `Neo4j MemoryLimitExceededException: An estimation of the memory required to execute the query exceeded allowed limits — consider using LIMIT or SKIP`,
            cause: 'A Cypher traversal query is attempting to load a very large subgraph into memory for processing. This often happens with open-ended traversal patterns like MATCH (n)-[*]->(m) with no depth limit, or MATCH queries that return millions of nodes before filtering.',
            fix: 'Consider a selective starting node, depth bounds such as [*1..3], and appropriate filters. Inspect the execution plan: LIMIT does not necessarily prevent upstream traversal or sorting. Evaluate supported APOC export options, privileges, resources, and version-specific behavior for bulk extraction.',
          },
          {
            error: `DuplicateKeyError: E11000 duplicate key error collection: orders.order_events index: order_id_1 dup key: {order_id: 9284751}`,
            cause: 'A MongoDB collection has a unique index on order_id, and the pipeline is attempting to insert a document with an order_id that already exists. This happens during pipeline reruns that re-process already-ingested records, or when the source system generates duplicate events.',
            fix: 'First distinguish a replay from a legitimate separate event. For a current-state collection, updateOne with upsert can be appropriate when the key, update, and ordering are designed for safe replay. Event collections often need a unique event ID instead; protect against out-of-order updates and concurrent upsert races.',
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
        <p>Try a local replay exercise: these three deliveries contain two distinct events and one replay. A stable event ID prevents counting the replay twice while retaining both legitimate changes to the same entity.</p>
        <WorkshopCode language="python" expectedOutput={"deliveries=3\ndistinct_events=2\ncustomer_changes=2"}>{`events = [
    {"event_id": "e1", "customer_id": 42, "version": 1},
    {"event_id": "e2", "customer_id": 42, "version": 2},
    {"event_id": "e1", "customer_id": 42, "version": 1},
]
unique = {event["event_id"]: event for event in events}
print(f"deliveries={len(events)}")
print(f"distinct_events={len(unique)}")
print(f"customer_changes={sum(e['customer_id'] == 42 for e in unique.values())}")`}</WorkshopCode>
        <p>This assumes event IDs are stable and globally unique for the feed.
          A production consumer must also handle conflicting duplicate payloads,
          durable checkpoints, ordering, deletions, and missing events.</p>
        <h3>Practice: repair denormalized copies</h3>
        <p>A customer address is copied into a profile document, a search index and historical orders. The customer edits the profile. Decide which copies should change and how a pipeline verifies convergence.</p>
        <WorkshopAnswer>
          <p>The current profile and search representation may need updates, but an order's shipping address may intentionally remain the address used at purchase. Name those meanings separately. Send versioned changes, make updates idempotent, observe propagation lag and periodically reconcile current-state copies. Do not overwrite historical facts merely because a current entity changed.</p>
          <p>Assessment: state the transaction boundary for inventory reservation, the acceptable staleness for profile reads and the extraction method that keeps analytical scans off the checkout database.</p>
        </WorkshopAnswer>
        <p>Further reading: <a href="/learn/data-engineering/distributed-systems">consistency and replication</a> and <a href="/learn/data-engineering/slowly-changing-dimensions">historical dimensions</a>.</p>
        <p>Official references: <a href="https://www.mongodb.com/docs/manual/core/transactions/">MongoDB transactions</a>, <a href="https://www.mongodb.com/docs/manual/core/schema-validation/">schema validation</a>, <a href="https://www.mongodb.com/docs/manual/changestreams/">change streams</a>, <a href="https://www.mongodb.com/docs/manual/reference/bson-types/#objectid">ObjectId ordering</a>, <a href="https://redis.io/docs/latest/operate/oss_and_stack/management/persistence/">Redis persistence</a>, <a href="https://cassandra.apache.org/doc/latest/cassandra/architecture/dynamo.html">Cassandra replication</a>, <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadConsistency.html">DynamoDB consistency</a>, and <a href="https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_Scan.html">DynamoDB Scan</a>.</p>
      </DEWorkshop>

      <KeyTakeaways items={[
        'SQL is a language; relational and document describe data models. Compare query shape, transaction scope, consistency, operations, cost and team requirements.',
        'Key-value, document, wide-column and graph are useful families, but products can support multiple models and their capabilities overlap.',
        'Redis supports rich data structures and configurable persistence. Evaluate durability, recovery, query and latency requirements for the deployed configuration.',
        'MongoDB supports flexible documents, schema validation and multi-document transactions. Embedding and references both require deliberate consistency and query design.',
        'Cassandra partitions are replicated. Model important queries around partition and clustering keys; evaluate indexes and other access paths against actual workloads.',
        'Graph edges and relational joins can both model relationships. Traversal depth, branching, indexes and implementation determine performance; benchmark representative queries.',
        'CAP rules out guaranteeing both linearizability and availability during a partition under its assumptions. Product behavior depends on operation, configuration and failure.',
        'Polyglot persistence can match different workloads to different stores, but every additional system adds operations, synchronization and recovery costs.',
        'For ingestion, verify source snapshot semantics, resume retention, pagination, deletions, replay and reconciliation. ObjectId is not a reliable general-purpose update or delete watermark.',
        'Measure practical throughput, latency, cost and correctness rather than selecting a database by a row-count threshold or a product-wide label.',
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
