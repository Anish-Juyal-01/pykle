'use strict';
// One effect, packed for a website that was not made with Pastel: a single script that finds the right parts of the page by itself, and a page that shows it working.
// What each kind looks for when the script tag does not say
const SINGLE_ON={headline:'h1, h2',button:'button, .button',picture:'img',scroll:'section',gallery:'.gallery',menu:'nav',background:'',cursor:'',opening:''};
// Rules from the site's own styles that only talk about these classes
function rulesFor(names,css=SITE_CSS){let out='';for(let i=0;i<css.length;){const a=css.indexOf('{',i);if(a<0)break;let d=1,j=a+1;while(d&&j<css.length){if(css[j]==='{')d++;if(css[j]==='}')d--;j++}
    const head=css.slice(i,a).replace(/\/\*[\s\S]*?\*\//g,'').trim(),body=css.slice(a+1,j-1);i=j;if(head.startsWith('@media')){const inner=rulesFor(names,body);if(inner)out+=`${head}{${inner}}\n`;continue}if(head[0]==='@')continue;
    const keep=head.split(/,(?![^(]*\))/).filter(s=>{const c=[...s.matchAll(/\.([a-z][\w-]*)/g)].map(m=>m[1]);return c.length&&c.every(n=>names.includes(n))&&!/^(html|body|main|:root)/.test(s.trim())});if(keep.length)out+=`${keep.join(',')}{${body}}\n`}return out}
// Edges, lines and counters look for the same thing as scrolling
const slotOf=g=>['edge','line','count'].includes(g)?'scroll':g;
const SINGLE_CSS={headline:()=>rulesFor(['ls','w','l']),background:()=>rulesFor(['bg'])+'.bg{z-index:-1}',
  button:()=>'.btn{position:relative;display:inline-flex;align-items:center;justify-content:center}',
  picture:()=>'.pic{position:relative;max-width:100%}.pic.photo{overflow:hidden;isolation:isolate;border-radius:var(--r)}.pic>.im{display:block;max-width:100%}',
  scroll:()=>'.sec{position:relative}',gallery:()=>rulesFor(['gal','mixed','g','pic','im','photo','arrows']),menu:()=>rulesFor(['nav','brand','links','burger','open','scrolled'])+'.nav a{color:inherit}',cursor:()=>'',opening:()=>''};
// Runs on the other website, so it has to stand on its own. Gives the page the few class names and colors the effect needs
function singleSetup(g,on,base,colors){const D=document,root=D.documentElement,all=(s,e=D)=>s?[...e.querySelectorAll(s)]:[],clear=c=>!c||c==='transparent'||/, 0\)$/.test(c),seen=e=>{for(;e;e=e.parentElement){const c=getComputedStyle(e).backgroundColor;if(!clear(c))return c}return'rgb(255, 255, 255)'};
  const put=(e,o)=>{for(const n in o)e.style.setProperty('--'+n,o[n])},st=D.createElement('style');st.textContent=base;D.head.prepend(st);const paper=seen(D.body),ink=getComputedStyle(D.body).color;
  put(root,{page:paper,text:ink,bg:paper,ink,main:colors[0],a:colors[0],on:colors[1],onmain:colors[1],soft:colors[2],onsoft:colors[3],band:colors[4],onband:colors[5],line:'0px',pad:'20px',lh:1.05,fs:1,r:'0px'});
  const frame=im=>{if(im.closest('.pic'))return;const s=getComputedStyle(im),b=D.createElement('span');b.className='pic photo';b.style.display=s.display==='block'?'block':'inline-block';if(s.display==='block')b.style.width=s.width===getComputedStyle(im.parentElement).width?'100%':'fit-content';put(b,{r:s.borderTopLeftRadius});im.replaceWith(b);b.append(im);im.classList.add('im')};
  if(g==='background'){root.style.background=paper;D.body.style.background='transparent'}
  if(g==='headline')for(const e of all(on)){const s=getComputedStyle(e);e.classList.add('title');put(e,{ink:s.color,bg:seen(e),lh:(parseFloat(s.lineHeight)/parseFloat(s.fontSize)||1.2).toFixed(3)})}
  if(g==='button')for(const e of all(on)){const s=getComputedStyle(e),c=clear(s.backgroundColor)?colors[0]:s.backgroundColor;put(e,{a:c,on:s.color,ink:getComputedStyle(e.parentElement).color,bg:seen(e.parentElement),rb:s.borderTopLeftRadius});e.classList.add('btn')}
  if(g==='picture')all(on).forEach(frame);
  if(g==='scroll')for(const e of all(on)){e.classList.add('sec');put(e,{bg:seen(e),ink:getComputedStyle(e).color});
    // cards: the first thing inside with three or more of the same kind next to each other
    const row=all('*',e).find(x=>x.children.length>2&&new Set([...x.children].map(c=>c.tagName)).size===1&&!/^(P|SPAN|svg)$/.test(x.tagName));row?.classList.add('row')}
  if(g==='gallery')for(const e of all(on)){const ims=all('img',e);e.replaceChildren(...ims.map((im,i)=>{const f=D.createElement('figure'),b=D.createElement('span'),t=D.createElement('figcaption');f.className='g';f.style.margin=0;b.className='pic photo';b.style.cssText='display:block;overflow:hidden';im.classList.add('im');b.append(im);t.textContent=im.alt;f.append(b,t);return f}));e.classList.add('gal','mixed')}
  if(g==='menu'){const e=D.querySelector(on);if(e){const L=all('a',e),b=L[0],box=D.createElement('div'),u=D.createElement('button');b?.classList.add('brand');box.className='links';box.append(...L.slice(1));u.type='button';u.className='burger';u.setAttribute('aria-expanded','false');u.innerHTML='<span>Menu</span><i></i>';if(b)e.replaceChildren(b,u,box);e.classList.add('nav')}}
  if(['cursor','opening'].includes(g)){all('img').forEach(im=>{const p=im.parentElement;if(!im.closest('.pic')){p.classList.add('pic');im.classList.add('im')}});if(!D.querySelector('.brand')){const b=D.createElement('span');b.className='brand';b.hidden=true;b.textContent=D.title||location.hostname;D.body.append(b)}}}
