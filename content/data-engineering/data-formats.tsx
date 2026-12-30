import type { Metadata } from 'next'
import { LearnLayout } from '@/components/content/LearnLayout'
import Link from 'next/link'
import { Callout } from '@/components/content/Callout'
import { KeyTakeaways } from '@/components/content/KeyTakeaways'
import { DEWorkshop, WorkshopCode, WorkshopAnswer } from '@/components/content/DEWorkshop'

export const metadata: Metadata = {
  title: 'Data Formats — CSV, JSON, Parquet, Avro, ORC — Data Engineering | Chaduvuko',
  description:
    'Not just what each format is — but how it works internally, when to use it, what it costs in storage and compute, and what breaks when you choose the wrong one.',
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

// ── Reusable comparison table ────────────────────────────────────────────────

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
              fontSize: i === 0 ? 10 : 11,
              fontWeight: 700,
              letterSpacing: i === 0 ? '.12em' : '.06em',
              textTransform: 'uppercase',
              color: h.color ?? 'var(--muted)',
              fontFamily: 'var(--font-mono)',
              borderBottom: h.color ? `2px solid ${h.color}` : '1px solid var(--border)',
              background: h.color ? `${h.color}08` : 'var(--bg2)',
              minWidth: i === 0 ? 130 : 150,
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

export default function DataFormatsModule() {
  return (
    <LearnLayout
      title="Data Formats — CSV, JSON, Parquet, Avro, ORC"
      description="How each format works internally, when to use it, and what breaks when you pick the wrong one."
      section="Data Engineering — Lesson 08"
      readTime="60 min"
    >

      {/* ── Part 01 — Why Formats Matter ─────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 01 — Why This Matters More Than You Think" />
        <SectionTitle>The Format Decision That Changed Everything</SectionTitle>

        <Para>
          Analytical workloads often need a few columns from many records. Columnar
          formats such as Parquet and ORC organize data to make selective reads
          possible. Parquet's design separates column chunks and file metadata so
          compatible readers can locate the columns they need. The actual savings
          depend on data, encoding, query, storage and reader.
        </Para>
        <Para>
          Parquet began as a collaboration between Twitter and Cloudera engineers;
          an <a href="https://lists.apache.org/thread/m0fqcmqhxh8nph7l6otdomz84yvw5j1r">Apache mailing-list discussion</a>
          {' '}describes their contribution to the Hadoop ecosystem. Its design was
          motivated in part by making efficient columnar representation available
          across processing frameworks, including for nested data.
        </Para>

        <Para>
          The file format affects storage size, query performance, schema handling
          and interoperability alongside the engine, configuration and workload.
          An unsuitable choice can produce errors, slow pipelines, higher costs or
          operational complexity. Benchmark representative data before deciding.
        </Para>

        <Para>
          Every data engineer needs to know five formats fluently: <strong>CSV</strong>,
          <strong>JSON</strong>, <strong>Parquet</strong>, <strong>Avro</strong>, and
          <strong>ORC</strong>. Not because you will use all five in every project —
          you will not — but because you need to know which one is right for each
          situation and why.
        </Para>

        <HighlightBox>
          <div style={{
            fontSize: 15, fontWeight: 800, color: 'var(--text)',
            fontFamily: 'var(--font-display)', letterSpacing: '-0.3px', marginBottom: 14,
          }}>
            The fundamental split that explains everything
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
            <div>
              <div style={{
                fontSize: 11, fontWeight: 700, color: '#00e676',
                fontFamily: 'var(--font-mono)', letterSpacing: '.1em',
                textTransform: 'uppercase', marginBottom: 8,
              }}>Row-Oriented Formats</div>
              <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.8, marginBottom: 6 }}>
                Values for a record are stored together. Reading complete records can
                be convenient; accessing one field across many records often requires
                reading or parsing other fields too.
              </div>
              <div style={{
                fontSize: 12, color: '#00e676', fontFamily: 'var(--font-mono)',
              }}>CSV, JSON, Avro</div>
              <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 4 }}>
                Best for: writing individual records, streaming, data transfer
              </div>
            </div>
            <div>
              <div style={{
                fontSize: 11, fontWeight: 700, color: '#7b61ff',
                fontFamily: 'var(--font-mono)', letterSpacing: '.1em',
                textTransform: 'uppercase', marginBottom: 8,
              }}>Columnar Formats</div>
              <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.8, marginBottom: 6 }}>
                Values are organized by column within file groups or stripes. A compatible
                reader may read selected chunks; reconstructing records uses multiple
                columns. Performance depends on implementation and workload.
              </div>
              <div style={{
                fontSize: 12, color: '#7b61ff', fontFamily: 'var(--font-mono)',
              }}>Parquet, ORC</div>
              <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 4 }}>
                Best for: analytical queries, data lakes, warehousing
              </div>
            </div>
          </div>
        </HighlightBox>

        <CodeBox label="Row vs columnar — how the same data is laid out differently on disk">{`Same dataset: 4 orders

ORDER DATA:
  order_id | customer_id | city       | amount | status
  ─────────────────────────────────────────────────────
  9284751  | 4201938     | Seattle  | 380.00 | delivered
  9284752  | 1092847     | New York     | 220.00 | cancelled
  9284753  | 8374621     | Austin  | 540.00 | confirmed
  9284754  | 2938471     | Seattle  | 180.00 | delivered

ROW FORMAT (CSV / Avro):
  Disk block 1: [9284751, 4201938, Seattle, 380.00, delivered]
  Disk block 2: [9284752, 1092847, New York,    220.00, cancelled]
  Disk block 3: [9284753, 8374621, Austin, 540.00, confirmed]
  Disk block 4: [9284754, 2938471, Seattle, 180.00, delivered]

  Query: SELECT SUM(amount) FROM orders
  Must read: ALL 5 columns × 4 rows = 20 values read, 4 needed

COLUMNAR FORMAT (Parquet / ORC):
  Column "order_id":    [9284751, 9284752, 9284753, 9284754]
  Column "customer_id": [4201938, 1092847, 8374621, 2938471]
  Column "city":        [Seattle, New York, Austin, Seattle]
  Column "amount":      [380.00, 220.00, 540.00, 180.00]
  Column "status":      [delivered, cancelled, confirmed, delivered]

  Query: SELECT SUM(amount) FROM orders
  Reads: ONLY the "amount" column = 4 values read, 4 needed
  This simplified value-count example is not a byte or timing benchmark.
  Encodings, compression, metadata, caching and the engine affect I/O.`}</CodeBox>

        <TryThis>
          Pick a table you query regularly and count how many of its columns a typical
          query actually reads out of the total. A query reading 3 of 30 columns may
          benefit more from column projection than one reading 25, but the ratio of
          columns is not a measured I/O reduction. Compare scanned bytes and runtime.
        </TryThis>
      </section>

      <Divider />

      {/* ── Part 02 — CSV ────────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 02 — Format One" />
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18 }}>
          <div style={{
            background: 'rgba(0,230,118,0.12)', border: '2px solid #00e676',
            borderRadius: 10, padding: '6px 14px',
            fontSize: 13, fontWeight: 900, color: '#00e676',
            fontFamily: 'var(--font-mono)',
          }}>CSV</div>
          <h2 style={{
            fontSize: 'clamp(20px, 2.5vw, 26px)', fontWeight: 900,
            letterSpacing: '-1px', color: 'var(--text)', margin: 0,
            fontFamily: 'var(--font-display)',
          }}>Comma-Separated Values</h2>
        </div>

        <Para>
          CSV is a widely supported family of tabular text formats. A text editor can
          display it with the correct character encoding, but dialects and parser
          capabilities differ. It does not carry a standard enforced type schema;
          producers and consumers still need to agree on the contract.
        </Para>

        <SubTitle>How CSV works internally</SubTitle>

        <Para>
          CSV contains logical records with delimiter-separated fields. Quoting and escaping
          allow a field to contain a delimiter, quotation mark or even a newline, so one record
          need not occupy one physical line. Agree on the producer's dialect, header, encoding
          and null representation, then use a parser rather than splitting on punctuation.
        </Para>

        <CodeBox label="CSV internals — what the bytes actually look like">{`orders.csv — opened in a text editor:

order_id,customer_id,city,amount,status
9284751,4201938,Seattle,380.00,delivered
9284752,1092847,New York,220.00,cancelled
9284753,8374621,Austin,540.00,confirmed

What the file actually is on disk:
  order_id,customer_id,city,amount,status\n
  9284751,4201938,Seattle,380.00,delivered\n
  9284752,1092847,New York,220.00,cancelled\n

  \n = newline character (line ending)
  Every value is a string — there are no types
  380.00 is not a number — it is the characters '3','8','0','.','0','0'
  The application reading the file decides what type to interpret it as

Quoting rule (RFC 4180):
  If a value contains the delimiter, wrap it in double quotes:
  9284755,4201938,"Springfield, IL",380.00,delivered
                  ────────────────
                  quoted because it contains a comma

  If a value contains double quotes, escape them by doubling:
  9284756,4201938,"Hotel ""Grand"" New York",380.00,delivered`}</CodeBox>

        <SubTitle>What CSV does well and where it breaks</SubTitle>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 24 }}>
          <div style={{
            background: 'var(--surface)', border: '1px solid rgba(0,230,118,0.2)',
            borderRadius: 10, padding: '16px 18px',
          }}>
            <div style={{
              fontSize: 11, fontWeight: 700, color: '#00e676',
              fontFamily: 'var(--font-mono)', letterSpacing: '.1em',
              textTransform: 'uppercase', marginBottom: 10,
            }}>CSV strengths</div>
            {[
              'Widely supported across tools and languages, with dialect differences',
              'Human readable — open in any text editor',
              'Simple to generate — any language can write it',
              'A separate type contract may be supplied alongside the file',
              'Trivial to inspect and debug',
            ].map((s, i) => (
              <div key={i} style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.7, marginBottom: 4 }}>
                ✓ {s}
              </div>
            ))}
          </div>
          <div style={{
            background: 'var(--surface)', border: '1px solid rgba(255,71,87,0.2)',
            borderRadius: 10, padding: '16px 18px',
          }}>
            <div style={{
              fontSize: 11, fontWeight: 700, color: '#ff4757',
              fontFamily: 'var(--font-mono)', letterSpacing: '.1em',
              textTransform: 'uppercase', marginBottom: 10,
            }}>CSV weaknesses</div>
            {[
              'No data types — everything is a string until parsed',
              'No schema enforcement — any garbage can be written',
              'Text can be verbose; compression results depend on data and codec',
              'No standard native nesting — embedded values need an agreed convention',
              'Selective analytics may require scanning or parsing other fields in each relevant record',
              'Delimiter ambiguity — commas in values require quoting',
              'Encoding issues — no way to declare encoding in the file itself',
            ].map((s, i) => (
              <div key={i} style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.7, marginBottom: 4 }}>
                ✗ {s}
              </div>
            ))}
          </div>
        </div>

        <SubTitle>When to use CSV</SubTitle>
        <Para>
          CSV can suit vendor exports, finance reports, government open data and
          data exchange when participants agree on a dialect and type contract.
          Keeping source CSV in a lake's raw layer may support audit or replay;
          a separate Parquet or ORC representation may help analytical queries.
          Compare the costs and operational requirements of the actual workload.
        </Para>
      </section>

      <Divider />

      {/* ── Part 03 — JSON ───────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 03 — Format Two" />
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18 }}>
          <div style={{
            background: 'rgba(250,204,21,0.12)', border: '2px solid #facc15',
            borderRadius: 10, padding: '6px 14px',
            fontSize: 13, fontWeight: 900, color: '#facc15',
            fontFamily: 'var(--font-mono)',
          }}>JSON</div>
          <h2 style={{
            fontSize: 'clamp(20px, 2.5vw, 26px)', fontWeight: 900,
            letterSpacing: '-1px', color: 'var(--text)', margin: 0,
            fontFamily: 'var(--font-display)',
          }}>JavaScript Object Notation</h2>
        </div>

        <Para>
          JSON is common in APIs, events and configuration, but APIs and databases
          also use other representations. Data engineers may parse, validate,
          flatten or preserve JSON depending on the contract. Lesson 07 covered
          its structure; here we focus on storage and transfer.
        </Para>

        <SubTitle>JSON as a file format — NDJSON and JSON Lines</SubTitle>

        <Para>
          A single JSON object is fine for one record. But how do you store a million
          records? A single JSON array containing a million objects works but has a
          practical complication: ordinary json.load materializes the full array.
          A specialized incremental parser can stream array elements without loading everything.
          NDJSON makes independent record parsing simpler.
        </Para>

        <Para>
          One option used in data engineering is <strong>NDJSON</strong> (Newline
          Delimited JSON) or JSON Lines — one complete JSON value per line, with
          a newline between records. This example uses objects, but values need not
          be objects unless the application contract requires them. This framing
          allows readers to process one record at a time without loading the entire file.
        </Para>

        <CodeBox label="JSON array vs NDJSON — how large datasets are stored">{`Option 1 — single JSON array:
[
  {"order_id": 9284751, "amount": 380.00, "city": "Seattle"},
  {"order_id": 9284752, "amount": 220.00, "city": "New York"},
  ... 999,998 more records ...
  {"order_id": 10284750, "amount": 540.00, "city": "Austin"}
]
With json.load: the entire array is materialized in memory.
With a streaming JSON parser: elements can be processed incrementally.

Option 2 — NDJSON / JSON Lines:
{"order_id": 9284751, "amount": 380.00, "city": "Seattle"}
{"order_id": 9284752, "amount": 220.00, "city": "New York"}
{"order_id": 9284753, "amount": 540.00, "city": "Austin"}

Each line here is a complete, valid JSON object; other JSON values
are possible if the receiving application's contract permits them.
Parsers can process records line by line without materializing the file.
Memory still depends on the largest record and processing state.
Individual lines can be processed independently when the application
and data contract permit; check the chosen reader's options.

Python reading NDJSON efficiently:
  with open("orders.ndjson") as f:
      for line in f:                    # reads one line at a time
          record = json.loads(line)     # parses one object at a time
          process(record)               # processing may itself use memory`}</CodeBox>

        <SubTitle>JSON storage cost — the key overhead</SubTitle>

        <Para>
          JSON objects store their own key names. In a CSV with a header, column names
          appear once in that header. In the example below, "order_id" is repeated for every
          record. For a dataset with 20 fields and 100 million records, this key
          repetition contributes bytes. These keys describe the values; how much storage
          they add after compression depends on the dataset and codec.
        </Para>

        <CodeBox label="JSON key repetition overhead — the per-record cost">{`10 million order records stored as JSON:

Each record:
  {"order_id":9284751,"customer_id":4201938,"city":"Seattle",
   "amount":380.00,"status":"delivered","created_at":"2026-03-17"}

Key name overhead per record:
  "order_id"    = 10 chars
  "customer_id" = 13 chars
  "city"        = 6 chars
  "amount"      = 8 chars
  "status"      = 8 chars
  "created_at"  = 12 chars`}</CodeBox>
        <Output>{`Illustrative arithmetic for these ASCII key names:
  57 characters per record × 10M records = 570 MB uncompressed
  using decimal MB and one byte per character; excludes other syntax.

Hypothetical sizes for the same 10M orders — not a measured benchmark:
  JSON (uncompressed):  ~4.2 GB
  JSON (gzip):          ~0.9 GB
  CSV (uncompressed):   ~1.8 GB
  CSV (gzip):           ~0.4 GB
  Parquet:              ~0.3 GB  ← columnar + compression combined

Actual sizes depend on data, schema, writer settings and compression.
Measure both storage and query behavior for your workload.`}</Output>

        <SubTitle>When to use JSON</SubTitle>
        <Para>
          JSON can suit API communication, events, configuration and preserving raw
          responses. For analytical queries, compare a derived columnar representation
          with retaining JSON. Raw retention, query requirements, audit needs and
          cost determine whether to keep either or both.
        </Para>
      </section>

      <Divider />

      {/* ── Part 04 — Parquet ────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 04 — Format Three" />
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18 }}>
          <div style={{
            background: 'rgba(66,133,244,0.12)', border: '2px solid #4285f4',
            borderRadius: 10, padding: '6px 14px',
            fontSize: 13, fontWeight: 900, color: '#4285f4',
            fontFamily: 'var(--font-mono)',
          }}>PARQUET</div>
          <h2 style={{
            fontSize: 'clamp(20px, 2.5vw, 26px)', fontWeight: 900,
            letterSpacing: '-1px', color: 'var(--text)', margin: 0,
            fontFamily: 'var(--font-display)',
          }}>Apache Parquet</h2>
        </div>

        <Para>
          Parquet is a widely supported columnar file format in data lakes and analytics.
          Spark, Databricks and cloud tools can work with it, but a tool or warehouse
          does not necessarily store all data as Parquet. Its design can improve
          selective analytical reads; performance and cost must be measured.
        </Para>

        <SubTitle>Parquet internals — how it achieves its performance</SubTitle>

        <Para>
          Parquet files have a specific internal structure that enables two performance
          optimisations working together: columnar storage and column-level compression
          and statistics. Understanding both explains the performance numbers that
          seem almost impossible.
        </Para>

        <CodeBox label="Parquet file structure — the anatomy of a .parquet file">{`A Parquet file is divided into Row Groups.
Each Row Group contains Column Chunks.
Each Column Chunk is stored consecutively on disk.

FILE STRUCTURE:
┌─────────────────────────────────────────────────┐
│ Magic bytes: PAR1 (marks file as Parquet)       │
├─────────────────────────────────────────────────┤
│ ROW GROUP 1 (e.g., rows 1 – 100,000)            │
│   ├── Column Chunk: order_id                    │
│   │     [9284751, 9284752, 9284753 ...]          │
│   │     Encoding: DELTA_BINARY_PACKED            │
│   │     Compression: SNAPPY                      │
│   │     Min: 9284751  Max: 9384750  Nulls: 0    │
│   ├── Column Chunk: amount                      │
│   │     [380.00, 220.00, 540.00 ...]             │
│   │     Encoding: PLAIN                          │
│   │     Compression: SNAPPY                      │
│   │     Min: 50.00  Max: 4999.00  Nulls: 0      │
│   ├── Column Chunk: city                        │
│   │     [Seattle, New York, Seattle ...]       │
│   │     Encoding: RLE_DICTIONARY                 │
│   │     Compression: SNAPPY                      │
│   │     Min: Boston  Max: Seattle  Nulls: 0     │
│   └── Column Chunk: status                      │
│         [delivered, cancelled, delivered ...]    │
│         Encoding: RLE_DICTIONARY (few values)    │
├─────────────────────────────────────────────────┤
│ ROW GROUP 2 (rows 100,001 – 200,000)            │
│   ...same structure...                          │
├─────────────────────────────────────────────────┤
│ FILE FOOTER (metadata for the entire file)      │
│   Schema definition (column names + types)      │
│   Row group statistics (min/max per column)     │
│   Row group offsets (where each group starts)   │
│ Magic bytes: PAR1                               │
└─────────────────────────────────────────────────┘

The footer locates column chunks and can contain statistics.
Readers can use available, compatible metadata to avoid some reads;
which metadata exists and is used depends on writer and reader.`}</CodeBox>

        <SubTitle>The two mechanisms that make Parquet fast</SubTitle>

        <Para>
          <strong>Mechanism 1 — Predicate pushdown using statistics.</strong> The footer
          can contain min/max statistics for column chunks. A compatible engine can
          use valid statistics to skip row groups that cannot contain matching rows.
          Statistics may be absent, unsupported, or too broad to exclude any rows.
        </Para>

        <CodeBox label="Predicate pushdown — skipping row groups without reading them">{`Query: SELECT SUM(amount) FROM orders WHERE city = 'Seattle'

Parquet file has 10 row groups (1M rows each = 10M total rows)

Footer statistics for "city" column per row group:
  Row Group 1:  Min=Boston,  Max=Seattle     → MAY contain Seattle ✓ read
  Row Group 2:  Min=Chicago,   Max=Miami     → CANNOT contain Seattle ✗ skip
  Row Group 3:  Min=Baltimore, Max=Seattle → MAY contain Seattle ✓ read
  Row Group 4:  Min=Austin,    Max=Miami     → CANNOT contain Seattle ✗ skip
  ... assume the remaining 6 groups include 2 read and 4 skipped ...`}</CodeBox>
        <Output>{`Result: 6 of 10 row groups are skipped entirely.
        Only 4 million rows are read, not 10 million.
        This example skips 60% of row groups, not necessarily 60% of bytes
        or elapsed time. The other six groups are hypothetical.

Combined with columnar storage (reading only the amount and city columns):
  Traditional CSV:   Read 10M rows × 5 columns = 50M values
  Parquet:           Read 4M rows × 2 columns  = 8M values
  Simplified value-count ratio: 50M / 8M = 6.25×, not a measured
  byte reduction or runtime speedup. Encoding and actual file layout
  affect the bytes read; benchmarking determines elapsed time.`}</Output>

        <Para>
          <strong>Mechanism 2 — Encoding and compression per column.</strong> Because
          all values in a column chunk have the same type and often similar values,
          Parquet applies specialised encodings before compression. A column of order
          statuses with long consecutive runs can benefit from run-length encoding;
          dictionary encoding can represent repeated values using IDs. Writers choose
          encodings and compression based on configuration and implementation. An
          illustrative 8 MB to 180 KB result is not a measured or guaranteed ratio.
        </Para>

        <CodeBox label="Parquet encoding types — how each column type is compressed">{`ENCODING            WHAT IT DOES                    BEST FOR
────────────────────────────────────────────────────────────────────
PLAIN               Store values as-is              Small columns, floats
                    No encoding transformation       where values vary widely

DICTIONARY          Build a dictionary of unique     String columns with few
                    values, store index numbers       unique values (city, status,
                    instead of repeating strings      category, country code)
                    "Seattle"→0, "New York"→1
                    [0,1,0,0,1,0] instead of names

RLE (Run-Length     Consecutive repeating values     Boolean columns, sorted
Encoding)           stored as (value, count) pairs    columns, status fields
                    [delivered×847,cancelled×12]

DELTA_BINARY        Store differences between         Auto-increment IDs,
_PACKED             consecutive values               timestamps
                    [9284751, +1, +1, +1, +1]
                    instead of full values

After encoding, a configured codec such as Snappy, gzip or Zstandard
may compress data pages; uncompressed pages are also supported.
Compression ratio and CPU cost depend on the data and settings.`}</CodeBox>

        <SubTitle>Parquet schema evolution</SubTitle>

        <Para>
          New Parquet files can add columns while older files keep their original schemas.
          A compatible reader or table layer must reconcile those schemas and supply NULL for
          missing optional fields when appropriate. Test field names or IDs, type changes
          and the chosen reader's options; automatic schema reconciliation is not universal.
        </Para>

        <SubTitle>When to use Parquet</SubTitle>
        <Para>
          Parquet is a common option for analytical lake files, including datasets
          queried with SQL or Spark. ORC, Avro, source formats and native warehouse
          tables may be appropriate for other requirements. Compare interoperability,
          update behavior, file sizes, latency, costs and the chosen table layer.
        </Para>

        <TryThis>
          Check a query engine's scan statistics (Snowflake's query profile, Athena's
          "Data scanned", or Spark's SQL tab) on a Parquet table you use regularly.
          Check whether a filter reduces scan work and whether the engine reports
          row-group pruning. Little change may reflect absent or broad statistics,
          layout, caching, engine behavior or other factors; investigate before
          concluding that pushdown is broken.
        </TryThis>
      </section>

      <Divider />

      {/* ── Part 05 — Avro ───────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 05 — Format Four" />
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18 }}>
          <div style={{
            background: 'rgba(249,115,22,0.12)', border: '2px solid #f97316',
            borderRadius: 10, padding: '6px 14px',
            fontSize: 13, fontWeight: 900, color: '#f97316',
            fontFamily: 'var(--font-mono)',
          }}>AVRO</div>
          <h2 style={{
            fontSize: 'clamp(20px, 2.5vw, 26px)', fontWeight: 900,
            letterSpacing: '-1px', color: 'var(--text)', margin: 0,
            fontFamily: 'var(--font-display)',
          }}>Apache Avro</h2>
        </div>

        <Para>
          Avro is a schema-based serialization system used for records, files and
          messaging, including Kafka integrations. It was not designed specifically
          for Kafka. Its writer/reader schema resolution serves a different purpose
          from Parquet's column-oriented analytical file layout.
        </Para>

        <SubTitle>How Avro works — schema separation</SubTitle>

        <Para>
          Avro separates the schema from the data. The schema — written in JSON —
          defines the structure of every record: field names, types, whether fields
          are           nullable, and reader defaults for fields absent from the writer schema.
          A nullable union does not itself supply a default, and a default used in
          schema resolution does not make a field optional when encoding a record.
          The data is stored
          in a compact binary format that does not repeat field names. To read an
          record, you need the writer schema. An Avro object-container file embeds
          its writer schema in the header; individual message encodings may instead
          reference a registry schema ID. Distinguish those two transport conventions.
        </Para>

        <SubSubTitle>The schema, and the binary data it describes</SubSubTitle>
        <CodeBox label="Avro schema (JSON), and the data it governs">{`Avro schema (JSON; embedded in a container file header):
{
  "type": "record",
  "name": "Order",
  "namespace": "com.freshcart.data",
  "fields": [
    {"name": "order_id",     "type": "long"},
    {"name": "customer_id",  "type": "long"},
    {"name": "city",         "type": "string"},
    {"name": "amount",       "type": {"type": "bytes", "logicalType": "decimal",
                                      "precision": 10, "scale": 2}},
    {"name": "status",       "type": "string"},
    {"name": "promo_code",   "type": ["null", "string"], "default": null}
  ]
}

Logical record values shown for explanation, NOT actual binary bytes:
  [9284751][4201938][Seattle][380.00][delivered][null]
  [9284752][1092847][New York][220.00][cancelled][null]

  Encoded record values use the writer schema rather than repeating
  field names. Actual binary includes type-specific representations,
  such as a decimal encoded using its underlying bytes type.
  File and message size depend on data, framing and compression.`}</CodeBox>

        <SubSubTitle>The file layout, and why the schema sits in the header instead of the footer</SubSubTitle>
        <CodeBox label="Avro file format — schema-first, splittable data blocks">{`Avro file format:
  ┌──────────────────────────────────────────────┐
  │ File header: magic bytes + schema (JSON)     │  ← schema embedded in file
  ├──────────────────────────────────────────────┤
  │ Data block 1                                 │
  │   count + size + encoded records             │
  │   sync marker (block boundary)               │
  ├──────────────────────────────────────────────┤
  │ Data block 2 ...                             │
  └──────────────────────────────────────────────┘

Unlike Parquet: the container writer schema is in the file header.
Blocks may be compressed depending on the codec. Individual Avro
messages can use a different framing and schema-discovery convention.`}</CodeBox>

        <SubTitle>Schema evolution — Avro's killer feature</SubTitle>

        <Para>
          Avro's most important feature for data engineering is its formal support for
          schema evolution. When a producer changes the schema of the events it sends
          (adds a new field, removes a field, changes a default value), Avro's schema
          compatibility rules determine whether existing consumers can still read the
          new events without breaking.
        </Para>

        <CodeBox label="Avro schema compatibility rules — what changes are safe">{`SCHEMA COMPATIBILITY RULES:

BACKWARD COMPATIBLE (new schema can read old data):
  ✓ Add a new reader field with a default value
    Old: {order_id, amount, status}
    New: {order_id, amount, status, delivery_time_mins: ["null","int"], default=null}
    New reader reading old data: uses its default for the absent field.
    Old reader reading new data: does not expose a field it lacks.

FORWARD COMPATIBLE (old schema can read new data):
  ✓ Remove a field that had a default value
    Old: {order_id, amount, status, promo_code: default=null}
    New: {order_id, amount, status}
    Old consumers reading new data: use default for promo_code ✓

CHANGES TO EVALUATE BEFORE DEPLOYMENT:
  • Rename: aliases and reader/writer schemas affect resolution.
  • Type change: compatibility depends on types and direction.
  • Add without a reader default: new readers cannot fill the field
    when reading old records that lack it.
  • Remove: an old reader expecting the field needs an applicable
    default when reading new records without it.

WHY THIS MATTERS:
  In a Kafka pipeline, 50 microservices may consume from one topic.
  The impact depends on which schema each reader uses and whether
  it reads old or new data. Test the actual combinations.

  Schema Registry (Confluent or AWS Glue Schema Registry) enforces
  configured compatibility checks when schemas are registered through
  the integration. A registry is optional and does not guarantee that
  all consumers, messages or semantic changes are safe.`}</CodeBox>

        <SubTitle>Avro and Kafka — why they are paired</SubTitle>

        <Para>
          Avro and Kafka are one common pairing: Avro provides compact serialization
          and schema resolution, while Kafka transports records. JSON, Protobuf and
          other payload formats can also be used. Event rates, validation, compatibility,
          buffering and registry integration depend on the actual pipeline.
        </Para>

        <SubTitle>When to use Avro</SubTitle>
        <Para>
          Avro can suit event payloads, service serialization and file storage when
          writer/reader schema handling is useful. Parquet can suit selective analytical
          reads. Avro can also be stored as files, and streaming systems can write
          Parquet in batches; neither format belongs exclusively to motion or rest.
        </Para>
      </section>

      <Divider />

      {/* ── Part 06 — ORC ────────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 06 — Format Five" />
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18 }}>
          <div style={{
            background: 'rgba(139,92,246,0.12)', border: '2px solid #8b5cf6',
            borderRadius: 10, padding: '6px 14px',
            fontSize: 13, fontWeight: 900, color: '#8b5cf6',
            fontFamily: 'var(--font-mono)',
          }}>ORC</div>
          <h2 style={{
            fontSize: 'clamp(20px, 2.5vw, 26px)', fontWeight: 900,
            letterSpacing: '-1px', color: 'var(--text)', margin: 0,
            fontFamily: 'var(--font-display)',
          }}>Optimised Row Columnar</h2>
        </div>

        <Para>
          ORC is a columnar format developed for Hive and Hadoop workloads.
          It supports indexed reads, compression and nested types, and remains
          relevant in systems that support it. Actual defaults and usage depend on
          the engine, table configuration and deployment.
        </Para>

        <SubTitle>ORC vs Parquet — the practical differences</SubTitle>

        <Para>
          ORC and Parquet are genuinely similar — both are columnar, both use
          statistics-based predicate pushdown, both support compression and encoding,
          and both support schema evolution. The differences are in ecosystem support
          and a few technical details.
        </Para>

        <CompareTable
          headers={[
            { label: 'Dimension' },
            { label: 'Parquet', color: '#4285f4' },
            { label: 'ORC', color: '#8b5cf6' },
          ]}
          keys={['dim', 'parquet', 'orc']}
          rows={[
            { dim: 'Origin', parquet: 'Twitter + Cloudera (2013)', orc: 'Hortonworks + Facebook for Hive (2013)' },
            { dim: 'Ecosystem', parquet: 'Supported by many Spark and cloud analytics tools', orc: 'Supported by Hive and other compatible analytics engines' },
            { dim: 'Compression', parquet: 'Codec depends on writer and configuration', orc: 'Codec depends on writer and configuration; benchmark ratios' },
            { dim: 'Predicate pushdown', parquet: 'Compatible readers can use available statistics and indexes', orc: 'Compatible readers can use stripe and row indexes' },
            { dim: 'ACID transactions', parquet: 'Requires a compatible table layer and engine', orc: 'Hive ACID is a table/engine feature, not ORC alone' },
            { dim: 'Bloom filters', parquet: 'Supported (opt-in)', orc: 'Supported and widely used' },
            { dim: 'Nested types', parquet: 'Supports nested schemas; check reader interoperability', orc: 'Supports nested types; check reader interoperability' },
            { dim: 'Ecosystem fit', parquet: 'Common in cloud analytics and lakehouse tables', orc: 'Common in Hive and supported by additional tools' },
          ]}
        />

        <Callout type="tip">
          <strong>Practical choice:</strong> consider Parquet and ORC alongside other
          supported formats. Verify the tools and table features you actually need,
          then compare representative read, write, storage and maintenance costs.
          Existing standards are important, but ORC is not limited to legacy systems.
        </Callout>

        <SubTitle>When to use ORC</SubTitle>
        <Para>
          ORC can be a good fit for Hive tables or other systems that support it.
          Parquet can also be a strong choice for compatible analytics stacks.
          Compare ecosystem support and measured workload behavior rather than
          assuming either format always wins.
        </Para>
      </section>

      <Divider />

      {/* ── Part 07 — Format Comparison Table ───────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 07 — Direct Comparison" />
        <SectionTitle>All Five Formats — The Complete Decision Table</SectionTitle>

        <Para>
          Use this table to make the format decision quickly for any new pipeline or storage need.
        </Para>

        <CompareTable
          headers={[
            { label: 'Property' },
            { label: 'CSV', color: '#00e676' },
            { label: 'JSON', color: '#facc15' },
            { label: 'Parquet', color: '#4285f4' },
            { label: 'Avro', color: '#f97316' },
            { label: 'ORC', color: '#8b5cf6' },
          ]}
          keys={['prop', 'csv', 'json', 'parquet', 'avro', 'orc']}
          rows={[
            { prop: 'Storage layout', csv: 'Row', json: 'Row', parquet: 'Columnar', avro: 'Row', orc: 'Columnar' },
            { prop: 'Human readable', csv: '✓ Yes', json: '✓ Yes', parquet: '✗ Binary', avro: '✗ Binary', orc: '✗ Binary' },
            { prop: 'Has schema', csv: 'External contract / optional header', json: 'Structure plus optional external schema', parquet: 'Embedded in file', avro: 'Container header or message schema convention', orc: 'Embedded in file' },
            { prop: 'Schema evolution', csv: 'Contract and reader dependent', json: 'Contract and reader dependent', parquet: 'Reader / table layer dependent', avro: 'Writer/reader resolution; registry optional', orc: 'Reader / table layer dependent' },
            { prop: 'Supports nesting', csv: '✗ No', json: '✓ Yes (native)', parquet: '✓ Yes', avro: '✓ Yes', orc: '✓ Yes' },
            { prop: 'Compression', csv: 'External codec option', json: 'External codec option', parquet: 'Page codec / encoding options', avro: 'Container block codec options', orc: 'Compression and encoding options' },
            { prop: 'Read speed (analytics)', csv: 'Workload and engine dependent', json: 'Workload and engine dependent', parquet: 'Column projection can help', avro: 'Record layout; benchmark', orc: 'Column projection can help' },
            { prop: 'Write speed (streaming)', csv: 'Depends on producer and framing', json: 'Depends on producer and framing', parquet: 'Writers generally batch files', avro: 'Record serialization or container blocks', orc: 'Writers generally batch files' },
            { prop: 'Predicate pushdown', csv: 'Engine and layout dependent', json: 'Engine and layout dependent', parquet: 'Available statistics / reader dependent', avro: 'Engine and layout dependent', orc: 'Stripe / row indexes where supported' },
            { prop: 'Splittability', csv: 'Reader, dialect and codec dependent', json: 'Framing, reader and codec dependent', parquet: 'Row groups where supported', avro: 'Container blocks where supported', orc: 'Stripes where supported' },
            { prop: 'Best use case', csv: 'Data exchange, exports', json: 'APIs, events, configs', parquet: 'Data lake storage, analytics', avro: 'Kafka streaming, CDC', orc: 'Hive tables, legacy Hadoop' },
            { prop: 'Size vs CSV', csv: 'Baseline for a chosen sample', json: 'Measure with equivalent data', parquet: 'Measure with equivalent data', avro: 'Measure with equivalent data', orc: 'Measure with equivalent data' },
          ]}
        />
      </section>

      <Divider />

      {/* ── Part 08 — Storage Size Reality ───────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 08 — Storage Cost Reality" />
        <SectionTitle>Illustrative Storage Numbers — How to Compare Costs</SectionTitle>

        <Para>
          The earlier lesson gave the following 100-million-row sizes without a
          dataset, measurement method, writer settings or source. Retain them as
          hypothetical arithmetic inputs, not production benchmarks. Actual size
          depends on the records, encoding, compression and file layout.
        </Para>

        <SubSubTitle>Uncompressed and compressed size, by format</SubSubTitle>
        <CodeBox label="Hypothetical 100 million order records — not measured sizes">{`Illustrative dataset: 100M orders, 12 columns
  order_id, customer_id, restaurant_id, city, category,
  amount, quantity, status, payment_method, created_at,
  delivered_at, promo_code (50% null)

FORMAT              UNCOMPRESSED    WITH COMPRESSION    NOTES
────────────────────────────────────────────────────────────────────────
CSV                 ~38 GB          ~9 GB (gzip)        Baseline
JSON (NDJSON)       ~72 GB          ~14 GB (gzip)       Key names repeated
Avro                ~22 GB          ~11 GB (snappy)     Compact binary,
                                                         no key repetition
Parquet             not specified   ~4.2 GB (snappy)    Columnar encoding
                                    ~2.8 GB (zstd)      and optional compression
ORC                 not specified   ~3.9 GB (zlib)      Columnar encoding,
                                    ~3.1 GB (snappy)     slightly different
                                                         compression tradeoffs`}</CodeBox>

        <SubSubTitle>What the hypothetical sizes cost under an assumed rate</SubSubTitle>
        <CodeBox label="Illustrative storage-only arithmetic — not a current price quote">{`ASSUMED RATE: $0.023 per decimal GB per month, for illustration only:
  CSV (gzip):    9.0 GB × $0.023 = $0.21/month
  JSON (gzip):   14.0 GB × $0.023 = $0.32/month
  Avro (snappy): 11.0 GB × $0.023 = $0.25/month
  Parquet (snappy): 4.2 GB × $0.023 = $0.097/month
  Parquet (zstd):   2.8 GB × $0.023 = $0.064/month

At 1 BILLION rows (10× scale) — annual cost difference:
  CSV (gzip):     $2.07/month → $24.84/year
  Parquet (zstd): $0.644/month → $7.728/year

At 100 BILLION rows (1000× scale) — annual cost difference:
  CSV (gzip):     $2,484/year
  Parquet (zstd): $772.80/year

Assumes size scales linearly and remains stored all year. Excludes
requests, retrieval, transfer, compute, conversion, replication and
overlapping copies. Actual rates, units, tiers and regions vary.`}</CodeBox>
        <Para>
          Check current <a href="https://aws.amazon.com/s3/pricing/">AWS S3 pricing</a>
          {' '}and the relevant query-engine pricing for your region, storage class,
          usage and billing units. The assumed rate above is not a current quote.
        </Para>

        <SubTitle>The format decision for each layer in Medallion Architecture</SubTitle>

        <CompareTable
          headers={[
            { label: 'Layer' },
            { label: 'Recommended Format', color: '#00e676' },
            { label: 'Why', color: '#7b61ff' },
          ]}
          keys={['layer', 'format', 'why']}
          rows={[
            {
              layer: 'Landing Zone',
              format: 'Original format (CSV/JSON/Avro as-is)',
              why: 'Preserve exactly what arrived from the source. Do not transform at this stage — just store.',
            },
            {
              layer: 'Bronze',
              format: 'Original format or a derived table, depending on design',
              why: 'Preserve source data and metadata as needed; use a compatible columnar representation when measurements justify it.',
            },
            {
              layer: 'Silver',
              format: 'Parquet or Delta Lake (Parquet + transaction log)',
              why: 'Cleaned and structured data. A compatible table format can add transaction and history features; retention and deletion obligations need separate review.',
            },
            {
              layer: 'Gold',
              format: 'Parquet in data lake or native warehouse tables',
              why: 'Aggregated metrics can be stored in a warehouse or lake table. Design backup, retention and access independently of file format.',
            },
            {
              layer: 'Kafka Topics (streaming)',
              format: 'Avro, Protobuf, JSON or another agreed encoding',
              why: 'Choose payload format, validation, compatibility and optional registry integration for the producer and consumers.',
            },
          ]}
        />

        <TryThis>
          Estimate the size of your own team's largest CSV or JSON dataset still
          sitting in the lake. Convert a representative, permitted sample using
          documented settings, then measure sizes and actual queries. Estimate storage,
          query, conversion and parallel-run costs using current regional pricing.
          State sample limits and do not assume the illustrative ratios above apply.
        </TryThis>
      </section>

      <Divider />

      {/* ── Misconceptions ────────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="myth">
        <SectionTag text="// Misconceptions" />
        <SectionTitle>Five Misconceptions About Data Formats</SectionTitle>

        {[
          {
            wrong: '"CSV is fine to keep in the data lake — storage is cheap"',
            right: 'Keeping source CSV may support audit or replay, but analytical storage and scans can have costs. Compare measured data, query patterns, retention requirements and the cost of a derived columnar copy.',
          },
          {
            wrong: '"JSON and Parquet are basically interchangeable — they\'re both just files in the lake"',
            right: 'JSON and Parquet have different representations and access patterns. Repeated keys and column projection can matter, but the unsourced size examples are hypothetical. Benchmark equivalent records and reader settings.',
          },
          {
            wrong: '"Avro is strictly worse than Parquet since Parquet is faster for analytics"',
            right: 'Avro can be useful for schema-based record serialization, while Parquet can be useful for selective analytical reads. Streaming systems can write columnar files in batches, and other event encodings are possible.',
          },
          {
            wrong: '"Parquet\'s schema evolution means old and new files get automatically reconciled into one clean schema"',
            right: 'Compatible readers or table layers may reconcile schemas and return NULL for fields absent from old files, but others need explicit configuration or fail. Nothing is automatically backfilled; apply a default only if the business meaning supports it.',
          },
          {
            wrong: '"ORC is obsolete now that Parquet has won"',
            right: 'ORC remains supported in Hive and other engines. Compare compatible features, actual workload performance and existing operating practices; neither format is automatically the right choice for every project.',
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
        <SectionTitle>Migrating a CSV Data Lake to Parquet — A Hypothetical Scenario</SectionTitle>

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
            Fictional scenario — E-commerce Company · Cost and Performance Review
          </div>

          <Para>
            In this fictional exercise, you join a 3-year-old e-commerce company
            as their second data engineer. The numbers below are invented teaching
            inputs, not an observed company result or a typical benchmark.
            The data lake on S3 contains 3 years of data — all stored as gzip-compressed
            CSV files. Total size: 4.2 TB. Monthly S3 cost: $97. Monthly Athena query
            cost (pay-per-TB-scanned): $840. The analytics team runs 200+ queries per
            day and complains that dashboards refresh in 8–12 minutes.
          </Para>

          <Para>
            Your first investigation: you run the same query against a CSV file and
            a Parquet version you create from a sample. The query scans 2.4 GB of CSV
            in 47 seconds. The same query against Parquet scans 180 MB and finishes
            in 3.2 seconds. 15× faster, 13× less data scanned.
          </Para>

          <Para>
            <strong>The migration plan you propose:</strong> Convert all historical
            CSV files to Parquet, using date partitioning if the workload supports it.
            Run both formats in parallel while validating row counts, keys, nulls and
            canonicalized record-level checksums; raw CSV and Parquet file checksums
            cannot match because their bytes differ. Review retention and rollback
            before switching queries or retiring source files.
          </Para>

          <Para>
            <strong>The results after migration:</strong> S3 storage drops from
            4.2 TB to 680 GB — a 6.2× reduction. Monthly S3 cost drops from $97
            to $16. Monthly Athena cost drops from $840 to $62. Dashboard refresh
            time drops from 8–12 minutes to 45–90 seconds. The illustrative
            recurring difference is ($97 − $16 + $840 − $62) × 12 = $10,308 per
            year, before migration, parallel-run and other costs. The fictional
            migration effort is two weeks.
          </Para>

          <Para>
            These values do not establish typical migration outcomes. Test a
            representative sample and record data equivalence, bytes scanned,
            latency distribution, costs, risks and rollback criteria.
          </Para>
          <Para>
            For a sourced example, an <a href="https://careersatdoordash.com/blog/2022-summer-intern-projects-article-3/">April 4, 2023 DoorDash engineering article</a>
            {' '}describes a 2022 project that wrote revenue-platform events as
            schema-defined Parquet so teams could query them in Spark notebooks
            without decoding the previous encoded JSON representation. This is
            a dated project account, not evidence that JSON is generally unqueryable
            or that the architecture is unchanged today.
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
            q: 'Q1. Why is Parquet significantly faster than CSV for analytical queries, even when both are stored on the same hardware?',
            a: `Parquet can be faster than CSV for some analytical workloads because column projection and statistics can reduce the data a compatible reader needs.

The first is columnar storage. CSV stores fields by record, so a reader usually parses the relevant records to find desired fields. Parquet organizes column chunks so a compatible reader can avoid unneeded chunks. A two-of-twenty column count does not prove a 90% byte reduction: column widths, compression and metadata vary.

The second is predicate pushdown using available column statistics. A compatible engine may use valid row-group min/max values to skip groups that cannot match a filter. Row-group sizes, statistics, comparisons and reader support vary; overlapping ranges can prevent pruning.

An illustrative 50 GB versus 300 MB comparison is approximately 167 times fewer bytes, but it is not a measured result or a runtime guarantee. Benchmark equivalent data, filters, caching, scanned bytes, elapsed time and costs.`,
          },
          {
            q: 'Q2. Why might you choose Avro over Parquet for a Kafka pipeline?',
            a: `This is a question about choosing the right tool for the right job rather than picking an absolute winner. A Kafka producer can serialize individual records using Avro, JSON, Protobuf or another agreed encoding.

Parquet is a columnar file format optimized for selective analytical reads. Streaming applications can write Parquet using file writers and buffering or rolling policies; the resulting file latency, size and resources depend on configuration. It is not incompatible with streaming.

Avro supports record serialization and schema resolution. Producers and brokers can still buffer or batch records; latency depends on the system and cannot be inferred from the format alone.

Avro's writer/reader schema rules can help teams manage changes. A registry can enforce configured compatibility at registration, but does not replace consumer testing or coordination.

One possible pattern is Avro events in Kafka, a retained raw landing format, and Parquet files for an analytical table. Other combinations are valid; select and test the actual boundaries.`,
          },
          {
            q: 'Q3. What is schema evolution and why does it matter for a long-running data pipeline?',
            a: `Schema evolution is the ability of a data format to handle changes to the structure of data — adding, removing, or modifying fields — without requiring all existing data to be rewritten or all existing consumers to update simultaneously.

In a real data pipeline, schema changes are inevitable. A development team adds a new field to their API response. A business requirement changes and a new column is needed. A field that was always required is now optional. These changes happen continuously over a multi-year pipeline lifetime.

Without an agreed compatibility strategy, some schema changes require coordinated consumer updates, transformations or historical backfills. Whether a rewrite or downtime is needed depends on the change and system design.

With schema evolution support, handling depends on the format and reader. A compatible Parquet reader or table layer may reconcile old files and supply NULL for an absent optional column; other configurations may need explicit merging or fail. Avro resolves writer and reader schemas using rules for defaults, types and aliases. A configured registry can check schemas, but is not required for the format.

For a long-running pipeline with three years of history, a new field may be available only in new source records. Whether old values can be derived, left missing or must be backfilled depends on the business meaning and available source data. A dbt model cannot invent absent source values. Planning and testing compatibility can reduce unnecessary rewrites.`,
          },
          {
            q: 'Q4. A CSV file from a vendor is causing your pipeline to fail intermittently. What are the five most likely causes you would check first?',
            a: `            CSV's lack of built-in type enforcement can cause intermittent failures when the producer's contract or data changes. Investigate rather than assuming it is the most common cause.

The first thing I check is logical record and field counts using a CSV parser configured for the vendor's dialect. Quoted delimiters and embedded newlines make counting commas or physical lines unreliable. Decide how to report malformed records.

The second is null representation. Ask which markers are allowed for each field; empty strings, N/A or NULL may be markers, while -1 or 0 can be legitimate numbers. Configure only agreed markers and validate numeric fields.

The third is encoding. An export can change from UTF-8 to another encoding. Obtain the declared encoding, validate decoding and investigate failures. Detection tools are heuristics, not proof; a 100-byte sample may be insufficient.

The fourth is line endings. Windows systems produce \r\n; Unix produces \n. Some CSV parsers handle both; others do not. A vendor who changes their export system from Windows to Linux (or vice versa) silently changes the line ending. I add universal newline mode to my reader.

The fifth is the header row. Some vendors include the header row in some exports but not others, or include a metadata row above the header that describes the extract date. I validate that the first row exactly matches the expected column names before processing the rest of the file.`,
          },
          {
            q: 'Q5. Your data lake has 5 years of historical data stored as CSV. A new analyst joins and complains that her queries take 20 minutes. What is the root cause and what is your solution?',
            a: `            The root cause is not established by query duration alone. Inspect the query plan, filters, file layout, scanned bytes, resource use, concurrency and source statistics before attributing the delay.

            Some queries are column-selective or time-selective. A compatible engine can prune partitions independently of whether files are CSV or Parquet; Parquet may also allow column and row-group pruning when the layout and reader support it.

My solution has three components, in priority order.

First, benchmark a representative sample in Parquet with a suitable partition strategy. Compare logically equivalent results, bytes scanned, elapsed time and total costs against the CSV baseline. Do not promise that 4 TB becomes 8 GB or that a specific speedup will occur.

Second, if date filtering is common, consider paths such as s3://bucket/orders/date=2026-03-17/ and register partitions as the engine requires. Confirm pruning with a relevant filter and query plan. Parquet may also use column and row-group pruning without directory partitions.

Third, evaluate materialized aggregates for frequently run queries, considering freshness, cost and correctness. Revenue-by-city may benefit from a daily summary if its grain and refresh requirements fit.

I would present an incremental migration plan with validation, access controls, rollback and measured before-and-after results. Duration and benefit depend on the environment.`,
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
            q: 'Pointing a query engine at a Parquet directory without checking it actually contains matching files',
            a: 'The Error Library notes that an empty or incorrect path is one possible cause of an "Unable to infer schema" exception. Check permissions, input paths and writer output; conflicting schemas can produce different errors and need separate investigation. For S3, use an appropriately scoped listing to inspect the expected prefix.',
          },
          {
            q: 'Removing or renaming an Avro field without checking compatibility first',
            a: 'Registry compatibility depends on the configured direction, previous schemas and the proposed change. Inspect the compatibility response and test actual writer/reader combinations; a staged change or alias may help, but adding a default immediately before removal is not a universal fix.',
          },
          {
            q: 'Assuming a date filter always prunes Parquet files without checking the plan',
            a: 'A large scan for a seven-day filter can have several causes. Partition pruning and Parquet row-group pruning are separate mechanisms; either may help depending on layout, filter, metadata and engine support. Inspect the query plan and scanned bytes.',
          },
          {
            q: 'Publishing incomplete Parquet or ORC output without a supported commit protocol',
            a: 'An incomplete file can have an unreadable footer. Use the engine and storage system\'s supported commit or table-publication mechanism, validate outputs and make readers observe only committed data. An S3 copy followed by deletion is not an atomic multi-object rename.',
          },
          {
            q: 'Treating NULLs in old Parquet files after a schema change as a bug rather than expected behavior',
            a: 'A compatible configured reader may return NULL for fields absent from older files, but other readers can fail or need schema reconciliation. Investigate the source and contract; use COALESCE only when a default has the correct business meaning, or plan a validated backfill.',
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
            error: `Spark AnalysisException: Unable to infer schema for Parquet. It must be specified manually.`,
            cause: 'One possible cause is that Spark found no readable Parquet files at the path. Permissions, filters, empty outputs and different schema errors also need investigation; the message alone does not establish a conflicting schema.',
            fix: 'Verify the path, permissions, input files and writer output. For S3, an appropriate aws s3 ls command can help inspect the prefix. If files exist and schema reconciliation is needed, test spark.read.option("mergeSchema", "true").parquet("path") for compatible schemas. Investigate incompatible types separately; merging is not guaranteed to resolve them.',
          },
          {
            error: `ConfluentSchemaRegistryException: Schema being registered is incompatible with an earlier schema for subject "orders-value"`,
            cause: 'A proposed schema is incompatible with the configured subject policy and the relevant prior schema versions. Whether removal, renaming or a type change is allowed depends on direction, field defaults, aliases, format and configuration.',
            fix: 'Inspect the subject compatibility mode and schema diff, then test the actual old/new writer and reader combinations. Coordinate a staged migration if needed; adding a new field, retaining an old one or using a supported alias may be options. Registration checks do not prove every consumer or semantic change is safe.',
          },
          {
            error: `Athena query scanned 4.2 TB and cost $20.48 for a query that should only need last 7 days of data`,
            cause: 'Missing partition pruning is one possible cause. Incorrect filters, unregistered partitions, broad row-group statistics, file layout or the query itself may also affect scanning. The $20.48 figure is illustrative, not a current pricing quote.',
            fix: 'Inspect the table definition, partition keys, query plan, filters and scan metrics. If date partitioning fits, use an appropriate layout and catalog registration such as Hive-style paths and supported partition discovery. Filter the actual partition key and measure the result; do not assume a particular reduction.',
          },
          {
            error: `ORC file: java.io.IOException: Malformed ORC file footer. Cannot read file.`,
            cause: 'A malformed footer can result from an incomplete write, corruption, an incorrect file type or an incompatible reader. The error alone does not identify which cause occurred.',
            fix: 'Quarantine the affected object under the recovery policy, inspect logs and validate a replacement before publishing it. Use the engine and storage system\'s supported commit protocol or transactional table layer; S3 copy plus delete is not an atomic multi-file rename. Avoid exposing uncommitted outputs and test concurrent-reader behavior.',
          },
          {
            error: `Parquet file has 47 columns but dbt model expects 52 — 5 columns return NULL for all rows after pipeline upgrade`,
            cause: 'A schema change is one possible explanation. Compatible configured readers can supply NULL for fields absent from older files, while other readers may need explicit reconciliation or fail. Verify file schemas, reader options and which dates are affected.',
            fix: 'Document the change and agree what missing historical values mean. Apply COALESCE only when the default is valid; otherwise retain NULL or plan a tested backfill from reliable source data. Validate the result and consider backfill cost, lineage and rollback.',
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

      <DEWorkshop title="Read the CSV record that spans two lines"
        objective="Choose a parser and format based on record boundaries, types, projection and schema evolution."
        prerequisites="Structured and semi-structured data; understand strings and encoding. Run the example with standard-library Python 3.">
        <p>A supplier sends a customer name containing a comma and a note containing a newline. Splitting the file on commas or counting physical lines will misread the records. CSV is a family of dialects with quoting and escaping rules; use a parser configured for the producer's dialect.</p>
        <WorkshopCode language="python" expectedOutput={"records=1\nname=Rao, Anika\nnote_lines=2\namount=12.50"}>{`import csv
import io
from decimal import Decimal

buffer = io.StringIO(newline="")
writer = csv.writer(buffer)
writer.writerow(["id", "name", "note", "amount"])
writer.writerow([1, "Rao, Anika", "first line" + chr(10) + "second line", "12.50"])
buffer.seek(0)
rows = list(csv.DictReader(buffer))
print(f"records={len(rows)}")
print(f"name={rows[0]['name']}")
print(f"note_lines={len(rows[0]['note'].splitlines())}")
print(f"amount={Decimal(rows[0]['amount']):.2f}")`}</WorkshopCode>
        <p>This preserves text faithfully but still needs a separate type contract: CSV gives you strings. For analytical scans, Parquet or ORC can reduce column reads; actual pruning depends on statistics, encoding, engine support and the query. A Parquet file does not by itself provide a transaction log, concurrent-writer control or table snapshots.</p>
        <h3>Practice: choose formats at three boundaries</h3>
        <p>Choose a format for a finance export, a typed event stream and a queryable analytical table. Explain how adding an optional field affects an old reader and how you would test it.</p>
        <WorkshopAnswer>
          <p>CSV can fit an agreed human-facing export; Avro, Protobuf or validated JSON can fit events; Parquet or ORC can fit analytical files. A transactional lake table also needs a table format and compatible engine. Test both old-reader/new-writer and new-reader/old-writer combinations. Reader defaults, nullable fields and registry compatibility are distinct from simply adding a field to a JSON object.</p>
          <p>Assessment: explain why NDJSON supports simple record streaming, why specialized parsers can stream a large JSON array too, and why compression ratio alone cannot predict query latency.</p>
        </WorkshopAnswer>
        <h3>Practice: decide which row groups might match</h3>
        <p>The following uses simple Python string ordering to illustrate the earlier city example. A range containing Seattle only <em>might</em> match; it does not prove a record exists. Real pruning depends on the engine, valid statistics and the applicable ordering.</p>
        <WorkshopCode language="python" expectedOutput={"group 1: read\ngroup 2: skip\ngroup 3: read\ngroup 4: skip"}>{`target = "Seattle"
groups = [("Boston", "Seattle"), ("Chicago", "Miami"),
          ("Baltimore", "Seattle"), ("Austin", "Miami")]
for number, (minimum, maximum) in enumerate(groups, start=1):
    decision = "read" if minimum <= target <= maximum else "skip"
    print(f"group {number}: {decision}")`}</WorkshopCode>
        <p>References: <a href="https://docs.python.org/3/library/csv.html">Python CSV dialects</a>, <a href="https://parquet.apache.org/docs/file-format/">Apache Parquet file format</a>, <a href="https://avro.apache.org/docs/1.12.0/specification/">Avro specification</a>, <a href="https://orc.apache.org/docs/">Apache ORC</a>, <a href="https://docs.confluent.io/platform/current/schema-registry/fundamentals/schema-evolution.html">schema compatibility</a>, <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/copy-object.html">S3 copying and moving</a>, and <a href="https://docs.aws.amazon.com/athena/latest/ug/partitions.html">Athena partitioning</a>.</p>
      </DEWorkshop>

      <KeyTakeaways items={[
        'Row-oriented and columnar layouts suit different access patterns; analytics and streaming can use multiple formats depending on the engine, workload and contract.',
        'Parquet projection and statistics can reduce scan work when a reader supports them. Available metadata, data layout and the query affect pruning; value counts are not runtime measurements.',
        'CSV can support data exchange or raw retention. Agree on dialect, encoding, null markers and type validation; use a CSV parser for quoted delimiters and multiline records.',
        'JSON can represent nested records and serve APIs, events or raw storage. NDJSON permits independent line-oriented records; actual memory use depends on record size and processing.',
        'Avro supports record serialization and schema resolution. Kafka supports multiple encodings, and streaming writers can produce Parquet files in batches.',
        'Parquet and ORC both support columnar analytics. Choose using compatible engines, features, operational needs and representative benchmarks.',
        'Parquet schema reconciliation depends on the reader or table layer. Some configurations supply NULL for absent fields; validate meaning before substituting defaults or backfilling.',
        'Avro compatibility depends on writer and reader schemas, defaults, aliases and direction. Registry checks are configurable and optional; they do not replace consumer testing.',
        'Partition pruning and row-group pruning are distinct. Inspect the table definition, query filters and plan to determine which scan work is actually avoided.',
        'The storage and migration figures in this lesson are hypothetical. Estimate from measured sample sizes and current prices, including query, conversion, retention and operational costs.',
      ]} />


      {/* ── Next Module CTA ──────────────────────────────────────────────── */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '24px', marginTop: 40 }}>
        <p style={{ fontSize: 10, color: 'var(--muted)', letterSpacing: '.12em', textTransform: 'uppercase', fontFamily: 'var(--font-mono)', fontWeight: 700, margin: '0 0 10px' }}>
          What comes next
        </p>
        <p style={{ fontSize: 15, color: 'var(--text)', lineHeight: 1.85, margin: '0 0 20px' }}>
          Lesson 09 goes inside a database engine — storage on disk, B-tree indexes, the buffer pool, and the Write-Ahead Log that makes durability possible across crashes and restarts.
        </p>
        <Link href="/learn/data-engineering/databases-internals" style={{ background: '#00e676', color: '#000', padding: '11px 24px', borderRadius: 7, fontWeight: 700, fontSize: 13, textDecoration: 'none', display: 'inline-block' }}>
          Lesson 09 → Databases — What They Are and How They Work Internally
        </Link>
      </div>
    </LearnLayout>
  )
}
