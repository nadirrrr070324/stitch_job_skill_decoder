import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import Navbar from './components/Navbar';
import Toast from './components/Toast';
import Dashboard from './pages/Dashboard';
import AnalyzeJob from './pages/AnalyzeJob';
import SkillGapRoadmap from './pages/SkillGapRoadmap';
import InterviewPrep from './pages/InterviewPrep';
import ResumeMatcher from './pages/ResumeMatcher';
import CompareJobs from './pages/CompareJobs';
import CareerPaths from './pages/CareerPaths';
import MyProgress from './pages/MyProgress';

function RoutesWithToast() {
  const { toasts, setToasts } = useApp();
  return (
    <div className="min-h-screen bg-light-background text-light-on-background">
      <Navbar />
      <Toast toasts={toasts} onRemove={id => setToasts(prev => prev.filter(t => t.id !== id))} />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/analyze-job" element={<AnalyzeJob />} />
        <Route path="/skill-gap-roadmap" element={<SkillGapRoadmap />} />
        <Route path="/interview-prep" element={<InterviewPrep />} />
        <Route path="/resume-matcher" element={<ResumeMatcher />} />
        <Route path="/compare-jobs" element={<CompareJobs />} />
        <Route path="/career-paths" element={<CareerPaths />} />
        <Route path="/my-progress" element={<MyProgress />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <RoutesWithToast />
      </BrowserRouter>
    </AppProvider>
  );
}