// Short episode from the ready kit. Numbers = phrase indexes in story.json.
// Start here, then replace the plainest scenes with your own drawing (see references/coding-guide.md).
const HERO=CAST.founder,FRIEND=CAST.partner,COLOR='#e8642c';
const SCENES={
 hook:KIT.shop({sign:'BRAND',c1:COLOR,bg:'orange'}),
 who(t,lt){BG.teal();HERO({x:430,t,s:1.1,armR:lerp(-.2,-2.2,pop(t,3)),look:[.7,-.5]});put(PROPS.bulb(),850,680,pop(t,3)*1.1,Math.sin(t*4)*.06);burst(t,T(3),850,680,2,24)},
 raaz:KIT.envelopes({ph:5,third:6,host:HERO}),
 viewer:KIT.product({art:PROPS.pin,bg:'purple',ph:7,s:2,r:0}),
 meet:KIT.meet({a:HERO,b:FRIEND,pa:8,pb:9,shake:10}),
 shop:KIT.shop({sign:'BRAND',c1:COLOR,closed:12,mood:'sad',who:HERO}),
 env1:KIT.reveal(1,13),
 name:KIT.rename({from:'OLD NAME',to:'BRAND',pa:15,pb:17}),
 asal(t){BG.day(t);HERO({x:lerp(200,880,P(t,T(18),2.4)),t,walk:1,look:[1,0]});put(PROPS.bag(COLOR),lerp(320,1000,P(t,T(18),2.4)),FLOOR-190,.55)},
 env2:KIT.reveal(2,20),
 news:KIT.news({title:'NEWS',stamp:'ناکام',ph:22}),
 growth:KIT.bars({vals:[['10',10,24],['100',45,25],['1000',100,26]]}),
 money:KIT.money({ph:28}),
 env3:KIT.reveal(3,29),
 place:KIT.place({name:'YOUR CITY',ph:31,art:()=>PROPS.bag(COLOR)}),
 next:KIT.vote({a:'BRAND A',b:'BRAND B',pa:33,pb:34}),
 loop:KIT.shop({sign:'BRAND',c1:COLOR,bg:'orange'})
};
const HEAD={
 hook:HL([['دکان',0,0],['سے',0,0,.15],['اربوں',1,1],['تک',0,1,.2]]),
 who:HL([['صرف',0,3],['ایک',0,3,.12],['لڑکا؟',1,3,.24]]),
 raaz:HL([['تین',1,5],['راز',0,5,.15]]),
 viewer:HL([['آپ',0,7],['کا',0,7,.12],['شہر؟',1,7,.24]]),
 meet:HL([['1950',1,8]]),
 shop:HL([['پہلی',0,11],['دکان',1,11,.15]]),
 env1:HL([['پہلا',0,13],['راز',1,13,.2]]),
 name:HL([['نام',0,14],['کی',0,14,.12],['کہانی',1,14,.24]]),
 asal:HL([['اصل',1,19],['کہانی',0,19,.15]]),
 env2:HL([['دوسرا',0,20],['راز',1,20,.2]]),
 news:HL([['یہ',0,21],['نہیں',1,22],['چلے',0,22,.12],['گا!',0,22,.24]]),
 growth:HL([['دس',0,24],['سے',0,24,.12],['ہزار',1,26]]),
 money:HL([['$10 B',1,28]]),
 env3:HL([['تیسرا',0,29],['راز',1,29,.2]]),
 place:HL([['بنتا',0,30],['کہاں',1,30,.15],['ہے؟',0,30,.3]]),
 next:HL([['اگلی',0,32],['کہانی؟',1,32,.2]]),
 loop:HL([['یاد',1,36],['رکھیں...',0,36,.2]])
};
