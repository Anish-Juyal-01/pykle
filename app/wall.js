'use strict';
// Choosing colors with the whole screen. A wall of tall strips, one for each color set: point at one and it opens and shows your page in it, press and the color floods the screen.
// "Mix my own" turns the wall into one big field of color, and a small page follows the pointer.
const wall=$('#wall'),strips=$('.strips'),field=$('.hues'),lens=$('.lens');
let wallFam='All',mood='light',mixed=null,wallBusy=false;
const setCSS=s=>ROLES.map(r=>`--${'w'+r}:${s[r]}`).join(';');
const miniPage=()=>`<span class="mini-page"><span class="mp-top"><b>${esc(site.name)}</b><i></i><i></i><i></i></span><span class="mp-words">Hello in<br><em></em></span><span class="mp-go">Press me</span><img alt=""></span>`;
const heroOf=s=>s.sections.map(x=>x.pic||x.pics?.[0]).find(v=>v&&!v.startsWith('own:'))||'umbrella';
let wearN=0;async function dressMini(box,set){const n=++wearN,im=$('img',box);await rest(70);if(n!==wearN)return;const{url}=await paintOf(heroOf(site),set,'s');if(n===wearN&&im.isConnected){im.src=url;box.classList.add('dressed')}}

function drawWall(){const ids=wallFam==='All'?Object.values(COLOR_FAMS).flat():COLOR_FAMS[wallFam]||[],mix=wallFam==='Mix';
  $('.wall-tabs').innerHTML=['All',...Object.keys(COLOR_FAMS)].map(f=>`<button type="button" data-f="${f}" aria-pressed="${f===wallFam}">${f}</button>`).join('')+`<button type="button" class="mixer" data-f="Mix" aria-pressed="${mix}">Mix my own</button>`;
  strips.hidden=mix;field.hidden=!mix;$('.moods').hidden=!mix;$('.wall-tip').textContent=matchMedia('(hover:hover)').matches?mix?'Move over the colors and press the one you want.':ids.length+' color sets. Point at one, press to wear it.':mix?'Slide over the colors, then tap the little page.':ids.length+' color sets. Tap one to open it, tap again to wear it.';
  if(mix){$$('.moods button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mood===mood));lens.innerHTML=miniPage();mixAt(innerWidth*.62,innerHeight*.5);return}
  strips.classList.toggle('few',ids.length<20);strips.innerHTML=ids.map((k,i)=>`<button type="button" class="strip${site.colors===k?' worn':''}" data-c="${k}" aria-label="${COLORS[k][0]}${site.colors===k?', chosen now':''}" style="${setCSS(setOf(k))};--i:${i};--h:${(Math.sin(i*.55)*5).toFixed(1)}"><span class="ends"><i></i><i></i><i></i></span><span class="tall">${COLORS[k][0]}</span><span class="inside">${miniPage()}</span></button>`).join('');$$('.strip em',strips).forEach(e=>{e.textContent=COLORS[e.closest('.strip').dataset.c][0]+'.'})}
function openStrip(b){const was=$('.strip.open',strips);if(was===b)return;was?.classList.remove('open');b?.classList.add('open');if(b)dressMini($('.mini-page',b),setOf(b.dataset.c))}

// The field: left to right is the color, top to bottom how light it is
function mixAt(x,y){const r=field.getBoundingClientRect(),u=Math.min(1,Math.max(0,(x-r.left)/r.width)),v=Math.min(1,Math.max(0,(y-r.top)/r.height));mixed=makeSet(toHex(.86-.5*v,.05+.15*Math.sin(Math.PI*(.12+.76*v)),u*2*Math.PI),mood);
  lens.style.cssText=setCSS(mixed);const w=lens.offsetWidth,h=lens.offsetHeight;lens.style.transform=`translate(${Math.min(r.width-w-12,Math.max(12,x-r.left-w/2))}px,${Math.min(r.height-h-12,Math.max(12,y-r.top-h/2))}px)`;$('em',lens).textContent='your color.';$('.dot',field).style.transform=`translate(${x-r.left}px,${y-r.top}px)`;dressMini($('.mini-page',lens),mixed)}
let mixT=0;field.addEventListener('pointermove',e=>{if(wallBusy||e.pointerType!=='mouse'&&!e.buttons)return;cancelAnimationFrame(mixT);mixT=requestAnimationFrame(()=>mixAt(e.clientX,e.clientY))});
// With a finger: slide to look, then press the button on the little page
field.addEventListener('click',e=>{if(wallBusy)return;if(e.target.closest('.lens')||matchMedia('(hover:hover)').matches){pour(mixed,e.clientX,e.clientY)}else mixAt(e.clientX,e.clientY)});
field.addEventListener('keydown',e=>{const d={ArrowLeft:[-24,0],ArrowRight:[24,0],ArrowUp:[0,-24],ArrowDown:[0,24]}[e.key];if(d){e.preventDefault();const r=$('.dot',field).getBoundingClientRect();mixAt(r.left+d[0],r.top+d[1])}else if(e.key==='Enter'||e.key===' '){e.preventDefault();const r=$('.dot',field).getBoundingClientRect();pour(mixed,r.left,r.top)}});

const wearColors=v=>{if(view==='build')change(s=>{s.colors=v});else{stopDemo();site=clone(site);site.colors=v;look=clone(site);tryBar();sync()}};
// The color runs over the whole screen from where it was pressed. Behind it the page changes, then the color drains away
async function pour(v,x,y){if(wallBusy||!v)return;wallBusy=true;const set=typeof v==='string'?setOf(v):v,f=$('.flood',wall),far=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));f.style.background=set.bg;f.style.color=set.ink;$('b',f).textContent=typeof v==='string'?COLORS[v][0]:'Your own';f.hidden=false;
  if(!CALM)await f.animate({clipPath:[`circle(0px at ${x}px ${y}px)`,`circle(${far}px at ${x}px ${y}px)`]},{duration:620,easing:'cubic-bezier(.5,0,.2,1)'}).finished;wearColors(v);await rest(CALM?0:380);await Promise.race([settled(),rest(2500)]);
  if(!CALM)await wall.animate({clipPath:['inset(0)','inset(0 0 100% 0)']},{duration:700,easing:'cubic-bezier(.7,0,.2,1)',fill:'forwards'}).finished;wall.close();wall.getAnimations().forEach(a=>a.cancel());f.hidden=true;wallBusy=false}
