// node tools/render.mjs [names...] [size=1000 spp=160]  renders objects to pics/*.js on the graphics card, in headless Chrome.
// The room: page=room size=1 spp=300
// Small versions for cards: size=640 spp=160 out=pics/s pre=s/      Needs tools/serve.mjs running
import {spawn} from 'child_process';import fs from 'fs';import path from 'path';import os from 'os';
const want=process.argv.slice(2).filter(a=>!a.includes('=')),opt=Object.fromEntries(process.argv.slice(2).filter(a=>a.includes('=')).map(a=>a.split('='))),port=9900+Math.floor(Math.random()*90),prof=fs.mkdtempSync(path.join(os.tmpdir(),'gr-r'));
const ch=spawn('C:/Program Files/Google/Chrome/Application/chrome.exe',['--headless=new','--remote-debugging-port='+port,'--user-data-dir='+prof,'--no-first-run','--use-angle='+(opt.angle||'vulkan'),'--force_high_performance_gpu','--disable-gpu-watchdog','about:blank'],{stdio:'ignore'});
const z=ms=>new Promise(r=>setTimeout(r,ms));let t;for(let i=0;i<60&&!t;i++){await z(150);try{t=(await(await fetch(`http://127.0.0.1:${port}/json`)).json()).find(x=>x.type==='page')}catch{}}
const ws=new WebSocket(t.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let id=0;const w={};ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id)w[m.id](m.result||m.error)};
const c=(method,params={})=>new Promise(r=>{w[++id]=r;ws.send(JSON.stringify({id,method,params}))}),js=async s=>{const r=await c('Runtime.evaluate',{expression:s,awaitPromise:true,returnByValue:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description?.slice(0,600));return r.result?.value};
await c('Page.enable');await c('Page.navigate',{url:`http://127.0.0.1:${opt.port||5200}/tools/${opt.page||"render"}.html`});for(let i=0;i<50&&!await js('!!window.render');i++)await z(100);
console.log(await js(`(()=>{const g=document.createElement('canvas').getContext('webgl2'),e=g.getExtension('WEBGL_debug_renderer_info');return g.getParameter(e.UNMASKED_RENDERER_WEBGL)})()`));
for(const n of want.length?want:await js('names')){const a=Date.now();try{const u=await js(`render('${n}',${opt.size||1000},${opt.spp||220})`);fs.writeFileSync(`${opt.out||'pics'}/${n}.js`,`PICS["${opt.pre||""}${n}"]='${u}';\n`);console.log(n,Math.round(u.length/1370)+'KB',((Date.now()-a)/1e3).toFixed(1)+'s')}catch(e){console.log(n,'FAILED',e.message)}}
ws.close();ch.kill();await z(300);try{fs.rmSync(prof,{recursive:true,force:true})}catch{}process.exit();
