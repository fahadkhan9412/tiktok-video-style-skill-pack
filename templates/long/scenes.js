// Long 16:9 episode from the ready kit. Numbers = phrase indexes in story.json.
// Start here, then replace the plainest scenes with your own drawing (see references/coding-guide.md).
const HERO=CAST.founder,FRIEND=CAST.partner,COLOR='#e8642c';
const SCENES={
 hook(t,lt){KIT.product({art:()=>PROPS.word('BRAND',230,'#fff',COLOR),bg:'orange',s:1.25,r:-.03})(t,lt);[[1,460],[1,1460]].forEach(([p,x],i)=>stamp('بند',x,i?640:480,t,T(p,.1+i*.35),90))},
 who(t){BG.teal();HERO({x:slide(t,3,-300,640),t,look:[.7,0]});FRIEND({x:slide(t,4,W+300,1280),t,look:[-.7,0]});put(PROPS.bulb(),960,480,pop(t,4),Math.sin(t*4)*.06)},
 raaz:KIT.envelopes({ph:5,third:6}),
 viewer:KIT.product({art:PROPS.pin,bg:'purple',ph:7,s:1.5,r:0}),
 ch1:chapterCard(1,'شروعات','#1f6f78',9),
 meet:KIT.meet({a:HERO,b:FRIEND,pa:11,pb:12,shake:13}),
 shop(t){KIT.shop({sign:'BRAND',c1:COLOR,who:HERO})(t);[0,1,2].forEach(i=>i&&CAST[['','mother','desiMan'][i]]({x:slide(t,15,W+300,1500+i*90),t,s:.55,flip:1,walk:t<T(15,.4)?1:0}));if(t>T(16))label('؟',210,430,110,C.red,'#fff',pop(t,16))},
 ch2:chapterCard(2,'زوال','#6b2f3a',17),
 fight:KIT.meet({a:HERO,b:FRIEND,pa:19,pb:19,angry:20,bg:'dark'}),
 closed:KIT.shop({sign:'BRAND',c1:COLOR,closed:21,mood:'sad',who:HERO,bg:'night'}),
 env1:KIT.reveal(1,22),
 name:KIT.rename({from:'OLD NAME',to:'BRAND',pa:24,pb:26,cut:25}),
 ch3:chapterCard(3,'واپسی','#0f6b45',28),
 years:KIT.timeline({items:[['1960',30,()=>PROPS.bag(COLOR)],['1980',31,()=>PROPS.factory('BRAND')],['2000',32,PROPS.trophy]]}),
 env2:KIT.reveal(2,34),
 news:KIT.news({title:'NEWS',stamp:'ناکام',ph:37}),
 money:KIT.money({ph:40}),
 ch4:chapterCard(4,'آپ کا شہر','#2f5fa8',43),
 env3:KIT.reveal(3,46),
 place:KIT.place({name:'YOUR CITY',ph:48,art:()=>PROPS.bag(COLOR)}),
 next:KIT.vote({a:'BRAND A',b:'BRAND B',pa:51,pb:52}),
 end:KIT.endScreen({pa:53,pb:54})
};
const HEAD={
 hook:HL([['دو',1,1],['بار',0,1,.12],['ختم!',1,1,.24]]),
 who:HL([['دو',0,4],['دوست',1,4,.15]]),
 raaz:HL([['تین',1,5,.2],['راز',0,5,.4]]),
 viewer:HL([['آپ',0,7],['کا',0,7,.12],['شہر؟',1,7,.24]]),
 meet:HL([['1950',1,11]]),
 shop:HL([['پہلی',0,14],['دکان',1,14,.15]]),
 fight:HL([['دوستی',0,19],['ختم؟',1,20]]),
 closed:HL([['سب',0,21],['ختم!',1,21,.15]]),
 env1:HL([['پہلا',0,22],['راز',1,22,.2]]),
 name:HL([['نام',0,23],['کی',0,23,.12],['کہانی',1,23,.24]]),
 years:HL([['ایک',0,30],['سے',0,30,.12],['پوری',1,33],['دنیا',1,33,.12]]),
 env2:HL([['دوسرا',0,34],['راز',1,34,.2]]),
 news:HL([['نہیں',1,37],['چلے',0,37,.12],['گا؟',0,37,.24]]),
 money:HL([['$10 B',1,40]]),
 env3:HL([['تیسرا',0,46],['راز',1,46,.2]]),
 place:HL([['بنتا',0,47],['کہاں',1,47,.15],['ہے؟',0,47,.3]]),
 next:HL([['اگلی',0,50],['کہانی؟',1,50,.2]]),
 end:HL([['شکریہ!',1,53]])
};
