'use strict';
// The live website: what is chosen, what is shown, undo, and pointing at things on the page.
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)],clone=o=>structuredClone(o),rest=ms=>new Promise(r=>setTimeout(r,ms));
const ROOT=document.documentElement,stage=$('#stage'),frame=$('#frame'),CALM=matchMedia('(prefers-reduced-motion: reduce)').matches,narrow=()=>innerWidth<=860;
document.head.append(Object.assign(document.createElement('style'),{textContent:SITE_VARS.map(k=>`@property --${k}{syntax:'<color>';inherits:true;initial-value:#808080}`).join('')}));
const act={}; // what the main buttons do
let site,shown,PG=null,view='home',mode='edit',size='wide',past=[],ahead=[],scale=1,picked=null;

/* ---------- where the live page sits ---------- */
function place(){let r,w;if(view==='home'){const W=ROOT.clientWidth,H=innerHeight;r=roomBox(W,H);room?.place(r,W,H);if(room)dressRoom();$('.scene').style.setProperty('--head',r.head+'px');w=narrow()?390:1500}
  else if(mode==='visit'){r={x:0,y:0,w:innerWidth,h:innerHeight};w=r.w}
  else if(narrow()){r={x:8,y:58,w:innerWidth-16,h:innerHeight*.56-62};w=Math.max(390,r.w)}
  else{r={x:348,y:68,w:innerWidth-362,h:innerHeight-82};if(size==='phone'){const p=Math.min(400,r.w);r.x+=(r.w-p)/2;r.w=p;w=p}else w=Math.max(1100,r.w)}
  scale=r.w/w;Object.assign(stage.style,{left:r.x+'px',top:r.y+'px',width:r.w+'px',height:r.h+'px'});Object.assign(frame.style,{width:w+'px',height:r.h/scale+'px',transform:scale===1?'':`scale(${scale})`});if(PG)PG.easy=Math.min(1,scale);PG?.document.documentElement.classList.toggle('front',view==='home');mark(null)}
function glide(change,from=stage.getBoundingClientRect(),ms=800){change();place();const to=stage.getBoundingClientRect();if(CALM||!to.width)return Promise.resolve();return stage.animate([{transform:`translate(${from.left-to.left}px,${from.top-to.top}px) scale(${from.width/to.width},${from.height/to.height})`},{transform:'none'}],{duration:ms,easing:'cubic-bezier(.3,1.12,.3,1)'}).finished.catch(()=>{})}

