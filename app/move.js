'use strict';
// Moving, resizing and turning things on the page, and adding new ones.
// `held` is what is selected: {sec, key} for something the design came with, {sec, add} for something you added.
let held=null,grab=null,dropped=false;
const PLACE={x:'--ax',y:'--ay',z:'--az',r:'--ar',px:'--qx',py:'--qy',pz:'--qz'};
const onPhone=()=>PG.innerWidth<=760,secOf=(s,id)=>s.sections.find(x=>x.id===id);
function movable(t){const ad=t?.closest?.('[data-add]');if(ad)return{sec:ad.closest('[data-id]').dataset.id,add:ad.dataset.add};
  const e=t?.closest?.('[data-t],[data-pic]');if(!e||e.closest('.nav,.gal,.ticker,summary'))return null;const[sec,...p]=(e.dataset.pic||e.dataset.t).split('.');return sec==='site'?null:{sec,key:p.join('.')}}
const nodeOf=h=>h&&PG?PG.document.querySelector(h.add?`[data-add="${h.add}"]`:`[data-t="${h.sec}.${h.key}"],[data-pic="${h.sec}.${h.key}"]`):null;
const spotOf=(s,h)=>{const x=secOf(s,h.sec);return h.add?x?.add?.find(a=>a.id===h.add):x?.at?.[h.key]};
const sameThing=(a,b)=>!!a&&!!b&&a.sec===b.sec&&a.key===b.key&&a.add===b.add;
function getSpot(h){const o=spotOf(site,h)||{},d=h.add?{x:o.x,y:o.y,z:o.z??1}:{x:0,y:0,z:1};if(h.add&&onPhone()&&o.px===undefined){const e=nodeOf(h),r=e?.getBoundingClientRect(),q=e?.closest('.sec').getBoundingClientRect();if(r){d.x=(r.left+r.width/2-q.left)/q.width*100;d.y=(r.top+r.height/2-q.top)/q.height*100}}
  return onPhone()?{x:o.px??d.x,y:o.py??d.y,z:o.pz??d.z,r:o.r||0}:{x:o.x??0,y:o.y??0,z:o.z??1,r:o.r||0}}
// Shows a place right away, without rebuilding the page
function setLive(h,v){const e=nodeOf(h);if(!e)return;if(!h.add&&!e.hasAttribute('data-m')){e.setAttribute('data-m','');for(const k of['x','y','px','py'])e.style.setProperty(PLACE[k],0);for(const k of['z','pz'])e.style.setProperty(PLACE[k],1)}
  const p=onPhone()?'p':'';for(const k of['x','y','z'])e.style.setProperty(PLACE[p+k],v[k]);if(h.add)e.style.setProperty(PLACE.r,v.r)}
function setSpot(s,h,v){const x=secOf(s,h.sec),p=onPhone()?'p':'',n=a=>Math.round(a*100)/100;let o=spotOf(s,h);if(!o){if(h.add||!x)return;o=(x.at||={})[h.key]={}}for(const k of['x','y','z'])o[p+k]=n(v[k]);if(h.add)o.r=Math.round(v.r)}
function keepSpot(h,v){setLive(h,v);const busyNow=running||again;change(s=>setSpot(s,h,v),{quiet:true});if(busyNow)sync();else shown=clone(site)}
let holdRun=0;function hold(h){const was=held;held=h&&nodeOf(h)?h:null;const b=$('.hold');b.dataset.for='';const n=++holdRun;if(held)requestAnimationFrame(()=>drawHold(n));else b.hidden=true;if(!sameThing(was,held)&&!(!was&&!held)&&view==='build')refresh(openNow==='own')}
const unplace=(x,key)=>{const o=x.at[key];for(const k of Object.keys(PLACE))delete o[k];if(!Object.keys(o).length)delete x.at[key];if(!Object.keys(x.at).length)delete x.at};

