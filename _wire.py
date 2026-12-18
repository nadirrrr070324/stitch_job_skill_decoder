import os

pages = {
    'job_skill_decoder_dashboard/Dashboard.html': 'dashboard',
    'job_skill_decoder_analyze_job/AnalyzeJob.html': 'analyze',
    'job_skill_decoder_skill_gap_roadmap/SkillGapAndRoadmap.html': 'skillgap',
    'job_skill_decoder_interview_prep/InterviewPrep.html': 'interview',
    'job_skill_decoder_resume_matcher/ResumeMatcher.html': 'resume',
    'job_skill_decoder_compare_jobs/CompareJobs.html': 'compare',
    'job_skill_decoder_career_paths/CareerPaths.html': 'career',
    'job_skill_decoder_my_progress/MyProgress.html': 'progress',
}

css = '  <link rel="stylesheet" href="../assets/app.css">\n'
js = '  <script src="../assets/app.js" defer></script>\n'

for path, page in pages.items():
    if not os.path.exists(path):
        print('MISSING', path)
        continue
    text = open(path, encoding='utf-8').read()
    if 'assets/app.css' in text:
        print('already wired', path)
        continue
    if '<body ' in text:
        text = text.replace('<body ', f'<body data-page="{page}" ', 1)
    else:
        text = text.replace('<body>', f'<body data-page="{page}">', 1)
    text = text.replace('</head>', css + '</head>', 1)
    text = text.replace('</body>', js + '</body>', 1)
    open(path, 'w', encoding='utf-8').write(text)
    print('wired', path)