import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { AutoAwesome, Code, Campaign, ArrowForward } from 'lucide-react';

export default function AnalyzeJob() {
  const { analysis, setAnalysis, analyzeText, profile, matchedSkills, partialSkills, missingSkills, showToast } = useApp();
  const [jdText, setJdText] = useState('');
  const [charCount, setCharCount] = useState(0);
  const [output, setOutput] = useState(null);

  useEffect(() => {
    const initial = analysis || analyzeText('Software Development Intern · Bengaluru / Hybrid · 6 Months · INR 25,000/month. Build and maintain backend endpoints using Python and REST APIs. Write SQL queries and collaborate using Git. Strong communication and problem solving skills.');
    setJdText(initial.text);
    setOutput(initial);
    setCharCount(initial.text.length);
  }, [analysis, analyzeText]);

  const handleAnalyze = () => {
    const text = jdText.trim();
    if (!text) { showToast('Paste a job description or load a sample first.', 'error'); return; }
    if (text.length > 6000) { showToast('Keep the job description under 6000 characters.', 'error'); return; }
    const result = analyzeText(text);
    setAnalysis(result);
    setOutput(result);
    const missing = missingSkills(result);
    showToast(`Decoded ${result.title}. Readiness ${result.readiness.total}%.${missing.length ? ` ${missing.length} priority skill${missing.length > 1 ? 's' : ''} to build.` : ''}`);
  };

  const loadSample = (key) => {
    setJdText('Sample job description for ' + key);
    handleAnalyze();
  };

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-gutter-xl py-section flex flex-col gap-section">
      <section className="relative grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-6 flex flex-col gap-gutter-lg anim-fade-up">
          <div className="flex flex-col gap-gutter-xs">
            <h1 className="font-headline text-display-lg text-light-on-surface text-balance">
              Analyze Job<br />Description
            </h1>
            <div className="flex items-center gap-gutter-md pt-gutter-xs">
              <div className="w-16 h-16 rounded-full border border-light-outline-variant shadow-sm shrink-0 anim-float-slow flex items-center justify-center bg-light-surface-container-low">
                <span className="text-2xl">🔍</span>
              </div>
              <span className="font-headline text-display-lg headline-outline">Decoder</span>
            </div>
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-prose text-pretty">
            Paste any technical or non-technical job description to decode <span className="text-light-tertiary font-title">Daily Duties</span>, <span className="text-light-tertiary font-title">Qualifications</span>, and required skills in plain English.
          </p>
          <div className="flex flex-col gap-gutter-sm pt-gutter-xs">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <a href="#jd-input" className="px-gutter-lg py-gutter-sm rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm shadow-sm hover:-translate-y-0.5 transition-transform duration-state-change">Paste Job Text</a>
              <a href="/skill-gap-roadmap" className="px-gutter-lg py-gutter-sm rounded-full bg-light-surface-container-lowest text-light-on-surface-variant border border-light-outline-variant hover:border-light-primary-container hover:-translate-y-0.5 font-label text-label-sm shadow-sm transition-transform duration-state-change">Skill Gap</a>
              <a href="/career-paths" className="px-gutter-lg py-gutter-sm rounded-full bg-light-surface-container-lowest text-light-on-surface-variant border border-light-outline-variant hover:border-light-primary-container hover:-translate-y-0.5 font-label text-label-sm shadow-sm transition-transform duration-state-change">Career Paths</a>
            </div>
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <a href="/resume-matcher" className="px-gutter-lg py-gutter-sm rounded-full bg-light-surface-container-lowest text-light-on-surface-variant border border-light-outline-variant hover:border-light-primary-container hover:-translate-y-0.5 font-label text-label-sm shadow-sm transition-transform duration-state-change">Resume Match</a>
              <a href="/interview-prep" className="px-gutter-lg py-gutter-sm rounded-full bg-light-surface-container-lowest text-light-on-surface-variant border border-light-outline-variant hover:border-light-primary-container hover:-translate-y-0.5 font-label text-label-sm shadow-sm transition-transform duration-state-change">Interview Prep</a>
              <a href="/compare-jobs" className="px-gutter-lg py-gutter-sm rounded-full bg-light-surface-container-lowest text-light-on-surface-variant border border-light-outline-variant hover:border-light-primary-container hover:-translate-y-0.5 font-label text-label-sm shadow-sm transition-transform duration-state-change">Compare Jobs</a>
            </div>
          </div>
        </div>
        <div className="lg:col-span-6 relative anim-fade-up">
          <div className="rounded-xl bg-light-secondary-container p-gutter-md overflow-hidden shadow-sm anim-float-slow h-64 flex items-center justify-center">
            <div className="text-center">
              <div className="text-4xl mb-2">🔍</div>
              <span className="font-title text-title-md text-light-on-secondary-container">Job Description Decoder</span>
            </div>
          </div>
          <a href="#jd-input" className="absolute -top-3 -right-3 w-28 h-28 rounded-full bg-light-tertiary text-light-on-primary-container shadow-md flex flex-col items-center justify-center gap-gutter-xs hover:scale-105 transition-transform duration-state-change anim-float-badge">
            <ArrowForward className="w-5 h-5" />
            <span className="font-label text-label-sm text-center leading-tight">Analyze<br />Now</span>
          </a>
        </div>
      </section>

      <section className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md shadow-sm" id="jd-input">
        <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
          <div className="flex flex-wrap items-center gap-gutter-sm">
            <button
              type="button"
              className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-low text-light-primary border border-light-outline-variant font-label text-label-sm"
              onClick={() => { setJdText('Software Development Intern · Bengaluru / Hybrid · 6 Months · INR 25,000/month. Build and maintain backend endpoints using Python and REST APIs. Write SQL queries and collaborate using Git. Strong communication and problem solving skills.'); handleAnalyze(); }}
            >
              <span className="material-symbols-outlined" aria-hidden="true">code</span>
              Load Software Intern Sample
            </button>
            <button
              type="button"
              className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-low text-light-secondary border border-light-outline-variant font-label text-label-sm"
              onClick={() => { setJdText('Digital Marketing Intern · Remote / India · 3 Months · INR 12,000/month. Research keywords and manage content calendars. Create reports in Excel and track campaign performance. Support social posts and basic creative briefs in Figma. Strong written communication and teamwork.'); handleAnalyze(); }}
            >
              <span className="material-symbols-outlined" aria-hidden="true">campaign</span>
              Load Marketing Intern Sample
            </button>
          </div>
          <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">{charCount} / 6000 chars</span>
        </div>

        <textarea
          id="jd-input-area"
          rows="4"
          className="w-full rounded-md bg-light-surface-container-low border border-light-outline-variant p-gutter-md font-body text-body-md text-light-on-surface"
          value={jdText}
          onChange={(e) => { setJdText(e.target.value); setCharCount(e.target.value.length); }}
          placeholder="Paste a job description here..."
        />

        <div className="flex flex-wrap items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-lg">
            <span className="font-label text-label-sm text-light-on-surface-variant">Level: <strong className="text-light-on-surface">Internship</strong></span>
            <span className="font-label text-label-sm text-light-on-surface-variant">Study Budget: <strong className="text-light-on-surface tabular-nums">10 hrs/week</strong></span>
          </div>
          <button
            type="button"
            className="inline-flex items-center gap-gutter-sm px-gutter-xl py-gutter-sm rounded-full bg-light-inverse-surface text-light-inverse-on-surface hover:bg-light-primary transition-colors"
            onClick={handleAnalyze}
          >
            <AutoAwesome className="w-4 h-4" aria-hidden="true" />
            <span className="font-label text-label-lg">Analyze Description</span>
          </button>
        </div>
      </section>

      {output && (
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-stretch">
          <article className="lg:col-span-2 h-full rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-xl flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-sm">
              <h2 className="font-headline text-headline-md text-light-on-surface">{output.title}</h2>
              <span className="px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-low text-light-primary font-label text-label-sm">{output.jobKey ? 'Internship' : 'Custom Role'}</span>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant">
              You will join an engineering team to help build the behind-the-scenes parts of software apps. You will write Python code, connect apps using APIs, work with databases, and share code with Git.
            </p>
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm text-light-on-surface-variant">Daily Responsibilities</span>
              <ul className="flex flex-col gap-gutter-xs font-body text-body-md text-light-on-surface">
                {output.responsibilities.slice(0, 4).map((resp, i) => (
                  <li key={i} className="flex items-center gap-gutter-sm">
                    <span className="material-symbols-outlined text-success" aria-hidden="true">check_circle</span>
                    {resp}
                  </li>
                ))}
              </ul>
            </div>
          </article>

          <article className="h-full rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-sm">
              <h2 className="font-headline text-headline-md text-light-on-surface">Qualifications</h2>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <div className="flex justify-between gap-gutter-sm border-b border-light-outline-variant pb-gutter-xs">
                <span className="font-label text-label-sm text-light-on-surface-variant">Education</span>
                <span className="font-body text-body-md text-light-on-surface">{output.qualifications.Education}</span>
              </div>
              <div className="flex justify-between gap-gutter-sm border-b border-light-outline-variant pb-gutter-xs">
                <span className="font-label text-label-sm text-light-on-surface-variant">Experience</span>
                <span className="font-body text-body-md text-light-on-surface">{output.qualifications.Experience}</span>
              </div>
              <div className="flex justify-between gap-gutter-sm border-b border-light-outline-variant pb-gutter-xs">
                <span className="font-label text-label-sm text-light-on-surface-variant">Duration</span>
                <span className="font-body text-body-md text-light-on-surface">{output.qualifications.Duration}</span>
              </div>
              <div className="flex justify-between gap-gutter-sm border-b border-light-outline-variant pb-gutter-xs">
                <span className="font-label text-label-sm text-light-on-surface-variant">Location</span>
                <span className="font-body text-body-md text-light-on-surface">{output.qualifications.Location}</span>
              </div>
              <div className="flex justify-between gap-gutter-sm">
                <span className="font-label text-label-sm text-light-on-surface-variant">Stipend</span>
                <span className="font-body text-body-md text-light-on-surface">{output.qualifications.Stipend}</span>
              </div>
            </div>
          </article>

          <article className="lg:col-span-2 h-full rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-sm">
              <h2 className="font-headline text-headline-md text-light-on-surface">Extracted Technical Skills</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
              {output.skills.map((skill) => (
                <article key={skill.key} className="h-full p-gutter-lg rounded-xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col justify-between gap-gutter-sm">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <span className="font-title text-title-md text-light-on-surface">{skill.name}</span>
                    <span className={`px-gutter-sm py-gutter-xs rounded-full font-label text-label-sm ${skill.status === 'Required' ? 'bg-light-error-container text-light-on-error-container' : skill.status === 'Preferred' ? 'bg-light-surface-container-low text-light-primary' : skill.status === 'Soft Skill' ? 'bg-light-secondary-container text-light-on-secondary-container' : 'bg-light-surface-container-low text-light-on-surface-variant'}`}>{skill.status}</span>
                  </div>
                  <p className="font-body text-body-md text-light-on-surface-variant">{skill.hours ? `~${skill.hours} hrs` : 'Soft skill'}</p>
                  <footer className="flex items-center justify-between gap-gutter-sm border-t border-light-outline-variant pt-gutter-sm">
                    <span className="font-mono text-mono-sm text-light-on-surface-variant">{skill.hours ? `~${skill.hours} hrs` : 'Soft skill'}</span>
                    <span className="font-mono text-mono-sm text-light-on-surface tabular-nums">{skill.level}% ready</span>
                  </footer>
                </article>
              ))}
            </div>
          </article>
        </section>
      )}
    </main>
  );
}