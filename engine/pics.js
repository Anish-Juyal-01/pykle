'use strict';
// Pictures are stored as light, not color: seven grey layers that say how much of each site color shows at every point.
// Any color set can be poured in later. pics/<id>.js fills PICS.
const PICS={};
const PICTURES={umbrella:'Umbrella',cloud:'Cloud',boot:'Boot',phone:'Phone',key:'Key',pin:'Map pin',glasses:'Sunglasses',pencil:'Pencil',books:'Books',flower:'Flower',blocks:'Blocks',rainbow:'Rainbow',vase:'Vase',cup:'Cup',bowls:'Bowls',bottle:'Bottle',teapot:'Teapot',boat:'Boat',speaker:'Speaker',record:'Record',ball:'Ball',house:'House',stairs:'Stairs',chair:'Chair',lamp:'Lamp',tree:'Tree',donut:'Donut',cone:'Ice cream',camera:'Camera',can:'Drink can',cassette:'Cassette',plane:'Paper plane',candle:'Candle',fish:'Fish',clock:'Clock',mountain:'Mountains',fir:'Christmas tree',gift:'Present',santa:'Santa hat',snowman:'Snowman'};
// Runs in a worker so choosing colors never makes the page stutter
function painter(){
  const kept={},dec=Float32Array.from({length:256},(_,i)=>(i/255)**2*1.8),lin=v=>(v/=255)<=.04045?v/12.92:((v+.055)/1.055)**2.4;
  const enc=Uint8Array.from({length:8192},(_,i)=>{let v=i/4096;v=v<.75?v:.75+.25*(1-Math.exp(-(v-.75)/.25));return Math.round(255*(v<=.0031308?12.92*v:1.055*v**(1/2.4)-.055))});
  const open=async url=>{const b=await createImageBitmap(await(await fetch(url)).blob()),S=b.width,x=new OffscreenCanvas(S,S*7).getContext('2d',{willReadFrequently:true});x.drawImage(b,0,0);
    const d=x.getImageData(0,0,S,S*7).data,g=new Uint8Array(S*S*7);for(let i=0;i<g.length;i++)g[i]=d[i*4];return{S,g}};
  onmessage=async({data:{id,url,cols,step,small}})=>{try{
    const{S,g}=await(kept[id]||=open(url)),W=Math.floor(S/step),A=S*S,cv=new OffscreenCanvas(W,W),x=cv.getContext('2d',{willReadFrequently:true}),im=x.createImageData(W,W),D=im.data,C=cols.map(h=>[1,3,5].map(i=>lin(parseInt(h.slice(i,i+2),16))));
    for(let y=0,e=0;y<W;y++)for(let q=0;q<W;q++,e+=4){const i=y*step*S+q*step,al=g[i+A*6];if(!al)continue;let R=dec[g[i+A*5]],G=R,B=R;
      for(let k=0;k<5;k++){const w=dec[g[i+A*k]];if(w){R+=w*C[k][0];G+=w*C[k][1];B+=w*C[k][2]}}
      const u=255/al*4096;D[e]=enc[Math.min(8191,R*u|0)];D[e+1]=enc[Math.min(8191,G*u|0)];D[e+2]=enc[Math.min(8191,B*u|0)];D[e+3]=al}
    x.putImageData(im,0,0);postMessage({blob:await cv.convertToBlob(small?{type:'image/webp',quality:.9}:{type:'image/png'})})
  }catch(err){postMessage({err:String(err)})}}}
// Which site color each part of the object takes. Four ways to dress the same thing.
const TURNS=[['a','b','c','ink','bg'],['c','bg','a','ink','b'],['b','a','ink','c','bg'],['ink','a','b','bg','c']];
const painters=[],waiting=[[],[],[],[]],painted=new Map();
// One picture at a time per worker, newest request first, so a quick run of choices ends on the last one
function nextPicture(w){const p=painters[w];if(p.job||!waiting[w].length)return;p.job=waiting[w].pop();p.postMessage(p.job.ask)}
const load=id=>PICS[id]?Promise.resolve():(load[id]||=new Promise((ok,no)=>{const s=document.createElement('script');s.src=(load.base||'')+'pics/'+id+'.js';s.onload=ok;s.onerror=()=>{delete load[id];no(Error('Could not load the picture '+id))};document.head.append(s)}));
// A picture as sites keep it: object/turn/set. Without a set it wears the colors of the site
const dressOf=(v,set)=>{const own=v.split('/')[2]||'';return Object.hasOwn(COLORS,own)?setOf(own):set},paintOf=(v,set,size,small)=>paint(v.split('/')[0],dressOf(v,set),+v.split('/')[1]||0,size,small);
// small: slower to make, much lighter to download
async function paint(name,set,turn=0,size='',small=false){const id=size==='s'?'s/'+name:name,step=1,cols=TURNS[turn%4].map(k=>set[k]),key=[id,small,...cols].join();if(painted.has(key))return painted.get(key);
  const p=(async()=>{await load(id);const i=Object.keys(PICTURES).indexOf(name),w=(i<0?name.charCodeAt(name.length-1):i)%4;if(!painters[w]){painters[w]=new Worker(URL.createObjectURL(new Blob(['('+painter+')()'],{type:'text/javascript'})));painters[w].onmessage=({data})=>{const{ok,no}=painters[w].job;painters[w].job=null;data.err?no(Error(data.err)):ok(data.blob);nextPicture(w)}}
    const blob=await new Promise((ok,no)=>{waiting[w].push({ok,no,ask:{id,url:PICS[id],cols,step,small}});nextPicture(w)});return{blob,url:URL.createObjectURL(blob)}})();
  painted.set(key,p);p.catch(()=>painted.delete(key));
  // shortcut: keeps the last 240 painted pictures, older ones are painted again when needed
  if(painted.size>240){const[k,v]=painted.entries().next().value;painted.delete(k);v.then(o=>setTimeout(()=>URL.revokeObjectURL(o.url),6e4),()=>{})}
  return p}
