'use strict';
// The front page, moving between it and the builder, and everything the main buttons do.
const setSite=(s,from)=>{hold(null);past=[];ahead=[];picked=null;fresh=true;site=s;if(!from)keep()};
function show(v){view=v;if(room){room.visible=v==='home';room.wake()}document.body.dataset.view=v;document.body.dataset.mode=mode='edit';$('.back').hidden=true;$('#home').inert=v!=='home';$('#build').inert=v==='home';PG?.document.documentElement.classList.remove('trying')}
async function enter(from,shot){restTop(false);const y=scrollY;stopDemo();if(shot){const c=$('.cover');c.src=shot;c.hidden=false;c.classList.remove('off')}
  const move=glide(()=>{show('build');if(location.hash!=='#build')history.pushState(null,'','#build')},from);openNow=openNow||'colors';refresh();sync();await Promise.all([move,settled()]);if(shot){const c=$('.cover');c.classList.add('off');await rest(CALM?0:520);c.hidden=true}homeY=y}
let homeY=0;act.home=()=>{stopEdit();history.pushState(null,'',location.pathname+location.search);leave()};
function leave(){if(view==='home')return;hold(null);const from=stage.getBoundingClientRect();glide(()=>{show('home');size='wide';scrollTo({top:0,behavior:'instant'})},from);
  // Pastel goes back to its own colors. The visitor's site waits behind "Keep going", unless this browser could not save it
  if(!warned){setSite(clone(first),true);sync()}home()}
addEventListener('popstate',()=>{setOnly(location.hash==='#all-effects');if(location.hash==='#build'){if(view==='home'){const s=kept();if(s)setSite(s);enter()}}else if(view!=='home')leave()});
act.undo=()=>undo();act.redo=()=>undo(false);
act.visit=()=>{stopEdit();hold(null);mark(null);glide(()=>{mode='visit';document.body.dataset.mode='visit';$('.back').hidden=false});PG.document.documentElement.classList.add('trying');PG.scrollTo({top:0,behavior:'instant'});const o=site.fx.opening;if(o)PG.GR.use('opening',o);PG.focus()};
act.edit=()=>{glide(()=>{mode='edit';document.body.dataset.mode='edit';$('.back').hidden=true});PG.document.documentElement.classList.remove('trying');stopFilms()};
// A random mix that the guide has no complaints about
act.surprise=()=>{const any=a=>a[Math.random()*a.length|0];change(s=>{for(const x of s.sections)delete x.edge;for(let i=0;i<60;i++){s.colors=any(Object.keys(COLORS).filter(k=>k!==site.colors||i>9));s.type=any(Object.keys(TYPES));s.corners=any(Object.keys(CORNERS));for(const g of GROUPS)s.fx[g]=Math.random()<({cursor:.4,opening:.6,scroll:.75,edge:.4,line:.25,count:.2}[g]??.88)?any(groupOf(g)):'';if(!hasSection(s,'gallery'))s.fx.gallery='';if(GROUPS.filter(g=>FX[s.fx[g]]?.star).length<3&&!guide(s).length)break}});settled().then(()=>{PG.scrollTo({top:0,behavior:CALM?'instant':'smooth'});sweep()})};
act.open=()=>$('#pick-site').click();$('#pick-site').addEventListener('change',async e=>{const L=[...e.target.files];e.target.value='';if(!L.length)return;try{const{s,gone}=await readSaved(L);setSite(s);say(gone?`Welcome back, ${s.name}. ${gone===1?'One video is':gone+' videos are'} missing. Open the whole zip you downloaded to get ${gone===1?'it':'them'} back.`:'Welcome back, '+s.name+'.');enter()}catch(x){say(x.message)}});
act.resume=()=>{const s=kept();if(s){setSite(s);enter()}};act.close=()=>$('#done').close();
// Starting with nothing, or with an outline
act.scratch=()=>{const s=kept();$('#scratch .todo').textContent=s?`This takes the place of ${s.name}, which this browser is keeping for you. Download it first if you still want it.`:'';$('#scratch').showModal()};act.noScratch=()=>$('#scratch').close();act.pickDesign=()=>{act.noScratch();$('#designs').scrollIntoView()};act.openSaved=()=>{act.noScratch();act.open()};
$('#scratch form').addEventListener('submit',e=>{e.preventDefault();const outline=e.submitter?.value==='outline';act.noScratch();stopDemo();setSite(scratchSite($('#scratch input').value.replace(/\s+/g,' ').trim(),outline));openNow=outline?'sections':'add';enter()});$('#scratch').addEventListener('click',e=>{if(e.target===$('#scratch'))act.noScratch()});
let busy=false;act.download=async()=>{if(busy)return;busy=true;stopEdit();await settled();const b=$('.get'),t=$('.get span');b.style.setProperty('--p',.04);t.textContent='Packing…';try{const{blob,fontsInside}=await packSite(clone(site),p=>b.style.setProperty('--p',p));giveFile(blob,slug(site.name)+'-website.zip');
    const L=blanks(site);$('#done .todo').innerHTML=(L.length?`<p><b>Before you share it,</b> replace ${esc(L.join(', ').replace(/, ([^,]*)$/,' and $1'))}.</p>`:'')+(fontsInside?'':'<p>The fonts could not be packed this time, so your site will load them from Google.</p>');$('#done').showModal()}
  catch(x){console.error(x);say('The download did not work. Check your connection and try again.')}finally{busy=false;t.textContent='Download';b.style.setProperty('--p',0)}};
