'use strict';
// Paints the backstage room with the site's colors, live on the graphics card.
// How long new colors take to cross the screen. The page in the mirror uses the same time.
const RIPPLE=1250;
// Christmas dresses the front page from 1 December to 2 January, by the visitor's own calendar. ?xmas=1 and ?xmas=0 show either one any day
const XMAS=(()=>{const q=new URLSearchParams(location.search).get('xmas'),d=new Date;return q?q==='1':d.getMonth()===11||d.getMonth()===0&&d.getDate()<=2})();
// The middles of the mirror's bulbs in the picture, worked out the way tools/room.html places them
function bulbs(name){const[hx,hy,mx,y0,y1]=name==='room-wide'?[10,5,5.05,1.72,7.1]:[5.4,7,2.65,3.1,8.9],nx=Math.round(mx*2/.85),ny=Math.round((y1-y0)/.85),B=[],k=16.64/16.5,add=(x,y)=>B.push(.5+x*k/hx/2,1-(hy*1.12+(y-hy*1.12)*k)/hy/2);
  for(let i=0;i<=nx;i++)add(-mx-.27+(mx*2+.54)*i/nx,y1+.27);for(let i=0;i<ny;i++)for(const s of[-1,1])add(s*(mx+.27),y0+.1+(y1+.17-y0)*i/ny);return{n:B.length/2,r:.18*k/hy/2,at:new Float32Array(B)}}
