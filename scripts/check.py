"""Check an episode before rendering. usage: check.py examples/<brand>   Errors stop make.sh, warnings do not."""
import sys,json,re,os
sys.path.insert(0,os.path.dirname(__file__))
from soundkit import S,MOODS
d=sys.argv[1];st=json.load(open(d+'/story.json'));js=open(d+'/scenes.js').read();P=st['phrases'];n=len(P);E=[];W=[]
def idx(i,w):
    if not(isinstance(i,int) and 0<=i<n):E.append(f'{w}: phrase {i} does not exist (0-{n-1})')
if len(st['raaz'])!=4:E.append('raaz needs 4 numbers: secret 1, 2, 3, and the phrase after which the tracker appears')
for i in st['raaz']:idx(i,'raaz')
for i in st['paragraph_after']:idx(i,'paragraph_after')
sc=st['scenes'];fr=[s['from'] for s in sc]
if fr[0]!=0:E.append('the first scene must start at phrase 0')
if fr!=sorted(set(fr)):E.append('scene "from" numbers must go up, without repeats')
body=js.split('const HEAD')[0]
for s in sc:
    idx(s['from'],'scene '+s['id'])
    if not re.search(r'(^|[\s,{.])'+re.escape(s['id'])+r'\s*[:(=]',body,re.M):E.append(f'scenes.js has no scene called {s["id"]}')
for a,b in zip(fr,fr[1:]+[n]):
    if b-a>5:W.append(f'scene from phrase {a} holds {b-a} phrases: change the picture more often')
for i,dt,k in st['sfx']:
    idx(i,'sfx '+k)
    if k not in S:E.append(f'unknown effect {k}. Available: {", ".join(S)}')
for i,m in st.get('music',[]):
    idx(i,'music')
    if m not in MOODS:E.append(f'unknown music mood {m}. Available: {", ".join(MOODS)}')
for c in st.get('chapters',[]):
    idx(c['from'],'chapter')
    if c['from'] not in fr:E.append(f'chapter {c["en"]} must start on a scene')
for m in re.finditer(r'\bT\((\d+)',js):idx(int(m[1]),'scenes.js T()')
for i,p in enumerate(P):
    if len(p.split())>(12 if st.get('lang')=='en' else 7):W.append(f'phrase {i} is long ({len(p.split())} words): {p}')
    if st.get('lang')=='en':continue
    for w in re.findall(r"[A-Za-z][A-Za-z&'.-]*(?: [A-Z][A-Za-z&'.-]*)*",p):
        if not any(k in w or w in k for k in st['spoken']):E.append(f'phrase {i}: add "{w}" to "spoken" with its Urdu spelling')
if 'BRAND' in ' '.join(P) or 'BRAND' in js:W.append('template text (BRAND) is still in the episode')
if 'TODO' in json.dumps(sc):W.append('a scene source still says TODO: put a real source')
if not any(s.get('source') for s in sc):W.append('no scene shows a source')
for w in W:print('WARNING:',w)
for e in E:print('ERROR:',e)
print(f'{n} phrases, {len(sc)} scenes, {len(E)} errors, {len(W)} warnings');sys.exit(bool(E))
