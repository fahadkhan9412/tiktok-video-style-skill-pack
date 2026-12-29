"""Mix voice + music + effects, duck under the voice, master to -14 LUFS. usage: sound.py story.json timing.json voice out.wav
Music moods: story.json "music": [[phrase index, mood], ...]; without it: mystery, turning bright at major_from."""
import json,sys,subprocess,numpy as np
from scipy.io import wavfile
from soundkit import S,MOODS,music,music_fast,add,flt,sr
st=json.load(open(sys.argv[1]));tm=json.load(open(sys.argv[2]));N=int(tm['dur']*sr);t0=lambda i:tm['phrases'][i]['t0']
if st.get('music'):plan=[(0,st['music'][0][1])]+[(t0(i),m) for i,m in st['music'][1:]]
else:plan=[(0,'mystery')]+[(t0(c['from']),'mystery' if k%2 else 'mystery2') for k,c in enumerate(st.get('chapters',[]))]+[(t0(st.get('major_from',st['raaz'][2]+4))+1e-9,'bright')]
plan.sort();FAST=st.get('fast');mus=(music_fast if FAST else music)(tm['dur'],plan)
fx=np.zeros(N)
for i,dt,k in st['sfx']:add(fx,tm['phrases'][i]['t0']+dt,S[k],.62 if FAST else .5)
if FAST: # a light sound on every phrase without its own effect, a riser and hit around every torn-paper cut
    has={i for i,_,_ in st['sfx']};fill=['pop','click','swoosh_up','paper']
    for i,p in enumerate(tm['phrases']):
        if i not in has:add(fx,p['t0'],S[fill[i%4]],.30)
        if p['t1']-p['t0']>2.2:add(fx,(p['t0']+p['t1'])/2,S['swoosh_up'],.20)
    for s in st['scenes'][1:]:
        if s.get('trans')=='tear':z=tm['phrases'][s['from']]['t0'];add(fx,z-1.4,S['riser'],.30);add(fx,z,S['boom'],.45)
for s in st['scenes'][1:]:add(fx,tm['phrases'][s['from']]['t0']-.22,S['tear' if s.get('trans')=='tear' else 'whoosh'],.5 if s.get('trans')=='tear' else .40 if FAST else .28)
v=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',sys.argv[3],'-af','highpass=f=75,acompressor=threshold=-20dB:ratio=3:attack=5:release=90,loudnorm=I=-16:TP=-2','-ac','1','-ar',str(sr),'-f','f32le','-'],capture_output=True).stdout,np.float32);v=np.pad(v,(0,max(0,N-len(v))))[:N]
env=flt(np.abs(v),3,'low');env=np.clip(env/(np.percentile(env,90)+1e-9),0,1)
mix=v+mus*(.50 if FAST else .42)*(1-(.55 if FAST else .5)*env)+fx*.62*(1-.25*env);mix[-int(.05*sr):]*=np.linspace(1,0,int(.05*sr));mix=np.tanh(mix*1.05)/1.1
wavfile.write(sys.argv[4]+'.raw.wav',sr,(np.clip(mix,-1,1)*32767).astype(np.int16))
subprocess.run(['ffmpeg','-v','error','-y','-i',sys.argv[4]+'.raw.wav','-af','loudnorm=I=-14:TP=-1.2:LRA=6','-ar','44100',sys.argv[4]],check=True)
import os;os.remove(sys.argv[4]+'.raw.wav')
