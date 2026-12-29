# Coding guide: how the scenes are drawn

Everything is plain JavaScript on one canvas. `frame(t)` draws the picture for second `t` from nothing, so any frame can be drawn in any order. **No state, no Math.random, no clock:** use `t` and `R(seed)` (fixed "random" 0-1).

Files: `engine/engine.js` (paper look, text, puppets, backgrounds), `cast.js` (characters), `props.js` (objects), `kit.js` (ready scenes), `thumbs.js` (thumbnails). An episode adds only `scenes.js`:

```js
const HERO=CAST.founder;
const SCENES={            // picture. t = video time, lt = seconds since this scene began
 hook:KIT.shop({sign:'BRAND',bg:'orange'}),
 dream(t,lt){ ...your drawing... }
};
const HEAD={              // big headline, optional per scene
 hook:HL([['صرف',0,0],['35',1,1],['ڈالر',0,1,.2]])   // [text, red?, phrase, extra delay]
};
```

Badge, tracker, captions, source strip, grain, vignette, slow zoom and transitions are added by the engine. Do not draw them.

## Timing: always by phrase
| Call | Meaning |
|---|---|
| `T(5)`, `T(5,.2)` | Second when phrase 5 starts, plus 0.2 |
| `pop(t,5)` | 0 to 1 with overshoot when phrase 5 starts: use as scale |
| `slide(t,5,-300,540)` | Moves from -300 to 540 at phrase 5 |
| `P(t,start,length)` | Plain 0 to 1. Shape it with `out()`, `back()`, `io()`; mix with `lerp(a,b,p)` |
| `burst(t,T(5),x,y,seed)` | Confetti and dashes. Reveals only |

## Canvas
| | Short | Long |
|---|---|---|
| Size (`W`,`H`) | 1080x1920 | 1920x1080 |
| Art area | y 560-1395 | y 260-850 |
| `FLOOR` (feet stand here) | 1395 | 850 |
| `U.cx`, `U.cy` (middle of the art) | 540, 930 | 960, 560 |

`LONG` is true in long videos.

## Characters (`screenshots/characters.jpg`, `moods.jpg`)
`CAST.founder({x:540,t})`. Always pass `t` (blinking, breathing). Options, all combinable:
- `s` size, `y` feet, `flip:1`, `tilt`, `walk:1`, `seed`
- `mood`: happy, sad, angry, o. `look:[x,y]` from -1 to 1: point the eyes at the action
- `armL`, `armR` in radians. Right arm: -0.2 down, -1.4 pointing, -2.5 raised. Left arm the same with plus signs
- `top`, `legs`, `shirt`, `hair`, `skin` colours; `glasses`, `beard`, `stache`, `bald`, `grey`, `suit`, `tie:'#..'`, `cap:'#..'`, `hat`, `topi`, `turban`, `crown`, `scarf`, `apron`, `long` (hair), `skirt`, `kameez`, `num`, `badge`

New lead: `const phil=o=>CAST.founder({hair:'#b98a3c',top:'#1f6f78',...o})`. One outfit per person for the whole video. A row of people: `crowd(t,[200,400,600],{cheer:1})`.

## Objects (`screenshots/props.jpg`)
`put(PROPS.shoe('#d62839'),x,y,scale,rotation)`. Also `PROPS.price('$35')`, `PROPS.calendar('1964')`, `PROPS.word('ZARA',150)`, `PROPS.news('TITLE')`, `PROPS.factory('NAME')`. The user's pictures: `photo('logo.png',500)` from the episode's `assets/`.
`logo('logo.png',300,'#d9a94a')` is that picture in one flat colour with no edge, for patterns, signs and prints (draw with `X.drawImage`). `shopAt({sign:'NAME',trunks:['#5a3826','#cfae82']},x)` shows trunks in the shop window. See the trunk, bag and monogram drawings in `examples/louis-vuitton-long/scenes.src.js`.

