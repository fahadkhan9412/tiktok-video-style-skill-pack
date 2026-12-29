// Redraws the character, mood and object sheets in screenshots/. Run after changing cast.js or props.js.
import {openPage,jpeg} from './page.mjs';import fs from 'fs';
const {p,close}=await openPage('long');fs.mkdirSync('screenshots',{recursive:true});
for(const k of await p.evaluate(()=>Object.keys(SHEETS))){await p.evaluate(k=>{X.setTransform(1,0,0,1,0,0);SHEETS[k]()},k);fs.writeFileSync(`screenshots/${k}.jpg`,await jpeg(p,1920,1080,.86))}
await close();
