'use strict';
// The living things in the room: butterflies, steam, and a ball to throw. The bulbs are in room.js.
const life=$('#life'),alive=()=>room&&room.visible&&room.ready&&view==='home';
// From a spot in the room's picture to a spot on the screen
const spotXY=(a,b)=>[(a-room.fit[2])/room.fit[0]*roomW,(b-room.fit[3])/room.fit[1]*innerHeight];
// Kept from the scroll event: reading scrollY on every frame makes the browser lay out the page
let pageAt=scrollY;addEventListener('scroll',()=>{pageAt=scrollY},{passive:true});
const mouseAt={x:-999,y:-999};addEventListener('pointermove',e=>{mouseAt.x=e.clientX;mouseAt.y=e.clientY},{passive:true});

/* ---------- butterflies ---------- */
const WING='<svg viewBox="0 0 40 60" aria-hidden="true"><path class="w1" d="M2 30C6 8 22-2 33 3s6 24-9 29C14 35 6 34 2 31z"/><path class="w2" d="M2 31c10-1 23 3 25 12s-8 16-15 11S3 40 2 32z"/><circle class="w3" cx="26" cy="13" r="4.5"/><circle class="w3" cx="17" cy="44" r="3"/></svg>';
const PERCH={'room-wide':[[.33,.238],[.52,.238],[.69,.238],[.857,.29],[.147,.3],[.83,.75],[.24,.545]],'room-tall':[[.36,.325],[.52,.325],[.66,.325]]};
const flies=CALM||!room?[]:[0,1,2].map(i=>{const e=document.createElement('div');e.className='fly fly'+i;e.innerHTML=`<i>${WING}</i><i>${WING}</i><b></b>`;life.append(e);return{e,i,x:-60,y:200+i*90,vx:0,vy:0,a:0,to:null,path:null,at:0,run:null,wait:0}});
// A flight is worked out once, then the browser plays it. Moving a butterfly from script on every frame made the browser rebuild the whole page each time, which was the lag on the front page
function fly(f){clearTimeout(f.wait);if(!alive()){f.wait=setTimeout(fly,900,f);return}
  const A=PERCH[room.name].filter(p=>flies.every(o=>o===f||o.to!==p)&&p!==f.to&&(([x,y])=>x>30&&x<ROOT.clientWidth-30&&y>70)(spotXY(...p)));f.to=A[Math.random()*A.length|0]||null;if(!f.to){f.wait=setTimeout(fly,2000,f);return}
  const[tx,ty0]=spotXY(...f.to),ty=ty0-6,dt=1/30,K=[],pose=()=>K.push([f.x,f.y,f.a]);pose();
  for(let t=0;t<9;t+=dt){const dx=tx-f.x,dy=ty-f.y,d=Math.hypot(dx,dy);if(d<9)break;const pull=Math.min(d,240)*2.1,sway=Math.min(1,d/160);f.vx+=((dx/d*pull-f.vx)*2.2+Math.sin(t*3.1+f.i)*230*sway)*dt;f.vy+=((dy/d*pull-f.vy)*2.2+Math.cos(t*4.3+f.i*2)*330*sway)*dt;f.x+=f.vx*dt;f.y+=f.vy*dt;f.a+=(Math.max(-50,Math.min(50,f.vx*.22))-f.a)*dt*6;pose()}
  f.x=tx;f.y=ty;f.vx=f.vy=0;for(let k=0,a=f.a;k<6;k++){a*=.55;f.a=k<5?a:0;pose()}
  const was=f.run;f.path=K;f.at=performance.now();f.e.classList.add('up');f.run=f.e.animate(K.map(([x,y,a])=>({transform:`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) rotate(${a.toFixed(1)}deg)`})),{duration:(K.length-1)*dt*1000,fill:'forwards'});was?.cancel();
  f.run.onfinish=()=>{f.path=null;f.e.classList.remove('up');f.wait=setTimeout(fly,3000+Math.random()*5000,f)}}
// They fly off when the pointer comes close
function scare(){if(!alive())return;const now=performance.now();for(const f of flies){if(now-f.at<350)continue;let[x,y]=[f.x,f.y];if(f.path){const n=Math.min(f.path.length-1,(now-f.at)*.03|0);[x,y]=f.path[n]}const mx=x-mouseAt.x,my=y-mouseAt.y-pageAt,d=Math.hypot(mx,my);if(d>95)continue;if(f.path)f.a=f.path[Math.min(f.path.length-1,(now-f.at)*.03|0)][2];f.x=x;f.y=y;f.vx=mx/(d||1)*420;f.vy=my/(d||1)*330-160;fly(f)}}
addEventListener('pointermove',scare,{passive:true});addEventListener('resize',()=>{for(const f of flies){clearTimeout(f.wait);f.wait=setTimeout(fly,400,f)}});for(const f of flies)f.wait=setTimeout(fly,300+f.i*500,f);

/* ---------- steam ---------- */
// at Christmas a present stands where the teapot was
const STEAM=XMAS?[[.289,.875]]:[[.289,.875],[.087,.54]],puffs=CALM||!room?[]:STEAM.map(p=>{const e=document.createElement('div');e.className='steam';e.innerHTML='<i></i><i></i><i></i>';$('.scene').append(e);return{e,p}});
function warmUp(){for(const{e,p}of puffs){const[x,y]=spotXY(...p);e.hidden=room.name!=='room-wide';e.style.transform=`translate(${x}px,${y}px)`}}

