import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PlaylistAdd } from 'lucide-react';

const QUESTIONS = [
  { id: 'q1', category: 'Technical', difficulty: 'Beginner', tag: 'REST APIs', question: 'What are GET and POST requests in a REST API?', sample: 'GET retrieves data from the server without modifying it, while POST sends new data in the request body to create a resource.' },
  { id: 'q2', category: 'HR', difficulty: 'Intermediate', tag: 'Problem Solving', question: 'Tell me about a time you got stuck on a difficult bug. How did you solve it?', sample: '' },
  { id: 'q3', category: 'Technical', difficulty: 'Intermediate', tag: 'Databases', question: 'What is the difference between INNER JOIN and LEFT JOIN?', sample: '' },
  { id: 'q4', category: 'Technical', difficulty: 'Beginner', tag: 'Version Control', question: 'What does Git stash do and when would you use it?', sample: '' },
  { id: 'q5', category: 'HR', difficulty: 'Beginner', tag: 'Communication', question: 'Why do you want to intern at our company?', sample: '' },
  { id: 'q6', category: 'Technical', difficulty: 'Intermediate', tag: 'Python', question: 'Explain how memory management works in Python.', sample: '' },
  { id: 'q7', category: 'HR', difficulty: 'Intermediate', tag: 'Teamwork', question: 'Describe a time you had to work with a difficult team member.', sample: '' },
  { id: 'q8', category: 'Technical', difficulty: 'Intermediate', tag: 'Testing', question: 'How would you test a REST API endpoint?', sample: '' },
];

