'use strict';
// The two living sections near the end: a box that keeps packing your files, and a ring of objects that answers questions.
const springTo=(o,to,dt,stiff,damp)=>{for(let i=0;i<3;i++){o.v+=((to-o.x)*stiff-o.v*damp)*dt/3;o.x+=o.v*dt/3}return o.x};

/* ---------- the box ---------- */
const pack=$('.pack'),crate=$('.crate'),lids=$$('.crate>img'),lines=$$('.files li');
// Where the files hang in the air, and the line they sink behind. All in widths of the box picture.
const AIR=narrow()?[[.2,.16],[.2,-.14],[.5,-.14],[.5,.16],[.8,-.14],[.8,.16]]:[[.05,.33],[.17,.1],[.39,-.01],[.62,-.01],[.84,.1],[.96,.33]],RIM=.48,FILE=.24;
const parcels=$$('.file').map((e,i)=>({e,im:$('img',e),i,u:0,goal:1,wait:0,from:AIR[i],new:true,x:{x:0,v:0},y:{x:0,v:0},big:{x:1,v:0}}));
let lid=0,lidShown=-1,boxOn=false,boxFor=0,pointed=-1;const squash={x:0,v:0},lean={x:0,v:0};
function showLid(n){if(n===lidShown)return;lidShown=n;lids.forEach((e,i)=>e.classList.toggle('on',i===n));const shut=n===9;if(shut&&!crate.classList.contains('shut')&&!CALM){squash.v+=3;confetti()}crate.classList.toggle('shut',shut)}
function confetti(){for(let i=0;i<16;i++){const b=document.createElement('i'),a=-Math.PI*(.12+.76*i/15),d=.2+Math.random()*.24,w=pack.clientWidth,x=Math.cos(a)*d*w*1.35,y=Math.sin(a)*d*w;b.className='bit';b.style.background=`var(--${['soft','band','page','text'][i%4]})`;pack.append(b);b.animate([{transform:'translate(0,0) scale(.3)',opacity:1},{transform:`translate(${x}px,${y}px) rotate(${i*47}deg)`,opacity:1,offset:.45,easing:'ease-in'},{transform:`translate(${x*1.2}px,${y+w*.5}px) rotate(${i*120}deg)`,opacity:0}],{duration:1300+Math.random()*500,easing:'cubic-bezier(.1,.7,.3,1)'}).onfinish=()=>b.remove()}}
// Everything comes at once, each from its own edge of the section
function dump(){const r=pack.getBoundingClientRect(),s=$('.yours').getBoundingClientRect(),w=r.width,L=(s.left-r.left)/w-.3,R=(s.right-r.left)/w+.3,T=(s.top-r.top)/w-.3,B=(s.bottom-r.top)/w+.3;
  const edge=[[L,.3],[L*.55,T],[L*.7,B],[.75,T],[R,.25],[R,B]];parcels.forEach((f,i)=>{f.from=edge[i];f.new=true;f.u=0;f.goal=1;f.wait=i%3*.06});lid=0;boxFor=0;boxOn=true}
const everyone=goal=>{if(parcels.some(f=>f.new))return;boxFor=0;parcels.forEach((f,i)=>{f.goal=goal;f.wait=i*.05})};
function boxStep(t,dt){const w=pack.clientWidth,r=pack.getBoundingClientRect(),mx=mouseAt.x-r.left,my=mouseAt.y-r.top,busy=parcels.some(f=>f.goal<1||f.u<1);
  lid=Math.max(0,Math.min(9,lid+(busy?-34:22)*dt));showLid(Math.round(lid));boxFor+=dt;
  for(const f of parcels){if(f.wait>0)f.wait-=dt;else if(f.goal&&f.u<1){f.u=Math.min(1,f.u+dt/1.2);if(f.u===1){f.new=false;f.from=AIR[f.i];squash.v+=1.5}}else if(!f.goal&&f.u>0&&lid<3)f.u=Math.max(0,f.u-dt/1.05);
    lines[f.i].classList.toggle('in',f.u===1);f.e.style.visibility=f.u===1?'hidden':'inherit';if(f.u===1)continue;
    // out of the air, over the top, down into the box
    const e=f.u*f.u*(3-2*f.u),q=1-e,mid=.5+(f.i-2.5)*.05,[x0,y0]=f.from,x=q**3*x0+3*q*q*e*(x0+(mid-x0)*.3)+3*q*e*e*mid+e**3*mid,y=q**3*y0+3*q*q*e*(Math.min(y0,.2)-.12)+3*q*e*e*-.1+e**3*(RIM+FILE*.6);
    const hang=f.u<.04&&!f.new,cx=x*w+f.x.x-mx,cy=y*w+f.y.x-my,d=Math.hypot(cx,cy)||1,shy=hang?Math.max(0,1-d/(w*.24))*w*.11:0;springTo(f.x,cx/d*shy,dt,90,9);springTo(f.y,cy/d*shy,dt,90,9);springTo(f.big,hang&&pointed===f.i?1.35:1,dt,160,13);
    const size=f.big.x*(1-.24*e),bob=hang?Math.sin(t*1.5+f.i*1.7)*.012:0,low=y+FILE*size/2;f.e.classList.toggle('out',hang);
    f.e.style.transform=`translate(${((x-FILE/2)*w+f.x.x).toFixed(1)}px,${((y+bob-FILE/2)*w+f.y.x).toFixed(1)}px) scale(${size.toFixed(3)})`;f.im.style.transform=`rotate(${((f.i%2?1:-1)*(Math.sin(e*Math.PI)*85+(hang?Math.sin(t*1.1+f.i)*5:0))).toFixed(1)}deg)`;
    f.e.style.clipPath=f.u>.6&&low>RIM?`inset(-60% -60% ${(100*Math.min(1,(low-RIM)/(FILE*size))).toFixed(1)}%)`:''}
  // packed: it gets restless, then everything jumps out for a look around, then back in
  const packed=lidShown===9,aired=parcels.every(f=>!f.goal&&!f.u);if(pointed>=0||!packed&&!aired)boxFor=0;else if(packed){if(boxFor>5.5)everyone(0);else if(boxFor>2.4&&Math.floor(boxFor*1.25)!==Math.floor((boxFor-dt)*1.25))squash.v-=2.2}else if(boxFor>4.5)everyone(1);
  springTo(squash,0,dt,260,11);springTo(lean,Math.max(-1,Math.min(1,(mx-w/2)/w))*(mouseAt.x<0?0:1),dt,40,9);crate.style.transform=`perspective(1200px) translateY(${Math.min(0,squash.x*w*.22).toFixed(1)}px) rotateY(${(lean.x*7).toFixed(2)}deg) rotate(${(squash.x*7*Math.sin(t*23)).toFixed(2)}deg) scale(${(1+squash.x*.22).toFixed(4)},${(1-squash.x*.4).toFixed(4)})`}
