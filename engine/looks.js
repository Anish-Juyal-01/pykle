'use strict';
// Everything a site can wear: color sets, type pairs and corners.
// bg page, ink words, a main color, on words on main, b soft color, c band color, con words on band
const COLORS={
  storm:['Storm','#1b2a38','#f3eedf','#f6c035','#1b2a38','#efe8d6','#35607a','#ffffff'],
  lychee:['Lychee','#f8d5d2','#3a0b1b','#c4193a','#fff5f1','#fff5f1','#2c7153','#ffffff'],
  paddy:['Paddy','#dce8be','#15301d','#2e6e3c','#f9fbf0','#f4f7e6','#f08b2b','#15301d'],
  ink:['Ink','#f5f5f2','#121212','#121212','#f5f5f2','#dcdcd6','#3b55f6','#ffffff'],
  mango:['Mango','#ffb52b','#2b1500','#b93216','#fff7e6','#fff1cf','#0c6a4e','#fff1cf'],
  reef:['Reef','#0b5f66','#e9fff6','#ff7f62','#2a0f08','#ffe9dc','#083f47','#e9fff6'],
  beet:['Beet','#3d0f2d','#ffe6ef','#ff6f9b','#2a0718','#ffd2df','#f2b705','#2a0718'],
  chalk:['Chalk','#eef1f6','#14213d','#2b50c8','#ffffff','#c9d6f2','#14213d','#eef1f6'],
  clay:['Clay','#f1e3d6','#3b1d12','#a83c18','#fff6ee','#e2bfa2','#3f5a4a','#f8f0e7'],
  fig:['Fig','#efe9f5','#241436','#5b2a86','#ffffff','#d5c2e8','#c8e05a','#241436'],
  soda:['Soda','#d9f3ff','#08263a','#c81a50','#ffffff','#ffffff','#0a5f8a','#ffffff'],
  ember:['Ember','#2a0f0c','#ffe9d6','#ff8a3c','#2a0f0c','#f3cfae','#7c1f1a','#fff3e8'],
  volt:['Volt','#d6f545','#1b2210','#1b2210','#e6ff6b','#f6ffd2','#3c4bd0','#ffffff'],
  mint:['Mint','#c4efdb','#0c2f2a','#c8321f','#fff6f0','#eafff4','#146152','#ffffff'],
  paper:['Paper','#fbfaf5','#15130f','#d3281d','#ffffff','#ffd84a','#15130f','#fbfaf5'],
  night:['Night','#15132e','#efeaff','#ffb3e2','#2b0d24','#cfc6fb','#4a37b8','#ffffff'],
  peach:['Peach','#ffdcc9','#401a12','#a3264f','#fff3ee','#fff4ea','#1d6a72','#ffffff'],
  pine:['Pine','#12291f','#eaf3e4','#e8c547','#12291f','#cfe0c3','#2f5d46','#f4f9f0'],
  tomato:['Tomato','#ff7354','#1f0501','#1f0501','#ffe3d6','#ffd9c7','#123c69','#ffffff'],
  lemon:['Lemon','#ffe14d','#1f1a05','#c4241a','#ffffff','#fff6c9','#1f4fd8','#ffffff'],
  bubble:['Bubblegum','#ff9ecb','#33061f','#b80f3a','#ffffff','#ffe3f0','#3d1aa8','#ffffff'],
  sky:['Sky','#6ec6ff','#04203a','#04203a','#d9f0ff','#dff3ff','#ffd23f','#04203a'],
  lime:['Lime','#a8e05f','#12260a','#5b1fa6','#ffffff','#e6f9cc','#12260a','#e6f9cc'],
  coral:['Coral','#ff8f7a','#2e0a0c','#2e0a0c','#ffe4dc','#ffe1d8','#0d5f63','#ffffff'],
  orchid:['Orchid','#c79bff','#1d0738','#1d0738','#eadcff','#efe4ff','#e8ff5a','#1d0738'],
  aqua:['Aqua','#4fe0d2','#04272a','#b3174f','#ffffff','#d6faf5','#0a3f8f','#ffffff'],
  papaya:['Papaya','#ff9a3d','#2b1002','#4a1580','#ffffff','#ffe6cc','#0f5c4d','#ffffff'],
  lilac:['Lilac','#e6dcff','#231445','#6a3fd0','#ffffff','#f6f1ff','#f7a9c4','#231445'],
  butter:['Butter','#fff1c2','#33260a','#1f6a54','#ffffff','#ffe08a','#e8704a','#1c0d05'],
  blush:['Blush','#ffe3e6','#3b1220','#b3325f','#ffffff','#ffc9d2','#4a5a2c','#ffffff'],
  sage:['Sage','#dfe8da','#1d2b20','#39694c','#ffffff','#c2d4b8','#e9b44c','#1d2b20'],
  cloud:['Cloud','#e4edf5','#16283a','#2f6690','#ffffff','#c8dbea','#f4845f','#2b0f06'],
  rosewater:['Rosewater','#f7d9e3','#3a1030','#7a2a6a','#ffffff','#fdeef3','#ffb347','#3a1030'],
  pistachio:['Pistachio','#e3f0b8','#25300c','#8a2f4f','#ffffff','#f4fadd','#3f6b2f','#ffffff'],
  seafoam:['Seafoam','#d2f0ec','#0e3238','#0f6d74','#ffffff','#f0fbf9','#ff9e80','#3a1006'],
  cinema:['Cinema','#170a0c','#fbe9df','#ff5450','#1d0506','#f3cdb9','#5e1224','#ffffff'],
  neon:['Neon','#0d0d12','#f1f3ff','#39ff9c','#03200f','#d4d7ff','#6b2bff','#ffffff'],
  ocean:['Ocean','#071c34','#e5f2ff','#4dc4ff','#04172b','#bfdcf5','#0f4c81','#ffffff'],
  plum:['Plum','#2b1033','#fbeaff','#ffb84d','#2b1033','#e7c8f0','#7a2d7f','#ffffff'],
  moss:['Moss','#1f2413','#f2f3dc','#c8e34a','#1f2413','#dfe3b4','#5a6b2a','#ffffff'],
  cocoa:['Cocoa','#2b1a12','#fbeee1','#ff9f80','#2b120a','#eccfb5','#1f5a5a','#ffffff'],
  terracotta:['Terracotta','#eeb095','#2b0f07','#7a1f12','#ffeee3','#fbe0cf','#2f4a3c','#ffffff'],
  olive:['Olive','#e8e3c3','#2a2a12','#5f6420','#ffffff','#d3cc94','#a8431f','#ffffff'],
  desert:['Desert','#f3d9b1','#3d2009','#a83c14','#ffffff','#fbeed6','#2c5f73','#ffffff'],
  rust:['Rust','#f0e0d0','#32150c','#9c3d10','#ffffff','#e5b890','#243b4a','#ffffff'],
  wheat:['Wheat','#f0dc9c','#33260a','#33260a','#f7e9bf','#fbf2d4','#9a3b2c','#ffffff'],
  forest:['Forest','#cfd9c0','#16261a','#1f5132','#ffffff','#e9efdf','#cc6a34','#1d0a02'],
  stone:['Stone','#dedad2','#23211d','#5b4a3a','#ffffff','#f1eee8','#2e5e5a','#ffffff'],
  spice:['Spice','#ffcf8a','#35130a','#8f1d2c','#ffffff','#fff0d8','#3e4a12','#ffffff'],
  cedar:['Cedar','#e6cdb8','#301509','#31573f','#ffffff','#f6e8dc','#8c2f1b','#ffffff'],
  honey:['Honey','#f7c65b','#2c1a02','#2c1a02','#ffe5a6','#fff1cc','#6b2d5c','#ffffff'],
  news:['News','#f4f1ea','#191816','#191816','#f4f1ea','#e0dacd','#b3261e','#ffffff'],
  steel:['Steel','#e7eaee','#1a2027','#0f62c9','#ffffff','#cfd6de','#1a2027','#ffffff'],
  noir:['Noir','#0f0f0f','#f7f7f4','#f7f7f4','#0f0f0f','#cfcfca','#3a3a3a','#ffffff'],
  swiss:['Swiss','#ffffff','#111111','#d11a1a','#ffffff','#ececec','#111111','#ffffff'],
  blueprint:['Blueprint','#1746a2','#ffffff','#ffd84a','#1c1a00','#dbe6ff','#0d2a66','#ffffff'],
  cobalt:['Cobalt','#f3f5ff','#0d1440','#2536d9','#ffffff','#d5dbff','#ff7a50','#240a02'],
  pinstripe:['Pinstripe','#ffffff','#171717','#c81a62','#ffffff','#ffe1ec','#171717','#ffffff'],
  fog:['Fog','#eceef0','#20262b','#40525f','#ffffff','#d5dbe0','#e0b13c','#20262b'],
  ivory:['Ivory','#fffdf3','#20301f','#1d6b45','#ffffff','#e7f0d0','#f2b33d','#20301f']};