export default function InterviewPrep() {
  const { interview, setInterview, showToast } = useApp();
  const [activeIndex, setActiveIndex] = useState(0);
  const [answers, setAnswers] = useState({});

  const question = QUESTIONS[activeIndex];
  const saved = interview[question.id];
  const currentAnswer = answers[question.id] || (saved?.answer || '');

  const handleCheck = () => {
    const text = currentAnswer.trim().toLowerCase();
    const keywords = question.question.toLowerCase().split(' ').filter(w => w.length > 3);
    const matches = keywords.filter(k => text.includes(k));
    const score = Math.min(10, Math.max(1, Math.round((matches.length / Math.max(keywords.length, 1)) * 7 + (text.length > 100 ? 2 : 0))));
    setInterview(prev => ({ ...prev, [question.id]: { answer: currentAnswer, score, savedAt: new Date().toISOString() } }));
    setAnswers(prev => ({ ...prev, [question.id]: currentAnswer }));
    showToast(`Mock score: ${score} / 10.`);
  };

  const handlePractice = () => {
    showToast(`Practice ${question.category} question ${activeIndex + 1}. Use concrete examples and structure.`);
  };

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-gutter-xl py-section flex flex-col gap-section">
      <section className="relative grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-6 flex flex-col gap-gutter-lg anim-fade-up">
          <div className="flex flex-col gap-gutter-xs">
            <h1 className="font-headline text-display-lg text-light-on-surface text-balance">
              AI Interview<br />Preparation
            </h1>
            <div className="flex items-center gap-gutter-md pt-gutter-xs">
              <div className="w-16 h-16 rounded-full border border-light-outline-variant shadow-sm shrink-0 anim-float-slow flex items-center justify-center bg-light-surface-container-low">
                <span className="text-2xl">🎤</span>
              </div>
              <span className="font-headline text-display-lg headline-outline">Practice</span>
            </div>
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-prose text-pretty">
            Practice <span className="text-light-tertiary font-title">Technical &amp; HR Questions</span> tailored to Software Development Intern with instant <span className="text-light-tertiary font-title">Mock Feedback</span>.
          </p>
          <div className="flex flex-col gap-gutter-sm pt-gutter-xs">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <a href="/interview-prep" className="px-gutter-lg py-gutter-sm rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm shadow-sm hover:-translate-y-0.5 transition-transform duration-state-change">Technical &amp; HR</a>
              <a href="/interview-prep" className="px-gutter-lg py-gutter-sm rounded-full bg-light-surface-container-lowest text-light-on-surface-variant border border-light-outline-variant hover:border-light-primary-container hover:-translate-y-0.5 font-label text-label-sm shadow-sm transition-transform duration-state-change">STAR Method</a>
              <a href="/resume-matcher" className="px-gutter-lg py-gutter-sm rounded-full bg-light-surface-container-lowest text-light-on-surface-variant border border-light-outline-variant hover:border-light-primary-container hover:-translate-y-0.5 font-label text-label-sm shadow-sm transition-transform duration-state-change">Resume Match</a>
            </div>
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <a href="/skill-gap-roadmap" className="px-gutter-lg py-gutter-sm rounded-full bg-light-surface-container-lowest text-light-on-surface-variant border border-light-outline-variant hover:border-light-primary-container hover:-translate-y-0.5 font-label text-label-sm shadow-sm transition-transform duration-state-change">Skill Gap</a>
              <a href="/compare-jobs" className="px-gutter-lg py-gutter-sm rounded-full bg-light-surface-container-lowest text-light-on-surface-variant border border-light-outline-variant hover:border-light-primary-container hover:-translate-y-0.5 font-label text-label-sm shadow-sm transition-transform duration-state-change">Compare Jobs</a>
              <a href="/career-paths" className="px-gutter-lg py-gutter-sm rounded-full bg-light-surface-container-lowest text-light-on-surface-variant border border-light-outline-variant hover:border-light-primary-container hover:-translate-y-0.5 font-label text-label-sm shadow-sm transition-transform duration-state-change">Career Paths</a>
            </div>
          </div>
        </div>
        <div className="lg:col-span-6 relative anim-fade-up">
          <div className="rounded-xl bg-light-secondary-container p-gutter-md overflow-hidden shadow-sm anim-float-slow h-64 flex items-center justify-center">
            <div className="text-center">
              <div className="text-4xl mb-2">🎤</div>
              <span className="font-title text-title-md text-light-on-secondary-container">Mock Interview Studio</span>
            </div>
          </div>
          <a href="/analyze-job" className="absolute -top-3 -right-3 w-28 h-28 rounded-full bg-light-tertiary text-light-on-primary-container shadow-md flex flex-col items-center justify-center gap-gutter-xs hover:scale-105 transition-transform duration-state-change anim-float-badge">
            <PlaylistAdd className="w-5 h-5" />
            <span className="font-label text-label-sm text-center leading-tight">Mock<br />Interview</span>
          </a>
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg items-stretch">
        <article className="h-full rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-xl flex flex-col justify-between gap-gutter-md shadow-sm">
          <div className="flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-sm">
              <div className="flex items-center gap-gutter-sm">
                <span className="px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-low text-light-primary font-label text-label-sm">{question.category}</span>
                <span className="px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-low text-light-secondary font-label text-label-sm">{question.difficulty}</span>
              </div>
              <span className="font-mono text-mono-sm text-light-on-surface-variant">{question.tag}</span>
            </div>

            <h2 className="font-headline text-headline-md text-light-on-surface">{question.question}</h2>

            <textarea
              rows="3"
              className="w-full rounded-DEFAULT bg-light-surface-container-low border border-light-outline-variant p-gutter-md font-body text-body-md text-light-on-surface answer-box"
              value={currentAnswer}
              onChange={(e) => setAnswers(prev => ({ ...prev, [question.id]: e.target.value }))}
              placeholder="Write your answer here..."
            />

            {saved?.score !== undefined && (
              <div className="p-gutter-md rounded-DEFAULT bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-gutter-xs">
                <div className="flex items-center justify-between">
                  <span className={`font-label text-label-sm ${saved.score >= 7 ? 'text-success' : saved.score >= 4 ? 'text-warning' : 'text-light-error'}`}>
                    Mock Score: {saved.score} / 10
                  </span>
                  <span className="font-label text-label-sm text-light-on-surface-variant">{saved.score >= 9 ? 'Excellent' : saved.score >= 7 ? 'Strong clarity' : saved.score >= 4 ? 'Needs detail' : 'Too brief'}</span>
                </div>
              </div>
            )}
          </div>

          <footer className="flex items-center justify-between pt-gutter-sm border-t border-light-outline-variant">
            <button type="button" className="inline-flex items-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded-full bg-light-inverse-surface text-light-inverse-on-surface font-label text-label-lg" onClick={handleCheck}>
              <span className="material-symbols-outlined" aria-hidden="true">send</span>
              Check My Answer
            </button>
            <span className="font-label text-label-sm text-light-primary">Question {activeIndex + 1} of 8</span>
          </footer>
        </article>

        <article className="h-full rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-xl flex flex-col justify-between gap-gutter-md shadow-sm">
          <div className="flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-sm">
              <div className="flex items-center gap-gutter-sm">
                <span className="px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-low text-light-secondary font-label text-label-sm">{question.category}</span>
                <span className="px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-low text-light-primary font-label text-label-sm">{question.difficulty}</span>
              </div>
              <span className="font-mono text-mono-sm text-light-on-surface-variant">{question.tag}</span>
            </div>

            <h2 className="font-headline text-headline-md text-light-on-surface">{question.question}</h2>

            <div className="p-gutter-md rounded-DEFAULT bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm text-light-primary">Model Answer</span>
              <p className="font-body text-body-md text-light-on-surface">{question.sample || 'Practice your answer above to see model guidance.'}</p>
              <span className="font-label text-label-sm text-light-on-surface-variant">
                Why it matters: This helps you practice structured responses.
              </span>
            </div>
          </div>

          <footer className="flex items-center justify-between pt-gutter-sm border-t border-light-outline-variant">
            <button type="button" className="inline-flex items-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-label text-label-lg" onClick={handlePractice}>
              Practice This Question
            </button>
            <span className="font-label text-label-sm text-light-on-surface-variant">Question {activeIndex + 1} of 8</span>
          </footer>
        </article>
      </section>

      <section className="pt-section">
        <div className="flex flex-wrap items-center justify-between gap-gutter-md">
          <h2 className="font-headline text-headline-md text-light-on-surface">Question Bank</h2>
          <span className="font-label text-label-sm text-light-on-surface-variant">8 questions · technical & HR</span>
        </div>
        <div className="flex flex-wrap gap-gutter-sm pt-gutter-md">
          {QUESTIONS.map((q, i) => (
            <button
              key={q.id}
              type="button"
              onClick={() => setActiveIndex(i)}
              className={`inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full font-label text-label-sm transition-colors ${
                activeIndex === i
                  ? 'bg-light-primary-container text-light-on-primary-container'
                  : 'bg-light-surface-container-lowest text-light-on-surface-variant border border-light-outline-variant hover:border-light-primary-container'
              }`}
            >
              Q{i + 1}
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}