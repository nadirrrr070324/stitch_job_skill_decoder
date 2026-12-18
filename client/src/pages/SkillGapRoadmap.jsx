import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { CheckCircle, BarChart, Clock, PlaylistAdd } from 'lucide-react';

const WEEKS = [
  { week: 'Week 1', hours: '10 hrs', title: 'Learn & practice SQL', desc: 'SELECT, WHERE, JOIN on SQLBolt + 15 practice queries.' },
  { week: 'Week 2', hours: '10 hrs', title: 'Build REST APIs with FastAPI', desc: 'HTTP methods, status codes, and a 3-endpoint notes API.' },
  { week: 'Week 3', hours: '10 hrs', title: 'Database Design with SQL', desc: 'Normalization, indexes, and relational schema design.' },
  { week: 'Week 4', hours: '10 hrs', title: 'Docker & Deployment', desc: 'Containerize your API and deploy to a cloud platform.' },
];

export default function SkillGapRoadmap() {
  const { analysis, checklist, setChecklist, profile, matchedSkills, partialSkills, missingSkills, showToast } = useApp();
  const [doneCount, setDoneCount] = useState(0);

  useEffect(() => {
    const keys = ['sql-basics', 'api-build', 'api-tests', 'star-stories'];
    setDoneCount(keys.filter(k => checklist[k]).length);
  }, [checklist]);

  const jobLike = analysis ? { required: analysis.required, preferred: analysis.preferred, soft: analysis.soft } : { required: ['python', 'sql', 'rest apis', 'git'], preferred: ['fastapi', 'docker'], soft: ['communication', 'problem solving'] };
  const readiness = analysis ? analysis.readiness : { total: 68, required: 62, preferred: 50, soft: 100 };

  const toggleCheck = (key) => {
    setChecklist(prev => { const next = { ...prev, [key]: !prev[key] }; showToast(next[key] ? 'Task marked complete. Progress saved locally.' : 'Task marked incomplete. Progress saved locally.'); return next; });
    setDoneCount(prev => prev + (checklist[key] ? -1 : 1));
  };

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-gutter-xl py-section flex flex-col gap-section">
      <section className="relative grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-6 flex flex-col gap-gutter-lg anim-fade-up">
          <div className="flex flex-col gap-gutter-xs">
            <h1 className="font-headline text-display-lg text-light-on-surface text-balance">
              Skill Gap &amp;<br />30-Day Learning
            </h1>
            <div className="flex items-center gap-gutter-md pt-gutter-xs">
              <div className="w-16 h-16 rounded-full border border-light-outline-variant shadow-sm shrink-0 anim-float-slow flex items-center justify-center bg-light-surface-container-low">
                <span className="text-2xl">🗺️</span>
              </div>
              <span className="font-headline text-display-lg headline-outline">Roadmap</span>
            </div>
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-prose text-pretty">
            See your <span className="text-light-tertiary font-title">Matched &amp; Missing Skills</span>, calculate your 70/15/15 readiness estimate, and follow a weekly study plan.
          </p>
          <div className="flex flex-col gap-gutter-sm pt-gutter-xs">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <a href="/skill-gap-roadmap" className="px-gutter-lg py-gutter-sm rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm shadow-sm hover:-translate-y-0.5 transition-transform duration-state-change">{readiness.total}% Readiness</a>
              <a href="/analyze-job" className="px-gutter-lg py-gutter-sm rounded-full bg-light-surface-container-lowest text-light-on-surface-variant border border-light-outline-variant hover:border-light-primary-container hover:-translate-y-0.5 font-label text-label-sm shadow-sm transition-transform duration-state-change">Analyze Job</a>
              <a href="/my-progress" className="px-gutter-lg py-gutter-sm rounded-full bg-light-surface-container-lowest text-light-on-surface-variant border border-light-outline-variant hover:border-light-primary-container hover:-translate-y-0.5 font-label text-label-sm shadow-sm transition-transform duration-state-change">My Progress</a>
            </div>
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <a href="/interview-prep" className="px-gutter-lg py-gutter-sm rounded-full bg-light-surface-container-lowest text-light-on-surface-variant border border-light-outline-variant hover:border-light-primary-container hover:-translate-y-0.5 font-label text-label-sm shadow-sm transition-transform duration-state-change">Interview Prep</a>
              <a href="/resume-matcher" className="px-gutter-lg py-gutter-sm rounded-full bg-light-surface-container-lowest text-light-on-surface-variant border border-light-outline-variant hover:border-light-primary-container hover:-translate-y-0.5 font-label text-label-sm shadow-sm transition-transform duration-state-change">Resume Match</a>
              <a href="/career-paths" className="px-gutter-lg py-gutter-sm rounded-full bg-light-surface-container-lowest text-light-on-surface-variant border border-light-outline-variant hover:border-light-primary-container hover:-translate-y-0.5 font-label text-label-sm shadow-sm transition-transform duration-state-change">Career Paths</a>
            </div>
          </div>
        </div>
        <div className="lg:col-span-6 relative anim-fade-up">
          <div className="rounded-xl bg-light-secondary-container p-gutter-md overflow-hidden shadow-sm anim-float-slow h-64 flex items-center justify-center">
            <div className="text-center">
              <div className="text-4xl mb-2">🗺️</div>
              <span className="font-title text-title-md text-light-on-secondary-container">Learning Roadmap</span>
            </div>
          </div>
          <a href="/my-progress" className="absolute -top-3 -right-3 w-28 h-28 rounded-full bg-light-tertiary text-light-on-primary-container shadow-md flex flex-col items-center justify-center gap-gutter-xs hover:scale-105 transition-transform duration-state-change anim-float-badge">
            <PlaylistAdd className="w-5 h-5" />
            <span className="font-label text-label-sm text-center leading-tight">Track<br />Progress</span>
          </a>
        </div>
      </section>

      <section className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-xl flex flex-col gap-gutter-lg shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-light-primary">Job Readiness Estimate</span>
            <div className="flex items-baseline gap-gutter-md">
              <span className="font-headline text-display-lg text-light-on-surface tabular-nums">{readiness.total}%</span>
              <span className="px-gutter-md py-gutter-xs rounded-full bg-success text-on-success font-label text-label-sm">Matched: {matchedSkills(jobLike).map(k => profile[k] ? k.charAt(0).toUpperCase() + k.slice(1) : k).join(', ') || 'none yet'}</span>
            </div>
            <p className="font-label text-label-sm text-light-on-surface-variant">
              Learning-readiness estimate (70% Required · 15% Preferred · 15% Soft Skills) — not a hiring probability or guarantee.
            </p>
          </div>
          <div className="flex flex-col gap-gutter-xs min-w-64">
            <div className="flex justify-between font-label text-label-sm">
              <span>Required Skills (70%)</span>
              <span className="tabular-nums">{readiness.required}%</span>
            </div>
            <div className="w-full h-2 rounded-full bg-light-surface-container-high"><div className="h-full bg-light-primary rounded-full progress-fill" style={{ width: `${readiness.required}%` }} /></div>
            <div className="flex justify-between font-label text-label-sm pt-gutter-xs">
              <span>Soft Skills (15%)</span>
              <span className="tabular-nums">{readiness.soft}%</span>
            </div>
            <div className="w-full h-2 rounded-full bg-light-surface-container-high"><div className="h-full bg-success rounded-full progress-fill" style={{ width: `${readiness.soft}%` }} /></div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md pt-gutter-md border-t border-light-outline-variant">
          <div className="p-gutter-md rounded-DEFAULT bg-light-surface-container-low">
            <div className="font-label text-label-sm text-success">Matched Skills</div>
            <div className="font-title text-title-md text-light-on-surface mt-1">{matchedSkills(jobLike).map(k => profile[k] ? k.charAt(0).toUpperCase() + k.slice(1) : k).join(', ') || 'Nothing matched yet'}</div>
          </div>
          <div className="p-gutter-md rounded-DEFAULT bg-light-surface-container-low">
            <div className="font-label text-label-sm text-warning">Partially Matched</div>
            <div className="font-title text-title-md text-light-on-surface mt-1">{partialSkills(jobLike).map(k => profile[k] ? k.charAt(0).toUpperCase() + k.slice(1) : k).join(', ') || 'No partial overlaps'}</div>
          </div>
          <div className="p-gutter-md rounded-DEFAULT bg-light-surface-container-low">
            <div className="font-label text-label-sm text-light-error">Missing Priorities</div>
            <div className="font-title text-title-md text-light-on-surface mt-1">{missingSkills(jobLike).map(k => profile[k] ? k.charAt(0).toUpperCase() + k.slice(1) : k).join(', ') || 'No missing priorities'}</div>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg items-stretch">
        <article className="h-full rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-xl flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-headline-md text-light-on-surface">30-Day Learning Roadmap</h2>
            <span className="px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-low text-light-primary font-mono text-mono-sm">Max 10 hrs/wk</span>
          </div>
          <div className="flex flex-col gap-gutter-sm">
            {WEEKS.map((w) => (
              <div key={w.week} className="p-gutter-md rounded-DEFAULT bg-light-surface-container-low border border-light-outline-variant">
                <div className="flex justify-between font-label text-label-sm text-light-primary">
                  <span>{w.week}</span>
                  <span className="tabular-nums">{w.hours}</span>
                </div>
                <div className="font-title text-title-md text-light-on-surface mt-1">{w.title}</div>
                <p className="font-body text-body-md text-light-on-surface-variant">{w.desc}</p>
              </div>
            ))}
          </div>
        </article>

        <article className="h-full rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-xl flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-headline-md text-light-on-surface">Learning Checklist</h2>
            <span className="font-mono text-mono-sm text-light-primary">{doneCount} / 4 done</span>
          </div>
          <div className="flex flex-col gap-gutter-sm">
            {[
              { id: 'sql-basics', title: 'Learn SELECT, WHERE, JOIN on SQLBolt', sub: 'Learn · ~4 hrs' },
              { id: 'api-build', title: 'Build 3-endpoint REST API with FastAPI', sub: 'Build · ~4 hrs' },
              { id: 'api-tests', title: 'Write 5 pytest unit tests for API endpoints', sub: 'Tests · ~3 hrs' },
              { id: 'star-stories', title: 'Prepare 3 STAR method interview stories', sub: 'Practice · ~2 hrs' },
            ].map((item) => (
              <label key={item.id} className="flex items-start gap-gutter-sm p-gutter-md rounded-DEFAULT bg-light-surface-container-low border border-light-outline-variant cursor-pointer">
                <input
                  type="checkbox"
                  id={`check-${item.id}`}
                  className="mt-1 rounded text-light-primary"
                  checked={checklist[item.id]}
                  onChange={() => toggleCheck(item.id)}
                />
                <div>
                  <div className="font-body text-body-md text-light-on-surface">{item.title}</div>
                  <div className="font-label text-label-sm text-light-on-surface-variant">{item.sub}</div>
                </div>
              </label>
            ))}
          </div>
        </article>
      </section>
    </main>
  );
}