const COLOR_FAMS={Bright:['mango', 'volt', 'soda', 'tomato', 'lemon', 'bubble', 'sky', 'lime', 'coral', 'orchid', 'aqua', 'papaya'],Soft:['lychee', 'mint', 'peach', 'fig', 'lilac', 'butter', 'blush', 'sage', 'cloud', 'rosewater', 'pistachio', 'seafoam'],Dark:['storm', 'reef', 'beet', 'ember', 'night', 'pine', 'cinema', 'neon', 'ocean', 'plum', 'moss', 'cocoa'],Earthy:['clay', 'paddy', 'terracotta', 'olive', 'desert', 'rust', 'wheat', 'forest', 'stone', 'spice', 'cedar', 'honey'],Clean:['ink', 'paper', 'chalk', 'news', 'steel', 'noir', 'swiss', 'blueprint', 'cobalt', 'pinstripe', 'fog', 'ivory']};
const ROLES=['bg','ink','a','on','b','c','con'];
const setOf=id=>Object.fromEntries(ROLES.map((r,i)=>[r,COLORS[id][i+1]]));
const HEX=/^#[0-9a-f]{6}$/i;

const lin=v=>(v/=255)<=.04045?v/12.92:((v+.055)/1.055)**2.4,rgbOf=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const light=h=>{const[r,g,b]=rgbOf(h).map(lin);return .2126*r+.7152*g+.0722*b};
const contrast=(p,q)=>{const[a,b]=[light(p),light(q)].sort((x,y)=>y-x);return(a+.05)/(b+.05)};
function toLch(h){const[r,g,b]=rgbOf(h).map(lin),l=Math.cbrt(.4122214708*r+.5363325363*g+.0514459929*b),m=Math.cbrt(.2119034982*r+.6806995451*g+.1073969566*b),s=Math.cbrt(.0883024619*r+.2817188376*g+.6299787005*b),
  A=1.9779984951*l-2.428592205*m+.4505937099*s,B=.0259040371*l+.7827717662*m-.808675766*s;return[.2104542553*l+.793617785*m-.0040720468*s,Math.hypot(A,B),Math.atan2(B,A)]}
