// Throwaway sample page (a made-up umbrella shop) that all three looks dress up.
// The real builder will render the visitor's own page instead.
'use strict';
const SETS={
  Colors:[
    ['Storm',{bg:'#1b2a38',ink:'#f3eedf',a:'#f6c035',b:'#efe8d6',on:'#1b2a38',c:'#35607a',con:'#f3eedf'}],
    ['Lychee',{bg:'#f8d5d2',ink:'#3a0b1b',a:'#c4193a',b:'#fff5f1',on:'#fff5f1',c:'#2c7153',con:'#fff5f1'}],
    ['Paddy',{bg:'#dce8be',ink:'#15301d',a:'#2e6e3c',b:'#f4f7e6',on:'#f4f7e6',c:'#f08b2b',con:'#15301d'}],
    ['Ink',{bg:'#f5f5f2',ink:'#121212',a:'#121212',b:'#dcdcd6',on:'#f5f5f2',c:'#3b55f6',con:'#ffffff'}],
    ['Mango',{bg:'#ffb52b',ink:'#2b1500',a:'#c93a20',b:'#fff1cf',on:'#fff7e6',c:'#0c6a4e',con:'#fff1cf'}],
    ['Reef',{bg:'#0b5f66',ink:'#e9fff6',a:'#ff7f62',b:'#ffe9dc',on:'#2a0f08',c:'#083f47',con:'#e9fff6'}]],
  Type:[['Bold','Bricolage Grotesque',800,'-.04em','Bricolage Grotesque'],['Soft','Caprasimo',400,'-.02em','Figtree'],['Loud','Anton',400,'-.005em','Archivo'],['Quiet','Newsreader',500,'-.035em','Newsreader']],
  Headline:[['Rise'],['Decode'],['Elastic'],['Flip']],
  Picture:[['Open'],['Spin'],['X-ray']],
  Background:[['Plain'],['Rain'],['Liquid']],
  Button:[['Squash'],['Fill'],['Sweep']]};
const SLOTS=Object.keys(SETS);
document.head.insertAdjacentHTML('beforeend','<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anton&family=Archivo:wdth,wght@62..125,400..900&family=Bricolage+Grotesque:opsz,wght@12..96,300..800&family=Caprasimo&family=Figtree:wght@400;600&family=Newsreader:opsz,wght@6..72,400..700&display=block">');

addEventListener('load',()=>SETS.Type.forEach(t=>document.fonts.load(`${t[2]} 20px '${t[1]}'`)));
const at=(deg,r)=>{deg*=Math.PI/180;return[Math.cos(deg)*r,Math.sin(deg)*r]},xy=p=>p.map(n=>n.toFixed(1)).join(' '),mid=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2];
// An umbrella seen from above: eight panels, one side of each shaded so the ribs stand up
function umbrella(){let top='',wire='';
  for(let i=0;i<8;i++){const p=at(i*45-112.5,100),q=at(i*45-67.5,100),c=at(i*45-90,82),m=mid(mid(p,c),mid(c,q));
    top+=`<path d="M0 0L${xy(p)}Q${xy(c)} ${xy(q)}Z" fill="var(--${i%2?'b':'a'})"/><path d="M0 0L${xy(m)}Q${xy(mid(c,q))} ${xy(q)}Z" opacity=".13"/><path d="M0 0L${xy(p)}" stroke="#fff" stroke-opacity=".28" stroke-width=".8"/>`;
    wire+=`<path d="M0 0L${xy(p)}M${xy(p)}Q${xy(c)} ${xy(q)}M${xy(at(i*45-112.5,52))}L${xy(at(i*45-67.5,52))}M${xy(at(i*45-112.5,52))}L${xy(at(i*45-90,16))}L${xy(at(i*45-67.5,52))}"/><circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="2.4" fill="var(--a)" stroke="none"/>`}
  return`<svg class="top" viewBox="-104 -104 208 208" aria-hidden="true">${top}<circle r="7" fill="var(--ink)"/><circle r="2.6" cx="-1.6" cy="-1.8" fill="var(--bg)" opacity=".7"/></svg>
  <svg class="xray" viewBox="-104 -104 208 208" aria-hidden="true"><circle r="104" fill="var(--ink)"/><g fill="none" stroke="var(--bg)" stroke-width="1.3">${wire}<circle r="16"/><circle r="5"/></g></svg>`}