/* ---------- making the page match the choices ---------- */
const owned={},ownURL=(s,v)=>{const d=s.own?.[v.slice(4)];if(!d)return'';return owned[d]||=URL.createObjectURL(new Blob([Uint8Array.from(atob(d.split(',')[1]),c=>c.charCodeAt(0))],{type:d.slice(5,d.indexOf(';'))}))};
// With `first`, only the opening's pictures: enough to show the page, recolor() brings the rest
async function pictures(s,first){const set=setFor(s),map={};const all=picsOf(s),top=first&&new Set(picsOf({...s,sections:s.sections.slice(0,1)}).map(p=>p[0]));await Promise.all(all.filter(([v])=>!top||top.has(v)||isMine(v)).map(async([v,z])=>{map[v]=isClip(v)?await clipURL(v):isMine(v)?ownURL(s,v):(await paintOf(v,set,z)).url}));return v=>map[v]||''}
const fontIn=async(doc,type)=>{const u=fontsURL(type),t=TYPES[type];if(![...doc.querySelectorAll('link')].some(l=>l.href===u||l.getAttribute('href')===u)){const l=doc.createElement('link');l.rel='stylesheet';l.href=u;const on=new Promise(r=>{l.onload=l.onerror=r});doc.head.append(l);await Promise.race([on,rest(3000)])}await Promise.race([Promise.all([doc.fonts.load(`${t[2]} 40px "${t[1]}"`),doc.fonts.load(`400 16px "${t[4]}"`)]),rest(3000)]).catch(()=>{})};
const room=makeRoom($('#room'));
// 0 for most computers, 1 when frames keep coming late, 2 when there is no graphics chip to draw with
let slowNow=room&&!room.soft?0:2;
const wear=s=>{room?.colors(setFor(s));wearLower(s);ROOT.style.cssText=varsCSS(s);paintSkies();$('meta[name=theme-color]').content=setFor(s).c;thumb(s)};
let thumbN=0;async function thumb(s){const n=++thumbN,v=s.sections.map(x=>x.pic||x.pics?.[0]||x.items?.[0]?.pic).find(v=>v&&!isMine(v))||'flower';const{url}=await paintOf(v,setFor(s),'s');if(n===thumbN)ROOT.style.setProperty('--thumb',`url(${url})`)}
// New colors open in a circle from the middle of the page. Pictures in view are ready before it starts, the rest follow.
// The page can't be clicked while a circle opens, so only one runs at a time and never when a page is merely filling in.
let recolorN=0,opening=false;async function recolor(s,before,go=()=>{}){const n=++recolorN,set=setFor(s),d=PG.document,H=PG.innerHeight,all=[...d.querySelectorAll('img[data-src]')].filter(im=>!im.dataset.src.startsWith('own:')),near=all.filter(im=>{const r=im.getBoundingClientRect();return r.bottom>-80&&r.top<H+80&&r.width});
  const get=async im=>{const{url}=await paintOf(im.dataset.src,set,im.dataset.size||'');const p=new Image;p.src=url;await p.decode().catch(()=>{});return url},ready=await Promise.all(near.map(async im=>[im,await get(im)]));
  if(n!==recolorN)return;const swap=()=>{before?.();for(const[im,url]of ready)im.src=url;PG.GR.redraw();return Promise.all(ready.map(([im])=>im.decode().catch(()=>{})))};
  if(before&&!CALM&&!opening&&d.startViewTransition){opening=true;const v=d.startViewTransition(swap),W=PG.innerWidth;v.ready.then(()=>{go();const far=view==='home'?1.75*innerHeight/room_fit()/scale:Math.hypot(W,H)*.62;d.documentElement.animate({clipPath:[`circle(0px at 50% 50%)`,`circle(${far}px at 50% 50%)`]},{duration:view==='home'?RIPPLE:850,easing:'cubic-bezier(.215,.61,.355,1)',pseudoElement:'::view-transition-new(root)'})}).catch(go);v.finished.catch(()=>{}).then(()=>{opening=false});await v.updateCallbackDone.catch(()=>{})}
  else{await swap();go()}
  const later=all.filter(im=>!near.includes(im));(async()=>{await rest(CALM?0:900);while(view==='home'&&performance.now()-movedAt<700&&n===recolorN)await rest(200);await Promise.all([0,1].map(async()=>{while(later.length&&n===recolorN){const im=later.shift(),url=await get(im);if(n===recolorN&&im.isConnected)im.src=url}}))})()}