function toHex(L,C,H){const a=Math.cos(H)*C,b=Math.sin(H)*C,l=(L+.3963377774*a+.2158037573*b)**3,m=(L-.1055613458*a-.0638541728*b)**3,s=(L-.0894841775*a-1.291485548*b)**3;
  return'#'+[4.0767416621*l-3.3077115913*m+.2309699292*s,-1.2684380046*l+2.6097574011*m-.3413193965*s,-.0041960863*l-.7034186147*m+1.707614701*s].map(v=>Math.round(255*Math.min(1,Math.max(0,v<=.0031308?12.92*v:1.055*v**(1/2.4)-.055))).toString(16).padStart(2,'0')).join('')}
const readable=(on,...tries)=>tries.reduce((p,q)=>contrast(q,on)>contrast(p,on)?q:p);
// One brand color in, a whole readable set out. The page can be light, wear the color itself, or be dark
function makeSet(brand,mood='light'){const[L,C,H]=toLch(brand),k=Math.min(C,.2);
  if(mood==='color'){const bg=toHex(Math.max(.8,Math.min(L,.88)),Math.min(k,.14),H),ink=toHex(.2,Math.min(k,.05),H),a=toHex(.42,Math.min(k+.02,.15),H+2.7),c=toHex(.34,Math.min(k+.02,.1),H+1.6);return{bg,ink,a,on:'#ffffff',b:toHex(.95,Math.min(k*.4,.04),H),c,con:'#ffffff'}}
  if(mood==='dark'){const a=toHex(Math.max(.72,L),k,H);return{bg:toHex(.2,Math.min(k,.05),H),ink:toHex(.96,Math.min(k,.02),H),a,on:readable(a,'#ffffff','#101010'),b:toHex(.88,Math.min(k*.5,.06),H),c:toHex(.4,Math.min(k,.11),H+1.2),con:'#ffffff'}}
  const bg=toHex(.955,Math.min(k,.03),H),ink=toHex(.22,Math.min(k,.06),H);
  let c=toHex(.42,Math.min(k*.8,.11),H+2.5);const a=brand,on=readable(a,'#ffffff','#000000');if(contrast(c,'#ffffff')<4.5)c=toHex(.36,.08,H+2.5);
  return{bg,ink,a,on,b:toHex(.86,Math.min(k*.6,.08),H),c,con:'#ffffff'}}

