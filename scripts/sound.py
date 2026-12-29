"""Synthesise music bed + SFX, duck under the voice, master to -14 LUFS. usage: sound.py story.json timing.json voice out.wav"""
import json,sys,subprocess,numpy as np
from scipy.io import wavfile
from scipy.signal import butter,sosfilt
sr=44100;st=json.load(open(sys.argv[1]));tm=json.load(open(sys.argv[2]));N=int(tm['dur']*sr);rg=np.random.default_rng(3)
T=lambda d:np.arange(int(d*sr))/sr
def flt(x,a,k):return sosfilt(butter(2,a,k,fs=sr,output='sos'),x)
def add(b,t,x,g=1):
    i=int(t*sr)
    if i<0:x=x[-i:];i=0
    x=x[:max(0,len(b)-i)];b[i:i+len(x)]+=x*g
f=lambda m:440*2**((m-69)/12)
def pluck(m,d=.45):t=T(d);return sum(np.sin(2*np.pi*f(m)*h*t)*np.exp(-t*(7+5*h))/h**1.2 for h in range(1,7))*np.minimum(1,t/.003)
def bell(m,d=1.2):t=T(d);return sum(a*np.sin(2*np.pi*f(m)*h*t)*np.exp(-t*k) for h,a,k in((1,1,4),(2.76,.4,7),(5.4,.2,11)))
def noise(d):return rg.standard_normal(int(d*sr))
def sweep(a,b,d):t=T(d);return np.sin(2*np.pi*np.cumsum(np.linspace(a,b,len(t)))/sr)
S={}
t=T(.09);S['pop']=np.sin(2*np.pi*(420*t+2600*t*t))*np.exp(-t*38)*.9
d=.42;w=noise(d);t=T(d);S['whoosh']=(flt(w,[500,3500],'band')*np.sin(np.pi*t/d)**2)*.7
S['tear']=flt(noise(.38),2200,'high')*(np.repeat(rg.random(38),int(.38*sr)//38+1)[:int(.38*sr)])*np.sin(np.pi*T(.38)/.38)*.55
t=T(.3);S['stamp']=np.sin(2*np.pi*(95*t-90*t*t))*np.exp(-t*16)*1.3;S['stamp'][:1300]+=flt(noise(.05),1500,'low')[:1300]*np.linspace(1,0,1300)*1.2
t=T(.9);S['boom']=np.sin(2*np.pi*(40*t+9*np.exp(-t*12)*-1))*np.exp(-t*5)*1.1
S['ding']=np.zeros(int(1.3*sr));add(S['ding'],0,bell(88),.45);add(S['ding'],.09,bell(93),.35)
S['sparkle']=np.zeros(int(1.3*sr))
for i,m in enumerate((84,88,91,96,100)):add(S['sparkle'],i*.06,bell(m,.8),.26)
t=T(.35);S['buzz']=np.sign(np.sin(2*np.pi*150*t))*.22*np.exp(-t*4)
S['train']=np.zeros(int(1.6*sr))
for i in range(8):add(S['train'],i*.19,flt(noise(.11),[250,1400],'band')*np.exp(-T(.11)*30),.8)
add(S['train'],.1,sum(np.sin(2*np.pi*q*T(.7)) for q in(587,740,880))*np.sin(np.pi*T(.7)/.7)**.5,.07)
S['roll']=np.zeros(int(1.2*sr))
for i in range(30):add(S['roll'],i*.036,flt(noise(.05),[180,2500],'band')*np.exp(-T(.05)*50),.2+i*.018)
# music: 88 bpm pizzicato in D minor, brighter after the last reveal
mus=np.zeros(N);b=60/88;ch=[(50,(62,65,69)),(46,(62,65,70)),(43,(62,67,70)),(45,(61,64,69))];last=tm['phrases'][st.get('major_from',st['raaz'][2]+4)]['t0'];maj=[(50,(62,66,69)),(55,(62,67,71)),(47,(62,66,71)),(57,(61,64,69))]
chs=[tm['phrases'][c['from']]['t0'] for c in st.get('chapters',[])];alt=[(43,(62,67,70)),(50,(62,65,69)),(46,(62,65,70)),(48,(64,67,72))] # long videos: chapters alternate progressions
for n in range(int(tm['dur']/(b/2))+1):
    t=n*b/2;bar=n//8;cn=sum(t>=x for x in chs);root,c=(maj if t>last else alt if cn%2 else ch)[bar%4];k=n%8
    if k in(0,3,6):add(mus,t,pluck(root,.6),.34)
    if k in(2,4,7):add(mus,t,sum(pluck(m,.3) for m in c),.10)
    if bar%2 and k in(1,3,5,6):add(mus,t,pluck(c[(k*2+bar)%3]+12,.4),.15)
    if k%2:add(mus,t,flt(noise(.05),6000,'high')*np.exp(-T(.05)*80),.10)
    if k==4:add(mus,t,flt(noise(.09),[900,4000],'band')*np.exp(-T(.09)*45),.18)
fx=np.zeros(N)
for i,dt,k in st['sfx']:add(fx,tm['phrases'][i]['t0']+dt,S[k],.5)
for s in st['scenes'][1:]:add(fx,tm['phrases'][s['from']]['t0']-.22,S['tear' if s.get('trans')=='tear' else 'whoosh'],.5 if s.get('trans')=='tear' else .28)
v=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',sys.argv[3],'-af','highpass=f=75,acompressor=threshold=-20dB:ratio=3:attack=5:release=90,loudnorm=I=-16:TP=-2','-ac','1','-ar',str(sr),'-f','f32le','-'],capture_output=True).stdout,np.float32);v=np.pad(v,(0,max(0,N-len(v))))[:N]
env=flt(np.abs(v),3,'low');env=np.clip(env/(np.percentile(env,90)+1e-9),0,1)
mix=v+mus*.42*(1-.5*env)+fx*.62*(1-.25*env);mix[-int(.05*sr):]*=np.linspace(1,0,int(.05*sr));mix=np.tanh(mix*1.05)/1.1
wavfile.write(sys.argv[4]+'.raw.wav',sr,(np.clip(mix,-1,1)*32767).astype(np.int16))
subprocess.run(['ffmpeg','-v','error','-y','-i',sys.argv[4]+'.raw.wav','-af','loudnorm=I=-14:TP=-1.2:LRA=6','-ar','44100',sys.argv[4]],check=True)
import os;os.remove(sys.argv[4]+'.raw.wav')
