(function () {
  'use strict';

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const clamp = (n, min, max) => Math.min(max, Math.max(min, n));
  const round1 = (n) => Math.round(n * 10) / 10;

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function storeGet(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (error) {
      return fallback;
    }
  }

  function storeSet(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      /* Ignore private-mode storage failures. */
    }
  }

  function storeRemove(key) {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      /* Ignore. */
    }
  }

  const PROFILE_KEY = 'jsd_profile';
  const CHECKLIST_KEY = 'jsd_checklist';
  const INTERVIEW_KEY = 'jsd_interview';
  const RESUME_KEY = 'jsd_resume';
  const ANALYSIS_KEY = 'jsd_analysis';

  const DEFAULT_PROFILE = {
    python: 90,
    git: 85,
    'problem solving': 85,
    communication: 100,
    teamwork: 90,
    sql: 55,
    'rest apis': 50,
    fastapi: 30,
    docker: 15,
    react: 55,
    excel: 70,
    seo: 45,
    figma: 30,
    testing: 15,
    'data analysis': 25,
    css: 60,
    javascript: 40,
    writing: 65,
    'project management': 50,
    aws: 10,
    'machine learning': 5
  };

  const TASK_HOURS = {
    'sql-basics': 4,
    'api-build': 4,
    'api-tests': 3,
    'star-stories': 2
  };

  const DEFAULT_CHECKLIST = {
    'sql-basics': true,
    'api-build': true,
    'api-tests': false,
    'star-stories': false
  };

  const state = {
    profile: Object.assign({}, DEFAULT_PROFILE, storeGet(PROFILE_KEY, {}) || {}),
    checklist: Object.assign({}, DEFAULT_CHECKLIST, storeGet(CHECKLIST_KEY, {}) || {}),
    interview: storeGet(INTERVIEW_KEY, {}) || {},
    resume: storeGet(RESUME_KEY, null),
    analysis: storeGet(ANALYSIS_KEY, null)
  };

  function persist() {
    storeSet(PROFILE_KEY, state.profile);
    storeSet(CHECKLIST_KEY, state.checklist);
    storeSet(INTERVIEW_KEY, state.interview);
    if (state.resume) storeSet(RESUME_KEY, state.resume);
    else storeRemove(RESUME_KEY);
    if (state.analysis) storeSet(ANALYSIS_KEY, state.analysis);
    else storeRemove(ANALYSIS_KEY);
  }

  const SKILLS = {
    python: {
      name: 'Python',
      aliases: ['python'],
      category: 'technical',
      hours: 20,
      description: 'Beginner-friendly language for backend logic.'
    },
    sql: {
      name: 'SQL',
      aliases: ['sql'],
      category: 'technical',
      hours: 12,
      description: 'Query and update data in relational tables.'
    },
    'rest apis': {
      name: 'REST APIs',
      aliases: ['rest apis', 'rest api', 'restful apis', 'restful api', 'restful services'],
      category: 'technical',
      hours: 10,
      description: 'Connect frontend apps to server endpoints.'
    },
    fastapi: {
      name: 'FastAPI',
      aliases: ['fastapi'],
      category: 'technical',
      hours: 8,
      description: 'Modern Python toolkit for fast web APIs.'
    },
    docker: {
      name: 'Docker',
      aliases: ['docker'],
      category: 'technical',
      hours: 6,
      description: 'Containerize apps for consistent runs.'
    },
    git: {
      name: 'Git',
      aliases: ['git', 'github', 'version control'],
      category: 'technical',
      hours: 4,
      description: 'Track and share code changes.'
    },
    react: {
      name: 'React',
      aliases: ['react', 'jsx'],
      category: 'technical',
      hours: 18,
      description: 'Build user interfaces with components.'
    },
    excel: {
      name: 'Excel',
      aliases: ['excel', 'google sheets', 'spreadsheets'],
      category: 'technical',
      hours: 6,
      description: 'Build spreadsheets, models, and reports.'
    },
    seo: {
      name: 'SEO & Keyword Research',
      aliases: ['seo', 'keyword research', 'search engine optimization'],
      category: 'technical',
      hours: 10,
      description: 'Research keywords and improve search visibility.'
    },
    figma: {
      name: 'Figma',
      aliases: ['figma', 'ui design', 'user interface design'],
      category: 'technical',
      hours: 12,
      description: 'Create interfaces and design systems.'
    },
    css: {
      name: 'CSS',
      aliases: ['css', 'html/css', 'html and css'],
      category: 'technical',
      hours: 12,
      description: 'Style and structure web pages.'
    },
    javascript: {
      name: 'JavaScript',
      aliases: ['javascript', 'js'],
      category: 'technical',
      hours: 20,
      description: 'Add interactivity to web pages.'
    },
    testing: {
      name: 'pytest / Testing',
      aliases: ['pytest', 'unit test', 'unit tests', 'testing'],
      category: 'technical',
      hours: 6,
      description: 'Write automated tests for reliable code.'
    },
    'data analysis': {
      name: 'Data Analysis',
      aliases: ['data analysis', 'data cleaning', 'data analytics'],
      category: 'technical',
      hours: 15,
      description: 'Clean, explore, and report on data.'
    },
    aws: {
      name: 'Cloud / AWS',
      aliases: ['aws', 'amazon web services', 'cloud', 'azure'],
      category: 'technical',
      hours: 20,
      description: 'Deploy and manage cloud services.'
    },
'machine learning': {
      name: 'Machine Learning',
      aliases: ['machine learning', 'machine-learning', 'ml', 'ai'],
      category: 'technical',
      hours: 30,
      description: 'Build models that learn from data.'
    },
    'social media': {
      name: 'Social Media',
      aliases: ['social media', 'social marketing'],
      category: 'technical',
      hours: 8,
      description: 'Plan and grow social channels.'
    },
    reporting: {
      name: 'Reporting & Dashboards',
      aliases: ['reporting', 'reports', 'dashboards'],
      category: 'technical',
      hours: 6,
      description: 'Build clear reports and dashboards.'
    },
    'ui design': {
      name: 'UI Design',
      aliases: ['ui design', 'user interface', 'interface design'],
      category: 'technical',
      hours: 12,
      description: 'Design functional, user-friendly screens.'
    },
    content: {
      name: 'Content Creation',
      aliases: ['content creation', 'content', 'blog writing', 'copy'],
      category: 'soft',
      hours: 0,
      description: 'Create written and visual content.'
    },
    research: {
      name: 'Research',
      aliases: ['research', 'user research'],
      category: 'soft',
      hours: 0,
      description: 'Gather and synthesize information.'
    },
    communication: {
      name: 'Communication',
      aliases: ['communication', 'communicate', 'written communication', 'verbal communication', 'stakeholder communication'],
      category: 'soft',
      hours: 0,
      description: 'Explain ideas clearly and collaborate.'
    },
    'problem solving': {
      name: 'Problem Solving',
      aliases: ['problem solving', 'problem-solving', 'analytical thinking', 'troubleshooting'],
      category: 'soft',
      hours: 0,
      description: 'Diagnose issues and choose effective solutions.'
    },
    teamwork: {
      name: 'Teamwork',
      aliases: ['teamwork', 'team player', 'collaboration', 'collaborative', 'cross-functional'],
      category: 'soft',
      hours: 0,
      description: 'Work well with others toward shared goals.'
    },
    writing: {
      name: 'Content Writing',
      aliases: ['content writing', 'copywriting', 'writing', 'content creator'],
      category: 'soft',
      hours: 0,
      description: 'Write clear, engaging content for an audience.'
    },
    'project management': {
      name: 'Project Management',
      aliases: ['project management', 'roadmap', 'planning', 'prioritization'],
      category: 'soft',
      hours: 0,
      description: 'Plan, track, and deliver work.'
    }
  };

  function normalizeText(value) {
    return String(value).toLowerCase().replace(/\s+/g, ' ').trim();
  }

  function extractSkills(text) {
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

  const JOBS = {
    'software-dev-intern': {
      name: 'Software Development Intern',
      short: 'Software Dev Intern',
      level: 'Internship',
      location: 'Bengaluru / Hybrid',
      duration: '6 Months',
      stipend: 'INR 25,000/mo',
      skills: ['python', 'sql', 'rest apis', 'git', 'fastapi', 'docker'],
      required: ['python', 'sql', 'rest apis', 'git'],
      preferred: ['fastapi', 'docker'],
      soft: ['communication', 'problem solving'],
      prepHours: 38,
      resumeKeywords: ['python', 'sql', 'git', 'react', 'communication', 'rest apis', 'fastapi'],
      responsibilities: [
        'Write backend endpoints with Python and REST APIs.',
        'Query and update app tables using SQL.',
        'Share updates via Git pull requests and write tests.'
      ],
      qualifications: {
        Education: 'B.Tech / CS Degree',
        Experience: 'Not specified',
        Duration: '6 Months',
        Location: 'Bengaluru / Hybrid',
        Stipend: 'INR 25,000/mo'
      },
      jd: 'Software Development Intern · Bengaluru / Hybrid · 6 Months · INR 25,000/month. Build and maintain backend endpoints using Python and REST APIs. Write SQL queries and collaborate using Git. Strong communication and problem solving skills.'
    },
    'marketing-intern': {
      name: 'Digital Marketing Intern',
      short: 'Digital Marketing Intern',
      level: 'Internship',
      location: 'Remote / India',
      duration: '3 Months',
      stipend: 'INR 12,000/mo',
      skills: ['excel', 'seo', 'communication', 'teamwork', 'figma'],
      required: ['excel', 'seo', 'communication'],
      preferred: ['figma', 'teamwork'],
      soft: ['communication', 'problem solving'],
      prepHours: 22,
      resumeKeywords: ['excel', 'seo', 'communication', 'writing', 'teamwork', 'figma', 'social media'],
      responsibilities: [
        'Research keywords and manage content calendars.',
        'Create reports in Excel and track campaign performance.',
        'Support social posts and basic creative briefs in Figma.'
      ],
      qualifications: {
        Education: 'Any Degree / Recent Graduate',
        Experience: 'Not specified',
        Duration: '3 Months',
        Location: 'Remote / India',
        Stipend: 'INR 12,000/mo'
      },
      jd: 'Digital Marketing Intern · Remote / India · 3 Months · INR 12,000/month. Research keywords and manage content calendars. Create reports in Excel and track campaign performance. Support social posts and basic creative briefs in Figma. Strong written communication and teamwork.'
    },
    'data-analyst-intern': {
      name: 'Junior Data Analyst',
      short: 'Junior Data Analyst',
      level: 'Internship',
      location: 'Hybrid / India',
      duration: '6 Months',
      stipend: 'INR 18,000/mo',
      skills: ['sql', 'python', 'excel', 'data analysis', 'communication'],
      required: ['sql', 'excel', 'data analysis'],
      preferred: ['python', 'communication'],
      soft: ['communication', 'problem solving'],
      prepHours: 30,
      resumeKeywords: ['sql', 'excel', 'data analysis', 'python', 'communication', 'problem solving', 'reporting'],
      responsibilities: [
        'Clean and explore datasets with SQL and spreadsheets.',
        'Build clear reports and dashboards for product teams.',
        'Explain findings in plain language to stakeholders.'
      ],
      qualifications: {
        Education: 'B.Tech / Bachelor\'s in Analytics or Related Field',
        Experience: 'Fresher / 0–1 years',
        Duration: '6 Months',
        Location: 'Hybrid / India',
        Stipend: 'INR 18,000/mo'
      },
      jd: 'Junior Data Analyst · Hybrid / India · 6 Months · INR 18,000/month. Clean and explore datasets with SQL and spreadsheets. Build clear reports and dashboards for product teams. Explain findings in plain language to stakeholders. Skills in Excel, data analysis, and Python are preferred.'
    },
    'qa-automation-intern': {
      name: 'QA Automation Intern',
      short: 'QA Automation Intern',
      level: 'Internship',
      location: 'On-site / India',
      duration: '6 Months',
      stipend: 'INR 20,000/mo',
      skills: ['python', 'testing', 'git', 'rest apis', 'docker'],
      required: ['python', 'testing', 'git'],
      preferred: ['rest apis', 'docker'],
      soft: ['problem solving', 'communication'],
      prepHours: 28,
      resumeKeywords: ['python', 'testing', 'git', 'rest apis', 'docker', 'communication', 'problem solving'],
      responsibilities: [
        'Test web apps and APIs using Python and pytest.',
        'Maintain test scripts and Git-based CI workflows.',
        'Report bugs and verify fixes with clear steps.'
      ],
      qualifications: {
        Education: 'B.Tech / CS or Testing Background',
        Experience: 'Not specified',
        Duration: '6 Months',
        Location: 'On-site / India',
        Stipend: 'INR 20,000/mo'
      },
      jd: 'QA Automation Intern · On-site / India · 6 Months · INR 20,000/month. Test web apps and APIs using Python, pytest, and Git-based CI workflows. Work with REST APIs and Docker. Strong problem solving and communication skills.'
    },
    'backend-python-intern': {
      name: 'Backend Python Intern',
      short: 'Backend Python Intern',
      level: 'Internship',
      location: 'Hybrid / India',
      duration: '6 Months',
      stipend: 'INR 24,000/mo',
      skills: ['python', 'rest apis', 'sql', 'docker', 'git'],
      required: ['python', 'rest apis', 'sql'],
      preferred: ['docker', 'git'],
      soft: ['problem solving', 'communication'],
      prepHours: 34,
      resumeKeywords: ['python', 'rest apis', 'sql', 'docker', 'git', 'communication', 'problem solving'],
      responsibilities: [
        'Build and maintain REST APIs with Python.',
        'Write queries and design simple database schemas.',
        'Containerize services and collaborate through Git.'
      ],
      qualifications: {
        Education: 'B.Tech / CS Degree',
        Experience: 'Not specified',
        Duration: '6 Months',
        Location: 'Hybrid / India',
        Stipend: 'INR 24,000/mo'
      },
      jd: 'Backend Python Intern · Hybrid / India · 6 Months · INR 24,000/month. Build and maintain REST APIs with Python. Write queries and design simple database schemas. Containerize services and collaborate through Git. Strong problem solving and communication skills.'
    },
    'product-design-intern': {
      name: 'Product Design Intern',
      short: 'Product Design Intern',
      level: 'Internship',
      location: 'Remote / India',
      duration: '3 Months',
      stipend: 'INR 15,000/mo',
      skills: ['figma', 'communication', 'teamwork', 'css'],
      required: ['figma', 'communication'],
      preferred: ['teamwork', 'css'],
      soft: ['communication', 'problem solving'],
      prepHours: 20,
      resumeKeywords: ['figma', 'communication', 'teamwork', 'css', 'ui design', 'problem solving', 'research'],
      responsibilities: [
        'Create interfaces and design components in Figma.',
        'Research user needs and turn insights into flows.',
        'Collaborate with engineers and iterate on feedback.'
      ],
      qualifications: {
        Education: 'Design / Related Field or Portfolio',
        Experience: 'Not specified',
        Duration: '3 Months',
        Location: 'Remote / India',
        Stipend: 'INR 15,000/mo'
      },
      jd: 'Product Design Intern · Remote / India · 3 Months · INR 15,000/month. Create interfaces and design components in Figma. Research user needs and turn insights into flows. Collaborate with engineers and iterate on feedback. Strong communication and teamwork.'
    },
    'content-marketing-intern': {
      name: 'Content Marketing Intern',
      short: 'Content Marketing Intern',
      level: 'Internship',
      location: 'Remote / India',
      duration: '3 Months',
      stipend: 'INR 12,000/mo',
      skills: ['seo', 'writing', 'communication', 'excel'],
      required: ['seo', 'writing', 'communication'],
      preferred: ['excel'],
      soft: ['communication', 'project management'],
      prepHours: 18,
      resumeKeywords: ['seo', 'writing', 'communication', 'excel', 'content', 'research', 'teamwork'],
      responsibilities: [
        'Research keywords and draft blog/social content.',
        'Edit and schedule posts with the marketing team.',
        'Track performance in simple reports and spreadsheets.'
      ],
      qualifications: {
        Education: 'Any Degree / Strong Writing Portfolio',
        Experience: 'Not specified',
        Duration: '3 Months',
        Location: 'Remote / India',
        Stipend: 'INR 12,000/mo'
      },
      jd: 'Content Marketing Intern · Remote / India · 3 Months · INR 12,000/month. Research keywords and draft blog/social content. Edit and schedule posts with the marketing team. Track performance in simple reports and spreadsheets. Strong writing and communication.'
    },
    'frontend-intern': {
      name: 'Frontend Web Intern',
      short: 'Frontend Web Intern',
      level: 'Internship',
      location: 'On-site / India',
      duration: '6 Months',
      stipend: 'INR 22,000/mo',
      skills: ['javascript', 'css', 'react', 'git', 'rest apis'],
      required: ['javascript', 'css', 'react'],
      preferred: ['git', 'rest apis'],
      soft: ['communication', 'problem solving'],
      prepHours: 32,
      resumeKeywords: ['javascript', 'css', 'react', 'git', 'rest apis', 'communication', 'problem solving'],
      responsibilities: [
        'Build responsive pages with JavaScript, CSS, and React.',
        'Connect the UI to backend REST APIs.',
        'Share components and fixes through Git.'
      ],
      qualifications: {
        Education: 'B.Tech / Bootcamp / Portfolio',
        Experience: 'Not specified',
        Duration: '6 Months',
        Location: 'On-site / India',
        Stipend: 'INR 22,000/mo'
      },
      jd: 'Frontend Web Intern · On-site / India · 6 Months · INR 22,000/month. Build responsive pages with JavaScript, CSS, and React. Connect the UI to backend REST APIs. Share components and fixes through Git. Strong communication and problem solving skills.'
    }
  };

  function computeReadiness(jobLike) {
    const avg = (list) => {
      if (!list.length) return 0;
      return list.reduce((sum, key) => sum + (state.profile[key] || 0), 0) / list.length;
    };
    const required = avg(jobLike.required || []);
    const preferred = avg(jobLike.preferred || []);
    const soft = avg(jobLike.soft || ['communication', 'problem solving']);
    const hasPreferred = (jobLike.preferred || []).length > 0;
    const total = hasPreferred
      ? required * 0.7 + preferred * 0.15 + soft * 0.15
      : required * 0.8 + soft * 0.2;
    return {
      total: round1(clamp(total, 0, 100)),
      required: round1(required),
      preferred: round1(preferred),
      soft: round1(soft)
    };
  }

  function detectJobKey(text) {
    const value = normalizeText(text);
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
      ['marketing', 'marketing-intern']
    ];
    for (const [needle, key] of rules) {
      if (value.includes(needle)) return key;
    }
    return null;
  }

  function deriveTitle(text) {
    const firstLine = String(text).split('\n').map((line) => line.trim()).find((line) => line.length > 3);
    if (!firstLine) return 'Custom Job Role';
    const clean = firstLine.split('·')[0].split('-')[0].trim();
    return clean.length > 90 ? clean.slice(0, 87) + '...' : clean;
  }

  const RESPONSIBILITY_CUES = [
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
    ['machine learning', 'Build models that learn patterns from data.']
  ];

  function customResponsibilities(foundKeys) {
    const picked = RESPONSIBILITY_CUES.filter(([key]) => foundKeys.includes(key))
      .slice(0, 4)
      .map(([, text]) => text);
    if (picked.length) return picked;
    return [
      'Contribute to team goals and deliver assigned work on time.',
      'Communicate clearly and ask questions when blocked.',
      'Learn the tools and processes needed for the role.'
    ];
  }

  function customQualifications(text) {
    const value = String(text);
    const durationMatch = value.match(/(\d+)\s*(?:-|\s)?\s*(months?|yrs?|years?)/i);
    const duration = durationMatch
      ? `${durationMatch[1]} ${/year/i.test(durationMatch[2]) ? 'Years' : 'Months'}`
      : 'Not specified';

    const locationKeys = ['Bengaluru', 'Bangalore', 'Pune', 'Delhi', 'Mumbai', 'Gurgaon', 'Noida', 'Hyderabad', 'Chennai', 'Remote', 'Hybrid', 'On-site', 'Onsite'];
    const location = locationKeys.find((place) => new RegExp(place, 'i').test(value)) || 'Not specified';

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

  function analyzeText(text) {
    const clean = String(text || '').trim();
    const jobKey = detectJobKey(clean);
    const job = jobKey ? JOBS[jobKey] : null;
    const foundKeys = extractSkills(clean);

    let skills;
    let required;
    let preferred;
    let soft;
    let responsibilities;
    let qualifications;

    if (job) {
      skills = job.skills.slice();
      required = job.required.slice();
      preferred = job.preferred.slice();
      soft = job.soft.slice();
      responsibilities = job.responsibilities.slice();
      qualifications = job.qualifications;
    } else {
      skills = foundKeys.slice(0, 12);
      required = skills.filter((key) => SKILLS[key].category === 'technical');
      preferred = [];
      soft = skills.filter((key) => SKILLS[key].category === 'soft');
      responsibilities = customResponsibilities(skills);
      qualifications = customQualifications(clean);
    }

    const skillItems = skills.map((key) => {
      const status = required.includes(key) ? 'Required' : preferred.includes(key) ? 'Preferred' : soft.includes(key) ? 'Soft Skill' : 'Recommended';
      return { key, name: SKILLS[key].name, level: state.profile[key] || 0, status, hours: SKILLS[key].hours };
    });

    const totalHours = skillItems.reduce((sum, item) => sum + item.hours, 0);
    const jobLike = { required, preferred, soft };

    return {
      jobKey: job ? job.name : null,
      title: job ? job.name : deriveTitle(clean),
      text: clean,
      skills: skillItems,
      required,
      preferred,
      soft,
      responsibilities,
      qualifications,
      readiness: computeReadiness(jobLike),
      hours: totalHours
    };
  }

  function getAnalysis() {
    if (state.analysis && state.analysis.text) return state.analysis;
    return analyzeText(JOBS['software-dev-intern'].jd);
  }

  function getProfileLevel(key) {
    return state.profile[key] || 0;
  }

  function jobSkillKeys(jobLike) {
    return Array.from(new Set([...(jobLike.required || []), ...(jobLike.preferred || []), ...(jobLike.soft || [])]));
  }

  function matchedSkills(jobLike, threshold = 70) {
    return jobSkillKeys(jobLike).filter((key) => (state.profile[key] || 0) >= threshold);
  }

  function partialSkills(jobLike, low = 30, high = 70) {
    return jobSkillKeys(jobLike).filter((key) => {
      const level = state.profile[key] || 0;
      return level >= low && level < high;
    });
  }

  function missingSkills(jobLike, low = 30) {
    return jobSkillKeys(jobLike).filter((key) => (state.profile[key] || 0) < low);
  }

  function showToast(message, type) {
    let wrap = $('.toast-wrap');
    if (!wrap) {
      wrap = el('div', 'toast-wrap');
      document.body.appendChild(wrap);
    }
    const node = el('div', 'toast' + (type === 'error' ? ' is-error' : ''));
    node.innerHTML = `<span class="material-symbols-outlined" aria-hidden="true">${type === 'error' ? 'error' : 'check_circle'}</span><span>${escapeHtml(message)}</span>`;
    wrap.appendChild(node);
    setTimeout(() => {
      node.classList.add('is-out');
      setTimeout(() => node.remove(), 220);
    }, 3600);
  }

  function findButton(root, label) {
    return $$('button', root).find((button) => button.textContent.toLowerCase().includes(label.toLowerCase()));
  }

  function findArticle(root, needle, exclude) {
    return Array.from(root.querySelectorAll('article')).find((article) => {
      if (exclude && new RegExp(exclude, 'i').test(article.textContent)) return false;
      return new RegExp(needle, 'i').test(article.textContent);
    });
  }

  function statusClasses(status) {
    if (status === 'Required') return 'bg-light-error-container text-light-on-error-container';
    if (status === 'Preferred') return 'bg-light-surface-container-low text-light-primary';
    if (status === 'Soft Skill') return 'bg-light-secondary-container text-light-on-secondary-container';
    return 'bg-light-surface-container-low text-light-on-surface-variant';
  }

  function buildSkillCard(item) {
    const article = el('article', 'h-full p-gutter-lg rounded-xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col justify-between gap-gutter-sm');
    const header = el('div', 'flex items-center justify-between gap-gutter-sm');
    header.appendChild(el('span', 'font-title text-title-md text-light-on-surface', item.name));
    header.appendChild(el('span', `px-gutter-sm py-gutter-xs rounded-full font-label text-label-sm ${statusClasses(item.status)}`, item.status));
    const description = el('p', 'font-body text-body-md text-light-on-surface-variant', SKILLS[item.key].description);
    const footer = el('div', 'flex items-center justify-between gap-gutter-sm border-t border-light-outline-variant pt-gutter-sm');
    footer.appendChild(el('span', 'font-mono text-mono-sm text-light-on-surface-variant', item.hours ? `~${item.hours} hrs` : 'Soft skill'));
    footer.appendChild(el('span', 'font-mono text-mono-sm text-light-on-surface tabular-nums', `${item.level}% ready`));
    article.append(header, description, footer);
    return article;
  }

  function buildEmptyCard(message) {
    const article = el('article', 'h-full p-gutter-lg rounded-xl bg-light-surface-container-low border border-light-outline-variant flex flex-col items-center justify-center gap-gutter-sm text-center');
    article.appendChild(el('span', 'material-symbols-outlined text-light-primary', 'search_off'));
    article.appendChild(el('span', 'font-title text-title-md text-light-on-surface', 'No skills detected'));
    article.appendChild(el('p', 'font-body text-body-md text-light-on-surface-variant', message));
    return article;
  }

  function buildExplainer(analysis) {
    const first = analysis.responsibilities && analysis.responsibilities[0];
    const skillNames = analysis.skills.slice(0, 3).map((item) => item.name).join(', ');
    return `${first || 'This role focuses on core team tasks.'} Your current readiness estimate is ${analysis.readiness.total}% based on the skills you have already built${skillNames ? ` (${skillNames})` : ''}. The remaining gap is a study plan, not a hiring guarantee.`;
  }

  function initAnalyze() {
    const textarea = $('textarea');
    if (!textarea) return;
    textarea.readOnly = false;
    textarea.maxLength = 6000;

    const analyzeBtn = findButton(document, 'Analyze Description');
    const sampleSoftwareBtn = findButton(document, 'Load Software Intern Sample');
    const sampleMarketingBtn = findButton(document, 'Load Marketing Intern Sample');
    const charNode = Array.from(document.querySelectorAll('.font-mono.text-mono-sm')).find((node) => node.textContent.includes('/ 6000 chars'));

    const params = new URLSearchParams(location.search);
    const paramJob = params.get('job');
    const presetKey = sessionStorage.getItem('jsd_preselect_job') || (paramJob && JOBS[paramJob] ? paramJob : null);
    if (presetKey) sessionStorage.removeItem('jsd_preselect_job');

    const initial = presetKey
      ? analyzeText(JOBS[presetKey].jd)
      : (state.analysis && state.analysis.text ? state.analysis : analyzeText(JOBS['software-dev-intern'].jd));
    textarea.value = initial.text;

    function updateCharCount() {
      if (!charNode) return;
      const length = textarea.value.length;
      charNode.textContent = `${length} / 6000 chars`;
    }

    function render(analysis, scroll) {
      const outputArticle = findArticle(document, 'Daily Responsibilities');
      if (outputArticle) {
        const role = $('h2', outputArticle);
        if (role) role.textContent = analysis.title;
        const badge = outputArticle.querySelector('.rounded-full');
        if (badge) badge.textContent = analysis.jobKey ? 'Internship' : 'Custom Role';
        const explainer = outputArticle.querySelector('p');
        if (explainer) explainer.textContent = buildExplainer(analysis);
        const list = $('ul', outputArticle);
        if (list) {
          list.innerHTML = '';
          analysis.responsibilities.slice(0, 4).forEach((text) => {
            const item = el('li', 'flex items-center gap-gutter-sm');
            item.innerHTML = '<span class="material-symbols-outlined text-success" aria-hidden="true">check_circle</span>';
            item.appendChild(document.createTextNode(text));
            list.appendChild(item);
          });
        }
      }

      const qualArticle = findArticle(document, 'Qualifications', 'Daily Responsibilities');
      if (qualArticle) {
        const rows = $$('div.flex.justify-between', qualArticle);
        const setRow = (label, value) => {
          const row = rows.find((candidate) => {
            const labelNode = candidate.querySelector('span');
            return labelNode && labelNode.textContent.trim().toLowerCase() === label.toLowerCase();
          });
          if (row) {
            const valueNode = row.querySelectorAll('span')[1] || row.lastElementChild;
            if (valueNode) valueNode.textContent = value;
          } else {
            const rowEl = el('div', 'flex justify-between gap-gutter-sm border-b border-light-outline-variant pb-gutter-xs');
            rowEl.innerHTML = `<span class="font-label text-label-sm text-light-on-surface-variant">${escapeHtml(label)}</span>`;
            const valueEl = el('span', 'font-body text-body-md text-light-on-surface', value);
            rowEl.appendChild(valueEl);
            const container = rows.length ? rows[rows.length - 1].parentElement : qualArticle;
            if (container) container.appendChild(rowEl);
          }
        };
        setRow('Education', analysis.qualifications.Education);
        setRow('Experience', analysis.qualifications.Experience);
        setRow('Duration', analysis.qualifications.Duration);
        setRow('Location', analysis.qualifications.Location);
        setRow('Stipend', analysis.qualifications.Stipend);
      }

      const section = Array.from(document.querySelectorAll('section')).find((node) => /Extracted Technical Skills/i.test(node.textContent));
      const grid = section && $('#skills-grid', section);
      if (grid) {
        grid.innerHTML = '';
        if (!analysis.skills.length) {
          grid.appendChild(buildEmptyCard('Paste a job description with recognizable skills, or load one of the samples.'));
        } else {
          analysis.skills.slice(0, 9).forEach((item) => grid.appendChild(buildSkillCard(item)));
        }
      }

      if (scroll && outputArticle) outputArticle.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    function run() {
      const text = textarea.value.trim();
      if (!text) {
        showToast('Paste a job description or load a sample first.', 'error');
        textarea.focus();
        return;
      }
      if (text.length > 6000) {
        showToast('Keep the job description under 6000 characters.', 'error');
        return;
      }
      const analysis = analyzeText(text);
      state.analysis = analysis;
      persist();
      render(analysis, true);
      const missing = missingSkills(analysis);
      const suffix = missing.length ? ` ${missing.length} priority skill${missing.length > 1 ? 's' : ''} to build.` : '';
      showToast(`Decoded ${analysis.title}. Readiness ${analysis.readiness.total}%.${suffix}`);
    }

    if (analyzeBtn) analyzeBtn.addEventListener('click', run);
    if (sampleSoftwareBtn) {
      sampleSoftwareBtn.addEventListener('click', () => {
        textarea.value = JOBS['software-dev-intern'].jd;
        run();
      });
    }
    if (sampleMarketingBtn) {
      sampleMarketingBtn.addEventListener('click', () => {
        textarea.value = JOBS['marketing-intern'].jd;
        run();
      });
    }
    textarea.addEventListener('input', updateCharCount);

    render(initial, false);
    updateCharCount();
  }

  function updateProgressRow(root, label, value, fill, fillClass) {
    const labelNode = Array.from(root.querySelectorAll('span')).find((node) => node.textContent.trim() === label);
    if (!labelNode) return;
    const row = labelNode.parentElement;
    const valueNode = row && row.querySelector('.tabular-nums');
    if (valueNode) valueNode.textContent = `${value}%`;
    if (fill) {
      fill.style.width = `${clamp(value, 0, 100)}%`;
      fill.className = `h-full rounded-full progress-fill ${fillClass}`;
    }
  }

  function updateBox(root, label, value) {
    const box = Array.from(root.querySelectorAll('div')).find((candidate) => {
      if (candidate.children.length !== 2) return false;
      return candidate.textContent.trim().startsWith(label) && !!candidate.lastElementChild;
    });
    if (box && box.lastElementChild) box.lastElementChild.textContent = value;
  }

  function initSkillGap() {
    const analysis = getAnalysis();
    const jobLike = { required: analysis.required, preferred: analysis.preferred, soft: analysis.soft };
    const readiness = computeReadiness(jobLike);
    const section = Array.from(document.querySelectorAll('section')).find((node) => /Job Readiness Estimate/i.test(node.textContent));

    if (section) {
      const big = $('.text-display-lg', section);
      if (big) big.textContent = `${readiness.total}%`;

      const badge = $('.bg-success', section);
      if (badge) badge.textContent = `Matched: ${matchedSkills(jobLike).map((key) => SKILLS[key].name).join(', ') || 'none yet'}`;

      const bars = $$('.w-full.h-2.rounded-full', section);
      const fills = bars.map((bar) => bar.querySelector('div')).filter(Boolean);
      updateProgressRow(section, 'Required Skills (70%)', readiness.required, fills[0], 'bg-light-primary');
      updateProgressRow(section, 'Soft Skills (15%)', readiness.soft, fills[1], readiness.soft >= 70 ? 'bg-success' : 'bg-warning');

      updateBox(section, 'Matched Skills', matchedSkills(jobLike).map((key) => SKILLS[key].name).join(', ') || 'Nothing matched yet');
      updateBox(section, 'Partially Matched', partialSkills(jobLike).map((key) => SKILLS[key].name).join(', ') || 'No partial overlaps');
      updateBox(section, 'Missing Priorities', missingSkills(jobLike).map((key) => SKILLS[key].name).join(', ') || 'No missing priorities');
    }

    const keys = ['sql-basics', 'api-build', 'api-tests', 'star-stories'];
    const checkboxMap = {
      'sql-basics': 'check-sql-basics',
      'api-build': 'check-api-build',
      'api-tests': 'check-api-tests',
      'star-stories': 'check-star-stories'
    };
    
    keys.forEach((key) => {
      const box = document.getElementById(checkboxMap[key]);
      if (!box) return;
      box.checked = !!state.checklist[key];
      box.addEventListener('change', () => {
        state.checklist[key] = box.checked;
        persist();
        updateChecklistCount();
        showToast(box.checked ? 'Task marked complete. Progress saved locally.' : 'Task marked incomplete. Progress saved locally.');
      });
    });

    function updateChecklistCount() {
      const done = keys.filter((key) => state.checklist[key]).length;
      const count = Array.from(document.querySelectorAll('.font-mono.text-mono-sm')).find((node) => /\/ \d+ done/.test(node.textContent));
      if (count) count.textContent = `${done} / ${keys.length} done`;
    }
    updateChecklistCount();
  }

  function initProgress() {
    const keys = ['sql-basics', 'api-build', 'api-tests', 'star-stories'];
    const checkboxMap = {
      'sql-basics': 'check-sql-basics',
      'api-build': 'check-api-build',
      'api-tests': 'check-api-tests',
      'star-stories': 'check-star-stories'
    };
    const completedCount = () => keys.filter((key) => state.checklist[key]).length;
    const completedHours = () => keys.reduce((sum, key) => sum + (state.checklist[key] ? TASK_HOURS[key] : 0), 0);
    const totalHours = () => keys.reduce((sum, key) => sum + TASK_HOURS[key], 0);

    keys.forEach((key) => {
      const box = document.getElementById(checkboxMap[key]);
      if (!box) return;
      box.checked = !!state.checklist[key];
      box.addEventListener('change', () => {
        state.checklist[key] = box.checked;
        persist();
        updateProgress();
        showToast(box.checked ? 'Task completed and saved locally.' : 'Task marked incomplete and saved locally.');
      });
    });

    function updateProgress() {
      const pct = Math.round((completedHours() / totalHours()) * 100);
      const pctNode = Array.from(document.querySelectorAll('.font-mono.text-mono-sm')).find((node) => node.textContent.includes('% complete'));
      if (pctNode) pctNode.textContent = `${pct}% complete`;

      const pill = Array.from(document.querySelectorAll('span')).find((node) => /^\s*\d+\s*\/\s*\d+\s*Tasks Done/.test(node.textContent));
      if (pill) pill.textContent = `${completedCount()} / ${keys.length} Tasks Done`;
    }

    const headerRow = Array.from(document.querySelectorAll('div')).find((candidate) => {
      const heading = $('h2', candidate);
      const pct = $('.font-mono.text-mono-sm', candidate);
      return heading && /Active Learning Checklist/i.test(heading.textContent) && pct && /% complete/.test(pct.textContent) && candidate.classList.contains('flex');
    });

    if (headerRow) {
      const reset = el('button', 'inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:border-light-error font-label text-label-sm transition-colors');
      reset.type = 'button';
      reset.innerHTML = '<span class="material-symbols-outlined" aria-hidden="true">restart_alt</span> Reset Progress';
      reset.addEventListener('click', () => {
        if (!confirm('Reset all roadmap and progress tasks? This cannot be undone.')) return;
        keys.forEach((key) => { state.checklist[key] = false; });
        persist();
        keys.forEach((key) => {
          const box = document.getElementById(checkboxMap[key]);
          if (box) box.checked = false;
        });
        updateProgress();
        showToast('Progress reset. Your dashboard will update the next time you open it.');
      });
      headerRow.appendChild(reset);
    }

    updateProgress();
  }

  const SAMPLE_RESUME = `Aarav Sharma
B.Tech Computer Science — Delhi Technological University

Projects
- Student Dashboard: Built a React dashboard and used SQL queries to visualize student grades.
- Notes App: Developed a Python tool for organizing notes, wrote documentation, and used Git for version control.

Skills
Python, SQL, Git, React, Communication, Docker, Problem Solving, Teamwork

Education
B.Tech Computer Science, Delhi Technological University (expected 2027)`;

  function loadPdfJs() {
    return new Promise((resolve, reject) => {
      if (window.pdfjsLib) resolve();
      else {
        const script = document.createElement('script');
        script.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
        script.onload = () => {
          window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
          resolve();
        };
        script.onerror = () => reject(new Error('PDF reader could not be loaded.'));
        document.head.appendChild(script);
      }
    });
  }

  async function extractFileText(file) {
    const name = file.name.toLowerCase();
    if (name.endsWith('.pdf')) {
      await loadPdfJs();
      const data = await file.arrayBuffer();
      const pdf = await window.pdfjsLib.getDocument({ data }).promise;
      let text = '';
      for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
        const page = await pdf.getPage(pageNumber);
        const content = await page.getTextContent();
        text += content.items.map((item) => item.str).join(' ') + '\n';
      }
      return text;
    }
    return file.text();
  }

  function formatBytes(bytes) {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  function initResume() {
    const dropzone = $('.border-2.border-dashed');
    if (!dropzone) return;
    const nameEl = $('span.font-title', dropzone);
    const metaEl = $('span.font-label', dropzone);
    const matchBtn = findButton(dropzone, 'Match Resume');
    const scoreCard = findArticle(document, 'Resume-to-JD Score');
    const scoreEl = scoreCard && $('.text-display-lg', scoreCard);
    const scoreBar = scoreCard && $('.overflow-hidden', scoreCard);
    const scoreFill = scoreBar && scoreBar.firstElementChild;
    const scoreNote = scoreCard && $('p.body-md', scoreCard);

    const matchedCard = findArticle(document, 'Matched Keywords');
    const missingCard = findArticle(document, 'Missing Keywords');
    const suggestionCard = findArticle(document, 'Improvement Suggestions');

    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = '.pdf,.txt,.md,.json';
    fileInput.className = 'hidden';
    dropzone.appendChild(fileInput);

    const hint = el('span', 'font-label text-label-sm text-light-on-surface-variant', 'Click or drop a resume file to replace this sample.');
    dropzone.appendChild(hint);

    const sampleBtn = el('button', 'inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-label text-label-sm hover:border-light-primary transition-colors');
    sampleBtn.type = 'button';
    sampleBtn.innerHTML = '<span class="material-symbols-outlined" aria-hidden="true">restart_alt</span> Use sample resume';
    if (matchBtn && matchBtn.parentElement) matchBtn.parentElement.insertBefore(sampleBtn, matchBtn);

    let current = { name: 'Aarav_Sharma_Resume.pdf', size: 412 * 1024, text: SAMPLE_RESUME, source: 'sample' };

    function targetJob() {
      const jobName = state.analysis && state.analysis.jobKey;
      const jobKey = Object.keys(JOBS).find((key) => JOBS[key].name === jobName) || 'software-dev-intern';
      return JOBS[jobKey];
    }

    function updateCard(card, title, note) {
      if (!card) return;
      const heading = $('font-title.text-title-md', card);
      if (heading) heading.textContent = title;
      const paragraph = $('p.body-md', card);
      if (paragraph) paragraph.textContent = note;
    }

    function runMatch() {
      const job = targetJob();
      const target = job.resumeKeywords || job.skills;
      const resumeKeys = extractSkills(current.text);
      const matched = target.filter((key) => resumeKeys.includes(key));
      const missing = target.filter((key) => !resumeKeys.includes(key));
      const score = target.length ? round1((matched.length / target.length) * 100) : 0;

      if (scoreEl) scoreEl.textContent = `${score}%`;
      if (scoreFill) {
        scoreFill.style.width = `${clamp(score, 0, 100)}%`;
        scoreFill.className = `h-full rounded-full progress-fill ${score >= 70 ? 'bg-light-primary' : score >= 40 ? 'bg-warning' : 'bg-light-error'}`;
      }
      if (scoreNote) {
        scoreNote.textContent = `${matched.length} of ${target.length} target keywords found in your Education, Projects, and Skills sections.`;
      }

      if (matchedCard) {
        updateCard(matchedCard, matched.map((key) => SKILLS[key].name).join(', ') || 'No keywords matched yet', 'Detected in your resume text. Add more projects or tools to raise the match.');
      }
      if (missingCard) {
        updateCard(missingCard, missing.map((key) => SKILLS[key].name).join(', ') || 'No missing keywords', missing.length ? 'Build a small project or add these tools to your resume before applying.' : 'Your resume covers every target keyword. Nice work.');
      }
      if (suggestionCard) {
        const suggestions = [];
        if (missing.length) suggestions.push(`Build a small project that demonstrates ${missing.slice(0, 2).map((key) => SKILLS[key].name).join(' and ')}.`);
        suggestions.push('Quantify project outcomes with numbers, scope, and results.');
        updateCard(suggestionCard, suggestions[0], suggestions.slice(1).join(' '));
      }

      state.resume = {
        name: current.name,
        size: current.size,
        matched,
        missing,
        score,
        target: job.name,
        savedAt: new Date().toISOString()
      };
      persist();
    }

    async function handleFile(file) {
      if (!file) return;
      try {
        const text = await extractFileText(file);
        if (!text || text.trim().length < 40) throw new Error('No enough text was found in that file.');
        current = { name: file.name, size: file.size, text, source: file.name.toLowerCase().endsWith('.pdf') ? 'pdf' : 'text' };
        if (nameEl) nameEl.textContent = file.name;
        if (metaEl) metaEl.textContent = `${formatBytes(file.size)} · Text extracted · ${text.trim().length} chars`;
        runMatch();
        showToast('Resume loaded. Matching against the target job.');
      } catch (error) {
        showToast(error.message || 'Could not read that file. Try a .txt, .md, or PDF file.', 'error');
      }
    }

    dropzone.addEventListener('click', (event) => {
      if (event.target !== fileInput) fileInput.click();
    });
    fileInput.addEventListener('change', () => {
      const file = fileInput.files && fileInput.files[0];
      if (file) handleFile(file);
      fileInput.value = '';
    });

    ['dragenter', 'dragover'].forEach((type) => {
      dropzone.addEventListener(type, (event) => {
        event.preventDefault();
        dropzone.classList.add('is-dragover');
      });
    });
    ['dragleave', 'drop'].forEach((type) => {
      dropzone.addEventListener(type, (event) => {
        event.preventDefault();
        dropzone.classList.remove('is-dragover');
      });
    });
    dropzone.addEventListener('drop', (event) => {
      const file = event.dataTransfer && event.dataTransfer.files && event.dataTransfer.files[0];
      if (file) handleFile(file);
    });

    if (matchBtn) matchBtn.addEventListener('click', runMatch);
    if (sampleBtn) {
      sampleBtn.addEventListener('click', () => {
        current = { name: 'Aarav_Sharma_Resume.pdf', size: 412 * 1024, text: SAMPLE_RESUME, source: 'sample' };
        if (nameEl) nameEl.textContent = current.name;
        if (metaEl) metaEl.textContent = 'PDF validated · 412 KB · Text extracted securely';
        runMatch();
        showToast('Sample resume restored.');
      });
    }

    runMatch();
  }

  const INTERVIEW_QUESTIONS = [
    {
      id: 'q1',
      category: 'Technical',
      difficulty: 'Beginner',
      tag: 'REST APIs',
      question: 'What are GET and POST requests in a REST API?',
      keywords: ['get', 'retrieve', 'data', 'server', 'modifying', 'post', 'request body', 'create'],
      cues: [],
      model: 'GET retrieves data from the server without modifying it, while POST sends new data in the request body to create a resource.',
      why: 'Knowing the read-only nature of GET versus the create-oriented nature of POST prevents accidental data changes and clarifies when each method belongs.',
      sample: 'GET retrieves data from the server without modifying it, while POST sends new data in the request body to create a resource.'
    },
    {
      id: 'q2',
      category: 'HR',
      difficulty: 'Intermediate',
      tag: 'Problem Solving',
      question: 'Tell me about a time you got stuck on a difficult bug. How did you solve it?',
      keywords: ['situation', 'task', 'action', 'result', 'bug', 'reproduce', 'log', 'root cause', 'fix'],
      cues: ['situation', 'task', 'action', 'result'],
      model: 'Situation: I was integrating a feature and tests started failing intermittently. Task: I needed to find the root cause before the deadline. Action: I reproduced the bug, checked the logs, and tested one change at a time. Result: I found a race condition, added a lock, and the full suite passed.',
      why: 'Teams hire interns who stay calm, isolate root causes, and ask clear questions when blocked. STAR keeps the story focused and easy to follow.',
      sample: ''
    },
    {
      id: 'q3',
      category: 'Technical',
      difficulty: 'Intermediate',
      tag: 'Databases',
      question: 'What is the difference between INNER JOIN and LEFT JOIN?',
      keywords: ['inner join', 'left join', 'matching', 'rows', 'all', 'table', 'missing', 'null'],
      cues: [],
      model: 'INNER JOIN returns only rows with matches in both tables. LEFT JOIN returns all rows from the left table, filling in NULLs where there is no match in the right table.',
      why: 'Choosing the right join prevents missing records or accidentally inflating counts, which is critical for accurate reporting.',
      sample: ''
    },
    {
      id: 'q4',
      category: 'Technical',
      difficulty: 'Beginner',
      tag: 'Version Control',
      question: 'What does Git stash do and when would you use it?',
      keywords: ['stash', 'temporary', 'changes', 'commit', 'clean', 'branch', 'wip'],
      cues: [],
      model: 'Git stash stores uncommitted changes temporarily so the working tree can be cleaned up. Use it when you need to switch branches or pull updates without committing half-finished work, then apply the stash later.',
      why: 'Stash lets you prioritize urgent work without losing progress or creating noisy commits.',
      sample: ''
    },
    {
      id: 'q5',
      category: 'HR',
      difficulty: 'Beginner',
      tag: 'Communication',
      question: 'Why do you want to intern at our company?',
      keywords: ['company', 'team', 'learn', 'role', 'project', 'growth', 'contribution'],
      cues: [],
      model: 'I want to intern because your team works on real problems that match my interests. I can contribute reliable work and learn from experienced engineers, and I am looking for a role where I can grow and contribute from day one.',
      why: 'Interviewers look for motivation tied to the role, evidence of contribution, and genuine curiosity rather than a generic answer.',
      sample: ''
    },
    {
      id: 'q6',
      category: 'Technical',
      difficulty: 'Intermediate',
      tag: 'Python',
      question: 'Explain how memory management works in Python.',
      keywords: ['memory', 'reference', 'counting', 'garbage', 'object', 'allocate', 'free', 'variable'],
      cues: [],
      model: 'Python allocates memory for objects and tracks references to them. When reference counts drop to zero, the object is freed; a garbage collector also handles cycles. Variables are names that point to objects, not the objects themselves.',
      why: 'Understanding references and garbage collection helps explain memory use, leaks, and why shared objects behave the way they do.',
      sample: ''
    },
    {
      id: 'q7',
      category: 'HR',
      difficulty: 'Intermediate',
      tag: 'Teamwork',
      question: 'Describe a time you had to work with a difficult team member.',
      keywords: ['situation', 'task', 'action', 'result', 'team', 'communication', 'conflict', 'listen', 'resolve'],
      cues: ['situation', 'task', 'action', 'result'],
      model: 'Situation: a teammate kept missing handoff deadlines. Task: I needed the project to stay on track without damaging the relationship. Action: I asked for a private conversation, listened to their blocker, and we agreed on a clearer handoff check-in. Result: deliveries became more consistent and we built better trust.',
      why: 'Employers value people who address conflict directly, listen first, and turn friction into a workable process.',
      sample: ''
    },
    {
      id: 'q8',
      category: 'Technical',
      difficulty: 'Intermediate',
      tag: 'Testing',
      question: 'How would you test a REST API endpoint?',
      keywords: ['get', 'post', 'status', 'code', 'request', 'response', 'json', 'assert', 'test', 'endpoint'],
      cues: [],
      model: 'I would test the endpoint with valid and invalid requests, check the status code and response shape, assert key JSON fields, cover authentication and error cases, and add automated tests that run in CI.',
      why: 'API tests catch contract and auth regressions early and make safe changes possible.',
      sample: ''
    }
  ];

  function scoreAnswer(answer, question) {
    const text = String(answer || '').toLowerCase().trim();
    if (!text) {
      return {
        score: 0,
        matches: [],
        missing: question.keywords.slice(0, 3),
        tips: ['Write an answer first, then check it.'],
        scored: false
      };
    }
    const matches = question.keywords.filter((keyword) => text.includes(keyword));
    const missing = question.keywords.filter((keyword) => !text.includes(keyword));
    let score = 1 + (matches.length / question.keywords.length) * 6;
    if (text.length > 100) score += 1.5;
    if (text.length > 250) score += 0.8;
    if (question.id === 'q1' && /\b(while|whereas|although|but)\b/.test(text)) score += 0.5;
    if (question.cues && question.cues.length) {
      const cues = question.cues.filter((cue) => text.includes(cue)).length;
      score += (cues / question.cues.length) * 1.5;
    }
    score = clamp(round1(score), 0, 10);
    const tips = [];
    if (missing.length) tips.push(`Add ${missing.slice(0, 3).join(', ')}.`);
    if (text.length < 120) tips.push('Aim for 3–5 clear sentences.');
    if (question.cues && question.cues.some((cue) => !text.includes(cue))) tips.push('Use the STAR structure: Situation, Task, Action, Result.');
    if (!tips.length) tips.push('Clear, specific answer with the key concepts covered.');
    return { score, matches, missing, tips, scored: true };
  }

  function ratingFor(score) {
    if (score >= 9) return 'Excellent';
    if (score >= 7) return 'Strong clarity';
    if (score >= 4) return 'Needs detail';
    return 'Too brief';
  }

  function feedbackMarkup(result, question) {
    if (!result.scored) {
      return `<div class="flex items-center justify-between gap-gutter-sm"><span class="font-label text-label-sm text-light-on-surface-variant">Not scored yet</span><span class="font-label text-label-sm text-light-on-surface-variant">Practice</span></div><p class="font-body text-body-md text-light-on-surface-variant">Write your answer, then check it for a mock score and tips.</p>`;
    }
    const color = result.score >= 7 ? 'text-success' : result.score >= 4 ? 'text-warning' : 'text-light-error';
    return `<div class="flex items-center justify-between gap-gutter-sm"><span class="font-label text-label-sm ${color}">Mock Score: ${result.score} / 10</span><span class="font-label text-label-sm text-light-on-surface-variant">${ratingFor(result.score)}</span></div><p class="font-body text-body-md text-light-on-surface-variant">${escapeHtml(feedbackText(result, question))}</p>`;
  }

  function feedbackText(result, question) {
    if (!result.scored) return 'Your answer and feedback will appear here. Write a few sentences, then check it.';
    const parts = [];
    if (result.missing.length) parts.push(`Missing key ideas: ${result.missing.slice(0, 4).join(', ')}.`);
    parts.push(result.tips.join(' '));
    return parts.join(' ');
  }

  function initInterview() {
    const cards = Array.from(document.querySelectorAll('article'));
    const left = cards.find((article) => /Check My Answer/i.test(article.textContent));
    const right = cards.find((article) => /Model Answer/i.test(article.textContent));
    if (!left || !right) return;

    let activeId = 'q1';
    let textarea = $('textarea', left);
    if (textarea) textarea.readOnly = false;

    const checkBtn = findButton(left, 'Check My Answer');
    const practiceBtn = findButton(right, 'Practice This Question');
    const grid = left.parentElement;

    function currentQuestion() {
      return INTERVIEW_QUESTIONS.find((question) => question.id === activeId) || INTERVIEW_QUESTIONS[0];
    }

    function questionIndex(question) {
      return INTERVIEW_QUESTIONS.indexOf(question) + 1;
    }

    function renderLeft(question) {
      const badges = $$('.rounded-full', left);
      if (badges[0]) badges[0].textContent = question.category;
      if (badges[1]) badges[1].textContent = question.difficulty;
      const tag = $('.font-mono.text-mono-sm', left);
      if (tag) tag.textContent = question.tag;
      const heading = $('h2', left);
      if (heading) heading.textContent = question.question;
      if (textarea) {
        const saved = state.interview[question.id];
        textarea.value = saved && saved.answer ? saved.answer : (question.id === 'q1' ? question.sample : '');
      }

      let feedback = $('.feedback-box', left);
      if (!feedback) {
        feedback = Array.from(left.querySelectorAll('div.p-gutter-md.rounded-DEFAULT')).find((candidate) => /Mock Score/i.test(candidate.textContent) && candidate.querySelector(':scope > p'));
      }
      if (feedback) {
        feedback.classList.add('feedback-box');
        const saved = state.interview[question.id];
        const result = saved && typeof saved.score === 'number'
          ? { score: saved.score, matches: [], missing: [], tips: [], scored: true }
          : question.id === 'q1'
            ? scoreAnswer(question.sample, question)
            : { score: 0, matches: [], missing: [], tips: [], scored: false };
        feedback.innerHTML = feedbackMarkup(result, question);
      } else if (textarea) {
        const box = el('div', 'p-gutter-md rounded-DEFAULT bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-gutter-xs feedback-box');
        textarea.insertAdjacentElement('afterend', box);
        box.innerHTML = feedbackMarkup(
          saved && typeof saved.score === 'number'
            ? { score: saved.score, matches: [], missing: [], tips: [], scored: true }
            : question.id === 'q1'
              ? scoreAnswer(question.sample, question)
              : { score: 0, matches: [], missing: [], tips: [], scored: false },
          question
        );
      }

      const footer = $('footer', left);
      if (footer) {
        const labels = $$('.font-label', footer);
        const last = labels[labels.length - 1];
        if (last) last.textContent = `Question ${questionIndex(question)} of 8`;
      }
    }

    function renderRight(question) {
      const badges = $$('.rounded-full', right);
      if (badges[0]) badges[0].textContent = question.category;
      if (badges[1]) badges[1].textContent = question.difficulty;
      const tag = $('.font-mono.text-mono-sm', right);
      if (tag) tag.textContent = question.tag;
      const heading = $('h2', right);
      if (heading) heading.textContent = question.question;

      const modelBox = $('.rounded-DEFAULT', right);
      if (modelBox) {
        const label = $('.font-label.text-label-sm', modelBox);
        if (label) label.textContent = question.cues && question.cues.length ? 'Model Answer (STAR Method)' : 'Model Answer';
        const paragraph = $('p', modelBox);
        if (paragraph) paragraph.textContent = question.model;
        const why = modelBox.querySelectorAll(':scope > span.font-label')[1] || modelBox.lastElementChild;
        if (why && why.tagName === 'SPAN') why.textContent = `Why it matters: ${question.why}`;
      }

      const footer = $('footer', right);
      if (footer) {
        const labels = $$('.font-label', footer);
        const last = labels[labels.length - 1];
        if (last) last.textContent = `Question ${questionIndex(question)} of 8`;
      }
    }

    function renderAll() {
      const question = currentQuestion();
      renderLeft(question);
      renderRight(question);
      $$('button').forEach((button) => {
        if (!button.textContent.trim().startsWith('Q')) return;
        const isActive = button.textContent.trim().toLowerCase() === `q${INTERVIEW_QUESTIONS.indexOf(question) + 1}`;
        button.className = isActive
          ? 'inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm'
          : 'inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-lowest text-light-on-surface-variant border border-light-outline-variant hover:border-light-primary-container font-label text-label-sm transition-colors';
      });
    }

    if (checkBtn) {
      checkBtn.addEventListener('click', () => {
        const question = currentQuestion();
        const answer = textarea ? textarea.value : '';
        const result = scoreAnswer(answer, question);
        state.interview[question.id] = { answer, score: result.score, savedAt: new Date().toISOString() };
        persist();
        renderLeft(question);
        showToast(`Mock score: ${result.score} / 10.`);
      });
    }

    if (practiceBtn) {
      practiceBtn.addEventListener('click', () => {
        const question = currentQuestion();
        if (textarea) {
          textarea.focus();
          textarea.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        showToast(`Practice ${question.category} question ${questionIndex(question)}. Use concrete examples and structure.`);
      });
    }

    const rail = el('section', 'flex flex-col gap-gutter-md pt-gutter-md');
    const railHead = el('div', 'flex flex-wrap items-center justify-between gap-gutter-md');
    railHead.appendChild(el('h2', 'font-headline text-headline-md text-light-on-surface', 'Question Bank'));
    railHead.appendChild(el('span', 'font-label text-label-sm text-light-on-surface-variant', '8 questions · technical & HR'));
    const chips = el('div', 'flex flex-wrap gap-gutter-sm');
    INTERVIEW_QUESTIONS.forEach((question, index) => {
      const chip = el('button', 'inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full font-label text-label-sm transition-colors', `Q${index + 1}`);
      chip.type = 'button';
      chip.addEventListener('click', () => {
        activeId = question.id;
        renderAll();
        const gridTop = grid ? grid.getBoundingClientRect().top + window.scrollY - 16 : 0;
        window.scrollTo({ top: gridTop, behavior: 'smooth' });
      });
      chips.appendChild(chip);
    });
    rail.append(railHead, chips);
    if (grid && grid.nextElementSibling !== rail) grid.insertAdjacentElement('afterend', rail);

    renderAll();
  }

  function initCompare() {
    const recSection = Array.from(document.querySelectorAll('section')).find((node) => /Personalized Recommendation/i.test(node.textContent));
    if (!recSection) return;
    const recP = $('p', recSection);
    const grid = recSection.nextElementSibling;
    const columns = grid && $$('article', grid);
    if (!columns || columns.length < 3) return;
    const [colA, colCommon, colB] = columns;

    const controls = el('section', 'rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md shadow-sm');
    controls.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-gutter-md">
        <div class="flex flex-wrap items-center gap-gutter-sm">
          <label class="font-label text-label-sm text-light-on-surface-variant" for="compare-a">Role A</label>
          <select id="compare-a" class="rounded-full border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-xs font-label text-label-sm text-light-on-surface"></select>
          <button id="compare-swap" type="button" class="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-low text-light-on-surface-variant border border-light-outline-variant font-label text-label-sm hover:text-light-on-surface transition-colors"><span class="material-symbols-outlined" aria-hidden="true">swap_horizontal</span>Swap</button>
          <label class="font-label text-label-sm text-light-on-surface-variant" for="compare-b">Role B</label>
          <select id="compare-b" class="rounded-full border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-xs font-label text-label-sm text-light-on-surface"></select>
          <button id="compare-run" type="button" class="inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-lg hover:bg-light-inverse-surface hover:text-light-inverse-on-surface transition-colors"><span class="material-symbols-outlined" aria-hidden="true">compare</span>Compare Roles</button>
        </div>
      </div>`;
    recSection.insertAdjacentElement('afterend', controls);

    const selectA = $('#compare-a', controls);
    const selectB = $('#compare-b', controls);
    Object.keys(JOBS).forEach((key) => {
      selectA.add(new Option(JOBS[key].name, key));
      selectB.add(new Option(JOBS[key].name, key));
    });
    selectA.value = 'software-dev-intern';
    selectB.value = 'marketing-intern';

    function setColumn(article, job, unique, stipendLine) {
      const heading = $('h2', article);
      if (heading) heading.textContent = job.short;
      const badge = article.querySelector('.rounded-full');
      if (badge) {
        badge.textContent = `~${job.prepHours}h prep`;
        badge.className = 'px-gutter-sm py-gutter-xs rounded-full bg-light-surface-container-low text-light-primary font-mono text-mono-sm';
      }
      const paragraphs = $$('p', article);
      if (paragraphs[0]) paragraphs[0].textContent = unique.length ? unique.map((key) => SKILLS[key].name).join(', ') : 'No unique technical skills.';
      if (paragraphs[1]) paragraphs[1].textContent = stipendLine;
    }

    function render() {
      const a = JOBS[selectA.value];
      const b = JOBS[selectB.value];
      const common = Array.from(new Set([...a.skills.filter((key) => b.skills.includes(key)), ...(a.soft || []).filter((key) => (b.soft || []).includes(key))]));
      const matchA = Math.round((a.skills.filter((key) => (state.profile[key] || 0) >= 70).length / a.skills.length) * 100);
      const matchB = Math.round((b.skills.filter((key) => (state.profile[key] || 0) >= 70).length / b.skills.length) * 100);
      const easier = b.prepHours < a.prepHours ? b : a;
      const harder = b.prepHours < a.prepHours ? a : b;

      if (recP) {
        recP.textContent = `${easier.short} requires less additional preparation (~${easier.prepHours} hrs vs ~${harder.prepHours} hrs) based on your current skills. You already match ${matchA}% of ${a.short} and ${matchB}% of ${b.short}.`;
      }

      setColumn(colA, a, a.skills.filter((key) => !b.skills.includes(key)), `${a.stipend} · ${a.duration}`);
      setColumn(colB, b, b.skills.filter((key) => !a.skills.includes(key)), `${b.stipend} · ${b.duration}`);

      const commonHeading = $('h2', colCommon);
      if (commonHeading) commonHeading.textContent = 'Common Skills';
      const badge = colCommon.querySelector('.rounded-full');
      if (badge) {
        badge.textContent = common.length ? 'Transferable' : 'No Overlap';
        badge.className = common.length
          ? 'px-gutter-sm py-gutter-xs rounded-full bg-success text-on-success font-label text-label-sm'
          : 'px-gutter-sm py-gutter-xs rounded-full bg-light-error-container text-light-on-error-container font-label text-label-sm';
      }
      const paragraphs = $$('p', colCommon);
      if (paragraphs[0]) paragraphs[0].textContent = common.length ? common.map((key) => SKILLS[key].name).join(', ') : 'No overlapping technical skills.';
      if (paragraphs[1]) paragraphs[1].textContent = common.length
        ? 'Practicing these shared skills strengthens your application for both roles simultaneously.'
        : 'Focus on shared soft skills and build one project that covers the gaps.';
    }

    selectA.addEventListener('change', render);
    selectB.addEventListener('change', render);
    const runBtn = $('#compare-run', controls);
    if (runBtn) runBtn.addEventListener('click', () => { render(); showToast('Comparison updated.'); });
    const swapBtn = $('#compare-swap', controls);
    if (swapBtn) {
      swapBtn.addEventListener('click', () => {
        const a = selectA.value;
        selectA.value = selectB.value;
        selectB.value = a;
        render();
      });
    }
    render();
  }

  function initCareer() {
    const links = $$('a').filter((link) => /Decode this path/i.test(link.textContent));
    links.forEach((link) => {
      const card = link.closest('article');
      const heading = card && $('h2', card);
      const text = (heading ? heading.textContent : '').toLowerCase();
      let key = 'backend-python-intern';
      if (text.includes('data analyst')) key = 'data-analyst-intern';
      else if (text.includes('qa')) key = 'qa-automation-intern';
      else if (text.includes('backend')) key = 'backend-python-intern';
      link.href = `../analyze-job/AnalyzeJob.html?job=${key}`;
      link.addEventListener('click', (event) => {
        event.preventDefault();
        sessionStorage.setItem('jsd_preselect_job', key);
        window.location.href = `../analyze-job/AnalyzeJob.html?job=${key}`;
      });
    });
  }

  function initDashboard() {
    const job = JOBS['software-dev-intern'];
    const readiness = computeReadiness(job);
    const cards = Array.from(document.querySelectorAll('article'));

    const readinessCard = cards.find((card) => /Job Readiness Estimate/i.test(card.textContent));
    if (readinessCard) {
      const big = $('.text-headline-lg', readinessCard);
      if (big) big.textContent = `${readiness.total}%`;
      readinessCard.style.cursor = 'pointer';
      readinessCard.addEventListener('click', () => {
        window.location.href = '../skill-gap-roadmap/SkillGapAndRoadmap.html';
      });
    }

    const coverageCard = cards.find((card) => /Skill Coverage Breakdown/i.test(card.textContent));
    if (coverageCard) {
      const group = $('#skill-bars', coverageCard);
      if (group) {
        const keys = ['python', 'git', 'sql', 'rest apis'];
        Array.from(group.children).slice(0, 4).forEach((bar, index) => {
          const level = state.profile[keys[index]] || 0;
          bar.style.height = `${32 + Math.round(level * 0.8)}px`;
          const text = $('span', bar);
          if (text) text.textContent = `${level}%`;
        });
      }
      coverageCard.style.cursor = 'pointer';
      coverageCard.addEventListener('click', () => {
        window.location.href = '../analyze-job/AnalyzeJob.html';
      });
    }

    const checklistCard = cards.find((card) => /Checklist Progress/i.test(card.textContent));
    if (checklistCard) {
      const keys = Object.keys(DEFAULT_CHECKLIST);
      const done = keys.filter((key) => state.checklist[key]).length;
      const big = $('.text-headline-lg', checklistCard);
      if (big) big.textContent = `${done} / ${keys.length}`;
      const progress = $('.w-3\\/5', checklistCard) || $('.w-1\\/2', checklistCard);
      if (progress) {
        const pct = Math.round((done / keys.length) * 100);
        progress.style.width = `${pct}%`;
      }
      checklistCard.style.cursor = 'pointer';
      checklistCard.addEventListener('click', () => {
        window.location.href = '../my-progress/MyProgress.html';
      });
    }

    const recent = Array.from(document.querySelectorAll('article')).find((article) => /Recent Analyses/i.test(article.textContent));
    if (recent && state.analysis) {
      const links = $$('a', recent);
      const exists = links.some((link) => link.textContent.includes(state.analysis.title));
      if (!exists && links.length) {
        const link = el('a', 'p-gutter-md rounded-DEFAULT bg-light-surface-container-low border border-light-outline-variant hover:border-light-primary-container transition-colors flex items-center justify-between');
        link.href = '../analyze-job/AnalyzeJob.html';
        link.innerHTML = `<div><div class="font-title text-title-md text-light-on-surface">${escapeHtml(state.analysis.title)}</div><div class="font-label text-label-sm text-light-on-surface-variant">Updated just now</div></div><span class="material-symbols-outlined text-light-on-surface-variant" aria-hidden="true">chevron_right</span>`;
        links[0].parentElement.insertBefore(link, links[0]);
      }
    }
  }

  function initMobileNav() {
    const header = $('header');
    if (!header) return;
    const inner = $('.max-w-7xl', header);
    const right = inner && Array.from(inner.children).filter((child) => child.classList.contains('shrink-0')).pop();
    if (!right || $('.hamburger', header)) return;

    const button = el('button', 'hamburger');
    button.type = 'button';
    button.setAttribute('aria-label', 'Open navigation');
    button.setAttribute('aria-expanded', 'false');
    button.innerHTML = '<span class="material-symbols-outlined" aria-hidden="true">menu</span>';
    right.prepend(button);

    const panel = el('div', 'mobile-menu-panel');
    const nav = $('nav', header);
    if (nav) $$('a', nav).forEach((link) => panel.appendChild(link.cloneNode(true)));
    if (!$$('a', panel).some((link) => /My Progress/i.test(link.textContent))) {
      const progress = el('a');
      progress.href = '../my-progress/MyProgress.html';
      progress.innerHTML = '<span class="material-symbols-outlined" aria-hidden="true">monitoring</span><span>My Progress</span>';
      panel.appendChild(progress);
    }
    header.appendChild(panel);

    button.addEventListener('click', (event) => {
      event.stopPropagation();
      const open = panel.classList.toggle('is-open');
      button.setAttribute('aria-expanded', String(open));
    });

    document.addEventListener('click', (event) => {
      if (!panel.contains(event.target) && !button.contains(event.target)) panel.classList.remove('is-open');
    });

    panel.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => panel.classList.remove('is-open'));
    });
  }

  function init() {
    initMobileNav();
    const page = document.body.dataset.page;
    if (page === 'dashboard') initDashboard();
    else if (page === 'analyze') initAnalyze();
    else if (page === 'skillgap') initSkillGap();
    else if (page === 'interview') initInterview();
    else if (page === 'resume') initResume();
    else if (page === 'compare') initCompare();
    else if (page === 'career') initCareer();
    else if (page === 'progress') initProgress();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();