// [name, headline font, weight, tracking, text font, Google Fonts query, size, line height, capitals]
const TYPES={
  bold:['Bold','Bricolage Grotesque',800,'-.045em','Bricolage Grotesque','Bricolage+Grotesque:opsz,wght@12..96,400;12..96,600;12..96,800',1,.95],
  soft:['Soft','Caprasimo',400,'-.025em','Figtree','Caprasimo&family=Figtree:wght@400;600',.94,1],
  loud:['Loud','Anton',400,'-.005em','Archivo','Anton&family=Archivo:wght@400;600',1.16,1.02,1],
  quiet:['Quiet','Newsreader',500,'-.04em','Newsreader','Newsreader:opsz,wght@6..72,400;6..72,500;6..72,600',1.06,.98],
  wide:['Wide','Unbounded',700,'-.05em','Figtree','Unbounded:wght@700&family=Figtree:wght@400;600',.76,1.04],
  tall:['Tall','Big Shoulders',800,'-.015em','Figtree','Big+Shoulders:opsz,wght@10..72,800&family=Figtree:wght@400;600',1.3,.9,1],
  typed:['Typed','Martian Mono',600,'-.075em','Martian Mono','Martian+Mono:wght@400;600',.76,1.06],
  grand:['Grand','Bodoni Moda',700,'-.04em','Outfit','Bodoni+Moda:opsz,wght@6..96,700&family=Outfit:wght@400;600',1.02,.98],
  chunky:['Chunky','Bagel Fat One',400,'-.015em','Figtree','Bagel+Fat+One&family=Figtree:wght@400;600',1,.98],
  heavy:['Heavy','Boldonse',400,'-.035em','Figtree','Boldonse&family=Figtree:wght@400;600',.6,1.42],
  crisp:['Crisp','Familjen Grotesk',700,'-.055em','Familjen Grotesk','Familjen+Grotesk:wght@400;600;700',1.04,.94]};
const fontsURL=(...ids)=>'https://fonts.googleapis.com/css2?family='+ids.map(i=>TYPES[i][5]).join('&family=')+'&display=swap';

// [name, corners of cards, corners of buttons, outline]
const CORNERS={sharp:['Sharp','0px','0px','0px'],soft:['Soft','14px','10px','0px'],round:['Round','32px','99px','0px'],lined:['Outlined','5px','5px','2px']};


// The variables one color set turns into. Every tone is checked so its words stay readable.
function toneVars(set){const soft=readable(set.b,set.ink,set.bg),da=contrast(set.a,set.ink)>=3?[set.a,set.on]:[set.bg,set.ink],ba=contrast(set.a,set.c)>=3?[set.a,set.on]:[set.con,set.c],sa=contrast(set.a,set.b)>=3?[set.a,set.on]:[soft,set.b];
  return{page:set.bg,text:set.ink,main:set.a,onmain:set.on,soft:set.b,onsoft:soft,band:set.c,onband:set.con,darka:da[0],ondarka:da[1],banda:ba[0],onbanda:ba[1],softa:sa[0],onsofta:sa[1]}}
