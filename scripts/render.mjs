// node render.mjs <exampleDir> <timing.json> <out.mp4|still:prefix> [times,..]
import {createRequire} from 'module';import fs from 'fs';import path from 'path';import {spawn,execFileSync} from 'child_process';import {fileURLToPath,pathToFileURL} from 'url';
const {chromium}=createRequire(import.meta.url)('playwright');
const [,,ex,tj,out,times]=process.argv,root=path.join(path.dirname(fileURLToPath(import.meta.url)),'../engine');
const st=JSON.parse(fs.readFileSync(path.join(ex,'story.json'))),tm=JSON.parse(fs.readFileSync(tj));st.dur=tm.dur;
const br=await chromium.launch({args:['--allow-file-access-from-files']});
async function page(){const p=await br.newPage();p.on('pageerror',e=>console.error('ERR',e.message));await p.goto(pathToFileURL(path.join(root,'index.html')).href);await p.evaluate(()=>Promise.all(['700 50px Nas','50px Arc','50px Typ'].map(f=>document.fonts.load(f,f.includes('Nas')?'اب':'Ab'))));await p.addScriptTag({path:path.join(ex,'scenes.js')});await p.evaluate(([s,q])=>setup(s,q),[st,tm.phrases]);return p}
const grab=(p,t,q)=>p.evaluate(async([t,q])=>{frame(t);const b=await new Promise(r=>cv.toBlob(r,'image/jpeg',q));return await new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result.split(',')[1]);f.readAsDataURL(b)})},[t,q]);
if(out.startsWith('still:')){const p=await page();for(const t of times.split(','))fs.writeFileSync(`${out.slice(6)}${(+t).toFixed(2).padStart(6,'0')}.jpg`,Buffer.from(await grab(p,+t,.85),'base64'))}
else{const N=4,FPS=30,tot=Math.round(st.dur*FPS),parts=[];await Promise.all([...Array(N).keys()].map(async k=>{const a=Math.floor(tot*k/N),b=Math.floor(tot*(k+1)/N),f=`${out}.${k}.mp4`;parts[k]=f;const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-c:v','mjpeg','-r',FPS,'-i','-','-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p','-threads','1',f],{stdio:['pipe','inherit','inherit']});const p=await page();for(let i=a;i<b;i++){if(!ff.stdin.write(Buffer.from(await grab(p,i/FPS,.93),'base64')))await new Promise(r=>ff.stdin.once('drain',r))}ff.stdin.end();await new Promise(r=>ff.on('close',r))}));
fs.writeFileSync(out+'.txt',parts.map(f=>`file '${path.resolve(f)}'`).join('\n'));execFileSync('ffmpeg',['-v','error','-y','-f','concat','-safe','0','-i',out+'.txt','-c','copy',out]);parts.forEach(f=>fs.unlinkSync(f));fs.unlinkSync(out+'.txt')}
await br.close();
