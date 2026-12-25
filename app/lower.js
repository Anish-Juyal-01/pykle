'use strict';
// The front page below the mirror: shelves of designs, effects playing for real, the box your site is packed in, questions.
const closeBy=(el,f,margin='900px')=>new IntersectionObserver(es=>es.forEach(e=>f(e.isIntersecting)),{rootMargin:margin+' 0px'}).observe(el);

/* ---------- the shelves ---------- */
// Same layers as the room, colored in a worker: main soft / band text / page light / share of lamps, depth
function wallPainter(){let kept={};const dec=Float32Array.from({length:256},(_,i)=>(i/255)**2*1.8*1.45),lin=v=>(v/=255)<=.04045?v/12.92:((v+.055)/1.055)**2.4,enc=Uint8Array.from({length:8192},(_,i)=>{let v=i/4096;v=v<.75?v:.75+.25*(1-Math.exp(-(v-.75)/.25));return Math.round(255*(v<=.0031308?12.92*v:1.055*v**(1/2.4)-.055))});
  onmessage=async({data:{name,url,cols,n}})=>{try{if(kept.name!==name){const b=await createImageBitmap(await(await fetch(url)).blob()),x=new OffscreenCanvas(b.width,b.height).getContext('2d',{willReadFrequently:true});x.drawImage(b,0,0);const W=b.width/2,H=b.height/4,L=[];for(let c=0;c<6;c++){const d=x.getImageData((c%2)*W,(c>>1)*H,W,H).data,g=new Uint8Array(W*H);for(let i=0;i<g.length;i++)g[i]=d[i*4];L.push(g)}kept={name,W,H,L}}
    const{W,H,L}=kept,C=cols.map(h=>[1,3,5].map(i=>lin(parseInt(h.slice(i,i+2),16)))),cv=new OffscreenCanvas(W,H),x=cv.getContext('2d',{willReadFrequently:true}),im=x.createImageData(W,H),D=im.data;
    for(let i=0,e=0;i<W*H;i++,e+=4){let r=dec[L[5][i]],g=r,b=r;for(let k=0;k<5;k++){const w=L[k][i]?dec[L[k][i]]:0;if(w){r+=w*C[k][0];g+=w*C[k][1];b+=w*C[k][2]}}D[e]=enc[Math.min(8191,r*4096|0)];D[e+1]=enc[Math.min(8191,g*4096|0)];D[e+2]=enc[Math.min(8191,b*4096|0)];D[e+3]=255}
    x.putImageData(im,0,0);postMessage({n,blob:await cv.convertToBlob({type:'image/webp',quality:.9})})}catch(err){postMessage({n,err:String(err)})}}}
let wallWorker=null,wallN=0,wallNear=false,wallKey='',wallSet=null;
async function paintWall(){if(!wallNear||!wallSet)return;const name=narrow()?'shelf-tall':'shelf-wide',cols=['a','b','c','ink','bg'].map(k=>wallSet[k]),key=name+cols;if(key===wallKey)return;wallKey=key;const n=++wallN;await load(name);if(n!==wallN)return;
  if(!wallWorker){wallWorker=new Worker(URL.createObjectURL(new Blob(['('+wallPainter+')()'],{type:'text/javascript'})));wallWorker.onmessage=async({data})=>{if(data.err){console.error(data.err);return}if(data.n!==wallN)return;const im=$('#shelves'),old=im.src,p=new Image;p.src=URL.createObjectURL(data.blob);await p.decode().catch(()=>{});if(data.n!==wallN)return;im.src=p.src;im.classList.add('on');if(old)URL.revokeObjectURL(old)}}wallWorker.postMessage({name,url:PICS[name],cols,n})}
addEventListener('resize',()=>paintWall().catch(console.error));
// Everything below is made ready while nothing else is happening, so scrolling never has to wait for it
const calmly=f=>(window.requestIdleCallback||(g=>setTimeout(g,300)))(f,{timeout:4000});
// The first time a graphics chip draws something new it stops to prepare, which froze the first scroll for a whole second. So each piece below is drawn once, too faint to see, in the first second, before anything on the front page moves
async function warmChip(){const box=document.createElement('div');box.className='warm';box.setAttribute('aria-hidden','true');box.inert=true;document.body.append(box);
  for(const e of $$('.grid .fx,.kinds,.poster:first-child,.faq details:first-of-type')){if(scrollY>40||view!=='home')break;const c=e.cloneNode(true);c.removeAttribute('id');box.replaceChildren(c);await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))}box.remove()}
