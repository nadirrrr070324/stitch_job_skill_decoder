import glob, re, os

for f in sorted(glob.glob('job_skill_decoder_*/[A-Z]*.html')):
    t = open(f, encoding='utf-8', errors='ignore').read()
    print('=====', f, len(t))
    print('  textareas:', t.count('<textarea'))
    print('  buttons:', len(re.findall(r'<button', t)))
    print('  checkboxes:', t.count('type="checkbox"'))
    print('  readonly textareas:', t.count('readonly'))
    # print ids
    ids = re.findall(r'id="([^"]+)"', t)
    print('  ids:', ids[:20])