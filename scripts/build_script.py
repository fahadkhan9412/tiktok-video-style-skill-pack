"""For long videos: write one script.txt, get story.json and scenes.js with all phrase numbers filled in.
usage: build_script.py examples/<brand>     needs script.txt, meta.json, scenes.src.js in that folder
script.txt:  ## Chapter title | card colour | tear      (makes the chapter card scene ch1, ch2, ...)
             [sceneId | source or - | tear nochip wide] a scene; the lines after it are its phrases
             ! 0:WORD 1:*RED*                           headline: phrase in the scene : word, *red*
             A spoken phrase ^pop,ding@.4               sounds after ^, @ = delay in seconds
             empty line = longer pause in the voice
scenes.src.js: @sceneId.2 means phrase 2 of that scene (counted from 0). meta.json: everything else for story.json; music by scene id."""
import sys,json,re
d=sys.argv[1].rstrip('/');m=json.load(open(d+'/meta.json'));P=[];SC=[];CH=[];SFX=[];PA=set();HEAD={};cards={};words=[];cur=None
def scene(i,src,opt):
    global cur
    if any(s['id']==i for s in SC):sys.exit('scene id used twice: '+i)
    cur=dict(id=i);cur['from']=len(P)
    if src and src!='-':cur['source']=src
    if 'tear' in opt:cur['trans']='tear'
    if 'nochip' in opt:cur['nochip']=1
    if 'wide' in opt:cur['wide']=1
    SC.append(cur)
for ln in open(d+'/script.txt'):
    ln=ln.strip()
    if not ln:
        if P:PA.add(len(P)-1)
    elif ln[:2]=='##':
        q=[x.strip() for x in ln[2:].split('|')];n=len(CH)+1;CH.append({'title':q[0],'en':q[0],'from':len(P)});scene(f'ch{n}','-','tear');cards[f'ch{n}']=(n,q[0],q[1],len(P))
    elif ln[0]=='#':continue
    elif ln[0]=='[':
        if P:PA.add(len(P)-1)
        q=[x.strip() for x in ln[1:-1].split('|')]+['','']
        scene(q[0],q[1],q[2])
    elif ln[0]=='!':
        k={};H=[]
        for a in ln[1:].split():
            i,w=a.split(':',1);red=w[0]=='*';w=w.strip('*');n=k.get(i,0);k[i]=n+1;H.append([w,int(red),cur['from']+int(i),round(.05+n*.12,2)])
        HEAD[cur['id']]=H
    else:
        t,_,s=ln.partition(' ^')
        for x in filter(None,s.split(',')):
            n,_,dl=x.strip().partition('@');SFX.append([len(P),float(dl or 0),n])
        P.append(t.strip())
F={s['id']:s['from'] for s in SC}
def tok(x):
    if x[1] not in F:sys.exit('scenes.src.js: unknown scene '+x[0])
    return str(F[x[1]]+int(x[2]))
src=open(d+'/scenes.src.js').read();used=set(re.findall(r'(?:^|,)\s*(\w+)\s*[:(]',src,re.M));js=re.sub(r'@(\w+)\.(\d+)',tok,src)
js+='\n'+''.join(f'SCENES.{i}=chapterCard({n},{json.dumps(t)},{json.dumps(c)},{p});\n' for i,(n,t,c,p) in cards.items())
js+='const HEAD={\n'+',\n'.join(f' {i}:HL({json.dumps(h,ensure_ascii=False)})' for i,h in HEAD.items())+'\n};\n'
open(d+'/scenes.js','w').write('// Made by scripts/build_script.py: edit script.txt and scenes.src.js, not this file\n'+js)
m['music']=[[F[a],b] for a,b in m['music']];r=m.pop('secrets');m['raaz']=[F[r[0]],F[r[1]],F[r[2]],F[r[3]]]
m.update(phrases=P,scenes=SC,sfx=SFX,paragraph_after=sorted(PA),chapters=CH);m.setdefault('spoken',{})
json.dump(m,open(d+'/story.json','w'),ensure_ascii=False,indent=1)
miss=[s['id'] for s in SC if s['id'] not in used and s['id'] not in cards]
print(len(P),'phrases,',sum(len(p.split()) for p in P),'words,',len(SC),'scenes','| no drawing yet: '+' '.join(miss) if miss else '')
