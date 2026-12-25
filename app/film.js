'use strict';
// Bringing in videos: files from the computer, links from YouTube and Vimeo, and opening saved sites that have them.
const BIGGEST=30,FILM_TYPES='video/mp4,video/webm,video/quicktime,image/gif',PIC_TYPES='image/png,image/jpeg,image/webp,image/gif';
// Where the chosen file goes: 'new', a place like <section>.pic, or film:<section> for a moving background
let fileFor=null;function askFile(to,kind){fileFor=to;const i=$('#pick-pic');i.accept=kind==='film'?FILM_TYPES:kind==='photo'?PIC_TYPES:PIC_TYPES+','+FILM_TYPES;i.click()}
const isFilm=f=>/^video\//.test(f.type)||f.type==='image/gif'||/\.(mp4|webm|mov|m4v)$/i.test(f.name);

// Plays it for a moment, out of sight, to know that it works and whether it has sound
async function tryFilm(blob){const v=document.createElement('video'),u=URL.createObjectURL(blob);v.muted=true;v.playsInline=true;v.preload='auto';try{v.src=u;await Promise.race([new Promise((ok,no)=>{v.onloadeddata=ok;v.onerror=()=>no(Error('not playable'))}),rest(12000).then(()=>{throw Error('too slow')})]);if(!v.videoWidth)throw Error('no picture');
    await Promise.race([v.play().catch(()=>{}),rest(1500)]);await rest(300);return{sound:!!(v.mozHasAudio||v.webkitAudioDecodedByteCount>0||v.audioTracks?.length),tall:v.videoHeight>v.videoWidth}}finally{v.pause();v.removeAttribute('src');v.load();URL.revokeObjectURL(u)}}
async function addClip(f){const mb=f.size/1048576;if(mb>BIGGEST){say(`That video is ${Math.round(mb)} MB. The most is ${BIGGEST} MB, so pages stay quick. Trim it, or put it on YouTube and add the link.`);return null}
  const gif=f.type==='image/gif',kind=gif?'gif':f.type==='video/webm'||/\.webm$/i.test(f.name)?'webm':'mp4',blob=new Blob([f],{type:KINDS[kind]});let sound=false,tall=gif;say(gif?'Adding your GIF…':'Adding your video…');
  try{if(gif)await createImageBitmap(blob);else({sound,tall}=await tryFilm(blob))}catch{say('This browser can’t play that file. An MP4 works best. On iPhone, choose “Most Compatible” under Settings, Camera, Formats.');return null}
  const v=`clip:${sound?'s':'m'}${Date.now().toString(36)}${Math.random().toString(36).slice(2,5)}.${kind}`,kept=await saveClip(v,blob);say(kept?gif?'Your GIF is in.':sound?'Your video is in. It starts silent, and visitors get a sound button.':'Your video is in.':'Your video is in, but this browser has no room to keep it. Download your site before you close this page.');return{v,z:tall?1:2}}
async function placeClip(f,to){const got=await addClip(f);if(!got)return;const{v,z}=got;if(to==='new')addThing('pic',{pic:v,z});else if(to.startsWith('film:')){const id=to.slice(5);change(s=>{const x=s.sections.find(y=>y.id===id);if(x)x.film=v});settled().then(()=>goTo(id))}else change(s=>write(s,to,v))}

const linkHTML=()=>`<p class="sub">A video from YouTube or Vimeo</p><form class="film-link"><input type="text" inputmode="url" aria-label="Link to the video" placeholder="Paste the link" spellcheck="false" autocomplete="off"><button type="submit">Add</button></form>`;
$('.parts').addEventListener('submit',async e=>{const f=e.target.closest('.film-link');if(!f)return;e.preventDefault();const i=$('input',f),v=filmOf(i.value);if(!v){say(i.value.trim()?'That isn’t a YouTube or Vimeo video. Copy the link from the video’s own page.':'Paste a link to a video first.');i.focus();return}
  const more={video:v};
  // Vimeo is the only one that has to be asked for its picture and shape
  if(v.startsWith('vm:'))try{const[id,k]=v.slice(3).split('/'),r=await fetch('https://vimeo.com/api/oembed.json?width=1280&url='+encodeURIComponent('https://vimeo.com/'+id+(k?'/'+k:'')),{signal:AbortSignal.timeout(5000)}),j=await r.json(),t=String(j.thumbnail_url||'');if(THUMB.test(t))more.thumb=t;if(j.height>j.width)more.video+='/tall'}catch{}
  i.value='';addThing('video',more)});
// Back to changing things: nothing keeps playing on top of the page
function stopFilms(){if(!PG)return;const d=PG.document;d.querySelectorAll('.film iframe').forEach(f=>f.remove());d.querySelectorAll('video.im').forEach(v=>{v.muted=true;v.loud=v.stopped=false});d.querySelectorAll('.snd').forEach(b=>b.setAttribute('aria-pressed',false));PG.ownVideos(true)}

/* ---------- opening a saved site ---------- */
// Takes pastel.json, the whole downloaded zip, or pastel.json together with the files from its videos folder
async function readSaved(files){let text='';const found={},take=(name,data)=>{const n=name.split('/').pop();if(n==='pastel.json'||n==='pykle.json'||n==='greenroom.json'||!text&&/\.json$/i.test(n))text=data;else if(isClip('clip:'+n))found['clip:'+n]=data};
  for(const f of files){if(/\.zip$/i.test(f.name)){for(const[n,d]of await unzip(f))take(n,/\.json$/i.test(n)?new TextDecoder().decode(d):d)}else take(f.name,/\.json$/i.test(f.name)?await f.text():f)}
  if(!text)throw Error('There is no saved site in there. Choose the zip you downloaded, or its pastel.json.');const s=openSite(text);let gone=0;for(const v of clipsIn(s)){if(found[v])await saveClip(v,found[v]);else if(!await clipBlob(v))gone++}return{s,gone}}
