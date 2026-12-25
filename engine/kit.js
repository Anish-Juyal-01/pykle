'use strict';
// Runs a site's effects. This same function is what goes into every downloaded script.js.
function pastel(FX,picks={},edit=false){
  const D=document,root=D.documentElement,calm=matchMedia('(prefers-reduced-motion: reduce)').matches,touch=matchMedia('(hover: none)').matches;
  const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t,all=(s,el=D)=>[...el.querySelectorAll(s)];
  // One pointer and one scroll reading, shared by everything. With no mouse, the pointer wanders slowly by itself.
  const P={x:innerWidth*.6,y:innerHeight*.4,sx:innerWidth*.6,sy:innerHeight*.4,vx:0,vy:0,idle:true},S={y:scrollY,v:0},jobs=new Set(),stills=new Set();
  let raf=0,last=0,seenAt=0;const point=e=>{const p=e.touches?.[0]||e;P.x=p.clientX;P.y=p.clientY;P.idle=false;seenAt=performance.now()};
  addEventListener('pointermove',point,{passive:true});addEventListener('touchmove',point,{passive:true});
  // easy: how small the page is shown inside Pastel. There every other frame of a fast screen is left out, so the browser can rest. A finished site has no easy and runs at full speed
  const next=()=>{raf=self.easy<1||self.slow?setTimeout(()=>requestAnimationFrame(beat),[7,26,70][self.slow||0]):requestAnimationFrame(beat)};
  const beat=now=>{if(self.hush){raf=setTimeout(()=>requestAnimationFrame(beat),100);return}const dt=Math.min(.05,(now-last)/1000)||.016,t=now/1000;last=now;if(P.idle||(touch&&now-seenAt>2500)){P.x=innerWidth*(.5+.32*Math.sin(t*.37));P.y=innerHeight*(.45+.25*Math.sin(t*.53+1))}
    const e=1-Math.exp(-dt*8),px=P.sx,py=P.sy;P.sx=mix(P.sx,P.x,e);P.sy=mix(P.sy,P.y,e);P.vx=(P.sx-px)/dt;P.vy=(P.sy-py)/dt;S.v=mix(S.v,(scrollY-S.y)/dt,1-Math.exp(-dt*7));S.y=scrollY;
    for(const j of jobs)if(!j.el||j.near)j.f(t,dt);if(jobs.size)next();else raf=0};
  const near=new IntersectionObserver(es=>es.forEach(e=>{for(const j of jobs)if(j.el===e.target)j.near=e.isIntersecting}),{rootMargin:'120px'});
  const redraw=()=>stills.forEach(f=>f(9,0));addEventListener('resize',redraw);
  const style=getComputedStyle(root),rgb=n=>{const v=style.getPropertyValue('--'+n).trim();if(v[0]==='#')return[1,3,5].map(i=>parseInt(v.slice(i,i+2),16)/255);const m=v.match(/[\d.]+/g)||[.5,.5,.5];return m.slice(0,3).map(x=>x/(v.startsWith('color(')?1:255))};
  const lum=c=>{const[r,g,b]=c.map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return .2126*r+.7152*g+.0722*b};
  // The strongest tint of a color that still leaves the words on top readable
  const tint=n=>{const pg=rgb('page'),c=rgb(n),lt=lum(rgb('text')),ok=q=>{const l=lum(q);return(Math.max(l,lt)+.05)/(Math.min(l,lt)+.05)>=4.6};let a=0,b=1;const at=m=>pg.map((v,i)=>mix(v,c[i],m));if(ok(c))return c;for(let i=0;i<6;i++){const m=(a+b)/2;ok(at(m))?a=m:b=m}return at(a)};
  const css=(c,a=1)=>`rgb(${c.map(v=>Math.round(v*255)).join(' ')} / ${a})`;

  const kit=()=>{const ac=new AbortController(),undo=[],k={D,root,calm,touch,P,S,clamp,mix,all,rgb,tint,css,edit,
    later:f=>undo.push(f),
    on:(el,ev,f,o)=>ev.split(' ').forEach(n=>el.addEventListener(n,f,{...o,signal:ac.signal})),
    wait:(f,ms)=>{const t=setTimeout(f,ms);undo.push(()=>clearTimeout(t))},
    tick:(f,el)=>{if(calm){stills.add(f);undo.push(()=>stills.delete(f));f(9,0);return}const j={f,el,near:!!el&&[...jobs].some(x=>x.el===el&&x.near)};jobs.add(j);if(el)near.observe(el);if(!raf){last=performance.now();raf=requestAnimationFrame(beat)}undo.push(()=>{jobs.delete(j);if(el&&![...jobs].some(x=>x.el===el))near.unobserve(el)})},
    seen:(els,f,at=.2)=>{const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){o.unobserve(e.target);f(e.target)}}),{threshold:at,rootMargin:'0px 0px -6% 0px'});els.forEach(e=>o.observe(e));undo.push(()=>o.disconnect())},
    add:(to,tag,cls,html='')=>{const e=D.createElement(tag);e.className=cls;e.innerHTML=html;to.append(e);undo.push(()=>e.remove());return e},
    cls:(el,c)=>{el.classList.add(c);undo.push(()=>el.classList.remove(c))},
    // How far a section has arrived, 0 to 1. The last ones on a page always get to 1.
    came:(e,part)=>{const y=e.getBoundingClientRect().top;return clamp((innerHeight-y)/Math.max(1,Math.min(innerHeight*part,root.scrollHeight-scrollY-y)))},
    set:(el,o)=>{for(const p in o){const was=el.style.getPropertyValue(p);el.style.setProperty(p,o[p]);undo.push(()=>was?el.style.setProperty(p,was):el.style.removeProperty(p))}},
    clean:(el,...ps)=>undo.push(()=>ps.forEach(p=>el.style.removeProperty(p))),
    // Splits words into letters for the eye, and keeps the whole sentence for screen readers
    letters:el=>{const out=[],had=el.hasAttribute('aria-label');if(!had){el.setAttribute('aria-label',el.textContent);undo.push(()=>el.removeAttribute('aria-label'))}
      const walk=D.createTreeWalker(el,NodeFilter.SHOW_TEXT),texts=[];while(walk.nextNode())if(walk.currentNode.data.trim())texts.push(walk.currentNode);
      for(const n of texts){const box=D.createElement('span');box.className='ls';box.setAttribute('aria-hidden','true');n.data.split(/(\s+)/).forEach(w=>{if(!w)return;if(!w.trim()){box.append(' ');return}const s=D.createElement('span');s.className='w';for(const c of w){const l=D.createElement('span');l.className='l';l.textContent=c;l.style.setProperty('--i',out.length);out.push(l);s.append(l)}box.append(s)});n.replaceWith(box);undo.push(()=>box.replaceWith(n))}
      el.style.setProperty('--n',out.length);undo.push(()=>el.style.removeProperty('--n'));return out},
    spring:(x=0,stiff=170,damp=17)=>({x,v:0,to:x,step(dt){for(let i=0,h=dt/3;i<3;i++){this.v+=((this.to-this.x)*stiff-this.v*damp)*h;this.x+=this.v*h}return this.x}}),
    canvas:(host,sharp=1.5)=>{const cv=D.createElement('canvas'),o={cv,w:1,h:1,d:1};cv.setAttribute('aria-hidden','true');host.append(cv);const size=()=>{o.w=host.clientWidth||1;o.h=host.clientHeight||1;o.d=Math.min((devicePixelRatio||1)*(self.easy||1),sharp)*[1,.6,.3][self.slow||0];cv.width=Math.round(o.w*o.d);cv.height=Math.round(o.h*o.d);o.sized?.()};size();const ro=new ResizeObserver(size);ro.observe(host);undo.push(()=>{ro.disconnect();cv.remove()});return o},
    behind:()=>{const b=D.createElement('div');b.className='bg';D.body.prepend(b);undo.push(()=>b.remove());return b},
    flat:(host,sharp)=>{const c=k.canvas(host,sharp);c.x=c.cv.getContext('2d');return c},
    // A full-size shader. main, soft and band arrive already toned down so words stay readable.
    shade:(host,frag,{sharp=1,more}={})=>{const c=k.canvas(host,sharp),gl=c.cv.getContext('webgl2',{antialias:false,alpha:true,premultipliedAlpha:true});if(!gl)return;
      const mk=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);return x},p=gl.createProgram();gl.attachShader(p,mk(gl.VERTEX_SHADER,'#version 300 es\nvoid main(){gl_Position=vec4(vec2(gl_VertexID&1,gl_VertexID>>1)*4.-1.,0,1);}'));
      gl.attachShader(p,mk(gl.FRAGMENT_SHADER,`#version 300 es
precision highp float;uniform vec2 R,M;uniform float t,fade;uniform vec3 page,text,main_,soft,band;out vec4 o;
float hash(vec2 p){uvec2 q=uvec2(ivec2(floor(p)))*uvec2(1597334673u,3812015801u);uint n=(q.x^q.y)*1597334673u;n^=n>>15;return float(n*2246822519u>>8)/16777215.;}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*noise(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return v;}
`+frag));gl.linkProgram(p);
      // Asking too early would freeze the page until the graphics card is done. A calm page draws only once, so there it waits
      const later=!calm&&gl.getExtension('KHR_parallel_shader_compile');let on=0;const built=()=>{if(on)return on>0;if(later&&!gl.isContextLost()&&!gl.getProgramParameter(p,later.COMPLETION_STATUS_KHR))return false;if(!gl.getProgramParameter(p,gl.LINK_STATUS)){if(!gl.isContextLost())console.error('shader',gl.getProgramInfoLog(p));on=-1;return false}gl.useProgram(p);on=1;return true};
      const at={},u=n=>at[n]??=gl.getUniformLocation(p,n);undo.push(()=>gl.getExtension('WEBGL_lose_context')?.loseContext());
      k.tick(t=>{if(!built())return;const r=c.cv.width/c.w,b=c.cv.getBoundingClientRect();gl.viewport(0,0,c.cv.width,c.cv.height);gl.uniform2f(u('R'),c.cv.width,c.cv.height);gl.uniform2f(u('M'),(P.sx-b.left)*r,(b.bottom-P.sy)*r);gl.uniform1f(u('t'),t%5000);gl.uniform1f(u('fade'),mix(1,.42,clamp(scrollY/(innerHeight*.8))));
        gl.uniform3fv(u('page'),rgb('page'));gl.uniform3fv(u('text'),rgb('text'));gl.uniform3fv(u('main_'),tint('main'));gl.uniform3fv(u('soft'),tint('soft'));gl.uniform3fv(u('band'),tint('band'));more?.(gl,u,t,c);gl.drawArrays(gl.TRIANGLES,0,3)})},
    // Draws a picture the way it looks on the page, so canvas effects can take it apart
    copy:(pic,d=1)=>{const im=pic.querySelector('.im'),w=pic.offsetWidth,h=pic.offsetHeight,c=D.createElement('canvas');c.width=Math.max(1,w*d);c.height=Math.max(1,h*d);const x=c.getContext('2d'),nw=im.naturalWidth||1,nh=im.naturalHeight||1,s=(pic.classList.contains('photo')?Math.max:Math.min)(c.width/nw,c.height/nh);x.imageSmoothingQuality='high';x.drawImage(im,(c.width-nw*s)/2,(c.height-nh*s)/2,nw*s,nh*s);return c},
    ready:(pic,f)=>{const im=pic.querySelector('.im');if(!im)return;const go=()=>im.decode?.().then(()=>{if(!ac.signal.aborted)f()},()=>{});im.complete&&im.naturalWidth?go():im.addEventListener('load',go,{once:true,signal:ac.signal})},
    drag:(el,{start,move,end,both})=>{let on=null,vx=0,vy=0,lt=0,far=0;k.set(el,{'touch-action':both&&!touch?'none':'pan-y',cursor:'grab'});
      k.on(el,'pointerdown',e=>{if(e.button||e.target.closest('button,a.btn')||e.target.isContentEditable)return;on={x:e.clientX,y:e.clientY};far=vx=vy=0;lt=performance.now();start?.(e)});
      k.on(window,'pointermove',e=>{if(!on)return;const dx=e.clientX-on.x,dy=e.clientY-on.y,n=performance.now(),dt=Math.max(1,n-lt)/1000;on={x:e.clientX,y:e.clientY};lt=n;far+=Math.abs(dx)+Math.abs(dy);if(far>4)el.style.cursor='grabbing';vx=mix(vx,dx/dt,.4);vy=mix(vy,dy/dt,.4);move(dx,dy,e)});
      const stop=()=>{if(!on)return;on=null;el.style.cursor='grab';const old=performance.now()-lt>90;end?.(old?0:vx,old?0:vy,far)};k.on(window,'pointerup pointercancel blur',stop);k.on(el,'dragstart',e=>e.preventDefault());k.on(el,'click',e=>{if(far>6){e.preventDefault();e.stopPropagation()}},{capture:true})},
    // Buttons and arrow keys, so a gallery never needs dragging
    arrows:(gal,step)=>{const b=k.add(gal,'div','arrows','<button type="button" aria-label="Previous">←</button><button type="button" aria-label="Next">→</button>');k.on(b.children[0],'click',()=>step(-1));k.on(b.children[1],'click',()=>step(1));gal.tabIndex=0;k.later(()=>{gal.tabIndex=-1});k.on(gal,'keydown',e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d&&!e.target.isContentEditable){e.preventDefault();step(d)}})},
    off(){ac.abort();while(undo.length)undo.pop()()}};return k};

  // Words that fill a whole line
  const fit=()=>all('.fit').forEach(f=>{f.style.fontSize='1px';const w=f.parentElement.clientWidth;if(!w)return;f.style.fontSize='100px';const s=100*w/(f.offsetWidth||1);const cap=f.closest('.giant')?innerHeight*.62:innerHeight*.3;f.style.fontSize=Math.min(s*.985,cap)+'px'});
  const menu=()=>{const nav=D.querySelector('.nav'),b=nav?.querySelector('.burger');if(!b)return;const put=on=>{nav.classList.toggle('open',on);root.classList.toggle('menu-open',on);b.setAttribute('aria-expanded',on);b.firstElementChild.textContent=on?'Close':'Menu'};
    b.onclick=()=>put(!nav.classList.contains('open'));nav.onclick=e=>{if(e.target.closest('.links a')&&!edit)put(false)};nav.onkeydown=e=>{if(e.key==='Escape'){put(false);b.focus()}};nav.put=put};
  addEventListener('click',e=>{const n=D.querySelector('.nav.open');if(n&&!n.contains(e.target))n.put(false)});
  const down=()=>root.classList.toggle('scrolled',scrollY>90);addEventListener('scroll',down,{passive:true});
  const live={},ORDER=['background','menu','gallery','headline','picture','scroll','edge','line','count','button','cursor','opening'];
  const stop=g=>{const o=live[g];if(!o)return;root.classList.remove('fx-'+o.id,'g-'+g);o.k.off();delete live[g]};
  const get=id=>id?FX[id]||=self.fetchFx?.(id):null;
  const use=(g,id)=>{stop(g);const f=get(id);if(!f||(calm&&!f.calm))return;const k=kit();if(f.css){const s=D.createElement('style');s.textContent=f.css;D.head.append(s);k.later(()=>s.remove())}root.classList.add('fx-'+id,'g-'+g);live[g]={id,k};if(!f.run)return;try{f.run(k)}catch(e){console.error('effect '+id,e);k.off()}};
  // quiet: the page was only edited, so words and pictures should not make their entrance again
  const start=(p,skip,quiet)=>{menu();fit();for(const g of ORDER)if(!skip?.includes(g)&&!(quiet&&get(p[g])?.once))use(g,p[g]);fit()};
  let wide=innerWidth;addEventListener('resize',()=>{if(innerWidth!==wide){wide=innerWidth;fit()}});D.fonts?.ready.then(fit);D.fonts?.addEventListener?.('loadingdone',fit);
  if(!edit)start(picks);
  return{use,start,fit,redraw,live,stopAll:()=>ORDER.slice().reverse().forEach(stop)};
}
