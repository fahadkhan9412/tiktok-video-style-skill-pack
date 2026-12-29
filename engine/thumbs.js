// Thumbnails. Config: {template, words:[[text,red?],..], bg, ...}. Long page = 16:9, short page = 9:16 cover.
const arrow=(x,y,s,r)=>put(prop('Tarr',330,230,g=>poly(g,[[-160,-36],[30,-36],[30,-100],[160,0],[30,100],[30,36],[-160,36]],C.gold),13),x,y,s,r);
const art=(c,d)=>c.photo?photo(c.photo,c.pw||380):PROPS[c.prop||d](...(c.args||[]));
const big=(who,o)=>CAST[who||'founder']({t:1,mood:'o',look:[0,0],...o});
function thWords(c,y,z,max){const w=(c.words||[]).map(([s,r])=>[s,r,-9]);headline(1.3,w,c.y??y,c.z??z,max)}
const THUMBS={
 // two sides fighting: left/right = {name, who, props for the character}
 versus(c){versusBg(0,c.ca,c.cb);const l=c.left,r=c.right;if(LONG){big(l.who,{x:330,y:1230,s:1.12,mood:'angry',look:[1,0],...l.o});big(r.who||'rival',{x:1590,y:1230,s:1.12,mood:'angry',look:[-1,0],...r.o});put(PROPS.word(l.name,150),520,880,1,-.04);put(PROPS.word(r.name,150),1400,880,1,.04);put(PROPS.bolt(),960,610,1);thWords(c,205,190,1650)}
  else{X.save();X.beginPath();X.rect(0,0,W,CY+60);X.clip();big(l.who,{x:300,y:1330,s:1.05,mood:'angry',look:[1,.4],...l.o});X.restore();big(r.who||'rival',{x:780,y:1960,s:1.05,mood:'angry',look:[-1,-.4],...r.o});put(PROPS.word(l.name,150),690,810,1,-.04);put(PROPS.word(r.name,150),380,1560,1,.04);put(PROPS.bolt(),850,1010,.75);thWords(c,300,165,980)}},
 // shocked face, one object, one number
 price(c){(BG[c.bg]||BG.orange)(1);if(LONG){big(c.who,{x:400,y:1330,s:1.3,look:[.9,-.1],armR:-2.2,...c.o});put(art(c,'mystery'),1330,640,c.ps||1.45,-.05);if(c.price)put(PROPS.price(c.price),1560,900,1.3,.1);arrow(850,760,.95,-.1);thWords(c,205,190,1650)}
  else{big(c.who,{x:300,y:1980,s:1.25,look:[.8,-.7],armR:-2.4,...c.o});put(art(c,'mystery'),560,800,c.ps||1.5,-.05);if(c.price)put(PROPS.price(c.price),770,1150,1.35,.1);thWords(c,290,170,980)}},
 // sealed secret: object hidden as a dark shape until the viewer clicks
 secret(c){stage(1);const p=art(c,'bag');const dark=sprite('Tsil'+(c.photo||c.prop||'bag'),p.width,p.height,g=>{g.drawImage(p,0,0);g.globalCompositeOperation='source-in';g.fillStyle='#120b1c';g.fillRect(0,0,p.width,p.height)});const x=LONG?1300:540,y=LONG?640:820,s=c.ps||(LONG?1.7:1.8);X.save();const r=X.createRadialGradient(x,y,30,x,y,620);r.addColorStop(0,'rgba(255,225,140,.95)');r.addColorStop(1,'rgba(255,225,140,0)');X.fillStyle=r;X.fillRect(0,0,W,H);X.restore();put(dark,x,y,s);label(LTR?'?':'؟',x,y,LONG?190:200,C.red,'#fff',1,.05);big(c.who||'detective',LONG?{x:420,y:1330,s:1.3,look:[.9,0],armR:-1.6,...c.o}:{x:540,y:2060,s:1.2,look:[0,-1],armL:2.4,armR:-2.4,...c.o});thWords(c,LONG?205:290,LONG?190:170,LONG?1650:980)},
 // small beginning -> huge result
 growth(c){versusBg(0,c.ca||'#5a4a63',c.cb||'#0f6b45');if(LONG){put(art(c,'shoe'),400,560,.75,-.06);label(c.from,400,790,96,'#fffdf6',C.navy);for(const[x,y]of[[1240,850],[1420,850],[1600,850],[1330,770],[1510,770],[1420,690]])put(PROPS.note(),x,y,.44);put(art(c,'shoe'),1420,500,1.45,-.1);label(c.to,1420,960,120,C.red,'#fff');arrow(870,600,1.1,-.12);thWords(c,215,165,1650)}
  else{put(art(c,'shoe'),420,690,.8,-.06);label(c.from,760,860,84,'#fffdf6',C.navy);put(art(c,'shoe'),540,1330,1.7,-.1);label(c.to,540,1610,130,C.red,'#fff');arrow(230,980,.9,1.4);thWords(c,270,160,980)}},
 // brand + a place the viewer knows
 place(c){(BG[c.bg]||BG.green)(1);const o={t:1,armL:2.5,armR:-2.5};if(LONG){CAST[c.who||'desiMan']({...o,x:300,y:1180,s:1.05});CAST[c.who2||'baba']({...o,x:1620,y:1180,s:1.05});put(art(c,'football'),960,590,c.ps||1.35);put(PROPS.pin(),1160,440,.95,.1);put(PROPS.word(c.name,170,'#0b6b3a'),960,900,1,-.03);thWords(c,225,165,1650)}
  else{CAST[c.who||'desiMan']({...o,x:210,y:1800,s:1});CAST[c.who2||'baba']({...o,x:870,y:1800,s:1});put(art(c,'football'),540,820,c.ps||1.6);put(PROPS.pin(),800,620,1,.1);put(PROPS.word(c.name,170,'#0b6b3a'),540,1500,1,-.03);thWords(c,285,165,980)}}
};
function drawThumb(c){LTR=c.lang=='en';X.setTransform(1,0,0,1,0,0);X.globalAlpha=1;THUMBS[c.template](c);if(c.episode){at(LONG?110:120,LONG?H-70:105,g=>{const b=torn(195,96,C.red,8);g.drawImage(b,-b.width/2,-b.height/2);g.font=F.en(44);g.textAlign='center';g.fillStyle='#fff';g.fillText('#'+c.episode,0,16)},1.1,-.05)}
 const r=X.createRadialGradient(W/2,H/2,H*.45,W/2,H/2,Math.hypot(W,H)*.56);r.addColorStop(0,'rgba(0,0,0,0)');r.addColorStop(1,'rgba(20,0,20,.42)');X.fillStyle=r;X.fillRect(0,0,W,H)}
