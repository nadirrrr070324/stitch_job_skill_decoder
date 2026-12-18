import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { BarChart, CheckCircle, TrendingUp, Sparkles, ArrowRight, Database, Target, Clock3 } from 'lucide-react';
import dashboardHeroArt from '../../../assets/hero-1.png';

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
    ((profile.python || 0) + (profile.sql || 0) + (profile['rest apis'] || 0) + (profile.git || 0)) * 0.7 / 4 +
    ((profile.fastapi || 0) + (profile.docker || 0)) * 0.15 / 2 +
    ((profile.communication || 0) + (profile['problem solving'] || 0)) * 0.15 / 2
  );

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
      <section className="relative overflow-hidden rounded-[32px] border border-light-outline-variant editorial-hero grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center px-gutter-xl py-10 lg:px-12 lg:py-14">
        <div className="absolute -right-16 -top-24 h-72 w-72 rounded-full border border-white/50" aria-hidden="true" />
        <div className="absolute right-16 top-8 h-36 w-36 rounded-full border border-white/50" aria-hidden="true" />
        <div className="lg:col-span-6 flex flex-col gap-gutter-lg anim-fade-up relative z-10">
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
        <div className="lg:col-span-6 relative z-10 anim-fade-up">
          <div className="editorial-grid rounded-2xl bg-white/75 p-gutter-lg shadow-xl border border-white/80 anim-float-slow flex flex-col gap-gutter-md">
            <div className="relative overflow-hidden rounded-xl border border-white/70 bg-[#e7f4f1]">
              <img src={dashboardHeroArt} alt="A student learning in a cozy miniature study studio" className="h-56 w-full object-cover sm:h-64" />
              <div className="absolute left-3 top-3 inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-2 shadow-sm backdrop-blur-sm"><Sparkles className="h-4 w-4 text-light-primary" /><span className="font-label text-label-sm text-light-on-surface">Your next move, mapped</span></div>
            </div>
            <div className="flex items-center justify-between gap-3">
              <div>
                <span className="font-label text-label-sm uppercase tracking-[0.16em] text-light-on-surface-variant">Career Intelligence Studio</span>
                <div className="font-headline text-headline-lg text-light-on-surface mt-1">Build a path that fits you.</div>
              </div>
              <div className="w-12 h-12 shrink-0 rounded-2xl bg-light-primary-container text-white flex items-center justify-center shadow-md"><Sparkles className="w-6 h-6" /></div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-xl bg-white p-3 shadow-sm border border-light-outline-variant"><div className="flex items-center gap-2 text-light-primary"><Target className="w-4 h-4" /><span className="font-label text-label-sm">Readiness</span></div><div className="mt-2 font-headline text-headline-lg text-light-on-surface">{readiness}%</div><div className="mt-2 h-1.5 rounded-full bg-light-surface-container-high"><div className="h-full rounded-full bg-light-primary" style={{ width: `${readiness}%` }} /></div></div>
              <div className="rounded-xl bg-white p-3 shadow-sm border border-light-outline-variant"><div className="flex items-center gap-2 text-light-secondary"><Database className="w-4 h-4" /><span className="font-label text-label-sm">Skills</span></div><div className="mt-2 font-headline text-headline-lg text-light-on-surface">8</div><div className="font-label text-label-sm text-light-on-surface-variant">tracked areas</div></div>
              <div className="rounded-xl bg-white p-3 shadow-sm border border-light-outline-variant"><div className="flex items-center gap-2 text-light-tertiary"><Clock3 className="w-4 h-4" /><span className="font-label text-label-sm">Plan</span></div><div className="mt-2 font-headline text-headline-lg text-light-on-surface">30</div><div className="font-label text-label-sm text-light-on-surface-variant">day roadmap</div></div>
            </div>
            <div className="flex items-center justify-between rounded-xl bg-light-primary-container px-4 py-3 text-white shadow-md"><span className="font-label text-label-lg">Start with a job description</span><ArrowRight className="w-5 h-5" /></div>
          </div>
          <Link to="/analyze-job" className="absolute -top-3 -right-3 w-28 h-28 rounded-full bg-light-tertiary text-light-on-primary-container shadow-md flex flex-col items-center justify-center gap-gutter-xs hover:scale-105 transition-transform duration-state-change anim-float-badge">
            <TrendingUp className="w-5 h-5" aria-hidden="true" />
            <span className="font-label text-label-sm text-center leading-tight">Get<br />Started Now</span>
          </Link>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
        <article className="h-full p-gutter-lg rounded-xl bg-light-surface-container-lowest border border-light-outline-variant metric-card flex flex-col justify-between gap-gutter-md text-left cursor-pointer hover:-translate-y-1 transition-transform" onClick={() => { window.location.href = '/skill-gap-roadmap'; }}>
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

        <article className="h-full p-gutter-lg rounded-xl bg-light-surface-container-lowest border border-light-outline-variant metric-card flex flex-col justify-between gap-gutter-md text-left cursor-pointer hover:-translate-y-1 transition-transform" onClick={() => { window.location.href = '/analyze-job'; }}>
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

        <article className="h-full p-gutter-lg rounded-xl bg-light-surface-container-lowest border border-light-outline-variant metric-card flex flex-col justify-between gap-gutter-md text-left cursor-pointer hover:-translate-y-1 transition-transform" onClick={() => { window.location.href = '/my-progress'; }}>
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