setTimeout(()=>warmChip().catch(console.error),60);
let primed=false;function getReady(){if(!shown||view!=='home'){setTimeout(getReady,900);return}calmly(()=>{primed=true;buildDemo().catch(console.error);setTimeout(()=>calmly(()=>{wallNear=true;paintWall().catch(console.error);setTimeout(()=>calmly(()=>{for(const e of ART)if(!e.near){e.near=true;paintArt(e).catch(console.error)}}),700)}),700)})}
setTimeout(getReady,1600);
// On phones the designs are swiped inside one frame
const dots=()=>{const p=$('.posters'),i=Math.round(p.scrollLeft/Math.max(1,p.clientWidth));$$('.dots i').forEach((d,j)=>d.classList.toggle('on',i%6===j));if(narrow())hang(i/6|0)};

/* ---------- pictures in the site's colors ---------- */
let artSet=null;async function paintArt(sec){const s=artSet;if(!s||!sec.near)return;await Promise.all($$('img[data-art]',sec).map(async im=>{const[n,t]=im.dataset.art.split('/'),{url}=await paint(n,s,+t||0,/^pack/.test(n)?'':'s');if(s===artSet&&im.dataset.art===n+(t?'/'+t:''))im.src=url}))}
const ART=['.yours','.faq','.h-foot'].map(q=>{const e=$(q);closeBy(e,on=>{if(on&&!e.near){e.near=true;paintArt(e).catch(console.error)}},'1400px');return e});
// Called every time the site's colors change
function wearLower(s){artSet=wallSet=setFor(s);clearTimeout(wearLater);// hidden while a site is being edited, and painted when the front page comes back
  if(view==='home')wearLater=setTimeout(whenStill,CALM?0:1300,()=>{if(view!=='home')return;owed=scrollY<20;if(!owed)wearNow()});$$('.tag b').forEach(b=>b.textContent=s.name);}
// While somebody only watches the mirror, what lies below keeps its old colors. The first scroll brings it up to date
let owed=false;function wearNow(){owed=false;paintWall().catch(console.error);whenStill(()=>{if(view!=='home')return;ART.forEach(e=>paintArt(e).catch(console.error));if(primed)buildDemo().catch(console.error)})}
addEventListener('scroll',()=>{if(owed&&scrollY>=20)wearNow()},{passive:true});
let wearLater;closeBy($('.designs'),on=>{if(on){wallNear=true;paintWall().catch(console.error)}});

/* ---------- effects, playing on a live page ---------- */
const GROUP_ROW=['background','headline','picture','scroll','edge','line','count','gallery','button','cursor','menu','opening'],partName=g=>PARTS.find(p=>p[0]===g)[1],demoBox=$('.screen'),demoFrame=$('#demo');
let fxNow={g:'background',v:'stars'},fxTouched=false,fxSeen=false,demoW=null,demoKey='',fxT;
// Only looking: the effects fill the whole window, with nothing about making a site around them
let only=false;const famFirst=()=>only?'All':FAMS[fxNow.g][0];
let famNow='Originals',findNow='',moreFx=false;const shownFx=()=>findNow.trim()?findFx(findNow):inFam(fxNow.g,famNow);
function drawEffects(){$('.narrow').innerHTML=findBox('',findNow)+famBar(fxNow.g,famNow);$('.groups').innerHTML=GROUP_ROW.map(g=>`<button type="button" role="tab" data-g="${g}" aria-selected="${g===fxNow.g}">${partName(g)}</button>`).join('');
  drawGrid()}
const fxCard=(id,i)=>`<div class="card" style="--i:${Math.min(i,16)}"><button type="button" class="fx" data-v="${id}" aria-pressed="false">${glyph(FX[id].g,id)}<b>${FX[id].name}</b></button>${heartHTML(id)}${only?getHTML(id):''}</div>`;
function drawGrid(){const every=famNow==='All'&&!findNow.trim(),L=every?[]:shownFx(),few=moreFx||only||L.length<=14?L:L.slice(0,12),b=$('.more-fx');$('.grid').innerHTML=every?overview(fxNow.g,fxCard,only?1e4:4):few.map(fxCard).join('')||nothing(findNow);b.hidden=few.length===L.length;b.textContent=`Show ${L.length-few.length} more`;paintSkies($('.grid'));tellEffect();restSoon($('.grid'))}
function tellEffect(){$$('.grid .fx').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===fxNow.v));$$('.groups button').forEach(b=>b.setAttribute('aria-selected',b.dataset.g===fxNow.g));$('.now b').textContent=FX[fxNow.v].name;$('.now p').textContent=FX[fxNow.v].say+'.';$('.mine').innerHTML=heartHTML(fxNow.v)+getHTML(fxNow.v,'<span>Download</span>')}
const demoSite=()=>{const s=clone(look),pics=['cup','ball','key','lamp'];return{...s,fx:Object.fromEntries(GROUPS.map(g=>[g,''])),own:{},sections:[
  {id:'d1',kind:'opening',design:2,title:'This page is real.',text:'Move your pointer over it and play.',button:'Press me',link:'#top',pic:'umbrella',pics},
  {id:'d2',kind:'features',design:0,nav:'Reasons',title:'Three good reasons',items:[{t:'It moves',p:'Everything here answers to you.',pic:'ball'},{t:'It fits',p:'The same page works on a phone.',pic:'phone'},{t:'It is yours',p:'You keep the files.',pic:'key'}]},
  {id:'d3',kind:'gallery',design:0,nav:'Pictures',tone:'soft',title:'Have a look',items:[['Boat','boat'],['Flower','flower'],['House','house'],['Teapot','teapot'],['Books','books'],['Chair','chair']].map(([t,pic])=>({t,pic}))},
  {id:'d4',kind:'contact',design:0,nav:'Contact',tone:'color',title:'Say hello.',text:'Point at the button, then press it.',button:'Press me',link:'#top',pic:'boot'}]}};
