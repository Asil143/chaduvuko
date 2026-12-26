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
          Many databases use indexes, caching, logs, and concurrency controls, but
          their implementations and guarantees differ. This lesson uses PostgreSQL
          for concrete examples and labels other engine designs separately.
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
            Six useful concepts for investigating database behavior
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
            {[
              { num: '01', name: 'Storage Engine', desc: 'How data is physically organised on disk — the foundation everything else builds on.' },
              { num: '02', name: 'B-tree Index', desc: 'A sorted access structure that can speed up selective lookups and ranges.' },
              { num: '03', name: 'Buffer Pool', desc: 'The in-memory cache between disk and queries — the source of most performance gains and surprises.' },
              { num: '04', name: 'Write-Ahead Log', desc: 'The mechanism that makes databases crash-safe — also the source of replication and CDC.' },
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
          Two useful designs to compare are <strong>B-tree indexes</strong> and
          <strong> LSM trees</strong>. They are not exhaustive categories for all
          databases, and a database can combine several structures.
        </Para>

        <SubTitle>B-tree based storage engines</SubTitle>

        <Para>
          B-tree indexes organize keys in ordered pages. In PostgreSQL, ordinary tables
          use heap storage separate from B-tree indexes, and MVCC updates create new row
          versions rather than simply overwriting the old value. InnoDB instead stores
          rows in a clustered primary-key index.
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
  Index height grows approximately logarithmically with the key count.
  Cache, duplicate keys, visibility checks, and heap access affect I/O.

FULL TABLE SCAN (no WHERE clause or non-indexed column):
  A PostgreSQL sequential scan reads table heap pages, not index leaves.
  It can be a good choice when a query needs much of the table.

UPDATE existing row:
  In PostgreSQL, create a new row version and mark the old version.
  Index and disk-write behavior depends on the update and engine.

INSERT new row:
  Find the correct leaf page, insert in sorted order.
  If page is full → page split (expensive operation).`}</CodeBox>

        <SubTitle>LSM-tree based storage engines</SubTitle>

        <Para>
          LSM-tree (Log-Structured Merge-tree) designs typically maintain a mutable
          in-memory structure and flush sorted data to immutable files. Background
          compaction merges files and reclaims obsolete versions when safe.
        </Para>

        <CodeBox label="LSM-tree storage — the append-only write path">{`LSM-tree write path (Cassandra, RocksDB, HBase):

  WRITE (INSERT or UPDATE order 9284751):
    Record in WAL and MemTable; exact order and acknowledgment depend
    on the engine, configuration, and requested durability.

  BACKGROUND (when MemTable fills up):
    4. Flush MemTable to disk as new SSTable file     ← immutable sorted file
    5. Periodically COMPACT multiple SSTables         ← merge + remove old versions
       into fewer, larger sorted files

RESULT of multiple updates to same key:
  SSTable 1 (oldest): {order_id: 9284751, status: "placed"}
  SSTable 2:          {order_id: 9284751, status: "confirmed"}
  SSTable 3 (newest): {order_id: 9284751, status: "delivered"}

  READ: consult applicable in-memory and on-disk structures and resolve
  versions according to the engine's ordering and snapshot rules.
  Bloom filters can rule out a key but can have false positives.

TRADE-OFFS vs B-tree:
  ✓ Can favor write throughput through batching and sequential I/O
  ✗ Reads may need to consult multiple files
  ✗ Compaction consumes background CPU and I/O
  ✗ Space amplification (same data in multiple SSTables until compaction)

Best for: write-heavy workloads, time-series data, IoT streams, Kafka consumer state`}</CodeBox>

        <CompareTable
          headers={[
            { label: 'Property' },
            { label: 'B-tree Engine', color: '#00e676' },
            { label: 'LSM-tree Engine', color: '#7b61ff' },
          ]}
          keys={['prop', 'btree', 'lsm']}
          rows={[
            { prop: 'Write path', btree: 'Page and index maintenance; engine dependent', lsm: 'Mutable buffer, log and later file compaction' },
            { prop: 'Read path', btree: 'Tree navigation; may also fetch table rows', lsm: 'May consult memory and multiple sorted files' },
            { prop: 'Update', btree: 'Engine dependent; PostgreSQL uses MVCC row versions', lsm: 'New version; obsolete versions eventually compacted' },
            { prop: 'Delete', btree: 'Engine dependent; PostgreSQL cleanup uses VACUUM', lsm: 'Tombstones and cleanup depend on engine rules' },
            { prop: 'Space and throughput', btree: 'Depends on data, page splits and maintenance', lsm: 'Depends on compaction, versions and workload' },
            { prop: 'Examples', btree: 'PostgreSQL B-tree indexes; InnoDB clustered index', lsm: 'RocksDB, Cassandra, LevelDB, HBase' },
          ]}
        />
      </section>

      <Divider />

      {/* ── Part 03 — B-tree Indexes ─────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 03 — Indexes" />
        <SectionTitle>Indexes — The Mechanism That Makes Databases Usable</SectionTitle>

        <Para>
          An index provides an access path for selected values. PostgreSQL B-tree indexes
          store ordered keys and row references, but index structures differ across engines.
          The planner may prefer an index or a sequential scan depending on the query and data.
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
          from root to leaf takes O(log n) time — for a table of 100 million rows with
          a balanced B-tree of height 4, the lookup follows approximately four tree
          levels, but physical reads depend on caching and additional row access.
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
        <CodeBox label="Index scan vs full scan, and the composite-index benefit">{`        Matching rows can share heap pages, and cached pages may need no disk read.
        Additional index leaf pages may be needed for many matches. Compare actual
        plans and buffers rather than converting row counts directly into speedups.

RANGE QUERY benefit:
  SELECT * FROM orders WHERE city = 'New York' AND amount > 500
  Index on city narrows to New York rows, then filters amount.
  Index on (city, amount) composite — narrows to both criteria in one pass.`}</CodeBox>

        <SubTitle>Index types every data engineer must know</SubTitle>

        {[
          {
            type: 'B-tree Index (default)',
            color: '#00e676',
            use: 'A common index type supporting equality, range, and ordered access when the operator and query match.',
            example: 'CREATE INDEX idx_orders_city ON orders(city)',
            when: 'Consider query frequency, selectivity, foreign-key checks, and write load; measure before adding an index.',
            cost: 'Uses storage and can add write and maintenance overhead. The amount depends on workload and engine.',
          },
          {
            type: 'Composite Index',
            color: '#7b61ff',
            use: 'An index on multiple columns in a specific order. Leading columns are often important; engine and query shape determine other possible uses.',
            example: 'CREATE INDEX idx_orders_city_status ON orders(city, status)',
            when: 'Choose order using equality and range predicates, ordering requirements, and observed plans—not selectivity alone.',
            cost: 'Higher write overhead than single-column index. Larger storage footprint. Worth it when the query pattern is well-defined.',
          },
          {
            type: 'Unique Index',
            color: '#f97316',
            use: 'Enforces uniqueness according to the database’s rules. In PostgreSQL, unique indexes normally allow multiple NULL values unless NULLS NOT DISTINCT is specified.',
            example: 'CREATE UNIQUE INDEX idx_orders_order_id ON orders(order_id)',
            when: 'Any column that must be unique — email addresses, external IDs, usernames. Use UNIQUE CONSTRAINT rather than index directly for clarity.',
            cost: 'Same as B-tree plus uniqueness check on every write.',
          },
          {
            type: 'Partial Index',
            color: '#facc15',
            use: 'An index covering only rows matching a predicate. It can reduce index size when the subset is small and the planner recognizes the query condition.',
            example: "CREATE INDEX idx_pending_orders ON orders(created_at) WHERE status = 'pending'",
            when: "Queries whose predicates imply the index condition; verify the planner uses it for the actual query and parameters.",
            cost: 'Still requires maintenance for affected rows; benefits depend on workload and subset size.',
          },
          {
            type: 'Expression Index',
            color: '#4285f4',
            use: 'An index on a computed expression. PostgreSQL requires index expressions to use immutable functions.',
            example: 'CREATE INDEX idx_users_email_lower ON users (LOWER(email))',
            when: 'Consider when queries use a matching expression, and verify the actual plan.',
            cost: 'The expression and index require maintenance on relevant writes.',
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
          <strong>Index trade-off:</strong> An index may improve some reads but costs
          space and write maintenance. Partial indexes and engine optimizations affect
          the actual cost. Coordinate changes with the source owner and measure both
          read and write workloads.
        </Callout>

        <TryThis>
          On a PostgreSQL table you have access to, run <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>SELECT indexrelname, idx_scan FROM pg_stat_user_indexes WHERE relname = 'your_table'</code>.
          A low count is only a starting point: statistics can reset and an index may
          enforce constraints or support rare critical operations. Do not drop it
          without understanding its purpose and observing an appropriate workload.
        </TryThis>
      </section>

      <Divider />

      {/* ── Part 04 — Buffer Pool ─────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 04 — Buffer Pool" />
        <SectionTitle>The Buffer Pool — The Most Important Performance Variable</SectionTitle>

        <Para>
          PostgreSQL shared buffers cache database pages in memory; the operating system
          can also cache file data. A shared-buffer miss does not necessarily mean a
          physical disk read. Use hit rates together with I/O, latency, and workload metrics.
        </Para>

        <SubTitle>How the buffer pool works</SubTitle>

        <SubSubTitle>A cache hit and a cache miss, step by step</SubSubTitle>
        <CodeBox label="Buffer pool operation — cache hit vs cache miss">{`Buffer pool: 4 GB RAM allocated to PostgreSQL shared_buffers

State before a query runs:
  Buffer pool (4 GB): [page_1847, page_9234, page_2341 ... 500,000 pages cached]

QUERY: SELECT * FROM orders WHERE order_id = 9284751

Step 1: Query executor needs leaf page of orders index (page_8823)
  → Check buffer pool: page_8823 is in cache? YES → cache hit
  → Read from shared buffers

Step 2: Follow row pointer to data page (page_44219)
  → Check buffer pool: page_44219 in cache? NO → cache miss
  → Read through the operating system (which may cache it)
  → Load page_44219 into shared buffers, potentially evicting another page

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
  it reads millions of pages from disk into the buffer pool.
  It can compete for CPU, I/O and memory, and may evict useful pages.
  PostgreSQL also has strategies that limit cache disruption from large scans.`}</CodeBox>
        <Output>{`Measure source impact and coordinate large scans with the owner.
Read replicas or analytical copies can help, but add their own costs and lag.`}</Output>

        <SubTitle>Buffer pool sizing — why it matters so much</SubTitle>

        <Para>
          PostgreSQL's default <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>shared_buffers</code> setting
          may vary by installation. PostgreSQL documentation suggests 25% of RAM as
          a starting point for a dedicated server, not a universal optimum. Consider
          operating-system cache, other memory use, workload, and measured behavior.
        </Para>

        <CodeBox label="Buffer pool hit ratio — the key performance metric">{`Buffer pool hit ratio = (cache hits) / (cache hits + cache misses) × 100%

-- PostgreSQL: check buffer pool hit ratio
SELECT
    sum(heap_blks_hit) AS cache_hits,
    sum(heap_blks_read) AS shared_buffer_misses,
    ROUND(
        sum(heap_blks_hit)::numeric /
        NULLIF(sum(heap_blks_hit) + sum(heap_blks_read), 0) * 100, 2
    ) AS hit_ratio_pct
FROM pg_statio_user_tables;`}</CodeBox>
        <Output>{`These cumulative user-table heap counters exclude index and TOAST
access. Examine changes over a known interval, check statistics resets,
and compare with actual I/O latency and query behavior. There is no
universal hit-ratio threshold or direct conversion to query latency.`}</Output>
      </section>

      <Divider />

      {/* ── Part 05 — Write-Ahead Log ─────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 05 — Write-Ahead Log (WAL)" />
        <SectionTitle>Write-Ahead Log — Crash Safety, Replication, and CDC</SectionTitle>

        <Para>
          The Write-Ahead Log (WAL) — called the redo log in MySQL and the transaction
          log in SQL Server — is one of the most important concepts in database
          engineering. It is the mechanism that makes databases crash-safe, it is the
          source of replication between primary and replica databases, and it is the
          source of Change Data Capture (CDC) that data engineers use to ingest
          database changes in real-time.
        </Para>

        <SubTitle>What the WAL is and why it exists</SubTitle>

        <Para>
          In PostgreSQL, WAL records describing a change must be flushed to durable
          storage before the corresponding modified data page is written to disk.
          The in-memory page may be modified before the WAL is flushed. WAL is an
          internal recovery log, not a guaranteed complete business audit trail.
        </Para>

        <Para>
          With durable synchronous commit and correctly functioning storage, PostgreSQL
          can acknowledge a commit after flushing the necessary WAL without immediately
          flushing every changed data page. Crash recovery replays relevant WAL. Settings
          such as asynchronous commit change the acknowledgment durability trade-off.
        </Para>

        <CodeBox label="PostgreSQL WAL — simplified ordering">{`UPDATE orders SET status = 'delivered' WHERE order_id = 9284751

1. PostgreSQL modifies an in-memory page and generates WAL records.
2. Before writing that dirty page to the data file, it flushes the
   WAL needed to redo the change.
3. With synchronous_commit enabled, commit acknowledgment waits for
   the required WAL flush; the data page can be written separately.
4. After a crash, PostgreSQL replays WAL needed for recovery.

This illustrates ordering, not a literal record format. Durability also
depends on settings, storage behavior, and tested backup/restore.`}</CodeBox>

        <SubTitle>WAL as the source of replication</SubTitle>

        <Para>
          Read replicas in PostgreSQL work by streaming the WAL from the primary
          database to the replica and replaying it. The replica receives each WAL
          record and replays it on its own copy. Streaming replicas can lag, and
          high-availability designs have different configurations and trade-offs.
        </Para>

        <SubTitle>WAL as the source of Change Data Capture</SubTitle>

        <Para>
          This is the most relevant WAL concept for data engineers. CDC (Change Data
          Capture) captures changes from a source, using a log, triggers, or other
          mechanisms depending on the system. Tools like Debezium read PostgreSQL
          changes through its logical
          replication protocol, decode each change record, and publish it as a
          structured event to Kafka. This enables near-real-time data pipelines
          without polling the source database repeatedly.
        </Para>

        <SubSubTitle>The raw WAL record and the Kafka event Debezium turns it into</SubSubTitle>
        <CodeBox label="Illustrative change and Debezium-style event — not a raw WAL dump">{`Conceptual source change (not the WAL's binary format):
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
    "lsn": 28437128,            ← log sequence number (position in WAL)
    "txId": 847291
  }
}`}</CodeBox>

        <SubSubTitle>What consumes this event, and the latency you can expect</SubSubTitle>
        <CodeBox label="Downstream consumers and end-to-end CDC latency">{`This Kafka event is published to topic "production.public.orders"
Any consumer (data pipeline, search indexer, cache invalidator)
can subscribe to configured changes. Delivery and completeness depend on
connector configuration, permissions, source settings, and recovery.`}</CodeBox>
        <Output>{`End-to-end delay varies with source load, transactions, connector
health, network, consumer throughput, and downstream processing.
Measure lag and reconcile delivered data rather than assuming a latency.`}</Output>

        <TryThis>
          If you run or maintain a Debezium (or similar CDC) connector, find where its
          replication-slot lag or consumer lag is exposed — a metrics endpoint, a
          dashboard, or a direct query against pg_replication_slots. If you don't
          know where to look, investigate it with the database owner. Replication slots
          can retain WAL and fill storage; configured limits may invalidate lagging slots.
          Recovery depends on available WAL, snapshots, and connector state.
        </TryThis>
      </section>

      <Divider />

      {/* ── Part 06 — Transactions and MVCC ──────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 06 — Transactions and MVCC" />
        <SectionTitle>Transactions, ACID, and MVCC — How Databases Handle Concurrency</SectionTitle>

        <Para>
          A transaction is a group of database operations that execute as a single
          atomic unit — either all succeed together or all fail together with no
          partial state left behind. Transactions are what make databases safe for
          concurrent use by thousands of connections simultaneously. Without
          transaction semantics, concurrent reads and writes produce inconsistent,
          corrupt, or impossible data.
        </Para>

        <SubTitle>ACID — the four guarantees of a transaction</SubTitle>

        {[
          {
            letter: 'A',
            word: 'Atomicity',
            color: '#00e676',
            def: 'A database transaction commits its changes together or rolls them back. External calls and separate systems need their own coordination and idempotency.',
            real: 'A fictional internal ledger updates two account balances in one database transaction; an error triggers rollback.',
          },
          {
            letter: 'C',
            word: 'Consistency',
            color: '#7b61ff',
            def: 'A transaction should preserve the application’s defined invariants. Database constraints enforce only the rules actually declared and enabled.',
            real: 'An order cannot be placed for a restaurant_id that does not exist in the restaurants table. The FOREIGN KEY constraint prevents this, and any transaction that tries to create such an order fails.',
          },
          {
            letter: 'I',
            word: 'Isolation',
            color: '#f97316',
            def: 'The isolation level determines which concurrent effects are visible. Serializable execution provides a serializable outcome; weaker levels permit additional anomalies.',
            real: 'Two data engineers running queries simultaneously on a production database cannot see each other\'s in-progress changes. One engineer\'s half-completed UPDATE is invisible to the other until it is committed.',
          },
          {
            letter: 'D',
            word: 'Durability',
            color: '#4285f4',
            def: 'Committed data is expected to survive failures within the configured durability guarantees. Asynchronous commit, storage failures, and configuration affect the guarantee.',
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
          MVCC (Multi-Version Concurrency Control) that lets ordinary reads and writes
          often proceed concurrently using snapshots. In PostgreSQL Read Committed,
          each statement gets a new snapshot; Repeatable Read uses a transaction snapshot.
          Explicit locks and concurrent writes can still block.
        </Para>

        <SubSubTitle>Every update creates a new row version — the old ones don't disappear</SubSubTitle>
        <CodeBox label="MVCC — three versions of the same row, all on disk at once">{`PostgreSQL MVCC mechanism:

Simplified row-version metadata:
  xmin: transaction ID that created this row version
  xmax: can identify a deleting/updating transaction or a row lock;
        interpreting visibility requires additional metadata

Timeline:
  T=100 (txn 100): INSERT order {id:9284751, status:'placed'}
    Row: {id:9284751, status:'placed',  xmin:100, xmax:0}

  T=200 (txn 200): UPDATE status = 'confirmed'
    OLD row: {id:9284751, status:'placed',    xmin:100, xmax:200}  ← marked deleted
    NEW row: {id:9284751, status:'confirmed', xmin:200, xmax:0}    ← new version

  T=300 (txn 300): UPDATE status = 'delivered'
    OLD row: {id:9284751, status:'confirmed', xmin:200, xmax:300}  ← marked deleted
    NEW row: {id:9284751, status:'delivered', xmin:300, xmax:0}    ← current version

  Old versions can coexist until they are no longer needed and are reclaimed.
  Transaction IDs are identifiers, not wall-clock timestamps.`}</CodeBox>

        <SubSubTitle>Two concurrent readers, two different (both correct) answers — and cleanup via VACUUM</SubSubTitle>
        <CodeBox label="Two concurrent queries see different snapshots, neither blocks">{`Assume the shown updates committed in order. Two reads use different snapshots:

  QUERY A (analyst, started at T=250):
    Snapshot: includes transaction 200, but not transaction 300
    Sees: status='confirmed' (txn 200 committed, txn 300 not yet)
    Returns: 'confirmed'

  QUERY B (a second read, started at T=300 — after txn 300 committed):
    Snapshot: includes transaction 300
    Sees: status='delivered' (txn 300 committed)
    Returns: 'delivered'

NEITHER QUERY BLOCKED THE OTHER.
Ordinary SELECT and UPDATE usually do not block each other on row locks.
SELECT FOR UPDATE, concurrent writes, and table-level locks can wait.

VACUUM: old row versions are eventually cleaned up by the
        background VACUUM process once no transaction can see them.
        Without VACUUM, the table grows forever (table bloat).`}</CodeBox>

        <Callout type="info">
          <strong>Why MVCC matters for data engineers:</strong> A long-lived snapshot
          can prevent VACUUM from reclaiming versions it may still need. Separately,
          monitor replication-slot retention and connector lag. Diagnose both with the
          database owner rather than assuming one causes the other.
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
  EXPLAIN ANALYZE SELECT ... (same query)
  Shows: plan nodes, estimated vs actual rows, actual timing per node`}</CodeBox>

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

  A composite index on (city, amount) may be worth testing:
  CREATE INDEX idx_orders_city_amount ON orders(city, amount);
  Verify the chosen plan, buffers, write impact and representative timings.

