t = open('assets/app.js', encoding='utf-8').read()
print('length', len(t))
print('const $ count', t.count('const $'))
print('const $$ count', t.count('const $$'))
print('first 200:', repr(t[:200]))
print('last 200:', repr(t[-400:]))
import re
for m in re.finditer(r'const \$', t):
    print('at', m.start())