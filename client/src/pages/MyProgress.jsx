import { useApp } from '../context/AppContext';
import { CheckCircle, Clock, Trophy, FileText } from 'lucide-react';

const ITEMS = [
  { title: 'Jobs Analyzed', value: '0', icon: FileText, desc: 'Descriptions decoded for skill insights.' },
  { title: 'Skill Gaps Filled', value: '0', icon: CheckCircle, desc: 'Roadmap items completed so far.' },
  { title: 'Interviews Practiced', value: '0', icon: Trophy, desc: 'Mock interview sessions finished.' },
  { title: 'Last Activity', value: '--', icon: Clock, desc: 'No recent activity recorded yet.' },
];

export default function MyProgress() {
  const { showToast } = useApp();

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-gutter-xl py-section flex flex-col gap-section">
      <section className="relative grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-6 flex flex-col gap-gutter-lg anim-fade-up">
          <div className="flex flex-col gap-gutter-xs">
            <h1 className="font-headline text-display-lg text-light-on-surface text-balance">
              My<br />Progress
            </h1>
            <div className="flex items-center gap-gutter-md pt-gutter-xs">
              <div className="w-16 h-16 rounded-full border border-light-outline-variant shadow-sm shrink-0 anim-float-slow flex items-center justify-center bg-light-surface-container-low">
                <span className="text-2xl">📊</span>
              </div>
              <span className="font-headline text-display-lg headline-outline">Progress</span>
            </div>
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-prose text-pretty">
            Track your skill-gap journey, completed roadmap items, and interview practice across all decoded roles.
          </p>
          <div className="flex flex-col gap-gutter-sm pt-gutter-xs">
            <button
              onClick={() => showToast('Progress tracking coming soon.', 'info')}
              className="px-gutter-lg py-gutter-sm rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm shadow-sm hover:-translate-y-0.5 transition-transform duration-state-change"
            >
              View All Progress
            </button>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
        {ITEMS.map((item) => (
          <div key={item.title} className="rounded-xl border border-light-outline-variant bg-light-surface p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
            <div className="w-10 h-10 rounded-full bg-light-surface-container-low flex items-center justify-center text-light-primary shadow-sm">
              <item.icon className="w-5 h-5" />
            </div>
            <h2 className="font-headline text-display-md text-light-on-surface">{item.value}</h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">{item.desc}</p>
          </div>
        ))}
      </section>

      <section className="mt-gutter-lg rounded-xl border border-light-outline-variant bg-light-surface p-gutter-lg shadow-sm">
        <h3 className="font-headline text-display-sm text-light-on-surface mb-gutter-md">Recent Activity</h3>
        <p className="font-body text-body-sm text-light-on-surface-variant">No activity yet. Start by analyzing a job description.</p>
      </section>
    </main>
  );
}