/* ---------- the frame around the selected thing ---------- */
const shapeOf=h=>{const e=nodeOf(h);if(!e)return null;const im=!h.add&&e.matches('.pic:not(.tile,.photo)')&&e.querySelector('.im');return(im&&im.offsetWidth?im:e).getBoundingClientRect()};
function drawHold(n){if(n!==holdRun)return;const b=$('.hold');if(!held||view!=='build'||mode!=='edit'){b.hidden=true;return}requestAnimationFrame(()=>drawHold(n));
  const r=shapeOf(held);if(!r){b.hidden=true;return}b.hidden=false;const x=r.left*scale-6,y=r.top*scale-6,w=r.width*scale+12,h=r.height*scale+12;b.style.transform=`translate(${x}px,${y}px)`;b.style.width=w+'px';b.style.height=h+'px';
  const o=spotOf(site,held),key=JSON.stringify([held,isMoved(o),secOf(site,held.sec)?.add?.length]);if(b.dataset.for!==key){b.dataset.for=key;$('[data-h=turn]',b).hidden=!held.add;$('[data-h=size]',b).hidden=!!nodeOf(held)?.matches('.lines');
    $('.hold-bar',b).innerHTML='<button type="button" data-k="own">Color and animation</button>'+(held.add?`<button type="button" data-k="copy">Copy</button>${secOf(site,held.sec).add.length>1?'<button type="button" data-k="front">Bring to front</button>':''}<button type="button" data-k="off">Remove</button>`:isMoved(o)?'<button type="button" data-k="back">Put it back</button>':'')}
  const bar=$('.hold-bar',b),bw=bar.offsetWidth,under=y+h+58<stage.clientHeight;bar.style.left=Math.max(8-x,Math.min(stage.clientWidth-8-x-bw,w/2-bw/2))+'px';bar.style.top=(under?h+14:Math.max(8-y,-58))+'px'}
$('.hold').addEventListener('pointerdown',e=>{const k=e.target.closest('[data-h]')?.dataset.h;if(!k||e.button)return;e.preventDefault();stopEdit();const h=held,g=e.target.closest('[data-h]'),v=getSpot(h),r=shapeOf(h),b=stage.getBoundingClientRect(),words=!h.add&&!nodeOf(h).matches('.pic');
  // things you added grow from their middle, words that came with the design grow from their corner
  const cx=b.left+(words?r.left:r.left+r.width/2)*scale,cy=b.top+(words?r.top:r.top+r.height/2)*scale,far=p=>Math.max(8,Math.hypot(p.clientX-cx,p.clientY-cy)),ang=p=>Math.atan2(p.clientY-cy,p.clientX-cx)*57.2958,d0=far(e),a0=ang(e),z0=v.z,r0=v.r;g.setPointerCapture(e.pointerId);
  const move=p=>{if(k==='size')v.z=Math.min(4,Math.max(.3,z0*far(p)/d0));else{let t=((r0+ang(p)-a0+540)%360+360)%360-180;for(const s of[-180,-90,-45,0,45,90,180])if(Math.abs(t-s)<4)t=s;v.r=t}setLive(h,v)};
  const end=()=>{g.removeEventListener('pointermove',move);keepSpot(h,v)};g.addEventListener('pointermove',move);g.addEventListener('lostpointercapture',end,{once:true})});
$('.hold').addEventListener('click',e=>{const k=e.target.closest('[data-k]')?.dataset.k,h=held;if(!k||!h)return;stopEdit();
  if(k==='back')change(s=>unplace(secOf(s,h.sec),h.key));if(k==='own')openPart('own');
  if(k==='off')removeThing(h);
  if(k==='front'){change(s=>{const A=secOf(s,h.sec).add,i=A.findIndex(a=>a.id===h.add);A.push(A.splice(i,1)[0])});picked=pathOfThing(h);refresh()}
  if(k==='copy'){const id=newId();change(s=>{const A=secOf(s,h.sec).add,o=clone(A.find(a=>a.id===h.add));o.id=id;for(const q of['x','px'])if(o[q]!==undefined)o[q]=Math.min(96,o[q]+4);for(const q of['y','py'])if(o[q]!==undefined)o[q]=Math.min(96,o[q]+4);A.push(o)});arrive({sec:h.sec,add:id})}});
function removeThing(h){hold(null);picked=null;change(s=>{const x=secOf(s,h.sec);x.add=x.add.filter(a=>a.id!==h.add);if(!x.add.length)delete x.add});say('Removed. Undo brings it back.')}
const pathOfThing=h=>{const i=secOf(site,h.sec)?.add?.findIndex(a=>a.id===h.add),a=secOf(site,h.sec)?.add?.[i];return a?`${h.sec}.add.${i}.${a.kind}`:null};

