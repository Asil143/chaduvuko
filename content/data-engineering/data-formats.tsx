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
          A file format affects how data is represented and accessed. Columnar formats
          such as Parquet can let compatible engines read selected columns rather than
          parsing every field in a row-oriented file.
        </Para>

        <Para>
          File format influences storage, query performance, schema evolution, and
          interoperability. Data distribution, compression, engine, configuration,
          and access patterns matter too; measure the workload.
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
                Record fields are stored together. A reader often parses many fields
                to select one; actual performance depends on the implementation.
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
                Values are organized by column within groups of rows. A reader can
                select needed columns; a complete record involves multiple chunks.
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
  Actual bytes read and execution time depend on the data and engine.`}</CodeBox>

        <TryThis>
          Pick a table you query regularly and count how many of its columns a typical
          query actually reads out of the total. Benchmark the query on equivalent
          files; column widths, compression, filtering, and caching affect the result.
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
          CSV is a widely supported text format for tabular data. A file does not
          itself specify all type, encoding, null, and dialect rules; agree those
          details with the producer and consumer.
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
              'Widely supported, with dialect and encoding differences',
              'Human readable — open in any text editor',
              'Simple to generate — any language can write it',
              'A separate data contract can specify types and nulls',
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
              'Poor compression — text is verbose, especially for numbers',
              'No nested structure — cannot represent arrays or objects',
              'Slow for analytics — must read all columns to access one',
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
          CSV is the right choice for data exchange between systems where simplicity
          and universal compatibility matter more than performance. Vendor data exports,
          finance team reports, government open data, and one-time data loads are all
          appropriate CSV use cases. Retaining source files can support audit and replay;
          columnar copies may improve analytics, but compare costs and validate conversion.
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
          JSON is common in APIs, events, and configuration, though other formats are
          widely used too. Lesson 07 covered JSON structure; here we focus on storage
          and transfer.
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
          The solution used in data engineering is <strong>NDJSON</strong> (Newline
          Delimited JSON) or JSON Lines — one complete JSON object per line, with
          a newline between records. This allows streaming parsers to read one record
          at a time without loading the entire file.
        </Para>

        <CodeBox label="JSON array vs NDJSON — how large datasets are stored">{`Single JSON array:
[
  {"order_id": 9284751, "amount": 380.00, "city": "Seattle"},
  {"order_id": 9284752, "amount": 220.00, "city": "New York"},
  ... 999,998 more records ...
  {"order_id": 10284750, "amount": 540.00, "city": "Austin"}
]
With json.load: the entire array is materialized in memory.
With a streaming JSON parser: elements can be processed incrementally.

NDJSON / JSON Lines:
{"order_id": 9284751, "amount": 380.00, "city": "Seattle"}
{"order_id": 9284752, "amount": 220.00, "city": "New York"}
{"order_id": 9284753, "amount": 540.00, "city": "Austin"}

Each line is a complete, valid JSON object.
Parsers can process one line at a time; memory depends on the largest
record and what process(record) retains. Handle malformed lines explicitly.

Python reading NDJSON efficiently:
  with open("orders.ndjson") as f:
      for line in f:                    # reads one line at a time
          record = json.loads(line)     # parses one object at a time
          process(record)               # memory depends on this function`}</CodeBox>

        <SubTitle>JSON storage cost — the key overhead</SubTitle>

        <Para>
          JSON stores every key name with every record. In a CSV, column names appear
          once in the header. In JSON, the key "order_id" is repeated for every single
          record. For a dataset with 20 fields and 100 million records, this key
          repetition contributes to uncompressed size; compression can reduce it.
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
        <Output>{`These ASCII key names total 57 bytes per record before compression.
At 10 million records that is 570 million bytes of repeated key names.
This is not a full file-size estimate: punctuation, values, encoding and
compression all matter. Field names also carry semantic information.`}</Output>

        <SubTitle>When to use JSON</SubTitle>
        <Para>
          JSON is the right format for API communication, event streaming payloads,
          configuration files, and the landing zone where raw API responses are
          preserved. A columnar copy may make recurring analytical queries cheaper;
          measure representative data and retain originals when required.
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
          Parquet is a common columnar format for analytics. Its layout can reduce
          I/O for selected columns and eligible filters, depending on the reader and data.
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

