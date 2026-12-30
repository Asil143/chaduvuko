import type { Metadata } from 'next'
import { LearnLayout } from '@/components/content/LearnLayout'
import Link from 'next/link'
import { Callout } from '@/components/content/Callout'
import { KeyTakeaways } from '@/components/content/KeyTakeaways'
import { DEWorkshop, WorkshopCode, WorkshopAnswer } from '@/components/content/DEWorkshop'

export const metadata: Metadata = {
  title: 'Databases — What They Are and How They Work Internally — Data Engineering | Chaduvuko',
  description:
    'Storage engines, B-trees, indexes, buffer pools, WAL, and MVCC — the internal mechanics that make every database tick. Understand these and every database you ever use makes more sense.',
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

export default function DatabasesInternalsModule() {
  return (
    <LearnLayout
      title="Databases — What They Are and How They Work Internally"
      description="Storage engines, B-trees, indexes, buffer pools, WAL — the inside story."
      section="Data Engineering — Lesson 09"
      readTime="65 min"
    >

      {/* ── Part 01 — Why Internals Matter ───────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 01 — Why Internals Matter" />
        <SectionTitle>Why Every Data Engineer Must Understand Database Internals</SectionTitle>

        <Para>
          Most people learn databases from the outside — they learn SQL syntax,
          how to create tables, how to run queries. This is enough to get data out
          of a database. It is not enough to understand why a query takes 4 minutes
          instead of 4 seconds, why a pipeline slows down a live application, why
          two transactions that seem independent can deadlock, or why replication lag
          causes data inconsistencies in your pipelines.
        </Para>

        <Para>
          PostgreSQL, MySQL, Snowflake, MongoDB, Redis, and Cassandra illustrate
          several recurring ideas: storage layouts, indexing, caching, recovery,
          concurrency, and query execution. Their implementations differ considerably:
          a concept that explains a PostgreSQL heap table does not automatically
          describe a Cassandra table or a cloud warehouse.
        </Para>

        <Para>
          Learn these concepts once, at depth, and every database you encounter for
          the rest of your career becomes easier to understand, debug, and optimise.
        </Para>

        <HighlightBox>
          <div style={{
            fontSize: 14, fontWeight: 800, color: 'var(--text)',
            fontFamily: 'var(--font-display)', marginBottom: 14,
          }}>
            Six useful concepts for understanding database behaviour
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
            {[
              { num: '01', name: 'Storage Engine', desc: 'How data is physically organised on disk — the foundation everything else builds on.' },
              { num: '02', name: 'B-tree Index', desc: 'An ordered structure that can speed up selective lookups and ranges; other index types exist.' },
              { num: '03', name: 'Buffer Pool', desc: 'An in-memory page cache in many database engines; operating-system caches also matter.' },
              { num: '04', name: 'Write-Ahead Log', desc: 'A recovery mechanism that can also support replication and CDC in systems such as PostgreSQL.' },
              { num: '05', name: 'Transactions & MVCC', desc: 'How multiple queries run simultaneously without corrupting each other\'s view of data.' },
              { num: '06', name: 'Query Execution', desc: 'How a SQL string becomes a physical plan and how the engine decides what to do first.' },
            ].map((item) => (
              <div key={item.num} style={{
                background: 'var(--bg2)', border: '1px solid var(--border)',
                borderRadius: 8, padding: '14px 16px',
              }}>
                <div style={{
                  fontSize: 10, fontWeight: 700, color: 'var(--accent)',
                  fontFamily: 'var(--font-mono)', letterSpacing: '.1em',
                  textTransform: 'uppercase', marginBottom: 4,
                }}>{item.num} — {item.name}</div>
                <div style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 1.6 }}>
                  {item.desc}
                </div>
              </div>
            ))}
          </div>
        </HighlightBox>
      </section>

      <Divider />

      {/* ── Part 02 — Storage Engine ─────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 02 — Storage Engines" />
        <SectionTitle>Storage Engines — How Data Is Physically Organised on Disk</SectionTitle>

        <Para>
          A storage engine is the component of a database responsible for how data
          is physically written to and read from disk. The rest of the database —
          query parsing, optimisation, transaction management — sits on top of
          the storage engine. The engine's design determines what operations are fast,
          what operations are slow, and what consistency guarantees the database can offer.
        </Para>

        <Para>
          Two important designs are <strong>B-tree based</strong> storage and
          <strong> LSM-tree based</strong> storage (used by RocksDB, Cassandra,
          LevelDB, and Apache HBase). PostgreSQL stores ordinary tables in heaps
          and commonly uses separate B-tree indexes; InnoDB uses a clustered
          primary-key B-tree. Engines also use other layouts, including columnar
          storage, so this comparison is a starting point rather than a complete taxonomy.
        </Para>

        <SubTitle>B-tree based storage engines</SubTitle>

        <Para>
          B-tree structures organise keys in fixed-size pages; PostgreSQL's usual
          page size is 8 KB, and sizes depend on the engine and configuration.
          Some engines store rows in a clustered tree; PostgreSQL's ordinary table
          rows instead live in heap pages referenced by its B-tree index entries.
          Updates and version storage depend on the engine: PostgreSQL normally
          creates a new row version rather than simply overwriting the old one.
        </Para>

        <SubSubTitle>How the pages are organised into a tree</SubSubTitle>
        <CodeBox label="B-tree page structure — root, internal, and leaf pages">{`B-tree page structure (PostgreSQL uses 8 KB pages):

  Root page (level 3)
    ├── Internal page A (level 2) — covers order_id 1–5,000,000
    │     ├── Internal page A1 (level 1) — covers 1–500,000
    │     │     ├── Leaf page 1 — rows: order_id 1–100
    │     │     ├── Leaf page 2 — rows: order_id 101–200
    │     │     └── ...
    │     └── Internal page A2 — covers 500,001–1,000,000
    └── Internal page B (level 2) — covers 5,000,001–10,000,000

Leaf pages contain the actual row data (or pointers to it).
Internal pages contain only keys and child page pointers.`}</CodeBox>

        <SubSubTitle>What this layout means for reads, scans, updates, and inserts</SubSubTitle>
        <CodeBox label="B-tree operations — what's fast and what's slow">{`READ by primary key (order_id = 9284751):
  Root → Internal page → Leaf page → row found
  = one page visit per tree level, plus any required table-page access
  Tree height, caching, and additional matching entries affect actual I/O.

FULL TABLE SCAN (no WHERE clause or non-indexed column):
  A table scan reads table pages; its cost depends on layout and caching.
  Illustration: 100M rows ÷ 100 rows/page = 1M table pages.

UPDATE existing row:
  Locate the row and update it according to the engine's versioning rules.
  PostgreSQL normally creates a new tuple version; pages are flushed later.

INSERT new row:
  Find the correct leaf page, insert in sorted order.
  If page is full → page split (expensive operation).`}</CodeBox>

        <SubTitle>LSM-tree based storage engines</SubTitle>

        <Para>
          LSM-tree (Log-Structured Merge-tree) engines work completely differently.
          A common design records writes in a log and a sorted in-memory buffer.
          When the buffer fills, it is flushed to a new immutable
          file on disk. Periodically, the engine merges these files together in a
          background compaction process.
        </Para>

        <CodeBox label="LSM-tree storage — the append-only write path">{`LSM-tree write path (Cassandra, RocksDB, HBase):

  WRITE (INSERT or UPDATE order 9284751):
    1. Record the write in the WAL and MemTable; ordering depends on engine
    2. Acknowledge according to configured durability/replication settings
       (a durable acknowledgment can require a WAL flush)

  BACKGROUND (when MemTable fills up):
    3. Flush MemTable to disk as new SSTable file     ← immutable sorted file
    4. Periodically COMPACT multiple SSTables         ← merge + remove old versions
       into fewer, larger sorted files

RESULT of multiple updates to same key:
  SSTable 1 (oldest): {order_id: 9284751, status: "placed"}
  SSTable 2:          {order_id: 9284751, status: "confirmed"}
  SSTable 3 (newest): {order_id: 9284751, status: "delivered"}

  READ order 9284751: consult relevant MemTables and SSTables.
  Ordering, timestamps, tombstones, and reconciliation are engine-specific.
  Bloom filters can rule out a key; a positive result may be a false positive.

TRADE-OFFS vs B-tree:
  ✓ Can achieve high write throughput with sequential flushes
  ✗ Some reads may consult multiple SSTables
  ✗ Compaction consumes background CPU and I/O
  ✗ Space and write amplification can increase with compaction

Best for: write-heavy workloads, time-series data, IoT streams, Kafka consumer state`}</CodeBox>

        <CompareTable
          headers={[
            { label: 'Property' },
            { label: 'B-tree Engine', color: '#00e676' },
            { label: 'LSM-tree Engine', color: '#7b61ff' },
          ]}
          keys={['prop', 'btree', 'lsm']}
          rows={[
            { prop: 'Write speed', btree: 'Page modifications and possible splits; measure the workload', lsm: 'Buffered writes plus WAL and compaction; measure the workload' },
            { prop: 'Read speed', btree: 'Tree navigation plus possible table access', lsm: 'May consult memory and multiple sorted files' },
            { prop: 'Update', btree: 'Engine-specific; PostgreSQL creates row versions', lsm: 'New version; compaction can later discard obsolete versions' },
            { prop: 'Delete', btree: 'Engine-specific; PostgreSQL VACUUM reclaims reusable space', lsm: 'Typically a tombstone; removal depends on safe compaction' },
            { prop: 'Space usage', btree: 'Depends on fill, versions, indexes, and maintenance', lsm: 'Can hold multiple versions until safe compaction' },
            { prop: 'Best for', btree: 'Mixed read/write, OLTP workloads', lsm: 'Write-heavy, high-velocity, time-series data' },
            { prop: 'Examples', btree: 'PostgreSQL B-tree indexes; InnoDB clustered tables; SQLite', lsm: 'Cassandra, RocksDB, HBase, LevelDB' },
          ]}
        />
      </section>

      <Divider />

      {/* ── Part 03 — B-tree Indexes ─────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 03 — Indexes" />
        <SectionTitle>Indexes — The Mechanism That Makes Databases Usable</SectionTitle>

        <Para>
          An index is a separate data structure that the database maintains alongside
          the actual table data. A B-tree index stores keys in sorted, searchable
          order, often with pointers to rows. Other index types work differently,
          and some engines cluster table data by key. A suitable index can reduce
          work for a selective query, but a scan or another access path may be cheaper.
        </Para>

        <Para>
          Understanding indexes at this level — not just "add an index to make queries
          faster" but specifically how they work — is what allows you to diagnose why
          a query is slow, whether an index is being used, and whether an index is
          hurting write performance more than it helps read performance.
        </Para>

        <SubTitle>B-tree index structure</SubTitle>

        <Para>
          A B-tree index for a column stores the column values in sorted order in a
          tree of pages. The leaf pages of the index store the indexed values alongside
          pointers (row IDs or primary key values) to the actual table rows. Navigation
          from root to leaf takes O(log n) tree steps. A height-four tree visits four
          tree levels for a lookup, but cache hits, extra leaf pages, and heap fetches
          mean this is not a guarantee of four physical disk reads.
        </Para>

        <SubSubTitle>The index structure, and how a lookup navigates it</SubSubTitle>
        <CodeBox label="B-tree index — structure and a step-by-step lookup">{`Table: orders (100 million rows)
Index: idx_orders_city ON orders(city)

INDEX STRUCTURE (simplified):
  Root page:  [Austin | Chicago | New York]
                  ↓           ↓          ↓
  Level 1: [Aus..Chi] [Chi..Den] [Den..NY] [NY..Sea]
                                     ↓
  Leaf pages: [New York row_ptr_1, New York row_ptr_2, ...]
              [New York row_ptr_3, New York row_ptr_4, ...]

QUERY: SELECT * FROM orders WHERE city = 'New York'

EXECUTION WITH INDEX:
  1. Read root page → navigate right subtree (New York > Austin)
  2. Read level-1 internal page → find leaf page range for New York
  3. Read first leaf page → find first New York entry + row pointer
  4. Follow row pointer → read actual table page for this row
  5. Continue through leaf pages until city > 'New York'`}</CodeBox>

        <SubSubTitle>The speedup versus a full scan, and why composite indexes help range queries</SubSubTitle>
        <CodeBox label="Index scan vs full scan, and the composite-index benefit">{`ILLUSTRATION, not a measured benchmark:
Suppose 50,000 matches require 4 index-page visits and 50,000
different uncached data pages: roughly 50,004 page visits.
In practice rows may share pages, leaf pages can span multiple pages,
and cache hits or bitmap access change the actual I/O.

QUERY WITHOUT INDEX:
  Full table scan: 100,000,000 rows / 100 rows per page = 1,000,000 pages
  The page-count ratio is roughly 20:1 under these assumptions;
  it is not a 20× runtime guarantee.

RANGE QUERY benefit:
  SELECT * FROM orders WHERE city = 'New York' AND amount > 500
  Index on city narrows to New York rows, then filters amount.
  Index on (city, amount) composite — narrows to both criteria in one pass.`}</CodeBox>

        <SubTitle>Index types every data engineer must know</SubTitle>

        {[
          {
            type: 'B-tree Index (default)',
            color: '#00e676',
            use: 'A common index type for equality (=), ranges (BETWEEN, >, <), and ORDER BY when the operators and sort order are compatible.',
            example: 'CREATE INDEX idx_orders_city ON orders(city)',
            when: 'Consider for frequently used WHERE, JOIN, or ORDER BY patterns. Evaluate foreign-key indexes against the workload rather than adding them automatically.',
            cost: 'Consumes storage and adds write and maintenance work; measure the cost for the workload.',
          },
          {
            type: 'Composite Index',
            color: '#7b61ff',
            use: 'An index on multiple columns in a specific order. Leading columns are often most useful; later-column-only searches can sometimes use the index, depending on engine and version.',
            example: 'CREATE INDEX idx_orders_city_status ON orders(city, status)',
            when: 'Queries that filter or sort on multiple columns together. Choose order for actual predicates, ranges, ordering, and the complete workload.',
            cost: 'Higher write overhead than single-column index. Larger storage footprint. Worth it when the query pattern is well-defined.',
          },
          {
            type: 'Unique Index',
            color: '#f97316',
            use: 'A unique index enforces uniqueness according to the database’s rules, including its treatment of NULLs. PostgreSQL creates a unique B-tree index for a PRIMARY KEY.',
            example: 'CREATE UNIQUE INDEX idx_orders_order_id ON orders(order_id)',
            when: 'Any column that must be unique — email addresses, external IDs, usernames. Use UNIQUE CONSTRAINT rather than index directly for clarity.',
            cost: 'Adds storage and maintenance, including uniqueness checks for applicable writes.',
          },
          {
            type: 'Partial Index',
            color: '#facc15',
            use: 'An index that only covers rows matching a condition. A partial index on status = "pending" indexes pending orders, not the full table; its size and query benefit depend on the data and workload.',
            example: "CREATE INDEX idx_pending_orders ON orders(created_at) WHERE status = 'pending'",
            when: "Queries whose predicates imply the index condition — for example, WHERE status = 'pending' AND created_at > X. A smaller subset can make it attractive.",
            cost: 'Can be smaller than a full index; usefulness depends on the predicate, planner, and workload.',
          },
          {
            type: 'Expression Index',
            color: '#4285f4',
            use: 'An index on a computed expression rather than a raw column value. PostgreSQL requires index expressions to use immutable functions.',
            example: 'CREATE INDEX idx_customers_lower_email ON customers(LOWER(email))',
            when: 'Queries such as WHERE LOWER(email) = X, when the planner can match the expression. Date conversions can depend on column type and time zone.',
            cost: 'The expression is evaluated and stored for every row — higher write overhead than a simple column index.',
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
              }}>{item.type}</div>
              <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.7, marginBottom: 8 }}>
                {item.use}
              </div>
              <div style={{
                fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text)',
                background: 'var(--bg2)', border: '1px solid var(--border)',
                borderRadius: 6, padding: '6px 12px', marginBottom: 10,
              }}>{item.example}</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div>
                  <div style={{
                    fontSize: 10, fontWeight: 700, color: item.color,
                    fontFamily: 'var(--font-mono)', letterSpacing: '.1em',
                    textTransform: 'uppercase', marginBottom: 4,
                  }}>When to use</div>
                  <div style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 1.6 }}>{item.when}</div>
                </div>
                <div>
                  <div style={{
                    fontSize: 10, fontWeight: 700, color: '#ff4757',
                    fontFamily: 'var(--font-mono)', letterSpacing: '.1em',
                    textTransform: 'uppercase', marginBottom: 4,
                  }}>Cost</div>
                  <div style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 1.6 }}>{item.cost}</div>
                </div>
              </div>
            </div>
          </div>
        ))}

        <Callout type="warning">
          <strong>The index trade-off data engineers must understand:</strong> An index
          may speed up some reads but adds storage and write maintenance. An insert into
          a table with 15 ordinary, applicable indexes may require 15 index entries;
          partial indexes and update optimisations change the exact work. An engineer who adds
          indexes to a production OLTP table for analytical query performance may
          inadvertently slow down the application that writes to that table.
          Always check write volume before adding indexes to production tables.
          For analytics, the answer is usually to query the data warehouse instead —
          not to add indexes to the OLTP source.
        </Callout>

        <TryThis>
          On a PostgreSQL table you have access to, run <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>SELECT indexrelname, idx_scan FROM pg_stat_user_indexes WHERE relname = 'your_table'</code>.
          A low idx_scan is a prompt for investigation, not proof that an index is
          safe to drop. Check statistics reset time, rare workloads, uniqueness and
          constraints, then coordinate any change with the database owner.
        </TryThis>
      </section>

      <Divider />

      {/* ── Part 04 — Buffer Pool ─────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 04 — Buffer Pool" />
        <SectionTitle>The Buffer Pool — The Most Important Performance Variable</SectionTitle>

        <Para>
          A database's buffer pool (also called page cache or shared buffers) is the
          in-memory cache between storage and the query engine. When PostgreSQL
          needs a page — commonly an 8 KB block from a table or index — it first checks
          whether that page is already in the buffer pool. A cache hit means reading
          a shared buffer; a miss may still be served by the operating-system cache
          rather than physical storage. Cache behavior matters, but CPU, locks, plans,
          network, and storage throughput also affect performance.
        </Para>

        <SubTitle>How the buffer pool works</SubTitle>

        <SubSubTitle>A cache hit and a cache miss, step by step</SubSubTitle>
        <CodeBox label="Buffer pool operation — cache hit vs cache miss">{`Buffer pool: 4 GB RAM allocated to PostgreSQL shared_buffers

State before a query runs:
  Buffer pool (4 GB): [page_1847, page_9234, page_2341 ... 500,000 pages cached]

QUERY: SELECT * FROM orders WHERE order_id = 9284751

Step 1: Query executor needs leaf page of orders index (page_8823)
  → Check buffer pool: page_8823 is in cache? YES → cache hit
  → Read from a shared buffer (actual latency varies)

Step 2: Follow row pointer to data page (page_44219)
  → Check buffer pool: page_44219 in cache? NO → cache miss
  → Read through the operating system; its cache may satisfy the request
  → Load page_44219 into a shared buffer, evicting a suitable page if needed

Step 3: Return row data to client`}</CodeBox>

        <SubSubTitle>How eviction works, and why an analytical scan hurts the application afterward</SubSubTitle>
        <CodeBox label="Buffer pool eviction, and the analytical-query-on-OLTP problem">{`BUFFER POOL EVICTION (when cache is full):
  PostgreSQL uses Clock Sweep (approximate LRU):
    Each page has a usage counter
    Pages used recently have higher counters
    When eviction needed, scan and evict first page with counter = 0
    Dirty pages (modified but not yet written to disk) must be flushed
    before eviction — adds latency

WHY THIS MATTERS FOR DATA ENGINEERS:
  When you run a large analytical query on a production OLTP database,
  it may compete for I/O and memory and can evict useful cached pages.
  PostgreSQL also uses a limited buffer access strategy for some bulk scans,
  so the impact depends on the scan, version, workload, and configuration.`}</CodeBox>
        <Output>{`Illustrative incident: a read-only scan competes with application
traffic and increases latency after the scan. Duration and severity must be measured.
Use workload controls, replicas, or an analytical system when appropriate.`}</Output>

        <SubTitle>Buffer pool sizing — why it matters so much</SubTitle>

        <Para>
          PostgreSQL's default <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>shared_buffers</code> setting
          is often configured initially around 25% of RAM on a dedicated server;
          on a 64 GB server, that starting point is 16 GB. It is not a universal
          recommendation: account for the operating-system cache, other memory
          consumers, managed-service settings, workload, and observed performance.
        </Para>

        <CodeBox label="Buffer pool hit ratio — the key performance metric">{`Buffer pool hit ratio = (cache hits) / (cache hits + cache misses) × 100%

-- PostgreSQL: check buffer pool hit ratio
SELECT
    sum(heap_blks_hit) AS cache_hits,
    sum(heap_blks_read) AS shared_buffer_reads,
    ROUND(
        sum(heap_blks_hit)::numeric /
        NULLIF(sum(heap_blks_hit) + sum(heap_blks_read), 0) * 100, 2
    ) AS hit_ratio_pct
FROM pg_statio_user_tables;`}</CodeBox>
        <Output>{`Interpreting the result:
  This is a cumulative table-heap shared-buffer ratio, not a query hit rate.
  It excludes index blocks and a shared-buffer read can hit the OS cache.
  Compare interval deltas and workload latency, I/O and buffer metrics;
  no single 99%, 95%, or 90% threshold diagnoses every workload.

Arithmetic illustration only: suppose a hit costs 100 ns and every miss
costs 1 ms. The weighted average per page access would be:
  99% hits: ~10 μs    95% hits: ~50 μs
  80% hits: ~200 μs   50% hits: ~500 μs
These hypothetical numbers are not measured database or query latencies.`}</Output>
      </section>

      <Divider />

      {/* ── Part 05 — Write-Ahead Log ─────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 05 — Write-Ahead Log (WAL)" />
        <SectionTitle>Write-Ahead Log — Crash Safety, Replication, and CDC</SectionTitle>

        <Para>
          The Write-Ahead Log (WAL) — related to the redo log in MySQL and the transaction
          log in SQL Server — is one of the most important concepts in database
          engineering. In PostgreSQL it supports crash recovery, physical replication,
          and logical decoding for Change Data Capture (CDC). Other databases and
          CDC approaches have their own logs and mechanisms.
        </Para>

        <SubTitle>What the WAL is and why it exists</SubTitle>

        <Para>
          The key ordering is about durable storage: WAL describing a change must
          be flushed before the corresponding changed data page is written to disk.
          PostgreSQL may modify a shared-buffer page before that flush. WAL contains
          recovery records; it is not necessarily a readable SQL audit trail or
          a complete before-and-after image of every row.
        </Para>

        <Para>
          WAL enables recovery; its sequential write pattern also has performance implications.
          Sequential writes can be cheaper than scattered writes, particularly on
          spinning disks, although hardware and workload determine the difference.
          By writing changes to the WAL first in one sequential pass, and flushing
          the commit WAL to durable storage, PostgreSQL can acknowledge a
          synchronously committed transaction before its data pages are written.
          Asynchronous commit and storage configuration change the durability guarantee.
          If the server crashes before the data pages are written, the database
          replays the WAL at startup to recover the missing writes.
        </Para>

        <CodeBox label="WAL write path — why sequential logging enables fast durable writes">{`WITHOUT WAL (naive approach):
  UPDATE orders SET status = 'delivered' WHERE order_id = 9284751

  1. Find the data page containing order 9284751 (random read)
  2. Modify the status value in the page in buffer pool
  3. Write the modified page to its original disk location (random write)
  4. Return success to application

  Problem: step 3 is a random write — slow.
  If crash between step 2 and step 3: data change is LOST.

WITH WAL (simplified PostgreSQL example; details differ by engine):
  1. Find and modify a data page in the shared buffer and generate WAL.
  2. Before a changed data page is written to disk, flush its WAL.
  3. On synchronous commit, flush WAL through the transaction's commit record.
  4. Acknowledge the commit; the data page need not yet be on disk.
  5. Dirty pages may be written before or during a later checkpoint.

  On crash, recovery replays the required WAL. Actual WAL is binary,
  not the complete JSON-style before/after record shown later for CDC.
  Durability also depends on settings and reliable storage.`}</CodeBox>

        <SubTitle>WAL as the source of replication</SubTitle>

        <Para>
          Read replicas in PostgreSQL work by streaming the WAL from the primary
          database to the replica and replaying it. The replica receives each WAL
          record, applies the same change to its own copy of the data, and stays
          in sync with the primary, subject to replication lag. This is one
          streaming-replication design; high availability has other architectures.
        </Para>

        <SubTitle>WAL as the source of Change Data Capture</SubTitle>

        <Para>
          This is the most relevant WAL concept for data engineers. CDC (Change Data
          Capture) can capture committed row changes into a data pipeline.
          PostgreSQL logical decoding extracts changes from WAL, and a configured
          output plugin sends them through the replication protocol to a connector
          such as Debezium, which can publish events to Kafka. Coverage and event
          fields depend on publication, connector configuration, and replica identity;
          other CDC implementations can use different mechanisms.
        </Para>

        <SubSubTitle>The raw WAL record and the Kafka event Debezium turns it into</SubSubTitle>
        <CodeBox label="CDC from WAL — simplified logical change and Kafka event">{`Illustrative logical change (not a literal PostgreSQL binary WAL record):
  {lsn: 0/1A3F2B8, txn: 847291, op: UPDATE, rel: orders,
   old: {order_id:9284751, status:"confirmed"},
   new: {order_id:9284751, status:"delivered"}}

Debezium decodes WAL → structured Kafka event:
{
  "before": { "order_id": 9284751, "status": "confirmed" },
  "after":  { "order_id": 9284751, "status": "delivered" },
  "op": "u",                    ← u=update, c=create, d=delete
  "ts_ms": 1710698072847,       ← timestamp of the change
  "source": {
    "db": "production", "table": "orders",
    "lsn": 27521720,            ← illustrative numeric log position
    "txId": 847291
  }
}`}</CodeBox>

        <SubSubTitle>What consumes this event, and the latency you can expect</SubSubTitle>
        <CodeBox label="Downstream consumers and end-to-end CDC latency">{`This Kafka event is published to topic "production.public.orders"
An authorized consumer (data pipeline, search indexer, cache invalidator)
can subscribe and react to captured events; filters and permissions apply.`}</CodeBox>
        <Output>{`Latency: change committed in PostgreSQL → Kafka event available
         depends on commit, load, connector, network, and consumer lag

Key benefit for data engineers: captured changes can reach your data lake
sooner than a daily batch when the pipeline is healthy; measure actual latency.
Full "before" values depend on replica identity and connector configuration.`}</Output>

        <TryThis>
          If you run or maintain a Debezium (or similar CDC) connector, find where its
          replication-slot lag or consumer lag is exposed — a metrics endpoint, a
          dashboard, or a direct query against pg_replication_slots. If you don't
          know where to look, that's a real gap. A slot can retain WAL and fill
          storage; a configured retention limit can instead invalidate a lagging
          slot. Recovery depends on available WAL, connector state, and the agreed
          reconciliation plan; do not drop a slot or resnapshot blindly.
        </TryThis>
      </section>

      <Divider />

      {/* ── Part 06 — Transactions and MVCC ──────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 06 — Transactions and MVCC" />
        <SectionTitle>Transactions, ACID, and MVCC — How Databases Handle Concurrency</SectionTitle>

        <Para>
          A transaction is a group of database operations that execute as a single
          atomic unit within its transactional scope — a committed transaction's
          changes take effect together, and a rollback discards its transactional
          changes. Error handling, savepoints and external side effects require
          separate care. Isolation and correctness also depend on the database,
          isolation level and application design; transactions alone do not prevent
          every concurrency anomaly.
        </Para>

        <SubTitle>ACID — the four guarantees of a transaction</SubTitle>

        {[
          {
            letter: 'A',
            word: 'Atomicity',
            color: '#00e676',
            def: 'Within the transactional scope, commit makes the changes effective together and rollback discards them. Handle errors and savepoints correctly; database atomicity alone does not guarantee that business logic or external payments are correct.',
            real: 'Illustrative internal ledger: debit one ledger account and credit another in the same database transaction. An external payment or bank transfer requires additional coordination and is not automatically part of that transaction.',
          },
          {
            letter: 'C',
            word: 'Consistency',
            color: '#7b61ff',
            def: 'A correctly designed transaction preserves the database invariants it is responsible for. The database enforces declared constraints; application-level business rules must also be implemented correctly.',
            real: 'An order cannot be placed for a restaurant_id that does not exist in the restaurants table. The FOREIGN KEY constraint prevents this, and any transaction that tries to create such an order fails.',
          },
          {
            letter: 'I',
            word: 'Isolation',
            color: '#f97316',
            def: 'Isolation controls which effects of concurrent transactions are visible. Guarantees vary by isolation level and database; serializable execution is stronger than PostgreSQL’s default Read Committed.',
            real: 'Two data engineers running queries simultaneously on a production database cannot see each other\'s in-progress changes. One engineer\'s half-completed UPDATE is invisible to the other until it is committed.',
          },
          {
            letter: 'D',
            word: 'Durability',
            color: '#4285f4',
            def: 'Durability aims to preserve an acknowledged commit through failures covered by the system’s guarantees. WAL, synchronous commit settings, reliable storage, and recovery procedures all matter.',
            real: 'An order that was committed at 8:14 PM is still in the database after a server crash and restart at 8:15 PM. The WAL replay on restart recovers it.',
          },
        ].map((item) => (
          <div key={item.letter} style={{
            display: 'flex', gap: 16, marginBottom: 14, alignItems: 'flex-start',
          }}>
            <div style={{
              flexShrink: 0, width: 44, height: 44, borderRadius: 10,
              background: `${item.color}15`, border: `2px solid ${item.color}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 18, fontWeight: 900, color: item.color,
              fontFamily: 'var(--font-display)',
            }}>{item.letter}</div>
            <div style={{
              flex: 1, background: 'var(--surface)', border: '1px solid var(--border)',
              borderRadius: 10, padding: '14px 18px',
            }}>
              <div style={{
                fontSize: 14, fontWeight: 800, color: item.color,
                fontFamily: 'var(--font-display)', marginBottom: 6,
              }}>{item.word}</div>
              <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.7, marginBottom: 8 }}>
                {item.def}
              </div>
              <div style={{
                fontSize: 12, color: item.color,
                borderLeft: `2px solid ${item.color}40`,
                paddingLeft: 10, lineHeight: 1.6,
                fontStyle: 'italic',
              }}>
                Example: {item.real}
              </div>
            </div>
          </div>
        ))}

        <SubTitle>MVCC — how isolation works without blocking reads</SubTitle>

        <Para>
          The naive way to implement isolation would be to lock every row being read
          or written so other transactions cannot touch it. This works but causes
          read queries to wait for write transactions to complete, and write transactions
          to wait for read queries to finish — a serial bottleneck that makes concurrent
          databases slow.
        </Para>

        <Para>
          Modern databases — PostgreSQL, Oracle, MySQL InnoDB — use a technique called
          MVCC (Multi-Version Concurrency Control) that allows readers and writers to
          operate concurrently in many cases, by providing a consistent snapshot.
          Snapshot timing and locking rules depend on the database and isolation level.
          In PostgreSQL Read Committed, each statement normally receives a fresh
          snapshot; Repeatable Read uses a transaction-level snapshot established
          by the first non-transaction-control statement.
        </Para>

        <SubSubTitle>Every update creates a new row version — the old ones don't disappear</SubSubTitle>
        <CodeBox label="MVCC — three versions of the same row, all on disk at once">{`PostgreSQL MVCC mechanism:

Every row has two hidden fields:
  xmin: transaction ID that created this row version
  xmax: deletion/update or row-lock information (0 when unset)

Timeline:
  T=100 (txn 100): INSERT order {id:9284751, status:'placed'}
    Row: {id:9284751, status:'placed',  xmin:100, xmax:0}

  T=200 (txn 200): UPDATE status = 'confirmed'
    OLD row: {id:9284751, status:'placed',    xmin:100, xmax:200}  ← marked deleted
    NEW row: {id:9284751, status:'confirmed', xmin:200, xmax:0}    ← new version

  T=300 (txn 300): UPDATE status = 'delivered' and commit
    OLD row: {id:9284751, status:'confirmed', xmin:200, xmax:300}  ← marked deleted
    NEW row: {id:9284751, status:'delivered', xmin:300, xmax:0}    ← current version

  In this illustration all three versions remain until eligible for cleanup.
  Transaction IDs are identifiers, not wall-clock timestamps; the T values
  above are a simplified timeline, not a visibility algorithm.`}</CodeBox>

        <SubSubTitle>Two concurrent readers, two different (both correct) answers — and cleanup via VACUUM</SubSubTitle>
        <CodeBox label="Two concurrent queries see different snapshots, neither blocks">{`        NOW: two concurrent ordinary SELECTs, started at different times:

  QUERY A (analyst, started at T=250):
    Snapshot: sees all transactions committed before T=250
    Sees: status='confirmed' (txn 200 committed, txn 300 not yet)
    Returns: 'confirmed'

  QUERY B (a second read, started after txn 300 committed):
    Snapshot: includes the committed change from txn 300
    Sees: status='delivered' (txn 300 committed)
    Returns: 'delivered'

NEITHER QUERY BLOCKED THE OTHER.
Readers see a consistent point-in-time snapshot.
PostgreSQL writers create new row versions and can hold row locks;
conflicting writers or locking reads may have to wait.

Ordinary SELECT and UPDATE row locks normally do not block one another.
Explicit locking reads and conflicting table-level locks are different cases.

VACUUM: old row versions are eventually cleaned up by the
        VACUUM process once they are no longer needed by relevant snapshots.
        Standard VACUUM generally makes space reusable inside the table;
        it does not normally return that space to the operating system.`}</CodeBox>

        <Callout type="info">
          <strong>Why MVCC matters for data engineers:</strong> A long-held snapshot
          can prevent VACUUM from reclaiming versions it may still need, contributing
          to table bloat. Logical decoding uses WAL, not a scan of old heap versions;
          old values in an event depend on replica identity and configuration.
          Check transaction age, replication-slot health, WAL disk usage, and
          connector metrics independently when diagnosing CDC lag.
        </Callout>
      </section>

      <Divider />

      {/* ── Part 07 — Query Execution ─────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 07 — Query Execution" />
        <SectionTitle>How a SQL Query Becomes a Physical Execution Plan</SectionTitle>

        <Para>
          When you run a SQL query, the database does not execute it literally in
          the order you wrote it. It parses the SQL, builds a logical plan, optimises
          it into a physical plan, and then executes the physical plan. Understanding
          this process is what allows you to read EXPLAIN output, understand why
          the database chose one plan over another, and rewrite queries that choose
          inefficient plans.
        </Para>

        <SubSubTitle>Parsing, semantic analysis, and building the logical plan</SubSubTitle>
        <CodeBox label="From SQL text to a logical plan">{`SQL string: SELECT c.name, SUM(o.amount) as total
            FROM orders o
            JOIN customers c ON o.customer_id = c.id
            WHERE o.created_at >= '2026-01-01'
            GROUP BY c.name
            ORDER BY total DESC
            LIMIT 10

STEP 1: PARSING
  Lexer tokenises: [SELECT, c.name, SUM, (, o.amount, ), ...]
  Parser builds Abstract Syntax Tree (AST)
  Validates syntax — catches typos, missing clauses

STEP 2: SEMANTIC ANALYSIS
  Resolves table and column names against catalog
  Validates types: created_at >= '2026-01-01' — date comparison valid?
  Expands SELECT * to explicit column names if needed

STEP 3: LOGICAL PLAN
  Relational algebra tree — what to compute, not how:
    Limit(10)
      Sort(total DESC)
        Aggregate(GROUP BY c.name, SUM(o.amount))
          Join(o.customer_id = c.id)
            Filter(o.created_at >= '2026-01-01')
              Scan(orders)
            Scan(customers)`}</CodeBox>

        <SubSubTitle>Optimisation — the step that actually decides how the query runs</SubSubTitle>
        <CodeBox label="Query optimisation — rewriting the logical plan for efficiency">{`STEP 4: OPTIMISATION (the most important step)
  Query optimizer rewrites the logical plan for efficiency:
    - Push filters DOWN before joins (filter orders before joining customers)
    - Choose join algorithm: hash join? merge join? nested loop?
    - Choose index scans vs sequential scans based on statistics
    - Decide join order (smaller table first)

  Statistics used: row counts, column cardinality, value distributions
  Optimizer estimates cost of each plan in abstract "cost units"
  Chooses plan with lowest estimated cost`}</CodeBox>

        <SubSubTitle>The resulting physical plan, and how execution actually runs it</SubSubTitle>
        <CodeBox label="Physical plan and execution">{`STEP 5: PHYSICAL PLAN
  Concrete execution plan with specific algorithms:
    Limit
      Sort (external sort — result too large for memory)
        HashAggregate (hash table for GROUP BY)
          Hash Join (hash customers table, probe with filtered orders)
            Index Scan on idx_orders_created_at (filter pushdown)
            Sequential Scan on customers

STEP 6: EXECUTION
  Each node in the plan pulls rows from its children (volcano model)
  Rows flow up the plan from leaf nodes to the root
  Result returned to client

To see the plan PostgreSQL chose:
  EXPLAIN SELECT ...          -- estimates without running the statement
  EXPLAIN (ANALYZE, BUFFERS) SELECT ... -- executes it and reports actuals
  ANALYZE runs the statement, including writes for DML; use a safe environment
  and obtain approval before running expensive statements on production.`}</CodeBox>

        <SubTitle>Reading EXPLAIN output — the most practical skill for query optimisation</SubTitle>

        <SubSubTitle>An illustrative EXPLAIN ANALYZE output, node by node</SubSubTitle>
        <CodeBox label="EXPLAIN ANALYZE output — a Bitmap Heap Scan example">{`EXPLAIN ANALYZE
  SELECT * FROM orders WHERE city = 'Seattle' AND amount > 1000;

Output:
  Bitmap Heap Scan on orders  (cost=892.14..4821.33 rows=12847 width=89)
                               (actual time=12.847..89.234 rows=13102 loops=1)
    Recheck Cond: (city = 'Seattle')
    Filter: (amount > 1000::numeric)
    Rows Removed by Filter: 28432
    ->  Bitmap Index Scan on idx_orders_city
                             (cost=0.00..888.93 rows=41279 width=0)
                             (actual time=11.234..11.234 rows=41534 loops=1)
          Index Cond: (city = 'Seattle')
  Planning Time: 0.847 ms
  Execution Time: 94.127 ms`}</CodeBox>

        <SubSubTitle>What each line means, and the fix this specific output points to</SubSubTitle>
        <CodeBox label="Reading the output, and the composite-index fix it suggests">{`HOW TO READ THIS:
  "cost=892.14..4821.33" → estimated cost (startup..total) in arbitrary units
  "rows=12847"           → estimated number of rows (optimizer's guess)
  "actual time=12.847..89.234" → actual timing in milliseconds
  "rows=13102"           → actual rows returned (compare to estimate!)
  "Rows Removed by Filter: 28432" → 28k rows passed index but failed amount filter

KEY INSIGHT from this output:
  The index returned 41,534 rows for city='Seattle'
  But only 13,102 had amount > 1000 (filter removed 28,432)

  A composite index on (city, amount) is a candidate to evaluate:
  CREATE INDEX idx_orders_city_amount ON orders(city, amount);
  It may reduce candidate rows; measure the plan, storage and write cost.
  Filtered rows are not necessarily separate physical page reads.

Warning sign: estimated rows vs actual rows differ by 10×+
  May indicate stale or insufficient statistics, correlated predicates,
  parameter sensitivity, or other estimation limitations; investigate.`}</CodeBox>

        <TryThis>
          In a safe environment, compare estimated and actual row counts on each
          node with EXPLAIN (ANALYZE, BUFFERS). A large gap is a clue, not proof
          of stale statistics. Check statistics freshness, data correlation,
          parameters, loops, and query shape before changing indexes or settings.
        </TryThis>
      </section>

      <Divider />

      {/* ── Part 08 — OLTP vs OLAP ───────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 08 — OLTP vs OLAP" />
        <SectionTitle>OLTP vs OLAP — Two Fundamentally Different Database Designs</SectionTitle>

        <Para>
          Now that you understand the internals, the OLTP vs OLAP distinction becomes
          fully clear. These are not just two categories of databases — they are two
          fundamentally different design philosophies optimised for completely
          different workloads.
        </Para>

        <CompareTable
          headers={[
            { label: 'Dimension' },
            { label: 'OLTP', color: '#00e676' },
            { label: 'OLAP', color: '#7b61ff' },
          ]}
          keys={['dim', 'oltp', 'olap']}
          rows={[
            { dim: 'Stands for', oltp: 'Online Transaction Processing', olap: 'Online Analytical Processing' },
            { dim: 'Primary purpose', oltp: 'Run the business — record and retrieve individual transactions fast', olap: 'Analyse the business — aggregate large volumes of historical data' },
            { dim: 'Query pattern', oltp: 'Read/write individual rows by primary key or indexed lookup', olap: 'Scan millions of rows, aggregate columns, compute metrics' },
            { dim: 'Storage layout', oltp: 'Often row-oriented for point operations', olap: 'Often columnar for selective-column scans; hybrid layouts also exist' },
            { dim: 'Optimised for', oltp: 'Low-latency individual operations; targets vary', olap: 'High-throughput scans and aggregations; latency varies' },
            { dim: 'Concurrent users', oltp: 'Often many concurrent application operations', olap: 'Analytical concurrency depends on product and configuration' },
            { dim: 'Data volume', oltp: 'Operational data; size varies widely', olap: 'Often substantial historical data; size varies widely' },
            { dim: 'Schema style', oltp: 'Often normalized to support transactional integrity', olap: 'Often dimensional or denormalized, but normalized models also exist' },
            { dim: 'Indexes', oltp: 'Workload-specific indexes for lookups and constraints', olap: 'May use partitioning, clustering, or indexes depending on engine' },
            { dim: 'Transactions', oltp: 'Often many short concurrent transactions', olap: 'Batch or streaming loads and transactions vary by product' },
            { dim: 'Examples', oltp: 'PostgreSQL, MySQL, SQL Server, Oracle', olap: 'Snowflake, BigQuery, Redshift, Azure Synapse, ClickHouse' },
          ]}
        />

        <Para>
          The data engineer's job is to bridge these two worlds — extract data from
          OLTP systems where it is created and load it into OLAP systems where it
          can be efficiently analysed. Analytical queries can run on operational
          databases, but scans may compete with application traffic for CPU, I/O,
          memory, or locks. Warehouses can support transactional features, though
          their suitability for individual application writes varies. Choose and
          measure the design against freshness, isolation, cost, and workload needs.
        </Para>
      </section>

      <Divider />

      {/* ── Misconceptions ────────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="myth">
        <SectionTag text="// Misconceptions" />
        <SectionTitle>Five Misconceptions About Database Internals</SectionTitle>

        {[
          {
            wrong: '"Adding an index always makes queries faster, so add one to be safe"',
            right: 'Part 03 explains the write and storage costs of indexes. A low idx_scan is a reason to investigate workload history, statistics resets, and constraints, not proof that an index can safely be removed.',
          },
          {
            wrong: '"The WAL is just a crash-recovery implementation detail — not something I need to think about"',
            right: 'In PostgreSQL, WAL supports physical replication and logical decoding for CDC. Debezium consumes a decoded stream; lag can arise from the source, connector, network, broker, or consumers.',
          },
          {
            wrong: '"MVCC means old row versions are cleaned up automatically the instant a transaction commits"',
            right: 'Part 06 explains that old snapshots can delay cleanup of versions they might need. Transaction state, isolation, snapshots, slots, and vacuum activity must be inspected rather than assuming every open session blocks every table.',
          },
          {
            wrong: '"A read-only analytical query is always safe to run on a production OLTP database, since it doesn\'t write anything"',
            right: 'A read-only scan can compete for CPU, I/O, memory, or locks and may affect application latency. The impact and its duration depend on the workload and should be measured.',
          },
          {
            wrong: '"If EXPLAIN\'s estimated row count is way off from the actual count, that\'s a database bug"',
            right: 'Estimates are not guarantees. A large mismatch can come from stale statistics, correlations, parameters, sampling, or other planner limitations; investigate before selecting a remedy.',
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
        <SectionTitle>Diagnosing a Slow Pipeline Using Database Internals</SectionTitle>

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
            Illustrative Scenario — Fintech Company · Pipeline Suddenly Slow
          </div>

          <Para>
            Your daily ingestion pipeline pulls the last 24 hours of transactions
            from PostgreSQL. It runs every morning at 5 AM and normally finishes
            in 18 minutes. This morning it has run for 4 hours and is still going when
            you arrive at 9 AM. Nothing in the pipeline code changed. What happened?
            This particular extract uses <code>SELECT ... FOR UPDATE</code> as part
            of a transaction that claims records for processing.
          </Para>

          <Para>
            <strong>Step 1 — Check if the query is running:</strong> You connect
            to PostgreSQL and run{' '}
            <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>
              SELECT pid, query, state, wait_event_type, wait_event, query_start FROM pg_stat_activity
            </code>.
            You find your ingestion query in the "active" state with
            wait_event_type = "Lock". It is waiting for a lock.
          </Para>

          <Para>
            <strong>Step 2 — Find the blocking query:</strong> You run{' '}
            <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>
              SELECT unnest(pg_blocking_pids(12345))
            </code>{' '}
            after replacing 12345 with the observed ingestion PID. It returns a
            blocking PID. You check that PID — it is
            a transaction started at 11 PM last night (10 hours ago) by a developer
            running an ad-hoc UPDATE statement that never committed. It has been
            sitting with an open transaction, holding row locks, for 10 hours.
          </Para>

          <Para>
            <strong>Step 3 — Understand why this blocked you:</strong> Your ingestion
            query uses a locking read, <code>SELECT ... FOR UPDATE</code>. The open
            UPDATE transaction holds a conflicting row lock, so the locking read
            waits. An ordinary SELECT without a locking clause normally reads a
            visible committed version instead of waiting for that row lock; it can
            still wait on a conflicting table-level lock. Check the actual wait and
            query before concluding what is blocking it.
          </Para>

          <Para>
            <strong>Step 4 — Resolution:</strong> You confirm with the developer that
            the transaction can be safely terminated (it was a test query that was
            never meant to stay open). You run{' '}
            <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>
              SELECT pg_terminate_backend(12345)
            </code>.
            after replacing 12345 with the confirmed blocking PID. The approved
            blocking transaction is terminated and rolled back, its
            row locks are released,
            and your ingestion pipeline completes in 19 minutes.
          </Para>

          <Para>
            <strong>The fix going forward:</strong> You set{' '}
            <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>
              idle_in_transaction_session_timeout = '30min'
            </code>{' '}
            for the appropriate sessions after reviewing the impact with the database
            owner. A session idle inside a transaction longer than this limit is
            terminated; this does not limit an actively running query. Consider the
            workload and rollback impact before applying it.
          </Para>

          <Para>
            This hypothetical scenario connects transactions, locks, MVCC, and
            pg_stat_activity. Actual diagnosis and recovery time varies; escalation
            to the database owner can be the right first step.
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
            q: 'Q1. What is a database index and what are the trade-offs of adding one?',
            a: `A database index is a separate data structure — most commonly a B-tree — that the database maintains alongside a table to enable fast lookups on specific columns without scanning every row. The index stores the indexed column values in sorted order with pointers back to the full rows, allowing the query engine to navigate directly to matching rows in O(log n) time.

The trade-off is that indexes may speed up particular reads but add write and storage costs. Inserts generally require entries in applicable indexes; partial-index predicates and engine-specific update optimizations affect the exact work. Ten ordinary indexes can mean ten entries for a qualifying insertion.

For analytical tables, whether an index is useful depends on the engine, query patterns, and other access mechanisms such as partitioning or clustering. For a high-write OLTP table like an orders table receiving thousands of inserts per second, additional indexes can reduce throughput. Select indexes against measured reads, writes, constraints, and operational needs.

The third consideration is storage: each index requires additional disk space. As a hypothetical calculation, ten indexes averaging 20% of the table size would total twice the table size; actual sizes depend on columns, row count, index type, compression, and engine.`,
          },
          {
            q: 'Q2. Explain Write-Ahead Logging and why it is important for data engineering.',
            a: `Write-Ahead Logging (WAL) supports crash recovery and durability. In PostgreSQL, the WAL describing a page change must reach durable storage before the changed data page is written to disk; the in-memory page may be modified earlier. With synchronous commit, WAL through the commit record is flushed before acknowledgment, even if data pages have not yet been written. After a crash, required WAL is replayed during recovery. Settings and storage reliability affect the guarantee.

WAL is important for data engineers for three reasons beyond its role in crash recovery.

First, it is the source of database replication. Read replicas in PostgreSQL work by streaming WAL records from the primary to the replica and replaying them — the replica stays in sync by applying the same changes in order.

Second, logical decoding turns PostgreSQL WAL into a stream that tools such as Debezium consume and can publish as INSERT, UPDATE, and DELETE events to Kafka. Captured tables, event fields, and latency depend on configuration and workload.

Third, understanding WAL helps diagnose replication and CDC lag, slot retention, and disk pressure. Long-running transactions can affect decoding or cleanup, but lag can also originate elsewhere.`,
          },
          {
            q: 'Q3. What is MVCC and how does it affect how you read data from a database in a pipeline?',
            a: `MVCC (Multi-Version Concurrency Control) allows many concurrent reads and writes by maintaining row versions and visibility rules. In PostgreSQL, ordinary SELECTs generally do not wait for concurrent row updates. Under Read Committed each statement normally gets a fresh snapshot; Repeatable Read uses a snapshot established by the first non-transaction-control statement. A transaction can also see its own prior changes.

The practical implication for data pipelines is that a long-running ingestion query reading a large table will see the database as it existed when the query started, even if other transactions are modifying rows during the query execution. This is generally the correct behaviour — you want a consistent snapshot of the table, not a mix of old and new values depending on when each page was read.

However, MVCC creates a pipeline concern: a long-held snapshot can delay VACUUM from reclaiming row versions it may need. A long-running extract can contribute to bloat if this occurs regularly. Investigate actual transaction snapshots, replication slots, and vacuum progress rather than assuming every open transaction blocks all cleanup.

Mitigation: keep snapshots and transaction scopes appropriate for consistency requirements, consider idle_in_transaction_session_timeout for abandoned idle sessions, and inspect vacuum statistics and bloat estimates with the database owner. The timeout does not terminate an actively running query.`,
          },
          {
            q: 'Q4. Your ingestion query takes 2 minutes to extract 1 million rows from a PostgreSQL table. What would you investigate first?',
            a: `I would first compare the runtime with a baseline and the extraction's required throughput; two minutes for a million rows is not inherently slow. Inspect the plan safely, and use EXPLAIN (ANALYZE, BUFFERS) only with approval because it executes the statement and can add load.

The three most common causes of slow extraction queries and how I identify each:

Full table scan on a large table: EXPLAIN shows "Seq Scan" on a large table. This can be the best plan when much of the table is needed. For a selective updated_at filter, evaluate a suitable index, its write cost, and estimated versus actual selectivity; investigate statistics and query shape.

Buffer and storage behavior: EXPLAIN (ANALYZE, BUFFERS) shows shared-buffer hits and reads. A shared-buffer read can come from the OS cache, so it is not proof of physical disk I/O. Compare I/O, cache, workload and memory measurements.

Lock waiting: check pg_stat_activity for wait_event_type = "Lock" and use pg_blocking_pids to identify blockers. An ordinary SELECT does not normally wait for an UPDATE's row lock, although a locking read or conflicting table lock can wait. Coordinate any cancellation or termination with the owner.

If none of these explain the 2-minute runtime, I check network latency between the database and the pipeline runner — a slow network connection reading 1 million rows can be the bottleneck if the rows are large and bandwidth is limited.`,
          },
          {
            q: 'Q5. What should data engineers assess before running analytical queries on production OLTP databases?',
            a: `Analytical queries on a production OLTP database can affect both the application and the analysis; the impact depends on workload and controls.

The potential harm to the application: a large scan can consume I/O, CPU, and memory, compete with application queries, and sometimes displace useful cached pages. A change from 99% to 80% cache hits or a 5–20× slowdown is a hypothetical illustration, not a predictable outcome. PostgreSQL may use a bounded buffer strategy for bulk scans.

Additionally, analytical scans consume significant CPU and I/O bandwidth. On a database server that is already at 70% CPU capacity handling application traffic, a large analytical query can push it to 100%, causing application queries to queue and time out.

The trade-off for analysis: operational systems are often row-oriented and normalized, whereas many warehouses use columnar and distributed execution. For some large scans a warehouse may be faster, but a 45-minute versus 4-second comparison is hypothetical and requires a controlled benchmark including data, configuration, and cost.

Possible architecture: copy data to a warehouse or use a read replica for suitable queries. Replicas still require primary-side replication work and can lag or cancel long queries; assess freshness, operational capacity, and cost before choosing.`,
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
            q: 'Leaving an ad-hoc query\'s transaction open ("idle in transaction") instead of committing or rolling back',
            a: 'An idle transaction can retain locks and, depending on its snapshot, delay cleanup. Inspect transaction state and snapshots; consider idle_in_transaction_session_timeout for appropriate sessions after reviewing the impact with the database owner.',
          },
          {
            q: 'Adding indexes to a high-write OLTP table to speed up analytical queries',
            a: 'Indexes for analytical queries can add substantial write and storage costs on a busy source. Measure the workload and consider alternatives such as a replica or warehouse; an OLTP index can still be worthwhile when its benefits justify its costs.',
          },
          {
            q: 'Opening a new database connection per thread or per parallel task instead of using a connection pool',
            a: 'Connection exhaustion can result from excessive parallelism, leaks, or limits. Use a bounded pool when appropriate, close or return connections, and account for all workers and applications sharing the server.',
          },
          {
            q: 'Dismissing a large gap between EXPLAIN\'s estimated and actual row counts as normal variance',
            a: 'A large estimated-versus-actual gap is useful evidence to investigate, but stale statistics are only one possible cause. Check sampling, data correlations, parameters, and query shape as well as statistics freshness.',
          },
          {
            q: 'Running a CDC connector in production with no monitoring on its lag against WAL retention',
            a: 'A lagging slot can retain WAL until storage fills, or lose required WAL when a configured limit is exceeded. Monitor slot position, WAL disk capacity and connector health, and use an approved recovery and reconciliation plan if data is missing.',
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
            error: `ERROR: deadlock detected — Process 47291 waits for ShareLock on transaction 84729; blocked by process 58392. Process 58392 waits for ShareLock on transaction 47291; blocked by process 47291.`,
            cause: 'Two transactions are waiting for each other to release locks, creating a circular dependency. Transaction A has locked row X and wants row Y. Transaction B has locked row Y and wants row X. PostgreSQL detects the cycle and aborts one transaction; do not assume which transaction it will choose.',
            fix: 'Use a consistent lock acquisition order to reduce deadlocks and keep transactions appropriately short. Other lock paths can still cause cycles. Retry the entire aborted transaction with bounded backoff only when the operation is safe to retry, and investigate recurring deadlocks.',
          },
          {
            error: `Illustrative monitoring alert: table "orders" has estimated bloat; investigate live and dead tuple estimates`,
            cause: 'UPDATE and DELETE activity creates old row versions. A retained snapshot, replication slot, or vacuum capacity problem can delay cleanup. Dead-tuple estimates alone do not measure an exact bloat percentage; use an appropriate measurement method.',
            fix: 'Inspect transaction age using xact_start, vacuum progress, replication slots and table statistics. Coordinate with session owners before cancelling or terminating anything. Consider autovacuum tuning or a scheduled VACUUM ANALYZE with the database owner; ordinary VACUUM usually makes space reusable, not returned to the OS.',
          },
          {
            error: `Debezium connector error: ERROR: logical replication slot "debezium_slot" requires WAL retention but WAL has been removed up to LSN 0/4A3B2910`,
            cause: 'Illustrative error: a connector needs WAL that is no longer available, for example after a slot retention limit is exceeded. Without a configured limit, a stalled slot can instead retain WAL until storage fills. The exact error and behavior depend on version and configuration.',
            fix: 'Inspect slot state, connector offsets, WAL availability and disk capacity with the database owner. If the missing changes cannot be recovered, design an approved resnapshot and downstream reconciliation; preserve evidence and do not drop a slot blindly. Monitor slot lag, WAL disk space and connector health; wal_keep_size is not a substitute for slot-specific retention planning.',
          },
          {
            error: `sqlalchemy.exc.OperationalError: (psycopg2.OperationalError) FATAL: remaining connection slots are reserved for non-replication superuser connections`,
            cause: 'Available non-reserved connection slots are exhausted. Limits and reserved slots depend on server configuration; excessive parallelism, leaked connections, or other applications may be responsible.',
            fix: 'Inspect connection counts by application, user and state; coordinate with owners before cancelling or terminating any specific session. Bound pool size and worker concurrency across processes, close or return connections, and consider a pooler such as PgBouncer. SQLAlchemy pool_pre_ping can detect stale connections but does not reduce connection demand.',
          },
          {
            error: `Illustrative alert: query plan changed after ANALYZE — was using idx_orders_created_at, now doing Seq Scan on orders (25× slower in this hypothetical example)`,
            cause: 'After ANALYZE the planner may estimate a sequential scan as cheaper. Sampling, changed data distribution, correlations, parameters, cost settings, and actual selectivity can all affect the plan; a sequential scan is not inherently wrong.',
            fix: 'Compare estimated and actual rows and buffers in a safe environment. Investigate statistics, correlations and workload before testing a higher statistics target or an appropriate partial index with the owner. SET enable_seqscan = off can discourage sequential scans for a controlled comparison, but is not a production fix or an absolute prohibition.',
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

      <DEWorkshop title="Observe an index instead of assuming it helps"
        objective="Connect a query plan to physical access and explain the read/write trade-off of an index."
        prerequisites="Schemas, rows and columns; basic SELECT and WHERE. Python 3 includes SQLite for this local demonstration.">
        <p>The warehouse extract filters orders by customer_id. Without an index, the engine may inspect every row. Add an index and inspect the plan, but distinguish “the planner selected an index” from “the entire workload became faster.” An index also consumes storage and must be maintained on writes.</p>
        <WorkshopCode language="python" expectedOutput={"before_uses_index=False\nafter_uses_index=True\nmatching_rows=10"}>{`import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER)")
db.executemany("INSERT INTO orders VALUES (?, ?)",
               [(i, i % 100) for i in range(1000)])
query = "SELECT id FROM orders WHERE customer_id = 42"
before = list(db.execute("EXPLAIN QUERY PLAN " + query))
db.execute("CREATE INDEX orders_customer ON orders(customer_id)")
after = list(db.execute("EXPLAIN QUERY PLAN " + query))
uses_index = lambda plan: any("USING" in row[3] and "INDEX" in row[3] for row in plan)
print(f"before_uses_index={uses_index(before)}")
print(f"after_uses_index={uses_index(after)}")
print(f"matching_rows={len(list(db.execute(query)))}")`}</WorkshopCode>
        <p>Plan wording is engine specific. SQLite is used here to make the mechanism observable without a server. On your target database compare estimated and actual rows, buffers read, scan type and representative timings. A filter that returns most rows can favor a scan even when an index exists.</p>
        <h3>Practice: change the workload</h3>
        <p>Replace the equality filter with customer_id &gt;= 0. Predict whether the index is still useful. Then explain why adding indexes to every source column can make ingestion worse.</p>
        <WorkshopAnswer>
          <p>The new predicate matches every row, so the index offers little selectivity; a covering index may still be chosen because its pages are smaller. Measure the plan rather than requiring one answer. Every extra index adds update work, space and maintenance. Bound source extracts and coordinate new indexes with the source owner.</p>
          <p>A write-ahead log supports recovery according to the database's rules. It is not a substitute for tested backups and restore procedures. Replication can also copy accidental deletes, so it does not replace a recovery plan.</p>
        </WorkshopAnswer>
        <p>References: <a href="https://sqlite.org/eqp.html">SQLite query plans</a> and <a href="https://www.postgresql.org/docs/current/using-explain.html">PostgreSQL EXPLAIN</a>.</p>
      </DEWorkshop>

      <section style={{ marginBottom: 48 }}>
        <SubTitle>Optional PostgreSQL lab: an ordinary read versus a locking read</SubTitle>
        <Para>
          Use two psql sessions connected to the same disposable practice database,
          never a production database. The example uses its own table; stop if that
          name already exists. The timings are a safety limit, not a performance benchmark.
        </Para>
        <CodeBox label="Setup in the disposable database">{`CREATE TABLE lesson9_lock_lab (id integer PRIMARY KEY, status text NOT NULL);
INSERT INTO lesson9_lock_lab VALUES (1, 'placed');`}</CodeBox>
        <CodeBox label="Session A: hold an uncommitted row update">{`BEGIN;
UPDATE lesson9_lock_lab SET status = 'delivered' WHERE id = 1;
-- Leave this transaction open while running the Session B commands.`}</CodeBox>
        <CodeBox label="Session B: compare a normal SELECT and a locking SELECT">{`SELECT status FROM lesson9_lock_lab WHERE id = 1;
-- Returns 'placed': the uncommitted UPDATE is not visible.
SET lock_timeout = '1s';
SELECT status FROM lesson9_lock_lab WHERE id = 1 FOR UPDATE;
-- Times out waiting for the row lock held by Session A.
RESET lock_timeout;`}</CodeBox>
        <CodeBox label="Finish the lab">{`-- Session A: release the lock without keeping the test update.
ROLLBACK;
-- Session B: the locking read now succeeds; clean up only in this practice database.
SELECT status FROM lesson9_lock_lab WHERE id = 1 FOR UPDATE;
DROP TABLE lesson9_lock_lab;`}</CodeBox>
        <Para>
          In this lab each Session B command is run in autocommit mode. If you
          explicitly start a transaction, a lock-timeout error aborts it and you
          must roll it back before continuing. Conflicting table locks are a
          separate reason an ordinary SELECT can wait.
        </Para>
        <p>Official references: <a href="https://www.postgresql.org/docs/18/mvcc-intro.html">PostgreSQL MVCC</a>, <a href="https://www.postgresql.org/docs/18/transaction-iso.html">isolation levels</a>, <a href="https://www.postgresql.org/docs/18/explicit-locking.html">explicit locking</a>, <a href="https://www.postgresql.org/docs/18/wal-intro.html">WAL</a>, <a href="https://www.postgresql.org/docs/18/runtime-config-replication.html">replication retention</a>, and <a href="https://debezium.io/documentation/reference/stable/connectors/postgresql.html">Debezium PostgreSQL connector</a>.</p>
      </section>

      <KeyTakeaways items={[
        'Storage, indexing, caching, recovery, concurrency, and query planning are useful concepts across databases, but their implementations and guarantees differ by engine.',
        'B-tree indexes navigate ordered pages; PostgreSQL ordinary tables are heaps. LSM designs buffer writes and compact sorted files. Benchmark read, write, and space trade-offs for the workload.',
        'A suitable index can reduce lookup work, but scans can be cheaper. Indexes add storage and maintenance; account for partial indexes, constraints, and engine-specific update optimizations.',
        'A shared-buffer hit ratio is one signal, not a universal health score. Shared-buffer reads can hit the OS cache, and analytical queries may compete with operational traffic.',
        'In PostgreSQL WAL must be durable before a changed data page is written to disk; synchronous commit also flushes through the commit record. WAL supports recovery, physical replication, and logical decoding.',
        'PostgreSQL MVCC gives ordinary statements consistent snapshots. Snapshot timing depends on isolation level; locking reads and conflicting table locks can still wait.',
        'A long-held snapshot can delay cleanup and contribute to bloat. Scope transactions appropriately and coordinate timeout or session changes with the database owner.',
        'EXPLAIN shows a plan; EXPLAIN ANALYZE executes the statement. Compare estimates, actual rows, loops and buffers safely, considering multiple causes for estimation errors.',
        'OLTP and OLAP describe workload priorities, not strict product limitations. Evaluate production analytics, replicas, and warehouses against measured load, freshness, and cost.',
        'Practical skills include safe plan reading, identifying blockers, monitoring slot retention and disk usage, and investigating vacuum health before taking owner-approved action.',
      ]} />


      {/* ── Next Module CTA ──────────────────────────────────────────────── */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '24px', marginTop: 40 }}>
        <p style={{ fontSize: 10, color: 'var(--muted)', letterSpacing: '.12em', textTransform: 'uppercase', fontFamily: 'var(--font-mono)', fontWeight: 700, margin: '0 0 10px' }}>
          What comes next
        </p>
        <p style={{ fontSize: 15, color: 'var(--text)', lineHeight: 1.85, margin: '0 0 20px' }}>
          Lesson 10 explains the real difference between SQL and NoSQL — the relational model, document stores, key-value stores, and the decision framework for choosing the right database for any workload.
        </p>
        <Link href="/learn/data-engineering/sql-vs-nosql" style={{ background: '#00e676', color: '#000', padding: '11px 24px', borderRadius: 7, fontWeight: 700, fontSize: 13, textDecoration: 'none', display: 'inline-block' }}>
          Lesson 10 → SQL vs NoSQL — The Real Difference
        </Link>
      </div>
    </LearnLayout>
  )
}
