import type { Metadata } from 'next'
import { LearnLayout } from '@/components/content/LearnLayout'
import Link from 'next/link'
import { Callout } from '@/components/content/Callout'
import { KeyTakeaways } from '@/components/content/KeyTakeaways'
import { DEWorkshop, WorkshopCode, WorkshopAnswer } from '@/components/content/DEWorkshop'

export const metadata: Metadata = {
  title: 'What is Data? How Computers Store Information — Data Engineering | Chaduvuko',
  description:
    'The foundation of everything in data engineering. Understand what data actually is — from bits and bytes to files and databases — before you write a single line of code.',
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
  <h4 style={{
    fontSize: 15, fontWeight: 700, color: 'var(--text)', marginBottom: 10,
  }}>{children}</h4>
)

const Para = ({ children }: { children: React.ReactNode }) => (
  <p style={{
    fontSize: 15, color: 'var(--text)', lineHeight: 1.9, marginBottom: 20,
  }}>{children}</p>
)

const CodeBox = ({ children, label }: { children: string; label?: string }) => (
  <div style={{ marginBottom: 24 }}>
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

// ── Page ────────────────────────────────────────────────────────────────────

export default function WhatIsDataModule() {
  return (
    <LearnLayout
      title="What is Data? How Computers Store Information"
      description="The foundation of everything — bits, bytes, files, and why data needs engineers."
      section="Data Engineering — Lesson 01"
      readTime="55 min"
    >

      {/* ── Part 01 — What Actually Is Data ─────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 01 — The Starting Point" />
        <SectionTitle>What Actually Is Data?</SectionTitle>

        <Para>
          Before you build pipelines, before you write Python, before you think about the cloud — you
          need to understand what you are actually working with. And most tutorials skip this entirely.
          They assume you already know. You are going to know it properly.
        </Para>

        <Para>
          Data is a representation that can be recorded and processed. It may describe an observation,
          a measurement, a plan, or a fictional example; it is not automatically a verified fact.
        </Para>

        <Para>
          When you tap the DoorDash app and order a biryani, a set of facts gets recorded: what you
          ordered, when you ordered it, from which restaurant, your delivery address, the price, the
          payment method, the device you used, your location coordinates. All of those facts together
          form an example order record. A delivery application can record many observations per order. Each one
          creates dozens of data points. That is data.
        </Para>

        <Para>
          When a Stripe payment gateway processes a transaction, it records: the merchant, the
          amount, the currency, the timestamp, the payment instrument used, the success or failure
          status, the response time. This is an example of recorded fields, not a claim about company volume.
          Every single transaction is data.
        </Para>

        <Para>
          When you read a page, a site may record a page request or other events depending on its
          configuration and permissions. Device, location and time-on-page information are possible
          observations, not a claim that this site collects each of them.
        </Para>

        <Callout type="info">
          <strong>The core insight:</strong> Data is not limited to technology. It can represent observations
          or other information, including estimates and fictional scenarios. Technology helps record, store, move, and make sense of it at a scale
          that humans cannot manage manually.
        </Callout>

        <Para>
          Here is where it gets interesting: a fact that is never recorded is not data. A customer
          who walked into a store, bought something, and left without any system recording that
          transaction — that sale never became data. It happened in the world, but the world has
          no memory of it. This is why data engineering exists: to make sure the right facts get
          captured, stored correctly, and made available when needed.
        </Para>

        <SubTitle>Data is meaningless without context</SubTitle>

        <Para>
          The number 42 is data, but its meaning is unclear without context. "$42 — delivery charge — DoorDash order
          #8734621 — 14 March 2026 — New York" is data. It is a fact about something specific that
          happened. Context is what turns numbers and text into information.
        </Para>

        <Para>
          This distinction matters deeply when you are building data systems. Raw numbers sitting in
          a file with no column names, no timestamps, no source identification — that is not useful
          data. A data engineer's job always involves making sure data carries enough context to be
          trusted and understood.
        </Para>
      </section>

      <Divider />

      {/* ── Part 02 — Binary ────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 02 — The Language Every Computer Speaks" />
        <SectionTitle>Binary — How Computers Actually Think</SectionTitle>

        <Para>
          Most everyday digital systems — your phone, an Amazon server in Austin, and a satellite
          orbiting 36,000 kilometres above you — represent and process information using bits:
          logical zeroes and ones. This binary model is foundational to modern digital systems.
        </Para>

        <Para>
          Binary is the logical representation exposed by ordinary digital systems.
          Switching circuits use robust voltage ranges to represent bits. Physical storage can
          be more complex: multilevel flash cells encode several bits using several voltage levels,
          while controllers present a binary interface. Keep the logical bit model separate from
          the engineering details of each storage device.
        </Para>

        <SubTitle>Why not use more than two states?</SubTitle>

        <Para>
          You might wonder: why not use ten states (0 through 9) like we do in everyday counting?
          It would fit more information into each switch. Researchers have tried. The problem is
          reliability. Digital circuits interpret ranges of voltages as logical zero or one;
          the separation between those ranges provides a noise margin. More closely spaced
          levels can be harder to distinguish in the presence of noise. Errors are still
          possible in binary systems, and physical devices can use more than two levels:
          multilevel flash is one example. Controllers and error-correction techniques help
          make that storage reliable while presenting bits to software.
        </Para>

        <SubTitle>How binary represents numbers</SubTitle>

        <Para>
          In our everyday decimal system, each position in a number represents a power of 10.
          The number 347 means: 3 hundreds (10²) + 4 tens (10¹) + 7 ones (10⁰).
        </Para>

        <Para>
          Binary works exactly the same way, but with powers of 2 instead of powers of 10.
          Each position can only hold a 0 or a 1.
        </Para>

        <CodeBox label="Binary number positions">{`Position value:   128   64   32   16    8    4    2    1
                   (2⁷) (2⁶) (2⁵) (2⁴) (2³) (2²) (2¹) (2⁰)

Binary 00001010  =  0    0    0    0    1    0    1    0
                =  0 + 0 + 0 + 0 + 8 + 0 + 2 + 0
                =  10  (the number ten, in decimal)

Binary 01000001  =  0    1    0    0    0    0    0    1
                =  0 + 64 + 0 + 0 + 0 + 0 + 0 + 1
                =  65  (the decimal number sixty-five)`}</CodeBox>

        <Para>
          You do not need to memorise binary-to-decimal conversion. What you need to understand
          is this: every number your computer works with — every price, every user ID, every
          timestamp — is ultimately a pattern of zeros and ones in memory. The computer converts
          between binary and the decimal numbers you see on screen automatically.
        </Para>

        <Callout type="tip">
          <strong>Why data engineers need to know this:</strong> When you work with large datasets,
          you will constantly make decisions about how numbers are stored — as 32-bit integers,
          64-bit floats, and so on. These choices directly affect storage cost, processing speed,
          and the range of values your system can handle. You cannot make those decisions well
          without understanding that storage is ultimately about bits.
        </Callout>

        <TryThis>
          Convert the binary number 00011001 to decimal by hand, using the position
          values from the table above (128, 64, 32, 16, 8, 4, 2, 1). Then check
          your answer by converting it back — decimal to binary — using repeated
          division by 2. Doing this once by hand makes every future "why is this
          32-bit vs 64-bit" decision concrete instead of abstract.
        </TryThis>
      </section>

      <Divider />

      {/* ── Part 03 — Bits, Bytes and Scale ─────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 03 — Bits, Bytes and the Scale of Data" />
        <SectionTitle>Bits, Bytes and Scale — From 0 to Petabytes</SectionTitle>

        <Para>
          A single zero or one is called a <strong>bit</strong> — short for binary digit. One bit
          can represent two possible states. Two bits can represent four states (00, 01, 10, 11).
          Eight bits together form a <strong>byte</strong>. One byte can represent 256 different
          values (2⁸ = 256), which is enough to store any single character in the English alphabet,
          any number from 0 to 255, or one pixel of a very simple image.
        </Para>

        <CodeBox label="The byte and what it can hold">{`1 bit   = one 0 or 1
8 bits  = 1 byte  = can hold 256 different values

Examples of what fits in 1 byte:
  The letter 'A'        = 65 in decimal  = 01000001 in binary
  The letter 'a'        = 97 in decimal  = 01100001 in binary
  The number 200        = 200 in decimal = 11001000 in binary
  The number 0          = 0 in decimal   = 00000000 in binary
  The number 255        = 255 in decimal = 11111111 in binary`}</CodeBox>

        <SubTitle>The storage scale — and what it means in practice</SubTitle>

        <Para>
          Now we build up from a single byte to the scale that data engineers actually work with.
          These are not abstract units — every one of these levels corresponds to a real engineering
          challenge.
        </Para>

        <CodeBox label="Storage units — from byte to petabyte">{`1 Byte      (B)   = 8 bits
                         ≈ one ASCII character in UTF-8

1 Kilobyte  (kB)  = 1,000 bytes; 1 kibibyte (KiB) = 1,024 bytes
                         ≈ one short text message
                         ≈ half a page of plain text

1 Megabyte  (MB)  = 1,000,000 bytes; 1 MiB = 1,048,576 bytes
                         ≈ one medium-quality photo
                         ≈ one minute of compressed audio

1 Gigabyte  (GB)  = 1,000 MB = 1 billion bytes; 1 GiB = 1,024 MiB
                         ≈ one full HD movie (compressed)
                         ≈ 1,000 books as plain text

1 Terabyte  (TB)  = 1,000 GB = 1 trillion bytes; 1 TiB = 1,024 GiB
                         ≈ 200,000 photos
                         ≈ all books in a large library

1 Petabyte  (PB)  = 1,000 TB = 1 quadrillion bytes
                         ≈ illustrative processing workload: 20 PB per day
                         ≈ illustrative warehouse storage: multiple PB`}</CodeBox>

        <SubTitle>Illustrative scale scenarios and one reported example</SubTitle>

        <Para>
          When you join a data engineering team at a mid-size US startup, you may
          work with data in the gigabytes to low terabytes range. At a large platform,
          some workloads may reach multi-terabyte to low-petabyte scale.
          Large-company workloads can reach petabyte scale, but actual sizes vary by system.
          The scenarios below and the workloads above are fictional assumptions for practice,
          not measurements of real companies.
        </Para>

        <Para>
          A dated, reported example: <a href="https://ir.doordash.com/news/news-details/2026/DoorDash-Releases-Fourth-Quarter-and-Full-Year-2025-Financial-Results/">DoorDash reported 903 million total orders in the fourth quarter of 2025</a>.
          This is a quarterly total across the company's reported operations, not a daily total
          or a measurement of how many data fields each order produces.
        </Para>

        <HighlightBox>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 20 }}>
            {[
              { company: 'Fictional delivery app', stat: '3M orders/day', data: 'Assume 50 data fields per order: 150M field values per day, before logs or updates.' },
              { company: 'Fictional payment app', stat: '14B transactions/year', data: 'Assume transactions produce audit logs, fraud signals, and settlement records; measure their actual byte sizes separately.' },
              { company: 'Fictional retailer', stat: 'Peak-sale planning', data: 'Test a hypothetical 10× normal traffic spike and define what happens if capacity is exceeded.' },
              { company: 'Fictional courier app', stat: '2M daily orders', data: 'Assume active couriers emit periodic location pings; actual event volume depends on courier count and reporting frequency.' },
            ].map((item) => (
              <div key={item.company}>
                <div style={{
                  fontSize: 11, fontWeight: 700, color: 'var(--accent)',
                  fontFamily: 'var(--font-mono)', letterSpacing: '.1em',
                  textTransform: 'uppercase', marginBottom: 4,
                }}>
                  {item.company}
                </div>
                <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)', marginBottom: 4 }}>
                  {item.stat}
                </div>
                <div style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 1.6 }}>
                  {item.data}
                </div>
              </div>
            ))}
          </div>
        </HighlightBox>

        <Para>
          The reason this matters to you: the scale of data directly determines which tools and
          approaches you use. A small CSV may fit in a spreadsheet, subject to its row and column limits.
          A 10 GB CSV can exceed available memory after parsing. A larger dataset can be processed with
          disk-backed queries and bounded batches, or distributed when throughput and availability require it.
          Measure the working set and service target before choosing distribution.
        </Para>
      </section>

      <Divider />

      {/* ── Part 04 — How Different Data Types Are Stored ───────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 04 — How Numbers, Text, Images and Audio Are Stored" />
        <SectionTitle>How Different Kinds of Data Are Stored</SectionTitle>

        <Para>
          Everything is ultimately zeros and ones. But how does a computer turn a photo, a song, or
          a sentence into zeros and ones — and reconstruct an encoded representation from them?
          Understanding this removes all the mystery from data formats, which is something you will
          deal with constantly as a data engineer. Lossy encoding can discard some original detail.
        </Para>

        <SubTitle>How numbers are stored</SubTitle>

        <Para>
          Integers (whole numbers) are stored directly in binary. The question is only how many
          bits to use. More bits means a wider range of values you can represent.
        </Para>

        <CodeBox label="Integer storage — bits determine range">{`8-bit integer   = 1 byte   = values from 0 to 255
                           (or -128 to 127 if negative numbers are needed)
                           Use case: age, small counters, status codes

16-bit integer  = 2 bytes  = values from 0 to 65,535
                           Use case: port numbers, small IDs

32-bit integer  = 4 bytes  = unsigned: 0 to ~4.3 billion
                             signed:   -2.1 billion to +2.1 billion
                           Use case: most IDs, counts, quantities
                           Danger zone: auto-increment ID columns are usually
                           declared as SIGNED 32-bit, so they overflow past
                           ~2.1 billion, not 4.3 billion. This is a real
                           failure mode when generated values exceed the
                           column's range; gaps and starting values mean
                           the row count alone does not determine the ID

64-bit integer  = 8 bytes  = signed: about -9.22 to +9.22 quintillion
                           unsigned: 0 to about 18.4 quintillion
                           Use case: timestamps (Unix epoch in milliseconds),
                                     large financial transaction IDs`}</CodeBox>

        <Para>
          Fractional numbers have several representations. Binary <strong>floating point</strong> is one;
          fixed-scale integers and decimal types are alternatives for exact financial quantities.
          Floating point is a way of storing a number with a decimal point by recording a
          mantissa (the significant digits) and an exponent (how far to shift the decimal point).
          When a binary float is chosen, $349.99 is stored as the closest
          representable binary fraction.
        </Para>

        <Callout type="warning">
          <strong>The floating point trap — a real data engineering bug:</strong> Floating point
          numbers cannot represent all decimal values exactly. Try this mental exercise: 0.1 + 0.2
          in binary floating point does not equal exactly 0.3. It equals 0.30000000000000004.
          For exact monetary records, use a decimal type with an explicit scale or integer minor units
          with a currency code. Define rounding and intermediate precision for tax, rates or
          allocation; currencies do not all use cents, and converting a float cannot recover
          precision already lost. Binary floats can still be appropriate for approximate calculations
          when the error is understood and acceptable.
        </Callout>

        <SubTitle>How text is stored — character encoding</SubTitle>

        <Para>
          Text representation assigns characters code points and encodes those code points as bytes.
          ASCII is an early character encoding that
          mapped 128 characters (English letters, numbers, punctuation) to numbers 0 through 127,
          using 7 bits per character.
        </Para>

        <CodeBox label="ASCII — how English text maps to numbers">{`Character  →  Decimal  →  Binary
'A'        →  65       →  01000001
'B'        →  66       →  01000010
'a'        →  97       →  01100001
'z'        →  122      →  01111010
'0'        →  48       →  00110000
'9'        →  57       →  00111001
' ' (space) → 32       →  00100000

So the word "Data" stored in ASCII:
D = 68 = 01000100
a = 97 = 01100001
t = 116 = 01110100
a = 97 = 01100001

"Data" takes exactly 4 bytes in ASCII.`}</CodeBox>

        <Para>
          ASCII only covers English. The world has thousands of languages. Unicode was created to
          solve this — it assigns code points to a large and growing set of characters used
          across many languages.           <strong>UTF-8</strong> is a widely used encoding for Unicode.
          It is backward-compatible with ASCII, and represents a Unicode code point in one to
          four bytes. A visible character can contain multiple code points.
          See the <a href="https://unicode.org/faq/utf_bom.html">Unicode UTF FAQ</a> and
          <a href="https://docs.python.org/3/howto/unicode.html"> Python Unicode guide</a>.
        </Para>

        <Callout type="warning">
          <strong>The encoding mismatch error — one of the most common bugs in data engineering:</strong>{' '}
          A file was saved in one encoding (say, latin-1) and read assuming another (UTF-8).
          Result: accented characters, emojis, or special currency symbols like € or ¥ appear
          as garbled nonsense — or cause your pipeline to crash with a UnicodeDecodeError.
          Always declare the encoding explicitly when reading any file. Never assume.
        </Callout>

        <SubTitle>How images are stored</SubTitle>

        <Para>
          A digital image is a grid of pixels. In the uncompressed 8-bit RGB examples below,
          each pixel has three numbers — the intensity of red, green, and blue — each between
          0 and 255, which fits in one byte. That representation uses 3 bytes per pixel.
          Other representations can use different colour channels, bit depths, or an alpha
          channel for transparency, so their uncompressed sizes can differ.
        </Para>

        <CodeBox label="Image size calculation">{`A 1920×1080 HD photo (no compression):
  1920 pixels wide × 1080 pixels tall = 2,073,600 pixels
  Each pixel = 3 bytes (red, green, blue)
  Total = 2,073,600 × 3 = 6,220,800 bytes = ~6.2 MB

A 12 megapixel smartphone photo (no compression):
  12,000,000 pixels × 3 bytes = 36,000,000 bytes = ~36 MB

  After JPEG compression (illustrative 10:1 ratio):
  ~36 MB becomes ~3.6 MB

This is why image compression formats like JPEG exist:
they reduce file size by discarding detail the human eye
barely notices. The file is smaller; some data is lost.`}</CodeBox>

        <Para>
          This is your first introduction to a concept you will use constantly as a data engineer:
          the trade-off between storage size and data fidelity. Compression reduces the
          size of an encoded representation; it does not always discard information.
          Some compression is lossless (the original can be perfectly
          reconstructed). Some is lossy (some original data is permanently discarded). Choosing
          the right approach depends entirely on what the data is used for. The actual
          compression ratio depends on the image and settings.
          See <a href="https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Formats/Image_types">MDN's image format guide</a>.
        </Para>
      </section>

      <Divider />

      {/* ── Part 05 — RAM vs Disk ────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 05 — Two Completely Different Kinds of Memory" />
        <SectionTitle>RAM vs Disk — Why Both Exist and Why It Matters</SectionTitle>

        <Para>
          Your computer has two fundamentally different ways of storing data. Most beginners
          treat them as the same thing. They are not. The difference between them explains
          why databases are designed the way they are, why some queries are fast and others
          slow, and why memory management is one of the hardest parts of building data pipelines.
        </Para>

        <HighlightBox>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
            <div>
              <div style={{
                fontSize: 11, fontWeight: 700, color: '#facc15',
                fontFamily: 'var(--font-mono)', letterSpacing: '.1em',
                textTransform: 'uppercase', marginBottom: 8,
              }}>
                RAM (Random Access Memory)
              </div>
              <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.8 }}>
                <div style={{ marginBottom: 6 }}>⚡ Extremely fast — nanoseconds per read/write</div>
                <div style={{ marginBottom: 6 }}>📍 Directly accessible by CPU</div>
                <div style={{ marginBottom: 6 }}>💸 Expensive per GB</div>
                <div style={{ marginBottom: 6 }}>🔌 Volatile — all data lost when power is cut</div>
                <div style={{ marginBottom: 6 }}>📦 Small capacity (8–128 GB on most machines)</div>
                <div>🎯 Used for: currently running programs, active computations</div>
              </div>
            </div>
            <div>
              <div style={{
                fontSize: 11, fontWeight: 700, color: '#4285f4',
                fontFamily: 'var(--font-mono)', letterSpacing: '.1em',
                textTransform: 'uppercase', marginBottom: 8,
              }}>
                Disk (SSD / HDD)
              </div>
              <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.8 }}>
                <div style={{ marginBottom: 6 }}>🐢 Slow — microseconds to milliseconds per read</div>
                <div style={{ marginBottom: 6 }}>🔗 Accessed via I/O controller</div>
                <div style={{ marginBottom: 6 }}>💰 Cheap per GB</div>
                <div style={{ marginBottom: 6 }}>💾 Persistent — data survives power loss</div>
                <div style={{ marginBottom: 6 }}>📦 Large capacity (500 GB to many TB)</div>
                <div>🎯 Used for: stored files, databases, everything that must survive a restart</div>
              </div>
            </div>
          </div>
        </HighlightBox>

        <SubTitle>The speed gap is enormous — and it shapes everything</SubTitle>

        <Para>
          For the illustrative single-access latencies in the table below, RAM is roughly
          100,000 times faster than a traditional hard disk and roughly 1,000 times faster
          than the NVMe SSD example. These are latency comparisons, not universal throughput
          ratios: the device, access pattern, caching, network, and workload all matter.
          This gap is one of many factors in data engineering performance decisions.
        </Para>

        <CodeBox label="The memory hierarchy — speed vs size vs cost">{`Storage Type     Speed           Typical Size     Cost per GB
─────────────────────────────────────────────────────────────
CPU Cache        ~1 ns           Small            Built into CPU
RAM              ~100 ns         Machine-specific Relatively high cost per byte
NVMe SSD         ~100 μs         Device-specific  Capacity and I/O trade-off
SATA SSD         ~500 μs         Device-specific  Capacity and I/O trade-off
HDD              ~10 ms          Device-specific  Lower capacity cost; mechanical seeks
Network Storage  ~1 ms–100 ms    Service-specific Requests, transfer and storage charges

Illustrative latency orders of magnitude, not guarantees or current price quotes.

ns = nanosecond (0.000000001 seconds)
μs = microsecond (0.000001 seconds)
ms = millisecond (0.001 seconds)`}</CodeBox>

        <Para>
          A script that materializes an entire 50 GB CSV needs memory for the parsed working set,
          which may exceed the file size. A streaming reader can process records before reading the whole file.
          If your machine only has 16 GB of RAM, it
          cannot hold 50 GB at once. It has to read, process, and discard data in chunks — or
          crash. This is why data engineers write code that processes data in batches, use
          generators instead of loading everything at once, and choose storage formats (like
          Parquet) that allow reading only the columns you need.
        </Para>

        <Para>
          A slow query may need storage reads when data is not cached, but poor plans, lock waits,
          CPU, network, or memory pressure can also be the bottleneck. A suitable index can reduce
          work for some queries, with write and storage costs; inspect the plan and measurements.
        </Para>

        <Callout type="info">
          <strong>Cloud object storage is a network service, not a local filesystem.</strong> Services
          such as Amazon S3, Azure Data Lake Storage and Google Cloud Storage expose remote storage
          through their own APIs and guarantees. Request latency, transfer throughput, caching,
          concurrency and cost depend on the workload. Columnar formats and compatible query
          pushdown can reduce transferred data; benchmark the actual access pattern.
        </Callout>
      </section>

      <Divider />

      {/* ── Part 06 — What a File Actually Is ───────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 06 — What a File Actually Is" />
        <SectionTitle>What a File Actually Is</SectionTitle>

        <Para>
          You have been working with files your entire life — documents, photos, songs, PDFs.
          But almost nobody learns what a file actually is at the level that matters for
          engineering. Once you know, a huge number of things will suddenly make sense.
        </Para>

        <SubTitle>A file is bytes plus metadata</SubTitle>

        <Para>
          At the lowest level, a file is just a sequence of bytes stored on disk. There is no
          magic.           A text file contains bytes interpreted using an encoding such as UTF-8 or Latin-1. An image
          file encodes image information. A CSV file uses a particular delimiter and quoting convention.
        </Para>

        <Para>
          What makes a file more than just a raw sequence of bytes is its <strong>metadata</strong> —
          data about the data. The operating system maintains a file system that tracks:
        </Para>

        <CodeBox label="What the file system tracks for every file">{`File metadata stored by the operating system:
  name          → orders_2026_03_14.csv
  location      → which sectors on disk hold the bytes
  size          → 4,827,392 bytes
  created_at    → 2026-03-14 06:00:01 UTC
  modified_at   → 2026-03-14 06:00:47 UTC
  permissions   → who can read, write, or execute it
  type          → the file extension is just a convention,
                  not enforced by the OS

The actual file content:
  Just bytes. The operating system does not care what they
  mean. That is the application's job to interpret.`}</CodeBox>

        <Para>
          The extension on a file — .csv, .json, .parquet — is just a naming convention. It is
          a hint to applications about how to interpret the bytes. It is not enforced. You can
          rename a CSV file to have a .txt extension and the bytes inside do not change. It is
          still comma-separated data. This is why reading a corrupted or mis-named file can cause
          confusing errors — the application expects one byte pattern, finds another.
        </Para>

        <SubTitle>File formats are agreements about byte structure</SubTitle>

        <Para>
          A file format is a specification that says: "if you arrange bytes in this specific
          pattern, a compatible application can interpret it." CSV commonly separates records with
          line breaks and fields with commas, but quoted fields can contain commas or line breaks;
          the optional header and dialect must be agreed with the producer. Use a CSV parser rather
          than splitting on commas or counting physical lines. JSON can represent objects, arrays,
          strings, numbers, booleans, or null. See the <a href="https://docs.python.org/3/library/csv.html">Python CSV documentation</a>.
        </Para>

        <Para>
          As a data engineer, you will work with dozens of file formats. You will read corrupt
          files, handle encoding mismatches, deal with files that claim to be one format but
          contain another, and write code that validates file structure before processing.
          Understanding that a file is ultimately just bytes following a convention is what
          lets you debug these problems instead of just being confused by them.
        </Para>

        <Callout type="example">
          <strong>Try this mental exercise:</strong> Open any CSV file in a text editor and look at it.
          Then open an image file in a text editor. The image will show garbled characters —
          not because it is broken, but because the bytes that represent pixel colours do not
          happen to be valid text characters. You are seeing raw bytes being incorrectly
          interpreted as text. This is exactly what happens in a data pipeline when you
          read a file with the wrong format parser.
        </Callout>
      </section>

      <Divider />

      {/* ── Part 07 — Why Files Are Not Enough ──────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 07 — The Case for Databases" />
        <SectionTitle>Why Files Are Not Enough — The Case for Databases</SectionTitle>

        <Para>
          If data is just bytes in files, why do databases exist? Why not just use files for
          everything? This is a legitimate question. The answer explains not just what databases
          are, but why almost every serious application on earth uses one.
        </Para>

        <SubTitle>Problem 1 — Finding data in a plain, unindexed file</SubTitle>

        <Para>
          Imagine Amazon stores all its customer data in one giant CSV file with 500 million
          rows. You want to find one specific customer by their email address. Without an index
          or other metadata that narrows the search, you may need
          to start at the first row and read rows until you find the match — or
          reach the end and confirm they do not exist. This is called a <strong>full scan</strong>.
          On a file with 500 million rows, this can take substantial time, depending on the
          storage and reader. Databases can use indexes to find matching records more efficiently.
          Files and file-based systems can also have indexes or metadata; an index is not exclusive
          to databases, and its performance depends on the query and implementation.
        </Para>

        <SubTitle>Problem 2 — Concurrent access needs coordination</SubTitle>

        <Para>
          What happens when two processes try to write to the same file at the same time?
          Without careful coordination, one write overwrites the other, or both get interleaved
          in a way that produces garbage data. Imagine two Stripe servers simultaneously
          recording payments to the same file. With no coordination, transactions disappear.
          Databases provide concurrency controls designed to coordinate simultaneous reads and
          writes. Files can also be coordinated using locks or a storage protocol, but the
          application must use those mechanisms correctly; capacity and guarantees vary by system.
        </Para>

        <SubTitle>Problem 3 — A plain file does not automatically provide transactions</SubTitle>

        <Para>
          A bank transfer involves two operations: subtract money from account A, add it to
          account B. If the system crashes after the subtraction but before the addition,
          the records can become inconsistent. A plain file write alone does not provide an
          all-or-nothing transaction across both operations. Transactional databases provide
          mechanisms for grouping operations atomically, subject to their documented guarantees
          and configuration. Database systems can themselves store their data in files:
          <a href="https://www.sqlite.org/transactional.html"> SQLite, for example, supports ACID transactions</a>.
        </Para>

        <SubTitle>Problem 4 — A plain CSV does not enforce data structure</SubTitle>

        <Para>
          Nothing stops someone from adding a row to a CSV with the wrong number of columns,
          or putting text where a number should be, or leaving required fields empty. Databases
          enforce schemas — rules that define exactly what each column can contain. If you
          try to insert a row that violates an enforced constraint, the database rejects it.
          This can catch bad data early, although valid-looking values can still be wrong.
          File formats and the systems reading or writing them can also define and validate schemas.
        </Para>

        <CodeBox label="Plain CSV files vs transactional databases — common differences">{`Plain CSV without added tooling    Transactional databases
──────────────────────────────────────────────────────────────────
Often scanned for a lookup          Indexes can accelerate lookups
(unless separately indexed)         (when suitable and available)

No automatic coordination           Concurrency control
(writers need coordination)         (guarantees vary by system)

No built-in transaction protocol    Transaction mechanisms
(partial writes are possible)       (configured guarantees vary)

No built-in schema enforcement      Enforced schema constraints
(validate during ingestion)         (invalid rows can be rejected)

Requires a reader or query engine   Often provides SQL or another
for structured queries              query language

Best for:                           Best for:
  bulk storage                        operational data
  archiving                           applications
  data transfer between systems       coordinated concurrent access`}</CodeBox>

        <Para>
          This is not to say files are bad. Files are essential. As a data engineer you will
          work with both extensively. Files — especially efficient formats like Parquet — are
          the backbone of data lakes and long-term storage. Databases handle the live, transactional
          data your applications run on. Understanding when to use each is one of the first
          architectural decisions you will face on the job.
        </Para>

        <TryThis>
          Pick one system you know of (an app you use, a project you're building)
          and decide: should its data live in a file or a database? Walk through
          the four problems above one at a time — does it need fast lookups by
          key, concurrent writers, all-or-nothing transactions, or enforced
          structure? If none apply, a file is a perfectly good, simpler choice.
        </TryThis>
      </section>

      <Divider />

      {/* ── Part 08 — The Scale Problem ─────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 08 — Why Data Needs Engineers" />
        <SectionTitle>The Scale Problem — Why Data Needs Engineers</SectionTitle>

        <Para>
          You now understand what data is, how it is stored, and why databases exist. But you
          still have not answered the most important question: why is there a job called
          "data engineer"? Why not just let the application write data to a database and have
          analysts query it directly?
        </Para>

        <Para>
          The answer is scale, velocity, variety, and conflict.
        </Para>

        <SubTitle>Scale — analytics can compete with the database that runs the app</SubTitle>

        <Para>
          A transactional database — imagine one used by a delivery app to record orders in
          real time — is often optimised for fast individual reads and writes. It may be less
          suitable for large versions of the kind of
          questions analytics needs: "What is the total order value broken down by city and
          restaurant category for the last 30 days?" Depending on indexes, data volume, and
          the query plan, running such a query on the live application database can scan
          many rows and compete with order processing for CPU, memory, or I/O.
          Small or well-managed analytical queries can also run successfully on operational
          systems; measure the workload and protect application latency.
        </Para>

        <Para>
          A common solution is to copy data from the operational database into a separate system
          built for analytics queries — such as a data warehouse or data lake. Someone has to
          build and maintain the pipelines that perform that copy, continuously, reliably, and
          correctly. That person is the data engineer.
        </Para>

        <SubTitle>Velocity — data is generated faster than humans can manage it</SubTitle>

        <Para>
          Imagine 100,000 active couriers in a fictional delivery platform, each sending one GPS
          event every six seconds: that is 1 million events per minute under those assumptions.
          Some use cases need near-real-time aggregation; others can tolerate scheduled processing.
          Engineers choose an approach from the freshness target and measured workload.
        </Para>

        <SubTitle>Variety — data comes from dozens of sources in different formats</SubTitle>

        <Para>
          A typical company has data in: a MySQL production database, a MongoDB collection
          for product catalogue, Kafka event streams from user actions, CSV files from
          partner vendors, JSON responses from third-party APIs, Excel files from the finance
          team, and log files from application servers. All of these need to be brought together,
          made consistent, and stored in a way that allows unified analysis. Each source requires
          a different connector, a different parsing approach, and a different validation strategy.
          That work is data engineering.
        </Para>

        <SubTitle>Conflict — raw data is almost never usable as-is</SubTitle>

        <Para>
          Raw data from real systems is messy. Customer names have inconsistent capitalisation.
          Dates are in three different formats depending on which team created the field.
          The same product has different IDs in the CRM and the order management system.
          Null values mean different things in different tables. A data engineer's job includes
          cleaning, standardising, and validating data before it reaches analysts and scientists —
          because decisions made on bad data are worse than no data at all.
        </Para>

        <HighlightBox>
          <div style={{
            fontSize: 11, fontWeight: 700, color: 'var(--accent)',
            fontFamily: 'var(--font-mono)', letterSpacing: '.1em',
            textTransform: 'uppercase', marginBottom: 12,
          }}>
            The data engineering problem in one paragraph
          </div>
          <Para>
            Data is generated at high speed from many different sources in many different
            formats. It needs to be moved, cleaned, combined, and stored in a way that
            allows it to be queried reliably and quickly — without disrupting the systems
            that generated it in the first place. This pipeline has to run automatically,
            handle failures gracefully, scale as data volume grows, and produce output that
            analysts and scientists can trust. Building, running, and improving that pipeline
            is the job of a data engineer.
          </Para>
        </HighlightBox>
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
        <SectionTitle>Day One at a Seattle Startup — The Data Problem You Inherit</SectionTitle>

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
            Fictional scenario — Fintech Startup, Seattle · 3rd day on the job
          </div>

          <Para>
            You join a Series B fintech startup as their first dedicated data engineer. The
            company has 800,000 active users, processes $5 million in transactions per month,
            and has a team of four analysts who are all using Excel.
          </Para>

          <Para>
            On your third day, your manager sends you a Slack message: "Our analysts need to
            answer: what is our 30-day retention rate by acquisition channel, broken down by
            city, for the last 6 months? The product team needs this by Friday."
          </Para>

          <SubSubTitle>What you find when you investigate</SubSubTitle>

          <Para>
            User data lives in a PostgreSQL database — the same one the app reads and writes
            to in real time. It has 23 tables with no documentation. Transaction data is in
            a separate MySQL database managed by a vendor. Acquisition channel data is in a
            Google Sheet that the marketing team manually updates every Monday. City data is
            derived from IP addresses at signup, stored as raw IP strings, not city names.
          </Para>

          <Para>
            Nobody has connected these systems before. There is no data warehouse. There is
            no pipeline. The analysts have been manually exporting CSVs from the databases
            every week and joining them in Excel — and the Excel files are 200 MB and crash
            regularly.
          </Para>

          <SubSubTitle>What this problem is, at its core</SubSubTitle>

          <Para>
            This is a data engineering problem. The raw data exists. It is recorded. It is
            stored in databases. But it is in three different systems, in different formats,
            with no automated way to bring it together. Someone needs to build the pipeline
            that: extracts data from all three sources, transforms it into a consistent
            structure, resolves the IP-to-city mapping, loads it into a single queryable
            destination, and keeps it updated automatically so the analysts do not have to
            do any of this manually.
          </Para>

          <Para>
            That is your job. And before you can do any of it well, you need to understand
            exactly what you are dealing with at every level — what the data is, how it is
            stored, what format it is in, and what happens to it as it moves from source to
            destination.
          </Para>

          <Para>
            This is why Lesson 01 starts here. Not with tools. Not with the cloud. With the
            foundation. Because the data engineer who understands data deeply writes pipelines
            that do not break at 3am.
          </Para>
        </div>
      </section>

      <Divider />

      {/* ── Part 10 — Misconceptions ─────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="myth">
        <SectionTag text="// Part 10 — Misconceptions That Will Slow You Down" />
        <SectionTitle>Five Misconceptions That Hurt Data Engineers</SectionTitle>

        <Para>
          These are the wrong mental models that cause real bugs, bad architectural decisions,
          and wasted hours. Clear them out now before they become habits.
        </Para>

        {[
          {
            wrong: '"More data is always better"',
            right: 'Storing data you never use is not just wasteful — it is expensive and creates compliance risk. Good data engineering is as much about what you choose not to store as what you do store. The CCPA (California Consumer Privacy Act) has strict rules about storing personal data. Collecting everything with no plan is a liability, not an asset.',
          },
          {
            wrong: '"The database is the source of truth"',
            right: 'An application database may be authoritative for current operational state, but updates and deletions can obscure history. A warehouse or lake does not automatically preserve full or auditable history either: define source ownership, capture changes, and verify historical coverage, retention and deletion policies before promising point-in-time answers.',
          },
          {
            wrong: '"If it ran successfully, the data is correct"',
            right: 'A pipeline can complete without errors and still produce wrong data. The source could have sent corrupted records. The transformation logic could have a silent bug. A JOIN could have silently produced duplicate rows. Successful execution means the code ran — it does not mean the output is right. This is why data quality checks exist as a separate, explicit step in every mature pipeline.',
          },
          {
            wrong: '"Text is just text"',
            right: 'Text has an encoding, a language, a collation, a line ending convention (Windows uses \\r\\n, Unix uses \\n), and may contain invisible characters like zero-width spaces. Two strings that look identical on screen can be different bytes because of encoding differences, invisible characters, or different representations of the same Unicode character. These differences cause silent failures in joins, lookups, and comparisons.',
          },
          {
            wrong: '"The cloud handles storage automatically — I just upload it"',
            right: 'Cloud object storage is a remote service with request, transfer, storage and access-policy considerations. Its cost and performance depend on the service and workload. Evaluate file format, partitioning, compression, request patterns and lifecycle rules against measured requirements rather than assuming storage alone makes data easy to query.',
          },
        ].map((item, i) => (
          <div key={i} style={{
            background: 'var(--surface)', border: '1px solid var(--border)',
            borderRadius: 10, padding: '20px 24px', marginBottom: 16,
          }}>
            <div style={{
              fontSize: 13, fontWeight: 700, color: 'var(--red)',
              marginBottom: 8, fontFamily: 'var(--font-mono)',
            }}>
              ✕ "{item.wrong}"
            </div>
            <div style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.7 }}>
              {item.right}
            </div>
          </div>
        ))}
      </section>

      <Divider />

      {/* ── Part 11 — Interview Prep ─────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="prep">
        <SectionTag text="// Part 11 — Interview Prep" />
        <SectionTitle>5 Interview Questions — With Complete Answers</SectionTitle>

        <Callout type="tip">
          These are questions that appear in data engineering interviews — often in the first
          round, asked by a senior engineer who wants to test whether you understand the
          fundamentals or just memorised tool documentation. These answers are written at
          the depth a senior engineer expects to hear.
        </Callout>

        {[
          {
            q: 'Q1. Why are binary floats risky for exact monetary records?',
            a: `Floating point numbers use binary fractions to approximate decimal values, and most decimal fractions cannot be represented exactly in binary. For example, the decimal value 0.1 is stored as an infinitely repeating binary fraction — the closest representable value is approximately 0.1000000000000000055511151231257827021181583404541015625. When you perform arithmetic on floating point money values, these tiny errors accumulate. Two floating point additions that should both equal $100.00 might return $99.99999999999998 and $100.00000000000001 respectively.

For exact monetary records, choose integer minor units or a decimal type with suitable precision and scale. For example, USD $349.75 can be stored as 34975 cents with its currency code. Intermediate calculations such as percentage fees may require additional precision and an explicit rounding policy. Reconcile against source records and do not assume that converting an existing float restores lost precision. Binary floats may be suitable for approximate analytics with an accepted error budget; storage and rounding conventions vary by system.`,
          },
          {
            q: 'Q2. What is the difference between a bit, a byte, and a character, and why does a data engineer need to understand this distinction?',
            a: `A bit is the fundamental unit of digital information — a single binary digit, either 0 or 1. A byte is 8 bits — the smallest addressable unit of memory in most systems, capable of holding 256 distinct values. A character is a human-readable symbol (a letter, digit, or punctuation mark) whose relationship to bytes depends entirely on the encoding used.

In ASCII, each encoded character is one byte. In UTF-8 (which all data engineers must understand), a Unicode code point uses 1 to 4 bytes: ASCII code points use 1 byte, many European code points use 2, and many Indic code points use 3. A visible character can contain multiple code points, so it can occupy more than 4 bytes. See the Unicode Consortium's UTF FAQ for the encoding distinction.

A data engineer needs this distinction because: (1) file size calculations must account for encoding — Hindi text can use more bytes than English ASCII text, though the total CSV size depends on the actual content, row structure, and encoding; (2) string operations like SUBSTRING behave differently depending on whether the database counts bytes or characters — cutting a UTF-8 string by byte position can split a multi-byte character in half, producing corrupt text; (3) column sizing in databases must be set in bytes or characters depending on the database engine, and getting this wrong causes data truncation or storage inefficiency.`,
          },
          {
            q: 'Q3. What performance trade-offs arise when reading from cloud storage (S3, ADLS, GCS), and what do data engineers do about them?',
            a: `Cloud object storage is accessed over a network, so requests have network and service overhead that local reads do not. Latency and throughput depend on the service, region, local device, caching, request size, concurrency, and workload; cloud storage is not universally slower for every comparison. Object stores such as S3 support byte-range requests as well as large reads. Accessing many small files can generate many separate network requests, each with overhead. This is the origin of "the small file problem" — a common data engineering performance anti-pattern.

Data engineers address this through several techniques: (1) File consolidation — merging many small files into fewer large files can reduce network requests, though files must still support useful parallelism; (2) Columnar formats — Parquet and ORC allow compatible readers to read selected columns; (3) Partitioning — organising files by date, region, or other filter dimensions can let queries skip irrelevant partitions; (4) Predicate pushdown — a compatible reader can use filters and metadata to skip data where supported. The reduction in transferred bytes depends on the data, format, reader, and query; measure it rather than assuming a 90% saving.`,
          },
          {
            q: 'Q4. What are the risks of running analytics queries directly on a production operational database?',
            a: `Operational databases (OLTP — Online Transaction Processing) and analytical databases (OLAP — Online Analytical Processing) are often optimised for different workloads. Some analytics can run safely on an operational database, but heavier queries can create two serious problems.

First, resource conflict: an OLAP query like "sum all transactions by city for the last 90 days" can scan many rows and consume significant CPU, memory, and I/O, depending on the indexes and query plan. It can compete with order placements, payment processing, and inventory updates. For a busy delivery platform, even a 20% degradation could be unacceptable; that figure is an illustrative scenario, not a measured result for DoorDash or Uber Eats.

Second, architectural mismatch: many OLTP databases are row-oriented — values for a row are stored together, which can suit individual record reads and writes. OLAP queries may access only a few columns across many rows. Many warehouses use columnar storage, allowing compatible queries to read selected columns and potentially reduce I/O. Engines, indexes, caches, and storage layouts differ, however, so neither the amount read nor a 10–100× speedup is guaranteed.

A common solution is to build a separate analytical system — a data warehouse or data lake — and maintain pipelines that copy data from the operational database to the analytical system. Depending on freshness requirements, those pipelines may be continuous or scheduled. This separation is one of the foundational architectural patterns in data engineering.`,
          },
          {
            q: 'Q5. What is the difference between data and information, and why does this matter when designing a data pipeline?',
            a: `Data is raw recorded facts — numbers, strings, bytes — without interpretation. Information is data that has been given context and meaning so that it supports a decision or reveals a pattern. The number 4.2 is data. "Customer satisfaction score for Seattle restaurant cluster: 4.2 out of 5, down from 4.6 last quarter, correlated with 15% increase in delivery times" is information.

This distinction matters in pipeline design because the transformation from data to information is where value is created — and also where most data quality failures occur. A pipeline that moves raw data from source to destination without adding reliable context produces data that cannot be trusted for decisions. Good pipeline design asks at each stage: what context needs to be preserved, derived, or added for this data to be usable?

Practically, this means: preserving source timestamps so analysts know when events happened (not just when they were processed); maintaining lineage metadata so anyone can trace where a number came from; enriching raw IDs with human-readable labels; and validating that the data matches known business rules before it is labelled as clean. A pipeline that loads data without these practices produces a data lake that looks full but cannot answer real business questions — what the industry calls a data swamp.`,
          },
        ].map((item, i) => (
          <div key={i} style={{
            background: 'var(--surface)', border: '1px solid var(--border)',
            borderRadius: 12, padding: '24px 28px', marginBottom: 20,
          }}>
            <div style={{
              fontSize: 14, fontWeight: 800, color: 'var(--text)',
              marginBottom: 14, lineHeight: 1.4,
            }}>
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
            q: 'Treating "it looks right on screen" as proof that two pieces of text are actually identical',
            a: 'Part 04\'s text-encoding section and this lesson\'s Misconceptions section ("Text is just text") both explain why this assumption fails — encoding differences, invisible characters, and different Unicode representations of the same visible character can make two strings look identical while being different bytes, silently breaking joins and lookups.',
          },
          {
            q: 'Choosing an integer type (or not thinking about it at all) without checking whether the values could exceed its range',
            a: 'Part 04\'s integer storage table shows exactly this failure mode by name — the Error Library\'s "Python int too large to convert to C long" entry and the signed-32-bit danger zone example both point to the same fix: default to 64-bit for any ID or counter that could plausibly grow past 2 billion, rather than assuming 32-bit is always enough.',
          },
          {
            q: 'Storing or computing money as a float because it "seemed to work" in testing',
            a: 'Part 04\'s Callout and Interview Prep Q1 both walk through why this passes small tests and fails in production — floating point rounding errors are tiny per-operation and invisible until they accumulate across enough transactions to show up as a reconciliation discrepancy, exactly like the Error Library\'s "$0.02 discrepancy" entry.',
          },
          {
            q: 'Loading an entire large file into memory because it worked fine on a small sample',
            a: 'Part 05\'s RAM vs Disk section explains the mechanism directly — a machine with 16 GB of RAM cannot hold a 50 GB file no matter how well the code worked on a 500 MB test file. The Error Library\'s MemoryError entry and its chunked-reading fix are the direct consequence of skipping this Part\'s reasoning.',
          },
          {
            q: 'Running analytical queries directly against the production application database because "it has the data I need"',
            a: 'Part 08\'s Scale section and Interview Prep Q4 both explain why this is a structural mistake, not just a performance inconvenience — OLTP databases are architecturally optimized for different access patterns than OLAP queries need, and a full-table-scan analytics query on a live production database risks degrading the application for real users placing real orders at that moment.',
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

        <Para>
          These are real errors that appear when working with data at the byte and encoding level.
          Every data engineer hits them. Now you will understand them when you see them.
        </Para>

        {[
          {
            error: `UnicodeDecodeError: 'utf-8' codec can't decode byte 0xe2 in position 47: invalid continuation byte`,
            cause: 'The byte 0xe2 can start a UTF-8 sequence, but the following bytes do not form a valid sequence. The source might use another encoding (such as latin-1, windows-1252, or UTF-16), or UTF-8 data might have been truncated or corrupted.',
            fix: 'Check the source contract and inspect the original bytes. If the source is confirmed as Latin-1, use pd.read_csv("file.csv", encoding="latin-1"); do not assume that a successful decode proves the encoding is correct. A tool such as chardet can suggest candidates, not establish certainty. Investigate truncation or corruption and quarantine uncertain files. Where appropriate, agree on UTF-8 at ingestion and validate it explicitly.',
          },
          {
            error: `OverflowError: Python int too large to convert to C long`,
            cause: 'A Python integer is being converted to a C long that cannot represent its value. Python integers have arbitrary precision, while the width of C long depends on the platform. This can occur with large auto-incrementing IDs or transaction counts.',
            fix: 'Identify the failing library or API, its destination type and platform, then compare its supported range with the values. A signed 64-bit integer or a database BIGINT can help when the destination supports it and every value fits, for example df["id"].astype("int64"); it will not fix a narrower downstream C long or values outside int64. Use a supported wider representation or preserve identifiers as text when appropriate.',
          },
          {
            error: `MemoryError: Unable to allocate 48.3 GiB for an array`,
            cause: 'The code is attempting to load an entire file or dataset into RAM at once, but the machine does not have enough available memory. Common with naive pd.read_csv() calls on large files.',
            fix: 'Process the file in chunks: pd.read_csv("file.csv", chunksize=100000) returns an iterator that reads 100,000 rows at a time. Alternatively, use a format like Parquet with columnar reading — read only the columns you need rather than all columns.',
          },
          {
            error: `ValueError: time data '14-03-2026' does not match format '%Y-%m-%d'`,
            cause: 'Date values in the file are formatted differently from what the parser expects. Different teams, different tools, and different regions use different date formats: DD-MM-YYYY, MM/DD/YYYY, YYYY-MM-DD, 14 Mar 2026, and many others. A single pipeline receiving data from multiple sources often encounters all of them.',
            fix: 'Choose an explicit format from the source contract, for example pd.to_datetime(df["date"], format="%d-%m-%Y", errors="raise"). Do not guess whether 03/04 means March 4 or April 3. Classify intentionally mixed formats and quarantine ambiguous values. Preserve timezone information for instants and choose the business timezone before deriving a calendar date.',
          },
          {
            error: `Database column "amount" type is FLOAT but financial reconciliation shows $0.02 discrepancy`,
            cause: 'Binary floating-point approximation or arithmetic can contribute to discrepancies when the "amount" column uses FLOAT or DOUBLE. A $0.02 difference can also have other causes, so investigate and reconcile the records rather than assuming the type alone caused it.',
            fix: 'Choose a DECIMAL precision and scale or an integer minor-unit representation appropriate to the currency, expected range, and business rules. Recover original decimal amounts from authoritative records where possible; converting an existing float cannot necessarily recover lost precision. Define the rounding policy, test a backfill in staging, reconcile against source totals and individual records, and investigate exceptions before switching the application. Do not blindly apply ROUND(amount_float * 100): currencies and rounding rules differ.',
          },
        ].map((item, i) => (
          <div key={i} style={{
            background: 'var(--bg2)', border: '1px solid var(--border)',
            borderRadius: 10, padding: '20px 24px', marginBottom: 16,
          }}>
            <div style={{
              fontFamily: 'var(--font-mono)', fontSize: 12,
              color: 'var(--red)', marginBottom: 12,
              background: 'rgba(255,71,87,0.08)', border: '1px solid rgba(255,71,87,0.2)',
              borderRadius: 6, padding: '8px 12px',
              lineHeight: 1.5,
            }}>
              {item.error}
            </div>
            <div style={{ marginBottom: 8 }}>
              <span style={{
                fontSize: 10, fontWeight: 700, color: 'var(--muted)',
                fontFamily: 'var(--font-mono)', letterSpacing: '.1em',
                textTransform: 'uppercase',
              }}>Cause: </span>
              <span style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.7 }}>{item.cause}</span>
            </div>
            <div>
              <span style={{
                fontSize: 10, fontWeight: 700, color: 'var(--accent)',
                fontFamily: 'var(--font-mono)', letterSpacing: '.1em',
                textTransform: 'uppercase',
              }}>Fix: </span>
              <span style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.7 }}>{item.fix}</span>
            </div>
          </div>
        ))}
      </section>

      {/* ── Key Takeaways ────────────────────────────────────────────── */}

      <DEWorkshop title="Investigate the bytes behind an order"
        objective="Distinguish characters, encoded bytes and exact monetary values by measuring a real record."
        prerequisites="No programming background required for the explanation. To run the optional lab, use Python 3 and copy it into a new file.">
        <p>A support ticket says a customer name is corrupted and the order total is off by a cent. These are two different representation problems. Start with a tiny record you can inspect instead of changing the entire pipeline.</p>
        <h3>Predict, then run</h3>
        <p>The word café contains four Unicode code points. UTF-8 encodes the final character using two bytes, so its byte length differs from its character length. A file-size limit concerns bytes; a display limit may concern visible characters. Even code points and visible characters can differ for combining accents and emoji.</p>
        <WorkshopCode language="python" expectedOutput={"characters=4 bytes=5\nutf8=636166c3a9\namount=0.30\n1000000 bytes = 1.00 MB = 0.95 MiB\ncsv records=2 physical lines=3\nnote=first, second\\ncontinued"}>{`import csv
import io
from decimal import Decimal

name = "café"
encoded = name.encode("utf-8")
print(f"characters={len(name)} bytes={len(encoded)}")
print(f"utf8={encoded.hex()}")
amount = Decimal("0.10") + Decimal("0.20")
print(f"amount={amount:.2f}")
size = 1_000_000
print(f"{size} bytes = {size / 10**6:.2f} MB = {size / 2**20:.2f} MiB")
raw_csv = 'id,note\\n1,"first, second\\ncontinued"\\n'
records = list(csv.reader(io.StringIO(raw_csv, newline="")))
print(f"csv records={len(records)} physical lines={len(raw_csv.splitlines())}")
print("note=" + records[1][1].replace("\\n", "\\\\n"))`}</WorkshopCode>
        <p>The CSV fixture contains a header and one data record across three physical lines. The parser preserves the comma and newline inside the quoted field; counting lines or splitting on commas would misread it.</p>
        <p>Construct Decimal from the original decimal text. Converting an already rounded binary float does not recover the intended source amount. Carry a currency code and rounding policy too: the number of minor units is currency dependent.</p>
        <h3>Practice: make the corruption visible</h3>
        <p>Decode the UTF-8 bytes using Latin-1 and compare the result with the original name. Then decode using UTF-8 again. Explain why a decoder can succeed while producing the wrong text. Calculate the byte size of 10 million five-byte names before adding record separators, indexes, or object overhead.</p>
        <WorkshopAnswer>
          <p>The wrong decoder produces cafÃ© because it interprets each byte independently. The correct decoder restores café. The raw names occupy 50,000,000 bytes, or 50 MB; a list of Python strings consumes more memory because it also stores objects and references. Successful decoding alone does not establish correctness.</p>
          <p>Assessment: explain why storing an identifier as text can be correct, why 00123 and 123 may be different identifiers, and why a file checksum cannot tell you whether a column contains dollars or cents.</p>
        </WorkshopAnswer>
        <p>Reference: <a href="https://docs.python.org/3/library/decimal.html">Python decimal arithmetic</a> and <a href="https://docs.python.org/3/howto/unicode.html">the Python Unicode HOWTO</a>.</p>
      </DEWorkshop>

      <KeyTakeaways items={[
        'Data is a recorded representation, such as a measurement, observation, plan, or fictional example. Recording alone does not establish that it is accurate.',
        'Modern digital systems commonly represent information as binary patterns of 0s and 1s. Understanding bits helps explain storage and processing decisions, even when physical devices use multiple levels.',
        'A byte is 8 bits and can hold 256 values. Choosing the right data type (int32 vs int64, float vs decimal) directly affects storage cost and correctness.',
        'For exact monetary records, use appropriately scaled decimal values or integer minor units with currency, range, and explicit rounding rules. Binary floating-point approximation can cause discrepancies; reconcile against authoritative records.',
        'RAM is generally faster but volatile and more expensive per byte. Persistent storage is generally slower but provides greater capacity; actual performance and cost depend on the workload and device.',
        'A file is just bytes — the extension is only a convention. File formats are agreements about byte structure. A mis-named or corrupt file causes a data pipeline to fail in confusing ways.',
        'Text encoding determines how code points map to bytes. Agree on and explicitly specify the source encoding; UTF-8 is a common choice, but other encodings must be decoded according to their contract.',
        'A plain CSV does not automatically provide indexing, transaction management, concurrency control, or schema enforcement. Databases and file-based systems can provide these capabilities with different guarantees; both have important roles in data engineering.',
        'Operational databases (OLTP) and analytical databases (OLAP) often target different workloads. Heavy analytics can compete with production traffic, so separate analytical systems and pipelines are common when workload needs justify them.',
        'The data engineer exists because data is generated too fast, from too many sources, in too many formats, for any manual process to handle. The job is to build the automated systems that make raw data reliably usable.',
      ]} />

    
      {/* ── Next Module CTA ──────────────────────────────────────────────── */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '24px', marginTop: 40 }}>
        <p style={{ fontSize: 10, color: 'var(--muted)', letterSpacing: '.12em', textTransform: 'uppercase', fontFamily: 'var(--font-mono)', fontWeight: 700, margin: '0 0 10px' }}>
          What comes next
        </p>
        <p style={{ fontSize: 15, color: 'var(--text)', lineHeight: 1.85, margin: '0 0 20px' }}>
          Lesson 02 introduces data engineering as a role — what data engineers actually build, why companies hire them, and what a real day in the life looks like from morning standup to deployment.
        </p>
        <Link href="/learn/data-engineering/what-is-data-engineering" style={{ background: '#00e676', color: '#000', padding: '11px 24px', borderRadius: 7, fontWeight: 700, fontSize: 13, textDecoration: 'none', display: 'inline-block' }}>
          Lesson 02 → What is Data Engineering?
        </Link>
      </div>
    </LearnLayout>
  )
}
