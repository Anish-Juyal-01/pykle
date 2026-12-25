'use strict';
// Choosing among many effects: families, a search, and a small real picture of each one.
const plainWords=s=>s.toLowerCase().replace(/[^a-z0-9 ]+/g,' '),MINE='My favorites',inFam=(g,f)=>f===MINE?[...hearts].filter(id=>FX[id].g===g):f==='All'?FAMS[g].flatMap(x=>inFam(g,x)):Object.keys(FX).filter(id=>FX[id].g===g&&FX[id].f===f);
// Hearts live in this browser, like the site being made
const hearts=new Set((()=>{try{return JSON.parse(localStorage.getItem('pykle-hearts'))||[]}catch{return[]}})().filter(id=>Object.hasOwn(FX,id)));
const heartIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5C5 15.6 2.8 12.2 2.8 8.7a5 5 0 0 1 9.2-2.8 5 5 0 0 1 9.2 2.8c0 3.5-2.2 6.9-9.2 11.8z"/></svg>',getIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5v11M7 10l5 5 5-5M4.5 20h15"/></svg>';
const heartHTML=(id,words='')=>`<button type="button" class="heart" data-heart="${id}" aria-pressed="${hearts.has(id)}" aria-label="${esc(FX[id].name)}: favorite" title="Favorite">${heartIcon}${words}</button>`,getHTML=(id,words='')=>`<button type="button" class="get1" data-get="${id}" aria-label="Download ${esc(FX[id].name)} for any website" title="Download for any website">${getIcon}${words}</button>`;
function giveFile(blob,name){const a=Object.assign(document.createElement('a'),{href:URL.createObjectURL(blob),download:name});document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),6e4)}
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-heart],[data-get]');if(!b)return;const{heart:h,get:id}=b.dataset;
  if(h){hearts.delete(h)||hearts.add(h);try{localStorage.setItem('pykle-hearts',JSON.stringify([...hearts]))}catch{say('This browser is out of space, so favorites are not saved.')}$$(`[data-heart="${h}"]`).forEach(x=>x.setAttribute('aria-pressed',hearts.has(h)));$$('.fams').forEach(x=>{const m=$(`[data-fam="${MINE}"]`,x);if(m)m.innerHTML=mineName(x.dataset.g)})}
  if(id){giveFile(packSingle(id,site||look),`pykle-${slug(FX[id].name)}.zip`);say(`${FX[id].name} is downloaded. Open example.html inside to see it work.`)}});
const mineName=g=>`${heartIcon}${MINE} <small>${inFam(g,MINE).length}</small>`;
// Every word typed has to start a word of the name, the description or the family. Matches in the name come first
function findFx(q,g){const W=plainWords(q).split(' ').filter(Boolean),has=(t,w)=>(' '+t).includes(' '+w);if(!W.length)return[];
  return Object.keys(FX).filter(id=>!g||FX[id].g===g).map(id=>{const f=FX[id],n=plainWords(f.name),all=n+' '+plainWords(f.say+' '+(f.f==='Originals'?'':f.f)+' '+(PARTS.find(p=>p[0]===f.g)?.[1]||''));return W.every(w=>has(all,w))?[id,W.every(w=>has(n,w))?0:1]:0}).filter(Boolean).sort((a,b)=>a[1]-b[1]).map(x=>x[0])}
const famBar=(g,on)=>`<div class="fams" role="group" aria-label="Families" data-g="${g}">${['All',MINE,...FAMS[g]].map(f=>`<button type="button" data-fam="${f}" aria-pressed="${f===on}">${f===MINE?mineName(g):f}</button>`).join('')}</div>`;
const findBox=(g,q)=>`<label class="find"><input type="search" data-find="${g}" value="${esc(q)}" placeholder="Search ${Object.keys(FX).filter(i=>!g||FX[i].g===g).length} effects" aria-label="Search effects" autocomplete="off" spellcheck="false"></label>`;
// All shows a few of every family under its name, and the rest one press away
const overview=(g,card,max=4)=>FAMS[g].map(f=>{const L=inFam(g,f);return`<div class="fam"><h4>${f}</h4>${L.slice(0,max).map(card).join('')}${L.length>max?`<button type="button" class="more-of" data-fam="${f}">All ${L.length} in ${f}</button>`:''}</div>`}).join('');
// The little pictures only move at first and while pointed at. Dozens moving at once are too much for many laptops
const restSoon=el=>{if(!el)return;el.classList.remove('rest');clearTimeout(el.restT);el.restT=setTimeout(()=>el.classList.add('rest'),1400)};
const nothing=q=>!q.trim()?`<p class="none">Nothing here yet. Press the heart on any effect to keep it here.</p>`:`<p class="none">Nothing called “${esc(q)}”. Try a word like soft, bounce, stars or wave.</p>`;

