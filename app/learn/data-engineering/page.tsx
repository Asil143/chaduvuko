'use client'

import { useState } from 'react'
import Link from 'next/link'
import { LearnLayout } from '@/components/content/LearnLayout'
import { TrackStats } from '@/components/content/TrackStats'
import { DE_CURRICULUM, DE_EXERCISE_NOTES } from '@/data/de-curriculum'

type PhaseFilter = 'all' | '1' | '2' | '3' | '4' | '5' | '6' | '7'

interface Module {
  num: string
  title: string
  slug: string
  readTime: string
  status: 'live' | 'soon'
  phase: number
  description: string
  topics: string[]
  exerciseNote?: string
  color: string
}

// Derived from the shared DE_CURRICULUM
// so the module list only has one source of truth.
const phaseColors: Record<number, string> = Object.fromEntries(
  DE_CURRICULUM.map(s => [s.id, s.color])
)

const phaseInfo = DE_CURRICULUM.map(s => ({ id: s.id, title: s.title }))

const modules: Module[] = DE_CURRICULUM.flatMap(s => s.modules.map(m => ({
  num: String(m.id).padStart(2, '0'),
  title: m.title,
  slug: m.slug,
  readTime: m.readTime,
  status: m.status,
  phase: s.id,
  description: m.description,
  topics: m.tags,
  exerciseNote: DE_EXERCISE_NOTES[m.slug],
  color: s.color,
})))

