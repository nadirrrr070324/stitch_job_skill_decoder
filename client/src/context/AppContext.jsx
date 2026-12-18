import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { SKILLS, DEFAULT_PROFILE, DEFAULT_CHECKLIST, extractSkills } from '../utils/skills';
import { computeReadiness, detectJobKey, deriveTitle, customResponsibilities, customQualifications } from '../utils/helpers';
import { JOBS } from '../utils/jobs';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const [profile, setProfileState] = useState(() => {
    try { return { ...DEFAULT_PROFILE, ...JSON.parse(localStorage.getItem('jsd_profile') || '{}') }; } catch { return { ...DEFAULT_PROFILE }; }
  });
  const [checklist, setChecklistState] = useState(() => {
    try { return { ...DEFAULT_CHECKLIST, ...JSON.parse(localStorage.getItem('jsd_checklist') || '{}') }; } catch { return { ...DEFAULT_CHECKLIST }; }
  });
  const [interview, setInterviewState] = useState(() => {
    try { return JSON.parse(localStorage.getItem('jsd_interview') || '{}'); } catch { return {}; }
  });
  const [resume, setResumeState] = useState(() => {
    try { return JSON.parse(localStorage.getItem('jsd_resume') || 'null'); } catch { return null; }
  });
  const [analysis, setAnalysisState] = useState(() => {
    try { return JSON.parse(localStorage.getItem('jsd_analysis') || 'null'); } catch { return null; }
  });

  useEffect(() => {
    try {
      localStorage.setItem('jsd_profile', JSON.stringify(profile));
      localStorage.setItem('jsd_checklist', JSON.stringify(checklist));
      localStorage.setItem('jsd_interview', JSON.stringify(interview));
      if (resume) localStorage.setItem('jsd_resume', JSON.stringify(resume));
      else localStorage.removeItem('jsd_resume');
      if (analysis) localStorage.setItem('jsd_analysis', JSON.stringify(analysis));
      else localStorage.removeItem('jsd_analysis');
    } catch {
      // The app remains usable when browser storage is unavailable or full.
    }
  }, [profile, checklist, interview, resume, analysis]);

  const showToast = (message, type = 'success') => {
    const id = Date.now() + Math.random();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3600);
  };

  const matchedSkills = (jobLike) => {
    const keys = [...new Set([...(jobLike.required || []), ...(jobLike.preferred || []), ...(jobLike.soft || [])])];
    return keys.filter(k => (profile[k] || 0) >= 70);
  };
  const partialSkills = (jobLike, low = 30, high = 70) => {
    const keys = [...new Set([...(jobLike.required || []), ...(jobLike.preferred || []), ...(jobLike.soft || [])])];
    return keys.filter(k => { const lvl = profile[k] || 0; return lvl >= low && lvl < high; });
  };
  const missingSkills = (jobLike, low = 30) => {
    const keys = [...new Set([...(jobLike.required || []), ...(jobLike.preferred || []), ...(jobLike.soft || [])])];
    return keys.filter(k => (profile[k] || 0) < low);
  };

  const analyzeText = useCallback((text) => {
    const clean = String(text || '').trim();
    const jobKey = detectJobKey(clean);
    const job = jobKey ? JOBS[jobKey] : null;
    const foundKeys = extractSkills(clean);
    let skills, required, preferred, soft, responsibilities, qualifications;
    if (job) {
      skills = job.skills.slice();
      required = job.required.slice();
      preferred = job.preferred.slice();
      soft = job.soft.slice();
      responsibilities = job.responsibilities.slice();
      qualifications = job.qualifications;
    } else {
      skills = foundKeys.slice(0, 12);
      required = skills.filter(k => SKILLS[k].category === 'technical');
      preferred = [];
      soft = skills.filter(k => SKILLS[k].category === 'soft');
      responsibilities = customResponsibilities(skills);
      qualifications = customQualifications(clean);
    }
    const skillItems = skills.map(key => ({
      key, name: SKILLS[key].name, level: profile[key] || 0,
      status: required.includes(key) ? 'Required' : preferred.includes(key) ? 'Preferred' : soft.includes(key) ? 'Soft Skill' : 'Recommended',
      hours: SKILLS[key].hours,
    }));
    const totalHours = skillItems.reduce((sum, item) => sum + item.hours, 0);
    const jobLike = { required, preferred, soft };
    return {
      jobKey: job ? job.name : null,
      title: job ? job.name : deriveTitle(clean),
      text: clean,
      skills: skillItems,
      required, preferred, soft, responsibilities, qualifications,
      readiness: computeReadiness(jobLike, profile),
      hours: totalHours,
    };
  }, [profile]);

  const setProfile = (val) => setProfileState(typeof val === 'function' ? val(profile) : val);
  const setChecklist = (val) => setChecklistState(typeof val === 'function' ? val(checklist) : val);
  const setInterview = (val) => setInterviewState(typeof val === 'function' ? val(interview) : val);
  const setResume = (val) => setResumeState(val);
  const setAnalysis = (val) => setAnalysisState(val);

  const value = {
    profile, setProfile,
    checklist, setChecklist,
    interview, setInterview,
    resume, setResume,
    analysis, setAnalysis,
    toasts, setToasts, showToast,
    matchedSkills, partialSkills, missingSkills,
    analyzeText, extractSkills, JOBS, SKILLS, DEFAULT_PROFILE, DEFAULT_CHECKLIST,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};