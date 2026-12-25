'use strict';
// Videos. Uploaded ones are kept as clip:<id>.<kind> wherever a picture can be, links as yt:<id> or vm:<id>.
// An id that starts with s has sound, one that starts with m is silent. The files live in the browser's database, never inside the site itself
const CLIP=/^clip:[sm]\w{1,20}\.(mp4|webm|gif)$/,LINK=/^(yt:[\w-]{11}|vm:\d{5,12}(\/[0-9a-f]{6,16})?)(\/tall)?$/,THUMB=/^https:\/\/i\.vimeocdn\.com\/[\w./%?=&-]+$/;
const KINDS={mp4:'video/mp4',webm:'video/webm',gif:'image/gif'},isClip=v=>CLIP.test(v),isMine=v=>/^(own|clip):/.test(v);
const clipsIn=site=>[...new Set(JSON.stringify(site.sections).match(/clip:[sm]\w{1,20}\.(mp4|webm|gif)/g)||[])];

/* ---------- where uploaded files are kept ---------- */
const clips={},clipURLs={};
const clipDB=()=>clipDB.p||=new Promise((ok,no)=>{const r=indexedDB.open('pastel',1);r.onupgradeneeded=()=>r.result.createObjectStore('clips');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
async function clipDo(mode,f){const t=(await clipDB()).transaction('clips',mode),r=f(t.objectStore('clips'));return new Promise((ok,no)=>{t.oncomplete=()=>ok(r?.result);t.onerror=t.onabort=()=>no(t.error||Error('no room'))})}
async function clipBlob(v){const id=v.slice(5);if(!clips[id])try{const b=await clipDo('readonly',s=>s.get(id));if(b)clips[id]=b}catch{}return clips[id]}
async function clipURL(v){const b=await clipBlob(v);return b?clipURLs[v]||=URL.createObjectURL(b):''}
// Says whether the browser could keep it. Without that it still works until the page is closed
async function saveClip(v,blob){const id=v.slice(5),b=clips[id]=new Blob([blob],{type:KINDS[id.split('.')[1]]});try{await clipDo('readwrite',s=>s.put(b,id));return true}catch{return false}}
async function dropClips(text){try{const keys=await clipDo('readonly',s=>s.getAllKeys()),old=keys.filter(id=>!text.includes('clip:'+id));if(old.length)await clipDo('readwrite',s=>{old.forEach(id=>s.delete(id))})}catch{}}

/* ---------- links ---------- */
function filmOf(text){let u;try{u=new URL(/^https?:/i.test(text.trim())?text.trim():'https://'+text.trim())}catch{return''}const h=u.hostname.replace(/^(www|m|music)\./,''),p=u.pathname.split('/').filter(Boolean);let v='';
  if(h==='youtu.be')v='yt:'+p[0];else if(h==='youtube.com'||h==='youtube-nocookie.com')v='yt:'+(u.searchParams.get('v')||(/^(embed|shorts|live|v)$/.test(p[0])?p[1]:''))+(p[0]==='shorts'?'/tall':'');
  else if(h==='vimeo.com'||h==='player.vimeo.com'){const i=p.findIndex(x=>/^\d{5,12}$/.test(x)),k=p[i+1]||u.searchParams.get('h');if(i>=0)v='vm:'+p[i]+(/^[0-9a-f]{6,16}$/.test(k||'')?'/'+k:'')}return LINK.test(v)?v:''}

/* ---------- on the page ---------- */
const filmHTML=x=>`<div class="film${x.video.endsWith('/tall')?' tall':''}" data-film="${esc(x.video)}">${x.video.startsWith('yt:')||x.thumb?`<img src="${esc(x.video.startsWith('yt:')?`https://i.ytimg.com/vi/${x.video.slice(3,14)}/hqdefault.jpg`:x.thumb)}" alt="" loading="lazy" draggable="false">`:''}<button class="play" type="button" aria-label="Play the video"><i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.2v13.6L19 12z"/></svg></i></button></div>`;
const clipHTML=(v,url,name)=>v.endsWith('.gif')?`<img class="im" src="${url}" alt="${name}" draggable="false">`:`<video class="im" src="${url}" muted loop playsinline preload="metadata" aria-label="${name}"></video>`;
const soundHTML=v=>v[5]==='s'&&!v.endsWith('.gif')?'<button class="snd" type="button" aria-pressed="false" aria-label="Sound"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path class="w" d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/><path class="x" d="M15.5 9.5l5 5M20.5 9.5l-5 5"/></svg></button>':'';
const FILM_CSS=`/* videos */
video.im{display:block}.ad .pic.photo.natural{aspect-ratio:auto}.ad .pic.photo.natural>.im{height:auto}
.snd{position:absolute;right:10px;bottom:10px;width:46px;height:46px;border:0;border-radius:50%;background:rgb(0 0 0/.66);cursor:pointer;display:grid;place-items:center;z-index:2}.snd svg{width:24px;fill:#fff;stroke:#fff;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.snd path+path{fill:none}.snd .w,.snd[aria-pressed=true] .x{display:none}.snd[aria-pressed=true] .w{display:block}
.film{position:relative;width:min(92vw,calc(var(--mz)*38vw));aspect-ratio:16/9;border-radius:var(--r);overflow:hidden;background:var(--a);color:var(--on);box-shadow:0 0 0 var(--line) var(--ink)}.film.tall{width:min(92vw,calc(var(--mz)*22vw));aspect-ratio:9/16}.film>img,.film>iframe{position:absolute;inset:0;width:100%;height:100%;border:0;object-fit:cover}.play{position:absolute;inset:0;width:100%;border:0;background:rgb(0 0 0/.12);cursor:pointer;display:grid;place-items:center}.play i{width:clamp(54px,24%,92px);aspect-ratio:1;border-radius:50%;background:var(--a);color:var(--on);display:grid;place-items:center;transition:transform .4s var(--spring)}.play:hover i{transform:scale(1.12)}.ad .play svg{width:54%;fill:currentColor}
.has-film{isolation:isolate}.filmed{position:absolute;inset:0;z-index:-1;overflow:hidden}.filmed .im{width:100%;height:100%;object-fit:cover}.filmed::after{content:'';position:absolute;inset:0;background:color-mix(in srgb,var(--bg) 72%,transparent)}.has-film.has-film>.badged{background:transparent}
@media(max-width:760px){.film{width:min(92vw,calc(var(--mz)*84vw))}.film.tall{width:min(92vw,calc(var(--mz)*56vw))}}`;
// Runs on the page itself: videos play while they are in view, silent until somebody asks for sound. Links only load YouTube or Vimeo after a press
function ownVideos(edit){const root=document.documentElement,calm=matchMedia('(prefers-reduced-motion: reduce)').matches,all=[...document.querySelectorAll('video.im')];
  const near=new IntersectionObserver(es=>{for(const{target:v,isIntersecting:on}of es)if(!on)v.pause();else if(!calm&&!v.stopped)v.play().catch(()=>{})});
  for(const v of all){if(!v.loud)v.muted=true;if(calm&&!edit&&!v.closest('.filmed'))v.controls=true;near.observe(v)}
  if(root.dataset.films)return;root.dataset.films='on';
  document.addEventListener('click',e=>{if(edit&&!root.classList.contains('trying'))return;const s=e.target.closest?.('.snd'),p=e.target.closest?.('.play'),c=e.target.closest?.('.pic.clip');
    if(s){const v=s.parentElement.querySelector('video');v.muted=!v.muted;v.loud=!v.muted;s.setAttribute('aria-pressed',v.loud);if(v.loud){v.stopped=false;v.play().catch(()=>{})}}
    else if(p){const b=p.parentElement,[k,id,x]=b.dataset.film.split(/[:/]/),yt=k==='yt',key=x&&x!=='tall'?x:'';
      // YouTube refuses to play inside a page opened from a folder, so there it opens by itself. Online it plays in place
      if(location.protocol==='file:'){open(yt?'https://www.youtube.com/watch?v='+id:'https://vimeo.com/'+id+(key?'/'+key:''));return}
      const f=document.createElement('iframe');f.src=yt?`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`:`https://player.vimeo.com/video/${id}?autoplay=1&dnt=1${key?'&h='+key:''}`;f.title='Video';f.allow='autoplay; fullscreen; encrypted-media; picture-in-picture';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';b.append(f);f.focus()}
    else if(c){const v=c.querySelector('video');if(v.controls)return;v.stopped=!v.paused;v.paused?v.play().catch(()=>{}):v.pause()}})}
const hasFilm=site=>clipsIn(site).length>0||site.sections.some(s=>s.add?.some(x=>x.kind==='video'));
