// app/learn/data-engineering/streaming-data/page.tsx

import type { Metadata } from 'next'
import { LearnLayout } from '@/components/content/LearnLayout'
import Link from 'next/link'
import { Callout } from '@/components/content/Callout'
import { KeyTakeaways } from '@/components/content/KeyTakeaways'
import { DEWorkshop, WorkshopCode, WorkshopAnswer } from '@/components/content/DEWorkshop'

export const metadata: Metadata = {
  title: 'Streaming Data — What It Is and How It Works | Chaduvuko',
  description:
    'Event-driven architecture, producers, consumers, offsets, partitions, consumer groups, delivery semantics, time, and ordering — the complete conceptual foundation before you touch Kafka or Flink.',
}

/* ── Local components (Lesson 42 style) ─────────────────────────────────── */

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

type ColHeader = { label: string; color?: string }
const Table = ({ headers, rows }: { headers: (string | ColHeader)[]; rows: Record<string, string>[] }) => {
  const hdrs: ColHeader[] = headers.map(h => typeof h === 'string' ? { label: h } : h)
  const keys = hdrs.map((_, i) => String(i))
  return (
    <div style={{ overflowX: 'auto', marginBottom: 28 }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13.5 }}>
        <thead>
          <tr>
            {hdrs.map((h, i) => (
              <th key={i} style={{
                padding: '10px 16px', textAlign: 'left',
                fontSize: 11, fontWeight: 700, letterSpacing: i === 0 ? '.12em' : '.06em',
                textTransform: 'uppercase', color: h.color ?? 'var(--muted)',
                fontFamily: 'var(--font-mono)',
                borderBottom: h.color ? `2px solid ${h.color}` : '1px solid var(--border)',
                background: h.color ? `${h.color}08` : 'var(--bg2)',
                minWidth: i === 0 ? 150 : 160,
              }}>{h.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} style={{ background: i % 2 === 0 ? 'var(--surface)' : 'var(--bg2)' }}>
              {hdrs.map((h, ki) => (
                <td key={ki} style={{
                  padding: '10px 16px',
                  color: ki === 0 ? 'var(--muted)' : 'var(--text)',
                  fontSize: ki === 0 ? 11 : 13.5,
                  fontFamily: ki === 0 ? 'var(--font-mono)' : 'inherit',
                  fontWeight: ki === 0 ? 700 : 400,
                  textTransform: ki === 0 ? 'uppercase' : 'none',
                  letterSpacing: ki === 0 ? '.06em' : 'normal',
                  borderBottom: '1px solid var(--border)',
                  borderLeft: ki > 0 && h.color ? `2px solid ${h.color}40` : ki > 0 ? '1px solid var(--border)' : 'none',
                  verticalAlign: 'top', lineHeight: 1.65,
                }}>{row[String(ki)]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/* ── Page ────────────────────────────────────────────────────────────────── */

export default function StreamingDataModule() {
  return (
    <LearnLayout
      title="Streaming Data — What It Is and How It Works"
      description="Event-driven architecture, producers, consumers, offsets, partitions, consumer groups, delivery semantics, time, and ordering — the complete conceptual foundation before you touch Kafka or Flink."
      section="Data Engineering — Lesson 22"
      readTime="55 min"
    >

      {/* ── Part 01 — The Real Distinction ───────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 01 — The Real Distinction" />
        <SectionTitle>Streaming Is Not Just Fast Batch</SectionTitle>

        <Para>
          The most common misconception in data engineering is that streaming is
          simply batch processing done more frequently — "instead of running every
          hour, we run every second." This is wrong in a way that matters deeply
          when you build real systems. Streaming and batch are fundamentally
          different models with different assumptions about data, time, and failure.
        </Para>

        <Para>
          In batch processing, data has a boundary. There is a start and an end to
          the dataset. You read it, process it, write results, and you are done.
          The dataset is finite. In streaming, the dataset is infinite. There is no
          end. Events keep arriving as long as the system is alive. You process an
          unbounded sequence of events, and your system must produce results
          continuously — not after all the data has arrived, because it never all
          arrives.
        </Para>

        <HighlightBox>
          <Para>
            <strong>For this lesson:</strong> a stream is an unbounded sequence of records.
            We use a durable partitioned log as the source example. It adds partition append
            order and replay over retained history. Other streaming sources can provide
            different ordering, retention and replay capabilities.
          </Para>
          <Para>
            <strong>Ordered</strong> — within a single partition, events have a
            broker append sequence. Business events can be produced out of order,
            and asynchronous consumer work can complete out of order. Across
            partitions, there is no broker-provided total order.
          </Para>
          <Para>
            <strong>Replayable</strong> — consumers can replay records still
            available under the source's retention and compaction policies.
            A complete historical rebuild may need an archive or snapshot.
          </Para>
          <Para>
            <strong>Append-oriented</strong> — a retained record is not updated
            in place. A correction can be a new event, but retention, compaction
            or deletion can remove older records.
          </Para>
        </HighlightBox>

        <Table
          headers={['', 'Batch', 'Streaming']}
          rows={[
            { '0': 'Data shape', '1': 'Bounded — has a start and end', '2': 'Unbounded — never ends' },
            { '0': 'When results appear', '1': 'After the full dataset is processed', '2': 'Continuously, as events arrive' },
            { '0': 'Latency', '1': 'Minutes to hours', '2': 'Milliseconds to seconds' },
            { '0': 'State', '1': 'May use snapshots or checkpoints', '2': 'May be stateless or retain state across events' },
            { '0': 'Failure recovery', '1': 'Rerun or resume from a checkpoint', '2': 'Restore state and resume retained source positions' },
            { '0': 'Data model', '1': 'Tables — rows and columns, point-in-time snapshot', '2': 'Events — facts that something happened, immutable' },
            { '0': 'Real-world example', '1': 'Daily revenue report (illustrative)', '2': 'Live delivery location updates (illustrative)' },
          ]}
        />
      </section>

      <Divider />

      {/* ── Part 02 — What an Event Actually Is ─────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 02 — Events" />
        <SectionTitle>What an Event Actually Is — Anatomy, Immutability, and Design</SectionTitle>

        <Para>
          The word "event" is overloaded in software. In streaming, an event has a
          precise meaning: an immutable record of something that happened, at a
          specific point in time, in the real world. Not something that might happen.
          Not a request for something to happen. Something that already happened and
          cannot be undone.
        </Para>

        <Para>
          Stripe processes a payment. That payment happened. The event record of
          it cannot be changed — you can't go back and say "actually, the amount
          was $500 not $499." If there was an error, a new corrective event is
          produced. The original event stays.
        </Para>

        <SubTitle>The anatomy of a well-designed event</SubTitle>

        <CodeBox label="event structure — every field has a reason">
{`{
  // Identity — what is this event, uniquely, forever
  "event_id":   "evt_01HV8K3MNPQR5STUVWXYZ",   // UUID or ULID — globally unique
  "event_type": "order.placed",                   // namespaced: domain.action
  "version":    "2.1",                            // schema version — critical for evolution

  // Time — when did this happen (more on time in Part 06)
  "event_time": "2026-03-20T14:23:11.847Z",       // when the thing happened in the real world
  "produced_at": "2026-03-20T14:23:11.902Z",      // producer-assigned timestamp, not proof of broker append time

  // Source — who produced this
  "producer":   "order-service",
  "producer_version": "3.4.1",
  "environment": "production",

  // Routing — how the broker partitions this event
  "partition_key": "customer_C98765",             // copy to the broker record key; field alone does not route

  // Payload — what actually happened
  "data": {
    "order_id":    "ORD-2026-887432",
    "customer_id": "C98765",
    "store_id":    "ST007",
    "items": [
      { "product_id": "P1123", "qty": 2, "price_cents": 34900 },
      { "product_id": "P0034", "qty": 1, "price_cents": 12500 }
    ],
    "total_cents":    82300,
    "payment_method": "card",
    "delivery_address": {
      "city": "Austin",
      "zip_code": "78701"
    }
  },

  // Correlation — for tracing a request across multiple services
  "correlation_id": "req_3GH7K9M",
  "causation_id":   "evt_01HV8K3MNPQR5PREV"      // which event caused this one
}`}
        </CodeBox>

        <Para>
          Every field above has a specific job. <code>event_id</code> makes the
          event deduplicatable only when a consumer preserves or reconciles the ID
          for the replay horizon. Delivery twice does not make a wrong effect
          harmless. <code>version</code>
          allows the schema to evolve without breaking existing consumers.
          <code>partition_key</code> documents the intended routing key. The
          producer must actually set the broker record key or partition; a
          field inside the JSON payload does not route Kafka records by itself.
          <code>correlation_id</code> and <code>causation_id</code> are how you trace
          a customer journey across 12 microservices in a distributed system.
        </Para>

        <Callout type="tip">
          The <code>event_type</code> naming convention matters. Use
          <code>domain.noun.past_tense_verb</code> — for example,
          <code>payment.transaction.completed</code>,
          <code>inventory.item.restocked</code>,
          <code>user.account.suspended</code>. Noun first, verb last, past tense.
          Events record what happened, not instructions for what should happen next.
          <code>sendWelcomeEmail</code> is a command. <code>user.registered</code>
          is an event.
        </Callout>

        <SubTitle>Why immutability is the most important property</SubTitle>

        <Para>
          In a relational database, when a customer changes their address, you
          UPDATE the row. The old address is gone. The log is the truth, and the
          truth changed. In a streaming log, when a customer changes their address,
          you APPEND a new event — <code>customer.address.changed</code> — with the
          new address. The old event recording the previous address still exists.
        </Para>

        <Para>
          This seems like a small design choice. It has enormous consequences.
          Retained events can support replay, audit and historical model training.
          Reconstructing two years of state also requires complete retained history
          or snapshots, compatible schemas and logic, and appropriately versioned
          reference data. A log alone does not guarantee any of these.
        </Para>
      </section>

      <Divider />

      {/* ── Part 03 — Request-Driven vs Event-Driven ─────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 03 — Architecture" />
        <SectionTitle>Request-Driven vs Event-Driven — The Fundamental Split</SectionTitle>

        <Para>
          Before you understand producers and consumers, you need to understand
          the two fundamentally different ways systems can communicate. This is
          the most important concept in this lesson.
        </Para>

        <SubTitle>Request-driven (synchronous)</SubTitle>

        <Para>
          Service A needs something from Service B. A sends a request to B. A
          waits. B processes the request. B sends a response. A continues.
          This is how HTTP/REST APIs work. It is how your pipeline makes a
          database query. It is how most software you have written works.
        </Para>

        <Para>
          The critical property: <strong>A is blocked until B responds.</strong>
          A is also tightly coupled to B — A needs to know B's address, B's
          API contract, and B needs to be running right now. If B is down,
          A's request fails. If B is slow, A is slow.
        </Para>

        <SubTitle>Event-driven (asynchronous)</SubTitle>

        <Para>
          Service A produces an event — "an order was placed" — and writes it
          to the event log. A does not care who reads it. A does not wait for
          anyone to read it. A is done. Separately, Service B reads from the
          event log, processes events, and does its work. Service C also reads
          from the event log and does something completely different with the
          same events.
        </Para>

        <Para>
          The critical property: <strong>A and B are completely decoupled in
          time.</strong> B can be down for 6 hours while retained events accumulate.
          Recovery depends on retention, capacity, offsets and replay-safe effects.
          B never knew A was the source. A never knew B existed. New services
          can start consuming from the same event log with zero changes to the
          producer.
        </Para>

        <HighlightBox>
          <Para>
            <strong>Illustrative delivery-platform example:</strong> When a customer
            places an order, the order service produces one event:
            <code>order.placed</code>. From that single event, independently
            and simultaneously: the notification service sends a push notification,
            the restaurant service alerts the restaurant, the delivery service
            assigns a rider, the inventory service deducts stock, the analytics
            service updates real-time dashboards, the fraud service checks for
            suspicious patterns, and the loyalty service credits points. None
            of these services called the order service. The order service called
            none of them. They all just read from the same log.
          </Para>
        </HighlightBox>

        <Table
          headers={['', 'Request-driven', 'Event-driven']}
          rows={[
            { '0': 'Coupling', '1': 'Tight — caller must know callee', '2': 'Loose — producer knows nothing about consumers' },
            { '0': 'Timing', '1': 'Synchronous — caller blocks waiting for response', '2': 'Asynchronous — producer continues immediately' },
            { '0': 'Failure impact', '1': 'If B is down, A\'s request fails immediately', '2': 'If B is down, events queue up and B processes on recovery' },
            { '0': 'Fan-out', '1': 'A must explicitly call every service that needs the data', '2': 'Any service can subscribe to the same event with zero changes to producer' },
            { '0': 'Audit trail', '1': 'No inherent history — you must build logging separately', '2': 'The event log is the audit trail — replay to reconstruct any state' },
            { '0': 'Use when', '1': 'You need a real-time response — "does this user exist?", "what is the current balance?"', '2': 'You need to notify multiple systems, process work asynchronously, or build a reliable audit trail' },
          ]}
        />

        <Callout type="info">
          Neither model is always correct. Real systems use both. A payment
          service might make a synchronous API call to verify the card charge — it needs to know
          immediately whether payment succeeded before confirming the order.
          But once payment succeeds, it produces an event, and everything
          downstream is asynchronous. The boundary between synchronous and
          asynchronous is a design decision you make consciously, not an
          accident of implementation.
        </Callout>
      </section>

      <Divider />

      {/* ── Part 04 — Topics, Partitions, Producers, Consumers ───────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 04 — Core Mechanics" />
        <SectionTitle>Topics, Partitions, Producers, and Consumers</SectionTitle>

        <Para>
          These four concepts are the physical and logical structure of any
          partitioned-log system. Kafka, AWS Kinesis, Azure Event Hubs, Google
          Pub/Sub and Apache Pulsar offer related concepts, but their APIs,
          ordering, retention and consumer semantics differ.
        </Para>

        <SubTitle>Topics</SubTitle>

        <Para>
          A topic is a named category of events. <code>orders</code> is a topic.
          <code>payments</code> is a topic. <code>inventory_updates</code> is a
          topic. Think of a topic the way you think of a database table — it is a
          logical grouping of related records. Kafka preserves append order within
          each partition, not across the whole topic. Records can later be removed
          by retention, compaction or administrative deletion.
        </Para>

        <Para>
          Topic naming matters in production. The standard convention is
          <code>domain.entity.action</code> or simply <code>domain-entity</code>
          for general topics — for example: <code>freshcart.orders</code>,
          <code>freshcart.payments</code>, <code>freshcart.inventory</code>.
          Bad topic names like <code>data</code>, <code>events</code>, or
          <code>test123</code> create operational nightmares when you have
          400 topics and can't find anything.
        </Para>

        <SubTitle>Partitions — why they exist and what they cost you</SubTitle>

        <Para>
          A topic is divided into partitions. A partition is the physical unit
          of storage and parallelism. This is where the complexity lives.
        </Para>

        <Para>
          Why do partitions exist? Because a single machine can only process data
          so fast. If a topic with 1 million events per second lived on a single
          machine, that machine would be the bottleneck. Partitions allow the topic
          to be spread across many machines. Each partition is an independent,
          ordered log living on a specific broker. The topic with 32 partitions
          spread across 8 brokers means each broker handles 4 partitions, and
          32 consumer threads can read from the topic simultaneously.
        </Para>

        <HighlightBox>
          <Para>
            <strong>The critical trade-off:</strong> Ordering is only guaranteed
            within a single partition. Across partitions, there is no ordering
            guarantee whatsoever. If you need all events for customer C98765 to
            arrive in order — which you almost certainly do — then all of C98765's
            events must go to the same partition every time. This is what the
            partition key controls. Hash(partition_key) mod number_of_partitions
            commonly determines which partition an event lands in. Same-key routing remains
            stable only while the partition count, partitioner and routing contract stay compatible.
          </Para>
        </HighlightBox>

        <Para>
          The consequence: if your partition key is <code>customer_id</code>, then
          one partition gets all events for customers whose hashed ID maps to that
          partition. If 10% of your traffic comes from one customer (unlikely but
          instructive), 10% of your load goes to one partition — a hot partition.
          Hot partitions are a common production problem that stems from poor
          partition key design.
        </Para>

        <CodeBox label="partition key — choosing the right field">
{`# Good partition key: customer_id
# → One stable key maps to the same partition under compatible routing
# → Random IDs can help spread keys, but traffic per key can still be skewed
# → Stateful processing per customer is easy — all data for one customer is in one partition

# Good partition key: store_id (for FreshCart)
# → All events from one store arrive in order
# → 10 stores can still collide or have uneven traffic
# → Aggregations per store can be done locally without shuffling

# Bad partition key: city
# → Austin has 10x the traffic of Tier 2 cities
# → Severe hot partition on the Austin partition
# → Consider a different key or controlled salting, balancing ordering needs

# Bad partition key: event_type
# → 'order.placed' is 100x more frequent than 'order.cancelled'
# → order.placed partition is always hot

# No partition key (round-robin):
# → Distribution depends on the producer's configured partitioner and batching
# → No per-entity ordering across partitions without a stable routing key
#    (example: server metrics, logs where per-server ordering doesn't matter)`}
        </CodeBox>

        <TryThis>
          Look at a topic or queue you have access to (or the FreshCart examples
          in this Part) and identify its partition key. Estimate, even roughly,
          whether that key's real-world value distribution is even or skewed —
          the same question that separates a good partition key choice from a
          hot-partition incident waiting to happen.
        </TryThis>

        <SubTitle>Producers — the contract with the broker</SubTitle>

        <Para>
          A producer is any application that writes events to a topic. An
          order service is a producer. A CDC connector reading your PostgreSQL
          transaction log is a producer. A sensor sending temperature readings
          is a producer. The producer's job is to construct a well-formed event
          and deliver it to the correct topic. That sounds simple. The complexity
          is in the delivery guarantee.
        </Para>

        <Para>
          When a producer sends an event to a broker, three things can happen:
          the broker receives it and acknowledges, the broker receives it but
          acknowledgement is lost in the network, or the broker never receives it.
          In cases 2 and 3, the producer retries. If the broker received the event
          but the acknowledgement was lost, a non-idempotent producer retry can
          cause a duplicate. An idempotent Kafka producer suppresses duplicates
          from supported producer retries within its session, not arbitrary
          application resends. <code>acks</code> controls acknowledgment, while
          retries, idempotence, replication and consumer effects are separate.
        </Para>

        <Table
          headers={[
            'acks setting',
            { label: 'Behaviour', color: '#0078d4' },
            'Durability',
            'Throughput',
          ]}
          rows={[
            {
              '0': 'acks=0',
              '1': 'Producer fires and forgets. Does not wait for any acknowledgement.',
              '2': 'None — event can be lost if broker crashes before writing to disk',
              '3': 'Maximum — no waiting at all',
            },
            {
              '0': 'acks=1',
              '1': 'Wait for the partition leader to acknowledge. Followers may not have the event yet.',
              '2': 'Partial — event survives if leader stays up, lost if leader crashes before replication',
              '3': 'High',
            },
            {
              '0': 'acks=all (or -1)',
              '1': 'Wait for the current in-sync replica set; it may contain only the leader.',
              '2': 'Strongest acknowledgment option; durability also depends on replication and min.insync.replicas.',
              '3': 'Workload-dependent; replication acknowledgments can add latency.',
            },
          ]}
        />

        <Callout type="warning">
          For financial or order events, start with <code>acks=all</code>,
          idempotence and an appropriate replication factor and
          <code>min.insync.replicas</code>, then verify the deployed Kafka/client
          configuration and failure behavior. Acknowledgment alone does not make
          external sink writes exactly once. Benchmark throughput and availability.
        </Callout>

        <SubTitle>Consumers — reading without destroying</SubTitle>

        <Para>
          A consumer reads events from a topic. Reading from a streaming log
          is non-destructive — the event stays in the log after being read.
          This is fundamentally different from a traditional queue, where
          consuming a message removes it. Because the log is immutable and
          retained, multiple completely independent consumers can read the
          same events at different speeds, at different times, and from
          different points in history.
        </Para>

        <Para>
          Venmo's fraud detection service reads from the <code>payments</code>
          topic in real time. Venmo's daily reconciliation job also reads
          from the same <code>payments</code> topic, but in a batch at midnight.
          Venmo's ML feature store reads from it to build training datasets.
          These three consumers are completely independent — each maintains its
          own position in the log and processes at its own pace.
        </Para>
      </section>

      <Divider />

      {/* ── Part 05 — Offsets ────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 05 — Offsets" />
        <SectionTitle>Offsets — The Most Important Number in Streaming</SectionTitle>

        <Para>
          An offset is a sequential integer that uniquely identifies an event
          within a partition. Partition 0 starts at offset 0. The first event
          written gets offset 0. The next gets offset 1. The millionth event
          gets offset 999,999 in this simple uninterrupted example. The broker
          assigns offsets within a partition; retained records need not have
          consecutive visible offsets after compaction, retention or transactions.
        </Para>

        <Para>
          The offset is how a consumer tracks its position. After processing
          the event at offset 441, the consumer commits offset 442 — meaning
          "I have processed everything up to and including 441, next give me
          442." If the consumer crashes and restarts, it fetches its last
          committed offset and resumes from there if the position remains
          available. Retention, compaction, offset expiration and consumer
          configuration affect what happens when it is unavailable.
        </Para>

        <CodeBox label="offset lifecycle — the crash-and-resume scenario">
{`# The offset lifecycle for one consumer reading partition 0:

# Broker partition 0 state:
# offset 0: {"event_type": "order.placed", "order_id": "ORD-001", ...}
# offset 1: {"event_type": "order.placed", "order_id": "ORD-002", ...}
# offset 2: {"event_type": "payment.completed", ...}
# offset 3: {"event_type": "order.placed", "order_id": "ORD-003", ...}
# ...
# offset 441: {"event_type": "order.placed", "order_id": "ORD-442", ...}

# Consumer reads offset 441, processes it (sends to DB, updates cache, etc.)
# Consumer COMMITS offset 442 to the broker

# COMMITTED OFFSET = 442
# This means: "I have processed everything through offset 441"

# Consumer crashes here.
# Consumer restarts.
# Consumer asks broker: "What is my committed offset?"
# Broker says: 442
# Consumer resumes at 442 if the offset is retained and the commit was correct.
# Availability and exactly-once sink effects require separate checks.`}
        </CodeBox>
        <CodeBox label="offset lifecycle — the three offsets and how lag is calculated">
{`# ─── Three offsets to know ───────────────────────────────────────────────────

# LOG-END OFFSET — the offset of the NEXT event that will be written
# (the last written event is log-end-offset minus 1)
# If the last event written is at offset 999, log-end-offset = 1000

# COMMITTED OFFSET — the offset the consumer has told the broker it has processed
# This is what survives crashes

# CURRENT OFFSET — the offset the consumer is currently reading
# May be ahead of committed offset if batch processing before committing

# LAG = LOG-END OFFSET − COMMITTED OFFSET
# A consumer with lag 0 has committed through the measured end position.
# Lag 500,000 is an offset distance, not necessarily 500k visible records.
# A single lag value is not a trend: compare over time and monitor event age.
# LAG IS THE KEY OPERATIONAL METRIC for streaming consumers`}
        </CodeBox>

        <SubTitle>Why replay is powerful</SubTitle>

        <Para>
          A consumer can replay available offsets, but time- and size-based
          retention and compaction can remove records. Check the actual topic
          policy and earliest available offset; use an archive when needed.
        </Para>

        <Para>
          Shopify builds a new real-time recommendation service in March 2026.
          They want to seed it with 90 days of event history. They point the
          consumer to a retained position from January 1st, if available.
          The replay needs compatible schemas, relevant historical reference
          data, capacity and a safe destination; unavailable events need an archive.
        </Para>

        <Para>
          Replay is also how you recover from bugs. Your consumer had a bug
          in February that corrupted data for 3 hours. You fix the bug, reset
          the consumer's offset to before the bug window, and replay those
          3 hours of retained events. Replay alone does not undo bad effects:
          rebuild or reconcile the affected destination, make replay safe and
          verify corrections before publishing.
        </Para>
        <SubTitle>Retention versus compaction — two different replay promises</SubTitle>
        <Para>
          Time or size retention removes old segments and limits how far a
          partition can be replayed. It is not the same as compaction. A
          delete-policy topic can fall back to the earliest retained position;
          a compacted topic preserves at least the latest available value for
          retained keys while removing earlier duplicate key/value records. Kafka
          can still retain the head of the log and keep offsets as logical
          positions even when a compacted tail has no record at every offset.
        </Para>
        <CodeBox label="choose replay coverage before choosing retention">
{`DELETE RETENTION:
  Old segments become unavailable after time/size policy.
  Replay is possible only for retained offsets and source archives.
  An archive or snapshot is required for reconstruction beyond the log horizon.

COMPACTED STATE TOPIC:
  A tombstone (null value) expresses a key removal for the compaction policy.
  The latest retained value per key may support state rehydration.
  It does not provide every historical event or every correction sequence.

REPLAY ACCEPTANCE:
  1. Record earliest available offset for every partition.
  2. Verify topic cleanup policy and compaction lag.
  3. Rebuild in an isolated destination.
  4. Compare source coverage, key/value outcomes and exact totals.
  5. Approve cutover only after the archive/source and sink are reconciled.
  6. Retain rollback evidence; replay does not undo external effects.`}
        </CodeBox>
        <Callout type="warning">
          A log offset that has been compacted away can remain a valid seek
          position and resolve to the next available record. Do not assume every
          offset has a record or that an empty gap means no changes occurred.
          Test the exact broker version and topic configuration.
        </Callout>
      </section>

      <Divider />

      {/* ── Part 06 — Consumer Groups ────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 06 — Consumer Groups" />
        <SectionTitle>Consumer Groups — Parallelism, Partition Assignment, and Rebalancing</SectionTitle>

        <Para>
          A consumer group is a set of consumers that collectively read a topic
          together, each reading a subset of the partitions. This is how
          horizontal scaling works in streaming — if one consumer cannot keep
          up with the event rate, you add more consumers to the group and the
          load is spread across them.
        </Para>

        <Para>
          Under group-managed assignment, <strong>each partition has at most
          one assigned consumer in a group</strong>; it may be unassigned during
          a rebalance. Assignment does not ensure ordered completion if the
          application processes records concurrently or an old worker continues
          after losing ownership. Fence stale work and preserve ordering where needed.
        </Para>

        <HighlightBox>
          <Para>
            <strong>Example — FreshCart order processing group:</strong><br />
            Topic: <code>freshcart.orders</code> — 12 partitions<br />
            Consumer group: <code>order-processor</code> — 4 consumer instances
          </Para>
          <Para>
            Assignment: consumer 1 → partitions 0, 1, 2 | consumer 2 → partitions
            3, 4, 5 | consumer 3 → partitions 6, 7, 8 | consumer 4 → partitions
            9, 10, 11. Each consumer owns 3 partitions in this example.
            Throughput depends on partition skew, processing and sink capacity;
            four consumers do not guarantee a fourfold increase.
          </Para>
          <Para>
            Now add a 5th consumer: broker detects new consumer in the group and
            triggers a <strong>rebalance</strong>. Partitions are redistributed.
            Eager rebalancing can pause all assignments; cooperative or newer
            group protocols may move only affected partitions. Behavior and
            pauses depend on the protocol, client and assignor.
          </Para>
        </HighlightBox>

        <CodeBox label="consumer group — key rules and limits">
{`# Rule 1: partitions are the ceiling on parallelism
# Topic has 12 partitions → max useful consumers in one group = 12
# If you add a 13th consumer, it gets assigned 0 partitions and sits idle
# To increase parallelism beyond 12, you must increase partition count first
# (increasing partition count can remap hashed keys and disrupt relative ordering)

# Rule 2: different groups = completely independent reads
# Group "order-processor" reads freshcart.orders for processing
# Group "order-analytics" ALSO reads freshcart.orders for analytics
# They have completely separate committed offsets
# Neither group affects the other — they are invisible to each other

# Group "order-processor" at offset 10,000
# Group "order-analytics" at offset 500     ← it's slow, doesn't matter
# Neither knows the other exists

# Rule 3: consumer group offset lives in the broker (in Kafka: __consumer_offsets topic)
# Kafka-managed group offsets live in the broker; applications and frameworks
# can instead maintain their own checkpoints and state.

# Rule 4: unassigned partitions during rebalance
# Eager rebalancing may pause the whole group; cooperative protocols can
# revoke only affected assignments. Measure actual pauses and test callbacks.
# Commit only completed work, stop revoked workers and account for replay.`}
        </CodeBox>

        <SubTitle>When the number of consumers equals the number of partitions</SubTitle>

        <Para>
          One consumer per partition is the maximum assignment parallelism for
          one topic in a group, but it does not eliminate hot keys and may waste
          resources for a light workload. One consumer can own multiple
          partitions. Size partitions and consumers from measured load, resource
          limits and ordering requirements.
        </Para>
        <SubTitle>Rebalance recovery is an application protocol, not only a broker event</SubTitle>
        <Para>
          A group member can lose an assignment before it finishes processing
          or committing work for that partition. Eager and cooperative/classic
          rebalances differ; Kafka 4.0 introduced a server-coordinated next
          generation protocol with incremental assignment and a migration path.
          The deployed Kafka and client versions determine which protocol is
          active. Test joins, departures, crash callbacks and duplicate/late
          work instead of assuming every rebalance pauses the whole group.
        </Para>
        <CodeBox label="rebalance-safe consumer invariants">
{`BEFORE LOSS:
  Stop assigning work for the revoked partition.
  Drain or fence work that could write after loss.
  Commit only offsets whose required effects are durable.

DURING REASSIGNMENT:
  A new owner may replay records after an uncommitted boundary.
  Sink effects need stable IDs or a committed transaction boundary.
  Do not run a second worker's non-idempotent effect on the same partition.

AFTER ASSIGNMENT:
  Resume at the committed position only if it is still available.
  Verify source retention and the earliest available offset.
  Reconcile in-flight effects; do not infer success from callback completion.

DEPLOYMENT CHECK:
  Pin broker and client versions.
  Test eager/cooperative or classic/consumer protocol behavior.
  Measure pause time and duplicate-effect risk before changing assignment.`}
        </CodeBox>
      </section>

      <Divider />

      {/* ── Part 07 — Delivery Semantics ─────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 07 — Delivery Semantics" />
        <SectionTitle>Delivery Semantics — At-Most-Once, At-Least-Once, Exactly-Once</SectionTitle>

        <Para>
          This is the most important concept in streaming for production systems.
          Every streaming pipeline makes a delivery guarantee — even if you haven't
          thought about it, you've made a choice by default. Understanding these
          three semantics is the difference between a pipeline that looks correct
          in development and one that is actually correct in production.
        </Para>

        <SubTitle>At-most-once — fire and forget</SubTitle>

        <Para>
          The consumer reads an event and immediately commits the offset, before
          processing the event. If the consumer crashes after committing but before
          finishing processing, the event is never processed. When it restarts, it
          picks up at the committed offset — which is already past the event it was
          processing. That event is silently skipped.
        </Para>

        <Para>
          Result: this strategy risks skipping work on failure. It does not by
          itself eliminate duplicate events already present in the source.
        </Para>

        <Para>
          When to use: application logs, metrics, telemetry — where dropping
          1 in 10,000 events is acceptable and processing every event twice
          would cause bigger problems (double-counting metrics, for example).
        </Para>

        <SubTitle>At-least-once — retry until confirmed</SubTitle>

        <Para>
          The consumer reads an event, processes it, and only then commits the
          offset. If the consumer crashes after processing but before committing,
          it restarts and processes the same event again. The event is processed
          at least once, possibly more than once.
        </Para>

        <Para>
          Result: under the required retention, retry and recovery assumptions,
          an available event is retried until processed, possibly more than once.
          Expired records, bad commits or poison events can still cause loss.
          The implication: your processing logic should be
          <strong>idempotent</strong> — applying the same event twice must
          produce the same result as applying it once.
        </Para>

        <CodeBox label="idempotent processing — the at-least-once solution">
{`# A blind increment is NOT idempotent: a replay adds the amount twice.
# SQLite demonstration: create processed_events(event_id TEXT PRIMARY KEY)
# and daily_revenue(day TEXT PRIMARY KEY, total_cents INTEGER NOT NULL).
# Use a dedicated connection with no active transaction.
def process_order(conn, event):
    conn.execute("BEGIN IMMEDIATE")
    with conn:
        claimed = conn.execute(
            "INSERT INTO processed_events(event_id) VALUES (?) "
            "ON CONFLICT(event_id) DO NOTHING",
            (event["event_id"],),
        ).rowcount
        if claimed:
            conn.execute(
                "INSERT INTO daily_revenue(day, total_cents) VALUES (?, ?) "
                "ON CONFLICT(day) DO UPDATE SET "
                "total_cents = total_cents + excluded.total_cents",
                (event["date"], event["total_cents"]),
            )
# The unique claim and increment commit or roll back together. The broker
# offset must not be committed until this transaction succeeds. A replay after
# commit finds the same event_id and does not increment a second time.
# Check-then-act outside a transaction races: two workers can both see no row.
# External effects need their own idempotency or a transactional outbox.
# Validate payloads, key reuse and correction/version policies in production.`}
        </CodeBox>

        <SubTitle>Exactly-once — the holy grail with asterisks</SubTitle>

        <Para>
          Exactly-once typically describes the committed effect within a
          specified boundary, not a promise that code executes only once.
          Retries can execute work again after crashes and network failures.
        </Para>

        <Para>
          Kafka transactions can atomically commit Kafka output records and
          consumed offsets; Kafka Streams must be configured for exactly-once
          processing and downstream consumers must use the appropriate isolation.
          PostgreSQL, Redis and S3 are outside that Kafka transaction. Coordinating
          an atomic commit across different systems needs an appropriate protocol;
          alternatively, use idempotent effects, an outbox and reconciliation,
          while being clear that they do not form one cross-system atomic commit.
        </Para>

        <Para>
          In practice, most production systems use <strong>at-least-once delivery
          with idempotent consumers</strong>. This is effectively exactly-once
          effects for a defined operation when the deduplication claim and
          effect are atomic and retained for the replay horizon. It does not
          automatically coordinate every external system or guarantee completeness.
        </Para>

        <HighlightBox>
          <Para>
            <strong>Practical rule:</strong> Design for at-least-once delivery.
            Make every consumer idempotent. Test duplicate handling explicitly.
            Define exactly which effect is deduplicated and for how long.
            Kafka transactions can atomically coordinate Kafka output and
            offsets when correctly configured; external effects need their own
            transactional or idempotency design and reconciliation.
          </Para>
        </HighlightBox>

        <SubTitle>Kafka transactions and external sinks are different boundaries</SubTitle>
        <Para>
          An idempotent Kafka producer deduplicates supported retry sequences
          within a producer session. A transactional producer can atomically
          fence old producer generations and commit a set of Kafka records. Kafka
          transactions can also coordinate consumed offsets and output records
          for read-process-write applications. They do not atomically include
          an email API, object-store job, Redis update or relational database
          write unless that external system participates in the same protocol.
        </Para>
        <Table
          headers={['Boundary', 'What can be atomic', 'Replay challenge', 'Required verification']}
          rows={[
            { '0': 'Producer session', '1': 'Supported retries for records from one idempotent producer session', '2': 'Application resends or a new producer session', '3': 'Sequence/retry behavior and broker record uniqueness' },
            { '0': 'Kafka read-process-write', '1': 'Consumed offsets plus Kafka output records in a transaction', '2': 'External callback or sink may happen separately', '3': 'Read-committed consumers and transaction isolation' },
            { '0': 'Database effect', '1': 'Event claim and database write in one transaction when available', '2': 'Kafka offset and database commit are separate unless coordinated', '3': 'Unique claim/constraint, offset policy and crash injection' },
            { '0': 'External API/object storage', '1': 'The effect in that service after its own protocol succeeds', '2': 'Timeouts, unknown success and provider retries', '3': 'Receiver idempotency key, status query and reconciliation' },
          ]}
        />
        <Callout type="warning">
          A payment or shipment consumer must define the exact deduplication key.
          A payment ID can represent more than one legitimate event or business
          action. Use the event ID or an explicit effect key, a durable unique
          claim, and reconciliation against an authoritative system.
        </Callout>

        <TryThis>
          Find a consumer function in a codebase you have access to and ask:
          if this ran twice on the same event (same event_id, same payload),
          would the result be identical to running it once? If you're not sure,
          that's the exact gap the two idempotent-processing patterns above
          are meant to close.
        </TryThis>
      </section>

      <Divider />

      {/* ── Part 08 — Time ───────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 08 — Time" />
        <SectionTitle>Time in Streaming — Three Clocks, Watermarks, and Late Data</SectionTitle>

        <Para>
          Time is the most subtle and most frequently misunderstood concept
          in streaming. There are three different notions of time in a streaming
          system, and confusing them is the source of incorrect analytics,
          silent data loss, and aggregation bugs that are very hard to debug.
        </Para>

        <Table
          headers={[
            'Time type',
            { label: 'Definition', color: '#7b61ff' },
            'Example',
            'Use for',
          ]}
          rows={[
            {
              '0': 'Event time',
              '1': 'When the thing happened in the real world, recorded in the event payload',
              '2': 'Customer placed the order at 14:23:11 — this is in event_time field',
              '3': 'Business analytics, aggregations that must reflect real-world timing',
            },
            {
              '0': 'Ingestion time',
              '1': 'When the event was written to the broker',
              '2': 'Event arrived at Kafka at 14:23:14 (3 seconds after it happened)',
              '3': 'Debugging pipeline latency — difference from event time shows end-to-end lag',
            },
            {
              '0': 'Processing time',
              '1': 'When the consumer reads and processes the event',
              '2': 'Consumer processed the event at 14:23:19 (8 seconds after it happened)',
              '3': 'Pipeline performance monitoring, SLA tracking',
            },
          ]}
        />

        <Para>
          The gap between event time and processing time is the end-to-end
          latency from event occurrence to processing, subject to clock accuracy.
          It is not necessarily event-to-visible latency, which also includes
          the sink and serving path. Healthy targets depend on the business SLA.
        </Para>

        <SubTitle>The late data problem</SubTitle>

        <Para>
          Mobile apps buffer events when offline. A Shopify customer in a
          low-connectivity area places an order at 11:58 PM. The app can't
          reach the network. The order is stored locally. At 12:03 AM the
          connection recovers and the app sends the event. The event has an
          event time of 11:58 PM but arrives at your streaming system at
          12:03 AM — 5 minutes late.
        </Para>

        <Para>
          Your hourly aggregation job computed the 11 PM–midnight window and
          emitted results at 12:01 AM. That late-arriving order at 11:58 PM
          arrives at 12:03 AM — after the window closed. What do you do?
          Do you discard it? Recompute the window? Update the result? This
          is the late data problem and it has no perfect solution — only
          trade-offs.
        </Para>

        <SubTitle>Watermarks — how streaming systems handle late data</SubTitle>

        <Para>
          A watermark is a declaration that says: "I believe all events with
          event time before T have now arrived. I am safe to close any
          window ending before T." A watermark is an estimate, not a
          guarantee. Events can still arrive after the watermark.
        </Para>

        <Para>
          The watermark advances according to an engine-specific event-time policy;
          wall-clock time alone need not advance it if input stops. Watermarks, output triggers
          and allowed-lateness/state-retention policies are related but distinct. Check whether
          late records update results, enter a side output or are excluded after cleanup.
          Longer retention costs state and may improve completeness, but does not prove
          that all source events have arrived.
        </Para>

        <Callout type="tip">
          For a report defined by when orders were placed, use the appropriate
          event time, not when the pipeline processed them. A report explicitly
          defined by processing activity may use processing time. Validate time
          zones, timestamp quality and the business definition of each metric.
        </Callout>
      </section>

      <Divider />

      {/* ── Part 09 — Ordering ───────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 09 — Ordering" />
        <SectionTitle>Ordering Guarantees — Why Global Order Is Impossible and What You Can Have Instead</SectionTitle>

        <Para>
          "Are events processed in order?" is one of the first questions asked
          about streaming systems. The honest answer has three parts, and each
          part matters.
        </Para>

        <Para>
          <strong>Within a partition: append order.</strong> Kafka returns
          available records in partition offset order. Retries, seeking, concurrent
          work and rebalances can replay or reorder completed effects. Same-key
          routing does not prove that producers appended in business-event order.
        </Para>

        <Para>
          <strong>Across partitions: no ordering guarantee whatsoever.</strong>
          An event written to partition 3 at 14:23:11 may be processed after
          an event written to partition 7 at 14:23:15 — or before, depending on
          which consumer is faster, which network hop was slower, and which
          partition had more lag. If your processing requires knowing that
          "order placed" always comes before "order shipped" for the same
          order, you must ensure both events go to the same partition.
        </Para>

        <Para>
          <strong>A global order has a coordination cost.</strong> A partitioned
          topic does not provide one total order across its partitions. A single
          partition provides an append order for that partition but limits parallel
          writes; an external sequencer or consensus protocol can impose a broader
          order with latency, availability, and capacity trade-offs. Benchmark the
          actual workload instead of declaring global ordering impossible.
        </Para>

        <SubTitle>Designing around ordering constraints</SubTitle>

        <CodeBox label="ordering — practical patterns">
{`# Pattern 1: Same entity → same partition (the standard approach)
# Use entity ID as partition key
# All events for order ORD-001 go to partition hash("ORD-001") % 32
# Preserve sequential completion or use versions/fencing in the consumer.

event = {
    "partition_key": order_id,   # Producer must set actual Kafka key consistently
    "event_type": "order.status_updated",
    "data": { "order_id": order_id, "new_status": "shipped" }
}

# Pattern 2: Sequence numbers for explicit ordering
# Include a monotonically increasing sequence in the event
# Consumer detects gaps and can buffer or alert
event = {
    "partition_key": customer_id,
    "sequence": 4,   # Customer C98765's 4th event
    "event_type": "customer.session.action",
}
# If consumer receives sequence 5 before sequence 4, it knows something is out of order

# Pattern 3: Accept out-of-order, use event time for ordering in the consumer
# Sort events by event_time within the processing window
# Works when "close enough" ordering is acceptable and exact ingestion order is not
# Common in analytics pipelines that aggregate over windows

# What NOT to do: rely on processing time for ordering
# "Process events in the order they arrive at my consumer"
# → fails when consumers fall behind and replay — replay order != original order
# → fails during rebalancing — different partitions resume at different speeds
# → fails when events arrive from multiple geographic producers`}
        </CodeBox>

        <TryThis>
          Take an entity you'd stream events about (an order, a user session,
          a shipment) and decide what its partition key should be, using
          Pattern 1 above. Then name one other event type for the same entity
          that must land in the same partition to preserve relative ordering —
          this is the exercise that catches "order.placed and order.cancelled
          ended up on different partitions" bugs before they ship.
        </TryThis>
      </section>

      <Divider />

      {/* ── Part 10 — Event-Driven Architecture Patterns ─────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 10 — EDA Patterns" />
        <SectionTitle>Three Event-Driven Architecture Patterns You Will See at Work</SectionTitle>

        <Para>
          Event-driven architecture is not one thing. There are three distinct
          patterns, each with different semantics, different trade-offs, and
          different use cases. Martin Fowler discusses related patterns. Every senior data
          engineer should be able to identify which pattern is in use and why.
        </Para>

        <SubTitle>Pattern 1 — Event Notification</SubTitle>

        <Para>
          The producer publishes a lightweight notification that something
          happened, containing minimal data. Consumers receive the notification
          and call back to the source system to get the full details they need.
        </Para>

        <CodeBox label="event notification — thin event, fat callback">
{`# Producer publishes a thin notification
{
    "event_type": "payment.completed",
    "payment_id": "PAY-2026-004421",
    "event_time": "2026-03-20T14:23:11Z"
    # No payment details — just the notification
}

# Consumer receives this, then calls back to the payment service:
# GET /payments/PAY-2026-004421
# → returns full payment details including amount, method, parties, etc.

# Advantage: events are tiny — low broker storage, fast transmission
# Advantage: callback can fetch newer data, subject to caching and consistency
# Disadvantage: creates tight coupling through the callback
# Disadvantage: if the payment service is down, consumers can't process the notification
# Use when: consumers need very different subsets of data, source system is authoritative`}
        </CodeBox>

        <SubTitle>Pattern 2 — Event-Carried State Transfer</SubTitle>

        <Para>
          The producer publishes a fat event containing all the data that
          consumers might need. Consumers are fully self-sufficient — they
          do not need to call back to any other system. This is the most
          common pattern in production streaming systems.
        </Para>

        <CodeBox label="event-carried state transfer — fat event, no callback">
{`# Producer publishes a complete event with all relevant data
{
    "event_type": "order.placed",
    "event_id": "evt_01HV8K3M...",
    "event_time": "2026-03-20T14:23:11Z",
    "data": {
        "order_id":        "ORD-2026-887432",
        "customer_id":     "C98765",
        "customer_name":   "Emily Johnson",
        "customer_email":  "emily@example.com",   # included for notification service
        "customer_phone":  "+1 512-555-0142",       # included for SMS service
        "store_id":        "ST007",
        "store_city":      "Austin",             # included for analytics
        "items":           [...],
        "total_cents":     82300,
        "payment_method":  "card",
        "delivery_eta_minutes": 28
    }
}

# Notification service: uses customer_email and customer_phone — no callback needed
# Analytics service: uses store_city and total_cents — no callback needed
# Fraud service: uses customer_id, total_cents, payment_method — no callback needed

# Advantage: complete decoupling — consumers work even if source is down
# Advantage: consumers are fast — no network round-trips
# Disadvantage: events are larger — higher broker storage
# Disadvantage: stale data risk — event carries state at the time of writing
# Use when: multiple consumers need data, decoupling resilience is important`}
        </CodeBox>

        <SubTitle>Pattern 3 — Event Sourcing</SubTitle>

        <Para>
          The event log is not just a communication mechanism — it IS the
          source of truth. Current state can be reconstructed from its retained
          events or a trusted snapshot plus subsequent events. Materialized
          state databases and projections can coexist with the event store.
        </Para>

        <Para>
          An order's current status is not stored in a <code>status</code>
          column in a database. It is derived by replaying: order.placed →
          payment.completed → order.confirmed → fulfillment.started →
          order.shipped → order.delivered. The current status is "delivered"
          because that was the last event.
        </Para>

        <Para>
          This is extremely powerful for audit trails, time travel, and
          rebuilding any projection of state. It is also extremely complex
          operationally. Retain the events or snapshots plus subsequent changes needed for
          the promised reconstruction window, subject to retention/deletion policy.
          Query patterns can be expensive — "what is order ORD-001's
          current status?" requires replaying potentially thousands of events.
          You mitigate this with snapshots (periodic materialised views of
          current state), but the operational overhead is significant.
          Event sourcing is not a default choice — it is a deliberate
          architectural decision for systems where the full history of
          state changes is a core business requirement.
        </Para>
      </section>

      <Divider />

      {/* ── Misconceptions ────────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="myth">
        <SectionTag text="// Misconceptions" />
        <SectionTitle>Five Misconceptions About Streaming</SectionTitle>

        {[
          {
            wrong: '"Streaming is just batch processing run more frequently — every second instead of every hour"',
            right: 'Part 01 opens with exactly this misconception and refutes it directly: batch has a bounded dataset with a start and end, streaming has an unbounded dataset that never ends. This is a difference in data model and processing model, not just frequency.',
          },
          {
            wrong: '"If events are processed in order within a partition, my whole pipeline processes events in order"',
            right: 'A partitioned Kafka topic has append order within each partition, not a total order across the topic. Producers and asynchronous consumers also affect business-order effects. A broader order is possible with coordination and capacity trade-offs.',
          },
          {
            wrong: '"Exactly-once delivery means the broker guarantees each event is delivered exactly one time"',
            right: 'Exactly-once effects are scoped to a defined transactional or idempotent boundary. Kafka transactions can coordinate Kafka records and offsets when correctly configured; external sinks need their own coordination, replay-safety and reconciliation.',
          },
          {
            wrong: '"A consumer reading a message removes it from the stream, same as a queue"',
            right: 'This lesson\'s core definition (Part 01) is that a stream is append-only and non-destructive to read — Part 04\'s consumer section reinforces that multiple completely independent consumers can read the same events at their own pace, none affecting the others, which is impossible with a destructive-read queue.',
          },
          {
            wrong: '"Sorting events by their timestamp gives you the correct real-world order they happened in"',
            right: 'Part 08\'s three-clocks framework shows event time, ingestion time, and processing time are all different, and late-arriving data (a mobile app reconnecting after being offline) can make wall-clock sorting misleading even when using event_time — which is exactly why watermarks exist.',
          },
        ].map((item, i) => (
          <div key={i} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '20px 24px', marginBottom: 16 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--red,#ff4757)', marginBottom: 8, fontFamily: 'var(--font-mono)' }}>✕ &quot;{item.wrong}&quot;</div>
            <div style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.7 }}>{item.right}</div>
          </div>
        ))}
      </section>

      <Divider />

      {/* ── Part 11 — What This Looks Like at Work ───────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="story">
        <SectionTag text="// Part 11 — What This Looks Like at Work" />
        <SectionTitle>What This Looks Like on Day One</SectionTitle>

        <HighlightBox>
          <Para>
            <strong>Illustrative fintech scenario:</strong> Your
            first streaming task is probably debugging a consumer that is
            showing high lag. You check the consumer group lag metric — one
            partition has 2 million events of backlog while the rest are at
            near-zero. You look at the partition key: it is set to
            <code>payment_method</code>. Card payments handle 80% of all
            transactions, so the card partition is overwhelmed while the others
            are idle. The fix is changing the partition key to
            <code>payment_id</code> after evaluating the ordering trade-off and
            actual traffic distribution. Kafka can increase partition counts
            online, but doing so may remap keys and disrupt ordering; plan a
            migration and coordinate consumers. Understanding this requires knowing
            what a partition key does — not just that it exists.
          </Para>
        </HighlightBox>

        <HighlightBox>
          <Para>
            <strong>Illustrative e-commerce scenario:</strong>
            The analytics team is reporting that the revenue figures in the
            real-time dashboard don't match the nightly batch report. You
            investigate and discover the real-time stream is aggregating on
            processing time while the batch job uses event time. Orders placed
            just before midnight are appearing in the wrong day in the
            real-time system. Fix: switch the streaming aggregation to use
            <code>event_time</code> with a threshold based on measured lateness,
            then reconcile data arriving beyond it. Also verify time zones,
            duplicates and the batch source before publishing a correction.
          </Para>
        </HighlightBox>

        <HighlightBox>
          <Para>
            <strong>In a streaming architecture review interview:</strong>
            "Design a real-time order tracking system for 1 million orders per
            day." The interviewer is listening for: topic and partition design
            (what is the partition key and why), delivery semantics (at-least-once
            with idempotent consumers), time handling (event time for SLA
            calculations, processing time for pipeline monitoring), consumer
            group design (how many consumers, what happens during rebalance),
            and late data strategy (mobile apps go offline — how do you handle
            events that arrive 10 minutes late). Every one of these concepts
            is in this lesson.
          </Para>
        </HighlightBox>
      </section>

      <Divider />

      {/* ── Interview Prep ───────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="prep">
        <SectionTag text="// Interview Prep" />
        <SectionTitle>5 Interview Questions — With Complete Answers</SectionTitle>

        {[
          {
            q: 'Q1. Explain the difference between batch and streaming processing beyond just "how often it runs."',
            a: `Batch processes a bounded dataset — it has a defined start and end, you read all of it, process it, write results, and the job is done. Streaming processes an unbounded dataset — events keep arriving indefinitely, and the system must produce results continuously, not after "all the data" has arrived, because it never fully arrives, per Part 01.

Both models can be stateful or stateless. A batch can use checkpoints and bounded snapshots; a stream can restore state and resume retained positions. Recovery also depends on the sink and replay policy.

The data model differs too — batch typically works with tables (point-in-time snapshots), while streaming works with events (immutable facts that something happened). Someone who says "streaming is just batch running every second" hasn't internalized that the entire processing model — not just the frequency — is different.`,
          },
          {
            q: 'Q2. What is a partition key, and how would you choose one for a new topic?',
            a: `A producer typically supplies a record key to its partitioner. A compatible hash-based partitioner maps the same serialized key to the same partition while the partition count and routing contract remain stable. A field in the payload alone does not set the Kafka record key.

The choice matters for ordering and load distribution. Routing one entity to one partition provides a scoped append order, but producers must publish in the intended order and consumers must preserve or enforce effect ordering. Increasing the partition count may remap keys.

For load distribution — the key needs high cardinality and even real-world distribution, or you get a hot partition. A key like customer_id (millions of distinct values) usually distributes well. A key like payment_method (a handful of values, one of which — card — dominates in most markets) creates a hot partition that receives a disproportionate share of traffic no matter how many total partitions exist. I'd check both the ordering requirement and the actual distribution of candidate keys before choosing.`,
          },
          {
            q: 'Q3. What is consumer lag, and what does a growing lag actually tell you?',
            a: `A common committed-offset lag is log-end offset minus committed offset for a partition. It measures offset distance, not necessarily visible record count or event age; compaction, transactions and in-flight work complicate interpretation. Zero means the committed position reached that measured end, not necessarily that every external effect is correct.

Persistent growth suggests consumption or commits are not keeping up, though investigate commit cadence and transactional visibility as well as throughput. Monitor event age, source retention headroom and the downstream freshness SLA. Expired source data needs recovery from an authoritative archive.

Diagnosing growing lag means checking whether the consumer group has fewer instances than partitions (a parallelism ceiling), whether per-event processing time increased, or whether one specific partition is unevenly loaded due to a skewed partition key — the same partition-key distribution question from Q2.`,
          },
          {
            q: 'Q4. Explain at-most-once, at-least-once, and exactly-once delivery, and which one you\'d use for a payments pipeline.',
            a: `Committing before processing risks skipped work after a crash. Committing after successful processing allows replay after a crash; source duplicates, retention and failures still need explicit handling. Stable identifiers and idempotent effects help handle replay.

Exactly-once effects must be scoped to a boundary. Kafka transactions can coordinate Kafka output and consumed offsets when configured correctly, including read-committed consumers. External database, cache and file effects require their own coordination or idempotency and reconciliation.

For payments I would define loss and duplication requirements, retain stable event IDs, atomically claim each event with its database effect, retry safely and reconcile against an authoritative source. A payment ID alone may identify multiple legitimate events; a blind upsert is not a complete cross-system guarantee.`,
          },
          {
            q: 'Q5. What is a watermark, and why can\'t a streaming system just wait until it\'s "sure" it has all the data for a time window before closing it?',
            a: `A watermark estimates event-time progress. It may make a window eligible for output or state cleanup according to the engine and operation, but it does not prove that earlier events have all arrived. Triggers and late-data policies control what happens next.

The reason a system can't simply wait until it's "sure" is that there's no way to be certain — a mobile app can be offline for an unbounded amount of time and then send an event with an old event_time once it reconnects. Waiting indefinitely for perfect completeness means never producing a result at all, which defeats the purpose of a low-latency streaming system.

Watermarks, output triggers and allowed-lateness/state-retention policies are engine-specific and distinct. A threshold is not necessarily a wall-clock timer. Longer retention can increase state and improve completeness; define how late records, corrections and stalled event-time progress are handled.`,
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
            q: 'Treating streaming as "batch but faster" and carrying batch assumptions (bounded data, stateless runs) into a streaming design',
            a: 'Part 01 and this lesson\'s Misconceptions section both open with this exact error. A pipeline designed assuming the dataset eventually "ends" will handle state, checkpointing, and failure recovery incorrectly — those all depend on the dataset being genuinely unbounded.',
          },
          {
            q: 'Choosing a partition key by convenience (whatever field is handy) instead of checking cardinality and distribution',
            a: 'Part 04\'s partition key section and this lesson\'s first TryThis both point at the same failure mode — a low-cardinality or skewed key creates a hot partition that no amount of adding partitions can fix, since the hot key still hashes to one partition either way.',
          },
          {
            q: 'Writing consumer logic that assumes at-most-once delivery ("this will only run once per event") in a system actually configured for at-least-once',
            a: 'A retry after a crash can repeat a successful write when the offset was not committed. Configure the actual client deliberately and make each required effect replay-safe; delivery defaults vary.',
          },
          {
            q: 'Aggregating business metrics (revenue, order counts) on processing time instead of event time',
            a: 'Part 08\'s Callout is explicit that this is one of the most common and least obvious bugs in streaming analytics — a report should reflect when something happened in the real world, not when your pipeline happened to get around to processing it, especially near day/window boundaries.',
          },
          {
            q: 'Assuming events read from different partitions arrive at the consumer in a meaningful combined order',
            a: 'Part 09 states plainly that ordering is guaranteed only within a partition — merging events from multiple partitions by arrival order at the consumer reflects processing-time coincidence, not the real sequence of what happened, per this lesson\'s Misconceptions section.',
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
            error: `One consumer group's lag metric climbs steadily over hours, but adding more consumer instances to the group has no effect on the lag`,
            cause: 'The consumer group already has as many active consumers as the topic has partitions — per Part 06, each partition can only be assigned to one consumer within a group at a time, so instances beyond the partition count sit idle with zero partitions assigned, contributing nothing to throughput.',
            fix: 'Check the ratio of consumer instances to partitions first, before adding more instances. If truly more parallelism is needed, the partition count itself must increase — which is a more disruptive change since it typically requires repartitioning and can affect ordering for hash-based partition keys already in flight.',
          },
          {
            error: `A downstream aggregation shows revenue attributed to the wrong hour — orders placed at 11:58 PM consistently show up in the next day's totals instead of the correct day`,
            cause: 'The aggregation window is built on processing time (when the consumer handled the event) rather than event time (when the order actually happened), per Part 08. A slight pipeline delay pushes an event\'s processing across the midnight boundary even though it should count toward the earlier day.',
            fix: 'Validate the metric definition, source event_time and time zone. Configure the engine\'s event-time, watermark and late-data policies from measured behavior, then reconcile and correct excluded records; a five-minute threshold is not a completeness guarantee.',
          },
          {
            error: `A duplicate row appears in a downstream table for the same order after a consumer pod was restarted (deployment, crash, or autoscaling event)`,
            cause: 'The consumer commits its offset after processing, which is correct at-least-once behavior — but the write to the downstream table is a plain INSERT, not an idempotent upsert. When the consumer reprocesses the last uncommitted event after restart, it inserts a second row for the same order.',
            fix: 'Use an event ID and atomically record the deduplication claim with the database effect, as in Part 07. An order can have multiple legitimate events, so blindly ignoring conflicts on order_id may discard updates. Handle external effects separately and retain claims for the replay horizon.',
          },
          {
            error: `A newly built analytics service, seeded by replaying 90 days of historical events, produces slightly different aggregate numbers than what was reported in production at the time`,
            cause: 'The retained source may be incomplete due to retention or compaction, or the new service\'s processing logic, schema version, or enrichment lookups may differ from the original run.',
            fix: 'This is expected unless the pipeline explicitly point-in-time joins against historical reference data. If exact historical reproduction matters, any lookup tables joined during replay need their own historical versioning (e.g. SCD Type 2) so a replayed event enriches against the reference data as it existed at that event\'s event_time, not the current state.',
          },
          {
            error: `A rebalance in a large consumer group causes a multi-second pause in event processing across the entire group, visible as a lag spike that recovers on its own`,
            cause: 'A join, departure or timeout can trigger reassignment. An eager rebalance may revoke all assignments; cooperative and newer protocols behave differently. Pauses depend on client, assignor, protocol and callbacks.',
            fix: 'Inspect the group protocol, callback timing and poll interval, and measure the impact. Consider a supported cooperative protocol and test migration, revoked-partition shutdown and completed-offset commits before rollout.',
          },
        ].map((item, i) => (
          <div key={i} style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 10, padding: '20px 24px', marginBottom: 16 }}>
            <div style={{
              fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--red,#ff4757)',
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


      <DEWorkshop title="Bound streaming state without hiding late events"
        objective="Connect event-time windows, deduplication state and retention to a documented correction policy."
        prerequisites="Batch versus streaming, event identifiers, partitions, offsets and idempotent writes.">
        <p>A stream processor must remember enough past information to join, aggregate or deduplicate events. Keeping every event ID forever makes state grow without bound; expiring it too early lets old duplicates count again. Set state retention from the actual retry and replay policy.</p>
        <WorkshopCode>{`Example contract
Window: event-time intervals [10:00, 10:05), [10:05, 10:10), ...
Normal output: provisional updates as events arrive
Allowed lateness: documented from observed delays and consumer needs
Late after state cleanup: quarantine or correction job, never silent ambiguity
Duplicate key: event_id, preserved through retries
Replay source: retained log/archive with compatible schema and code version
Sink: upsert window key + output version, not blind append of every update`}</WorkshopCode>
        <p>Distinguish the stream processor's state checkpoint from the broker offset and the sink's committed version. Recovery is correct only when those boundaries cooperate. A Kafka transaction does not automatically include an external database, email service or object store.</p>
        <h3>Practice: restart with a shorter state window</h3>
        <p>The broker retains seven days, but deduplication IDs expire after one hour. You replay yesterday. Will a replay into the live aggregate necessarily produce the same answer?</p>
        <WorkshopAnswer>
          <p>No. IDs may have expired, so yesterday's events can apply their effects again. Rebuild an isolated output from a fixed source range, or use durable keyed/versioned sink logic that absorbs replay. State the publication switch explicitly. Test duplicated events, late updates, restarted processors and partition reassignment.</p>
          <p>Ordering is a scoped guarantee: a log preserves partition append order, not necessarily business-event time. Changing partition counts or routing rules can move a key. Global sequencing is possible with coordination, but it costs throughput and availability.</p>
        </WorkshopAnswer>
        <h3>Practice: acknowledgments are not a complete durability policy</h3>
        <p>A topic has replication factor three, but only its leader is currently
          in sync. A producer uses <code>acks=all</code>. Does that setting alone
          mean two machines acknowledged the write? What changes if the topic
          requires at least two in-sync replicas before an acknowledged write?</p>
        <WorkshopAnswer>
          <p>No. <code>acks=all</code> waits for the current in-sync replica set;
            that set can consist of the leader alone. With
            <code>min.insync.replicas=2</code>, an <code>acks=all</code> write
            fails when the in-sync set is too small instead of acknowledging
            under that condition. This improves the configured durability
            boundary at the cost of write availability during the failure.
            Replication, leader election, producer error handling and source
            reconciliation still matter. Test the exact deployment and version.</p>
        </WorkshopAnswer>
        <h3>Practice: plan a safe historical rebuild</h3>
        <p>A dashboard needs to rebuild a month of order events after a logic
          error. The Kafka topic retains one week, while the platform has a
          separate archive. Name the checks before resetting a live group offset
          or writing replayed data into the existing aggregate.</p>
        <WorkshopAnswer>
          <p>First identify the exact time range, source positions and available
            archive coverage; account for compaction, missing partitions and
            schema evolution. Record the original logic version and identify
            the correct historical versions of enrichment tables. Decide whether
            this is a corrected result or an attempt to reproduce the original
            result, because those can legitimately differ.</p>
          <p>Then rebuild into an isolated destination, deduplicate using stable
            identifiers and validate counts, totals, rejected events and source
            boundaries against an authoritative system. Establish an explicit
            publication or cutover step and a rollback plan. Monitor lag and
            retention headroom during the rebuild, and do not reset the production
            group or repeat external actions without an approved recovery plan.</p>
        </WorkshopAnswer>
        <h3>Practice: a duplicate arrives during a restart</h3>
        <p>A consumer processes payment event E, commits its database transaction,
          then crashes before committing the Kafka offset. After restart the
          event is delivered again. What must be atomic, and what happens if two
          workers both check for E before either writes a deduplication record?</p>
        <WorkshopAnswer>
          <p>The event claim and the database effect must commit in one transaction
            with a unique event ID. The replay finds the existing claim and skips
            the increment. A separate check followed by a write is vulnerable to
            concurrent workers: both can see no claim. The database uniqueness
            constraint and transaction arbitrate the claim; failed transactions
            roll it back with the effect.</p>
          <p>The consumer still needs to commit offsets only after successful
            processing, retain IDs long enough for the replay policy and distinguish
            multiple valid events for one payment. Email, external APIs and object
            storage are outside the database transaction; use an outbox or a
            receiver-side idempotency strategy and reconcile failures.</p>
        </WorkshopAnswer>
        <p>Official references: <a href="https://kafka.apache.org/42/javadoc/org/apache/kafka/clients/producer/KafkaProducer.html">Kafka producer idempotence and transactions</a>, <a href="https://kafka.apache.org/38/javadoc/org/apache/kafka/clients/consumer/KafkaConsumer.html">Kafka consumer offsets and group management</a>, and <a href="https://kafka.apache.org/documentation/#topicconfigs_min.insync.replicas">Kafka topic configuration</a>. Consult the version deployed in your environment.</p>
        <p>Additional official references: <a href="https://kafka.apache.org/documentation/#design_logcompaction">Kafka log compaction</a>, <a href="https://kafka.apache.org/44/operations/consumer-rebalance-protocol/">Kafka next-generation consumer rebalance protocol</a>, <a href="https://nightlies.apache.org/flink/flink-docs-stable/docs/learn-flink/streaming_analytics/">Flink event-time and watermarks</a>, and <a href="https://spark.apache.org/docs/latest/structured-streaming-programming-guide.html">Spark Structured Streaming checkpoints and event-time processing</a>. Match feature names and defaults to the deployed broker, client and engine versions.</p>
        <p>Follow <a href="/learn/apache-kafka/consumer-groups-offsets">Kafka offsets</a> and <a href="/learn/apache-kafka/delivery-semantics">delivery semantics</a> for concrete broker/client behavior.</p>
      </DEWorkshop>

      <KeyTakeaways items={[
        'A stream is an unbounded sequence of records. A durable partitioned log adds scoped ordering and retention-bounded replay; not every streaming source offers those capabilities.',
        'Streaming is not fast batch. Batch has bounded datasets; streaming has unbounded datasets. The processing model, state management, and failure recovery are fundamentally different.',
        'Events can record facts immutably and express corrections as new events. Retention and compaction limit what is available for replay and audit.',
        'A partition supplies append order and assignment parallelism. Stable routing and ordered producer and consumer behavior are needed for per-entity effects; a payload field alone does not set the Kafka record key.',
        'Offsets identify positions within a partition. Replay is bounded by available history. Offset-distance lag does not necessarily equal visible record count or end-to-end event age.',
        'A group-managed partition has at most one assigned consumer, and may be unassigned during reassignment. One consumer can own multiple partitions; extra consumers do not fix a hot key.',
        'Commit-after-processing can replay events. Atomically claim stable event IDs with database effects, preserve claims for the replay horizon, and separately handle external effects and reconciliation.',
        'Event time, ingestion time and processing time describe different clocks. Choose the clock for the metric and configure engine-specific watermark, output and correction policies.',
        'A partitioned topic provides ordering within each partition, not a total order across the topic. Use a stable key for per-entity ordering; a single sequencer or consensus design can provide broader ordering with explicit coordination and capacity trade-offs.',
        'Retention deletion and log compaction are different replay policies. Verify the earliest available offset, tombstones, key history and archive coverage before resetting a live group.',
        'A rebalance can revoke assignments before an effect is committed. Fence stale work and use stable sink IDs or transaction boundaries; resolve replay from the exact broker/client protocol version.',
        'Event notification (thin event + callback), event-carried state transfer (fat event, no callback), and event sourcing (log is the database) are three distinct patterns with different coupling, resilience, and complexity trade-offs.',
      ]} />

    
      {/* ── Next Module CTA ──────────────────────────────────────────────── */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '24px', marginTop: 40 }}>
        <p style={{ fontSize: 10, color: 'var(--muted)', letterSpacing: '.12em', textTransform: 'uppercase', fontFamily: 'var(--font-mono)', fontWeight: 700, margin: '0 0 10px' }}>
          What comes next
        </p>
        <p style={{ fontSize: 15, color: 'var(--text)', lineHeight: 1.85, margin: '0 0 20px' }}>
          Lesson 23 covers message brokers and queues — how messages flow from producer to consumer, durability guarantees, ordering, replayability, and the difference between at-least-once and exactly-once delivery.
        </p>
        <Link href="/learn/data-engineering/message-brokers-queues" style={{ background: '#00e676', color: '#000', padding: '11px 24px', borderRadius: 7, fontWeight: 700, fontSize: 13, textDecoration: 'none', display: 'inline-block' }}>
          Lesson 23 → Message Brokers and Queues — Internal Mechanics
        </Link>
      </div>
    </LearnLayout>
  )
}