Readers use footer metadata to locate column chunks. Depending on the
writer and reader, optional statistics can also help prune row groups.`}</CodeBox>

        <SubTitle>The two mechanisms that make Parquet fast</SubTitle>

        <Para>
          <strong>Mechanism 1 — Predicate pushdown using statistics.</strong> The footer
          may contain statistics such as minimum and maximum values. When valid
          statistics are available and the engine supports the predicate, it can skip
          row groups that cannot match. Statistics may be absent or unsuitable.
        </Para>

        <CodeBox label="Predicate pushdown — skipping row groups without reading them">{`Query: SELECT SUM(amount) FROM orders WHERE city = 'Seattle'

Parquet file has 10 row groups (1M rows each = 10M total rows)

Footer statistics for "city" column per row group:
  Row Group 1:  Min=Boston,  Max=Seattle   → MAY contain Seattle ✓ read
  Row Group 2:  Min=Chicago,   Max=Miami     → CANNOT contain Seattle ✗ skip
  Row Group 3:  Min=Baltimore, Max=Seattle → MAY contain Seattle ✓ read
  Row Group 4:  Min=Austin,   Max=Miami    → CANNOT contain Seattle ✗ skip
  ...`}</CodeBox>
        <Output>{`Result: 6 of 10 row groups are skipped entirely.
        Only 4 million rows are read, not 10 million.
        This does not imply a 60% reduction in elapsed query time.

Combined with columnar storage (reading only the amount and city columns):
  Traditional CSV:   Read 10M rows × 5 columns = 50M values
  Parquet:           Read 4M rows × 2 columns  = 8M values
  Illustrative values read: 50M → 8M, not a byte or latency measurement.
  Field sizes, encodings, caching, and engine behavior affect actual results.`}</Output>

        <Para>
          <strong>Mechanism 2 — Encoding and compression per column.</strong> Because
          all values in a column chunk have the same type and often similar values,
          Parquet applies specialised encodings before compression. A column of order
          statuses may benefit from dictionary encoding and, where values repeat
          consecutively, run-length encoding. Writer choices, data order, and
          codec settings determine the resulting size.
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

After encoding, the configured codec may compress pages, or compression
may be disabled. Measure size and speed for the actual dataset.`}</CodeBox>

        <SubTitle>Parquet schema evolution</SubTitle>

        <Para>
          New Parquet files can add columns while older files keep their original schemas.
          A compatible reader or table layer must reconcile those schemas and supply NULL for
          missing optional fields when appropriate. Test field names or IDs, type changes
          and the chosen reader's options; automatic schema reconciliation is not universal.
        </Para>

        <SubTitle>When to use Parquet</SubTitle>
        <Para>
          Consider Parquet for column-selective analytical workloads. Compare it with
          other formats using your engine, source contracts, latency requirements,
          schema handling, and operational needs.
        </Para>

        <TryThis>
          Check a query engine's scan statistics (Snowflake's query profile, Athena's
          "Data scanned", or Spark's SQL tab) on a Parquet table you use regularly.
          Confirm predicate pushdown is actually pruning row groups for your common
          filters — if the bytes scanned barely change with a selective WHERE clause,
          pushdown isn't working the way this Part describes.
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
          are nullable, and default values for missing fields. The data is stored
          in a compact binary format that does not repeat field names. To read an
          record, you need the writer schema. An Avro object-container file embeds
          its writer schema in the header; individual message encodings may instead
          reference a registry schema ID. Distinguish those two transport conventions.
        </Para>

        <SubSubTitle>The schema, and the binary data it describes</SubSubTitle>
        <CodeBox label="Avro schema (JSON), and the binary data it governs">{`Avro Schema (written in JSON, stored separately):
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

Conceptual record values (not a literal binary dump):
  [9284751][4201938][Seattle][380.00][delivered][null]
  [9284752][1092847][New York][220.00][cancelled][null]

  Field names are looked up from the schema, not stored with data.
  Avro requires the writer schema to decode these values; actual sizes
  depend on the data, schema, and compression.`}</CodeBox>

        <SubSubTitle>The file layout, and why the schema sits in the header instead of the footer</SubSubTitle>
        <CodeBox label="Avro file format — schema-first, splittable data blocks">{`Avro file format:
  ┌──────────────────────────────────────────────┐
  │ File header: magic bytes + schema (JSON)     │  ← schema embedded in file
  ├──────────────────────────────────────────────┤
  │ Data block 1                                 │
  │   record count, block size, encoded records  │
  │   sync marker (for block synchronization)    │
  ├──────────────────────────────────────────────┤
  │ Data block 2 ...                             │
  └──────────────────────────────────────────────┘

Unlike Parquet: schema is in the file header, not the footer.
The codec may be null (no compression); consult the actual file header.`}</CodeBox>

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
  ✓ Add a new field with a default value
    Old: {order_id, amount, status}
    New: {order_id, amount, status, delivery_time_mins: default=null}
    New consumers reading old data: use the reader default ✓
    Old consumers reading new data: ignore the added writer field