// catalogue sheets for screenshots/ (scripts/catalog.mjs)
const SHEETS={
 characters(){BG.teal();X.fillStyle='#2f6a62';X.fillRect(0,0,W,H);Object.keys(CAST).forEach((k,i)=>{const x=140+(i%7)*273,y=330+Math.floor(i/7)*352;CAST[k]({x,y,t:1,s:.33});X.font=F.en(24);X.textAlign='center';X.fillStyle='#fffaf0';X.fillText('CAST.'+k,x,y+22)})},
 moods(){X.fillStyle='#8a3551';X.fillRect(0,0,W,H);const l=[["mood:'happy'",{}],["mood:'sad'",{mood:'sad'}],["mood:'angry'",{mood:'angry'}],["mood:'o'",{mood:'o'}],["look:[1,0]",{look:[1,0]}],["look:[0,-1]",{look:[0,-1]}],["armR:-1.4",{armR:-1.4}],["armL:2.5, armR:-2.5",{armL:2.5,armR:-2.5}],["walk:1",{walk:1,t:.15}],["flip:1, armR:-1.4",{flip:1,armR:-1.4}],["tilt:.15",{tilt:.15}],["glasses:1, beard:1",{glasses:1,beard:1}]];l.forEach(([n,o],i)=>{const x=190+(i%6)*310,y=490+Math.floor(i/6)*520;CAST.founder({x,y,t:1,s:.5,...o});X.font=F.en(23);X.textAlign='center';X.fillStyle='#fffaf0';X.fillText(n,x,y+34)})},
 props(){X.fillStyle='#27316b';X.fillRect(0,0,W,H);const k=Object.keys(PROPS);k.forEach((n,i)=>{const p=n=='word'?PROPS.word('BRAND',150):PROPS[n](),x=125+(i%8)*239,y=125+Math.floor(i/8)*262,s=Math.min(196/p.width,190/p.height);put(p,x,y,s);X.font=F.en(20);X.textAlign='center';X.fillStyle='#fffaf0';X.fillText('PROPS.'+n,x,y+126)})}
};
