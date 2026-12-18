import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { BarChart, CheckCircle, TrendingUp } from 'lucide-react';

const PILLS = [
  { label: 'Software Intern', to: '/analyze-job', primary: true },
  { label: 'Marketing Intern', to: '/analyze-job', primary: false },
  { label: 'Data Analyst', to: '/analyze-job', primary: false },
  { label: 'Skill Gap', to: '/skill-gap-roadmap', primary: false },
  { label: '30-Day Roadmap', to: '/skill-gap-roadmap', primary: false },
  { label: 'Resume Match', to: '/resume-matcher', primary: false },
  { label: 'Interview Prep', to: '/interview-prep', primary: false },
];

export default function Dashboard() {
  const { profile, checklist } = useApp();

  const readiness = Math.round(
    (profile.python || 0) * 0.7 + (profile.sql || 0) * 0.7 + (profile['rest apis'] || 0) * 0.7 + (profile.git || 0) * 0.7 +
    (profile.fastapi || 0) * 0.15 + (profile.docker || 0) * 0.15 +
    (profile.communication || 0) * 0.15 + (profile['problem solving'] || 0) * 0.15
  ) / 2.55;

  const keys = ['sql-basics', 'api-build', 'api-tests', 'star-stories'];
  const done = keys.filter(k => checklist[k]).length;

  useEffect(() => {
    const els = document.querySelectorAll('#skill-bars > div');
    const barKeys = ['python', 'git', 'sql', 'rest apis'];
    els.forEach((el, i) => {
      const lvl = profile[barKeys[i]] || 0;
      el.style.height = `${32 + Math.round(lvl * 0.8)}px`;
      const span = el.querySelector('span');
      if (span) span.textContent = `${lvl}%`;
    });
  }, [profile]);

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-gutter-xl py-section flex flex-col gap-section">
      <section className="relative grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-6 flex flex-col gap-gutter-lg anim-fade-up">
          <div className="flex flex-col gap-gutter-xs">
            <h1 className="font-headline text-display-lg text-light-on-surface text-balance">
              Decode Any<br />Job Description
            </h1>
            <div className="flex items-center gap-gutter-md pt-gutter-xs">
              <div className="w-16 h-16 rounded-full border border-light-outline-variant shadow-sm shrink-0 anim-float-slow flex items-center justify-center bg-light-surface-container-low">
                <span className="text-2xl">🎯</span>
              </div>
              <span className="font-headline text-display-lg headline-outline">Readiness</span>
            </div>
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-prose text-pretty">
            Your One-Stop Career Intelligence for <span className="text-light-tertiary font-title">Skill Gap Analysis</span>, <span className="text-light-tertiary font-title">30-Day Roadmaps</span>, Resume Matching &amp; AI Interview Prep tailored for students.
          </p>
          <div className="flex flex-col gap-gutter-sm pt-gutter-xs">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              {PILLS.slice(0, 3).map((p) => (
                <Link key={p.label} to={p.to} className={`px-gutter-lg py-gutter-sm rounded-full font-label text-label-sm shadow-sm hover:-translate-y-0.5 transition-transform duration-state-change ${p.primary ? 'bg-light-primary-container text-light-on-primary-container' : 'bg-light-surface-container-lowest text-light-on-surface-variant border border-light-outline-variant hover:border-light-primary-container'}`}>
                  {p.label}
                </Link>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-gutter-sm">
              {PILLS.slice(3).map((p) => (
                <Link key={p.label} to={p.to} className="px-gutter-lg py-gutter-sm rounded-full bg-light-surface-container-lowest text-light-on-surface-variant border border-light-outline-variant font-label text-label-sm shadow-sm hover:border-light-primary-container hover:-translate-y-0.5 transition-transform duration-state-change">
                  {p.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
        <div className="lg:col-span-6 relative anim-fade-up">
          <div className="rounded-xl bg-light-secondary-container p-gutter-md overflow-hidden shadow-sm anim-float-slow h-64 flex items-center justify-center">
            <div className="text-center">
              <div className="text-4xl mb-2">📊</div>
              <span className="font-title text-title-md text-light-on-secondary-container">Career Intelligence Studio</span>
            </div>
          </div>
          <Link to="/analyze-job" className="absolute -top-3 -right-3 w-28 h-28 rounded-full bg-light-tertiary text-light-on-primary-container shadow-md flex flex-col items-center justify-center gap-gutter-xs hover:scale-105 transition-transform duration-state-change anim-float-badge">
            <TrendingUp className="w-5 h-5" aria-hidden="true" />
            <span className="font-label text-label-sm text-center leading-tight">Get<br />Started Now</span>
          </Link>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
        <article className="h-full p-gutter-lg rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-col justify-between gap-gutter-md text-left cursor-pointer hover:shadow-md transition-shadow" onClick={() => { window.location.href = '/skill-gap-roadmap'; }}>
          <div className="flex items-center justify-between">
            <span className="font-label text-label-sm text-light-on-surface-variant">Job Readiness Estimate</span>
            <span className="px-gutter-sm py-gutter-xs rounded-full bg-success text-on-success font-label text-label-sm">+18% this week</span>
          </div>
          <div className="flex items-baseline gap-gutter-sm">
            <span className="font-headline text-headline-lg text-light-on-surface tabular-nums">{readiness}%</span>
            <span className="font-label text-label-sm text-light-on-surface-variant">Software Dev Intern</span>
          </div>
          <p className="font-label text-label-sm text-light-on-surface-variant">Learning-readiness estimate, not a hiring guarantee</p>
        </article>

        <article className="h-full p-gutter-lg rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-col justify-between gap-gutter-md text-left cursor-pointer hover:shadow-md transition-shadow" onClick={() => { window.location.href = '/analyze-job'; }}>
          <div className="flex items-center justify-between">
            <span className="font-label text-label-sm text-light-on-surface-variant">Skill Coverage Breakdown</span>
            <BarChart className="w-5 h-5 text-light-primary-container" />
          </div>
          <div className="grid grid-cols-4 gap-gutter-sm items-end h-20 pt-gutter-sm" id="skill-bars">
            <div className="bg-light-primary-container rounded-sm h-16 flex items-end justify-center pb-1"><span className="font-mono text-mono-sm text-light-on-primary-container">90%</span></div>
            <div className="bg-light-primary-container rounded-sm h-12 flex items-end justify-center pb-1"><span className="font-mono text-mono-sm text-light-on-primary-container">85%</span></div>
            <div className="bg-light-secondary-container rounded-sm h-8 flex items-end justify-center pb-1"><span className="font-mono text-mono-sm text-light-on-secondary-container">55%</span></div>
            <div className="bg-light-surface-container-high rounded-sm h-6 flex items-end justify-center pb-1"><span className="font-mono text-mono-sm text-light-on-surface-variant">50%</span></div>
          </div>
          <p className="font-label text-label-sm text-light-on-surface-variant">Python · Git · SQL · REST APIs</p>
        </article>

        <article className="h-full p-gutter-lg rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-col justify-between gap-gutter-md text-left cursor-pointer hover:shadow-md transition-shadow" onClick={() => { window.location.href = '/my-progress'; }}>
          <div className="flex items-center justify-between">
            <span className="font-label text-label-sm text-light-on-surface-variant">Checklist Progress</span>
            <CheckCircle className="w-5 h-5 text-success" />
          </div>
          <div className="flex items-baseline gap-gutter-sm">
            <span className="font-headline text-headline-lg text-light-on-surface tabular-nums">{done} / 4</span>
            <span className="font-label text-label-sm text-light-on-surface-variant">tasks completed</span>
          </div>
          <div className="w-full h-2 rounded-full bg-light-surface-container-high overflow-hidden">
            <div className="h-full bg-light-primary-container rounded-full transition-all duration-500" style={{ width: `${Math.round((done / 4) * 100)}%` }} />
          </div>
        </article>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-stretch">
        <article className="lg:col-span-2 h-full p-gutter-xl rounded-xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col justify-between gap-gutter-lg shadow-sm">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-sm text-light-primary-container">Recommended Next Action</span>
            <h2 className="font-headline text-headline-lg text-light-on-surface">Finish REST APIs mini-project</h2>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
              You already know Python and Git. Building a 3-endpoint notes API will raise your readiness for Software Development Intern above 85%.
            </p>
          </div>
          <footer className="flex items-center gap-gutter-md">
            <Link to="/skill-gap-roadmap" className="inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-light-primary-container text-light-on-primary-container hover:bg-light-inverse-surface transition-colors">
              <span className="font-label text-label-lg">Open Learning Checklist</span>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            </Link>
          </footer>
        </article>

        <article className="h-full p-gutter-xl rounded-xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-gutter-md shadow-sm cursor-pointer hover:border-light-primary-container transition-colors" onClick={() => { window.location.href = '/analyze-job'; }}>
          <h3 className="font-headline text-headline-md text-light-on-surface">Recent Analyses</h3>
          <div className="flex flex-col gap-gutter-sm">
            <Link to="/analyze-job" className="p-gutter-md rounded-DEFAULT bg-light-surface-container-low border border-light-outline-variant hover:border-light-primary-container transition-colors flex items-center justify-between">
              <div>
                <div className="font-title text-title-md text-light-on-surface">Software Development Intern</div>
                <div className="font-label text-label-sm text-light-on-surface-variant">7 skills · 10 hrs/wk</div>
              </div>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-4 h-4 text-light-on-surface-variant"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            </Link>
            <Link to="/analyze-job" className="p-gutter-md rounded-DEFAULT bg-light-surface-container-low border border-light-outline-variant hover:border-light-primary-container transition-colors flex items-center justify-between">
              <div>
                <div className="font-title text-title-md text-light-on-surface">Digital Marketing Intern</div>
                <div className="font-label text-label-sm text-light-on-surface-variant">5 skills · Non-technical</div>
              </div>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-4 h-4 text-light-on-surface-variant"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            </Link>
          </div>
        </article>
      </section>
    </main>
  );
}