FORWARD COMPATIBLE (old schema can read new data):
  ✓ Remove a field that had a default value
    Old: {order_id, amount, status, promo_code: default=null}
    New: {order_id, amount, status}
    Old consumers reading new data: use default for promo_code ✓

  Compatibility is directional: test the actual writer and reader schemas.
  Renames, type changes, aliases, defaults, and transitive modes require
  careful review. Compatibility does not guarantee unchanged meaning.

  A registry can enforce its configured rules for registered schema
  versions. It is not mandatory and cannot protect bypassing clients.`}</CodeBox>

        <SubTitle>Avro and Kafka — why they are paired</SubTitle>

        <Para>
          Avro is one option for Kafka event serialization, alongside Protobuf, JSON,
          and other encodings. A schema registry can help manage compatibility;
          producer and consumer tests remain necessary.
        </Para>

        <SubTitle>When to use Avro</SubTitle>
        <Para>
          Consider Avro where schema-based record serialization and reader/writer
          resolution are useful. Avro can also be stored in files; the choice to
          create an analytical columnar copy depends on the workload.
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
          ORC is a columnar format used by Hive and other analytical engines.
          Its support and configuration depend on the specific platform.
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
            { dim: 'Support', parquet: 'Supported by many analytical engines', orc: 'Supported by Hive and other analytical engines' },
            { dim: 'Compression', parquet: 'Configurable codecs; writer dependent', orc: 'Configurable codecs; writer dependent' },
            { dim: 'Predicate pruning', parquet: 'Statistics and indexes, when available and supported', orc: 'Stripe and row-index statistics, when available and supported' },
            { dim: 'ACID transactions', parquet: 'Requires a transactional table layer or engine', orc: 'Hive supports transactional tables using ORC; the file alone is not a transaction manager' },
            { dim: 'Bloom filters', parquet: 'Supported (opt-in)', orc: 'Supported and widely used' },
            { dim: 'Nested types', parquet: 'Supported; verify reader compatibility', orc: 'Supported; verify reader compatibility' },
            { dim: 'Selection', parquet: 'Compare engine and table-format support', orc: 'Compare engine and table-format support' },
          ]}
        />

        <Callout type="tip">
          <strong>Practical rule:</strong> check compatibility with your engines and
          table format, then benchmark representative queries and data before choosing.
        </Callout>

        <SubTitle>When to use ORC</SubTitle>
        <Para>
          ORC may fit Hive and other systems that support it. Compare it with Parquet
          using actual query plans, file sizes, schema changes, and operational constraints.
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
            { prop: 'Has schema', csv: 'External contract', json: 'External schema optional', parquet: 'Embedded in file', avro: 'Embedded in container; messages need writer schema', orc: 'Embedded in file' },
            { prop: 'Schema evolution', csv: 'Producer/consumer contract', json: 'Depends on validation and consumers', parquet: 'Reader and table-layer dependent', avro: 'Writer/reader resolution; registry optional', orc: 'Reader and table-layer dependent' },
            { prop: 'Supports nesting', csv: '✗ No', json: '✓ Yes (native)', parquet: '✓ Yes', avro: '✓ Yes', orc: '✓ Yes' },
            { prop: 'Compression', csv: 'External codec optional', json: 'External codec optional', parquet: 'Page compression configurable', avro: 'Block codec configurable', orc: 'Compression configurable' },
            { prop: 'Read speed (analytics)', csv: 'Workload dependent', json: 'Workload dependent', parquet: 'Column projection available', avro: 'Workload dependent', orc: 'Column projection available' },
            { prop: 'Predicate pushdown', csv: '✗ No', json: '✗ No', parquet: '✓ Row group stats', avro: '✗ No', orc: '✓ Stripe + row index' },
            { prop: 'Parallel reads', csv: 'Depends on dialect, codec and reader', json: 'Depends on framing, codec and reader', parquet: 'Row-group support varies', avro: 'Container sync blocks', orc: 'Stripe support varies' },
            { prop: 'Best use case', csv: 'Data exchange, exports', json: 'APIs, events, configs', parquet: 'Data lake storage, analytics', avro: 'Kafka streaming, CDC', orc: 'Hive tables, legacy Hadoop' },
          ]}
        />
      </section>

      <Divider />

      {/* ── Part 08 — Storage Size Reality ───────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 08 — Storage Cost Reality" />
        <SectionTitle>Measure Storage and Query Cost</SectionTitle>

        <Para>
          Compare formats using the same representative input, column types, nulls,
          partitions, codecs, and query results. No universal size ratio applies.
        </Para>

        <CodeBox label="Reproducible comparison checklist">{`1. Record source, schema, row count, nulls and representative partitions.