const room_fit=()=>room?.fit?.[1]||1;
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
let running=false,again=false,fresh=false;
async function sync(){if(running){again=true;return}running=true;try{do{again=false;await apply(clone(site))}while(again)}catch(e){console.error(e);say('Something went wrong while changing the page. Undo, or reload.')}finally{running=false}}
async function apply(b){const a=shown;
  if(!PG){const src=await pictures(b);frame.srcdoc=previewHTML(b,src);wear(b);await new Promise(r=>frame.addEventListener('ready',r,{once:true}));PG=frame.contentWindow;PG.easy=Math.min(1,scale);PG.slow=slowNow;$('#tools',PG.document).textContent=`::view-transition-old(root),::view-transition-new(root){animation:none;mix-blend-mode:normal}::view-transition-old(root){z-index:0}::view-transition-new(root){z-index:1}html{scrollbar-width:thin}html.front{scrollbar-width:none}.pic{transition:opacity .5s,scale .9s cubic-bezier(.3,1.4,.4,1)}.still *,.still *::before,.still *::after{transition-duration:0s!important;transition-delay:0s!important;animation-delay:0s!important;animation-duration:.01s!important}[contenteditable]{outline:none;cursor:text;user-select:text}[contenteditable].title.lines{font-size:clamp(2rem,6vw,5rem)}[data-t]:empty::before{content:'Type here';opacity:.45}html:not(.trying,.front) :is([data-pic],[data-add],[data-t]:not(.nav *,.ticker *,.gal *,summary *)){cursor:grab}html:not(.trying) [contenteditable][data-t]{cursor:text}html.dragging,html.dragging *{cursor:grabbing!important;user-select:none!important}html.dragging .opening,html.dragging .contact{overflow:visible!important}html:not(.trying) summary,html:not(.trying) .nav a{cursor:pointer}.ad:focus{outline:none}`;listen();moves(PG.document);await fontIn(PG.document,b.type);PG.GR.start(b.fx,['opening']);shown=b;place();fontIn(document,b.type);return}
  const body=!same([a.name,a.sections,a.own],[b.name,b.sections,b.own]),cols=!same(a.colors,b.colors),type=a.type!==b.type,GR=PG.GR;
  if(type)await Promise.all([fontIn(PG.document,b.type),fontIn(document,b.type)]);const src=body?await pictures(b,fresh):null,rest1=fresh&&body;
  const dye=()=>{PG.document.documentElement.style.cssText=varsCSS(b)},onlyColor=cols&&!body;if(onlyColor){await recolor(b,dye,()=>wear(b));shown=b}else{shown=b;wear(b);dye()}
  if(body){const html=PG.document.documentElement,y=PG.scrollY,t=PG.document.createElement('template');t.innerHTML=bodyHTML(b,{edit:true,src});const reels=[...PG.document.querySelectorAll('main video.im')];for(const v of t.content.querySelectorAll('video.im')){const i=reels.findIndex(r=>r.getAttribute('src')===v.getAttribute('src'));if(i>=0)v.replaceWith(reels.splice(i,1)[0])}GR.stopAll();recolorN++;PG.document.body.querySelector('.nav').replaceWith(t.content.querySelector('.nav'));PG.document.body.querySelector('main').replaceWith(t.content.querySelector('main'));
    if(fresh){PG.scrollTo({top:0,behavior:'instant'});GR.start(b.fx,['opening']);PG.ownMoves()}else{html.classList.add('still');GR.start(b.fx,['opening'],true);PG.scrollTo({top:y,behavior:'instant'});PG.ownMoves(true);setTimeout(()=>html.classList.remove('still'),160)}PG.ownVideos(true);fresh=false;if(rest1)recolor(b)}
  else{for(const g of GROUPS)if(a.fx[g]!==b.fx[g])GR.use(g,b.fx[g]);PG.ownVideos(true)}
  if(type)[60,400,900].forEach(ms=>setTimeout(()=>GR.fit(),ms));if(cols&&body)GR.redraw()}

/* ---------- changing, undoing, keeping ---------- */
function change(f,{quiet}={}){onN++;onNow=null;const was=JSON.stringify(site);f(site);if(JSON.stringify(site)===was)return false;past.push(was);if(past.length>100)past.shift();ahead=[];keep();if(!quiet)sync();refresh();return true}
function undo(back=true){const from=back?past:ahead,to=back?ahead:past;if(!from.length)return;stopEdit();to.push(JSON.stringify(site));site=JSON.parse(from.pop());keep();sync();refresh()}
// Sites and hearts kept under the earlier names move over once, the newest first
for(const old of['pykle','pickly','pickle','greenroom'])for(const k of['','-hearts'])try{const v=localStorage.getItem(old+k);if(v!==null){if(localStorage.getItem('pastel'+k)===null)localStorage.setItem('pastel'+k,v);localStorage.removeItem(old+k)}}catch{}
let warned=false;function keep(){try{localStorage.setItem('pastel',JSON.stringify(site))}catch{if(!warned)say('This browser is out of space, so your work is no longer saved here. Download your site to keep it.');warned=true}}
function kept(){try{const t=localStorage.getItem('pastel');return t?openSite(t):null}catch{return null}}
let sayT;function say(t){const o=$('.toast');o.textContent=t;o.classList.add('on');clearTimeout(sayT);sayT=setTimeout(()=>o.classList.remove('on'),4200)}

