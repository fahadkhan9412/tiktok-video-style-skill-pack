// Ready scenes for both formats. Each KIT.x(options) returns a scene function (t,lt)=>draw.
// "ph" options are phrase indexes from story.json: the thing appears when that phrase is spoken.
const U={cx:W/2,cy:LONG?560:930,f:LONG?1:1,x:f=>W*f,s:LONG?1:1.12}; // U.x(.25) = a quarter of the width
const pop=(t,ph,d=0,len=.32)=>back(P(t,T(ph,d-.05),len));
const slide=(t,ph,from,to,len=.4)=>lerp(from,to,out(P(t,T(ph,-.05),len)));
// headline: HL([['ایک',0,12],['خواب',1,12,.2]]) = [text, red?, phrase, extra delay]; a year or $ sum in Latin digits is drawn bigger
const HL=(w,o={})=>t=>{const big=isL(w[0][0])&&w.length==1;headline(t,w.map(([s,r,i,d])=>[s,r,T(i,d||0)]),o.y??(LONG?(big?70:104):(big?340:345)),o.z??(big?190:LONG?104:126),o.max??(LONG?900:940),o.mid??W/2)};
// switch headlines inside one scene: HLs([5,HL(..)],[8,HL(..)]) = from phrase 5, from phrase 8
const HLs=(...a)=>t=>{const q=a.findLast(([p])=>t>=T(p,-.05))||a[0];q[1](t)};
const BG={orange:t=>rays(t,'#eb9f35','#f7bd57','rgba(255,246,205,.9)','#743a22'),green:t=>rays(t,'#0f6b45','#178055','rgba(235,255,215,.6)','#0b3a29'),red:t=>rays(t,'#b3202f','#cc3340','rgba(255,214,150,.7)','#5c1220'),blue:t=>rays(t,'#1f4f8f','#2b62ab','rgba(210,230,255,.5)','#14284c'),purple:t=>rays(t,'#4a3a8a','#5a4aa0','rgba(230,220,255,.6)','#241a48'),
 teal:()=>wall('#2f6a62','rgba(255,240,200,.08)','#5b3427'),wine:()=>wall('#8a3551','rgba(255,240,200,.08)','#3d1a28'),navy:()=>wall('#27316b','rgba(255,255,220,.09)','#2a1c33'),dark:()=>wall('#4a2b3f','rgba(255,240,200,.08)','#2d1822'),day,night,hills,stage};