Warning sign: estimated rows vs actual rows differ by 10×+
  Can indicate stale statistics, correlated columns, skew, or other
  estimation limits; investigate before changing settings.`}</CodeBox>

        <TryThis>
          Run EXPLAIN ANALYZE on your slowest recurring query. Compare the estimated
          row count on each node to the actual row count. A gap of 10× or more on any
          node warrants investigation. Statistics may be stale, but skew, correlated
          predicates and other estimation assumptions can also cause differences.
          EXPLAIN ANALYZE executes the statement: use a safe environment and approval.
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
            { dim: 'Storage layout', oltp: 'Often row-oriented', olap: 'Often column-oriented; engine dependent' },
            { dim: 'Optimised for', oltp: 'Operational transactions and point access', olap: 'Analytical scans and aggregations' },
            { dim: 'Concurrency', oltp: 'Depends on workload and deployment', olap: 'Depends on workload and deployment' },
            { dim: 'Data volume', oltp: 'Varies', olap: 'Varies; may include historical data' },
            { dim: 'Schema style', oltp: 'Often normalized', olap: 'Often dimensional or denormalized, not always' },
            { dim: 'Access paths', oltp: 'Indexes and other engine features', olap: 'May use partitioning, clustering, or indexes' },
            { dim: 'Transactions', oltp: 'Transactional requirements vary', olap: 'Capabilities vary by engine' },
            { dim: 'Examples', oltp: 'PostgreSQL, MySQL, SQL Server, Oracle', olap: 'Snowflake, BigQuery, Redshift, Azure Synapse, ClickHouse' },
          ]}
        />

        <Para>
          The data engineer's job is to bridge these two worlds — extract data from
          OLTP systems where it is created and load it into OLAP systems where it
          can be efficiently analysed. Systems can support mixed workloads, but large
          extracts may compete with operational traffic. Evaluate isolation, freshness,
          source impact, and cost before choosing the architecture.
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
            right: 'Indexes add storage and can add write overhead. A low scan count does not prove an index is unnecessary: it may enforce a constraint or serve a rare critical query.',
          },
          {
            wrong: '"The WAL is just a crash-recovery implementation detail — not something I need to think about"',
            right: 'PostgreSQL WAL supports recovery, physical replication, and logical decoding. CDC lag can also arise in connectors, networks, or downstream consumers.',
          },
          {
            wrong: '"MVCC means old row versions are cleaned up automatically the instant a transaction commits"',
            right: 'VACUUM reclaims eligible versions asynchronously. Long-lived snapshots and other retention horizons can delay cleanup; diagnose the actual blocker.',
          },
          {
            wrong: '"A read-only analytical query is always safe to run on a production OLTP database, since it doesn\'t write anything"',
            right: 'A read-only scan can compete for CPU, I/O, memory, or locks. Impact varies; measure it and agree on limits with the source owner.',
          },
          {
            wrong: '"If EXPLAIN\'s estimated row count is way off from the actual count, that\'s a database bug"',
            right: 'Estimates can differ because of stale statistics, skew, correlated predicates, or model limitations. Investigate rather than assuming one cause.',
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
            Fictional scenario — Fintech Company · Pipeline Suddenly Slow
          </div>

          <Para>
            Your daily ingestion pipeline pulls the last 24 hours of transactions
            from PostgreSQL. It runs every morning at 5 AM and normally finishes
            in 18 minutes. This morning it ran for 3 hours and is still going when
            you arrive at 9 AM. Nothing in the pipeline code changed. What happened?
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
              SELECT pg_blocking_pids(12345)
            </code>{' '}
            replacing 12345 with the observed ingestion PID. It returns an array of
            blocking PIDs. You check a blocker — it is
            a transaction started at 11 PM last night (10 hours ago) by a developer
            running an ad-hoc UPDATE statement that never committed. It has been
            sitting with an open transaction, holding row locks, for 10 hours.
          </Para>

          <Para>
            <strong>Step 3 — Understand why this blocked you:</strong> Your ingestion
            extraction uses SELECT FOR UPDATE and requests row locks held by the
            open transaction. An ordinary SELECT under MVCC normally does not wait
            for those row locks; other lock types can still block it.
          </Para>

          <Para>
            <strong>Step 4 — Resolution:</strong> Confirm the blocker and business impact
            with its owner and the database operator. The owner can commit or roll back
            when safe; terminating a session is an operational decision, not a default fix.
          </Para>

          <Para>
            <strong>Prevention:</strong> Check whether row locks are actually required,
            keep transaction scopes appropriate, and discuss an idle-in-transaction
            timeout with the database owner. It terminates idle sessions, not active
            long-running statements, and must be configured for the workload.
          </Para>

          <Para>
            This fictional case illustrates a lock investigation, not a guaranteed
            diagnosis or resolution time.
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
            a: `An index is an access structure that can help find or order rows. A PostgreSQL B-tree stores ordered keys and row references, but the planner may still choose a scan.

