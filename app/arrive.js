'use strict';
// How the front page makes its entrance: a curtain that opens on the room, and things that rise when you reach them. Nothing here runs on every frame
const OUT='cubic-bezier(.16,1,.3,1)',BOUNCE=getComputedStyle(ROOT).getPropertyValue('--spring').trim()||OUT;
const riseUp=(e,delay=0)=>e.animate([{opacity:0,translate:'0 64px'},{opacity:1,translate:'0 0'}],{duration:950,delay,easing:OUT,fill:'backwards'});
// Big words come up from behind an invisible floor
const riseWords=(e,delay=0)=>e.animate([{clipPath:'inset(-10% -4% 104% -4%)',translate:'0 85%'},{clipPath:'inset(-10% -4% -22% -4%)',translate:'0 0'}],{duration:1150,delay,easing:OUT,fill:'backwards'});

/* ---------- the curtain ---------- */
// It covers the moment in which the room is painted. app.css opens it after five seconds even if nothing here works
if(ROOT.classList.contains('curtained')){const began=performance.now();let up=false;
  const open=()=>{if(up)return;up=true;ROOT.classList.add('up');
    riseWords($('.hello h1'),420);riseUp($('.hello p'),620);if(!$('.ticket').hidden)riseUp($('.ticket'),1000);$('.try').animate([{transform:'translateY(170%)'},{transform:'none'}],{duration:1100,delay:640,easing:BOUNCE,fill:'backwards'});
    [...$('.h-top').children].forEach((e,i)=>e.animate([{translate:'0 -90px'},{translate:'0 0'}],{duration:900,delay:560+i*90,easing:BOUNCE,fill:'backwards'}));
    // the screen flickers on, like a lamp
    if(view==='home')stage.animate([{opacity:0},{opacity:0,offset:.3},{opacity:.8,offset:.36},{opacity:.15,offset:.5},{opacity:1,offset:.62},{opacity:.6,offset:.72},{opacity:1}],{duration:900,delay:250,fill:'backwards'});
    setTimeout(()=>{ROOT.classList.remove('curtained','up');$('#curtain').remove()},1700)};
  const ready=()=>{const t=performance.now()-began;if(up)return;if(view!=='home'||t>3900||t>650&&shown&&(!room||$('#room').classList.contains('on')))open();else setTimeout(ready,60)};ready();
  for(const n of['pointerdown','wheel','keydown'])addEventListener(n,open,{once:true,passive:true})}
else $('#curtain').remove();

/* ---------- arriving further down ---------- */
if(!CALM){const words=$$('#home section h2,.h-foot h2'),rest1=$$('.all .choose>:is(.big,.see,.groups),.over .big,.kindrow,.told>.big,.files li,.told>.btn,.faq details,.faq-pic,.h-foot .wrap>:not(h2)'+(slowNow?',.screen':'')),huge=$('.huge');
  const seen=new IntersectionObserver(es=>{let i=0;for(const{isIntersecting:on,target:e}of es)if(on){seen.unobserve(e);e.classList.remove('wait');if(e===huge){riseWords($('span',e));$$('.ontop img',e).forEach((im,j)=>im.animate([{transform:'translateY(-70vh) rotate(-30deg)',opacity:0},{opacity:1,offset:.1},{transform:'none',opacity:1}],{duration:1300,delay:350+j*110,easing:BOUNCE,fill:'backwards'}))}
    else(words.includes(e)?riseWords:riseUp)(e,75*i++)}},{rootMargin:'0px 0px -9% 0px'});
  for(const e of[...words,...rest1,huge]){e.classList.add('wait');seen.observe(e)}}

/* ---------- buttons ---------- */
// The color of a button spreads from the spot where the pointer comes in
document.addEventListener('pointerover',e=>{const b=e.target.closest?.('.pour');if(!b||b.contains(e.relatedTarget))return;const r=b.getBoundingClientRect();b.style.setProperty('--mx',e.clientX-r.left+'px');b.style.setProperty('--my',e.clientY-r.top+'px')},{passive:true});
