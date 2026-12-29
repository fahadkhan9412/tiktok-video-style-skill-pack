// Ready characters. Use: CAST.founder({x:540,t}) and override anything: CAST.founder({x:540,t,mood:'sad',top:'#1f6f78'})
// Generic people only. Never aim for the likeness of a real person.
const SKIN={fair:'#e6b088',wheat:'#c98d5e',brown:'#a8703f',deep:'#7a4a2e'};
const CS=LONG?.74:.9; // default size for the main person in each format
const who=d=>o=>puppet({s:(d.k||1)*CS,seed:d.seed||1,...d,...o});
const CAST={
 founder:who({hair:'#2b2024',skin:SKIN.fair,top:'#e8642c',legs:'#38435f',seed:4}),
 partner:who({hair:'#6b4a2e',skin:SKIN.fair,top:'#1f6f78',legs:'#5a5f6b',seed:3}),
 boss:who({hair:'#2b2024',skin:SKIN.wheat,top:'#2b3352',legs:'#2b3352',suit:1,tie:'#d62839',seed:5}),
 rival:who({hair:'#17110f',skin:SKIN.fair,top:'#5c1220',legs:'#23232c',suit:1,tie:'#e9b44c',stache:1,seed:8}),
 oldman:who({hair:'#2b2024',grey:1,bald:1,stache:1,glasses:1,skin:SKIN.fair,top:'#6b4a35',legs:'#5a5f6b',seed:7}),
 inventor:who({hair:'#6b4a2e',grey:1,glasses:1,skin:SKIN.fair,top:'#fffaf0',shirt:'#cfe9ee',legs:'#38435f',seed:9}),
 worker:who({hair:'#2b2024',cap:'#e9b44c',skin:SKIN.wheat,top:'#2f62a8',shirt:'#e9b44c',legs:'#2f62a8',seed:6}),
 shopkeeper:who({hair:'#2b2024',bald:1,stache:1,skin:SKIN.wheat,apron:'#4d8b6a',top:'#8c5a3c',seed:2}),
 chef:who({hair:'#2b2024',stache:1,topi:'#fffaf0',skin:SKIN.wheat,apron:'#fffaf0',top:'#d62839',seed:11}),
 woman:who({hair:'#4a2f22',long:1,skin:SKIN.fair,top:'#d62839',skirt:1,k:.96,seed:12}),
 officer:who({hair:'#2b2024',long:150,glasses:1,skin:SKIN.wheat,top:'#2b3352',legs:'#2b3352',suit:1,k:.96,seed:13}),
 mother:who({hair:'#2b2024',scarf:'#7a4a8c',skin:SKIN.wheat,top:'#5d6fa5',skirt:1,k:.93,seed:14}),
 student:who({hair:'#6b3b26',scarf:'#e9b44c',skin:SKIN.fair,top:'#1f6f78',skirt:1,k:.88,seed:15}),
 boy:who({hair:'#3a2519',skin:SKIN.wheat,top:'#c4893b',legs:'#6b4a35',k:.66,seed:16}),
 girl:who({hair:'#3a2519',long:210,skin:SKIN.wheat,top:'#e9804d',skirt:1,k:.62,seed:17}),
 desiMan:who({hair:'#17110f',stache:1,skin:SKIN.brown,top:'#cfe0d2',shirt:'#fffaf0',legs:'#e9efe6',kameez:1,seed:18}),
 baba:who({hair:'#17110f',grey:1,beard:1,topi:'#fffaf0',skin:SKIN.brown,top:'#8fa7b8',shirt:'#fffaf0',legs:'#fffaf0',kameez:1,seed:19}),
 pagri:who({hair:'#17110f',beard:1,turban:'#e8642c',skin:SKIN.brown,top:'#fffaf0',shirt:'#e9b44c',legs:'#fffaf0',kameez:1,seed:20}),
 player:who({hair:'#17110f',skin:SKIN.deep,top:'#2f8f6b',shirt:'#2f8f6b',legs:'#fffaf0',num:'10',seed:24}),
 king:who({hair:'#6b4a2e',beard:1,crown:1,skin:SKIN.fair,top:'#8f1d33',shirt:'#e9b44c',legs:'#5c1220',seed:22}),
 detective:who({hair:'#2b2024',hat:'#6b4a35',skin:SKIN.fair,top:'#8c6a46',shirt:'#b08d5f',legs:'#3b2a2a',seed:23})
};
// small people in a row: crowd(t,[x,x,x],{s:.45,cheer:true})
function crowd(t,xs,o={}){const k=['worker','woman','desiMan','founder','mother','baba','player','student'];xs.forEach((x,i)=>CAST[k[i%k.length]]({x,t,s:(o.s||.5),seed:i+3,...(o.cheer?{armL:2.5,armR:-2.5}:{}),...o.all}))}
