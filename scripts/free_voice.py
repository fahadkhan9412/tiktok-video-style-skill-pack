"""Free offline draft narration, plus exact timing (no align.py needed). Urdu: Piper. English: Kokoro, when the model path is a folder
with voices.bin (sherpa-onnx release "kokoro-multi-lang-v1_0", Apache licence, pip install sherpa-onnx==1.10.46: newer ones skip unknown words; story.json "draft_speaker": number).
usage: free_voice.py story.json model.onnx out_voice.mp3 out_timing.json
Needs: pip install piper-tts, and the "ur_PK-fasih-medium" Piper voice (MIT licence).
story.json options: pace (1.0 = normal, higher = slower), say {phrase index: text for the voice}, hold (silent seconds at the end)."""
import sys,json,subprocess,warnings,numpy as np
warnings.filterwarnings('ignore')
from align import words,wt,SP
import os
st=json.load(open(sys.argv[1]));SP.update(st['spoken']);M=sys.argv[2]
if os.path.isdir(M):
    import sherpa_onnx as so
    KK=so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(kokoro=so.OfflineTtsKokoroModelConfig(model=M+'/model.onnx',voices=M+'/voices.bin',tokens=M+'/tokens.txt',data_dir=M+'/espeak-ng-data',lexicon=M+'/lexicon-us-en.txt',dict_dir=M+'/dict'),num_threads=4)));sr=KK.sample_rate
    say_=lambda s:np.array(KK.generate(s,sid=st.get('draft_speaker',9),speed=1/st.get('pace',1)).samples,np.float32)
else:
    from piper import PiperVoice,SynthesisConfig
    v=PiperVoice.load(M);sr=v.config.sample_rate;cfg=SynthesisConfig(length_scale=st.get('pace',1.15),noise_scale=.5,noise_w_scale=.7)
    say_=lambda s:np.concatenate([c.audio_float_array for c in v.synthesize(s,syn_config=cfg)]).astype(np.float32)
say={int(a):b for a,b in st.get('say',{}).items()}
def sp(i):
    p=say.get(i,st['phrases'][i])
    for a,b in st['spoken'].items():p=p.replace(a,b)
    return p.replace(' !','!').replace(' ؟','؟')
ph=st['phrases'];para=set(st['paragraph_after']);sents=[];cur=[]
for i,p in enumerate(ph): # a sentence = phrases up to one ending in . ! ?
    cur.append(i)
    if p[-1] in '۔!؟.?' or i in para or i==len(ph)-1:sents.append(cur);cur=[]
out=[np.zeros(int(.1*sr),np.float32)];t=.1;P=[]
for s in sents:
    x=say_(' '.join(sp(i) for i in s))
    on=np.flatnonzero(np.abs(x)>.012);x=x[max(0,on[0]-300):on[-1]+900];x=x/np.abs(x).max()*.8;d=len(x)/sr
    k=np.array([wt(sp(i)) for i in s]);e=np.concatenate([[0],np.cumsum(k)/k.sum()])*d;h=int(.02*sr);en=np.array([np.sqrt((x[j:j+2*h]**2).mean()) for j in range(0,len(x),h)])
    for z in range(1,len(s)): # snap inner boundaries to the quietest moment nearby
        a,b=int(max(e[z]-.4,e[z-1]+.25)/.02),int(min(e[z]+.4,d-.2)/.02)
        if b>a:e[z]=(a+np.argmin(en[a:b]+.02*np.abs(np.arange(a,b)*.02-e[z]))+1)*.02
    for z,i in enumerate(s):u,w=t+e[z],t+e[z+1];P.append(dict(i=i,t0=round(float(u),3),t1=round(float(w),3),words=words(ph[i],u,w)))
    g=st.get('gap_paragraph',.55) if s[-1] in para else st.get('gap',.26);out+=[x,np.zeros(int(g*sr),np.float32)];t+=len(x)/sr+int(g*sr)/sr
y=np.concatenate(out)
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(sr),'-ac','1','-i','-','-ar','44100','-b:a','128k',sys.argv[3]],input=y.tobytes(),check=True)
json.dump(dict(dur=round(t+st.get('hold',0),2),exact=True,phrases=P),open(sys.argv[4],'w'),ensure_ascii=False);print('dur',round(t,2),'+ hold',st.get('hold',0))