Indexes consume storage and can add write and maintenance costs. Measure representative query plans, write throughput, and constraints before adding or removing one.`,
          },
          {
            q: 'Q2. Explain Write-Ahead Logging and why it is important for data engineering.',
            a: `In PostgreSQL, WAL describing a change must be flushed before the modified data page is written to disk. The in-memory page may change first. With synchronous commit and appropriate storage settings, required WAL is flushed before acknowledging commit; crash recovery replays relevant WAL.

WAL also supports physical replication and logical decoding for CDC. Monitor slot retention and lag, and keep tested backups: replication can copy accidental changes and is not a backup.`,
          },
          {
            q: 'Q3. What is MVCC and how does it affect how you read data from a database in a pipeline?',
            a: `MVCC maintains row versions and visibility rules so ordinary PostgreSQL reads and writes can often proceed concurrently. Read Committed uses a fresh snapshot for each statement; Repeatable Read uses a transaction snapshot. Explicit locks and competing writes can still block.

Long-lived snapshots may delay cleanup of old versions. Select an isolation level that gives the extraction consistency needed, bound transaction duration, and monitor vacuum and resource use with the source owner.`,
          },
          {
            q: 'Q4. Your ingestion query takes 2 minutes to extract 1 million rows from a PostgreSQL table. What would you investigate first?',
            a: `First establish whether two minutes is actually slow for the row size, network, destination, and service objective. Inspect source waits, query plan, source and destination throughput, and resource contention.

