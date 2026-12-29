import type { Metadata } from 'next'
import Link from 'next/link'
import { LearnLayout } from '@/components/content/LearnLayout'
import { sectionTitle } from '@/lib/site-title'

export const metadata: Metadata = {
  title: sectionTitle('Portfolio and Projects Guide — Prove You Can Do the Job'),
  description: 'Choose and deliver role-relevant portfolio projects with a production-minded quality bar, clear technical evidence, reproducible demos, and a reviewer-ready README.',
  alternates: { canonical: '/learn/interview/portfolio' },
}

export default function PortfolioGuidePage() {
  return (
    <LearnLayout
      title="Portfolio and Projects Guide — Prove You Can Do the Job"
      description="Certificates show study; projects provide implementation evidence. This guide covers which projects to build for your target role and how to make their purpose and quality easy to review."
      section="Career prep"
      readTime="23 min"
      updatedAt="December 2026"
      breadcrumbs={[
        { label: 'Career prep', href: '/learn/interview' },
        { label: 'Portfolio', href: '/learn/interview/portfolio' },
      ]}
    >
      <div className="career-guide">
        <section className="career-guide__overview" aria-label="Portfolio project approach">
          <span className="career-guide__eyebrow">Build proof, not a gallery</span>
          <p>Choose projects that demonstrate the work, explain the decisions, and let another person verify the result.</p>
          <div className="career-guide__overview-grid">
            <div className="career-guide__overview-card"><span>01</span><strong>Scope it</strong><small>Pick one real problem and a clear outcome.</small></div>
            <div className="career-guide__overview-card"><span>02</span><strong>Engineer it</strong><small>Test, document, and handle failure.</small></div>
            <div className="career-guide__overview-card"><span>03</span><strong>Prove it</strong><small>Show repeatable evidence, not claims.</small></div>
            <div className="career-guide__overview-card"><span>04</span><strong>Present it</strong><small>Make the repository easy to review.</small></div>
          </div>
        </section>
      <h2>Two or three strong projects beat ten tutorials</h2>
      <p>
        Hiring teams have limited time to review portfolios. A small number of complete, well-explained projects that look like real work
        is usually more useful than a long list of tutorial clones. Aim for:
      </p>
      <ul className="career-guide__cards">
        <li><strong>One flagship project</strong> — end to end, deployed or runnable, close to the job you want. Your career path capstone is designed for this.</li>
        <li><strong>One or two supporting projects</strong> — each showing a different skill (for example streaming, evaluation, infrastructure as code, or a polished UI).</li>
      </ul>

      <h2>What to build for your role</h2>
      <ul className="career-guide__cards">
        <li><strong>AI / Generative AI engineer</strong> — a RAG assistant with citations and an evaluation set; a tool-using agent with human approval. See the <Link href="/learn/generative-ai/genai-capstone-rag-assistant">RAG capstone</Link> and <Link href="/learn/agentic-ai/agent-capstone-support-agent">agent capstone</Link>.</li>
        <li><strong>Data engineer</strong> — a batch plus streaming pipeline with orchestration, data quality checks, and a dashboard. See the <Link href="/learn/data-engineering/data-engineering-capstone">data engineering capstone</Link>.</li>
        <li><strong>Data analyst / scientist</strong> — an analysis of a real public dataset with a clear question, SQL, a model or experiment, and a written recommendation.</li>
        <li><strong>Full-stack / backend / frontend</strong> — a deployed app with authentication, a database, tests, and CI. See the <Link href="/learn/full-stack-ai/full-stack-capstone">full-stack capstone</Link>.</li>
        <li><strong>Cloud / DevOps / SRE</strong> — an app deployed with Terraform, containers, CI/CD, and monitoring dashboards. See the <Link href="/learn/devops-mlops/devops-capstone">DevOps capstone</Link>.</li>
        <li><strong>Security</strong> — a home lab write-up with detections, or an authorized assessment of a sample LLM app that explains findings and remediation.</li>
      </ul>

      <h2>The README is the project</h2>
      <p>A reviewer should be able to understand the problem, inspect the evidence, and run or evaluate the project without guessing. Use this outline:</p>
      <ol className="career-guide__steps">
        <li><strong>One-line summary</strong> — what it does and for whom.</li>
        <li><strong>Demo</strong> — live link, screenshots, or a 2-minute video.</li>
        <li><strong>Architecture</strong> — a diagram and a short explanation of the data or request flow.</li>
        <li><strong>Tech stack and why</strong> — the choices you made and the alternatives you rejected.</li>
        <li><strong>How to run it</strong> — copy-paste setup steps that actually work.</li>
        <li><strong>Results</strong> — numbers: latency, accuracy, rows processed, cost, test coverage.</li>
        <li><strong>What I would do next</strong> — honest limits and improvements. This shows engineering judgement.</li>
      </ol>
      <p>Make the README specific enough to verify. For example, state which dataset or test fixture produced a result, how to rerun the evaluation, and what the result does not prove. Label simulated users, synthetic data, and local benchmarks clearly.</p>

      <h2>Use a reviewer-ready quality bar</h2>
      <p>Before calling a flagship project complete, review it across the same dimensions an engineering team would care about:</p>
      <ul className="career-guide__cards">
        <li><strong>Problem and scope:</strong> the intended user and use case are concrete; the project does not claim to solve more than it demonstrates.</li>
        <li><strong>Correctness:</strong> core behavior has tests or validation checks, and known limitations are written down.</li>
        <li><strong>Reproducibility:</strong> a fresh checkout can be set up from documented steps; dependencies, configuration, and sample inputs are clear.</li>
        <li><strong>Reliability:</strong> errors are surfaced, invalid inputs are considered, and retries or failure behavior are explained where relevant.</li>
        <li><strong>Security and privacy:</strong> no credentials, private data, or unauthorized materials are committed; access and data handling are explained at an appropriate level.</li>
        <li><strong>Operations:</strong> when deployed, include a health check, useful logs, and a short note about monitoring, cost boundaries, and how to shut it down.</li>
        <li><strong>Maintainability:</strong> names, structure, and commit history make the main implementation understandable without unnecessary framework complexity.</li>
        <li><strong>Decision quality:</strong> document one meaningful trade-off and why the chosen option fits the project&apos;s actual constraints.</li>
      </ul>
      <p>Not every student project needs a public production deployment. A safe local demo with repeatable setup and clear evidence can be stronger than a live service that is unreliable or exposes data.</p>

      <h2>Build the project brief before the code</h2>
      <p>A one-page brief makes scope visible and gives you a credible explanation in interviews:</p>
      <ol className="career-guide__steps">
        <li><strong>Target role and skill:</strong> name the capability this project will demonstrate.</li>
        <li><strong>User problem:</strong> describe who needs what and the constraint that matters.</li>
        <li><strong>Deliverable:</strong> define the smallest end-to-end outcome a reviewer can verify.</li>
        <li><strong>Acceptance checks:</strong> list functional behavior, failure cases, tests, and a measurable quality signal.</li>
        <li><strong>Boundaries:</strong> state what is intentionally out of scope, what data is used, and any safety or privacy assumptions.</li>
        <li><strong>Evidence:</strong> decide which demo, test output, architecture view, or benchmark will prove the result.</li>
      </ol>

      <h2>GitHub hygiene</h2>
      <ul className="career-guide__checklist">
        <li>Pin your best repositories on your profile and write a short profile README.</li>
        <li>Never commit secrets. Use environment variables and a <code>.env.example</code> file.</li>
        <li>Meaningful commit messages and a clean folder structure — reviewers notice.</li>
        <li>Add basic tests and a CI workflow so the green check mark is visible.</li>
      </ul>
      <ul className="career-guide__checklist">
        <li>Include a <code>.env.example</code> with placeholder values only; keep real credentials outside version control.</li>
        <li>Use a small, permitted sample dataset or synthetic fixture. Explain data provenance and do not publish customer, employer, or personal information without permission.</li>
        <li>Pin dependency versions where practical, and include a lockfile if the ecosystem uses one.</li>
        <li>Keep CI useful: run the project&apos;s actual checks and document any checks that require secrets or external services.</li>
        <li>For deployed demos, describe the environment and cleanup path; do not leave a paid or public resource running without a reason.</li>
      </ul>

      <h2>Show evidence by role</h2>
      <ul className="career-guide__cards">
        <li><strong>AI / ML:</strong> provide a fixed evaluation set, baseline, error examples, and a clear statement of where the model can fail. For retrieval, show citation behavior and retrieval quality; do not present a few hand-picked answers as a general accuracy guarantee.</li>
        <li><strong>Data engineering:</strong> show schema assumptions, incremental or rerun behavior, data-quality checks, and how you handle a failed or late input.</li>
        <li><strong>Analytics:</strong> state the question, document data cleaning and metric definitions, and connect findings to a decision without overstating causation.</li>
        <li><strong>Software engineering:</strong> demonstrate a user flow, API or component boundaries, meaningful tests, and how invalid input or failure appears to a user.</li>
        <li><strong>Cloud / DevOps / SRE:</strong> show deployment automation, health signals, recovery steps, and the trade-off between reliability and cost.</li>
        <li><strong>Security:</strong> use an explicitly authorized lab or sample application; focus the write-up on scope, findings at a safe level, impact, and remediation evidence.</li>
      </ul>

      <h2>Show your work in public</h2>
      <ul className="career-guide__cards">
        <li>Write a short post about one hard problem you solved in each project.</li>
        <li>Share a demo video on LinkedIn with what you learned — not just &ldquo;I built X&rdquo;.</li>
        <li>Contribute small fixes to open-source tools you use; they make strong resume bullets.</li>
      </ul>
      <p>For every project, keep a short interview note: the original constraint, your most important decision, a failure you found, the evidence that the fix worked, and one next improvement. This turns the portfolio into a source of verifiable examples rather than a gallery of screenshots.</p>

      <h2>Next steps</h2>
      <p>
        Put your projects on your <Link href="/learn/interview/resume">resume</Link>, then practise explaining each one in three
        minutes using the <Link href="/learn/interview/mock-interviews">mock interview guide</Link>.
      </p>
      </div>
    </LearnLayout>
  )
}
