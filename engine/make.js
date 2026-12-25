'use strict';
// Turns a site into files. The preview and the download both come from here, so they cannot differ.
function fxCSS(id){let css=FX[id].css||'',top='';for(let i;(i=css.search(/@(keyframes|property)\b/))>=0;){let d=0,j=css.indexOf('{',i);do{if(css[j]==='{')d++;if(css[j]==='}')d--;j++}while(d);top+=css.slice(i,j)+'\n';css=css.slice(0,i)+css.slice(j)}return top+(css.trim()?`:root.fx-${id}{${css}}`:'')}
// An effect as code. Recipes bring their engine along, so nothing else is needed to run one
const fxRun=f=>{if(f.eng)return`run:k=>(${ENG[f.eng]})(k,${JSON.stringify(f.frag?{...f.p,frag:FRAG[f.frag]}:f.p||{})})`;const r=f.run?.toString();return r&&(r.startsWith('function')?'run:'+r:r)};
const fxJS=ids=>'{'+ids.map(id=>`${id}:{${[FX[id].calm&&'calm:1',fxRun(FX[id])].filter(Boolean).join(',')}}`).join(',\n')+'}';
// The builder's page asks for effects one at a time, when they are chosen
function fxSource(id){const f=Object.hasOwn(FX,id)&&FX[id];return f?`{${[f.calm&&'calm:1',f.once&&'once:1',`css:${JSON.stringify(fxCSS(id).replace(/(?<!hover):hover/g,':is(:hover,.hov)'))}`,fxRun(f)].filter(Boolean).join(',')}}`:''}
const chosen=site=>GROUPS.map(g=>site.fx[g]).filter(id=>FX[id]);
// What search results and shared links say comes from the page itself, so it is never left over from the starting design
const words=site=>esc(site.sections.flatMap(s=>[s,...(s.add||[])]).find(s=>s.text)?.text||site.name);
const setFor=site=>typeof site.colors==='string'?setOf(site.colors):site.colors;
// Every picture the page needs, as [value, size]
function picsOf(site){const out=new Map(),add=(v,size='')=>{if(v&&out.get(v)!=='')out.set(v,size)};pen(site,{});bodyHTML(site,{src:(v,size)=>{add(v,size);return''}});return[...out]}

// The page inside the builder: effects come when they are chosen, everything is marked so it can be pointed at
function previewHTML(site,src){return`<!doctype html><html lang="en" style="${esc(varsCSS(site))}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(site.name)}</title>
<link rel="stylesheet" href="${esc(fontsURL(site.type))}"><style>${SITE_CSS}\n${FILM_CSS}</style><style>${moveCSS(Object.keys(MOVES))}html.dragging [data-move],html.dragging [data-move]>*{animation-play-state:paused!important}</style><style id="tools"></style></head><body>${bodyHTML(site,{edit:true,src})}
<script>${pastel}\nwindow.fetchFx=id=>{const s=parent.fxSource(id);return s&&(0,eval)('('+s+')')};window.GR=pastel({},{},true);window.ownMoves=${ownMoves};ownMoves();window.ownVideos=${ownVideos};ownVideos(true);frameElement?.dispatchEvent(new Event('ready'));</script></body></html>`}

// The finished page
function siteFiles(site,{fonts,src}){const ids=chosen(site),cls=ids.map(i=>`fx-${i} g-${FX[i].g}`).join(' '),set=setFor(site),picks=Object.fromEntries(GROUPS.filter(g=>FX[site.fx[g]]).map(g=>[g,site.fx[g]]));
  return{'index.html':`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(site.name)}${site.sections[0]?.title?': '+esc(site.sections[0].title.replace(/\.$/,'')):''}</title>
<meta name="description" content="${words(site)}">
<meta property="og:title" content="${esc(site.name)}">
<meta property="og:description" content="${words(site)}">
<meta name="theme-color" content="${set.bg}">
<link rel="icon" href="data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="${set.a}"/><text x="16" y="23" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="800" font-size="20" fill="${set.on}">${esc((site.name||'G').trim()[0].toUpperCase())}</text></svg>`)}">
<link rel="stylesheet" href="style.css">
<script>if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.className='${cls}'</script>
</head>
<body>
${bodyHTML(site,{src})}
<script src="script.js" onerror="document.documentElement.className=''"></script>
</body>
</html>
`,'style.css':`${fonts||`@import url('${fontsURL(site.type)}');`}\n:root{${varsCSS(site)}}\n${SITE_CSS}\n${hasFilm(site)?FILM_CSS+'\n':''}${ids.map(fxCSS).join('\n')}\n${moveCSS(movesOf(site))}\n`,
  'script.js':`// Made with Pastel. Only the effects this site uses are in here.\n${pastel}\npastel(${fxJS(ids)},${JSON.stringify(picks)});\n${movesOf(site).length?`(${ownMoves})();\n`:''}${hasFilm(site)?`(${ownVideos})();\n`:''}`}}
