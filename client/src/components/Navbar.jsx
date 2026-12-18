import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Compass, Activity, Users, FileText, GraduationCap, Briefcase, Monitor } from 'lucide-react';
import jobSkillDecoderLogo from '../../../assets/logo.png';

const NAV_ITEMS = [
  { path: '/', label: 'Dashboard', icon: Compass },
  { path: '/analyze-job', label: 'Analyze Job', icon: Activity },
  { path: '/skill-gap-roadmap', label: 'Skill Gap & Roadmap', icon: Users },
  { path: '/interview-prep', label: 'Interview Prep', icon: Briefcase },
  { path: '/resume-matcher', label: 'Resume Matcher', icon: FileText },
  { path: '/compare-jobs', label: 'Compare Jobs', icon: Monitor },
  { path: '/career-paths', label: 'Career Paths', icon: GraduationCap },
  { path: '/my-progress', label: 'My Progress', icon: Activity },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="sticky top-0 z-30 bg-light-surface-container-lowest border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-xl py-gutter-md flex items-center justify-between gap-gutter-lg">
        <Link to="/" className="flex items-center shrink-0" aria-label="Job Skill Decoder home">
          <img src={jobSkillDecoderLogo} alt="Job Skill Decoder — Understand, Learn, Get Hired" className="h-12 w-32 object-contain sm:h-14 sm:w-40" />
        </Link>

        <nav className="hidden lg:flex items-center gap-gutter-md">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`font-label text-label-lg transition-colors ${
                location.pathname === item.path
                  ? 'text-light-primary-container'
                  : 'text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              {item.icon ? <item.icon className="w-4 h-4 mr-1.5" /> : null}
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-gutter-md shrink-0">
          <Link to="/my-progress" className="hidden sm:inline-flex font-label text-label-lg text-light-on-surface hover:text-light-primary-container transition-colors">
            <Monitor className="w-4 h-4 mr-1.5" /> My Progress
          </Link>
          <Link
            to="/analyze-job"
            className="inline-flex items-center justify-center px-gutter-lg py-gutter-sm rounded-full bg-light-primary-container text-light-on-primary-container hover:bg-light-inverse-surface hover:text-light-inverse-on-surface transition-colors duration-state-change"
          >
            <span className="font-label text-label-lg">Decode a Job</span>
          </Link>
        </div>

        <button
          className="lg:hidden hamburger flex items-center justify-center w-10 h-10 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Open navigation"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden mobile-menu-panel border-t border-light-outline-variant bg-light-surface-container-lowest">
          <nav className="flex flex-col py-gutter-lg">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-gutter-md px-gutter-xl py-gutter-md font-label text-label-lg transition-colors ${
                  location.pathname === item.path
                    ? 'bg-light-primary-soft text-light-primary-container'
                    : 'text-light-on-surface-variant hover:text-light-primary-container hover:bg-light-surface-container-low'
                }`}
              >
                <item.icon className="w-5 h-5" />
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}