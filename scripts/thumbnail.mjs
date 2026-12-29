// Thumbnail maker. node scripts/thumbnail.mjs <config.json> <out-prefix>
// Writes <prefix>.jpg (1280x720, YouTube) and <prefix>-cover.jpg (1080x1920, TikTok/Reels/Shorts). See references/thumbnails.md
import {openPage,jpeg,loadAssets} from './page.mjs';import fs from 'fs';import path from 'path';
const [,,cf,out]=process.argv,cfg=JSON.parse(fs.readFileSync(cf));
for(const [fmt,w,h,suf] of [['long',1280,720,''],['short',1080,1920,'-cover']]){
 if(cfg.only&&cfg.only!=fmt)continue;const {p,close}=await openPage(fmt);await loadAssets(p,path.dirname(cf));
 const c={...cfg,...(fmt=='short'?cfg.cover:cfg.wide)};if(!await p.evaluate(t=>!!THUMBS[t],c.template))throw new Error('Unknown template '+c.template);
 await p.evaluate(c=>drawThumb(c),c);const b=await jpeg(p,w,h,.93);fs.writeFileSync(out+suf+'.jpg',b);await close();
 console.log(out+suf+'.jpg',w+'x'+h,Math.round(b.length/1024)+' KB'+(b.length>2e6?'  WARNING: over the 2 MB YouTube limit':''))}
