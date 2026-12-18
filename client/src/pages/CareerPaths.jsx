import { useApp } from '../context/AppContext';
import { ArrowRight, GraduationCap, Briefcase, Code, Monitor, Layers } from 'lucide-react';

const PATHS = [
  { title: 'Backend Python Intern', icon: Code, desc: 'Build REST APIs with Python, work with SQL databases, and deploy with Docker.' },
  { title: 'Data Analyst Intern', icon: Monitor, desc: 'Clean datasets with SQL, build dashboards, and report insights to stakeholders.' },
  { title: 'QA Automation Intern', icon: Layers, desc: 'Test web apps with Python and pytest, maintain CI workflows, and report bugs.' },
  { title: 'Product Design Intern', icon: Briefcase, desc: 'Create interfaces in Figma, research user needs, and collaborate with engineers.' },
  { title: 'Digital Marketing Intern', icon: Layers, desc: 'Research SEO keywords, manage content calendars, and track campaign performance.' },
  { title: 'Frontend Web Intern', icon: Code, desc: 'Build responsive pages with JavaScript, CSS, React, and connect to backend APIs.' },
];

export default function CareerPaths() {
  const { showToast } = useApp();

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-gutter-xl py-section flex flex-col gap-section">
      <section className="relative grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-6 flex flex-col gap-gutter-lg anim-fade-up">
          <div className="flex flex-col gap-gutter-xs">
            <h1 className="font-headline text-display-lg text-light-on-surface text-balance">
              Career<br />Paths
            </h1>
            <div className="flex items-center gap-gutter-md pt-gutter-xs">
              <div className="w-16 h-16 rounded-full border border-light-outline-variant shadow-sm shrink-0 anim-float-slow flex items-center justify-center bg-light-surface-container-low">
                <span className="text-2xl">🎓</span>
              </div>
              <span className="font-headline text-display-lg headline-outline">Paths</span>
            </div>
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-prose text-pretty">
            Explore different internship tracks and <span className="text-light-tertiary font-title">decode any job description</span> to see the skills you need for each path.
          </p>
          <div className="flex flex-col gap-gutter-sm pt-gutter-xs">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <a href="/career-paths" className="px-gutter-lg py-gutter-sm rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm shadow-sm hover:-translate-y-0.5 transition-transform duration-state-change">All Paths</a>
              <a href="/analyze-job" className="px-gutter-lg py-gutter-sm rounded-full bg-light-surface-container-lowest text-light-on-surface-variant border border-light-outline-variant hover:border-light-primary-container hover:-translate-y-0.5 font-label text-label-sm shadow-sm transition-transform duration-state-change">Analyze Job</a>
              <a href="/skill-gap-roadmap" className="px-gutter-lg py-gutter-sm rounded-full bg-light-surface-container-lowest text-light-on-surface-variant border border-light-outline-variant hover:border-light-primary-container hover:-translate-y-0.5 font-label text-label-sm shadow-sm transition-transform duration-state-change">Skill Gap</a>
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
              <div className="text-4xl mb-2">🎓</div>
              <span className="font-title text-title-md text-light-on-secondary-container">Career Path Studio</span>
            </div>
          </div>
          <a href="/analyze-job" className="absolute -top-3 -right-3 w-28 h-28 rounded-full bg-light-tertiary text-light-on-primary-container shadow-md flex flex-col items-center justify-center gap-gutter-xs hover:scale-105 transition-transform duration-state-change anim-float-badge">
            <ArrowRight className="w-5 h-5" />
            <span className="font-label text-label-sm text-center leading-tight">Decode<br />a Job</span>
          </a>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
        {PATHS.map((path) => (
          <article key={path.title} className="h-full rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-xl flex flex-col gap-gutter-md shadow-sm cursor-pointer hover:border-light-primary-container transition-colors group" onClick={() => { showToast(`Opening ${path.title} analysis...`); }}>
            <div className="flex items-center gap-gutter-sm">
              <div className="w-10 h-10 rounded-lg bg-light-surface-container-low flex items-center justify-center group-hover:bg-light-primary-container group-hover:text-light-on-primary-container transition-colors">
                <path.icon className="w-5 h-5" />
              </div>
              <span className="font-label text-label-sm text-light-on-surface-variant">Internship Track</span>
            </div>
            <h2 className="font-headline text-headline-md text-light-on-surface">{path.title}</h2>
            <p className="font-body text-body-md text-light-on-surface-variant">{path.desc}</p>
            <button type="button" className="inline-flex items-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded-full bg-light-primary-container text-light-on-primary-container hover:bg-light-inverse-surface hover:text-light-inverse-on-surface transition-colors self-start">
              Decode this path
              <ArrowRight className="w-4 h-4" />
            </button>
          </article>
        ))}
      </section>
    </main>
  );
}