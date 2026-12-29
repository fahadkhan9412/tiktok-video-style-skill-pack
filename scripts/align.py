"""Align one full narration take to story phrases. usage: align.py story.json voice.(mp3|wav) out.json
Speech time is shared out by letter count, then phrase boundaries snap to the real silences (DP)."""
import json,sys,subprocess,numpy as np
SP={}
def spoken(p,m):
    for a,b in m.items():p=p.replace(a,b)
    return p
def wt(s):return max(1.5,sum(c.isalnum() for c in s))+.6
def words(p,a,b):
    for k in SP: # a name of several Latin words stays together
        if ' ' in k:p=p.replace(k,k.replace(' ','\x02'))
    w=[x.replace('\x02',' ') for x in p.split(' ') if x];m=[]
    for x in w:
        if not any(c.isalnum() for c in x) and m:m[-1]+=x
        else:m.append(x)
    k=np.array([wt(spoken(x,SP)) for x in m]);e=np.concatenate([[0],np.cumsum(k)/k.sum()])
    return [dict(s=x,t0=round(a+(b-a)*e[i],3),t1=round(a+(b-a)*e[i+1],3)) for i,x in enumerate(m)]
def main():
    st=json.load(open(sys.argv[1]));sr=16000;SP.update(st['spoken'])
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',sys.argv[2],'-ac','1','-ar',str(sr),'-f','f32le','-'],capture_output=True).stdout,np.float32)
    h=160;e=np.array([np.sqrt((x[i:i+320]**2).mean()) for i in range(0,len(x)-320,h)]);e=20*np.log10(e+1e-6);q=e<np.percentile(e,95)-30
    sil=[];i=0
    while i<len(q):
        if q[i]:
            j=i
            while j<len(q) and q[j]:j+=1
            if j-i>=9:sil.append((i*.01,j*.01))
            i=j
        else:i+=1
    beg=sil[0][1] if sil and sil[0][0]<.02 else 0;end=sil[-1][0] if sil and sil[-1][1]>len(q)*.01-.05 else len(x)/sr
    sil=[s for s in sil if s[0]>beg+.05 and s[1]<end-.05]
    ph=st['phrases'];k=np.array([wt(spoken(p,st['spoken'])) for p in ph]);talk=(end-beg)-sum(b-a for a,b in sil);rate=talk/k.sum()
    # DP: assign each silence to a phrase boundary (or none), strictly increasing
    n=len(ph);INF=1e9
    para=set(st['paragraph_after']);segs=[(beg)]+[s[1] for s in sil];ends=[s[0] for s in sil]+[end]
    S=len(sil);D=np.full((S+2,n+1),INF);B={};D[0][0]=0 # D[a][p]: silence a-1 sits at boundary p
    for a in range(1,S+2):
        for p in range(1,n+1):
            if a==S+1 and p!=n:continue
            for b in range(max(0,a-4),a):
                for r in range(max(0,p-7),p):
                    if D[b][r]>=INF:continue
                    dur=sum(ends[z]-segs[z] for z in range(b,a));want=k[r:p].sum()*rate
                    c=((dur-want)/(.18+.18*want))**2+sum(1.2+(6*(sil[z-1][1]-sil[z-1][0])) for z in range(b+1,a))
                    c+=sum(1.6 if z in para else (.5 if ph[z][-1] in '۔!؟:،.' else 0) for z in range(r,p-1))
                    if a<=S and ph[p-1][-1] not in '۔!؟:،.':c+=1.2
                    if D[b][r]+c<D[a][p]:D[a][p]=D[b][r]+c;B[a,p]=(b,r)
    a,p=S+1,n;res=[]
    while a>0:b,r=B[a,p];res.append((segs[b],ends[a-1],r,p));a,p=b,r
    P=[]
    for t0,t1,r,p in res[::-1]:
        c=np.concatenate([[0],np.cumsum(k[r:p])/k[r:p].sum()])
        for z in range(r,p):
            u,v=t0+(t1-t0)*c[z-r],t0+(t1-t0)*c[z-r+1];P.append(dict(i=z,t0=round(u,3),t1=round(v,3),words=words(ph[z],u,v)))
    json.dump(dict(dur=round(end+.18+st.get('hold',0),2),phrases=P),open(sys.argv[3],'w'),ensure_ascii=False)
    print('cost',D[S+1][n],'dur',end);[print(q['i'],q['t0'],q['t1'],ph[q['i']]) for q in P]
if __name__=='__main__':main()