const PAGE_CSS=`
:host{display:block;position:relative;container-type:size;overflow:hidden}
*{box-sizing:border-box;margin:0}
.page{position:absolute;inset:0;display:grid;grid-template-rows:auto 1fr auto;background:var(--bg);color:var(--ink);font-family:var(--text);overflow:hidden;filter:saturate(var(--sat,1))}
canvas,.blobs{position:absolute;inset:0;width:100%;height:100%;opacity:0;transition:opacity .4s}
[data-back="1"] canvas,[data-back="2"] .blobs{opacity:var(--back,1)}
.blobs i{position:absolute;width:62cqw;aspect-ratio:1;border-radius:50%;filter:blur(7cqw);opacity:.62;animation:drift 13s ease-in-out infinite alternate}
.blobs i:nth-child(1){background:var(--a);right:-14cqw;top:-22cqw}.blobs i:nth-child(2){background:var(--c);right:12cqw;bottom:-34cqw;animation-delay:-5s;animation-duration:17s}.blobs i:nth-child(3){background:var(--b);right:-26cqw;bottom:-18cqw;opacity:.4;animation-delay:-9s}
@keyframes drift{to{transform:translate(-13cqw,9cqw) scale(1.18)}}
header,.strip{position:relative;display:flex;justify-content:space-between;align-items:baseline;gap:3cqw;padding:3cqh 4.5cqw;font-size:clamp(12px,1.35cqw,20px)}
header b{font:var(--hw) 1.55em/1 var(--head);letter-spacing:-.02em}header span{display:flex;gap:2.4cqw}
.hero{position:relative;display:grid;grid-template-columns:1.12fr 1fr;align-items:center;gap:2cqw;padding:0 4.5cqw;min-height:0}
h1{font:var(--hw) min(7.3cqw,15.5cqh)/.97 var(--head);letter-spacing:var(--track);text-wrap:balance;perspective:900px;scale:var(--size,1);transform-origin:0 100%}
h1 .w{display:inline-block;white-space:nowrap}h1 i{display:inline-block;font-style:normal;transform-origin:50% 0;will-change:transform}h1.rise .w{overflow:clip;overflow-clip-margin:.04em;padding-bottom:.2em;margin-bottom:-.2em}
p{font-size:clamp(13px,1.5cqw,22px);line-height:1.42;max-width:35ch;margin:1.25em 0 1.5em;text-wrap:pretty}
.pic{height:100%;display:grid;place-items:center;min-height:0;container-type:size}.um{position:relative;width:min(92cqw,86cqh);aspect-ratio:1;filter:drop-shadow(0 2.6cqh 2cqh rgb(0 0 0/.24));touch-action:pan-y}
.um svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}.xray{clip-path:circle(var(--r,0%) at var(--x,50%) var(--y,50%))}
.btn{appearance:none;border:0;position:relative;overflow:hidden;cursor:pointer;padding:1.05em 1.6em;border-radius:9em;background:var(--a);color:var(--on);font:600 clamp(13px,1.45cqw,21px)/1 var(--text);scale:var(--btn,1);transform-origin:0 50%}
.btn:focus-visible{outline:3px solid var(--ink);outline-offset:3px}.btn span{position:relative}
[data-btn="0"] .btn{transition:transform .6s cubic-bezier(.3,2.2,.5,1)}[data-btn="0"] .btn:is(:hover,.show){transform:scale(1.09,.88)}[data-btn="0"] .btn:active{transform:scale(1.18,.74)}
[data-btn="1"] .btn{transition:color .35s}[data-btn="1"] .btn::before{content:"";position:absolute;inset:-1px;background:var(--c);transform:translateY(102%);transition:transform .45s cubic-bezier(.2,.8,.2,1)}[data-btn="1"] .btn:is(:hover,.show){color:var(--con)}[data-btn="1"] .btn:is(:hover,.show)::before{transform:none}
[data-btn="2"] .btn::before{content:"";position:absolute;inset:-30% auto -30% -45%;width:34%;background:linear-gradient(90deg,#fff0,#fffb,#fff0);transform:skewX(-20deg)}[data-btn="2"] .btn:is(:hover,.show)::before{left:115%;transition:left .75s cubic-bezier(.3,.1,.2,1)}
.strip{background:var(--c);color:var(--con);padding-block:2.3cqh;font-weight:600}
@container (max-width:620px){.hero{grid-template-columns:1fr;grid-template-rows:auto minmax(0,1fr);gap:1.4cqh;padding-inline:5cqw}h1{font-size:min(11.5cqw,8.2cqh)}p{margin:.7em 0 .8em;font-size:min(3.6cqw,2.9cqh)}.btn{font-size:min(3.5cqw,2.9cqh);padding:.9em 1.4em}header span,.strip span:nth-child(n+3){display:none}header,.strip{padding-inline:5cqw}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}`;

