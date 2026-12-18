export const SKILLS = {
  python: { name: 'Python', aliases: ['python'], category: 'technical', hours: 20 },
  sql: { name: 'SQL', aliases: ['sql'], category: 'technical', hours: 12 },
  'rest apis': { name: 'REST APIs', aliases: ['rest apis', 'rest api', 'restful apis', 'restful api', 'restful services'], category: 'technical', hours: 10 },
  fastapi: { name: 'FastAPI', aliases: ['fastapi'], category: 'technical', hours: 8 },
  docker: { name: 'Docker', aliases: ['docker'], category: 'technical', hours: 6 },
  git: { name: 'Git', aliases: ['git', 'github', 'version control'], category: 'technical', hours: 4 },
  react: { name: 'React', aliases: ['react', 'jsx'], category: 'technical', hours: 18 },
  excel: { name: 'Excel', aliases: ['excel', 'google sheets', 'spreadsheets'], category: 'technical', hours: 6 },
  seo: { name: 'SEO & Keyword Research', aliases: ['seo', 'keyword research', 'search engine optimization'], category: 'technical', hours: 10 },
  figma: { name: 'Figma', aliases: ['figma', 'ui design', 'user interface design'], category: 'technical', hours: 12 },
  css: { name: 'CSS', aliases: ['css', 'html/css', 'html and css'], category: 'technical', hours: 12 },
  javascript: { name: 'JavaScript', aliases: ['javascript', 'js'], category: 'technical', hours: 20 },
  testing: { name: 'pytest / Testing', aliases: ['pytest', 'unit test', 'unit tests', 'testing'], category: 'technical', hours: 6 },
  'data analysis': { name: 'Data Analysis', aliases: ['data analysis', 'data cleaning', 'data analytics'], category: 'technical', hours: 15 },
  aws: { name: 'Cloud / AWS', aliases: ['aws', 'amazon web services', 'cloud', 'azure'], category: 'technical', hours: 20 },
  'machine learning': { name: 'Machine Learning', aliases: ['machine learning', 'machine-learning', 'ml', 'ai'], category: 'technical', hours: 30 },
  'social media': { name: 'Social Media', aliases: ['social media', 'social marketing'], category: 'technical', hours: 8 },
  reporting: { name: 'Reporting & Dashboards', aliases: ['reporting', 'reports', 'dashboards'], category: 'technical', hours: 6 },
  'ui design': { name: 'UI Design', aliases: ['ui design', 'user interface', 'interface design'], category: 'technical', hours: 12 },
  content: { name: 'Content Creation', aliases: ['content creation', 'content', 'blog writing', 'copy'], category: 'soft', hours: 0 },
  research: { name: 'Research', aliases: ['research', 'user research'], category: 'soft', hours: 0 },
  communication: { name: 'Communication', aliases: ['communication', 'communicate', 'written communication', 'verbal communication', 'stakeholder communication'], category: 'soft', hours: 0 },
  'problem solving': { name: 'Problem Solving', aliases: ['problem solving', 'problem-solving', 'analytical thinking', 'troubleshooting'], category: 'soft', hours: 0 },
  teamwork: { name: 'Teamwork', aliases: ['teamwork', 'team player', 'collaboration', 'collaborative', 'cross-functional'], category: 'soft', hours: 0 },
  writing: { name: 'Content Writing', aliases: ['content writing', 'copywriting', 'writing', 'content creator'], category: 'soft', hours: 0 },
  'project management': { name: 'Project Management', aliases: ['project management', 'roadmap', 'planning', 'prioritization'], category: 'soft', hours: 0 },
};

export const DEFAULT_PROFILE = {
  python: 90, git: 85, 'problem solving': 85, communication: 100, teamwork: 90,
  sql: 55, 'rest apis': 50, fastapi: 30, docker: 15, react: 55, excel: 70, seo: 45,
  figma: 30, testing: 15, 'data analysis': 25, css: 60, javascript: 40, writing: 65,
  'project management': 50, aws: 10, 'machine learning': 5,
};

export const DEFAULT_CHECKLIST = {
  'sql-basics': true, 'api-build': true, 'api-tests': false, 'star-stories': false,
};

export const TASK_HOURS = {
  'sql-basics': 4, 'api-build': 4, 'api-tests': 3, 'star-stories': 2,
};

export function normalizeText(value) {
  return String(value).toLowerCase().replace(/\s+/g, ' ').trim();
}

export function extractSkills(text) {
  const source = normalizeText(text);
  const found = [];
  Object.keys(SKILLS).forEach((key) => {
    const skill = SKILLS[key];
    const hit = skill.aliases.some((alias) => {
      const a = normalizeText(alias);
      if (a.length < 3) return false;
      const pattern = new RegExp('(^|[^a-z0-9])' + a.replace(/\s+/g, '\\s+') + '([^a-z0-9]|$)');
      return pattern.test(source);
    });
    if (hit) found.push(key);
  });
  return found;
}

export function clamp(n, min, max) { return Math.min(max, Math.max(min, n)); }
export function round1(n) { return Math.round(n * 10) / 10; }