// The effects use short color names. On somebody else's page those could already mean something, so each gets a prefix
const ownNames=s=>s.replace(/--(?=(page|text|main|onmain|soft|onsoft|band|onband|darka|ondarka|banda|onbanda|softa|onsofta|ink|bg|a|on|r|rb|line|lh|pad|ease|out|spring|case|fh|fw|ft|fb|fs|gbg|gfg)\b(?!-))/g,'--gr-').replaceAll("'--'+n","'--gr-'+n");
function singleScript(id,site){const f=FX[id],g=slotOf(f.g),s=setFor(site),v=toneVars(s),colors=['main','onmain','soft','onsoft','band','onband'].map(k=>v[k]),spring=/--spring:(linear\([^;]*\))/.exec(SITE_CSS)[1];
  const base=':root{--ease:cubic-bezier(.2,.8,.2,1);--out:cubic-bezier(.16,1,.3,1);--spring:'+spring+';--case:none;--ft:0;--fw:700;--fh:inherit;--fb:inherit;--rb:99px}\n'+SINGLE_CSS[g](),fx=`{${[f.calm&&'calm:1',`css:${JSON.stringify(fxCSS(id))}`,fxRun(f)].filter(Boolean).join(',')}}`;
  return`// ${f.name}, made with Pastel. ${f.say}.
// Add it just before </body>:   <script src="${slug(f.name)}.js"${SINGLE_ON[g]?` data-on="${SINGLE_ON[g]}"`:''}></script>
(()=>{const me=document.currentScript,on=me?.dataset.on||${JSON.stringify(SINGLE_ON[g])},colors=${JSON.stringify(colors)};(me?.dataset.colors||'').split(',').forEach((c,i)=>{if(c.trim())colors[i*2]=c.trim()});
const base=${JSON.stringify(ownNames(base))};
${ownNames(singleSetup.toString())}
${ownNames(pastel.toString())}
const go=()=>{singleSetup(${JSON.stringify(g)},on,base,colors);pastel({${id}:${ownNames(fx)}},{${g}:${JSON.stringify(id)}})};
document.readyState==='complete'?go():addEventListener('load',go)})();
`}
// A small finished page, so people see the effect before they touch their own site
function singlePage(id,site,script){const f=FX[id],v=toneVars(setFor(site)),t=TYPES[site.type],pic=(i,n)=>{const c=[['main','soft'],['text','soft'],['soft','main'],['band','page'],['main','band'],['band','soft']][i].map(k=>v[k]);return`<img alt="${n}" width="600" height="600" src="data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 60 60"><rect width="60" height="60" fill="${c[0]}"/>${['<circle cx="30" cy="30" r="17"','<path d="M12 46 30 14l18 32z"','<rect x="15" y="15" width="30" height="30" rx="8"','<path d="M10 40a20 20 0 0 1 40 0z"','<path d="M30 11l19 19-19 19-19-19z"','<path d="M18 48V28a12 12 0 0 1 24 0v20z"'][i]} fill="${c[1]}"/></svg>`)}">`},P=['Sun','Hill','Stone','Bridge','Kite','Arch'];
  return`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(f.name)}</title>
<style>
*{box-sizing:border-box}
body{margin:0;background:${v.page};color:${v.text};font:400 18px/1.5 system-ui,sans-serif;overflow-x:clip}
nav{display:flex;gap:28px;align-items:center;padding:22px 5vw}nav a{color:inherit;text-decoration:none;font-weight:600}nav a:first-child{margin-right:auto;font-size:1.3em}
section{padding:12vh 5vw}.first{min-height:86vh;display:grid;align-content:center;justify-items:start;gap:26px}
h1{font-size:clamp(44px,9vw,132px);line-height:1;letter-spacing:-.03em;margin:0;max-width:11ch}h2{font-size:clamp(34px,5vw,72px);line-height:1.05;margin:0 0 5vh}p{margin:0;max-width:44ch}
.button{font:600 18px/1.2 system-ui,sans-serif;border:0;border-radius:99px;padding:20px 34px;background:${v.main};color:${v.onmain};cursor:pointer}
.color{background:${v.band};color:${v.onband}}.cards{display:grid;grid-template-columns:repeat(3,1fr);gap:24px}.cards img,.gallery img{display:block;width:100%;height:auto;border-radius:18px}
.gallery{display:grid;grid-template-columns:repeat(3,1fr);gap:24px}@media(max-width:700px){.cards{grid-template-columns:1fr}.gallery{grid-template-columns:1fr 1fr}nav{gap:16px}}
</style>
</head>
<body>
<nav><a href="#">${esc(site.name)}</a><a href="#cards">Cards</a><a href="#gallery">Gallery</a><a href="#end">End</a></nav>
<main>
<section class="first"><h1>${esc(f.name)}</h1><p>${esc(f.say)}. Scroll, point and press to try it.</p><button class="button" type="button">Press me</button></section>
<section class="color" id="cards"><h2>Three cards</h2><div class="cards"><article>${pic(0,P[0])}<p>The first one</p></article><article>${pic(1,P[1])}<p>The second one</p></article><article>${pic(2,P[2])}<p>The third one</p></article></div></section>
<section id="gallery"><h2>A gallery</h2><div class="gallery">${P.map((n,i)=>pic(i,n)).join('')}</div></section>
<section class="color" id="end"><h2>The end</h2><button class="button" type="button">Press me too</button></section>
</main>
${script}
</body>
</html>
`}
const SINGLE_HELP={headline:'Your headings. The script looks for h1 and h2.',button:'Your buttons. The script looks for button and .button.',picture:'Your pictures. The script looks for every img.',scroll:'The big blocks of your page. The script looks for section.',gallery:'A box with pictures in it. The script looks for class="gallery" and uses the alt text of each img as its name.',menu:'Your menu. The script looks for nav. The first link in it becomes the logo.',background:'',cursor:'',opening:''};
function singleFiles(id,site){const f=FX[id],n=slug(f.name)+'.js',on=SINGLE_ON[slotOf(f.g)],tag=x=>`<script src="${n}"${x}></script>`;
  return{[n]:singleScript(id,site),'example.html':singlePage(id,site,tag('')),'How to use it.txt':`${f.name}: ${f.say}.

See it first: double-click example.html.

Put it on your website
1. Copy ${n} next to your page.
2. Add this line just before </body>:

   ${tag('')}

That is all. No other files are needed.
${on?`
What it changes
${SINGLE_HELP[slotOf(f.g)]} To choose something else, name it the way you would in CSS:

   ${tag(` data-on="${f.g==='gallery'?'#photos':f.g==='menu'?'header nav':'.special'}"`)}
`:''}
Colors
It reads the paper and text color from your page. The three extra colors come from Pastel. To use your own:

   ${tag(' data-colors="#c41a3a,#f5d5d2,#2c7153"')}

Good to know
- People who turn off motion on their device get a calm version, or none.
- Inside your page it adds class names such as title, btn, pic and sec. If your styles already use those names, check that nothing changed.
- Use one Pastel effect of each kind on a page.
`}}
const packSingle=(id,site)=>zip(Object.entries(singleFiles(id,site)));