With appropriate approval, use EXPLAIN (ANALYZE, BUFFERS) for a safe representative query; ANALYZE executes the statement and can impose load. A sequential scan can be optimal, and a shared-buffer read can come from the OS cache. Investigate lock type and blocker with the owner before intervening.`,
          },
          {
            q: 'Q5. What should you consider before running analytical queries on a production OLTP database?',
            a: `Read-only queries can still consume CPU, I/O, memory, connections, and locks. Estimate their impact, agree on safeguards with the source owner, and monitor application latency.

Depending on freshness and cost requirements, use a replica, analytical copy, bounded queries, or a mixed-workload design. Replicas have lag and consume resources; they do not eliminate every effect on the primary.`,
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
            a: 'An idle transaction can hold locks or retain a snapshot. Investigate the session, coordinate resolution with its owner, and consider an appropriately scoped timeout.',
          },
          {
            q: 'Adding indexes to a high-write OLTP table to speed up analytical queries',
            a: 'Indexes can improve reads but affect writes and storage. Measure the whole workload and review changes with the source owner; an analytical copy is one possible alternative.',
          },
          {
            q: 'Opening a new database connection per thread or per parallel task instead of using a connection pool',
            a: 'Unbounded concurrency or leaked connections can exhaust capacity. Size a pool and worker concurrency for the server, close connections after use, and coordinate limits with the database owner.',
          },
          {
            q: 'Dismissing a large gap between EXPLAIN\'s estimated and actual row counts as normal variance',
            a: 'Large estimation errors deserve investigation, including stale statistics, skew, correlations, and query assumptions. ANALYZE is not a universal fix.',
          },
          {
            q: 'Running a CDC connector in production with no monitoring on its lag against WAL retention',
            a: 'A lagging slot can retain WAL and exhaust disk, or be invalidated by configured limits. Monitor retained bytes, slot health, and consumer lag; recovery depends on the available source and connector state.',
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
            cause: 'Transactions are waiting on each other in a cycle. PostgreSQL detects the deadlock and aborts one transaction; the victim is not predictable.',
            fix: 'Investigate lock order across all relevant operations. Consistent ordering can reduce deadlocks but cannot eliminate every case. Retry the whole aborted transaction with a bounded policy when the operation is safe to retry.',
          },
          {
            error: `WARNING: table "orders" has bloat ratio of 340% — live rows: 12M, dead rows: 28.8M`,
            cause: 'Possible causes include insufficient vacuum throughput, an old snapshot, or a replication retention horizon. Row estimates alone do not prove the cause or exact on-disk bloat.',
            fix: 'Inspect transaction age using xact_start, vacuum progress, replication slots, and retention horizons with the database owner. Confirm the cause before adjusting autovacuum or requesting a session rollback; do not terminate sessions solely because of age.',
          },
          {
            error: `Debezium connector error: ERROR: logical replication slot "debezium_slot" requires WAL retention but WAL has been removed up to LSN 0/4A3B2910`,
            cause: 'A required WAL position is unavailable. Depending on configuration, an inactive or lagging slot can retain WAL until disk fills, or exceed a configured retention limit and be invalidated.',
            fix: 'Inspect slot state, retained WAL, connector offsets, backups, and available history with the database owner. Plan recovery and reconciliation for the specific failure; do not drop a slot or assume a full resnapshot is the only remedy. Monitor storage, retained bytes, and end-to-end lag.',
          },
          {
            error: `sqlalchemy.exc.OperationalError: (psycopg2.OperationalError) FATAL: remaining connection slots are reserved for non-replication superuser connections`,
            cause: 'The server has exhausted its non-reserved connection capacity. Limits, reserved slots, pool configuration, and session ownership vary by deployment.',
            fix: 'Inspect connection counts and owners with the database operator; reduce or close connections belonging to the responsible workload safely. Bound pool sizes and worker concurrency, close connections when done, and avoid bulk termination of other sessions.',
          },
          {
            error: `Query plan changed after ANALYZE — was using idx_orders_created_at, now doing Seq Scan on orders (25× slower)`,
            cause: 'PostgreSQL\'s query planner updated its statistics after ANALYZE and is now estimating that a sequential scan is cheaper than the index scan for this query. This often happens when the data distribution changed significantly — perhaps the orders table grew much larger, or the created_at column values became more clustered, making the planner think the index would return too many rows to be more efficient than a seq scan.',
            fix: 'Compare plans, estimated and actual rows, buffers, parameters, and data distribution in a safe environment. Stale or insufficient statistics are only one possibility. Test changes with the database owner before changing indexes or planner settings.',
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
        <h3>Worked example: a transaction rolls back</h3>
        <p>This separate SQLite example deliberately fails after the first update. The application explicitly rolls back; it does not claim that a database transaction can undo an external API call.</p>
        <WorkshopCode language="python" expectedOutput={`balances=[('A', 100), ('B', 50)]
