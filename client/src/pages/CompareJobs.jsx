import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { GitCompare, ArrowLeftRight } from 'lucide-react';

export default function CompareJobs() {
  const { profile, JOBS, SKILLS, showToast } = useApp();
  const [roleA, setRoleA] = useState('software-dev-intern');
  const [roleB, setRoleB] = useState('marketing-intern');

  const jobA = JOBS[roleA];
  const jobB = JOBS[roleB];
  const common = [...new Set([...jobA.skills.filter(k => jobB.skills.includes(k)), ...(jobA.soft || []).filter(k => (jobB.soft || []).includes(k))])];
  const matchA = Math.round((jobA.skills.filter(k => (profile[k] || 0) >= 70).length / jobA.skills.length) * 100);
  const matchB = Math.round((jobB.skills.filter(k => (profile[k] || 0) >= 70).length / jobB.skills.length) * 100);

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-gutter-xl py-section flex flex-col gap-section">
      <section className="relative grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-6 flex flex-col gap-gutter-lg anim-fade-up">
          <div className="flex flex-col gap-gutter-xs">
            <h1 className="font-headline text-display-lg text-light-on-surface text-balance">
              Compare Two<br />Job Roles
            </h1>
            <div className="flex items-center gap-gutter-md pt-gutter-xs">
              <div className="w-16 h-16 rounded-full border border-light-outline-variant shadow-sm shrink-0 anim-float-slow flex items-center justify-center bg-light-surface-container-low">
                <span className="text-2xl">⚖️</span>
              </div>
              <span className="font-headline text-display-lg headline-outline">Compare</span>
            </div>
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-prose text-pretty">
            Compare two job roles side by side to see <span className="text-light-tertiary font-title">skill requirements</span>, <span className="text-light-tertiary font-title">stipends</span>, and which one matches <span className="text-light-tertiary font-title">your current profile</span> better.
          </p>
          <div className="flex flex-col gap-gutter-sm pt-gutter-xs">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <a href="/compare-jobs" className="px-gutter-lg py-gutter-sm rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm shadow-sm hover:-translate-y-0.5 transition-transform duration-state-change">Compare Roles</a>
              <a href="/analyze-job" className="px-gutter-lg py-gutter-sm rounded-full bg-light-surface-container-lowest text-light-on-surface-variant border border-light-outline-variant hover:border-light-primary-container hover:-translate-y-0.5 font-label text-label-sm shadow-sm transition-transform duration-state-change">Analyze Job</a>
              <a href="/skill-gap-roadmap" className="px-gutter-lg py-gutter-sm rounded-full bg-light-surface-container-lowest text-light-on-surface-variant border border-light-outline-variant hover:border-light-primary-container hover:-translate-y-0.5 font-label text-label-sm shadow-sm transition-transform duration-state-change">Skill Gap</a>
            </div>
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <a href="/resume-matcher" className="px-gutter-lg py-gutter-sm rounded-full bg-light-surface-container-lowest text-light-on-surface-variant border border-light-outline-variant hover:border-light-primary-container hover:-translate-y-0.5 font-label text-label-sm shadow-sm transition-transform duration-state-change">Resume Match</a>
              <a href="/interview-prep" className="px-gutter-lg py-gutter-sm rounded-full bg-light-surface-container-lowest text-light-on-surface-variant border border-light-outline-variant hover:border-light-primary-container hover:-translate-y-0.5 font-label text-label-sm shadow-sm transition-transform duration-state-change">Interview Prep</a>
              <a href="/career-paths" className="px-gutter-lg py-gutter-sm rounded-full bg-light-surface-container-lowest text-light-on-surface-variant border border-light-outline-variant hover:border-light-primary-container hover:-translate-y-0.5 font-label text-label-sm shadow-sm transition-transform duration-state-change">Career Paths</a>
            </div>
          </div>
        </div>
        <div className="lg:col-span-6 relative anim-fade-up">
          <div className="rounded-xl bg-light-secondary-container p-gutter-md overflow-hidden shadow-sm anim-float-slow h-64 flex items-center justify-center">
            <div className="text-center">
              <div className="text-4xl mb-2">⚖️</div>
              <span className="font-title text-title-md text-light-on-secondary-container">Role Comparison Studio</span>
            </div>
          </div>
          <a href="/analyze-job" className="absolute -top-3 -right-3 w-28 h-28 rounded-full bg-light-tertiary text-light-on-primary-container shadow-md flex flex-col items-center justify-center gap-gutter-xs hover:scale-105 transition-transform duration-state-change anim-float-badge">
            <GitCompare className="w-5 h-5" />
            <span className="font-label text-label-sm text-center leading-tight">Decode<br />a Job</span>
          </a>
        </div>
      </section>

      <section className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-gutter-md">
          <div className="flex flex-wrap items-center gap-gutter-sm">
            <label className="font-label text-label-sm text-light-on-surface-variant">Role A</label>
            <select value={roleA} onChange={(e) => setRoleA(e.target.value)} className="rounded-full border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-xs font-label text-label-sm text-light-on-surface">
              {Object.entries(JOBS).map(([key, job]) => <option key={key} value={key}>{job.name}</option>)}
            </select>
            <button type="button" className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-low text-light-on-surface-variant border border-light-outline-variant font-label text-label-sm hover:text-light-on-surface transition-colors" onClick={() => { setRoleA(roleB); setRoleB(roleA); showToast('Roles swapped.'); }}>
              <ArrowLeftRight className="w-4 h-4" /> Swap
            </button>
            <label className="font-label text-label-sm text-light-on-surface-variant">Role B</label>
            <select value={roleB} onChange={(e) => setRoleB(e.target.value)} className="rounded-full border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-xs font-label text-label-sm text-light-on-surface">
              {Object.entries(JOBS).map(([key, job]) => <option key={key} value={key}>{job.name}</option>)}
            </select>
            <button type="button" className="inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-lg hover:bg-light-inverse-surface hover:text-light-inverse-on-surface transition-colors" onClick={() => showToast('Comparison updated.')}>
              <GitCompare className="w-4 h-4" />
              Compare Roles
            </button>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
        <article className="h-full rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-xl flex flex-col gap-gutter-md shadow-sm">
          <div className="flex items-center justify-between gap-gutter-sm">
            <h2 className="font-headline text-headline-md text-light-on-surface">{jobA.short}</h2>
            <span className="px-gutter-sm py-gutter-xs rounded-full bg-light-surface-container-low text-light-primary font-mono text-mono-sm">~{jobA.prepHours}h prep</span>
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant">{jobA.skills.filter(k => !jobB.skills.includes(k)).map(k => SKILLS[k]?.name || k).join(', ') || 'No unique technical skills.'}</p>
          <p className="font-body text-body-md text-light-on-surface-variant">{jobA.stipend} · {jobA.duration}</p>
          <div className="w-full h-2 rounded-full bg-light-surface-container-high overflow-hidden mt-gutter-md">
            <div className="h-full bg-light-primary rounded-full progress-fill" style={{ width: `${matchA}%` }} />
          </div>
          <span className="font-label text-label-sm text-light-on-surface-variant text-center">Your match: {matchA}%</span>
        </article>

        <article className="h-full rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-xl flex flex-col gap-gutter-md shadow-sm">
          <div className="flex items-center justify-between gap-gutter-sm">
            <h2 className="font-headline text-headline-md text-light-on-surface">Common Skills</h2>
            <span className={`px-gutter-sm py-gutter-xs rounded-full font-mono text-mono-sm ${common.length ? 'bg-success text-on-success' : 'bg-light-error-container text-light-on-error-container'}`}>
              {common.length ? 'Transferable' : 'No Overlap'}
            </span>
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant">{common.map(k => SKILLS[k]?.name || k).join(', ') || 'No overlapping technical skills.'}</p>
          <p className="font-body text-body-md text-light-on-surface-variant">{common.length ? 'Practicing these shared skills strengthens your application for both roles simultaneously.' : 'Focus on shared soft skills and build one project that covers the gaps.'}</p>
        </article>

        <article className="h-full rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-xl flex flex-col gap-gutter-md shadow-sm">
          <div className="flex items-center justify-between gap-gutter-sm">
            <h2 className="font-headline text-headline-md text-light-on-surface">{jobB.short}</h2>
            <span className="px-gutter-sm py-gutter-xs rounded-full bg-light-surface-container-low text-light-primary font-mono text-mono-sm">~{jobB.prepHours}h prep</span>
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant">{jobB.skills.filter(k => !jobA.skills.includes(k)).map(k => SKILLS[k]?.name || k).join(', ') || 'No unique technical skills.'}</p>
          <p className="font-body text-body-md text-light-on-surface-variant">{jobB.stipend} · {jobB.duration}</p>
          <div className="w-full h-2 rounded-full bg-light-surface-container-high overflow-hidden mt-gutter-md">
            <div className="h-full bg-light-primary rounded-full progress-fill" style={{ width: `${matchB}%` }} />
          </div>
          <span className="font-label text-label-sm text-light-on-surface-variant text-center">Your match: {matchB}%</span>
        </article>
      </section>

      <section className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-xl shadow-sm">
        <h3 className="font-headline text-headline-md text-light-on-surface mb-gutter-md">Personalized Recommendation</h3>
        <p className="font-body text-body-md text-light-on-surface-variant">
          {matchA > matchB ? jobA.short : jobB.short} requires less additional preparation (~{Math.min(jobA.prepHours, jobB.prepHours)} hrs vs ~{Math.max(jobA.prepHours, jobB.prepHours)} hrs) based on your current skills. You already match {matchA}% of {jobA.short} and {matchB}% of {jobB.short}.
        </p>
      </section>
    </main>
  );
}