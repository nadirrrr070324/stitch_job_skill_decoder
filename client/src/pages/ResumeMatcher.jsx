import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { UploadFile, RestartAlt } from 'lucide-react';

const SAMPLE_RESUME = `Aarav Sharma
B.Tech Computer Science — Delhi Technological University

Projects
- Student Dashboard: Built a React dashboard and used SQL queries to visualize student grades.
- Notes App: Developed a Python tool for organizing notes, wrote documentation, and used Git for version control.

Skills
Python, SQL, Git, React, Communication, Docker, Problem Solving, Teamwork

Education
B.Tech Computer Science, Delhi Technological University (expected 2027)`;

export default function ResumeMatcher() {
  const { analysis, resume, setResume, showToast, JOBS, extractSkills, SKILLS } = useApp();
  const [fileName, setFileName] = useState('Aarav_Sharma_Resume.pdf');
  const [fileSize, setFileSize] = useState('412 KB');
  const [score, setScore] = useState(71);
  const [matched, setMatched] = useState(['Python', 'SQL', 'Git', 'React', 'Communication']);
  const [missing, setMissing] = useState(['REST APIs', 'FastAPI', 'Docker']);
  const [suggestion, setSuggestion] = useState('Quantify project outcomes');

  const targetJob = analysis ? JOBS[Object.keys(JOBS).find(k => JOBS[k].name === analysis.jobKey) || 'software-dev-intern'] : JOBS['software-dev-intern'];
  const targetKeywords = targetJob.resumeKeywords || targetJob.skills;

  const runMatch = (text) => {
    const resumeKeys = extractSkills(text);
    const m = targetKeywords.filter(k => resumeKeys.includes(k));
    const miss = targetKeywords.filter(k => !resumeKeys.includes(k));
    const sc = targetKeywords.length ? Math.round((m.length / targetKeywords.length) * 100) : 0;
    setMatched(m.map(k => SKILLS[k]?.name || k));
    setMissing(miss.map(k => SKILLS[k]?.name || k));
    setScore(sc);
    setFileName('Uploaded Resume');
    setFileSize((new TextEncoder().encode(text).length / 1024).toFixed(0) + ' KB');
    setResume({ name: 'Uploaded Resume', size: text.length, matched: m, missing: miss, score: sc, target: targetJob.name, savedAt: new Date().toISOString() });
    showToast('Resume matched against target job.');
  };

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-gutter-xl py-section flex flex-col gap-section">
      <section className="relative grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-6 flex flex-col gap-gutter-lg anim-fade-up">
          <div className="flex flex-col gap-gutter-xs">
            <h1 className="font-headline text-display-lg text-light-on-surface text-balance">
              Resume-to-Job<br />Skill Matcher
            </h1>
            <div className="flex items-center gap-gutter-md pt-gutter-xs">
              <div className="w-16 h-16 rounded-full border border-light-outline-variant shadow-sm shrink-0 anim-float-slow flex items-center justify-center bg-light-surface-container-low">
                <span className="text-2xl">📄</span>
              </div>
              <span className="font-headline text-display-lg headline-outline">Matcher</span>
            </div>
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-prose text-pretty">
            Upload your PDF resume to compare your <span className="text-light-tertiary font-title">Extracted Skills</span> and <span className="text-light-tertiary font-title">Projects</span> against the target job description.
          </p>
          <div className="flex flex-col gap-gutter-sm pt-gutter-xs">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <a href="/resume-matcher" className="px-gutter-lg py-gutter-sm rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm shadow-sm hover:-translate-y-0.5 transition-transform duration-state-change">{score}% Match</a>
              <a href="/analyze-job" className="px-gutter-lg py-gutter-sm rounded-full bg-light-surface-container-lowest text-light-on-surface-variant border border-light-outline-variant hover:border-light-primary-container hover:-translate-y-0.5 font-label text-label-sm shadow-sm transition-transform duration-state-change">Analyze Job</a>
              <a href="/skill-gap-roadmap" className="px-gutter-lg py-gutter-sm rounded-full bg-light-surface-container-lowest text-light-on-surface-variant border border-light-outline-variant hover:border-light-primary-container hover:-translate-y-0.5 font-label text-label-sm shadow-sm transition-transform duration-state-change">Skill Gap</a>
            </div>
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <a href="/interview-prep" className="px-gutter-lg py-gutter-sm rounded-full bg-light-surface-container-lowest text-light-on-surface-variant border border-light-outline-variant hover:border-light-primary-container hover:-translate-y-0.5 font-label text-label-sm shadow-sm transition-transform duration-state-change">Interview Prep</a>
              <a href="/compare-jobs" className="px-gutter-lg py-gutter-sm rounded-full bg-light-surface-container-lowest text-light-on-surface-variant border border-light-outline-variant hover:border-light-primary-container hover:-translate-y-0.5 font-label text-label-sm shadow-sm transition-transform duration-state-change">Compare Jobs</a>
              <a href="/my-progress" className="px-gutter-lg py-gutter-sm rounded-full bg-light-surface-container-lowest text-light-on-surface-variant border border-light-outline-variant hover:border-light-primary-container hover:-translate-y-0.5 font-label text-label-sm shadow-sm transition-transform duration-state-change">My Progress</a>
            </div>
          </div>
        </div>
        <div className="lg:col-span-6 relative anim-fade-up">
          <div className="rounded-xl bg-light-secondary-container p-gutter-md overflow-hidden shadow-sm anim-float-slow h-64 flex items-center justify-center">
            <div className="text-center">
              <div className="text-4xl mb-2">📄</div>
              <span className="font-title text-title-md text-light-on-secondary-container">Resume Upload Studio</span>
            </div>
          </div>
          <a href="/skill-gap-roadmap" className="absolute -top-3 -right-3 w-28 h-28 rounded-full bg-light-tertiary text-light-on-primary-container shadow-md flex flex-col items-center justify-center gap-gutter-xs hover:scale-105 transition-transform duration-state-change anim-float-badge">
            <UploadFile className="w-5 h-5" />
            <span className="font-label text-label-sm text-center leading-tight">Upload<br />Resume</span>
          </a>
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-stretch">
        <article className="lg:col-span-2 h-full rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-xl flex flex-col justify-between gap-gutter-md shadow-sm">
          <div className="border-2 border-dashed border-light-outline-variant rounded-lg p-gutter-xl flex flex-col items-center justify-center text-center gap-gutter-sm bg-light-surface-container-low dropzone" onClick={() => { runMatch(SAMPLE_RESUME); }}>
            <UploadFile className="w-8 h-8 text-light-primary" />
            <span className="font-title text-title-md text-light-on-surface">{fileName}</span>
            <span className="font-label text-label-sm text-light-on-surface-variant">{fileSize} · Text extracted securely</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="font-label text-label-sm text-light-on-surface-variant">Never fabricates experience or qualifications</span>
            <button type="button" className="inline-flex items-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded-full bg-light-inverse-surface text-light-inverse-on-surface font-label text-label-lg" onClick={() => { runMatch(SAMPLE_RESUME); }}>
              <span className="material-symbols-outlined" aria-hidden="true">fact_check</span>
              Match Resume
            </button>
          </div>
        </article>

        <article className="h-full rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-xl flex flex-col justify-between gap-gutter-md shadow-sm">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-light-primary">Resume-to-JD Score</span>
            <span className="font-headline text-display-lg text-light-on-surface tabular-nums">{score}%</span>
          </div>
          <div className="w-full h-2.5 rounded-full bg-light-surface-container-high overflow-hidden">
            <div className="h-full bg-light-primary rounded-full progress-fill" style={{ width: `${score}%` }} />
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant">
            {matched.length} of {targetKeywords.length} target keywords found in your Education, Projects, and Skills sections.
          </p>
        </article>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
        <article className="h-full rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
          <span className="font-label text-label-sm text-success">Matched Keywords</span>
          <div className="font-title text-title-md text-light-on-surface">{matched.join(', ') || 'No keywords matched yet'}</div>
          <p className="font-body text-body-md text-light-on-surface-variant">Detected in your resume text.</p>
        </article>

        <article className="h-full rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
          <span className="font-label text-label-sm text-light-error">Missing Keywords</span>
          <div className="font-title text-title-md text-light-on-surface">{missing.join(', ') || 'No missing keywords'}</div>
          <p className="font-body text-body-md text-light-on-surface-variant">Build projects to add these to your resume.</p>
        </article>

        <article className="h-full rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
          <span className="font-label text-label-sm text-light-primary">Improvement Suggestions</span>
          <div className="font-title text-title-md text-light-on-surface">{suggestion}</div>
          <p className="font-body text-body-md text-light-on-surface-variant">Add 1–2 bullet points showing how your project worked.</p>
        </article>
      </section>

      <button type="button" className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-label text-label-sm hover:border-light-primary transition-colors self-start mt-gutter-lg" onClick={() => {
        setFileName('Aarav_Sharma_Resume.pdf');
        setFileSize('412 KB');
        setScore(71);
        setMatched(['Python', 'SQL', 'Git', 'React', 'Communication']);
        setMissing(['REST APIs', 'FastAPI', 'Docker']);
        setSuggestion('Quantify project outcomes');
        runMatch(SAMPLE_RESUME);
      }}>
        <RestartAlt className="w-4 h-4" /> Use sample resume
      </button>

    </main>
  );
}