total=150`}>{`import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE accounts (id TEXT PRIMARY KEY, balance INTEGER)")
db.executemany("INSERT INTO accounts VALUES (?, ?)", [("A", 100), ("B", 50)])
db.commit()
try:
    db.execute("BEGIN")
    db.execute("UPDATE accounts SET balance = balance - 20 WHERE id = 'A'")
    raise RuntimeError("simulated failure before credit")
except RuntimeError:
    db.rollback()

balances = list(db.execute("SELECT id, balance FROM accounts ORDER BY id"))
print(f"balances={balances}")
print(f"total={sum(balance for _, balance in balances)}")
db.close()`}</WorkshopCode>
        <h3>Practice: change the workload</h3>
        <p>Replace the equality filter with customer_id &gt;= 0. Predict whether the index is still useful. Then explain why adding indexes to every source column can make ingestion worse.</p>
        <WorkshopAnswer>
          <p>The new predicate matches every row, so the index offers little selectivity; a covering index may still be chosen because its pages are smaller. Measure the plan rather than requiring one answer. Every extra index adds update work, space and maintenance. Bound source extracts and coordinate new indexes with the source owner.</p>
          <p>A write-ahead log supports recovery according to the database's rules. It is not a substitute for tested backups and restore procedures. Replication can also copy accidental deletes, so it does not replace a recovery plan.</p>
        </WorkshopAnswer>
        <p>References: <a href="https://sqlite.org/eqp.html">SQLite query plans</a>, <a href="https://www.postgresql.org/docs/current/using-explain.html">PostgreSQL EXPLAIN</a>, <a href="https://www.postgresql.org/docs/current/wal-intro.html">WAL</a>, <a href="https://www.postgresql.org/docs/current/transaction-iso.html">transaction isolation</a>, <a href="https://www.postgresql.org/docs/current/explicit-locking.html">locking</a>, and <a href="https://www.postgresql.org/docs/current/warm-standby.html#STREAMING-REPLICATION-SLOTS">replication slots</a>.</p>
      </DEWorkshop>

      <KeyTakeaways items={[
        'Database implementations differ: PostgreSQL heap tables and B-tree indexes are not the same as an InnoDB clustered index or an LSM tree.',
        'Indexes can improve selective reads but consume space and add write costs. Measure real plans and preserve indexes that enforce constraints.',
        'A PostgreSQL shared-buffer miss may be served by the operating-system cache. Interpret hit counts with workload and I/O metrics, not fixed thresholds.',
        'WAL must be durable before a modified data page is written; synchronous commit also waits for the required WAL flush before acknowledging commit.',
        'PostgreSQL snapshots depend on isolation level. Ordinary reads often coexist with writes, but explicit locks and competing writes can block.',
        'Long-lived snapshots and replication slots need monitoring. Investigate with the source owner before terminating sessions or changing recovery state.',
        'EXPLAIN ANALYZE executes the query. Compare estimates, actual rows, buffers, and end-to-end timings using an appropriately safe workload.',
        'OLTP and OLAP describe workload tendencies, not rigid product boundaries. Evaluate source impact, freshness, and operating cost.',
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