function fitDemo(){const w=narrow()?430:1180,r=demoBox.clientWidth/w;Object.assign(demoFrame.style,{width:w+'px',height:demoBox.clientHeight/r+'px',transform:`scale(${r})`});if(demoW)demoW.easy=Math.min(1,r)}
// The page stands ready right under the mirror, so new colors and fonts are put on it in place
async function dyeDemo(s,key){const w=demoW,d=w.document,set=setFor(s);await fontIn(d,s.type);const got=await Promise.all([...d.querySelectorAll('img[data-src]')].map(async im=>{return[im,(await paintOf(im.dataset.src,set,im.dataset.size||'')).url]}));if(key!==demoKey)return;d.documentElement.style.cssText=varsCSS(s);for(const[im,url]of got)im.src=url;w.GR.redraw();w.GR.fit()}
async function buildDemo(){const s=demoSite(),key=JSON.stringify([s.colors,s.type,s.corners,s.name]);if(key===demoKey)return;demoKey=key;if(demoW)return dyeDemo(s,key);demoBox.classList.remove('on');const src=await pictures(s);if(key!==demoKey)return;fitDemo();
  const up=new Promise(r=>demoFrame.addEventListener('ready',r,{once:true}));demoFrame.srcdoc=previewHTML(s,src);await up;if(key!==demoKey)return;const w=demoFrame.contentWindow,d=w.document;w.easy=Math.min(1,demoBox.clientWidth/demoFrame.offsetWidth);w.slow=slowNow;
  // The page inside never scrolls by itself, so the wheel always moves this page
  $('#tools',d).textContent='html{overflow:hidden;scroll-behavior:auto}.contact .btn{font-size:1.7em}';d.addEventListener('click',e=>{if(e.target.closest('a'))e.preventDefault()},true);w.addEventListener('pointermove',e=>{if(e.isTrusted)fxTouched=true},{passive:true});
  await fontIn(d,s.type);w.GR.start(s.fx);demoW=w;demoBox.classList.add('on');playEffect()}
function playEffect(){clearTimeout(fxT);tellEffect();const w=demoW,{g,v}=fxNow;if(!w||!fxSeen)return;for(const o in w.GR.live)w.GR.use(o,'');const d=w.document,go=q=>{const e=d.querySelector(q),r=e.getBoundingClientRect();w.scrollTo({top:w.scrollY+r.top-(w.innerHeight-Math.min(r.height,w.innerHeight))/2,behavior:'instant'})};
  if(g==='gallery')w.scrollTo({top:0,behavior:'instant'});w.GR.use(g,v);
  if(g==='gallery')go('.gal');else if(g==='button')go('.contact .btn');else if(g==='picture'&&FX[v].f!=='Originals')go('.features .row');else w.scrollTo({top:0,behavior:'instant'});
  if(!CALM){if(['background','cursor','headline','picture'].includes(g))sweep(3400,w);const moves=['scroll','edge','line','count'].includes(g);if(moves)setTimeout(()=>w===demoW&&fxNow.v===v&&ride(w),350);if(g==='button')sweep(3000,w);pointAt(w,g,v);
    if(g==='menu'){const b=d.querySelector('.burger');if(b&&w.getComputedStyle(b).display!=='none'){setTimeout(()=>fxNow.v===v&&w===demoW&&b.click(),500);setTimeout(()=>d.querySelector('.nav.open')?.put(false),2900)}}
    fxT=setTimeout(nextEffect,moves?4300:3900)}}