const ROOM={'room-wide':{w:2000,h:1000,m:[.2475,.29,.7525,.828]},'room-tall':{w:1080,h:1400,m:[.2546,.3643,.7454,.7786]}};
// Where the picture is cropped, and where its mirror lands on the screen
function roomBox(w,h){const name=w/h<.9?'room-tall':'room-wide',r=ROOM[name],k=Math.max(w/r.w,h/r.h),fx=w/(r.w*k),fy=h/(r.h*k),ox=(1-fx)/2,oy=(1-fy)*.35,X=a=>(a-ox)*r.w*k,Y=a=>(a-oy)*r.h*k;return{name,fit:[fx,fy,ox,oy],head:Y(r.m[1]-(name==='room-tall'?.0386:.054)),x:X(r.m[0]),y:Y(r.m[1]),w:X(r.m[2])-X(r.m[0]),h:Y(r.m[3])-Y(r.m[1])}}
// Not solid on purpose: Brave puts solid canvases on their own screen layer and then smears whatever is drawn above them
function makeRoom(cv){const gl=cv.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:false});if(!gl)return null;
  // Some browsers have the graphics chip switched off and draw with the processor instead, many times slower
  const chip=gl.getExtension('WEBGL_debug_renderer_info'),soft=/swiftshader|basic render|warp|llvmpipe|software/i.test(chip?gl.getParameter(chip.UNMASKED_RENDERER_WEBGL):'');
  const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);return x},P=gl.createProgram();
  gl.attachShader(P,sh(gl.VERTEX_SHADER,'#version 300 es\nout vec2 v;void main(){v=vec2(gl_VertexID&1,gl_VertexID>>1)*2.;gl_Position=vec4(v*2.-1.,0,1);}'));
  gl.attachShader(P,sh(gl.FRAGMENT_SHADER,`#version 300 es
precision highp float;in vec2 v;out vec4 o;uniform sampler2D T;uniform vec4 fit;uniform vec2 px;uniform float asp;uniform float lamp,wave,focus;uniform vec4 rim;uniform vec2 bulb[32];uniform vec2 xmas;uniform vec3 A,B,C,I,G,A0,B0,C0,I0,G0;
float at(vec2 p,float c,float r){p=clamp(p,px,1.-px);return textureLod(T,vec2((p.x+c)*.5,(p.y+r)*.25),0.).r;}
float un(float x){return x*x*1.8;}
void main(){vec2 p=vec2(v.x,1.-v.y)*fit.xy+fit.zw;
 // new colors spread from the screen in the middle, pushing a ripple ahead of them
 vec2 mid=(rim.xy+rim.zw)*.5,away=(p-mid)*vec2(asp,1);float far=length(away),behind=wave-far,ring=wave>0.&&wave<1.6?exp(-behind*behind*90.)*smoothstep(1.6,1.,wave):0.,after=wave<1.6&&behind>0.?exp(-behind*7.)*sin(behind*46.)*smoothstep(1.6,1.,wave):0.;
 p-=away/max(far,.001)/vec2(asp,1)*(ring*.016+after*.006);float in_=smoothstep(-.012,.012,behind+.012*sin(atan(away.y,away.x)*9.));
 vec3 a=mix(A0,A,in_),b=mix(B0,B,in_),cc=mix(C0,C,in_),ii=mix(I0,I,in_),g=mix(G0,G,in_);
 vec3 c=a*un(at(p,0.,0.))+b*un(at(p,1.,0.))+cc*un(at(p,0.,1.))+ii*un(at(p,1.,1.))+g*un(at(p,0.,2.))+un(at(p,1.,2.));
 float s=at(p,0.,3.);vec2 q=(p-vec2(.5,.56))*vec2(1.25,1);float turn=.5+.5*sin(atan(q.y,q.x)*3.);float here=lamp*(.88+.12*turn)+ring*.9;c*=1.-s*(1.-here);
 // the screen lights what is around it in its own color, and the rest of the room steps back
 vec2 o2=max(max(rim.xy-p,p-rim.zw),0.)*vec2(asp,1);float near=length(o2);c+=c*g*focus*1.5*exp(-near*13.)+g*focus*.035*exp(-near*6.);c*=1.-focus*.42*smoothstep(.04,.62,near);c+=(a*.5+.2)*ring*.3;c*=mix(.5,1.,smoothstep(0.,.9,lamp));
 // Christmas: the bulbs wear the site's colors. Their twinkle and the snow are in xmas.js, where they cost next to nothing
 if(xmas.x>0.&&near<.13&&near>0.){vec3 G1=vec3(1,.62,.2);for(int i=0;i<32;i++){if(float(i)>=xmas.x)break;vec2 d=(p-bulb[i])*vec2(asp,1)/xmas.y;float l=dot(d,d);if(l>30.)continue;int k=i%3;vec3 t=k==0?a/max(max(a.r,a.g),max(a.b,.02)):k==1?G1:cc/max(max(cc.r,cc.g),max(cc.b,.02));t=mix(t,vec3(1),.06);float tw=.5*lamp;
  c+=t*tw*.3*exp(-l*.16);c=mix(c,t*(.16+.8*tw)+vec3(.5*tw)*exp(-dot(d+vec2(.3,.35),d+vec2(.3,.35))*7.),smoothstep(1.25,.9,l));}}
 c=mix(c,cc*(.55+.45*lamp),.45*smoothstep(.3,.02,v.y<.5?1.:1.-v.y));
 c=mix(c,.75+.25*(1.-exp(-(c-.75)/.25)),step(.75,c));c=mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));
 o=vec4(c+(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)*.018,1);}`));
  gl.linkProgram(P);
  // Asking too early would freeze the page until the graphics card is done, so this asks once per frame
  const later=gl.getExtension('KHR_parallel_shader_compile');let U=null;function built(){if(later&&!gl.getProgramParameter(P,later.COMPLETION_STATUS_KHR))return false;if(!gl.getProgramParameter(P,gl.LINK_STATUS)){console.error(gl.getProgramInfoLog(P));R.visible=false;return false}gl.useProgram(P);U=Object.fromEntries(names.map(n=>[n,gl.getUniformLocation(P,n)]));cv.classList.add('on');return true}
  const names=['fit','px','lamp','wave','focus','rim','A0','B0','C0','I0','G0','asp','xmas','bulb','A','B','C','I','G'],lin=x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4;
  const now={A:0,B:0,C:0,I:0,G:0};let was=null,waveAt=0;const R={soft,name:'',lamp:0,to:1,focus:0,focusTo:.45,ready:false,visible:true};let raf=0,last=0,texFor='',full=[1,1];
  R.colors=s=>{const h=c=>[1,3,5].map(i=>lin(parseInt(c.slice(i,i+2),16)/255));R.want={A:h(s.a),B:h(s.b),C:h(s.c),I:h(s.ink),G:h(s.bg)};if(!now.A||CALM||soft){Object.assign(now,structuredClone(R.want));was=null}else if(JSON.stringify(R.want)!==JSON.stringify(now)){was=structuredClone(now);Object.assign(now,structuredClone(R.want));waveAt=performance.now()}wake()};
  R.place=(b,w,h)=>{const d=soft?.6:Math.min(devicePixelRatio||1,1.5),W=Math.round(w*d),H=Math.round(h*d);full=[W,H];R.name=b.name;R.fit=b.fit;texture(b.name).catch(e=>console.error(e));wake()};
  async function texture(name){if(texFor===name)return;texFor=name;const file=XMAS?name.replace('room','xmas'):name;await load(file);const im=await createImageBitmap(await(await fetch(PICS[file])).blob(),{colorSpaceConversion:'none'});if(texFor!==name)return;const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,gl.RED,gl.UNSIGNED_BYTE,im);for(const[a,b]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,a,b);gl.generateMipmap(gl.TEXTURE_2D);im.close();R.ready=true;wake()}
  const wake=R.wake=()=>{if(!raf&&R.visible){last=performance.now();raf=requestAnimationFrame(draw)}};
  // Draws only while colors change, a bit coarser as they move, then once more in full detail. Drawing it all the time kept laptops' graphics chips busy and made the page lag
  function draw(t){raf=0;if(!R.ready||!R.want||!R.visible)return;if(!U&&!built()){if(R.visible)raf=requestAnimationFrame(draw);return}const dt=Math.min(.05,(t-last)/1000),e=CALM||soft?1:1-Math.exp(-dt*5);last=t;let left=0;const mv=(a,b)=>{const d=b-a;left=Math.max(left,Math.abs(d));return a+d*e};
    const q=was?Math.min(1,(t-waveAt)/RIPPLE):1,spread=q<1?(1-(1-Math.max(0,q))**3)*1.75:9;if(q>=1)was=null;else left=1;R.lamp=mv(R.lamp,R.to);R.focus=mv(R.focus,R.focusTo);const r=ROOM[R.name],moving=left>.004&&!CALM,[W,H]=full.map(v=>Math.round(v*(moving?.6:1)));if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}
    gl.uniform1f(U.wave,spread);gl.uniform1f(U.focus,R.focus);gl.uniform4fv(U.rim,r.m);if(XMAS){const b=r.bulbs||=bulbs(R.name);gl.uniform2f(U.xmas,b.n,b.r);gl.uniform2fv(U.bulb,b.at)}for(const k in now)gl.uniform3f(U[k+'0'],...(was||now)[k]);gl.uniform1f(U.asp,r.w/r.h);
    gl.viewport(0,0,cv.width,cv.height);gl.uniform4f(U.fit,...R.fit);gl.uniform2f(U.px,.6/r.w,.6/r.h);gl.uniform1f(U.lamp,R.lamp);for(const k in now)gl.uniform3f(U[k],...now[k]);gl.drawArrays(gl.TRIANGLES,0,3);if(moving)raf=requestAnimationFrame(draw)}
  return R}
