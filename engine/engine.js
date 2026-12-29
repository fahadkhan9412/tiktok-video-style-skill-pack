// Paper cut-out engine: 1080x1920 canvas, deterministic in t (seconds)
const W=1080,H=1920,FLOOR=1395;
const C={navy:'#1b1d3a',red:'#d62839',maroon:'#8f1d33',cream:'#fbf5e4',tan:'#d9bd8b',gold:'#e9b44c',teal:'#1f6f78',skin:'#c98d5e',skin2:'#b57a4c',ink:'#26202a'};
const cv=document.getElementById('c'),X=cv.getContext('2d');
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lerp=(a,b,p)=>a+(b-a)*p;
const P=(t,t0,d=.35)=>clamp((t-t0)/d);
const back=p=>p<=0?0:p>=1?1:1+2.4*Math.pow(p-1,3)+1.4*Math.pow(p-1,2);
const out=p=>1-Math.pow(1-clamp(p),3),io=p=>{p=clamp(p);return p*p*(3-2*p)};
const R=s=>{let x=Math.sin(s*127.1+11.7)*43758.5453;return x-Math.floor(x)};
const _c=new Map();
function sprite(k,w,h,fn){if(!_c.has(k)){const o=new OffscreenCanvas(Math.ceil(w),Math.ceil(h));fn(o.getContext('2d'),w,h);_c.set(k,o)}return _c.get(k)}
function at(x,y,fn,s=1,r=0,a=1){if(s<=0||a<=0)return;X.save();X.translate(x,y);X.rotate(r);X.scale(s,s);X.globalAlpha*=a;fn(X);X.restore()}
function shadow(g,b=14,y=8,a=.35){g.shadowColor=`rgba(20,8,16,${a})`;g.shadowBlur=b;g.shadowOffsetY=y}
function noSh(g){g.shadowColor='transparent';g.shadowBlur=0;g.shadowOffsetY=0}
function rr(g,x,y,w,h,r,f,s,lw=3){g.beginPath();g.roundRect(x,y,w,h,r);if(f){g.fillStyle=f;g.fill()}if(s){g.strokeStyle=s;g.lineWidth=lw;g.stroke()}}
function poly(g,p,f,s,lw=3){g.beginPath();p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.closePath();if(f){g.fillStyle=f;g.fill()}if(s){g.strokeStyle=s;g.lineWidth=lw;g.stroke()}}
function circ(g,x,y,r,f,s,lw=3){g.beginPath();g.arc(x,y,r,0,7);if(f){g.fillStyle=f;g.fill()}if(s){g.strokeStyle=s;g.lineWidth=lw;g.stroke()}}
// cached prop, white die-cut outline + drop shadow. fn draws centred at 0,0
function prop(k,w,h,fn,ol=7){const pad=36;return sprite('p'+k,w+pad*2,h+pad*2,(g,GW,GH)=>{const a=new OffscreenCanvas(GW,GH),b=a.getContext('2d');b.translate(GW/2,GH/2);fn(b,w,h);
 if(ol){const o=new OffscreenCanvas(GW,GH),q=o.getContext('2d');for(let i=0;i<20;i++)q.drawImage(a,Math.cos(i*.314)*ol,Math.sin(i*.314)*ol);q.globalCompositeOperation='source-in';q.fillStyle=C.cream;q.fillRect(0,0,GW,GH);shadow(g);g.drawImage(o,0,0);noSh(g)}else shadow(g);g.drawImage(a,0,0)})}