let look=null; // the site on the front page
// The page in the mirror rests while it is out of sight
let resting=false;function restTop(on){if(on===resting||!PG||!shown)return;resting=on;on?PG.GR.stopAll():PG.GR.start(shown.fx,['opening'],true)}
function scrolled(){if(view!=='home'||!look)return;const top=!only&&scrollY<innerHeight*.99;restTop(!top);if(room&&room.visible!==top){room.visible=top;room.wake()}}
// Snow, lights and the site in the mirror hold still while the page scrolls, so the graphics chip has only the scroll to do
let hushT=0;function hush(){if(view!=='home')return;if(!hushT){$('.scene').classList.add('hush');if(PG)PG.hush=true}clearTimeout(hushT);hushT=setTimeout(()=>{hushT=0;$('.scene').classList.remove('hush');if(PG)PG.hush=false},200)}
addEventListener('scroll',()=>{hush();scrolled()},{passive:true});
document.addEventListener('click',e=>{const b=e.target.closest('[data-do]');if(b){e.preventDefault();act[b.dataset.do]?.()}const z=e.target.closest('[data-size]');if(z){size=z.dataset.size;$$('[data-size]').forEach(x=>x.setAttribute('aria-pressed',x===z));glide(()=>{})}});
$('#done').addEventListener('click',e=>{if(e.target===$('#done'))act.close()});

