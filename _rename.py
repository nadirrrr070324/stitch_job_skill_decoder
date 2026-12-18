import os, glob, re

renames = {
    'job_skill_decoder_dashboard/code.html': 'job_skill_decoder_dashboard/Dashboard.html',
    'job_skill_decoder_analyze_job/code.html': 'job_skill_decoder_analyze_job/AnalyzeJob.html',
    'job_skill_decoder_skill_gap_roadmap/code.html': 'job_skill_decoder_skill_gap_roadmap/SkillGapAndRoadmap.html',
    'job_skill_decoder_interview_prep/code.html': 'job_skill_decoder_interview_prep/InterviewPrep.html',
    'job_skill_decoder_resume_matcher/code.html': 'job_skill_decoder_resume_matcher/ResumeMatcher.html',
    'job_skill_decoder_compare_jobs/code.html': 'job_skill_decoder_compare_jobs/CompareJobs.html',
    'job_skill_decoder_career_paths/code.html': 'job_skill_decoder_career_paths/CareerPaths.html',
    'job_skill_decoder_my_progress/code.html': 'job_skill_decoder_my_progress/MyProgress.html',
}

for src, dst in renames.items():
    if os.path.exists(src):
        os.replace(src, dst)
        print('renamed', dst)
    else:
        print('missing', src)

# clean up temp structure files and script
for f in glob.glob('_structure_*.txt') + ['_extract.py']:
    if os.path.exists(f):
        os.remove(f)
        print('removed', f)