/* ---------- pointing at the page ---------- */
const NAMES={'.btn':'Button','.nav':'Menu','.gal':'Gallery'};
function partAt(t){if(!t?.closest)return null;const nav=t.closest('.nav'),txt=t.closest('[data-t]'),pic=t.closest('[data-pic]'),btn=t.closest('.btn'),sec=t.closest('[data-id]');
  if(nav)return{k:'menu',el:txt||nav,txt,name:txt?'Menu words':'Menu'};if(btn)return{k:'button',el:btn,txt,sec,name:'Button'};if(pic)return{k:'picture',el:pic,sec,name:'Picture'};
  if(t.closest('[data-add]')&&!txt)return{k:'shape',el:t.closest('[data-add]'),sec,name:t.closest('.ad-video')?'Video':'Shape'};
  if(txt)return{k:txt.classList.contains('title')?'headline':'text',el:txt,txt,sec,name:txt.classList.contains('title')?'Headline':'Words'};if(t.closest('.gal'))return{k:'gallery',el:t.closest('.gal'),sec,name:'Gallery'};if(sec)return{k:'section',el:sec,sec,name:SECTIONS[sectionOf(sec)?.kind]?.name||'Section'};return null}
const sectionOf=e=>site.sections.find(s=>s.id===e?.dataset.id);
let marked=null;function mark(p){marked=p;const b=$('.box');if(!p||!p.el.isConnected){b.classList.remove('on');return}const r=p.el.getBoundingClientRect(),W0=stage.clientWidth,H0=stage.clientHeight,x=Math.max(3,r.left*scale-5),y=Math.max(3,r.top*scale-5),x2=Math.min(W0-3,r.right*scale+5),y2=Math.min(H0-3,r.bottom*scale+5);if(x2<=x||y2<=y){b.classList.remove('on');return}
  b.style.transform=`translate(${x}px,${y}px)`;b.style.width=x2-x+'px';b.style.height=y2-y+'px';b.classList.toggle('low',y<36);b.firstElementChild.textContent=p.name;b.classList.add('on')}
function sectionDo(a,id,v){stopEdit();const at=s=>s.sections.findIndex(x=>x.id===id);change(s=>{const i=at(s),x=s.sections[i];if(!x)return;
    if(a==='design'){x.design=v;for(const k in x.at)unplace(x,k)}if(a==='tone')x.tone=v;
    if(a==='up'&&i>0)s.sections.splice(i-1,0,s.sections.splice(i,1)[0]);if(a==='down'&&i<s.sections.length-1)s.sections.splice(i+1,0,s.sections.splice(i,1)[0]);if(a==='off'&&s.sections.length>1)s.sections.splice(i,1);
    if(a==='more')x.items=[...(x.items||[]),clone((SECTIONS[x.kind].blank.items||[{t:'New'}])[(x.items||[]).length%(SECTIONS[x.kind].blank.items||[1]).length])];if(a==='less'){x.items=x.items.slice(0,-1);for(const k in x.at)if(k.startsWith(`items.${x.items.length}.`))delete x.at[k]}
    // designs that need pictures or details borrow the blank ones
    const b=SECTIONS[x.kind].blank;if(a==='design')for(const k in b)if(x[k]===undefined||(Array.isArray(x[k])&&!x[k].length))x[k]=clone(b[k])});
  if(a==='off')say('Section removed. Undo brings it back.');if(['up','down','design','more'].includes(a))settled().then(()=>goTo(id))}
const settled=async()=>{for(let i=0;i<500&&(running||again);i++)await rest(30);await rest(40)};
function goTo(id,smooth=true){const s=PG?.document.querySelector(`[data-id="${CSS.escape(id)}"]`);if(!s)return;const A=[...PG.document.querySelectorAll('main>.sec')],top=site.fx.scroll==='stack'?A.slice(0,A.indexOf(s)).reduce((h,x)=>h+x.offsetHeight,0):s.getBoundingClientRect().top+PG.scrollY;PG.scrollTo({top,behavior:smooth&&!CALM?'smooth':'instant'})}

/* ---------- typing on the page ---------- */
let editing=null;const pathOf=t=>{const[id,...p]=t.split('.');return[id==='site'?site:site.sections.find(s=>s.id===id),p]},read=t=>{const[o,p]=pathOf(t);return p.reduce((x,k)=>x?.[k],o)??''},write=(s,t,v)=>{const[id,...p]=t.split('.');let o=id==='site'?s:s.sections.find(x=>x.id===id);while(p.length>1)o=o?.[p.shift()];if(o)o[p[0]]=v};
function startEdit(e){if(editing?.el===e)return;stopEdit();const t=e.dataset.t,GR=PG.GR;if(e.classList.contains('title')&&GR.live.headline)GR.use('headline','');if(e.classList.contains('btn')&&GR.live.button)GR.use('button','');
  if(e.classList.contains('title'))e.textContent=read(t);editing={el:e,t,was:read(t)};try{e.contentEditable='plaintext-only'}catch{e.contentEditable='true'}e.focus({preventScroll:true});const r=PG.document.createRange();r.selectNodeContents(e);const s=PG.getSelection();s.removeAllRanges();s.addRange(r)}