function Sample(host){
  const root=host.attachShadow({mode:'open'}),still=matchMedia('(prefers-reduced-motion:reduce)').matches,line='Rain sounds better from under here.';
  root.innerHTML=`<style>${PAGE_CSS}</style><div class="page"><div class="blobs"><i></i><i></i><i></i></div><canvas></canvas>
  <header><b>Monsoon</b><span><span>Umbrellas</span><span>Repairs</span><span>Shops</span></span></header>
  <div class="hero"><div class="words"><h1></h1><p>Umbrellas that hold their shape in a storm, and get mended free when they don’t.</p><button class="btn" type="button"><span>Find your umbrella</span></button></div><div class="pic"><div class="um">${umbrella()}</div></div></div>
  <div class="strip"><span>Free repairs, for life</span><span>Posted in two days</span><span>Old umbrellas welcome</span></div></div>`;
  const $=s=>root.querySelector(s),page=$('.page'),h1=$('h1'),um=$('.um'),top=$('.top'),btn=$('.btn'),cv=$('canvas'),ctx=cv.getContext('2d');
  const now={Colors:0,Type:0,Headline:0,Picture:0,Background:0,Button:0},lvl={Headline:1,Picture:1,Background:1};
  h1.setAttribute('aria-label',line);h1.innerHTML=line.split(' ').map(w=>`<span class="w" aria-hidden="true">${[...w].map(c=>`<i>${c}</i>`).join('')}</span>`).join(' ');
  const words=[...h1.querySelectorAll('.w')],letters=[...h1.querySelectorAll('i')],real=letters.map(l=>l.textContent);
  let anims=[],loop=0,spin=0,turn=0,ptr={x:-1e4,y:-1e4},wave=null,openAnim=null;

  const clearHead=()=>{anims.forEach(a=>a.cancel());anims=[];cancelAnimationFrame(loop);loop=0;h1.className='';letters.forEach((l,i)=>{l.textContent=real[i];l.style.cssText=''})};
  const go=(els,frames,gap,o)=>els.map((e,i)=>e.animate(frames,{fill:'both',...o,delay:i*gap}));
  const head=[
    ()=>{h1.className='rise';anims=words.flatMap((w,i)=>[...w.children].map(l=>l.animate([{transform:'translateY(115%)'},{transform:'none'}],{duration:720,delay:i*75,easing:'cubic-bezier(.16,1,.3,1)',fill:'both'})))},
    ()=>{letters.forEach(l=>{l.style.width=l.offsetWidth+'px';l.style.textAlign='center'});const t0=performance.now(),bag='aeionrstuvxz#%&/=+?*';let last=0;
      const f=t=>{const p=(t-t0-150)/1150*letters.length;if(t-last>45){last=t;letters.forEach((l,i)=>l.textContent=i<p?real[i]:bag[Math.random()*bag.length|0])}if(p<letters.length+2)loop=requestAnimationFrame(f);else letters.forEach((l,i)=>{l.textContent=real[i];l.style.cssText=''})};loop=requestAnimationFrame(f)},
    ()=>{const s=letters.map(()=>({v:0,p:0}));wave=performance.now();let last=wave;
      const f=t=>{const dt=Math.min(.032,(t-last)/1000);last=t;const box=h1.getBoundingClientRect();let x=ptr.x,y=ptr.y;if(wave){const k=(t-wave)/1100;if(k>1)wave=null;x=box.left+box.width*(k*1.3-.15);y=box.top+box.height*.5}
        letters.forEach((l,i)=>{const cx=box.left+l.offsetLeft+l.offsetWidth/2,cy=box.top+l.offsetTop+l.offsetHeight/2,R=box.width*.2,d=Math.hypot(x-cx,(y-cy)*(wave?.35:1)),to=d<R?(1-d/R)**1.5*.95:0;s[i].v+=((to-s[i].p)*260-s[i].v*15)*dt;s[i].p+=s[i].v*dt;l.style.transform=`scaleY(${(1+s[i].p).toFixed(3)})`});loop=requestAnimationFrame(f)};loop=requestAnimationFrame(f)},
    ()=>{anims=go(letters,[{transform:'rotateX(-105deg) translateY(.25em)',opacity:0},{opacity:1,offset:.35},{transform:'none',opacity:1}],26,{duration:760,easing:'cubic-bezier(.3,1.5,.5,1)'})}];
  const playHead=()=>{clearHead();if(!still)head[now.Headline]()};

  const drops=Array.from({length:110},()=>({x:Math.random(),y:Math.random(),z:.45+Math.random()*.75}));
  const size=()=>{const d=Math.min(devicePixelRatio,2);cv.width=page.clientWidth*d;cv.height=page.clientHeight*d};size();new ResizeObserver(size).observe(page);
  const placeUm=()=>{const k=lvl.Picture;top.style.transform=now.Picture===1?`rotate(${turn.toFixed(2)}deg)`:'';um.style.setProperty('--r',now.Picture===2?31*k+'%':'0%');um.style.scale=now.Picture===0?.1+.9*k:.4+.6*k;um.style.rotate=now.Picture===0?(1-k)*-170+'deg':'0deg'};
  let last=0;const tick=t=>{requestAnimationFrame(tick);const dt=Math.min(.04,(t-last)/1000);last=t;if(!cv.width)return;
    if(now.Background===1){const W=cv.width,H=cv.height;ctx.clearRect(0,0,W,H);ctx.strokeStyle=getComputedStyle(page).color;ctx.lineWidth=W/900+.4;for(const d of drops){if(!still){d.y+=d.z*dt*1.25;d.x-=d.z*dt*.1}if(d.y>1.05){d.y=-.08;d.x=Math.random()*1.12}ctx.globalAlpha=.1+d.z*.26;const l=H*.055*d.z;ctx.beginPath();ctx.moveTo(d.x*W,d.y*H);ctx.lineTo(d.x*W-l*.09,d.y*H+l);ctx.stroke()}}
    if(still)return;
    if(now.Picture===1){spin+=(26*lvl.Picture-spin)*dt*.9;turn+=spin*dt;placeUm()}
    if(now.Picture===2){const r=um.getBoundingClientRect(),x=(ptr.x-r.left)/r.width,y=(ptr.y-r.top)/r.height,on=x>-.1&&x<1.1&&y>-.1&&y<1.1,g=1-Math.exp(-dt*9);um._x=(um._x??.5)+((on?x:.5+Math.cos(t/900)*.24)-(um._x??.5))*g;um._y=(um._y??.5)+((on?y:.5+Math.sin(t/650)*.22)-(um._y??.5))*g;um.style.setProperty('--x',um._x*100+'%');um.style.setProperty('--y',um._y*100+'%')}};
  requestAnimationFrame(tick);
  page.addEventListener('pointermove',e=>{if(now.Picture===1&&ptr.x>-999){const r=um.getBoundingClientRect(),a=[ptr.x-r.left-r.width/2,ptr.y-r.top-r.height/2],b=[e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2];if(Math.hypot(...b)<r.width*.6)spin+=(a[0]*b[1]-a[1]*b[0])/r.width*1.6}ptr={x:e.clientX,y:e.clientY}});
  page.addEventListener('pointerleave',()=>ptr={x:-1e4,y:-1e4});

  const api={now,page,parts:{page,h1,p:$('p'),pic:um,btn},
    set(slot,i,quiet){now[slot]=i;const v=SETS[slot][i];
      if(slot==='Colors')for(const k in v[1])page.style.setProperty('--'+k,v[1][k]);
      if(slot==='Type'){page.style.setProperty('--head',`"${v[1]}",system-ui`);page.style.setProperty('--hw',v[2]);page.style.setProperty('--track',v[3]);page.style.setProperty('--text',`"${v[4]}",system-ui`);if(!quiet&&now.Headline!==2)playHead()}
      if(slot==='Headline'&&!quiet)playHead();
      if(slot==='Picture'){openAnim?.cancel();placeUm();if(i===0&&!quiet&&!still)openAnim=um.animate([{scale:.1,rotate:'-170deg'},{scale:1.07,rotate:'9deg',offset:.62},{scale:1,rotate:'0deg'}],{duration:950,easing:'cubic-bezier(.2,.7,.2,1)'});if(i===1)spin=quiet?0:720}
      if(slot==='Background')page.dataset.back=i;
      if(slot==='Button'){page.dataset.btn=i;if(!quiet){btn.classList.add('show');setTimeout(()=>btn.classList.remove('show'),800)}}},
    replay:playHead,
    // 0 to 1: how much of each choice is brought in (used by the Lights look)
    level(slot,v){if(slot==='Colors')page.style.setProperty('--sat',v);if(slot==='Type')page.style.setProperty('--size',.6+.4*v);if(slot==='Background'){lvl.Background=v;page.style.setProperty('--back',v)}if(slot==='Button')page.style.setProperty('--btn',v);
      if(slot==='Picture'){lvl.Picture=v;openAnim?.cancel();placeUm()}
      if(slot==='Headline'){lvl.Headline=v;cancelAnimationFrame(loop);if(now.Headline===1)letters.forEach((l,i)=>{l.textContent=i<v*letters.length?real[i]:'#%&/=+?*'[(i*7+(v*40|0))%8]});
        else if(now.Headline===2){letters.forEach((l,i)=>l.style.transform=`scaleY(${v<.01?0:1+Math.sin(i*.55+v*6)*.5*Math.sin(v*Math.PI)})`)}
        else{if(!anims.length)head[now.Headline]();anims.forEach(a=>{a.pause();a.currentTime=v*(720+(now.Headline?26*letters.length:75*words.length)+60)})}}}};
  SLOTS.forEach(s=>api.set(s,0,true));return api}