**Draw your own** with flat shapes, a darker shade on one side, 5-15 shapes in total. `prop` caches it and adds the cream die-cut edge and shadow:
```js
const kettle=()=>prop('kettle',360,300,g=>{          // unique name, width, height; 0,0 is the centre
 rr(g,-120,-60,240,170,40,'#1f6f78');                // rounded box: x,y,w,h,radius,fill,stroke
 poly(g,[[110,-20],[170,-70],[180,-40],[118,40]],'#1f6f78');   // spout
 circ(g,0,-75,16,C.gold);                            // knob
 rr(g,60,-60,60,170,[0,40,40,0],'rgba(0,0,0,.15)')   // shade
});
```
The name must change when a parameter changes (`'kettle'+colour`), or the cached picture is reused.

## Backgrounds
`BG.orange|green|red|blue|purple(t)` rays (win, number), `BG.teal|wine|navy|dark()` wallpaper (indoors), `BG.day|night|hills|stage(t)` places. Custom: `rays(t,c1,c2,glow,floor)`, `wall(colour,dots,floor)`.

## Text on the picture
`label(text,x,y,size,cardColour,textColour,pop)` torn card; `stamp(text,x,y,t,T(n),size)` red stamp; `PROPS.word()` brand name plate. Urdu uses Nastaliq and Latin the heavy sans automatically. Leave "!" out of stamps (it lands on the wrong side).

## Ready scenes (`screenshots/template-short.jpg`, `template-long.jpg`)
| Scene | Options (ph, pa, pb = phrase indexes) |
|---|---|
| `KIT.mystery` | `price,ph,bg,art` |
| `KIT.product` | `art:()=>PROPS.shoe(),bg,s,r,ph` |
| `KIT.versus`, `KIT.vote` | `a,b,pa,pb,ca,cb` |
| `KIT.envelopes` | `ph,third,host` |
| `KIT.reveal(n,ph)` | secret n opens |
| `KIT.meet` | `a,b,pa,pb,shake` or `angry,bg` |
| `KIT.shop` | `sign,c1,who,closed,mood,bg` |
| `KIT.rename` | `from,to,pa,pb,cut` |
| `KIT.money` | `ph` |
| `KIT.bars` | `vals:[[label,number,ph],...]`: bars are to scale, use true numbers |
| `KIT.timeline` | `items:[[year,ph,()=>PROPS.x()],...]` |
| `KIT.news` | `title,stamp,ph`. A drawing, not a real front page: never fake a real paper |
| `KIT.place` | `name,ph,art,spin` |
| `KIT.endScreen` | `pa,pb` (long) |
| `chapterCard(n,title,colour,ph)` | long |

## Read real scenes next to their pictures
Find the scene name under the picture, then read that function.
| Picture | Function | Learn |
|---|---|---|
| ![](../screenshots/frames/nike-022.00.jpg) | `car` in `examples/nike/scenes.js` | person, vehicle, objects popping one by one |
| ![](../screenshots/frames/nike-050.00.jpg) | `hit` in `examples/nike/scenes.js` | celebration, own product drawing |
| ![](../screenshots/frames/zara-033.00.jpg) | `bar` in `examples/zara/scenes.js` | telling a conflict with signs |
| ![](../screenshots/frames/adidas-puma-long-020.00.jpg) | `laundry` in `examples/adidas-puma-long/scenes.js` | using the width |
| ![](../screenshots/frames/adidas-puma-long-057.00.jpg) | `split` in `examples/adidas-puma-long/scenes.js` | tearing the picture in two |
| ![](../screenshots/frames/adidas-puma-long-103.00.jpg) | `sialkot` in `examples/adidas-puma-long/scenes.js` | payoff |

## What makes it look advanced
1. Something new appears on **every phrase**, on the word that names it. No still picture for more than about 2 s.
2. People act: they point, look at the object, change mood with the line. Never two scenes in a row with the same pose.
3. Vary the framing: one big object, then two people, then a place, then a number.
4. Alternate warm and dark backgrounds; the colour follows the mood table in `style-bible.md`.
5. Keep faces free: nothing in front of eyes, no text over heads.

## If something looks wrong
| Seen | Cause |
|---|---|
| `ERR ... is not defined` | wrong name; compare with `cast.js`, `props.js`, `kit.js` |
| An object never changes colour | same `prop` name for two versions |
| Headline covers the art | lower the art, or a shorter headline |
| Squares instead of Urdu | page opened without the bundled fonts: use the scripts |
| Everything late or early | indexes shifted after editing `phrases` |