/* ---------- dragging on the page ---------- */
function moves(d){
  d.addEventListener('pointerdown',e=>{if(mode!=='edit'||view!=='build'||e.button||editing?.el.contains(e.target))return;const h=movable(e.target);if(!h||e.target.closest('.arrows'))return;
    // on touch screens, a finger scrolls the page until something is selected
    if(e.pointerType==='touch'&&!sameThing(h,held))return;const el=nodeOf(h),r=shapeOf(h);grab={h,v:getSpot(h),x:e.clientX,y:e.clientY,sy:PG.scrollY,r,s:el.closest('.sec').getBoundingClientRect(),k:h.add?1:el.parentElement.getBoundingClientRect().width/el.parentElement.offsetWidth||1,on:false}},true);
  d.addEventListener('mousedown',e=>{if(grab){e.preventDefault();PG.focus()}},true);d.addEventListener('dragstart',e=>e.preventDefault());
  d.addEventListener('touchmove',e=>{if(grab)e.preventDefault()},{passive:false,capture:true});
  PG.addEventListener('pointermove',e=>{const g=grab;if(!g||!e.isTrusted)return;let dx=e.clientX-g.x,dy=e.clientY-g.y+PG.scrollY-g.sy;if(!g.on){if(Math.hypot(dx,dy)<6)return;g.on=true;hold(g.h);mark(null);d.documentElement.classList.add('dragging')}
    e.stopImmediatePropagation();const cx=g.r.left+g.r.width/2,cy=g.r.top+g.r.height/2,mid=g.s.left+g.s.width/2,snap=!e.altKey&&Math.abs(cx+dx-mid)<8;if(snap)dx=mid-cx;$('.midline').hidden=!snap;$('.midline').style.left=mid*scale+'px';
    if(!g.h.add){dx=Math.min(g.s.right-cx,Math.max(g.s.left-cx,dx));dy=Math.min(g.s.bottom-cy,Math.max(g.s.top-cy,dy))}
    const W=g.h.add?g.s.width:PG.innerWidth*g.k,H=g.h.add?g.s.height:PG.innerWidth*g.k;g.now={...g.v,x:g.v.x+dx/W*100,y:g.v.y+dy/H*100};if(g.h.add)g.now.x=Math.min(100,Math.max(0,g.now.x));setLive(g.h,g.now)},{capture:true});
  const stop=()=>{const g=grab;grab=null;if(!g?.on)return;d.documentElement.classList.remove('dragging');$('.midline').hidden=true;if(!g.now)return;const e=nodeOf(g.h),r=e?.getBoundingClientRect();
    if(g.h.add&&r){const to=secAt(r.top+r.height/2);if(to&&to.dataset.id!==g.h.sec){const q=to.getBoundingClientRect(),v={...g.now,y:Math.min(100,Math.max(0,(r.top+r.height/2-q.top)/q.height*100))},id=to.dataset.id;
        change(s=>{const x=secOf(s,g.h.sec),o=x.add.splice(x.add.findIndex(a=>a.id===g.h.add),1)[0];if(!x.add.length)delete x.add;if(onPhone()){o.x=v.x;o.y=v.y}else{delete o.px;delete o.py}(secOf(s,id).add||=[]).push(o);setSpot(s,{sec:id,add:o.id},v)});held={sec:id,add:g.h.add};picked=pathOfThing(held);refresh();return}
      g.now.y=Math.min(100,Math.max(0,g.now.y))}
    keepSpot(g.h,g.now)};
  PG.addEventListener('pointerup',stop,true);PG.addEventListener('pointercancel',stop,true);PG.addEventListener('blur',stop)}
// The section under a height on the page. With sections that slide over each other, the top one counts.
function secAt(y){const A=[...PG.document.querySelectorAll('main>.sec')];return A.filter(s=>{const r=s.getBoundingClientRect();return r.top<=y&&r.bottom>y}).at(-1)||(y<0?A[0]:A.at(-1))}
function moveKeys(e){if(!held||e.target.closest?.('button')&&e.view===window)return false;if(e.key==='Escape'){hold(null);return true}
  const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(d&&!e.ctrlKey&&!e.metaKey){const n=e.shiftKey?3:.5,v=getSpot(held);v.x+=d[0]*n;v.y+=d[1]*n;if(held.add){v.x=Math.min(100,Math.max(0,v.x));v.y=Math.min(100,Math.max(0,v.y))}keepSpot(held,v);return true}
  if((e.key==='Delete'||e.key==='Backspace')&&held.add){removeThing(held);return true}return false}