// Plays through the list until somebody takes over
function nextEffect(){if(fxTouched||!fxSeen||document.hidden){if(!fxTouched&&fxSeen)fxT=setTimeout(nextEffect,1500);return}const L=shownFx(),i=L.indexOf(fxNow.v)+1;if(L.length)fxNow.v=L[i%L.length];fxNow.g=FX[fxNow.v].g;playEffect()}
$('.groups').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;fxTouched=true;fxNow.g=b.dataset.g;famNow=famFirst();findNow='';moreFx=false;fxNow={g:b.dataset.g,v:inFam(b.dataset.g,famNow)[0]};drawEffects();$(`.groups [data-g=${fxNow.g}]`).focus({preventScroll:true});playEffect()});
$('.grid').addEventListener('click',e=>{const b=e.target.closest('.fx');if(!b)return;fxTouched=true;const v=b.dataset.v;fxNow={g:FX[v].g,v};playEffect()});
$('.narrow').addEventListener('click',e=>{const f=e.target.closest('[data-fam]')?.dataset.fam;if(!f)return;fxTouched=true;famNow=f;findNow='';moreFx=false;const first=inFam(fxNow.g,f)[0];if(first)fxNow.v=first;drawEffects();$(`.narrow [data-fam="${f}"]`).focus({preventScroll:true});if(first)playEffect()});
// "All 24 in Lines" opens that family
$('.grid').addEventListener('click',e=>{const f=e.target.closest('.more-of')?.dataset.fam;if(f){$(`.narrow [data-fam="${f}"]`).click();const t=$('.narrow').getBoundingClientRect().top;if(t<0)scrollBy({top:t-90,behavior:'instant'})}});
$('.narrow').addEventListener('input',e=>{fxTouched=true;findNow=e.target.value;moreFx=false;const none=!findNow.trim();$$('.narrow [data-fam]').forEach(b=>b.setAttribute('aria-pressed',none&&b.dataset.fam===famNow));drawGrid()});
act.moreFx=()=>{const n=$$('.grid .fx').length;moreFx=true;drawGrid();$$('.grid .fx')[n]?.focus({preventScroll:true})};
let onlyFrom=0;function setOnly(on){if(on===only)return;if(on){onlyFrom=scrollY;stopDemo()}only=on;document.body.classList.toggle('only',on);famNow=famFirst();findNow='';moreFx=false;drawEffects();scrollTo({top:on?0:onlyFrom,behavior:'instant'});fitDemo();scrolled();if(on&&shown)buildDemo().catch(console.error);if(!on){measure();if(view==='home')home()}}
act.effects=()=>{history.pushState(null,'','#all-effects');setOnly(true);$('.only-bar .mark').focus({preventScroll:true})};act.closeEffects=()=>{history.pushState(null,'',location.pathname+location.search);setOnly(false)};
act.tryEffect=()=>{const{g,v}=fxNow,s=clone(look);if(g==='gallery'&&!hasSection(s,'gallery'))s.sections.splice(2,0,{id:newId(),kind:'gallery',design:0,...clone(SECTIONS.gallery.blank)});s.fx[g]=v;setSite(s);fresh=false;openNow=g;enter().then(()=>showOff(g))};
// Starting an effect is heavy work, so it waits until the page has stopped moving
let movedAt=0;addEventListener('scroll',()=>{movedAt=performance.now()},{passive:true});const whenStill=f=>{if(performance.now()-movedAt<260)setTimeout(whenStill,120,f);else f()};
closeBy($('.all'),on=>{if(on&&view==='home'&&primed)buildDemo().catch(console.error)},'0px');
closeBy(demoBox,on=>{const was=fxSeen;fxSeen=on&&view==='home';if(fxSeen&&!was)whenStill(playEffect);else if(!fxSeen){clearTimeout(fxT);demoing=0;if(demoW)for(const o in demoW.GR.live)demoW.GR.use(o,'')}},'0px');addEventListener('resize',fitDemo);

drawEffects();drawEffects();

/* ---------- a lighter Pastel for a computer that is busy ---------- */
// Counts frames for a second now and then. Two bad seconds in a row, and everything that is only decoration stops, and the pages shown inside draw less often and less sharp. Downloaded sites are not touched
let slowRuns=0;function goLight(){slowNow||=1;ROOT.classList.add('light');for(const w of[PG,demoW])if(w){w.slow=slowNow;w.dispatchEvent(new Event('resize'))}for(const f of flies){clearTimeout(f.wait);f.run?.cancel()}}
function watchSpeed(){if(ROOT.classList.contains('light'))return;if(document.hidden||performance.now()<9000){setTimeout(watchSpeed,3000);return}
  const T=[];let was=0;requestAnimationFrame(function f(t){if(was)T.push(t-was);was=t;if(T.length<4||t-T.t0<1000){T.t0??=t;requestAnimationFrame(f);return}T.sort((a,b)=>a-b);
    // the middle frame: one long stop does not count, being slow all the time does
    slowRuns=T[T.length>>1]>27?slowRuns+1:0;if(slowRuns>1)goLight();else setTimeout(watchSpeed,slowRuns?600:5000)})}
if(slowNow)goLight();else if(!CALM)watchSpeed();