/* ---------- the website on the front page, already changeable ---------- */
const TRY=[['colors','Colors',['lychee','storm','mango','reef','fig','paddy','ink']],['type','Fonts',['bold','soft','loud','grand','heavy','crisp']],['background','Background',['rain','liquid','jelly','waves','marbles']],['headline','Headlines',['rise','drop','flip','stretch','marker']]];
let tryNow=0,demoOn=false,demoT;
function tryBar(){$('.try-tabs').innerHTML=TRY.map((t,i)=>`<button type="button" role="tab" data-i="${i}" aria-selected="${i===tryNow}">${t[1]}</button>`).join('');const[g,,list]=TRY[tryNow];$('.try-row').innerHTML=list.map((v,i)=>{const on=(g==='colors'||g==='type'?site[g]:site.fx[g])===v;return g==='colors'?`<button type="button" class="sw" data-v="${v}" aria-label="${COLORS[v][0]}" aria-pressed="${on}" style="--i:${i};--x:${setOf(v).bg};--y:${setOf(v).a}"></button>`:`<button type="button" class="wd" data-v="${v}" aria-pressed="${on}" style="--i:${i}${g==='type'?`;font-family:'${TYPES[v][1]}';font-weight:${TYPES[v][2]}`:''}">${g==='type'?TYPES[v][0]:FX[v].name}</button>`}).join('')+(g==='colors'?`<button type="button" class="all-colors" data-do="wall">All ${Object.keys(COLORS).length} colors</button>`:'')}
function tryPick(v){const g=TRY[tryNow][0];site=clone(site);if(g==='colors'||g==='type')site[g]=v;else if(site.fx[g]===v)PG?.GR.use(g,v);else site.fx[g]=v;look=clone(site);$$('.try-row button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===v));sync();if(g==='background')settled().then(()=>view==='home'&&sweep(2400))}
$('.try').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(e.isTrusted)stopDemo();if(b.dataset.do)return;if(b.dataset.i){tryNow=+b.dataset.i;tryBar()}else tryPick(b.dataset.v)});$('.try').addEventListener('pointerenter',stopDemo);
// A pointer shows how it works until somebody takes over
function stopDemo(){demoOn=false;clearTimeout(demoT);$('.guide-hand').hidden=true}
// Opens in lychee, and comes back to it after every other color
const STEPS=[[1,'soft'],[2,'waves'],[0,'mango'],[3,'drop'],[0,'lychee'],[2,'marbles'],[1,'heavy'],[0,'storm'],[2,'liquid'],[0,'lychee'],[3,'flip'],[1,'bold'],[2,'rain']];
async function demo(){if(CALM||demoOn||only||view!=='home')return;demoOn=true;const g=$('.guide-hand');let i=0;const to=b=>{const r=b.getBoundingClientRect();g.style.transform=`translate(${r.left+r.width*.55}px,${r.top+scrollY+r.height*.55}px)`};g.style.transform=`translate(${innerWidth*.72}px,${innerHeight*.6}px)`;
  const wait=ms=>new Promise(r=>demoT=setTimeout(r,ms));while(demoOn){const vis=scrollY<innerHeight*.4&&!document.hidden;g.hidden=!vis;if(!vis){await wait(700);continue}const[t,v]=STEPS[i++%STEPS.length];await wait(60);
    if(t!==tryNow){to($$('.try-tabs button')[t]);await wait(900);if(!demoOn)return;g.classList.add('tap');tryNow=t;tryBar();await wait(360);g.classList.remove('tap')}const b=$(`.try-row [data-v="${v}"]`);if(!b||!demoOn)return;to(b);await wait(880);if(!demoOn)return;g.classList.add('tap');tryPick(v);await wait(360);g.classList.remove('tap');await wait(1500)}}
stage.addEventListener('pointermove',e=>{if(view!=='home'||!PG)return;demoing=0;const r=stage.getBoundingClientRect();PG.dispatchEvent(new PG.PointerEvent('pointermove',{clientX:(e.clientX-r.left)/scale,clientY:(e.clientY-r.top)/scale}))},{passive:true});
stage.addEventListener('click',()=>{if(view==='home'){setSite(clone(look));fresh=false;enter()}});