/* ---------- a color and an animation for one thing ---------- */
const kindOf=h=>h.add?spotOf(site,h)?.kind:/pic/.test(h.key)?'pic':h.key==='button'?'button':'words',picPath=h=>h.add?pathOfThing(h):h.sec+'.'+h.key;
// While something is being carried to another section it is nowhere for a moment
const heldNow=()=>held&&nodeOf(held)&&(!held.add||spotOf(site,held))?held:null;
const nameOf=h=>{const k=kindOf(h);if(k==='shape')return SHAPES[spotOf(site,h).shape][0];if(k==='video')return spotOf(site,h).video.startsWith('yt:')?'YouTube video':'Vimeo video';const v=read(k==='pic'||h.add?picPath(h):h.sec+'.'+h.key);return k==='pic'?isClip(v)?v.endsWith('.gif')?'Your GIF':'Your video':isMine(v)?'Your photo':PICTURES[v.split('/')[0]]:k==='button'?'Button: '+v:v};
function setLook(h,k,v){stopEdit();change(s=>{const x=secOf(s,h.sec);let o=spotOf(s,h);if(!o){if(h.add||!x||!v)return;o=(x.at||={})[h.key]={}}if(v)o[k]=v;else delete o[k];if(!h.add&&!Object.keys(o).length)unplace(x,h.key)})}
async function playMove(h){await settled();const e=nodeOf(h);if(!e)return;e.classList.remove('seen','done','go');e.getBoundingClientRect();e.classList.add('seen','go')}
function ownPart(){const h=heldNow();if(!h)return'<p class="sub">Click a picture, some words or a button on your page. Then you can give it its own color and its own animation.</p>';
  const k=kindOf(h),o=spotOf(site,h)||{};let c='';
  if(k==='pic'){const v=read(picPath(h)),[id,t=0,set='']=v.split('/');c=isMine(v)?`<p class="sub">${isClip(v)?'It':'Your photo'} keeps its own colors.${v[5]==='s'&&isClip(v)?' Visitors can turn the sound on with the small button.':''}</p>`:`<p class="sub">Colors</p><div class="thumbs turns">${[0,1,2,3].map(n=>button('',`data-ov="${id}/${n}${set?'/'+set:''}" aria-label="Way ${n+1} to color it"`,+t===n,'')).join('')}</div><div class="chips">${button('','data-ov="'+id+(+t?'/'+t:'')+'"',!set,'Same colors as the site')}</div><p class="sub">Or its own color set</p><div class="tiny">${Object.values(COLOR_FAMS).flat().map(s=>{const q=setOf(s);return button('',`data-ov="${id}/${+t}/${s}" title="${COLORS[s][0]}" aria-label="${COLORS[s][0]}" style="background:linear-gradient(90deg,${q.a} 50%,${q.b} 0 76%,${q.c} 0)"`,set===s,'')}).join('')}</div>`}
  else if(k==='video')c='<p class="sub">It plays when somebody presses it.</p>';else{const now=o.color||(k==='shape'?'accent':'');c=`<p class="sub">Color</p><div class="chips">${k==='shape'?'':button('','data-oc=""',!now,'Same as the site')}${Object.keys(SHAPE_COLORS).map(q=>button('dot',`data-oc="${q}" style="--d:var(--${{accent:'main',soft:'soft',band:'band',ink:'text'}[q]})"`,now===q,SHAPE_COLORS[q][0])).join('')}</div><label class="own"><input type="color" data-ohex value="${HEX.test(now)?now:'#ff5a36'}" aria-label="Any color for this"><span>${HEX.test(now)?'Its own color':'Or any color you like'}</span></label>`}
  return`<p class="which">${esc(nameOf(h))}</p>${c}<p class="sub">Animation</p><div class="chips">${button('','data-om=""',!o.move,'None')}</div>${Object.entries(WHEN).map(([w,n])=>`<p class="sub small">${n}</p><div class="chips">${Object.keys(MOVES).filter(m=>MOVES[m][1]===w).map(m=>button('',`data-om="${m}"`,o.move===m,MOVES[m][0])).join('')}</div>`).join('')}`}
function fillTurns(box){for(const b of $$('.turns [data-ov]',box))paintOf(b.dataset.ov,setFor(site),'s').then(({url})=>{if(b.isConnected)b.innerHTML=`<img alt="" src="${url}">`},()=>{})}
$('.parts').addEventListener('click',e=>{const b=e.target.closest('button'),d=b?.dataset,h=held;if(!d||!h)return;if('ov'in d){stopEdit();const t=picPath(h);change(s=>write(s,t,d.ov))}if('oc'in d)setLook(h,'color',d.oc);if('om'in d){setLook(h,'move',d.om);if(d.om)playMove(h)}});
let hueT;$('.parts').addEventListener('input',e=>{if(!('ohex'in e.target.dataset))return;const v=e.target.value,h=held;clearTimeout(hueT);hueT=setTimeout(()=>{if(h)setLook(h,'color',v)},140)});

