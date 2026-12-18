import re

def snippet(f, needle, before=200, after=1200):
    t = open(f, encoding='utf-8', errors='ignore').read()
    i = t.find(needle)
    print('=' * 30, f, '::', needle, 'at', i)
    if i != -1:
        print(t[max(0, i - before): i + after])

snippet('job_skill_decoder_resume_matcher/ResumeMatcher.html', 'Match Resume', 800, 1200)
snippet('job_skill_decoder_compare_jobs/CompareJobs.html', 'Personalized Recommendation', 200, 1400)
snippet('job_skill_decoder_interview_prep/InterviewPrep.html', 'Check My Answer', 600, 1600)
snippet('job_skill_decoder_my_progress/MyProgress.html', 'Active Learning Checklist', 200, 1200)