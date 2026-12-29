import type { Metadata } from 'next'
import Link from 'next/link'
import { LearnLayout } from '@/components/content/LearnLayout'
import { sectionTitle } from '@/lib/site-title'

export const metadata: Metadata = {
  title: sectionTitle('Tech Resume Guide — Get Past the Screen'),
  description: 'Build a role-targeted tech resume with evidence-based impact bullets, ATS-readable formatting, project examples, and a practical review checklist.',
  alternates: { canonical: '/learn/interview/resume' },
}

export default function ResumeGuidePage() {
  return (
    <LearnLayout
      title="Tech Resume Guide — Get Past the Screen"
      description="Recruiters and hiring managers need to find relevant evidence quickly. This guide shows how to structure a clear resume for AI, data, software, cloud and security roles."
      section="Career prep"
      readTime="22 min"
      updatedAt="December 2026"
      breadcrumbs={[
        { label: 'Career prep', href: '/learn/interview' },
        { label: 'Resume', href: '/learn/interview/resume' },
      ]}
    >
      <div className="career-guide">
        <section className="career-guide__overview" aria-label="Resume guide approach">
          <span className="career-guide__eyebrow">Practical playbook</span>
          <p>Make the resume easy to scan, tailored to one role family, and backed by evidence you can defend.</p>
          <div className="career-guide__overview-grid">
            <div className="career-guide__overview-card"><span>01</span><strong>Choose the role</strong><small>Start from a real job description.</small></div>
            <div className="career-guide__overview-card"><span>02</span><strong>Match your proof</strong><small>Connect requirements to work you did.</small></div>
            <div className="career-guide__overview-card"><span>03</span><strong>Show the outcome</strong><small>Use truthful, verifiable evidence.</small></div>
            <div className="career-guide__overview-card"><span>04</span><strong>Review the file</strong><small>Check the content and reading order.</small></div>
          </div>
        </section>
      <h2>What a resume is for</h2>
      <p>
        A resume does not get you a job. It gets you a conversation. Its only job is to make a recruiter or hiring manager think
        &ldquo;this person can probably do the work — let&apos;s talk.&rdquo; Everything on the page should serve that one goal.
      </p>
      <p>
        Many employers use an applicant tracking system (ATS) to collect, parse, and manage applications. Some also configure screening
        questions or filters, but no layout, keyword score, or tool can guarantee that an application will pass. Use a simple document
        that parses cleanly and makes relevant evidence easy for a person to find.
      </p>

      <h2>The structure that works</h2>
      <ol className="career-guide__steps">
        <li><strong>Header</strong> — name, city or &ldquo;Remote&rdquo;, email, phone, LinkedIn, GitHub or portfolio. No photo, date of birth, or full address.</li>
        <li><strong>Summary (2 lines, optional)</strong> — the role you want and your strongest proof. &ldquo;Data engineer with 2 years building Spark and Airflow pipelines on Azure; cut a daily batch from 4 hours to 35 minutes.&rdquo;</li>
        <li><strong>Skills</strong> — grouped by category (Languages, Data, Cloud, Tools). Only list what you could discuss in an interview.</li>
        <li><strong>Experience</strong> — reverse chronological, 3–5 bullets per role.</li>
        <li><strong>Projects</strong> — 2–3 projects with links. For freshers this section goes above Experience.</li>
        <li><strong>Education and certifications</strong> — degree, institution, year. Certifications only if relevant to the role.</li>
      </ol>
      <p>One page is a useful target when you have limited relevant experience, not a universal rule. Use a plain, single-column layout with conventional headings. Avoid tables, text boxes, icons, and skill bars because some parsers may read them out of order.</p>

      <h2>Start with a role-evidence map</h2>
      <p>Before editing, choose one target role family and compare the job description with evidence you can actually defend. This prevents a resume from becoming a list of copied keywords.</p>
      <ol>
        <li><strong>Extract the work:</strong> identify the recurring responsibilities, required tools, scale, and collaboration expected in the posting.</li>
        <li><strong>Match evidence:</strong> connect each important requirement to a job result, project, internship, open-source contribution, or coursework deliverable.</li>
        <li><strong>Mark the gap honestly:</strong> if you have studied a tool but have not used it, say so through a project or learning context; do not imply production experience.</li>
        <li><strong>Prioritise:</strong> put the strongest, most relevant proof near the top and remove details that do not help this role.</li>
      </ol>
      <p>A simple working matrix can live in your notes; it does not need to appear on the resume:</p>
      <ul className="career-guide__cards">
        <li><strong>Role requirement:</strong> build reliable batch pipelines.</li>
        <li><strong>Your evidence:</strong> a scheduled project pipeline with retries and data-quality checks.</li>
        <li><strong>Proof to verify:</strong> repository, run logs, tests, and a README explaining the failure handling.</li>
        <li><strong>Resume placement:</strong> project bullet, using the same accurate terms as the posting where they fit naturally.</li>
      </ul>

      <h2>Write impact bullets, not duty lists</h2>
      <p>Each bullet should answer: <em>what did you do, with what, and what changed because of it?</em> A reliable pattern is <strong>action verb + what you built + tools + measurable result</strong>.</p>
      <p>The numbers in the examples below are illustrative only. Use a metric only when you can explain its source, measurement window, and your contribution to the result.</p>
      <ul className="career-guide__cards">
        <li>Weak: &ldquo;Responsible for ETL pipelines.&rdquo;</li>
        <li>Strong: &ldquo;Rebuilt 12 nightly ETL jobs as incremental Spark pipelines on Databricks, cutting run time by 70%.&rdquo;</li>
        <li>Weak: &ldquo;Worked on a chatbot.&rdquo;</li>
        <li>Strong: &ldquo;Built a RAG support assistant (FastAPI, pgvector, an LLM API) with a 120-question evaluation set; answer accuracy rose from 61% to 84%.&rdquo;</li>
      </ul>
      <p>
        If you do not have exact numbers, use honest estimates you can explain (&ldquo;about 2 million rows a day&rdquo;) or scale words
        (users, rows, services, latency). Never invent numbers — interviewers will ask how you measured them.
      </p>
      <p>For a stronger bullet, keep a private evidence note for yourself: the baseline, the change you made, how you measured the result, and what was outside your control. If you cannot explain the measurement or reproduce it, use a qualitative outcome instead.</p>
      <ul className="career-guide__cards">
        <li><strong>Template:</strong> Improved <em>[workflow or user outcome]</em> by <em>[action]</em> using <em>[tools]</em>; verified through <em>[test, benchmark, or operational measure]</em>.</li>
        <li><strong>Illustrative project example:</strong> Replaced a full-table refresh with an incremental load in a portfolio pipeline; documented the rerun behavior and compared processing time on the same sample dataset.</li>
        <li><strong>Illustrative collaboration example:</strong> Added validation and actionable error messages to an API integration, reducing manual investigation during repeatable test runs.</li>
      </ul>

      <h2>No work experience yet?</h2>
      <p>Projects are your experience. Pick projects that look like the job:</p>
      <ul>
        <li>Finish the capstone from your <Link href="/learn/paths">career path</Link> and describe it like a job: problem, architecture, tools, result.</li>
        <li>Link the GitHub repository and a live demo or short video. A README with an architecture diagram matters more than extra projects.</li>
        <li>Include internships, freelance work, open-source contributions, hackathons, and teaching assistant roles.</li>
      </ul>
      <p>For a data-specific walkthrough, read <Link href="/blog/data-engineer-resume-without-experience">How to Write a Data Engineer Resume When You Have No Work Experience</Link>.</p>

      <h2>Tailor it for every application</h2>
      <ul>
        <li>Read the job description and highlight the skills it repeats. Use the same words where they are true for you (&ldquo;Azure Data Factory&rdquo;, not just &ldquo;ADF&rdquo;).</li>
        <li>Reorder bullets so the most relevant ones come first.</li>
        <li>Keep a long &ldquo;master resume&rdquo; and cut a one-page version per role family — AI, data, backend, and so on.</li>
      </ul>
      <ol className="career-guide__steps">
        <li>Save a clean master copy and make a role-specific copy for each application.</li>
        <li>Confirm the exact title, seniority, location, and must-have requirements before tailoring.</li>
        <li>Use the posting&apos;s terminology only when it accurately describes your experience; do not repeat keywords unnaturally.</li>
        <li>Check that the summary, top skills, and first few bullets tell one consistent story about the target role.</li>
        <li>Export to the file type requested by the employer. If none is specified, use a text-selectable PDF and verify that copying its text preserves the reading order.</li>
      </ol>
      <p>ATS tools differ by employer and configuration. A text-readable file and clear headings improve machine and human readability, but cannot guarantee ranking, selection, or an interview.</p>

      <h2>Choose content for your career stage</h2>
      <ul className="career-guide__cards">
        <li><strong>Early career or career transition:</strong> lead with relevant projects, internships, practical labs, and transferable work. Label learning projects honestly and explain the part you personally built.</li>
        <li><strong>Experienced individual contributor:</strong> prioritise scope, technical decisions, reliability, quality, and outcomes. Keep older or unrelated roles concise.</li>
        <li><strong>Senior or lead roles:</strong> show technical direction, ownership boundaries, cross-team decisions, mentoring, and results across a system or programme; do not rely on a tool inventory.</li>
        <li><strong>Any level:</strong> include only credentials that are relevant and verifiable. Do not list confidential client, employer, or customer details.</li>
      </ul>

      <h2>Final checklist</h2>
      <ul className="career-guide__checklist">
        <li>A concise, single-column layout appropriate to your experience, exported in the requested format with a clear file name (Firstname-Lastname-Data-Engineer.pdf).</li>
        <li>Every bullet starts with an action verb and most include a result.</li>
        <li>Every skill listed is one you could answer questions about.</li>
        <li>Links work and the GitHub repositories have READMEs.</li>
        <li>No spelling mistakes — read it aloud and ask someone else to read it.</li>
        <li>Consistent dates, tense, and formatting throughout.</li>
      </ul>
      <ul className="career-guide__checklist">
        <li>The target role is clear, and the strongest matching evidence is easy to locate.</li>
        <li>Claims distinguish your own contribution from team outcomes and can be explained in an interview.</li>
        <li>Dates, titles, links, and project status are accurate; no confidential information or secrets are exposed.</li>
        <li>Document text can be selected and copied in the intended order, and the requested file format is used.</li>
        <li>A second person has checked clarity and proofreading, not just visual appearance.</li>
      </ul>

      <h2>Next steps</h2>
      <p>
        Back up every resume claim with a project people can open — see the <Link href="/learn/interview/portfolio">portfolio guide</Link>.
        Then practise talking about each bullet with the <Link href="/learn/interview/mock-interviews">mock interview guide</Link>.
      </p>
      </div>
    </LearnLayout>
  )
}