// Small pictures of each choice, shared by the looks
const thumb=(slot,i)=>{const v=SETS[slot][i],c=v[1],w=(k,x)=>`<span class="th" style="${k}">${x||''}</span>`,B="font:800 27px/1 'Bricolage Grotesque';letter-spacing:-.04em";
  if(slot==='Colors')return w(`background:linear-gradient(90deg,${c.bg} 48%,${c.a} 48% 70%,${c.c} 70% 86%,${c.ink} 86%)`);
  if(slot==='Type')return w(`font:${v[2]} 32px/1 '${v[1]}'`,'Aa');
  if(slot==='Headline')return w(B,['<i style="clip-path:inset(0 -9px 45% 0);translate:0 25%">Rain</i>','R%i#','Ra<i style="scale:1 1.65;transform-origin:0 0">i</i>n','R<i style="transform:rotateX(62deg)">a</i>i<i style="transform:rotateX(62deg)">n</i>'][i]);
  if(slot==='Picture')return w('--a:currentColor;--b:#8888;--ink:currentColor;--bg:#8888',`<span class="um" style="${['scale:.62;rotate:-40deg','rotate:20deg;outline:2px dashed;outline-offset:3px;border-radius:50%',''][i]}">${umbrella()}</span>`).replace('class="xray"',`class="xray" style="clip-path:${i===2?'inset(0 0 0 50%)':'circle(0)'}"`);
  if(slot==='Background')return w(['background:#8883','background:repeating-linear-gradient(96deg,#8883 0 9px,currentColor 9px 10.5px)','background:radial-gradient(circle at 20% 90%,currentColor,#0000 60%),radial-gradient(circle at 85% 0,#888,#0000 70%)'][i]);
  return w('',`<b style="width:62px;height:24px;border-radius:20px;background:currentColor;${['scale:1.12 .74','background:linear-gradient(0deg,currentColor 55%,#8888 55%)','background:linear-gradient(105deg,currentColor 38%,#8888 38% 60%,currentColor 60%)'][i]}"></b>`)};
document.head.insertAdjacentHTML('beforeend','<style>.th{display:grid;place-items:center;grid-auto-flow:column;width:100%;height:100%;overflow:hidden}.th i{display:inline-block;font-style:normal}.th .um{position:relative;width:44px;height:44px;display:block}.th .um svg{position:absolute;inset:0;width:100%;height:100%}@media(max-width:760px){#looks{left:auto!important;right:10px;translate:none!important}}</style>');

// The small switcher that sits on all three mockups
if(self===top)addEventListener('DOMContentLoaded',()=>document.body.insertAdjacentHTML('beforeend',`<nav id="looks" aria-label="Looks" style="position:fixed;z-index:99;top:12px;left:50%;translate:-50% 0;display:flex;gap:2px;padding:4px;background:#111;border-radius:99px;font:500 13px/1 system-ui">${['Cloth','Rail','Lights'].map(n=>{const on=location.pathname.endsWith(n.toLowerCase()+'.html');return`<a href="${n.toLowerCase()}.html" ${on?'aria-current="page"':''} style="padding:9px 14px;border-radius:99px;text-decoration:none;${on?'background:#fff;color:#111':'color:#fff'}">${n}</a>`}).join('')}</nav>`));
