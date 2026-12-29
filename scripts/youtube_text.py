"""Write YouTube chapter times from the final timing. usage: youtube_text.py story.json timing.json out.txt
YouTube needs a first chapter at 00:00, at least 3 chapters, each 10 seconds or longer."""
import sys,json
st=json.load(open(sys.argv[1]));tm=json.load(open(sys.argv[2]));c=[(0,'Intro' if st.get('lang')=='en' else 'Shuruaat')]+[(tm['phrases'][x['from']]['t0'],x['en']) for x in st['chapters']]
e=[b[0]-a[0] for a,b in zip(c,c[1:]+[(tm['dur'],)])]
for (t,n),d in zip(c,e):
    if d<10:print('WARNING: chapter shorter than 10 s:',n,round(d,1))
open(sys.argv[3],'w').write('\n'.join(f'{int(t)//60:02d}:{int(t)%60:02d} {n}' for t,n in c)+'\n');print(open(sys.argv[3]).read())