/* ---------- the ball ---------- */
const ball=CALM||!room?null:Object.assign(document.createElement('button'),{type:'button',className:'ball'});
const shade=Object.assign(document.createElement('i'),{className:'ball-shade'}),B={x:0,y:0,vx:0,vy:0,a:0,r:30,set:false,held:null,still:0};if(ball){ball.setAttribute('aria-label','A ball. Throw it, or press to make it jump.');// only the stripes turn: the light on the ball and its shadow on the floor belong to the room
  ball.innerHTML='<svg viewBox="-50 -50 100 100" aria-hidden="true"><circle r="50"/><path d="M-9-12Q8-44 34-37A50 50 0 0 1 50 4Q24-18-9-12z"/><path class="b2" d="M-9-12Q24 8 34 37A50 50 0 0 1-6 49.600Q-14 16-9-12z"/><path d="M-9-12Q-36 6-37 34A50 50 0 0 1-49-10Q-34-20-9-12z"/><path class="b2" d="M-9-12Q-26-28-22-45A50 50 0 0 1 2-50Q-6-32-9-12z"/><circle class="b3" cx="-9" cy="-12" r="7"/></svg><i></i>';life.append(shade,ball)}
// Measuring on every frame made the browser lay out the whole page again after each new color
let bar={left:0,right:0,top:0};new ResizeObserver(()=>{const r=$('.try').getBoundingClientRect();bar={left:r.left,right:r.right,top:r.top+scrollY}}).observe($('.try'));let roomW=ROOT.clientWidth;addEventListener('resize',()=>{roomW=ROOT.clientWidth;const r=$('.try').getBoundingClientRect();bar={left:r.left,right:r.right,top:r.top+scrollY}});
function ballStep(dt){const W=roomW,b=bar,floor=innerHeight*(narrow()?.985:.965);B.r=Math.max(24,Math.min(40,W*.024));
  if(!B.set){B.set=true;B.x=narrow()?W*.8:Math.min(W-60,b.right+B.r*2.2);B.y=-60;B.vx=0}
  const over=B.x>b.left-B.r*.6&&B.x<b.right+B.r*.6,base=(over&&B.y<b.top+B.r*2?b.top+3:floor)-B.r;
  if(B.held){const h=B.held;B.vx=(h.x-B.x)/dt*.35+B.vx*.65;B.vy=(h.y-B.y)/dt*.35+B.vy*.65;B.x=h.x;B.y=h.y}
  else{if(B.still>.6){if(Math.abs(B.y-base)<1.5)return;B.still=0}B.vy+=2300*dt;B.x+=B.vx*dt;B.y+=B.vy*dt;
    if(over&&B.y>b.top+B.r*2){const left=B.x<(b.left+b.right)/2;B.x=left?b.left-B.r*.6:b.right+B.r*.6;B.vx=(left?-1:1)*Math.max(120,Math.abs(B.vx)*.6)}
    if(B.y>base){if(B.y-base>B.r&&B.vy<400)B.vy=0;B.y=base;if(B.vy>90)B.vy*=-.62;else B.vy=0;B.vx*=1-Math.min(.5,dt*2.2)}
    if(B.x<B.r||B.x>W-B.r){B.x=Math.min(W-B.r,Math.max(B.r,B.x));B.vx*=-.72}if(B.y<B.r){B.y=B.r;B.vy=Math.abs(B.vy)*.6}
    B.still=Math.abs(B.vx)<9&&Math.abs(B.vy)<40&&B.y>=base-1?B.still+dt:0}
  B.a+=B.vx*dt/B.r*57.3;ball.style.transform=`translate(${(B.x-B.r).toFixed(1)}px,${(B.y-B.r).toFixed(1)}px)`;ball.style.setProperty('--d',B.r*2+'px');ball.firstChild.style.rotate=B.a.toFixed(1)+'deg';
  // the higher the ball, the smaller and fainter its shadow
  const up=Math.min(1,Math.max(0,base-B.y)/(innerHeight*.5));shade.style.transform=`translate(${(B.x-B.r).toFixed(1)}px,${(base+B.r*.72).toFixed(1)}px) scale(${(1-up*.55).toFixed(3)})`;shade.style.opacity=(1-up*.8).toFixed(3);shade.style.setProperty('--d',B.r*2+'px')}
if(ball){ball.addEventListener('pointerdown',e=>{if(e.button)return;ball.setPointerCapture(e.pointerId);B.held={x:e.pageX,y:e.pageY,x0:e.pageX,y0:e.pageY};B.still=0;roll()});ball.addEventListener('pointermove',e=>{if(B.held){B.held.x=e.pageX;B.held.y=e.pageY}});
  const drop=()=>{if(!B.held)return;const h=B.held;B.held=null;B.still=0;if(Math.hypot(h.x-h.x0,h.y-h.y0)<5)hop();const m=2600/Math.max(2600,Math.hypot(B.vx,B.vy));B.vx*=m;B.vy*=m};const hop=()=>{B.vy=-1000;B.vx=(Math.random()-.5)*360;B.still=0;roll()};
  ball.addEventListener('pointerup',drop);ball.addEventListener('pointercancel',drop);ball.addEventListener('click',e=>{if(!e.detail)hop()})}

// Runs while the ball rolls. At rest it only looks up a few times a second
let lifeAt=0,lifeT=0,lifeRaf=0,warmAt='';const roll=()=>{clearTimeout(lifeT);cancelAnimationFrame(lifeRaf);lifeRaf=requestAnimationFrame(lifeStep)};
function lifeStep(t){const dt=Math.min(.033,(t-lifeAt)/1000)||.016;lifeAt=t;life.hidden=!alive();if(!life.hidden){if(ball)ballStep(dt);const now=room.name+room.fit+roomW+innerHeight;if(now!==warmAt){warmAt=now;warmUp()}}
  if(!life.hidden&&ball&&(B.held||B.still<=.6))lifeRaf=requestAnimationFrame(lifeStep);else lifeT=setTimeout(roll,150)}
if(room&&!CALM)roll();