2. Write each candidate using documented codec, writer version and settings.
3. Reconcile counts and values, including nulls, timestamps and decimals.
4. Record bytes, write time and query results for the same workload.
5. Run repeated trials with cache and compute settings recorded.
6. Include conversion, requests, retention and query charges in cost estimates.
7. Publish the date, region, assumptions and current pricing source.`}</CodeBox>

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
              format: 'Original or queryable copy',
              why: 'Retain source evidence and metadata according to replay, privacy, and retention requirements.',
            },
            {
              layer: 'Silver',
              format: 'Parquet or Delta Lake (Parquet + transaction log)',
              why: 'Cleaned data can use transactional tables. Deletion obligations may also involve retained files, snapshots, backups, and access controls.',
            },
            {
              layer: 'Gold',
              format: 'Parquet in data lake or native warehouse tables',
              why: 'Aggregated metrics. Load to warehouse (Snowflake/BigQuery) for fast SQL. Keep Parquet copy in lake for backup and Spark access.',
            },
            {
              layer: 'Kafka Topics (streaming)',
              format: 'Avro + Schema Registry',
              why: 'One option for typed events; compare JSON, Protobuf, and other encodings with actual consumers.',
            },
          ]}
        />

        <TryThis>
          Benchmark a representative sample and calculate projected storage costs
          using dated, region-specific prices. Report uncertainty and conversion costs.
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
            right: 'Keeping original CSV can support replay, but analytical copies may reduce scan costs. Measure storage, conversion, retention, and query costs for your workload.',
          },
          {
            wrong: '"JSON and Parquet are basically interchangeable — they\'re both just files in the lake"',
            right: 'The layouts and query capabilities differ. Compare actual file sizes and query plans rather than assuming a universal ratio.',
          },
          {
            wrong: '"Avro is strictly worse than Parquet since Parquet is faster for analytics"',
            right: 'Avro supports record serialization and schema resolution. Parquet supports column-oriented analytics; streaming jobs can buffer events and write Parquet files.',
          },
          {
            wrong: '"Parquet\'s schema evolution means old and new files get automatically reconciled into one clean schema"',
            right: 'Schema merging and missing-column behavior depend on the engine and settings. Test mixed files; do not replace missing values with defaults unless the business meaning supports it.',
          },
          {
            wrong: '"ORC is obsolete now that Parquet has won"',
            right: 'ORC remains supported in multiple engines. Compare compatibility, data layout and measured performance for the workload.',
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
        <SectionTitle>Migrating a CSV Data Lake to Parquet — A Practice Scenario</SectionTitle>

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
            An e-commerce team has years of CSV files and dashboards with slow refreshes.
            They want to evaluate a columnar copy without losing source evidence.
          </Para>

          <Para>
            First, record the current query plan, scanned bytes, elapsed time, cost,
            and cache conditions. Convert a representative sample and repeat equivalent
            queries while checking that their results match.
          </Para>

          <Para>
            <strong>The migration plan you propose:</strong> Convert all historical
            CSV files to Parquet using a partition strategy justified by the workload.
            Run both versions in parallel, reconcile values and totals, test recovery,
            and switch consumers only after verification. Retain or remove source files
            according to approved recovery, contractual, and retention requirements.
          </Para>

          <Para>
            Compare measured savings with migration, storage, and ongoing operational
            costs. This hypothetical scenario does not establish a typical outcome.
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
            a: `Parquet can read only columns required by a query and may skip row groups using suitable statistics. CSV readers generally parse complete records to reach the fields they need.

Neither optimization guarantees a particular speedup: compression, file sizes, query predicates, data distribution, caching, and engine implementation matter. Compare equivalent results and measure scanned bytes and elapsed time.`,
          },
          {
            q: 'Q2. Why might you use Avro for Kafka events and Parquet for an analytical table?',
            a: `This is a question about choosing the right tool for the right job rather than picking an absolute winner.

