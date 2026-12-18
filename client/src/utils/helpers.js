import { DEFAULT_PROFILE, clamp, round1 } from './skills';

export function computeReadiness(jobLike, profile = DEFAULT_PROFILE) {
  const average = (keys, fallback = []) => {
    const values = keys.length ? keys : fallback;
    return values.length ? values.reduce((sum, key) => sum + (Number(profile[key]) || 0), 0) / values.length : 0;
  };
  const required = average(jobLike.required || []);
  const preferred = average(jobLike.preferred || []);
  const soft = average(jobLike.soft || [], ['communication', 'problem solving']);
  const total = (jobLike.preferred || []).length
    ? required * 0.7 + preferred * 0.15 + soft * 0.15
    : required * 0.8 + soft * 0.2;
  return {
    total: round1(clamp(total, 0, 100)),
    required: round1(required),
    preferred: round1(preferred),
    soft: round1(soft),
  };
}

export function detectJobKey(text) {
  const value = String(text || '').toLowerCase();
  const rules = [
    ['product design', 'product-design-intern'],
    ['content marketing', 'content-marketing-intern'],
    ['frontend', 'frontend-intern'],
    ['qa automation', 'qa-automation-intern'],
    ['qa ', 'qa-automation-intern'],
    ['data analyst', 'data-analyst-intern'],
    ['digital marketing', 'marketing-intern'],
    ['software development', 'software-dev-intern'],
    ['software dev', 'software-dev-intern'],
    ['software engineer', 'software-dev-intern'],
    ['backend', 'backend-python-intern'],
    ['marketing', 'marketing-intern'],
  ];
  for (const [needle, key] of rules) {
    if (value.includes(needle)) return key;
  }
  return null;
}

export function deriveTitle(text) {
  const firstLine = String(text).split('\n').map(l => l.trim()).find(l => l.length > 3);
  if (!firstLine) return 'Custom Job Role';
  const clean = firstLine.split('·')[0].split('-')[0].trim();
  return clean.length > 90 ? clean.slice(0, 87) + '...' : clean;
}

export const RESPONSIBILITY_CUES = [
  ['python', 'Write backend endpoints and application logic in Python.'],
  ['sql', 'Query and update data in relational databases with SQL.'],
  ['rest apis', 'Design and consume REST APIs to connect services.'],
  ['git', 'Share code and updates using Git and pull requests.'],
  ['fastapi', 'Build fast, typed web APIs with FastAPI.'],
  ['docker', 'Containerize applications so they run consistently.'],
  ['react', 'Build interactive user interfaces with React components.'],
  ['excel', 'Build spreadsheets, models, and reports in Excel.'],
  ['seo', 'Research keywords and improve search visibility.'],
  ['figma', 'Create interfaces and design components in Figma.'],
  ['communication', 'Communicate ideas clearly with teammates and stakeholders.'],
  ['problem solving', 'Diagnose problems and choose practical solutions.'],
  ['teamwork', 'Collaborate with others to deliver shared goals.'],
  ['testing', 'Write and run automated tests for reliable code.'],
  ['data analysis', 'Clean, explore, and report on data to guide decisions.'],
  ['css', 'Style and structure web pages with CSS.'],
  ['javascript', 'Add interactivity and behavior to web pages.'],
  ['writing', 'Write clear, engaging content for the target audience.'],
  ['project management', 'Plan, track, and deliver work on schedule.'],
  ['aws', 'Deploy and manage applications on cloud infrastructure.'],
  ['machine learning', 'Build models that learn patterns from data.'],
];

export function customResponsibilities(foundKeys) {
  const picked = RESPONSIBILITY_CUES.filter(([key]) => foundKeys.includes(key))
    .slice(0, 4).map(([, text]) => text);
  if (picked.length) return picked;
  return [
    'Contribute to team goals and deliver assigned work on time.',
    'Communicate clearly and ask questions when blocked.',
    'Learn the tools and processes needed for the role.',
  ];
}

export function customQualifications(text) {
  const value = String(text);
  const durationMatch = value.match(/(\d+)\s*(?:-|\s)?\s*(months?|yrs?|years?)/i);
  const duration = durationMatch
    ? `${durationMatch[1]} ${/year/i.test(durationMatch[2]) ? 'Years' : 'Months'}`
    : 'Not specified';
  const locationKeys = ['Bengaluru', 'Bangalore', 'Pune', 'Delhi', 'Mumbai', 'Gurgaon', 'Noida', 'Hyderabad', 'Chennai', 'Remote', 'Hybrid', 'On-site', 'Onsite'];
  const location = locationKeys.find(p => new RegExp(p, 'i').test(value)) || 'Not specified';
  const stipendMatch = value.match(/(?:INR|₹|Rs\.?)\s?[\d,]+(?:\s*(?:per\s?)?(?:month|mo|year|yr)?)?/i) ||
    value.match(/\$[\d,]+(?:\s*(?:per\s?)?(?:month|mo|year|yr)?)?/i);
  const stipend = stipendMatch ? stipendMatch[0].replace(/\s+/g, ' ').trim() : 'Not specified';
  let education = 'Not specified';
  if (/b\.?(?:tech|sc|bca|e\.?ng\.?ineering)\b/i.test(value) || /bachelor/i.test(value)) education = 'B.Tech / Degree';
  else if (/degree|diploma|student|fresher/i.test(value)) education = 'Degree / Recent Graduate';
  let experience = 'Not specified';
  if (/fresher|entry[\s-]*level|0[\s-]*years?/i.test(value)) experience = 'Fresher / entry level';
  else {
    const expMatch = value.match(/(\d+)\s*\+?\s*years?/i);
    if (expMatch) experience = `${expMatch[1]}+ years`;
  }
  return { Education: education, Experience: experience, Duration: duration, Location: location, Stipend: stipend };
}