function stopEdit(cancel){const x=editing;if(!x)return;editing=null;const v=cancel?x.was:x.el.textContent.replace(/\s+/g,' ').trim().slice(0,600);x.el.removeAttribute('contenteditable');x.el.blur();if(v===x.was&&!x.el.matches('.title,.btn'))return;
  if(!change(s=>write(s,x.t,v))){shown={...shown,sections:[]};sync()}}
function listen(){const d=PG.document,on=(t,f,o)=>d.addEventListener(t,f,o);let down=[0,0];
  PG.addEventListener('pointermove',e=>{if(!e.isTrusted||mode==='visit'||view!=='build'||e.pointerType==='touch')return;const p=partAt(e.target);mark(editing||grab?.on||p&&sameThing(movable(e.target),held)?null:p)},{passive:true});
  on('pointerleave',()=>mark(null));PG.addEventListener('scroll',()=>{if(marked)mark(null);demoing=0},{passive:true});PG.addEventListener('wheel',()=>{demoing=0},{passive:true});
  on('pointerdown',e=>{down=[e.clientX,e.clientY];demoing=0;if(editing&&!editing.el.contains(e.target))stopEdit()},true);
  on('click',e=>{const a=e.target.closest?.('a');if(mode==='visit'){if(!a)return;const h=a.getAttribute('href')||'';e.preventDefault();if(h[0]==='#')d.getElementById(h.slice(1))?.scrollIntoView({behavior:'smooth'});else say('On your real site, this opens '+h.replace(/^mailto:/,'an email to '));return}
    if(a||e.target.closest('summary'))e.preventDefault();if(Math.hypot(e.clientX-down[0],e.clientY-down[1])>6||e.target.closest('.arrows,.burger'))return;const p=partAt(e.target),h=movable(e.target);if(!p){hold(null);return}hold(h);pick(p)},true);
  on('keydown',e=>{if(editing){if(e.key==='Enter'){e.preventDefault();stopEdit()}if(e.key==='Escape')stopEdit(true);return}keys(e)});on('focusout',e=>{if(editing?.el===e.target)setTimeout(()=>{if(editing?.el===e.target&&d.activeElement!==e.target)stopEdit()},0)});
  on('paste',e=>{if(!editing)return;e.preventDefault();d.execCommand('insertText',false,(e.clipboardData.getData('text/plain')||'').replace(/\s+/g,' '))})}
function pick(p){if(p.k==='section'&&sectionOf(p.sec)?.kind==='blank'&&!sectionOf(p.sec).add?.length){picked=p.sec.dataset.id;openPart('add');return}if(p.k==='shape'){picked=pathOfThing(movable(p.el));openPart(openNow==='own'?'own':'add');return}picked=p.k==='picture'?p.el.dataset.pic:p.k==='button'?p.el.dataset.t:p.k==='headline'?p.el.dataset.t:p.sec?.dataset.id;if(p.k==='text'||p.txt&&p.k!=='picture')startEdit(p.txt);if(openNow==='own'&&held){refresh();return}openPart({section:'sections',text:null}[p.k]===undefined?p.k:{section:'sections',text:null}[p.k])}
function keys(e){if(e.target.closest?.('input,textarea,[contenteditable]'))return;if(mode==='edit'&&moveKeys(e)){e.preventDefault();return}if((e.ctrlKey||e.metaKey)&&!e.altKey){const k=e.key.toLowerCase();if(k==='z'){e.preventDefault();undo(!e.shiftKey)}if(k==='y'){e.preventDefault();undo(false)}}}
addEventListener('keydown',e=>{if(view==='build')keys(e);if(e.key==='Escape'&&mode==='visit')act.edit()});