const KIT={
 // hook: a mystery card and a price tag
 mystery:o=>t=>{(BG[o.bg]||BG.orange)(t);put(o.art?o.art():PROPS.mystery(),U.cx,U.cy+Math.sin(t*2)*6,1.15,-.04+Math.sin(t*1.6)*.015);if(o.price&&o.ph!=null){put(PROPS.price(o.price),U.cx+215,U.cy+230,pop(t,o.ph)*1.05,.14+Math.sin(t*4)*.05);burst(t,T(o.ph),U.cx+215,U.cy+230,3,26)}},
 // one object, slowly growing on rays
 product:o=>(t,lt)=>{(BG[o.bg]||BG.orange)(t);put(o.art(),U.cx,U.cy+Math.sin(t*2)*8,lerp(.8,o.s||1.7,out(P(lt,0,1.4))),o.r??-.1);if(o.ph!=null)burst(t,T(o.ph),U.cx,U.cy,5,34)},
 // torn split screen with two names
 versus:o=>t=>{versusBg(t,o.ca,o.cb);const v=!LONG;[[o.a,o.pa,-1],[o.b,o.pb,1]].forEach(([n,ph,d])=>{const x=v?U.cx:U.x(.5+d*.255),y=v?U.cy+d*300:440;if(o.art)put(o.art(d),x,y+(v?190:270),v?.7:1.05,d*.07);const wd=PROPS.word(n,190);put(wd,x,y,pop(t,ph)*Math.min(1,(v?960:790)/wd.width),d*.04);burst(t,T(ph),x,y,ph,24)})},
 // the three sealed envelopes; host is a CAST function
 envelopes:o=>t=>{stage(t);if(o.host)o.host({x:U.cx,t,y:FLOOR+(LONG?190:210),armL:2.5,armR:-2.5,look:[0,-1],mood:'o'});for(let i=0;i<3;i++){const p=T(o.ph,.15+i*.2),th=i==2&&o.third!=null&&t>T(o.third);put(envS(i+1,LONG?330:290,0),U.cx+(i-1)*(LONG?470:318),(LONG?(o.host?380:590):760)+(i==1?-40:0)+Math.sin(t*2+i)*8,back(P(t,p,.3))*(th?1.12:1),(i-1)*.06+(th?Math.sin(t*22)*.035:0));burst(t,p,U.cx+(i-1)*(LONG?470:325),LONG?560:760,i+2,10)}},
 // envelope n opens
 reveal:(n,ph)=>(t,lt)=>{stage(t);const o=T(ph,.38),q=P(t,o,.3),y=LONG?690:1010,w=LONG?440:560;if(q>0){X.save();X.globalAlpha=.5*q;const r=X.createRadialGradient(U.cx,y-130,30,U.cx,y-130,560);r.addColorStop(0,'#ffe9a8');r.addColorStop(1,'rgba(255,233,168,0)');X.fillStyle=r;X.fillRect(0,0,W,FLOOR);X.restore();at(U.cx,lerp(y-20,y-w*.72,back(q)),g=>{rr(g,-120,-120,240,280,10,C.red,C.cream,8);g.font=F.en(170);g.textAlign='center';g.fillStyle='#fff';g.fillText(n,0,14)})}put(envS(n,w,q>0?1:0),U.cx,y+Math.sin(t*2)*5,back(P(lt,0,.3)),q<=0?Math.sin(lt*40)*.03:0);burst(t,o,U.cx,y-100,n*7,38)},
 // two people walk in; shake = phrase of the handshake; angry = phrase of a fight
 meet:o=>t=>{(BG[o.bg]||hills)(t);const g=LONG?228:240,h=o.shake!=null?pop(t,o.shake,.2):0,m=o.angry!=null&&t>T(o.angry),s=LONG?.76:.95,k=LONG?g:g*1.0;const A={t,s,look:[.8,0],mood:m?'angry':'happy',armR:m?-1.5+Math.sin(t*12)*.12:lerp(-.25,-1.42,h),armL:.2};o.a({...A,x:slide(t,o.pa,-300,U.cx-k,.5)});o.b({...A,x:slide(t,o.pb,W+300,U.cx+k,.5),flip:1});if(o.shake!=null)burst(t,T(o.shake,.35),U.cx,FLOOR-(LONG?370:450),8,36);if(m)put(PROPS.bolt(),U.cx,LONG?430:800,pop(t,o.angry,.25)*.8,Math.sin(t*9)*.05)},
 // person in front of a shop
 shop:o=>t=>{(BG[o.bg]||day)(t);shopAt({sign:o.sign,c1:o.c1||'#23232c',closed:o.closed!=null&&t>T(o.closed)},LONG?1180:630,FLOOR+10,LONG?.86:1);(o.who||CAST.founder)({x:LONG?560:190,t,armR:-1.7,look:[.8,-.4],mood:o.mood||'happy'});if(o.closed!=null)stamp(LTR?'CLOSED':'بند',LONG?1180:630,LONG?620:1130,t,T(o.closed,.1),110)},
 // old name crossed out, then the new one
 rename:o=>t=>{(BG[o.bg]||BG.blue)(t);if(t<T(o.pb,-.05)){put(PROPS.word(o.from,200),U.cx,U.cy-60,pop(t,o.pa),-.03);const q=P(t,T(o.cut??o.pa,.5),.2);if(q>0){const w=meas(o.from,200)/2+60;X.save();X.strokeStyle=C.red;X.lineWidth=30;X.lineCap='round';X.beginPath();X.moveTo(U.cx-w,U.cy+50);X.lineTo(U.cx-w+2*w*q,U.cy+50-220*q);X.stroke();X.restore()}}else{put(PROPS.word(o.to,230,'#fff',C.red),U.cx,U.cy-60,pop(t,o.pb),-.03);burst(t,T(o.pb),U.cx,U.cy-60,17,44)}},
 // money pyramid
 money:o=>t=>{(BG[o.bg]||BG.green)(t);let k=0;const n=LONG?7:6,w=LONG?176:168;for(let r=0;r<(LONG?5:6);r++)for(let c=0;c<n-r;c++){const q=P(t,T(o.ph,-.1)+(k++)*.03,.25);if(q>0)put(PROPS.note(),U.cx+(c-(n-1-r)/2)*w,lerp(LONG?200:500,FLOOR-(LONG?55:65)-r*(LONG?80:88),out(q)),.41,(R(k)-.5)*.1)}},
 // growth bars: vals [[label,number,ph],...]
 bars:o=>t=>{(BG[o.bg]||BG.teal)(t);const m=Math.max(...o.vals.map(v=>v[1])),n=o.vals.length,g=(LONG?1300:860)/n,hm=LONG?480:720;o.vals.forEach(([l,v,ph],i)=>{const h=hm*v/m*out(P(t,T(ph),.6)),x=U.cx+(i-(n-1)/2)*g,w=g*.62;if(t<T(ph))return;X.save();shadow(X);rr(X,x-w/2,FLOOR-h,w,h,[10,10,0,0],i==n-1?C.red:C.gold,C.cream,8);X.restore();label(l,x,FLOOR-h-(LONG?60:70),LONG?52:50)})},
 // timeline: items [[year,ph,artFunction?],...]
 timeline:o=>t=>{(BG[o.bg]||BG.navy)(t);const n=o.items.length;X.save();X.strokeStyle=C.cream;X.lineWidth=12;X.lineCap='round';X.beginPath();const pos=i=>LONG?[W*(i+.5)/n,560]:[U.cx,560+i*(720/Math.max(1,n-1))];const e=o.items.findLastIndex(q=>t>=T(q[1],-.05));if(e>=0){X.moveTo(...(LONG?[0,560]:[U.cx,440]));X.lineTo(...pos(e))}X.stroke();X.restore();o.items.forEach(([y,ph,art],i)=>{const[x,yy]=pos(i),p=pop(t,ph);if(p<=0)return;at(x,yy,g=>circ(g,0,0,26,C.red,C.cream,9),p);label(y,LONG?x:x-230,LONG?yy+100:yy,76,'#fffdf6',C.navy,p);if(art)put(art(),LONG?x:x+240,LONG?yy-150:yy,p*(LONG?.55:.5))})},
 // quote or claim on a newspaper
 news:o=>(t,lt)=>{(BG[o.bg]||BG.dark)(t);put(PROPS.news(o.title),U.cx,U.cy,back(P(lt,0,.4))*(LONG?1.1:1.4),lerp(-1.2,-.05,out(P(lt,0,.5))));if(o.stamp)stamp(o.stamp,U.cx,U.cy+90,t,T(o.ph),110)},
 // payoff with a place name, people cheering and an object
 place:o=>t=>{(BG[o.bg]||BG.green)(t);const c={t,armL:2.5,armR:-2.5};if(LONG){CAST.desiMan({x:230,s:.7,...c});CAST.mother({x:530,s:.62,...c});CAST.baba({x:1390,s:.62,...c});CAST.student({x:1690,s:.7,...c})}else{CAST.desiMan({x:180,s:.76,...c});CAST.mother({x:900,s:.72,...c})}put((o.art||PROPS.football)(),U.cx,(LONG?470:850)+Math.sin(t*3)*12,LONG?.95:1.2,o.spin?t*.4:Math.sin(t*2)*.05);put(PROPS.word(o.name,LONG?115:150,'#0b6b3a'),U.cx,LONG?745:1210,pop(t,o.ph),-.03);[[.05,0],[.35,-.28],[.5,.28]].forEach(([d,f],i)=>burst(t,T(o.ph,d),U.cx+W*f,U.cy-120,51+i*10,46))},
 // question for the comments
 vote:o=>t=>{KIT.versus({...o,art:null})(t);label(LTR?'OR':'یا',U.cx,LONG?440:U.cy,80,C.navy,'#fff',pop(t,o.pb,-.1))},
 // YouTube end screen: the frames stay empty for YouTube's own elements
 endScreen:o=>t=>{wall('#1b1d3a','rgba(255,220,160,.07)','#12122a');const a=pop(t,o.pa),b=pop(t,o.pb);put(prop('Kvid',760,428,g=>{rr(g,-380,-214,760,428,14,'#2a2d55',C.cream,8);poly(g,[[-38,-52],[-38,52],[56,0]],'rgba(251,245,228,.3)')}),W*.3125,545,a);put(prop('Ksub',330,330,g=>{circ(g,0,0,160,'#2a2d55',C.cream,8);circ(g,0,-36,46,'rgba(251,245,228,.3)');g.beginPath();g.arc(0,100,84,Math.PI,0);g.fillStyle='rgba(251,245,228,.3)';g.fill()}),W*.745,500,b);if(b>0)label(LTR?'SUBSCRIBE':'سبسکرائب',W*.745,760,64,C.red,'#fff',b)}
};
function versusBg(t,l='#1f6f78',r2='#b3202f'){const v=!LONG,e=sprite('Kvs'+l+r2,W+120,H+120,(g,w,h)=>{g.fillStyle=l;g.fillRect(0,0,w,h);const p=[];if(v){for(let x=0;x<=w;x+=18)p.push([x,CY+90+R(x)*26-x*.05]);shadow(g,26,0,.5);poly(g,[...p.map(([x,y])=>[x,y-16]),[w,h],[0,h]],C.cream);noSh(g);poly(g,[...p,[w,h],[0,h]],r2)}else{for(let y=0;y<=h;y+=18)p.push([w/2+90-y*.16+R(y)*26,y]);shadow(g,26,0,.5);poly(g,[...p.map(([x,y])=>[x-16,y]),[w,h],[w,0]],C.cream);noSh(g);poly(g,[...p,[w,h],[w,0]],r2)}});X.drawImage(e,-60,-60);
 for(const[cx,cy,k]of v?[[540,560,1],[540,1330,-1]]:[[480,480,1],[1440,480,-1]]){X.save();X.beginPath();v?X.rect(-60,k>0?-60:CY+70,W+120,k>0?CY+80:H):X.rect(k>0?-60:W/2+20,-60,W/2,H+120);X.clip();X.globalAlpha=.09;at(cx,cy,g=>{for(let i=0;i<12;i++){g.rotate(Math.PI/6);poly(g,[[0,0],[900,-90],[900,90]],'#fff')}},1,t*.05*k);X.restore()}}