/* ---------- finished designs ---------- */
// Six frames on the wall, three sets of designs to hang in them
const SHELVES=[['Sell something',['product','shop','drink','gadget','scoops','app']],['Show your work',['portfolio','photo','studio','magazine','radio','museum']],['Bring people in',['event','supper','travel','club','course','trees']]],HUNG=SHELVES.flatMap(s=>s[1]);
$('.kinds').innerHTML=SHELVES.map(([n],i)=>`<button type="button" role="tab" data-shelf="${i}">${n}</button>`).join('');
let shelf=-1;function hang(n){if(n===shelf)return;$('.posters').classList.toggle('rev',n<shelf);shelf=n;$$('.kinds button').forEach((b,i)=>b.setAttribute('aria-selected',i===n));$$('.poster').forEach((p,i)=>p.classList.toggle('hung',(i/6|0)===n));$('.kinds').classList.toggle('rev',$('.posters').classList.contains('rev'));lightTab()}
const lightTab=()=>{const k=$('.kinds'),b=$('[aria-selected=true]',k);if(!b)return;k.style.setProperty('--from',b.offsetLeft+'px');k.style.setProperty('--to',k.clientWidth-b.offsetLeft-b.offsetWidth+'px')};
// The pictures turn into their frames the first time somebody gets here
new IntersectionObserver(([e],o)=>{if(e.isIntersecting){$('.designs').classList.add('seen');o.disconnect()}},{rootMargin:'0px 0px -45% 0px'}).observe($('.posters').parentNode)
$('.kinds').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const n=+b.dataset.shelf;if(narrow())$('.posters').scrollTo({left:n*6*$('.posters').clientWidth,behavior:CALM?'instant':'smooth'});else hang(n)});
$('.kinds').addEventListener('keydown',e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(!d)return;const b=$$('.kinds button')[(shelf+d+3)%3];b.focus();b.click()});
$('.posters').innerHTML=HUNG.map((k,i)=>{const s=STARTS[k];return`<button type="button" class="poster${i%6>2?' low':''}" data-kind="${k}" style="--pb:${setOf(s.colors).bg};--col:${i%3};--row:${i%6/3|0}"><span class="shot"><img src="app/shots/${k}-top.webp" alt="The ${esc(s.name)} design" decoding="async" width="640" height="416"></span><span class="name"><b>${esc(s.label)}<span>: ${esc(s.name)}</span></b><em>Use this one</em></span></button>`}).join('');
const measure=()=>{$$('.poster').forEach(p=>p.style.setProperty('--h',$('.shot',p).offsetHeight+'px'));lightTab()};
$('.posters').addEventListener('click',e=>{const p=e.target.closest('.poster');if(!p)return;setSite(startSite(p.dataset.kind));openNow='colors';enter($('.shot',p).getBoundingClientRect(),$('img',p).src)});
// The long picture only loads for a design somebody points at
const longShot=e=>{const p=e.target.closest?.('.poster');if(!p||p.long)return;p.long=true;const im=new Image;im.src=`app/shots/${p.dataset.kind}.webp`;im.alt='';im.className='long';im.decode().then(()=>{$('.shot',p).append(im);im.offsetHeight;p.classList.add('ready')},()=>{})};$('.posters').addEventListener('pointerover',longShot);$('.posters').addEventListener('focusin',longShot);
function home(){look=clone(site);const s=kept(),b=$('[data-do=resume]');b.hidden=!s;if(s){$('b',b).textContent=s.name;const c=setFor(s);b.style.setProperty('--t1',c.bg);b.style.setProperty('--t2',c.a);b.style.setProperty('--t3',c.ink)}tryBar();stopDemo();demoT=setTimeout(demo,2600)}

/* ---------- start ---------- */
$$('.count').forEach(e=>e.textContent=Object.keys(FX).length);$('.dots').innerHTML='<i class="on"></i>'+'<i></i>'.repeat(5);hang(0);$('.posters').addEventListener('scroll',dots,{passive:true});
{const f=document.createElement('link');f.rel='stylesheet';f.href=fontsURL(...Object.keys(TYPES)).replace('&display=swap','&display=swap&text=ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz');document.head.append(f)}
const first=startSite('product');first.colors='lychee';first.fx.scroll='';site=first;look=clone(first);ROOT.style.cssText=varsCSS(site);
try{dropClips(localStorage.getItem('pastel')||'')}catch{}
const back=location.hash==='#build'&&kept();if(back)site=back;show(back?'build':'home');place();refresh();sync().then(()=>{if(!back)home()});if(location.hash==='#all-effects')setOnly(true);
addEventListener('resize',()=>{place();measure()});document.fonts.ready.then(()=>{place();measure()});measure();