function put(sp,x,y,s=1,r=0,a=1){at(x,y,g=>g.drawImage(sp,-sp.width/2,-sp.height/2),s,r,a)}
function torn(w,h,col='#fffdf6',seed=1,j=7){return sprite(`t${w}|${h}|${col}|${seed}`,w+50,h+50,g=>{const pts=(k,m)=>{const a=[],st=13;for(let x=0;x<=w;x+=st)a.push([25+x,25+m+R(seed+x+k)*j]);for(let y=st;y<=h;y+=st)a.push([25+w-m-R(seed+y+k+3)*j*.6,25+y]);for(let x=w;x>=0;x-=st)a.push([25+x,25+h-m-R(seed+x+k+7)*j]);for(let y=h-st;y>0;y-=st)a.push([25+m+R(seed+y+k+9)*j*.6,25+y]);return a};shadow(g,12,7,.4);poly(g,pts(0,0),C.cream);noSh(g);poly(g,pts(50,4),col)})}
const F={ur:s=>`700 ${s}px Nas`,en:s=>`400 ${s}px Arc`,ty:s=>`400 ${s}px Typ`};
const isL=s=>/[A-Za-z0-9]/.test(s);
const fnt=(s,z)=>isL(s)?F.en(z*.8):F.ur(z);
function meas(s,z){X.save();X.font=fnt(s,z);const m=X.measureText(s).width;X.restore();return m}
// headline word: extruded tan edge, thick cream outline, navy/red fill
function hw(s,z,red,plain){const w=meas(s,z)+130,h=z*3.2;return sprite(`h${s}|${z}|${red}`,w,h,g=>{g.font=fnt(s,z);g.textAlign='center';g.direction=isL(s)?'ltr':'rtl';const y=isL(s)?h*.60:h*.58;g.lineJoin='round';g.lineWidth=z*.2;shadow(g,18,14,.45);g.strokeStyle=C.tan;g.strokeText(s,w/2+4,y+9);noSh(g);g.strokeStyle='#fffaf0';g.strokeText(s,w/2,y);g.fillStyle=red?C.red:C.navy;g.fillText(s,w/2,y)})}
// words: [text, red?, popTime]
function headline(t,words,y=330,size=112,max=960){let z=size,gap,ws,tot;for(;;){gap=z*.26;ws=words.map(w=>meas(w[0],z));tot=ws.reduce((a,b)=>a+b,0)+gap*(words.length-1);if(tot<=max||z<40)break;z-=4}
 let x=W/2+tot/2;words.forEach((w,i)=>{const cx=x-ws[i]/2;x-=ws[i]+gap;const p=back(P(t,w[2]??0,.3)),sp=hw(w[0],z,w[1]);put(sp,cx,y+48+Math.sin(t*1.7+i)*2.5,p,(1-p)*.25*(i%2?1:-1)+(-.012))})}
