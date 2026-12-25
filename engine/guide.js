'use strict';
// The guide: speaks up when choices fight each other, and offers a one-click fix. It never blocks anything.
const hasSection=(site,kind)=>site.sections.some(s=>s.kind===kind);
function guide(site){const tips=[],on=GROUPS.map(g=>site.fx[g]).filter(id=>FX[id]),stars=on.filter(id=>FX[id].star),names=a=>a.map(i=>FX[i].name).join(', ').replace(/, ([^,]*)$/,' and $1');
  if(stars.length>3){const drop=['cursor','menu','headline','scroll','opening','background','gallery'].find(g=>FX[site.fx[g]]?.star);tips.push({say:`${names(stars)} all want to be the star. Pages feel better with three or fewer.`,label:`Calm ${FX[site.fx[drop]].name}`,fix:s=>{s.fx[drop]=''}})}
  if(['trail','ink'].includes(site.fx.cursor)&&['stretch','piano'].includes(site.fx.headline))stars.length>3||site.fx.cursor==='ink'&&tips.push({say:'Ink covers the headline just as it reacts to the pointer. Let one of them have it.',label:'Remove Ink',fix:s=>{s.fx.cursor=''}});
  const edged=site.fx.edge||site.sections.some(s=>FX[s.edge]),toned=s=>s.kind!=='opening'&&(s.tone||'page')!=='page';
  if(edged&&!site.sections.some(toned))tips.push({say:'Edges show where a section has its own color, and every section here is plain.',label:'Color a section',fix:s=>{const L=s.sections.filter(x=>x.kind!=='opening');(L[1]||L[0]||(s.fx.edge='',{})).tone='soft'}});
  else if(edged&&site.fx.scroll==='shift')tips.push({say:'Changing color paints the whole page at once, so section edges disappear.',label:'Calm Changing color',fix:s=>{s.fx.scroll=''}});
  const o=site.sections[0];if(o?.kind==='opening'&&o.design===4&&(o.title||'').length>44)tips.push({say:'The poster opening works best with fewer than eight words.',label:'Use Side by side',fix:s=>{s.sections[0].design=0}});
  if(site.fx.gallery&&!hasSection(site,'gallery'))tips.push({say:`You chose ${FX[site.fx.gallery].name}, but the page has no gallery yet.`,label:'Add a gallery',fix:s=>{s.sections.splice(Math.max(1,s.sections.length-2),0,{id:newId(),kind:'gallery',design:0,...structuredClone(SECTIONS.gallery.blank)})}});
  const ids=site.sections.map(s=>anchor(site,s)),buttons=s=>s.sections.flatMap(x=>[x,...(x.add||[])]),dead=buttons(site).find(s=>s.button&&/^#/.test(safeLink(s.link||'#contact'))&&!ids.includes(safeLink(s.link||'#contact').slice(1)));
  if(dead)tips.push({say:`The button “${dead.button}” leads nowhere yet.`,label:ids.includes('contact')?'Send it to Contact':'Add a contact section',fix:s=>{const d=buttons(s).find(x=>x.id===dead.id);if(!ids.includes('contact'))s.sections.splice(s.sections.at(-1).kind==='footer'?-1:s.sections.length,0,{id:newId(),kind:'contact',design:0,...structuredClone(SECTIONS.contact.blank)});d.link='#contact'}});
  const dim=dimWords(site)[0];if(dim)tips.push({say:`“${dim.say.length>40?dim.say.slice(0,38)+'…':dim.say}” is hard to read in that color.`,label:'Use the usual color',fix:s=>{const x=s.sections.find(y=>y.id===dim.sec),o=dim.add?x.add.find(a=>a.id===dim.add):x.at[dim.key];delete o.color;if(!dim.add&&!Object.keys(o).length)delete x.at[dim.key]}});
  return tips}
// Words with their own color that disappear into the color of their section
// shortcut: only knows the section's own color, not cards, pictures or moving backgrounds under the words
function dimWords(site){const v=toneVars(setFor(site)),T={page:[v.page,v.text,v.main],color:[v.band,v.onband,v.banda],main:[v.main,v.onmain,v.onmain],soft:[v.soft,v.onsoft,v.softa],dark:[v.text,v.page,v.darka]};
  return site.sections.flatMap(s=>{const[bg,ink,a]=T[SECTIONS[s.kind].designs[s.design]?.[2]||s.tone||'page'],hue=c=>HEX.test(c)?c:{accent:a,soft:v.soft,band:v.band,ink}[c],bad=o=>hue(o?.color)&&contrast(hue(o.color),bg)<2.6;
    return[...['title','text'].filter(k=>s[k]&&bad(s.at?.[k])).map(key=>({sec:s.id,key,say:s[key]})),...(s.add||[]).filter(x=>(x.kind==='title'||x.kind==='text')&&bad(x)).map(x=>({sec:s.id,add:x.id,say:x[x.kind]}))]})}
// Made-up details people should replace before going live
function blanks(site){const t=JSON.stringify(site.sections),b=[];if(/you@example\.com/.test(t))b.push('your email');if(/12 Example Street/.test(t))b.push('your address');if(/000 000 0000/.test(t))b.push('your phone number');if(/https:\/\/example\.com/.test(t))b.push('your ticket link');if(/Put a question people|Put a real customer|Their name, their town|Put your (dates|parking)/.test(t))b.push('the lines that start with “Put”');if(/Say the one thing people should|The first reason|Say why you started, in one/.test(t))b.push('the example words');return b}

// Opens a saved site. The file may have been changed by anyone, so only known values get through.
function openSite(text){let j;try{j=JSON.parse(text)}catch{throw Error('That file is not a Pastel site. Look for pastel.json in your download.')}
  if(!j||j.v!==1||!Array.isArray(j.sections)||!j.sections.length)throw Error('That file is not a Pastel site. Look for pastel.json in your download.');
  const str=(v,n=600)=>typeof v==='string'?v.slice(0,n):'',base=startSite(Object.hasOwn(STARTS,j.kind)?j.kind:'product'),own={};
  for(const[k,v]of Object.entries(j.own||{}).slice(0,60))if(/^[\w-]{1,24}$/.test(k)&&typeof v==='string'&&/^data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(v))own[k]=v;
  const pic=v=>{if(typeof v!=='string')return'';if(v.startsWith('own:'))return Object.hasOwn(own,v.slice(4))?v:'';const[a,b]=v.split('/');if(!Object.hasOwn(PICTURES,a))return'';const c=v.split('/')[2]||'',t=/^[1-3]$/.test(b)?b:'';return a+(Object.hasOwn(COLORS,c)?`/${t||0}/${c}`:t?'/'+t:'')};
  const set=j.colors&&typeof j.colors==='object'&&ROLES.every(r=>HEX.test(j.colors[r]))?Object.fromEntries(ROLES.map(r=>[r,j.colors[r]])):Object.hasOwn(COLORS,j.colors)?j.colors:base.colors;
  const seen=new Set(),num=(v,a,b)=>Number.isFinite(v)?Math.min(b,Math.max(a,v)):undefined,tidy=o=>Object.fromEntries(Object.entries(o).filter(e=>e[1]!==undefined&&e[1]!==''));
  const spot=(o,a,b)=>tidy({x:num(o.x,a,b),y:num(o.y,a,b),z:num(o.z,.3,4),r:num(o.r,-180,180),px:num(o.px,a,b),py:num(o.py,a,b),pz:num(o.pz,.3,4)}),known=(set,v)=>typeof v==='string'&&Object.hasOwn(set,v)?v:'',hue=v=>typeof v==='string'&&HEX.test(v)?v:known(SHAPE_COLORS,v),look=o=>tidy({color:hue(o.color),move:known(MOVES,o.move)});
  return{v:1,kind:base.kind,name:str(j.name,60)||base.name,colors:set,type:Object.hasOwn(TYPES,j.type)?j.type:base.type,corners:Object.hasOwn(CORNERS,j.corners)?j.corners:base.corners,
    // edges, lines and counters used to be kept under scrolling, so an effect goes where it belongs now
    fx:Object.fromEntries(GROUPS.map(g=>[g,[j.fx?.[g],...Object.values(j.fx||{})].find(v=>typeof v==='string'&&Object.hasOwn(FX,v)&&FX[v].g===g)||''])),own,
    sections:j.sections.slice(0,40).filter(s=>s&&Object.hasOwn(SECTIONS,s.kind)).map(s=>{let id=/^[\w]{1,20}$/.test(s.id)&&!seen.has(s.id)?s.id:newId();seen.add(id);const o={id,kind:s.kind,design:Number.isInteger(s.design)&&SECTIONS[s.kind].designs[s.design]?s.design:0};
      for(const k of['title','text','button','link','nav'])if(s[k])o[k]=str(s[k]);if(Object.hasOwn(TONES,s.tone))o.tone=s.tone;if(s.edge==='none'||known(FX,s.edge)&&FX[s.edge].g==='edge')o.edge=s.edge;if(pic(s.pic))o.pic=pic(s.pic);if(Array.isArray(s.pics))o.pics=s.pics.slice(0,6).map(pic).filter(Boolean);
      if(Array.isArray(s.items))o.items=s.items.slice(0,40).filter(x=>x&&typeof x==='object').map(x=>{const y={t:str(x.t),p:str(x.p),x:str(x.x,60)};if(pic(x.pic))y.pic=pic(x.pic);return Object.fromEntries(Object.entries(y).filter(e=>e[1]))});
      if(s.at&&typeof s.at==='object'){const A=Object.entries(s.at).slice(0,200).filter(([k,v])=>/^(title|text|button|pic|pics\.\d|items\.\d{1,2}\.(t|p|x|pic))$/.test(k)&&v&&typeof v==='object').map(([k,v])=>[k,{...spot(v,-300,300),...look(v)}]);if(A.length)o.at=Object.fromEntries(A)}
      if(Array.isArray(s.add)){const A=s.add.slice(0,60).filter(x=>x&&typeof x==='object'&&known(ADDS,x.kind)).map(x=>{let id=/^[\w]{1,20}$/.test(x.id)&&!seen.has(x.id)?x.id:newId();seen.add(id);const v=x.kind==='pic'?pic(x.pic):x.kind==='shape'?known(SHAPES,x.shape):str(x[x.kind]);
        return{id,kind:x.kind,[x.kind]:v,...(x.kind==='button'?{link:str(x.link)}:x.kind==='shape'?{color:'accent'}:{}),x:50,y:50,z:1,r:0,...spot(x,0,100),...look(x)}}).filter(x=>x[x.kind]);if(A.length)o.add=A}
      return o})}}