// Backgrounds are drawn by the graphics card, so their little pictures are too: one shared drawing, copied into each picture
let skies,skyJob=0,skyHot=null;const skyDone=new Map();
function skyKit(){if(skies!==undefined)return skies;const c=document.createElement('canvas');c.width=192;c.height=108;const gl=c.getContext('webgl2',{antialias:false,preserveDrawingBuffer:true});if(!gl)return skies=null;
  return skies={c,gl,soon:gl.getExtension('KHR_parallel_shader_compile'),head:/#version 300 es\r?\nprecision[\s\S]*?(?=`\s*\+\s*frag)/.exec(pykle)[0],made:{}}}
function skyProgram(n){const K=skyKit(),{gl}=K;if(!K.made[n]){const mk=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);return x},p=gl.createProgram();gl.attachShader(p,mk(gl.VERTEX_SHADER,'#version 300 es\nvoid main(){gl_Position=vec4(vec2(gl_VertexID&1,gl_VertexID>>1)*4.-1.,0,1);}'));gl.attachShader(p,mk(gl.FRAGMENT_SHADER,K.head+'uniform float q[16];'+FRAG[n]));gl.linkProgram(p);K.made[n]={p,at:{}}}
  const m=K.made[n];if(!m.ok){if(K.soon&&!gl.getProgramParameter(m.p,K.soon.COMPLETION_STATUS_KHR))return null;m.ok=true}return m}
function drawSky(cv,t=9){const id=cv.dataset.sky,m=skyProgram(FX[id].frag);if(!m)return false;const{gl,c}=skies,u=n=>m.at[n]??=gl.getUniformLocation(m.p,n),s=getComputedStyle(ROOT),rgb=n=>{const v=s.getPropertyValue('--'+n).trim();return v[0]==='#'?[1,3,5].map(i=>parseInt(v.slice(i,i+2),16)/255):(v.match(/[\d.]+/g)||[.5,.5,.5]).slice(0,3).map(x=>x/(v.startsWith('color(')?1:255))},p=FX[id].p,q=new Float32Array(16);q.set(p.q);q[15]=p.c||0;
  gl.useProgram(m.p);gl.viewport(0,0,192,108);gl.clear(gl.COLOR_BUFFER_BIT);gl.uniform2f(u('R'),192,108);gl.uniform2f(u('M'),130,62);gl.uniform1f(u('t'),t);gl.uniform1f(u('fade'),1);gl.uniform1fv(u('q'),q);for(const[a,b]of[['page','page'],['text','text'],['main_','main'],['soft','soft'],['band','band']])gl.uniform3fv(u(a),rgb(b));gl.drawArrays(gl.TRIANGLES,0,3);
  const x=cv.getContext('2d');x.clearRect(0,0,192,108);x.drawImage(c,0,0);return true}
// A few each frame, so opening a list never holds up the page
function paintSkies(box=document){const all=[...box.querySelectorAll('canvas[data-sky]')];if(!all.length||!skyKit())return;const look=ROOT.style.cssText,job=++skyJob;if(skyDone.look!==look){skyDone.clear();skyDone.look=look}
  const todo=all.filter(cv=>{const was=skyDone.get(cv.dataset.sky);if(was)cv.getContext('2d').drawImage(was,0,0);return!was}),on=()=>{if(job!==skyJob)return;for(let i=0;i<3&&todo.length;i++){const cv=todo[0];if(cv.isConnected){if(!drawSky(cv))break;const k=document.createElement('canvas');k.width=192;k.height=108;k.getContext('2d').drawImage(cv,0,0);skyDone.set(cv.dataset.sky,k)}todo.shift()}if(todo.length)requestAnimationFrame(on)};on()}
document.addEventListener('pointerover',e=>{const cv=e.target.closest?.('.opt,.fx')?.querySelector('canvas[data-sky]')||null;if(cv===skyHot)return;skyHot=cv;if(!cv||CALM||!skyKit())return;const a=performance.now();let was=0;const on=n=>{if(skyHot!==cv||!cv.isConnected)return;if(n-was>30){was=n;drawSky(cv,9+(n-a)/1000)}requestAnimationFrame(on)};requestAnimationFrame(on)});