export default function DataEngineeringTrack() {
  const [activePhase, setActivePhase] = useState<PhaseFilter>('all')

  const filtered =
    activePhase === 'all'
      ? modules
      : modules.filter((m) => m.phase === parseInt(activePhase))

  const liveModules = modules.filter(m => m.status === 'live')
  const totalTopics  = liveModules.reduce((sum, m) => sum + m.topics.length, 0)
  const totalReadMinutes = liveModules.reduce((sum, m) => sum + Number.parseInt(m.readTime, 10), 0)
  const totalReadTime = `${Math.floor(totalReadMinutes / 60)}h ${totalReadMinutes % 60}m`

  return (
    <LearnLayout
      title="Data Engineering"
      description="A structured Data Engineering course: foundations, core engineering skills, practical pipelines, storage, production systems, and a complete capstone."
      section="Data Engineering"
      readTime="Self-paced"
      updatedAt="December 2026"
    >

      {/* ── Who This Is For ────────────────────────────────────────────── */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: 12,
        marginBottom: 40,
      }}>
        {[
          { icon: '🎓', label: 'New to Data Engineering — no prior DE job experience required' },
          { icon: '🔄', label: 'Non-IT background switching to tech' },
          { icon: '💼', label: 'Anyone preparing for DE interviews' },
          { icon: '📱', label: 'Students who want real depth, not just definitions' },
        ].map((item) => (
          <div key={item.label} style={{
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: 10,
            padding: '14px 16px',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
          }}>
            <span style={{ fontSize: 20 }}>{item.icon}</span>
            <span style={{ fontSize: 13, color: 'var(--text)', lineHeight: 1.5 }}>{item.label}</span>
          </div>
        ))}
      </div>

      <TrackStats
        lessons={liveModules.length}
        phases={phaseInfo.length}
        topics={totalTopics}
      />

      {/* ── Tooling expectations ───────────────────────────────────────── */}
      <div style={{
        background: 'rgba(0,230,118,0.06)',
        border: '1px solid rgba(0,230,118,0.2)',
        borderRadius: 10,
        padding: '16px 20px',
        marginBottom: 40,
        fontSize: 14,
        color: 'var(--text)',
        lineHeight: 1.7,
      }}>
        <strong style={{ color: 'var(--accent)' }}>Know what the examples require.</strong>{' '}
        The lessons discuss cloud and platform tools including Azure, AWS, GCP, Spark, Airflow, Kafka, and Snowflake.
        Cards with an exercise note identify a local model or simulation and what it does not run. Other provider-specific
        examples may require an account, setup, and incur charges; check the lesson before starting an external service.
      </div>

      <p style={{ margin: '-20px 0 32px', color: 'var(--muted)', fontSize: 13, lineHeight: 1.7 }}>
        No prior Data Engineering job experience is required. Lessons 14 and 15 assume Python and SQL basics; if needed, start with the dedicated foundation lessons: <Link href="/learn/data-engineering/python-for-de" style={{ color: 'var(--accent)' }}>Python for Data Engineering</Link> and <Link href="/learn/data-engineering/sql-for-de" style={{ color: 'var(--accent)' }}>SQL for Data Engineers</Link>. The 56 catalog estimates total {totalReadTime}; these are approximate reading estimates, not measured completion times, and do not include workshop practice or environment setup. Lessons use titled parts or sections that can be studied separately.
      </p>

      {/* ── Curriculum heading + phase filter ─────────────────────────── */}
      <div style={{ marginTop: 48, marginBottom: 8 }}>
        <div style={{
          fontSize: 10, fontWeight: 700, letterSpacing: '.12em',
          textTransform: 'uppercase', color: 'var(--muted)',
          fontFamily: 'var(--font-mono)', marginBottom: 10,
        }}>
          {'// Curriculum'}
        </div>

        <div style={{
          display: 'flex', justifyContent: 'space-between',
          alignItems: 'flex-end', flexWrap: 'wrap', gap: 16, marginBottom: 6,
        }}>
          <div>
            <h2 style={{
              fontSize: 'clamp(20px, 2.5vw, 28px)', fontWeight: 900,
              letterSpacing: '-1px', color: 'var(--text)',
              fontFamily: 'var(--font-display)', marginBottom: 6,
            }}>
              Core curriculum: 56 lessons.
            </h2>
            <p style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.7, maxWidth: 520, margin: 0 }}>
              Follow the seven phases for the recommended progression. Each lesson lists workshop prerequisites; revisit or skip ahead when your experience meets them.
            </p>
          </div>

          {/* Phase filter tabs */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {(['all', '1', '2', '3', '4', '5', '6', '7'] as PhaseFilter[]).map((f) => {
              const col = f === 'all' ? 'var(--accent)' : phaseColors[parseInt(f)]
              const isActive = activePhase === f
              return (
                <button
                  key={f}
                  onClick={() => setActivePhase(f)}
                  style={{
                    fontSize: 11, fontWeight: 700, fontFamily: 'var(--font-mono)',
                    letterSpacing: '.08em', textTransform: 'uppercase',
                    padding: '6px 12px', borderRadius: 8, cursor: 'pointer',
                    border: isActive ? `1px solid ${col}` : '1px solid var(--border)',
                    background: isActive ? `${col}18` : 'var(--surface)',
                    color: isActive ? col : 'var(--muted)',
                    transition: 'all 0.15s',
                  }}
                >
                  {f === 'all' ? 'All' : `P${f}`}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* ── Module Cards ───────────────────────────────────────────────── */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 28 }}>
        {filtered.map((mod, idx) => {
          const isLive = mod.status === 'live'
          const href   = isLive ? `/learn/data-engineering/${mod.slug}` : '#'

          return (
            <div key={mod.num}>

              {/* Phase section header — 'all' view only */}
              {activePhase === 'all' && (idx === 0 || filtered[idx - 1].phase !== mod.phase) && (
                <div style={{
                  display: 'flex', alignItems: 'center', gap: 10,
                  padding: idx === 0 ? '16px 0 10px' : '28px 0 10px',
                }}>
                  <div style={{
                    width: 26, height: 26, borderRadius: '50%', flexShrink: 0,
                    background: `${mod.color}18`, border: `1px solid ${mod.color}44`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 11, fontWeight: 900, color: mod.color,
                    fontFamily: 'var(--font-mono)',
                  }}>
                    {mod.phase}
                  </div>
                  <span style={{
                    fontSize: 11, fontWeight: 700, color: mod.color,
                    fontFamily: 'var(--font-mono)', letterSpacing: '.1em',
                    textTransform: 'uppercase',
                  }}>
                    Phase {mod.phase} — {phaseInfo[mod.phase - 1].title}
                  </span>
                </div>
              )}

              {/* Card — exact DSA card structure */}
              <div style={{
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                borderRadius: 12,
                overflow: 'hidden',
                opacity: isLive ? 1 : 0.88,
                transition: 'border-color 0.2s',
              }}>
                {/* Colored top accent bar */}
                <div style={{ height: 3, background: mod.color, opacity: 0.75 }} />

                <div style={{ padding: '20px 24px' }}>
                  <div style={{
                    display: 'flex', alignItems: 'flex-start',
                    justifyContent: 'space-between', gap: 16, flexWrap: 'wrap',
                  }}>

                    {/* Left */}
                    <div style={{ flex: 1, minWidth: 240 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                        <span style={{
                          fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 700,
                          color: mod.color,
                          background: `${mod.color}18`,
                          border: `1px solid ${mod.color}33`,
                          borderRadius: 6, padding: '3px 8px',
                        }}>
                          MODULE {mod.num}
                        </span>
                        {isLive ? (
                          <span style={{
                            fontSize: 10, fontWeight: 700, color: 'var(--green)',
                            background: 'rgba(0,230,118,0.12)',
                            border: '1px solid rgba(0,230,118,0.3)',
                            borderRadius: 20, padding: '2px 10px', letterSpacing: '.08em',
                          }}>
                            ✓ LIVE
                          </span>
                        ) : (
                          <span style={{
                            fontSize: 10, fontWeight: 600, color: 'var(--muted)',
                            background: 'var(--bg2)', border: '1px solid var(--border)',
                            borderRadius: 20, padding: '2px 10px', letterSpacing: '.08em',
                          }}>
                            COMING live
                          </span>
                        )}
                      </div>

                      <h3 style={{
                        fontSize: 17, fontWeight: 800, color: 'var(--text)',
                        fontFamily: 'var(--font-display)', marginBottom: 6,
                        letterSpacing: '-0.4px', lineHeight: 1.3,
                      }}>
                        {mod.title}
                      </h3>

                      <p style={{
                        fontSize: 13, color: 'var(--muted)', lineHeight: 1.65,
                        marginBottom: 14, maxWidth: 560,
                      }}>
                        {mod.description}
                      </p>

                      {/* Topic pills */}
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                        {mod.topics.map((topic) => (
                          <span key={topic} style={{
                            fontSize: 11, color: 'var(--muted)',
                            background: 'var(--bg2)', border: '1px solid var(--border)',
                            borderRadius: 20, padding: '3px 10px',
                            fontFamily: 'var(--font-mono)',
                          }}>
                            {topic}
                          </span>
                        ))}
                      </div>
                      {mod.exerciseNote && (
                        <p style={{ margin: '12px 0 0', fontSize: 12, color: 'var(--muted)', lineHeight: 1.6 }}>
                          <strong style={{ color: mod.color }}>Exercise boundary:</strong> {mod.exerciseNote}
                        </p>
                      )}
                    </div>

                    {/* Right — read time + CTA */}
                    <div style={{
                      display: 'flex', flexDirection: 'column',
                      alignItems: 'flex-end', gap: 12, paddingTop: 4,
                    }}>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{
                          fontSize: 18, fontWeight: 800, color: 'var(--text)',
                          fontFamily: 'var(--font-display)',
                        }}>
                          {mod.readTime}
                        </div>
                        <div style={{ fontSize: 11, color: 'var(--muted)' }}>estimated read time</div>
                      </div>

                      {isLive ? (
                        <Link href={href} style={{
                          display: 'inline-block',
                          background: mod.color,
                          color: '#000',
                          fontSize: 12, fontWeight: 700,
                          borderRadius: 8, padding: '8px 18px',
                          textDecoration: 'none',
                          letterSpacing: '.04em', whiteSpace: 'nowrap',
                        }}>
                          Start →
                        </Link>
                      ) : (
                        <span style={{
                          display: 'inline-block',
                          background: 'var(--bg2)', color: 'var(--muted)',
                          fontSize: 12, fontWeight: 600,
                          borderRadius: 8, padding: '8px 18px',
                          letterSpacing: '.04em', cursor: 'not-allowed',
                          border: '1px solid var(--border)', whiteSpace: 'nowrap',
                        }}>
                          live
                        </span>
                      )}
                    </div>

                  </div>
                </div>
              </div>
              {mod.slug === 'sql-for-de' && (
                <Link href="/learn/foundations/postgresql" style={{
                  display: 'block', marginTop: 10, padding: '16px 20px', textDecoration: 'none',
                  background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10,
                }}>
                  <span style={{ display: 'block', fontSize: 10, fontWeight: 700, color: 'var(--muted)', fontFamily: 'var(--font-mono)', letterSpacing: '.08em', textTransform: 'uppercase' }}>Optional foundation · after SQL</span>
                  <span style={{ display: 'block', marginTop: 4, fontSize: 14, fontWeight: 700, color: 'var(--text)' }}>PostgreSQL</span>
                  <span style={{ display: 'block', marginTop: 4, fontSize: 12, color: 'var(--muted)' }}>Continue with relational database practice and SQL in PostgreSQL.</span>
                </Link>
              )}
            </div>
          )
        })}
      </div>

      {/* ── Bottom CTA ─────────────────────────────────────────────────── */}
      <div style={{
        marginTop: 56,
        background: 'linear-gradient(135deg, rgba(0,230,118,0.06) 0%, rgba(66,133,244,0.06) 100%)',
        border: '1px solid var(--border)',
        borderRadius: 14,
        padding: '36px 32px',
        textAlign: 'center',
      }}>
        <div style={{
          fontSize: 10, fontWeight: 700, letterSpacing: '.12em',
          textTransform: 'uppercase', color: 'var(--green)',
          fontFamily: 'var(--font-mono)', marginBottom: 14,
        }}>
          {'// Ready to start?'}
        </div>
        <h3 style={{
          fontSize: 'clamp(18px, 2.5vw, 26px)', fontWeight: 900,
          color: 'var(--text)', fontFamily: 'var(--font-display)',
          letterSpacing: '-1px', marginBottom: 12,
        }}>
          All 56 lessons are available now.
        </h3>
        <p style={{
          fontSize: 14, color: 'var(--muted)', lineHeight: 1.7,
          maxWidth: 480, margin: '0 auto 24px',
        }}>
          Start with Lesson 01 for the foundations or choose a later phase when its prerequisites fit your experience. The final capstone includes a weighted rubric and submission checklist.
        </p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/learn/data-engineering/data-engineering-capstone" style={{
            display: 'inline-block', background: 'var(--surface)',
            color: 'var(--text)', fontWeight: 600, fontSize: 13,
            borderRadius: 8, padding: '10px 24px', textDecoration: 'none',
            border: '1px solid var(--border)',
          }}>
            Review capstone rubric →
          </Link>
          <Link href="/learn/roadmap" style={{
            display: 'inline-block', background: 'var(--green)',
            color: '#000', fontWeight: 700, fontSize: 13,
            borderRadius: 8, padding: '10px 24px', textDecoration: 'none',
          }}>
            View full roadmap →
          </Link>
          <Link href="/learn/projects" style={{
            display: 'inline-block', background: 'var(--surface)',
            color: 'var(--text)', fontWeight: 600, fontSize: 13,
            borderRadius: 8, padding: '10px 24px', textDecoration: 'none',
            border: '1px solid var(--border)',
          }}>
            Browse projects
          </Link>
        </div>
      </div>

    </LearnLayout>
  )
}