Avro supports record-oriented serialization and writer/reader schema resolution; a registry can enforce configured compatibility rules. Parquet supports column-oriented file reads and can be written by a streaming consumer in bounded batches.

Neither format guarantees a latency target or removes the need to coordinate semantic changes. Test actual producers, consumers, and recovery behavior.`,
          },
          {
            q: 'Q3. What is schema evolution and why does it matter for a long-running data pipeline?',
            a: `Schema evolution means managing changes in data structure while preserving the required behavior of producers and consumers.

Avro resolves writer and reader schemas using defined rules. Parquet mixed-file behavior depends on the reader and table layer. Test both old-reader/new-writer and new-reader/old-writer combinations, including historical data, defaults, and business meaning. Some changes still need coordination or a backfill.`,
          },
          {
            q: 'Q4. A CSV file from a vendor is causing your pipeline to fail intermittently. What are the five most likely causes you would check first?',
            a: `Check the agreed dialect, encoding, header, null tokens, and field types. Parse logical records with a CSV parser: quoted commas and newlines make delimiter counting per physical line unreliable.

Compare column counts after parsing, validate types and required fields, and quarantine invalid rows with reasons. Use the producer's documented encoding; heuristics are not proof. Do not treat 0 or -1 as null unless the source contract says so.`,
          },
          {
            q: 'Q5. Your data lake has 5 years of historical data stored as CSV. A new analyst joins and complains that her queries take 20 minutes. What is the root cause and what is your solution?',
            a: `Investigate before assuming the cause: inspect the query plan, filters, file sizes, scanned bytes, compute contention, and data layout.

Benchmark a representative Parquet copy, suitable partitioning, and possibly a precomputed aggregate. Partition pruning requires a supported layout and usable filter; row-group statistics may also prune data without date partitions. Verify equivalent results and compare total migration and operating costs before rollout.`,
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
            a: 'This lesson\'s Error Library shows the "Unable to infer schema" exception that results — the path is wrong, the upstream pipeline wrote nothing, or files with conflicting schemas are mixed together. A quick `aws s3 ls --recursive | grep .parquet` before debugging further saves time chasing the wrong cause.',
          },
          {
            q: 'Removing or renaming an Avro field without a default value and expecting the Schema Registry to allow it',
            a: 'Inspect the configured compatibility direction and the actual reader and writer schemas. Removal can be backward-compatible while breaking old readers; test both directions and communicate changes.',
          },
          {
            q: 'Storing Parquet files without date partitioning and expecting a WHERE clause to prune automatically',
            a: 'Partition pruning and row-group pruning are distinct. Either can reduce reads when the engine, layout, statistics and predicate support it; neither is universally required.',
          },
          {
            q: 'Assuming a directory rename atomically commits a multi-file dataset on object storage',
            a: 'Object-store rename may be implemented as copy and delete, not an atomic directory operation. Use a storage-aware committer or transactional table format and validate the chosen system’s publication and recovery guarantees.',
          },
          {
            q: 'Treating NULLs in old Parquet files after a schema change as a bug rather than expected behavior',
            a: 'Check the reader’s schema-merge behavior and the source contract. Missing fields may be null or may cause an error; replacing them with defaults can hide missing information.',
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
            cause: 'Spark is trying to read a Parquet directory that either contains no .parquet files (the path is wrong or the upstream pipeline did not write anything), or contains Parquet files with conflicting schemas written by different pipeline versions. Spark cannot reconcile the schemas automatically in this case.',
            fix: 'Verify the S3/ADLS path contains actual .parquet files: aws s3 ls s3://bucket/path/ --recursive | grep .parquet. If files exist but have schema conflicts, use spark.read.option("mergeSchema", "true").parquet("path") to merge compatible schemas. If schemas are incompatible, identify when the schema changed, separate old and new files into different directories, and read them separately before unioning with a common schema.',
          },
          {
            error: `ConfluentSchemaRegistryException: Schema being registered is incompatible with an earlier schema for subject "orders-value"`,
            cause: 'The proposed schema violates the compatibility policy configured for the registry subject. The reason depends on the change, format, policy, and schema history.',
            fix: 'Inspect the registry compatibility result and test actual writer/reader combinations, including historical versions where relevant. Plan consumer migration and validate semantics; do not assume one default or additive change makes all directions safe.',
          },
          {
            error: `Athena query scanned 4.2 TB and cost $20.48 for a query that should only need last 7 days of data`,
            cause: 'Possible causes include an unusable partition predicate, missing partition metadata, poor file layout, or unavailable row-group statistics. A lack of date partitions alone does not establish that all data must be read.',
            fix: 'Inspect the table definition, query plan, filters, and scanned bytes. Test suitable partitioning and predicates on representative data, and verify that the engine discovers the partitions. Compare results and costs before migration.',
          },
          {
            error: `ORC file: java.io.IOException: Malformed ORC file footer. Cannot read file.`,
            cause: 'An ORC file is corrupt — the file was partially written when the writing process was interrupted (cluster failure, spot instance termination, out-of-disk error during write). Unlike row formats where partial files might be parseable, ORC stores its index and statistics in a footer written at the end. A file that did not finish writing has no footer and cannot be read.',
            fix: 'Quarantine the affected file and investigate the writer and source before replaying. Use the storage system’s supported commit protocol or a transactional table layer to publish complete datasets. On S3, rename is copy plus delete, not an atomic multi-file commit; test retries and concurrent readers.',
          },
          {
            error: `Parquet file has 47 columns but dbt model expects 52 — 5 columns return NULL for all rows after pipeline upgrade`,
            cause: 'Files written by different pipeline versions can have different schemas. Whether missing columns are returned as NULL, omitted, or rejected depends on the reader and configuration.',
            fix: 'Inspect the source schemas and reader configuration, test mixed files, and document the effective date. Preserve missingness unless a business-approved default is valid; backfill only when the original data supports it.',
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
        <h3>Worked example: safe range pruning</h3>
        <p>These are fictional numeric row-group statistics, not a Parquet reader. A group can be skipped only when its range excludes the target. An overlapping range may still contain no matching values.</p>
        <WorkshopCode language="python" expectedOutput={`group 1: skip
group 2: may match
group 3: may match`}>{`groups = [(1, 10, 19), (2, 20, 29), (3, 25, 30)]
target = 25
for group, low, high in groups:
    if low > high:
        raise ValueError("invalid statistics")
    decision = "skip" if target < low or target > high else "may match"
    print(f"group {group}: {decision}")`}</WorkshopCode>
        <h3>Practice: choose formats at three boundaries</h3>
        <p>Choose a format for a finance export, a typed event stream and a queryable analytical table. Explain how adding an optional field affects an old reader and how you would test it.</p>
        <WorkshopAnswer>
          <p>CSV can fit an agreed human-facing export; Avro, Protobuf or validated JSON can fit events; Parquet or ORC can fit analytical files. A transactional lake table also needs a table format and compatible engine. Test both old-reader/new-writer and new-reader/old-writer combinations. Reader defaults, nullable fields and registry compatibility are distinct from simply adding a field to a JSON object.</p>
          <p>Assessment: explain why NDJSON supports simple record streaming, why specialized parsers can stream a large JSON array too, and why compression ratio alone cannot predict query latency.</p>
        </WorkshopAnswer>
        <p>References: <a href="https://docs.python.org/3/library/csv.html">Python CSV dialects</a>, <a href="https://parquet.apache.org/docs/file-format/">Apache Parquet file layout</a>, <a href="https://avro.apache.org/docs/current/specification/">Avro specification</a>, <a href="https://docs.confluent.io/platform/current/schema-registry/fundamentals/schema-evolution.html">schema compatibility</a>, and <a href="https://hadoop.apache.org/docs/stable/hadoop-aws/tools/hadoop-aws/committer_architecture.html">Hadoop S3A committers</a>.</p>
      </DEWorkshop>

      <KeyTakeaways items={[
        'Choose formats using the actual workload, ecosystem, schema contracts, operational requirements, and measured costs.',
        'Parquet and ORC can support column projection and pruning, but statistics, readers, layout, and predicates determine what is skipped.',
        'CSV requires an agreed dialect and types; quoted fields may contain commas and newlines. JSON Lines permits record-at-a-time parsing.',
        'Avro uses writer and reader schemas; a registry can enforce configured compatibility rules but does not guarantee semantic compatibility.',
        'Test mixed schemas, null handling, precision, and historical records with the actual reader. A file format alone does not provide table transactions.',
        'Partition pruning and row-group pruning are distinct. Benchmark both and use a storage-aware publication protocol for multi-file datasets.',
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