act.wall=()=>{stopEdit?.();stopDemo();document.body.append(wall);drawWall();wall.showModal();if(!CALM)$$('.strip',strips).forEach((b,i)=>b.animate([{transform:'translateY(102%)'},{transform:'none'}],{duration:750,delay:i*9,easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'}))};
act.closeWall=()=>wall.close();
wall.addEventListener('click',e=>{const f=e.target.closest('[data-f]'),m=e.target.closest('[data-mood]'),b=e.target.closest('.strip');if(wallBusy)return;if(f){wallFam=f.dataset.f;drawWall();$(`.wall-tabs [data-f="${wallFam}"]`).focus()}if(m){mood=m.dataset.mood;const r=$('.dot',field).getBoundingClientRect();$$('.moods button').forEach(x=>x.setAttribute('aria-pressed',x===m));mixAt(r.left,r.top)}
  // a finger opens a strip first and wears it with the second press
  if(b){if(e.detail&&!matchMedia('(hover:hover)').matches&&!b.classList.contains('open')){openStrip(b);return}const r=b.getBoundingClientRect();pour(b.dataset.c,e.clientX||r.left+r.width/2,e.clientY||r.top+r.height/2)}});
strips.addEventListener('pointerover',e=>{const b=e.target.closest('.strip');if(b&&e.pointerType==='mouse'&&!wallBusy)openStrip(b)});strips.addEventListener('focusin',e=>{const b=e.target.closest('.strip');if(b?.matches(':focus-visible'))openStrip(b)});
strips.addEventListener('keydown',e=>{const d={ArrowLeft:'previousElementSibling',ArrowRight:'nextElementSibling'}[e.key],n=d&&document.activeElement[d];if(n){e.preventDefault();n.focus()}});
wall.addEventListener('cancel',e=>{if(wallBusy)e.preventDefault()});
