"""Write the whole sound library as files: sounds/effects/*.mp3 and sounds/music/*.mp3 (60 s beds). usage: export_sounds.py [seconds]"""
import os,sys,subprocess,numpy as np
from soundkit import S,MOODS,music,sr
def save(x,p,g):
    x=x/np.abs(x).max()*g;subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(sr),'-ac','1','-i','-','-b:a','128k',p],input=x.astype(np.float32).tobytes(),check=True)

b=60/88*16;d=max(1,round((float(sys.argv[1]) if len(sys.argv)>1 else 65)/b))*b # whole 4-bar loops
os.makedirs('sounds/effects',exist_ok=True);os.makedirs('sounds/music',exist_ok=True)
for k,x in S.items():save(x,f'sounds/effects/{k}.mp3',.8)
for m in MOODS:save(music(d,[(0,m)]),f'sounds/music/{m}.mp3',.7)
print(len(S),'effects,',len(MOODS),'music beds of',round(d,1),'s')