/* ---------- showing off what was just chosen ---------- */
let demoing=0;function sweep(ms=2600,to=PG){const n=demoing=Math.random(),a=performance.now(),w=to.innerWidth,h=to.innerHeight,on=()=>{const t=(performance.now()-a)/ms;if(t>1||demoing!==n||!to.PointerEvent)return;const u=t*6.283;to.dispatchEvent(new to.PointerEvent('pointermove',{clientX:w*(.5-.34*Math.cos(u)),clientY:h*(.48+.2*Math.sin(u*2))}));requestAnimationFrame(on)};requestAnimationFrame(on)}
function ride(to=PG){const n=demoing=Math.random(),max=to.document.documentElement.scrollHeight-to.innerHeight,y0=to.scrollY<max*.6?to.scrollY:0,y1=Math.min(max,y0+to.innerHeight*1.75),a=performance.now(),ms=2900;let last=-1;const on=()=>{const t=Math.min(1,(performance.now()-a)/ms),e=t<.5?4*t**3:1-(-2*t+2)**3/2;if(last>=0&&Math.abs(to.scrollY-last)>4)return;to.scrollTo({top:last=Math.round(y0+(y1-y0)*e),behavior:'instant'});if(t<1)requestAnimationFrame(on)};on()}
// Effects that wait for a mouse or a click get a pretend one, twice
let pointing=0;function pointAt(w,g,v){const n=++pointing,f=FX[v],d=w.document,hot=e=>e.classList.add('hov'),cool=()=>d.querySelectorAll('.hov').forEach(e=>e.classList.remove('hov'));cool();if(CALM||!f)return;const seen=q=>[...d.querySelectorAll(q)].filter(e=>{const r=e.getBoundingClientRect();return r.width&&r.top>-40&&r.bottom<w.innerHeight+60}),go=(ms,fn)=>setTimeout(()=>{if(n===pointing&&w.PointerEvent)fn()},ms);
  if(f.eng==='pop')for(let i=0;i<4;i++)go(400+i*750,()=>d.body.dispatchEvent(new w.PointerEvent('pointerdown',{bubbles:true,clientX:w.innerWidth*(.28+.15*i),clientY:w.innerHeight*(.55-.2*(i%2))})));
  if(f.css?.includes(':hover')&&['button','picture','gallery'].includes(g))for(const t of[500,2200]){go(t,()=>(g==='button'?seen('.btn').slice(-1):g==='gallery'?seen('.gal .g').slice(1,2):seen('.pic:not(.cut)').slice(0,2)).flatMap(e=>e.matches('.g')?[e,e.parentElement]:[e]).forEach(hot));go(t+1200,cool)}}
function showOff(g){setTimeout(()=>PG&&pointAt(PG,g,site.fx[g]),500);if(!PG||CALM)return;const d=PG.document,seen=s=>[...d.querySelectorAll(s)].find(e=>{const r=e.getBoundingClientRect();return r.top>-40&&r.bottom<PG.innerHeight+120&&r.width}),to=s=>{const e=seen(s)||d.querySelector(s);if(e&&!seen(s))e.scrollIntoView({block:'center',behavior:'smooth'});return e};
  if(g==='background'){if(PG.scrollY>PG.innerHeight*.6)PG.scrollTo({top:0,behavior:'smooth'});sweep()}if(g==='cursor')sweep(3200);if(g==='headline'){to('.title');sweep()}if(g==='picture'){to('.pic');sweep()}if(g==='button')to('.btn');if(g==='gallery'){d.querySelector('.gal')?.closest('.sec').scrollIntoView({block:'center',behavior:'smooth'})}if(g==='menu'){PG.scrollTo({top:0,behavior:'smooth'});const b=d.querySelector('.burger');if(b&&PG.getComputedStyle(b).display!=='none'){setTimeout(()=>b.click(),500);setTimeout(()=>d.querySelector('.nav.open')?.put(false),2600)}}if(['scroll','line','count'].includes(g))ride();
  if(g==='edge'){const s=edgeSec()||edgeable()[0],e=s&&d.querySelector(`[data-id="${s.id}"]`);if(e)PG.scrollTo({top:e.getBoundingClientRect().top+PG.scrollY-PG.innerHeight*.45,behavior:'smooth'})}}
