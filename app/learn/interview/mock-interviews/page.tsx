import type { Metadata } from 'next'
import Link from 'next/link'
import { LearnLayout } from '@/components/content/LearnLayout'
import { sectionTitle } from '@/lib/site-title'

export const metadata: Metadata = {
  title: sectionTitle('Mock Interview Guide — Practise Every Round'),
  description: 'Prepare for technical, system design, project, and behavioral interviews with repeatable practice plans, structured feedback, and a scoring rubric.',
  alternates: { canonical: '/learn/interview/mock-interviews' },
}

export default function MockInterviewGuidePage() {
  return (
    <LearnLayout
      title="Mock Interview Guide — Practise Every Round"
      description="Knowing the answer and saying it well under time pressure are different skills. This guide explains the common interview rounds and gives you a practice routine for each one."
      section="Career prep"
      readTime="25 min"
      updatedAt="December 2026"
      breadcrumbs={[
        { label: 'Career prep', href: '/learn/interview' },
        { label: 'Mock interviews', href: '/learn/interview/mock-interviews' },
      ]}
    >
      <div className="career-guide">
        <section className="career-guide__overview" aria-label="Mock interview practice loop">
          <span className="career-guide__eyebrow">Practice loop</span>
          <p>Prepare for the round, make your reasoning visible, then use specific feedback to choose the next drill.</p>
          <div className="career-guide__overview-grid">
            <div className="career-guide__overview-card"><span>01</span><strong>Simulate</strong><small>Use the role and round as your brief.</small></div>
            <div className="career-guide__overview-card"><span>02</span><strong>Communicate</strong><small>Explain assumptions and decisions.</small></div>
            <div className="career-guide__overview-card"><span>03</span><strong>Review</strong><small>Score observable behaviors.</small></div>
            <div className="career-guide__overview-card"><span>04</span><strong>Repeat</strong><small>Practise the gap, not the script.</small></div>
          </div>
        </section>
      <h2>The usual interview loop</h2>
      <p>Processes vary by company, but most technical hiring uses some mix of these rounds:</p>
      <ol className="career-guide__steps">
        <li><strong>Recruiter screen</strong> — background, motivation, notice period, and expectations.</li>
        <li><strong>Online assessment or take-home</strong> — timed coding or SQL problems, or a small project.</li>
        <li><strong>Technical rounds</strong> — coding, SQL, or domain questions with an engineer.</li>
        <li><strong>System or solution design</strong> — design a service, pipeline, or ML system out loud.</li>
        <li><strong>Project deep dive</strong> — walk through something you built and defend your choices.</li>
        <li><strong>Behavioral / hiring manager</strong> — how you work with people, handle failure, and make decisions.</li>
      </ol>

      <h2>Coding and SQL rounds</h2>
      <ul className="career-guide__checklist">
        <li>Learn the patterns, not individual problems: <Link href="/learn/dsa/interview-patterns">DSA interview patterns</Link> and the <Link href="/learn/sql/interview-questions">top 50 SQL questions</Link>.</li>
        <li>Think out loud. State your approach and its complexity before you write code.</li>
        <li>Start with a simple correct solution, then optimise. Test with an edge case before saying &ldquo;done&rdquo;.</li>
        <li>Practise with a timer: 25–35 minutes per medium problem.</li>
      </ul>
      <p>Use a consistent communication loop rather than rushing to code:</p>
      <ol className="career-guide__steps">
        <li>Restate the problem and ask about constraints, input shape, and expected output.</li>
        <li>Work through a small example and name the edge cases you will test.</li>
        <li>Explain a straightforward approach, then discuss its time and space costs.</li>
        <li>Implement in small steps and narrate decisions that affect correctness.</li>
        <li>Run the example, test a boundary case, and state what you would improve with more time.</li>
      </ol>
      <p>For SQL, explain the grain of each table, join keys, null behavior, and how duplicates or ties are handled. For coding, prefer a correct, readable solution before attempting an optimisation.</p>

      <h2>Design rounds</h2>
      <p>Use the same skeleton every time so you never freeze:</p>
      <ol className="career-guide__steps">
        <li>Clarify requirements and scale (users, data volume, latency).</li>
        <li>Sketch the high-level components and the data flow.</li>
        <li>Go deep on one or two parts: storage, scaling, failure handling.</li>
        <li>Discuss trade-offs, monitoring, and what you would change at 10× scale.</li>
      </ol>
      <p>Practise with the <Link href="/learn/system-design/system-design-interview">system design interview framework</Link>.</p>

      <h2>Project deep dive</h2>
      <p>Prepare a three-minute story for your flagship project:</p>
      <ul className="career-guide__cards">
        <li><strong>Problem</strong> — who had it and why it mattered.</li>
        <li><strong>Architecture</strong> — the components and why you chose them.</li>
        <li><strong>Hardest part</strong> — a real bug or design problem and how you solved it.</li>
        <li><strong>Results</strong> — numbers you can explain.</li>
        <li><strong>Next</strong> — what you would improve with more time.</li>
      </ul>
      <p>Practice follow-up questions too: What alternatives did you consider? What failed first? How did you measure the result? What would break at larger scale? Which part did you personally own? Keep answers anchored to evidence in your repository or work history.</p>

      <h2>Behavioral answers with STAR</h2>
      <p>Structure every story as <strong>Situation, Task, Action, Result</strong>, and spend most of the time on Action — what <em>you</em> did. Prepare five to six stories you can adapt:</p>
      <ul className="career-guide__cards">
        <li>A time something you built failed, and what you changed.</li>
        <li>A disagreement with a teammate or manager and how it was resolved.</li>
        <li>A time you learned a new tool or topic quickly.</li>
        <li>A time you improved something nobody asked you to.</li>
        <li>A tight deadline and how you prioritised.</li>
        <li>Why this role and this company — specific, not generic.</li>
      </ul>
      <p>For experienced candidates, add the <strong>Learning</strong> step after Result: what changed in your approach the next time. Keep context concise, make your own actions explicit, and do not claim a team result as an individual achievement. If a result was qualitative, describe the observable change instead of inventing a metric.</p>

      <h2>Score the practice, then repeat</h2>
      <p>Have the interviewer score each area from 1 to 4, with one example from the session to support the rating:</p>
      <ul className="career-guide__cards">
        <li><strong>1 — Not yet demonstrated:</strong> the answer is incomplete, incorrect, or difficult to follow even with prompts.</li>
        <li><strong>2 — Developing:</strong> some sound reasoning is present, but important assumptions, tests, or explanations are missing.</li>
        <li><strong>3 — Ready for the level:</strong> the response is correct and structured, addresses the main constraints, and communicates trade-offs clearly.</li>
        <li><strong>4 — Strong evidence:</strong> the response is accurate, well-prioritised, considers failure cases, and adapts well to follow-up questions.</li>
      </ul>
      <p>Score the dimensions that fit the round: correctness, problem decomposition, communication, trade-off reasoning, testing, role-specific depth, and response to hints. Do not treat the number as a hiring prediction; use it to identify the next practice target.</p>
      <ol className="career-guide__steps">
        <li>Write down one thing to keep doing and one specific behavior to change.</li>
        <li>Turn the gap into a short drill, such as explaining a query plan or testing boundary cases aloud.</li>
        <li>Repeat a comparable question after practising; avoid memorising the exact previous answer.</li>
        <li>Track the same dimension across sessions to see whether the behavior is becoming consistent.</li>
      </ol>

      <h2>How to run a mock interview</h2>
      <ul className="career-guide__cards">
        <li><strong>Find a partner</strong> — a classmate, colleague, or study group. Take turns as interviewer and candidate.</li>
        <li><strong>Simulate the real thing</strong> — camera on, timer running, no notes.</li>
        <li><strong>Record yourself</strong> — watching the playback shows filler words and unclear explanations fast.</li>
        <li><strong>Score each round</strong> — problem solving, communication, correctness, and how you handled hints.</li>
        <li><strong>Practise solo</strong> — answer a question out loud from any interview prep lesson, then compare with the written answer.</li>
      </ul>
      <p>Give the interviewer a role description, the round type, a time limit, and the scoring dimensions before starting. Ask them to hold back hints until you request one, then record what kind of hint changed your approach. If recording, get the other person&apos;s agreement and store or delete it deliberately.</p>

      <h2>A practical two-week practice cycle</h2>
      <ul className="career-guide__cards">
        <li><strong>Days 1–2:</strong> choose the target role, identify likely rounds, and baseline one technical and one behavioral answer.</li>
        <li><strong>Days 3–5:</strong> practise short focused drills for the weakest skill; explain solutions aloud and write down recurring mistakes.</li>
        <li><strong>Days 6–8:</strong> complete one timed technical mock and one project deep dive with a partner or study group.</li>
        <li><strong>Days 9–11:</strong> practise the feedback items and prepare role-specific questions for the interviewer.</li>
        <li><strong>Days 12–14:</strong> run a realistic mixed-round mock, review the evidence, and set the next cycle based on remaining gaps.</li>
      </ul>
      <p>Adjust the cadence to your schedule and interview date. Consistent, reviewed practice is more useful than doing many mocks without a feedback loop.</p>

      <h2>On the day</h2>
      <ul className="career-guide__checklist">
        <li>Test your camera, microphone, and coding environment the day before.</li>
        <li>Ask clarifying questions before solving — it is expected, not a weakness.</li>
        <li>If you are stuck, say what you are thinking. Interviewers can only help if they can follow you.</li>
        <li>Prepare two or three thoughtful questions for the end of each round.</li>
      </ul>

      <h2>Next steps</h2>
      <p>
        Pick your role on the <Link href="/learn/interview">career prep hub</Link> to find its interview lessons, then read the{' '}
        <Link href="/learn/interview/job-search">job search and offers guide</Link>.
      </p>
      </div>
    </LearnLayout>
  )
}