function label(s,x,y,z=54,col='#fffdf6',tc=C.navy,p=1,r=0,font){const f=font||(isL(s)?F.en(z*.8):F.ur(z));X.font=f;const w=Math.ceil(X.measureText(s).width/13)*13+z*1.1,h=Math.round(isL(s)?z*1.55:z*2.45);at(x,y,g=>{const b=torn(w,h,col,s.length*3+z);g.drawImage(b,-b.width/2,-b.height/2);g.font=f;g.textAlign='center';g.direction=isL(s)?'ltr':'rtl';g.fillStyle=tc;g.fillText(s,0,isL(s)?z*.3:z*.42)},p,r)}
function caption(ph,t){if(!ph)return;const z=60,ws=ph.words.map(w=>meas(w.s,z)),gap=17,tot=ws.reduce((a,b)=>a+b,0)+gap*(ws.length-1),bw=Math.ceil((tot+90)/13)*13,b=torn(bw,146,'#fffdf6',ph.i%5+1);const s=lerp(.93,1,out(P(t,ph.t0,.12)));at(W/2,1490,g=>{g.drawImage(b,-b.width/2,-b.height/2);let x=tot/2;ph.words.forEach((w,i)=>{g.font=fnt(w.s,z);g.textAlign='center';g.direction=isL(w.s)?'ltr':'rtl';g.fillStyle=t>=w.t0&&t<w.t1?C.red:C.ink;g.fillText(w.s,x-ws[i]/2,isL(w.s)?17:15);x-=ws[i]+gap})},s)}
function source(s){if(!s)return;X.font=F.ty(27);const w=Math.ceil((X.measureText(s).width+190)/13)*13,b=torn(w,58,'#e6dcc3',4,5);at(W/2,1612,g=>{g.drawImage(b,-b.width/2,-b.height/2);const l=-w/2+18;rr(g,l,-20,122,40,3,C.red);g.textAlign='left';g.direction='ltr';g.font=F.ty(24);g.fillStyle='#fff';g.fillText('SOURCE',l+13,9);g.font=F.ty(27);g.fillStyle=C.ink;g.fillText(s,l+140,9)})}
function badge(n){const b=torn(195,96,C.red,8);at(122,178,g=>{g.drawImage(b,-b.width/2,-b.height/2);g.font=F.en(40);g.textAlign='center';g.fillStyle='#fff';g.fillText('#'+n,0,14)},1,-.05)}
// --- envelopes (the "3 raaz" device)
function env(g,w,n,open){const h=w*.66;rr(g,-w/2,-h/2,w,h,w*.03,'#e8d3a2','#bfa468',w*.008);poly(g,[[-w/2,h/2],[0,0],[w/2,h/2]],'#dfc890','#bfa468',w*.006);if(open)poly(g,[[-w/2,-h/2],[0,-h*.98],[w/2,-h/2]],'#cdb27a','#bfa468',w*.006);else{poly(g,[[-w/2,-h/2],[0,h*.12],[w/2,-h/2]],'#f0deb4','#bfa468',w*.006);circ(g,0,h*.06,w*.105,'#a81d2f');circ(g,0,h*.06,w*.075,C.red);g.font=F.en(w*.09);g.textAlign='center';g.fillStyle='#ffe9c9';g.fillText(n,0,h*.06+w*.032)}}
const envS=(n,w,o)=>prop(`env${n}${w}${o}`,w,w*1.7,g=>env(g,w,n,o),w>150?8:3);
function tracker(t,open){for(let i=0;i<3;i++){const x=770+i*98;const p=open[i]<=t;if(!p)put(envS(i+1,82),x+30,176,1,(i-1)*.04);else{const s=back(P(t,open[i],.4));at(x+30,176,g=>{rr(g,-41,-27,82,54,4,'#e8d3a2',C.cream,4);circ(g,0,0,19,'#2e8b57');g.strokeStyle='#fff';g.lineWidth=6;g.beginPath();g.moveTo(-9,0);g.lineTo(-2,8);g.lineTo(10,-8);g.stroke()},s)}}}
// --- backgrounds
function floor(col,kind='wood'){const s=sprite('fl'+col+kind,W+120,H-FLOOR+60,(g,w,h)=>{g.fillStyle=col;g.fillRect(0,0,w,h);g.globalAlpha=.16;for(let r=0;r<9;r++)for(let c=-1;c<9;c++){const bw=kind=='brick'?150:270,x=c*bw+(r%2)*bw/2;g.strokeStyle='#000';g.lineWidth=4;g.strokeRect(x,r*66,bw,66);g.fillStyle=R(r*9+c)>.5?'#fff':'#000';g.globalAlpha=.05;g.fillRect(x,r*66,bw,66);g.globalAlpha=.16}g.globalAlpha=1;const v=g.createLinearGradient(0,0,0,h);v.addColorStop(0,'rgba(0,0,0,.05)');v.addColorStop(1,'rgba(10,0,10,.65)');g.fillStyle=v;g.fillRect(0,0,w,h);g.fillStyle='rgba(255,240,210,.35)';g.fillRect(0,0,w,5)});X.drawImage(s,-60,FLOOR)}
function rays(t,a,b,glow,fl){X.fillStyle=a;X.fillRect(-60,-60,W+120,H+120);at(W/2,900,g=>{g.fillStyle=b;for(let i=0;i<16;i++){const q=i*Math.PI/8;g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(q)*1600,Math.sin(q)*1600);g.lineTo(Math.cos(q+.2)*1600,Math.sin(q+.2)*1600);g.fill()}},1,t*.05);const r=X.createRadialGradient(W/2,900,20,W/2,900,720);r.addColorStop(0,glow);r.addColorStop(1,'rgba(255,255,255,0)');X.fillStyle=r;X.fillRect(-60,-60,W+120,H+120);floor(fl)}
function wall(col,dot,fl){const s=sprite('w'+col,W+120,FLOOR+60,(g,w,h)=>{g.fillStyle=col;g.fillRect(0,0,w,h);for(let x=0;x<w;x+=88){g.fillStyle='rgba(255,255,255,.045)';g.fillRect(x,0,44,h)}g.fillStyle=dot;for(let y=60;y<h;y+=130)for(let x=44+(y/130%2|0)*88;x<w;x+=176){for(let k=0;k<5;k++)circ(g,x+Math.cos(k*1.256)*8,y+Math.sin(k*1.256)*8,6,dot)}const v=g.createRadialGradient(w/2,h*.5,100,w/2,h*.5,1000);v.addColorStop(0,'rgba(255,235,190,.22)');v.addColorStop(1,'rgba(0,0,0,.4)');g.fillStyle=v;g.fillRect(0,0,w,h)});X.drawImage(s,-60,-60);floor(fl)}
function sky(a,b,night){const s=sprite('sk'+a+b,W+120,FLOOR+70,(g,w,h)=>{const v=g.createLinearGradient(0,0,0,h);v.addColorStop(0,a);v.addColorStop(1,b);g.fillStyle=v;g.fillRect(0,0,w,h);if(night)for(let i=0;i<70;i++)circ(g,R(i)*w,R(i+99)*700,1+R(i+5)*3,'rgba(255,255,230,.8)')});X.drawImage(s,-60,-60)}
function sun(x,y,r,t,moon){const s=prop('sun'+r+moon,r*2.7,r*2.7,g=>{if(!moon){circ(g,0,0,r*1.3,'rgba(255,214,120,.45)');circ(g,0,0,r,'#f6b73c')}else{circ(g,0,0,r,'#fff1c4');g.globalCompositeOperation='destination-out';circ(g,-r*.45,-r*.12,r*.88,'#000')}},0);put(s,x,y+Math.sin(t)*4)}
function cloud(x,y,s,t){put(prop('cl',250,120,g=>{for(const[a,b,r]of[[-70,20,38],[-20,-8,54],[45,8,44],[90,26,28]])circ(g,a,b,r,'#fff6e2');rr(g,-105,20,220,40,20,'#fff6e2')},0),x+(t*14),y,s)}
function town(k,wallc,win,dx=0){const s=sprite('town'+k,1500,900,(g,w,h)=>{for(let i=0;i<8;i++){const bw=150+R(i+2)*70,bh=330+R(i*3+1)*400,x=i*190-20;shadow(g,16,4,.3);const col=wallc[i%wallc.length];rr(g,x,h-bh,bw,bh+20,4,col);if(i%3==1){g.beginPath();g.arc(x+bw/2,h-bh,bw*.33,Math.PI,0);g.fillStyle=col;g.fill();g.fillRect(x+bw/2-4,h-bh-bw*.33-34,8,40)}else if(i%3==0)poly(g,[[x-14,h-bh],[x+bw/2,h-bh-70],[x+bw+14,h-bh]],'#a5482f');else for(let q=0;q<5;q++)g.fillRect(x+q*bw/5,h-bh-20,bw/9,24);noSh(g);for(let r=0;r<Math.floor(bh/118);r++)for(let c=0;c<2;c++){const wx=x+26+c*(bw/2-8),wy=h-bh+34+r*118;g.fillStyle='rgba(255,245,220,.5)';g.beginPath();g.roundRect(wx-6,wy-6,50,76,[25,25,3,3]);g.fill();g.beginPath();g.roundRect(wx,wy,38,64,[19,19,0,0]);g.fillStyle=win[(i+r+c)%win.length];g.fill();g.fillStyle='rgba(0,0,0,.25)';g.fillRect(wx-8,wy+66,54,8)}}});X.drawImage(s,-200+dx,FLOOR-890)}
function day(t,fl=1){sky('#f2a154','#fbe0a8');sun(800,420,105,t);cloud(150,330,.9,t);cloud(620,560,.6,t);town('d',['#d98b55','#e8b06d','#c9724a','#edc383'],['#7fb2c4','#ffe19a','#5d6b8e'],-t*5);if(fl)floor('#7d3d32','brick')}
function night(t){sky('#231a48','#a04a66',1);sun(840,400,80,t,1);town('n',['#5b3560','#774058','#46305f','#8a4c56'],['#ffd675','#3a2c5c','#ffc14f'],-t*5);floor('#33203f','brick')}
function hills(t){sky('#8fcad6','#fdf0cd');sun(250,430,100,t);cloud(520,380,1,t);cloud(80,620,.7,t);X.drawImage(sprite('hill',1400,620,(g,w,h)=>{[['#a9cf9b',160,70],['#78b184',300,50],['#4f9270',430,36]].forEach(([c,y,a],i)=>{g.beginPath();g.moveTo(0,h);for(let x=0;x<=w;x+=20)g.lineTo(x,y+Math.sin(x/170+i*2)*a);g.lineTo(w,h);shadow(g,12,-4,.25);g.fillStyle=c;g.fill()})}),-160,FLOOR-600);floor('#5a4632')}
function stage(t){wall('#38245a','rgba(255,220,160,.07)','#2b1230');X.save();X.globalAlpha=.2;poly(X,[[430,-40],[650,-40],[960,FLOOR],[120,FLOOR]],'#ffe9b0');X.restore();X.drawImage(sprite('curt',W+120,FLOOR+80,(g,w,h)=>{for(const sd of[0,1])for(let i=0;i<3;i++){shadow(g,14,4,.4);const x=sd?w-60-i*34:60+i*34-46;rr(g,x-20,0,66,h,20,i%2?'#a3203a':'#7d1830')}for(let i=0;i<9;i++){g.beginPath();g.arc(i*150,60,84,0,Math.PI);g.fillStyle=i%2?'#a3203a':'#8c1c34';g.fill();g.strokeStyle=C.gold;g.lineWidth=7;g.stroke()}rr(g,0,0,w,70,0,'#8c1c34')}),-60,-60)}
// --- fx
function burst(t,t0,x,y,seed=1,n=26){const d=t-t0;if(d<0||d>1.6)return;if(d<.35){X.save();X.strokeStyle='#fff3cf';X.lineWidth=8;X.lineCap='round';X.globalAlpha=1-d/.35;for(let i=0;i<14;i++){const a=i*.449,r=210+d*620;X.beginPath();X.moveTo(x+Math.cos(a)*r,y+Math.sin(a)*r);X.lineTo(x+Math.cos(a)*(r+58),y+Math.sin(a)*(r+58));X.stroke()}X.restore()}const cs=[C.red,C.gold,C.cream,C.teal,'#e9804d'];for(let i=0;i<n;i++){const a=R(seed+i)*6.28,v=380+R(seed+i*3)*640;at(x+Math.cos(a)*v*d*.8,y+Math.sin(a)*v*d*.8-260*d+760*d*d,g=>poly(g,[[-11,-8],[9,-11],[12,8],[-8,10]],cs[i%5]),1,d*7*(R(i)-.5)*2,1-P(d,1,.6))}}
function motes(t){X.save();for(let i=0;i<22;i++){X.globalAlpha=.25+.3*Math.sin(t*2+i);circ(X,(R(i)*W+t*12*(1+R(i+4)))%W,(R(i+40)*1300-t*18*(1+R(i))+2600)%1300,2+R(i+8)*3,'#fff4d6')}X.restore()}
function stamp(s,x,y,t,t0,z=70,col=C.red,r=-.16){const p=P(t,t0,.16);if(p<=0)return;at(x,y,g=>{g.font=isL(s)?F.en(z*.8):F.ur(z);const w=g.measureText(s).width+120,h=z*2.35;rr(g,-w/2,-h/2,w,h,12,'rgba(255,250,235,.9)',col,10);rr(g,-w/2+14,-h/2+14,w-28,h-28,6,null,col,4);g.fillStyle=col;g.textAlign='center';g.fillText(s,0,isL(s)?z*.28:z*.22)},lerp(2.4,1,out(p)),r,p)}
// --- puppet. origin = feet centre. ~800 units tall
function puppet(o){const{x,y=FLOOR+22,s=1,t,hair='#2b2024',skin=C.skin,top='#23232c',shirt='#f7efdc',legs='#38435f',mood='happy',look=[0,0],armL=.2,armR=-.2,cap,scarf,bald,apron,stache,skirt,walk=0,seed=1,flip,grey}=o;
 const G=sprite('pup',900,1100,()=>{}),g=G.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,900,1100);g.translate(450,1040);g.lineJoin='round';
 const e='rgba(40,14,20,.22)',bob=walk?Math.abs(Math.sin(t*9))*-10:Math.sin(t*2.6+seed)*3,sw=walk?Math.sin(t*9)*.32:0;
 const leg=(lx,a)=>{g.save();g.translate(lx,-240+bob);g.rotate(a);rr(g,-32,0,64,215,8,skirt?skin:legs,e);g.beginPath();g.ellipse(lx<0?-10:10,222,50,22,0,0,7);g.fillStyle='#5a3422';g.fill();g.strokeStyle=e;g.stroke();g.restore()};leg(-42,sw);leg(42,-sw);
 g.translate(0,bob);const arm=(sx,a)=>{g.save();g.translate(sx*100,-468);g.rotate(a);circ(g,0,195,27,skin,e);for(let i=-1;i<2;i++)rr(g,i*14-7,202,14,32,7,skin,e,2);rr(g,-31,-22,62,200,30,skirt?top:shirt,e);rr(g,-32,160,64,24,7,skirt?shirt:'#fffaf0',e,2);g.restore()};
 if(o.armsBack){arm(-1,armL);arm(1,armR)}
 if(skirt){poly(g,[[-92,-495],[92,-495],[150,-110],[-150,-110]],top,e);rr(g,-150,-135,300,26,6,shirt)}
 else{rr(g,-98,-498,196,268,20,shirt,e);poly(g,[[-98,-480],[-38,-498],[0,-370],[0,-245],[-98,-245]],top,e);poly(g,[[98,-480],[38,-498],[0,-370],[0,-245],[98,-245]],top,e);for(let i=0;i<3;i++)circ(g,7,-345+i*36,6,C.gold);if(apron){rr(g,-78,-420,156,230,12,apron,e);rr(g,-40,-320,80,60,8,'rgba(0,0,0,.12)')}}
 rr(g,-26,-530,52,50,8,C.skin2);
 // head
 g.save();g.translate(0,-520);g.rotate(Math.sin(t*2+seed)*.022+(o.tilt||0));circ(g,-104,-92,25,skin,e);circ(g,104,-92,25,skin,e);
 if(scarf)rr(g,-122,-222,244,226,95,scarf,e);
 rr(g,-100,-196,200,200,[80,80,72,72],skin,e);
 g.fillStyle='rgba(214,70,60,.22)';circ(g,-62,-48,20,g.fillStyle);circ(g,62,-48,20,g.fillStyle);
 if(!bald&&!scarf){g.beginPath();g.moveTo(-104,-112);g.quadraticCurveTo(-116,-222,0,-222);g.quadraticCurveTo(116,-222,104,-112);g.lineTo(86,-140);g.quadraticCurveTo(20,-172,-86,-146);g.closePath();g.fillStyle=grey?'#8d8a88':hair;g.fill()}
 if(bald){rr(g,-108,-140,20,52,8,hair);rr(g,88,-140,20,52,8,hair)}
 if(scarf){g.beginPath();g.moveTo(-98,-104);g.quadraticCurveTo(-90,-198,0,-200);g.quadraticCurveTo(90,-198,98,-104);g.quadraticCurveTo(40,-164,0,-164);g.quadraticCurveTo(-40,-164,-98,-104);g.fillStyle=hair;g.fill()}
 if(cap){rr(g,-114,-236,228,72,[56,56,10,10],cap,e);rr(g,-130,-176,150,24,12,cap,e)}
 const bl=(t+seed*1.37)%3.3<.11;for(const q of[-1,1]){circ(g,q*42,-98,35,bl?skin:'#fff',e,4);if(bl){g.strokeStyle=C.ink;g.lineWidth=6;g.beginPath();g.moveTo(q*42-26,-96);g.lineTo(q*42+26,-96);g.stroke()}else{const lx=q*42+look[0]*14*(flip?-1:1),ly=-98+look[1]*14;circ(g,lx,ly,17,C.ink);circ(g,lx+6,ly-6,5.5,'#fff')}
  g.strokeStyle=grey?'#6f6c6a':hair;g.lineWidth=9;g.lineCap='round';g.beginPath();const k=mood=='sad'?1:mood=='angry'?-1.3:0;g.moveTo(q*68,-146+k*7);g.lineTo(q*22,-148-k*9);g.stroke()}
 rr(g,-9,-84,18,32,9,C.skin2);
 if(stache){g.fillStyle=grey?'#6f6c6a':hair;g.beginPath();g.moveTo(0,-50);g.quadraticCurveTo(-46,-58,-54,-28);g.quadraticCurveTo(-20,-36,0,-36);g.quadraticCurveTo(20,-36,54,-28);g.quadraticCurveTo(46,-58,0,-50);g.fill()}
 g.lineWidth=7;g.strokeStyle='#5b2323';g.beginPath();if(mood=='happy'){g.arc(0,-36,26,.25,2.89);g.stroke()}else if(mood=='sad'){g.arc(0,-2,22,3.6,5.8);g.stroke()}else{g.ellipse(0,-20,12,mood=='angry'?9:15,0,0,7);g.fillStyle='#6b2323';g.fill()}g.restore();
 if(!o.armsBack){arm(-1,armL);arm(1,armR)}
 X.save();shadow(X,16,8,.38);X.translate(x,y);X.scale(flip?-s:s,s);X.drawImage(G,-450,-1040);X.restore()}