if(CALM){showLid(9);lines.forEach(l=>l.classList.add('in'))}else{showLid(0);
  lines.forEach((l,i)=>{l.addEventListener('pointerenter',()=>{pointed=i;parcels[i].goal=0;parcels[i].wait=0});l.addEventListener('pointerleave',()=>{pointed=-1;if(!parcels.every(f=>!f.goal))parcels[i].goal=1})});
  crate.addEventListener('click',()=>everyone(parcels.some(f=>!f.goal)?1:0));
  // Starts when most of the box can be seen, and packs again whenever you come back
  new IntersectionObserver(([e])=>{if(e.intersectionRatio>.45&&!boxOn)dump();else if(!e.isIntersecting&&boxOn){boxOn=false;parcels.forEach(f=>{f.e.style.visibility='hidden';lines[f.i].classList.remove('in')});showLid(0)}},{threshold:[0,.46]}).observe(pack)}

/* ---------- questions: a ring of objects, the one that fits comes to the front ---------- */
const asks=$$('.faq details'),ringPic=$('.faq-pic'),ringArt=$$('.faq-pic img'),ringAt={x:0,v:0},ringHop={x:0,v:0},ringTilt={x:0,v:0};let ringTo=0,ringOn=false;
function ringStep(t,dt){const b=ringPic.getBoundingClientRect(),w=b.width,mx=(mouseAt.x-b.left)/w-.5;springTo(ringAt,ringTo,dt,38,8.5);springTo(ringHop,0,dt,190,9);springTo(ringTilt,mouseAt.x<0?0:Math.max(-.7,Math.min(.7,mx)),dt,30,8);
  ringArt.forEach((im,i)=>{const a=(i-ringAt.x)*Math.PI/3+(CALM?0:Math.sin(t*.55)*.09-ringTilt.x*.3),near=(Math.cos(a)+1)/2,x=Math.sin(a)*.4,y=.1*near-.2*(1-near)+(CALM?0:Math.sin(t*1.4+i*1.3)*.014)-ringHop.x*near**8*.3;im.style.transform=`translate(${(x*w).toFixed(1)}px,${(y*w).toFixed(1)}px) scale(${(.3+.7*near**3).toFixed(3)}) rotate(${((CALM?0:Math.sin(t*1.1+i)*3)+Math.sin(a)*12).toFixed(2)}deg)`;im.style.zIndex=Math.round(near*20)})}
function ask(i){const n=asks.length;ringTo+=((i-ringTo)%n+n*1.5)%n-n/2;ringPic.style.setProperty('--glow',`var(--${['soft','main','band'][i%3]})`);if(CALM){ringAt.x=ringTo;ringStep(0,0)}else ringHop.v+=3.4}
asks.forEach((d,i)=>d.addEventListener('toggle',()=>{if(d.open)ask(i)}));ringArt.forEach((im,i)=>im.addEventListener('click',()=>{asks[i].open=true}));
closeBy(ringPic,on=>{ringOn=on},'60px');ringStep(0,0);

/* ---------- one clock for both, asleep when neither can be seen ---------- */
let boxAt=0;function boxClock(now){requestAnimationFrame(boxClock);const dt=Math.min(.033,(now-boxAt)/1000)||.016;boxAt=now;if(view!=='home')return;if(boxOn)boxStep(now/1000,dt);if(ringOn)ringStep(now/1000,dt)}
if(!CALM)requestAnimationFrame(boxClock);
