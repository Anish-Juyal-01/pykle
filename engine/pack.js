'use strict';
// Packs a site into one zip file, all inside the browser
const CRC=Uint32Array.from({length:256},(_,n)=>{for(let k=0;k<8;k++)n=n&1?0xEDB88320^(n>>>1):n>>>1;return n});
function zip(files){const enc=new TextEncoder,parts=[],index=[];let at=0;const d=new Date,time=d.getHours()<<11|d.getMinutes()<<5|d.getSeconds()>>1,day=(d.getFullYear()-1980)<<9|(d.getMonth()+1)<<5|d.getDate();
  for(const[name,data]of files){const n=enc.encode(name),b=typeof data==='string'?enc.encode(data):data;let c=~0;for(let i=0;i<b.length;i++)c=CRC[(c^b[i])&255]^(c>>>8);c=~c>>>0;
    const head=(sig,size)=>{const v=new DataView(new ArrayBuffer(size));v.setUint32(0,sig,true);return v},l=head(0x04034b50,30),e=head(0x02014b50,46);
    for(const[v,o]of[[l,4],[e,6]]){v.setUint16(o,20,true);v.setUint16(o+2,0x800,true);v.setUint16(o+6,time,true);v.setUint16(o+8,day,true);v.setUint32(o+10,c,true);v.setUint32(o+14,b.length,true);v.setUint32(o+18,b.length,true);v.setUint16(o+22,n.length,true)}e.setUint16(4,20,true);e.setUint32(42,at,true);
    parts.push(new Uint8Array(l.buffer),n,b);index.push(new Uint8Array(e.buffer),n);at+=30+n.length+b.length}
  const size=index.reduce((s,x)=>s+x.length,0),z=new DataView(new ArrayBuffer(22));z.setUint32(0,0x06054b50,true);z.setUint16(8,files.length,true);z.setUint16(10,files.length,true);z.setUint32(12,size,true);z.setUint32(16,at,true);
  return new Blob([...parts,...index,new Uint8Array(z.buffer)],{type:'application/zip'})}
// Brings the font files along, so the finished site never has to ask Google for them
async function takeFonts(type,files){const css=await(await fetch(fontsURL(type))).text(),keep=css.split('/*').filter(b=>/^ latin(-ext)? \*\//.test(b)).map(b=>'/*'+b).join('');if(!keep)throw Error('no fonts');let out=keep,n=0;
  for(const u of new Set([...keep.matchAll(/url\((https:\/\/fonts\.gstatic\.com\/[^)]+)\)/g)].map(m=>m[1]))){const r=await fetch(u);if(!r.ok)throw Error('font');const name=`fonts/${slug(TYPES[type][1])}-${++n}.woff2`;files.push([name,new Uint8Array(await r.arrayBuffer())]);out=out.split(u).join(name)}return out}
const HOWTO=n=>`${n}: how to put it online\n\n1. Unzip this folder.\n2. Double-click index.html to see your site.\n3. To put it online for free, drag the whole folder onto https://app.netlify.com/drop\n   Cloudflare Pages and GitHub Pages also work. Every file has to stay in this folder.\n\nWant to change something later? Open Pastel, choose "Open a saved site", and pick pastel.json.\n`;
async function packSite(site,step=()=>{}){const files=[],set=setFor(site),names={},list=picsOf(site);let done=0;const tick=()=>step(++done/(list.length+2));let fonts='';try{fonts=await takeFonts(site.type,files)}catch{fonts=''}tick();
  for(const[v]of list){if(v.startsWith('own:')){const m=site.own[v.slice(4)]?.match(/^data:image\/(\w+);base64,(.*)$/s);if(m){names[v]=`pictures/${v.slice(4)}.${m[1]==='jpeg'?'jpg':m[1]}`;files.push([names[v],Uint8Array.from(atob(m[2]),c=>c.charCodeAt(0))])}}
    else{const{blob}=await paintOf(v,set,'',true);names[v]=`pictures/${v.replaceAll('/','-')}.webp`;files.push([names[v],new Uint8Array(await blob.arrayBuffer())])}tick()}
  const f=siteFiles(site,{fonts,src:v=>names[v]||''});files.unshift(...Object.entries(f));files.push(['pastel.json',JSON.stringify(site,null,1)],['How to put it online.txt',HOWTO(site.name)]);tick();return{blob:zip(files),files,fontsInside:!!fonts}}
