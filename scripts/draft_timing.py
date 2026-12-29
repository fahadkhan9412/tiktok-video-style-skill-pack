"""Estimated timing from letter count, to preview scenes before the voice exists. usage: draft_timing.py story.json out.json"""
import sys,json
from align import words,wt,spoken,SP
st=json.load(open(sys.argv[1]));SP.update(st['spoken']);t=.05;ph=[]
for i,p in enumerate(st['phrases']):
    d=wt(spoken(p,st['spoken']))*.078;ph.append(dict(i=i,t0=t,t1=t+d,words=words(p,t,t+d)));t+=d+(.4 if i in st['paragraph_after'] else .08)
json.dump(dict(dur=round(t+.1+st.get('hold',0),2),phrases=ph),open(sys.argv[2],'w'),ensure_ascii=False);print('dur',round(t,2))