// --- shop front. origin = bottom centre
function shop(o){const k=`${o.sign}|${o.c1}|${o.bar}|${o.closed}|${o.w||620}`,w=o.w||620;return prop('shop'+k,w+90,820,g=>{g.translate(0,410);rr(g,-w/2,-600,w,600,6,o.body||'#f0dfbb','rgba(0,0,0,.2)');rr(g,-w/2-16,-26,w+32,26,3,'#8c5a3c');
 if(o.closed){rr(g,-w/2+36,-400,w-72,374,4,'#a9b4bd');for(let i=0;i<13;i++){g.fillStyle='rgba(0,0,0,.16)';g.fillRect(-w/2+36,-376+i*28,w-72,5)}}
 else{rr(g,-w/2+36,-395,w*.52,300,6,'#ffe7a4','#6b3c2a',12);if(o.bar){for(let i=0;i<4;i++){rr(g,-w/2+78+i*66,-230,34,90,6,['#3f7d58','#a8322f','#c98b2f','#3f5b7d'][i]);rr(g,-w/2+88+i*66,-262,14,36,3,'#2d3f33')}}else for(let i=0;i<3;i++){g.save();g.translate(-w/2+36+w*.52*(i+.5)/3,-255);tee(g,.42,['#23232c',C.red,'#f7efdc'][i]);g.restore()}g.fillStyle='#6b3c2a';g.fillRect(-w/2+36,-140,w*.52,8);
 rr(g,w*.13,-400,w*.29,374,6,o.c1||'#23232c','rgba(0,0,0,.3)');rr(g,w*.13+22,-372,w*.29-44,180,4,'#ffe7a4');circ(g,w*.13+30,-160,9,C.gold)}
 const n=9,sw=(w+50)/n;for(let i=0;i<n;i++){g.beginPath();g.roundRect(-w/2-25+i*sw,-520,sw,112,[0,0,sw/2,sw/2]);g.fillStyle=i%2?C.cream:(o.c1||'#23232c');g.fill();g.strokeStyle='rgba(0,0,0,.15)';g.lineWidth=2;g.stroke()}rr(g,-w/2-30,-540,w+60,28,4,'#3b2a2a');
 rr(g,-w/2+10,-735,w-20,190,6,o.signc||'#fffaf0','rgba(0,0,0,.18)');if(o.sign){let z=isL(o.sign)?118:100;const ff=()=>g.font=isL(o.sign)?F.en(z):F.ur(z);ff();while(g.measureText(o.sign).width>w-50){z-=4;ff()}g.textAlign='center';g.fillStyle=o.st||'#17151a';g.fillText(o.sign,0,isL(o.sign)?-598:-600)}},8)}
