"""Every sound effect and the music, synthesised from scratch in numpy: no samples, no licence needed.
S[name] = effect as an array. music(dur, moods) = background track. Used by sound.py and export_sounds.py."""
import numpy as np
from scipy.signal import butter,sosfilt
sr=44100;rg=np.random.default_rng(3)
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
# --- extra effects (own random generator, so the ones above never change)
r2=np.random.default_rng(11);nz=lambda d:r2.standard_normal(int(d*sr))
def seq(d,L):
    o=np.zeros(int(d*sr))
    for t,x,g in L:add(o,t,x,g)
    return o
t=T(.05);_ck=flt(nz(.05),[1500,7000],'band')*np.exp(-t*110)
S['click']=_ck*.9
S['camera']=seq(.4,[(0,_ck,1),(.07,_ck,.8),(.07,flt(nz(.22),[2500,8000],'band')*np.exp(-T(.22)*18),.35)])
S['cash']=seq(1.2,[(0,_ck,.9),(.07,_ck,.7),(.14,bell(93,1),.4),(.17,bell(98,1),.35)])
S['cheer']=seq(2.2,[(0,flt(nz(2.2),[500,2600],'band')*np.sin(np.pi*T(2.2)/2.2)**.6,.45)]+[(float(r2.random()*1.7),flt(nz(.04),[900,3500],'band')*np.exp(-T(.04)*70),.5) for _ in range(150)])
_hb=np.sin(2*np.pi*(52*T(.22)-40*T(.22)**2))*np.exp(-T(.22)*18);S['heartbeat']=seq(1.8,[(0,_hb,1.2),(.24,_hb,.8),(.9,_hb,1.2),(1.14,_hb,.8)])
S['typewriter']=seq(1.1,[(i*.085+float(r2.random())*.02,_ck,.45+.3*float(r2.random())) for i in range(11)]+[(.98,bell(96,.1),.3)])
t=T(1.4);S['riser']=flt(nz(1.4),1200,'high')*(t/1.4)**2.2*.35+sweep(180,900,1.4)*(t/1.4)**2*.16
S['paper']=flt(nz(.3),[1800,9000],'band')*np.repeat(r2.random(30),int(.3*sr)//30+1)[:int(.3*sr)]*np.sin(np.pi*T(.3)/.3)*.6
S['swoosh_up']=np.concatenate([S['whoosh'][::-1][:int(.3*sr)]])*1.1
S['fail']=seq(1.2,[(0,pluck(58,.4),.5),(.25,pluck(57,.4),.5),(.5,pluck(56,.4),.5),(.75,pluck(55,.8),.6)])
S['win']=seq(1.4,[(0,pluck(74,.4),.35),(.11,pluck(78,.4),.35),(.22,pluck(81,.4),.35),(.33,bell(86,1),.4)])
S['clock']=seq(2,[(i*.5,_ck if i%2 else np.roll(_ck,60),.8) for i in range(4)])
# --- music, 88 bpm pizzicato. mood -> four bars of (bass note, chord)
MOODS={
 'mystery':[(50,(62,65,69)),(46,(62,65,70)),(43,(62,67,70)),(45,(61,64,69))],   # D minor: default
 'mystery2':[(43,(62,67,70)),(50,(62,65,69)),(46,(62,65,70)),(48,(64,67,72))],  # variation for even chapters
 'bright':[(50,(62,66,69)),(55,(62,67,71)),(47,(62,66,71)),(57,(61,64,69))],    # D major: payoff
 'sad':[(45,(60,64,69)),(41,(60,65,69)),(48,(60,64,67)),(43,(59,62,67))],       # A minor, half the notes
 'tension':[(50,(62,65,68)),(51,(63,66,70)),(50,(62,65,68)),(49,(61,64,67))],   # chromatic, no release
 'upbeat':[(48,(64,67,72)),(43,(62,67,71)),(45,(64,69,72)),(41,(65,69,72))],    # C G Am F, with a kick
 'desi':[(50,(62,66,69)),(51,(63,67,70)),(50,(62,66,69)),(48,(60,63,67))]}      # Phrygian dominant colour
_kick=np.sin(2*np.pi*(48*T(.2)+6*np.exp(-T(.2)*30)*-1))*np.exp(-T(.2)*20)
def music(dur,plan):
    """plan = [(start second, mood), ...], first one at 0"""
    N=int(dur*sr);mus=np.zeros(N);b=60/88
    for n in range(int(dur/(b/2))+1):
        t=n*b/2;bar=n//8;mood=[m for a,m in plan if t>=a or a==0][-1];root,c=MOODS[mood][bar%4];k=n%8;soft=mood=='sad'
        if k in((0,4) if soft else (0,3,6)):add(mus,t,pluck(root,.6),.34)
        if k in((2,6) if soft else (2,4,7)):add(mus,t,sum(pluck(m,.3) for m in c),.10)
        if bar%2 and k in(1,3,5,6) and not soft:add(mus,t,pluck(c[(k*2+bar)%3]+12,.4),.15)
        if soft and k in(3,7):add(mus,t,pluck(c[(k+bar)%3]+12,.7),.12)
        if mood=='desi' and k in(1,2,5):add(mus,t,pluck(c[(k+bar)%3]+13 if k==2 else c[k%3]+12,.35),.13)
        if k%2:
            q=flt(noise(.05),6000,'high')*np.exp(-T(.05)*80)
            if not soft:add(mus,t,q,.10)
        if k==4:
            q=flt(noise(.09),[900,4000],'band')*np.exp(-T(.09)*45)
            if not soft:add(mus,t,q,.18)
        if mood in('upbeat','desi') and k in(0,4) :add(mus,t,_kick,.5)
        if mood=='tension' and k in(0,1):add(mus,t,_hb,.35)
    return mus

# --- fast mode music, 118 bpm (story.json "fast":true): drums, moving bass, a tune, a break and a lift before every new part
_r3=np.random.default_rng(29);_nz=lambda d:_r3.standard_normal(int(d*sr))
_k2=np.sin(2*np.pi*np.cumsum(46+120*np.exp(-T(.24)*34))/sr)*np.exp(-T(.24)*13);_k2=np.tanh(_k2*1.6)
_clap=sum(np.pad(flt(_nz(.13),[900,5200],'band')*np.exp(-T(.13)*34),(int(o*sr),int((.03-o)*sr)))[:int(.155*sr)] for o in(0,.012,.026))*.5
_hat=flt(_nz(.05),7500,'high')*np.exp(-T(.05)*85);_ohat=flt(_nz(.2),7000,'high')*np.exp(-T(.2)*18)
_shk=flt(_nz(.07),[4500,9500],'band')*np.sin(np.pi*T(.07)/.07)
_crash=flt(_nz(1.8),4200,'high')*np.exp(-T(1.8)*2.6)
def _bass(m,d):t=T(d);w=f(m);return np.tanh(1.7*(np.sin(2*np.pi*w*t)+.45*np.sin(4*np.pi*w*t)+.2*np.sin(6*np.pi*w*t)))*np.exp(-t*3.2)*np.minimum(1,t/.004)*np.minimum(1,(d-t)/.02)
def _brass(ms,d):
    t=T(d);return sum(sum(np.sin(2*np.pi*f(m)*h*t+h)/h for h in range(1,7)) for m in ms)*np.minimum(1,t/.012)*np.exp(-t*6)/3
TUNES=[(0,None,2,None,1,None,2,3,None,2,None,1,0,None,1,None),(2,None,None,2,3,None,2,None,1,None,None,1,2,None,0,None),(0,1,2,None,3,None,2,1,0,None,2,None,1,None,None,None)]
def music_fast(dur,plan,bpm=118):
    """same arguments as music(); 16 steps to a bar, energy grows inside every part so nothing loops unchanged"""
    N=int(dur*sr);mus=np.zeros(N);s16=60/bpm/4;starts=[a for a,_ in plan]+[dur];c0={}
    def once(k,fn):
        if k not in c0:c0[k]=fn()
        return c0[k]
    for n in range(int(dur/s16)+1):
        t=n*s16;pi=max(i for i,(a,_) in enumerate(plan) if t>=a or i==0);mood=plan[pi][1];a,z=plan[pi][0],starts[pi+1]
        bar=n//16;k=n%16;root,c=MOODS[mood][bar%4];in_=int((t-a)/(16*s16));left=z-t;dark=mood in('mystery','mystery2');soft=mood=='sad'
        brk=left<4*s16*1.02 and z<dur          # last beat before a new part: drums stop, snare roll
        lvl=0 if soft else min(3,1+in_//2+(mood in('upbeat','bright','desi')))
        cn=list(c)+[c[0]+12]
        if n and t-a<s16 and pi:add(mus,t,_crash,.20 if not soft else .08)
        if brk:
            if not soft:add(mus,t,_clap,.10+.05*(k%4))
            continue
        if soft:                                 # sad: heartbeat pulse and slow broken chords, still moving
            if k in(0,8):add(mus,t,once(('b',root),lambda:pluck(root,1)),.34);add(mus,t,_k2,.22)
            if k%2==0:add(mus,t,once(('p',cn[(k//2)%4]),lambda:pluck(cn[(k//2)%4]+12,.6)),.12)
            if k%4==2:add(mus,t,_shk,.05)
            continue
        if k in((0,4,8,12) if lvl>=2 else (0,8,10)):add(mus,t,_k2,.50)
        if k in(4,12):add(mus,t,_clap,.30)
        if k%2==0:add(mus,t,_hat,.10 if k%4 else .06)
        elif lvl>=2:add(mus,t,_shk,.075)
        if lvl>=2 and k%4==2:add(mus,t,_ohat,.05)
        bp={0:0,3:0,6:12,8:0,11:7,14:12} if lvl>=2 else {0:0,3:0,8:0,11:12}
        if k in bp:m=root-(12 if root>47 else 0)+bp[k];add(mus,t,once(('B',m),lambda:_bass(m,s16*2.6)),.24)
        if k in(2,6,10,14) or(lvl>=2 and k in(7,15)):add(mus,t,once(('c',c),lambda:sum(pluck(m,.28) for m in c)),.095)
        if lvl>=2 and bar%2==0 and k in(0,3):add(mus,t,once(('H',c),lambda:_brass(c,.32)),.085 if not dark else .06)
        q=TUNES[(bar//2+pi)%3][k]
        if q is not None and(bar%4!=3 or lvl>=3) and in_>=1:add(mus,t,once(('T',cn[q]),lambda:pluck(cn[q]+12,.42)),.17)
        if mood=='tension' and k in(1,5,9,13):add(mus,t,_shk,.09)
        if bar%8==7 and k>=12:add(mus,t,_clap,.12)
    return mus
