'use strict';
// Christmas on the front page. room.js decides XMAS and colors the bulbs. Delete this file and XMAS to take it all out.
let dressRoom=()=>{};
if(XMAS){document.documentElement.classList.add('xmas');
  $('.crate').insertAdjacentHTML('beforeend','<span class="bow"><img data-art="bow" alt=""></span>');$('.crate .tag span').textContent='Merry Christmas';
  for(const[was,now]of[['cup','gift'],['boot','santa'],['vase','fir'],['teapot','snowman']])$(`.ontop [data-art=${was}]`).dataset.art=now;
  // Lights and snow are plain layers that only fade and slide, so nothing is drawn again while they move
  const box=document.createElement('div');box.className='merry';box.setAttribute('aria-hidden','true');$('#room').after(box);
  // One strip of snow that repeats. The words in the middle stay clear
  const flakes=(n,big)=>{const c=document.createElement('canvas');c.width=420;c.height=900;const x=c.getContext('2d');for(let i=0;i<n;i++){const r=big*(.5+Math.random()*.6),X=r+Math.random()*(420-2*r),Y=Math.random()*900;for(const y of[Y,Y-900,Y+900]){const g=x.createRadialGradient(X,y,r*.3,X,y,r);g.addColorStop(0,'rgb(255 255 255/.9)');g.addColorStop(1,'rgb(255 255 255/0)');x.fillStyle=g;x.fillRect(X-r,y-r,2*r,2*r)}}return c.toDataURL()},near=flakes(30,6.5),far=flakes(64,3.4);
  let size='';dressRoom=()=>{const b=bulbs(room.name),r=b.r/room.fit[1]*innerHeight,now=[room.name,ROOT.clientWidth,innerHeight].join();if(now===size)return;size=now;
    box.innerHTML=['l','r'].map(s=>`<div class="snow ${s}"><i style="background-image:url(${far})"></i><i class="big" style="background-image:url(${near})"></i></div>`).join('')+[0,1,2].map(k=>`<div class="t${k}">${Array.from({length:b.n},(_,i)=>{if(i%3!==k)return'';const[x,y]=spotXY(b.at[2*i],b.at[2*i+1]);return`<b style="left:${x.toFixed(1)}px;top:${y.toFixed(1)}px;width:${(r*7).toFixed(1)}px"></b>`}).join('')}</div>`).join('')}}