function shopAt(o,x,y=FLOOR+10,s=1,r=0){const p=shop(o);at(x,y,g=>g.drawImage(p,-p.width/2,-p.height+36),s,r)}
function tee(g,s,c,tag){g.save();g.scale(s,s);g.beginPath();[[-60,-130],[-150,-85],[-190,20],[-125,45],[-105,0],[-105,170],[105,170],[105,0],[125,45],[190,20],[150,-85],[60,-130]].forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.quadraticCurveTo(0,-70,-60,-130);g.fillStyle=c;g.fill();g.strokeStyle='rgba(0,0,0,.22)';g.lineWidth=5;g.stroke();if(tag){rr(g,-26,-88,52,40,4,'#fffaf0','#999',2)}g.restore()}
function hanger(g,c){g.strokeStyle='#6b4a35';g.lineWidth=9;g.beginPath();g.arc(0,-178,18,Math.PI,1.2);g.lineTo(0,-150);g.stroke();tee(g,1,c)}
const grain=sprite('grain',W,H,g=>{const d=g.createImageData(W,H);let s=12345;for(let y=0;y<H;y++)for(let x=0;x<W;x++){s=(s*1103515245+12345)&0x7fffffff;const n=(s>>16&255)/255,f=Math.sin(x*.13+Math.sin(y*.05)*3)*.12+Math.sin(y*.21+x*.02)*.1,v=128+(n-.5)*66+f*70,i=(y*W+x)*4;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=60}g.putImageData(d,0,0);});
const vig=sprite('vig',W,H,g=>{const r=g.createRadialGradient(W/2,820,500,W/2,900,1250);r.addColorStop(0,'rgba(0,0,0,0)');r.addColorStop(1,'rgba(20,0,20,.55)');g.fillStyle=r;g.fillRect(0,0,W,H)});
function tearWipe(t,cut){const d=t-cut;if(d<-.2||d>.24)return;const s=sprite('wipe',W+200,H+500,(g,w,h)=>{const p=[];for(let x=0;x<=w;x+=16)p.push([x,60+R(x)*34+Math.sin(x/90)*18]);for(let x=w;x>=0;x-=16)p.push([x,h-60-R(x+5)*34-Math.sin(x/70)*18]);shadow(g,30,0,.5);poly(g,p,'#fff');noSh(g);poly(g,p.map(([x,y],i)=>[x,y+(y<h/2?14:-14)]),'#efe8d8')});const p=(d+.2)/.44;X.drawImage(s,-100,lerp(-H-560,H+60,io(p)))}
let ST,PH,SC;
function setup(st,ph){ST=st;PH=ph;SC=st.scenes.map((s,i)=>({...s,t0:i?ph[s.from].t0-.06:0}));SC.forEach((s,i)=>s.t1=i<SC.length-1?SC[i+1].t0:st.dur)}
const T=(i,d=0)=>PH[i].t0+d; // start time of phrase i
function frame(t){let i=SC.findLastIndex(s=>t>=s.t0);const s=SC[i],lt=t-s.t0,p=lt/(s.t1-s.t0);X.setTransform(1,0,0,1,0,0);X.globalAlpha=1;X.save();
 const punch=s.trans=='tear'?0:.07*(1-out(P(lt,0,.28))),z=1.012+.035*p+punch;X.translate(W/2,900);X.scale(z,z);X.rotate(punch*.12*(i%2?1:-1));X.translate(-W/2,-900);SCENES[s.id](t,lt,s);X.restore();motes(t);X.drawImage(vig,0,0);
 X.globalCompositeOperation='overlay';X.drawImage(grain,(Math.floor(t*8)%3)*-3,0,W+8,H);X.globalCompositeOperation='source-over';
 HEAD[s.id]&&HEAD[s.id](t,lt);badge(ST.episode);if(t>T(ST.raaz[3]))tracker(t,ST.raaz.slice(0,3).map(q=>T(q,.35)));
 source(s.source);caption(PH.findLast(q=>t>=q.t0-.03),t);SC.forEach((q,k)=>k&&q.trans=='tear'&&tearWipe(t,q.t0));
 if(t>ST.dur-.25){X.fillStyle=`rgba(255,253,246,${P(t,ST.dur-.25,.25)*.0})`;X.fillRect(0,0,W,H)}}