/* ---------- adding something new ---------- */
let addN=0;function addThing(kind,extra,at,own){stopEdit();const n=addN++%5,x=at?at[0]:PG.innerWidth*(.5+.05*(n-2)),y=at?at[1]:PG.innerHeight*(.4+.05*n),sec=secAt(y),r=sec.getBoundingClientRect(),id=newId(),part=v=>Math.round(Math.min(97,Math.max(3,v))*100)/100;
  change(s=>{if(own)s.own[own[0]]=own[1];(secOf(s,sec.dataset.id).add||=[]).push({id,kind,...clone(ADDS[kind][1]),...extra,x:part((x-r.left)/r.width*100),y:part((y-r.top)/r.height*100),z:extra?.z||1,r:0})});arrive({sec:sec.dataset.id,add:id})}
async function arrive(h){picked=pathOfThing(h);await settled();hold(h);const e=nodeOf(h);if(e&&!CALM)e.animate([{scale:.3,opacity:0},{scale:1,opacity:1}],{duration:650,easing:'linear(0,.141 4.4%,.723 12.9%,1.017 18%,1.159 26.4%,1.066 40.5%,.988 53.2%,1)'});refresh()}
function addPart(){const at=picked&&/\.shape$/.test(picked)?read(picked):'';
  return(at?`<p class="sub">Color of this shape</p><div class="chips">${Object.keys(SHAPE_COLORS).map(c=>button('dot',`data-paint="${c}" style="--d:var(--${{accent:'main',soft:'soft',band:'band',ink:'text'}[c]})"`,(read(picked.replace(/shape$/,'color'))||'accent')===c,SHAPE_COLORS[c][0])).join('')}</div>`:'')
  +`<p class="sub">Click one, or drag it onto your page</p><div class="news">${['button','title','text'].map(k=>button('new new-'+k,`data-new="${k}"`,null,`<span>${ADDS[k][0]}</span>`)).join('')}${button('new','data-photo="photo"',null,'<span>Your own photo</span>')}${button('new wide','data-photo="film"',null,'<span>Your own video or GIF</span>')}</div>${linkHTML()}
  <p class="sub">Shapes</p><div class="thumbs shapes">${Object.keys(SHAPES).map(k=>button('',`data-new="shape" data-v="${k}" title="${SHAPES[k][0]}" aria-label="${SHAPES[k][0]}"`,null,`<svg viewBox="0 0 100 100" aria-hidden="true">${SHAPES[k][1]}</svg>`)).join('')}</div>
  <p class="sub">Objects</p><div class="thumbs">${Object.keys(PICTURES).map(k=>button('',`data-new="pic" data-v="${k}" data-show="${k}" title="${PICTURES[k]}" aria-label="${PICTURES[k]}"`,null,'')).join('')}</div>`}
const newFrom=b=>[b.dataset.new,b.dataset.v?{[b.dataset.new]:b.dataset.v}:{}];
// Dragging from the list onto the page. Touch keeps scrolling the list, so there a tap adds.
$('.parts').addEventListener('pointerdown',e=>{dropped=false;const b=e.target.closest('[data-new]');if(!b||e.button||e.pointerType==='touch')return;let ghost=null;const x0=e.clientX,y0=e.clientY,r=b.getBoundingClientRect();
  const move=p=>{if(!ghost){if(Math.hypot(p.clientX-x0,p.clientY-y0)<7)return;b.setPointerCapture(p.pointerId);ghost=b.cloneNode(true);ghost.className+=' carried';ghost.style.cssText=`width:${r.width}px;height:${r.height}px`;document.body.append(ghost)}ghost.style.transform=`translate(${p.clientX-r.width/2}px,${p.clientY-r.height/2}px) rotate(-4deg)`};
  const end=p=>{removeEventListener('pointermove',move);removeEventListener('pointerup',end);removeEventListener('pointercancel',end);if(!ghost)return;ghost.remove();dropped=true;setTimeout(()=>dropped=false,0);const s=stage.getBoundingClientRect();if(p.type==='pointerup'&&p.clientX>s.left&&p.clientX<s.right&&p.clientY>s.top&&p.clientY<s.bottom)addThing(...newFrom(b),[(p.clientX-s.left)/scale,(p.clientY-s.top)/scale])};
  addEventListener('pointermove',move);addEventListener('pointerup',end);addEventListener('pointercancel',end)});
$('.parts').addEventListener('dragstart',e=>e.preventDefault());
