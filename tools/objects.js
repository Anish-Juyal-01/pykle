// Each object is a distance function. Materials are the site's own colors: 0 main, 1 soft, 2 band, 3 text, 4 page.
// cam: [turn, height, zoom, look-at height]
export const OBJECTS={
umbrella:{step:.55,cam:[0,.2,1.08,1.],src:`
 p.y-=1.02;p.yz*=rot(-.34);p.xy*=rot(-.36);float an=atan(p.z,p.x)+.2,s=an*8./6.28318,f=abs(fract(s)-.5)*2.,rr=length(p.xz);
 vec3 q=p;q.y*=1.18;float r=length(q)+.075*(1.-f*f)*smoothstep(.1,1.1,rr);
 float d=max(abs(r-1.16)-.012,(.22+.17*(1.-f*f)-p.y)*.8);
 vec2 o=vec2(d,mod(floor(s),2.)<.5?0.:1.);
 o=U(o,vec2(cap(p,vec3(0,.98,0),vec3(0,1.12,0),.035),3.));
 o=U(o,vec2(cap(p,vec3(0,.95,0),vec3(0,-.72,0),.026),3.));
 vec3 h=p-vec3(.15,-.74,0);float hook=length(vec2(length(h.xy)-.15,h.z))-.052;hook=max(hook,h.y);
 hook=min(hook,cap(p,vec3(0,-.52,0),vec3(0,-.74,0),.052));hook=min(hook,length(p-vec3(.3,-.74,0))-.052);
 return U(o,vec2(hook,2.));`},
cloud:{cam:[0,.16,1.05,1.],src:`
 vec3 q=p-vec3(0,1.32,0);float d=length(q-vec3(-.62,-.08,0))-.42;d=smin(d,length(q-vec3(-.14,.22,-.02))-.58,.16);d=smin(d,length(q-vec3(.5,.06,.02))-.48,.16);d=smin(d,length(q-vec3(.16,-.12,.3))-.4,.14);d=smin(d,length(q-vec3(.92,-.18,0))-.28,.14);
 d=max(d,-(q.y+.42));d-=.03;vec2 o=vec2(d,1.);
 for(int i=0;i<4;i++){float x=-.6+float(i)*.42;vec3 c=p-vec3(x,.5-.16*mod(float(i),2.),.1);c.y-=.0;float r=.1*(1.-smoothstep(-.05,.3,c.y)*.9);o=U(o,vec2((length(c*vec3(1,.62,1))-r*1.05)*.7,i==2?0.:2.));}
 return o;`},
boot:{cam:[-.55,.2,1.,.95],src:`
 p.x+=.12;float leg=cyl(p-vec3(-.12,1.15,0),.36+.05*smoothstep(.8,1.7,p.y),.62,.05);float foot=ell(p-vec3(.28,.34,0),vec3(.78,.36,.37));foot=max(foot,-(p.y-.14));
 float d=smin(leg,foot,.34);d=max(d,-cyl(p-vec3(-.12,1.75,0),.33,.5,.02));vec2 o=vec2(d*.85,0.);
 vec2 s=vec2(max(ell(vec3(p.x-.24,(p.y-.09)*1.,p.z),vec3(.86,.6,.42)),abs(p.y-.09)-.085),3.);o=U(o,s);
 o=U(o,vec2(cyl(p-vec3(-.12,1.62,0),.455,.075,.03)+0.*p.x,1.));if(o.y==1.)o.x=max(o.x,-cyl(p-vec3(-.12,1.62,0),.33,.5,.02));
 o=U(o,vec2(box(p-vec3(-.12,1.28,.38),vec3(.12,.2,.035),.03),2.));return o;`},
phone:{cam:[.42,.12,1.06,1.08],src:`
 p.y-=1.08;p.xy*=rot(.12);p.yz*=rot(.1);float b=box(p,vec3(.6,1.2,.075),.074);vec2 o=vec2(b,3.);
 float sc=max(box(p-vec3(0,0,.03),vec3(.55,1.15,.052),.05),0.-1.);if(sc<o.x)o=vec2(sc,4.);
 vec2 u=p.xy;float z=p.z;
 if(o.y==4.&&z>.05){float m=4.;if(abs(u.x)<.14&&abs(u.y-1.04)<.035)m=3.;if(abs(u.x+.17)<.27&&abs(u.y-.84)<.05)m=3.;if(abs(u.x+.27)<.17&&abs(u.y-.7)<.028)m=3.;o.y=m;}
 o=U(o,vec2(box(p-vec3(0,.22,.095),vec3(.46,.37,.035),.034),2.));o=U(o,vec2(length((p-vec3(0,.24,.12))*vec3(1,1,1.6))-.19,0.));
 for(int i=0;i<3;i++){float y=-.33-float(i)*.27;o=U(o,vec2(box(p-vec3(0,y,.09),vec3(.46,.105,.028),.027),1.));o=U(o,vec2(length((p-vec3(-.33,y,.115))*vec3(1,1,1.6))-.055,i==1?2.:0.));o=U(o,vec2(box(p-vec3(.04-.05*float(i),y,.118),vec3(.24-.05*float(i),.022,.01),.009),3.));}
 return o;`},
key:{cam:[.3,.12,1.02,1.],src:`
 p.y-=1.05;p.xy*=rot(-.72);vec3 h=p-vec3(0,.62,0);float an=atan(h.y,h.x);float rr=length(h.xy);
 float bow=box(vec3(h.xy,h.z),vec3(.46,.42,.12),.11);bow=length(vec2(max(rr-.47,0.),h.z))-.13;bow=smin(max(rr-.5,abs(h.z)-.13),1e3,.01)-.0;bow=length(max(vec2(rr-.44,abs(h.z)-.07),0.))-.07;
 bow=max(bow,-(length(h.xy-vec2(0,.08))-.2));vec2 o=vec2(bow*.9,0.);
 float sh=box(p-vec3(0,-.32,0),vec3(.115,.68,.085),.05);sh=smin(sh,bow,.08);o.x=min(o.x,sh);
 float t=box(p-vec3(.2,-.78,0),vec3(.16,.09,.075),.04);t=min(t,box(p-vec3(.17,-.5,0),vec3(.13,.07,.075),.04));o.x=min(o.x,t);
 o=U(o,vec2(length(vec2(length(h.xy-vec2(0,.08))-.2,h.z))-.06,1.));
 vec3 r=h-vec3(-.1,.36,0);r.xz*=rot(1.1);o=U(o,vec2(length(vec2(length(r.xy)-.27,r.z))-.03,3.));
 return o;`},
pin:{cam:[.25,.22,1.,1.],src:`
 vec3 q=p-vec3(0,1.42,0);float an=length(q.xz);float d=length(q)-.62;float t=clamp((1.35-p.y)/1.35,0.,1.);float r=.58*pow(1.-t,.78)+.015;float c=max(length(p.xz)-r,max(p.y-1.36,.02-p.y));d=smin(d,c*.72,.1);
 vec2 o=vec2(d,0.);o=U(o,vec2(length(q-vec3(0,.02,.44))-.27,4.));
 float ring=length(vec2(length(p.xz)-.62,p.y-.03))-.035;o=U(o,vec2(ring,2.));ring=length(vec2(length(p.xz)-.95,p.y-.025))-.025;return U(o,vec2(ring,1.));`},
glasses:{cam:[-.45,.26,1.12,.72],src:`
 p.y-=.52;p.x*=1.;vec3 q=vec3(abs(p.x)-.52,p.y,p.z);q.xy*=rot(-.06);
 float rim=box(q,vec3(.43,.36,.075),.07);vec2 l=abs(q.xy)-vec2(.17,.1);float rd=length(max(l,0.))+min(max(l.x,l.y),0.)-.26;
 float fr=length(max(vec2(abs(rd)-.03,abs(q.z)-.045),0.))-.035;vec2 o=vec2(fr,0.);
 float lens=max(rd,abs(q.z)-.018);o=U(o,vec2(lens,3.));
 o=U(o,vec2(box(p-vec3(0,.12,0),vec3(.13,.05,.06),.045),0.));
 vec3 e=vec3(abs(p.x)-1.,p.y-.16,p.z);float arm=cap(e,vec3(0,0,-.02),vec3(-.04,.02,-1.15),.05);arm=smin(arm,cap(e,vec3(-.04,.02,-1.15),vec3(-.05,-.34,-1.42),.05),.05);return U(o,vec2(arm,1.));`},
pencil:{cam:[0,.14,1.,1.],src:`
 p.y-=1.02;p.xy*=rot(-.62);p.xz*=rot(.4);float an=atan(p.z,p.x);vec2 h=abs(vec2(p.x,p.z));float hx=max(h.x*.866+h.y*.5,h.y)-.25;
 float bd=max(hx,abs(p.y-.12)-.78);vec2 o=vec2(bd-.012,abs(p.z)<.12&&false?1.:0.);
 float cr=(p.y+1.18)*.44;float wood=max(length(p.xz)-cr,max(p.y+.62,-(p.y+1.02)));wood=max(wood,hx);o=U(o,vec2(wood*.85,1.));
 float lead=max(length(p.xz)-cr-.004,max(p.y+1.0,-(p.y+1.16)));o=U(o,vec2(lead*.85-.006,3.));
 float fe=cyl(p-vec3(0,1.,0),.262+.012*sin(p.y*70.),.12,.02);o=U(o,vec2(fe*.8,4.));o=U(o,vec2(cyl(p-vec3(0,1.2,0),.245,.15,.1),2.));return o;`},
books:{cam:[.5,.3,1.02,.8],src:`
 vec2 o=vec2(1e3,0.);float y=0.;for(int i=0;i<4;i++){float h=i==0?.17:i==1?.12:i==2?.2:.11;vec3 q=p-vec3(i==1?.05:i==2?-.04:.02,y+h,0);q.xz*=rot(i==0?.08:i==1?-.22:i==2?.16:-.42);float w=i==3?.62:i==1?.74:.82;
 float cov=box(q,vec3(w,h,w*.72),.035);float hol=box(q-vec3(.06,0,0),vec3(w,h-.035,w*.9),.01);float sh=max(cov,-hol);float pg=box(q-vec3(.0,0,0),vec3(w-.05,h-.03,w*.72-.05),.01);
 float m=i==0?2.:i==1?0.:i==2?1.:3.;o=U(o,vec2(sh,m));o=U(o,vec2(pg,4.));y+=2.*h;}
 vec3 c=p-vec3(.1,y+.24,.02);o=U(o,vec2(length(c)-.24,0.));return o;`},
flower:{cam:[.15,.12,1.,1.],src:`
 vec3 q=p-vec3(0,1.42,.1);q.yz*=rot(.18);float an=atan(q.y,q.x);float n=9.;float a=mod(an+3.14159/n,6.28318/n)-3.14159/n;float r=length(q.xy);vec3 e=vec3(cos(a)*r,sin(a)*r,q.z+.05*r);
 float pet=ell(e-vec3(.48,0,0),vec3(.33,.165,.085));vec2 o=vec2(pet*.75,1.);o=U(o,vec2(ell(q-vec3(0,0,.04),vec3(.25,.25,.16)),0.));
 vec3 s=p;s.x-=.1*sin(p.y*2.2)-.0;o=U(o,vec2(cap(s,vec3(0,0,0),vec3(-.02,1.32,0),.04),2.));
 vec3 l=p-vec3(.32,.5,0);l.xy*=rot(-.75);o=U(o,vec2(ell(l,vec3(.36,.13,.05))*.7,2.));l=p-vec3(-.22,.32,0);l.xy*=rot(.7);o=U(o,vec2(ell(l,vec3(.3,.11,.05))*.7,2.));return o;`},
blocks:{cam:[.45,.2,1.02,.98],src:`
 vec3 q=p-vec3(-.02,.34,0);float ar=box(q,vec3(.82,.34,.3),.03);ar=max(ar,-(length(q.xy-vec2(0,-.36))-.4));vec2 o=vec2(ar,2.);
 o=U(o,vec2(box(p-vec3(-.45,.95,0),vec3(.27,.26,.27),.03),0.));o=U(o,vec2(cyl(p-vec3(.4,.92,0),.25,.235,.03),1.));
 vec3 b=p-vec3(-.02,1.29,0);o=U(o,vec2(box(b,vec3(.78,.085,.27),.03),3.));
 vec3 c=p-vec3(-.36,1.38,0);float co=max(dot(vec2(length(c.xz),c.y),normalize(vec2(.62,.34)))-.27,-c.y);o=U(o,vec2(co*.9-.012,0.));o=U(o,vec2(length(p-vec3(.38,1.64,0))-.265,4.));
 vec3 s=p-vec3(1.02,.26,.42);o=U(o,vec2(length(s)-.26,0.));return o;`},
rainbow:{cam:[.4,.2,1.14,.74],src:`
 vec2 o=vec2(1e3,0.);float r=length(p.xy-vec2(0,.06));for(int i=0;i<5;i++){float R=1.26-float(i)*.215;vec2 d=abs(vec2(r-R,p.z))-vec2(.096,.3-.0*float(i))+.045;float k=length(max(d,0.))+min(max(d.x,d.y),0.)-.045;k=max(k,-p.y+.02);float m=i==0?0.:i==1?1.:i==2?2.:i==3?4.:3.;o=U(o,vec2(k,m));}
 vec3 s=p-vec3(1.05,.2,.66);return U(o,vec2(length(s)-.2,0.));`},
vase:{step:.7,cam:[.2,.2,1.02,.98],src:`
 float y=clamp(p.y,.0,1.5);float r=.3+.34*exp(-pow((y-.55)/.42,2.))-.12*exp(-pow((y-1.2)/.2,2.))+.05*smoothstep(1.3,1.5,y);float R=length(p.xz);
 float d=max(R-r,abs(p.y-.75)-.75)-.02;d=max(d,-max(R-r+.05,-(p.y-.4)));float an=atan(p.z,p.x);float line=.72+.07*sin(an*3.+1.)+.03*sin(an*7.);vec2 o=vec2(d,p.y>line?0.:p.y>line-.1?4.:1.);
 vec3 a=vec3(0,1.2,0);o=U(o,vec2(cap(p,a,vec3(-.34,2.02,.05),.022),3.));o=U(o,vec2(cap(p,a,vec3(.3,1.92,-.05),.022),3.));o=U(o,vec2(cap(p,a,vec3(.02,2.16,0),.022),3.));
 o=U(o,vec2(length(p-vec3(-.34,2.02,.05))-.12,2.));o=U(o,vec2(length(p-vec3(.3,1.92,-.05))-.14,2.));o=U(o,vec2(length(p-vec3(.02,2.16,0))-.1,0.));o=U(o,vec2(length(p-vec3(-.16,1.76,.05))-.08,0.));return o;`},
cup:{cam:[.35,.36,1.08,.56],src:`
 float R=length(p.xz);float sau=max(abs(p.y-.07-.12*smoothstep(.4,1.,R))-.03,R-.98)-.012;vec2 o=vec2(sau*.8,1.);
 float r=.4+.2*smoothstep(.1,1.,p.y);float d=max(R-r,abs(p.y-.62)-.46)-.025;d=max(d,-max(R-r+.06,-(p.y-.24)));o=U(o,vec2(d*.85,p.y<.42?4.:0.));
 o=U(o,vec2(max(R-.52,abs(p.y-.9)-.02),3.));vec3 h=p-vec3(.66,.66,0);float hd=length(vec2(length(h.xy*vec2(1.,.86))-.2,h.z))-.06;hd=max(hd,-(R-r+.0));o=U(o,vec2(hd*.85,0.));
 vec3 s=p-vec3(-.72,.24,.3);s.xz*=rot(.5);o=U(o,vec2(box(s,vec3(.13,.09,.1),.03),2.));return o;`},
bowls:{step:.7,cam:[.2,.34,1.06,.72],src:`
 vec2 o=vec2(1e3,0.);float R=length(p.xz);for(int i=0;i<3;i++){float b=float(i)*.36+.02,w=.92-float(i)*.16;vec3 q=p-vec3(.05*float(i)-.03,b,0);float rr=length(q.xz);float s=length(vec3(q.x,(q.y-.62)*1.25,q.z)/w)*w;float d=max(abs(s-w*.86)-.022,q.y-.5);d=max(d,-(q.y-.04));d-=.014;float f=max(abs(rr-w*.34)-.03,abs(q.y-.03)-.05);d=min(d*.8,f);o=U(o,vec2(d,i==0?2.:i==1?0.:1.));}
 vec3 e=p-vec3(.02,1.06,.02);o=U(o,vec2(length(e-vec3(-.16,.02,.05))-.19,4.));o=U(o,vec2(length(e-vec3(.2,.0,.12))-.17,3.));o=U(o,vec2(length(e-vec3(.05,.06,-.22))-.2,0.));return o;`},
bottle:{step:.75,cam:[.2,.16,1.,1.02],src:`
 float R=length(p.xz);float y=p.y;float r=mix(.46,.15,smoothstep(1.,1.42,y));r+=.025*smoothstep(1.66,1.7,y);float d=max(R-r,abs(y-.86)-.86)-.03;float m=0.;if(y>.42&&y<.92)m=4.;if(y>.6&&y<.74)m=2.;if(y>1.6)m=1.;vec2 o=vec2(d,m);
 o=U(o,vec2(cyl(p-vec3(0,1.86,0),.11,.12,.04),3.));vec3 q=p-vec3(.72,.27,.3);float an=atan(q.y,q.x);o=U(o,vec2(length(q)-.27,2.));o=U(o,vec2(cap(q,vec3(0,.24,0),vec3(.03,.36,0),.022),3.));return o;`},
teapot:{cam:[.3,.22,1.04,.8],src:`
 vec3 q=p-vec3(0,.66,0);float d=ell(q,vec3(.7,.58,.7));vec3 s=p;float sp=cap(s,vec3(.55,.62,0),vec3(1.02,1.02,0),.1-.02*smoothstep(.6,1.,p.y));sp=smin(sp,length(p-vec3(.5,.58,0))-.2,.2);d=smin(d,sp,.1);d=max(d,-cap(p,vec3(.98,1.,0),vec3(1.1,1.16,0),.06));
 vec2 o=vec2(d*.9,p.y<.46?4.:0.);vec3 h=p-vec3(-.72,.72,0);float hd=length(vec2(length(h.xy*vec2(1.,.82))-.3,h.z))-.06;o=U(o,vec2(hd*.85,2.));
 float R=length(p.xz);float lid=max(ell(p-vec3(0,1.13,0),vec3(.42,.16,.42)),-(p.y-1.12));o=U(o,vec2(lid-.015,1.));o=U(o,vec2(length(p-vec3(0,1.38,0))-.11,3.));o=U(o,vec2(cyl(p-vec3(0,.08,0),.42,.07,.03),1.));return o;`},
boat:{step:.7,cam:[.42,.16,1.12,1.04],src:`
 vec3 q=p-vec3(0,.62,0);float w=.4*sqrt(max(0.,1.-pow(q.x/1.08,2.)))+.0;float hull=max(ell(q,vec3(1.1,.5,.42)),q.y);hull=max(hull,-max(ell(q-vec3(0,.04,0),vec3(.98,.36,.33)),-(q.y+.13)));vec2 o=vec2(hull-.015,q.y>-.12?4.:0.);
 o=U(o,vec2(cap(p,vec3(.05,.4,0),vec3(.05,2.1,0),.032),3.));
 vec3 s=p;s.z-=.16*sin((s.x+.9)*1.7)*.6;vec2 a=s.xy;float t1=max(max(-(a.x-.13),-(a.y-.78)),dot(a-vec2(.13,2.02),normalize(vec2(1.24,.82))));t1=max(t1,abs(s.z)-.014);o=U(o,vec2(t1*.7-.012,0.));
 float t2=max(max(a.x+.03,-(a.y-.78)),dot(a-vec2(-.03,1.78),normalize(vec2(-1.,.76))));t2=max(t2,abs(s.z)-.014);o=U(o,vec2(t2*.7-.012,1.));
 float R=length(p.xz*vec2(.8,1.25));float wv=.2+.05*sin(p.x*5.+p.z*2.)+.04*sin(p.z*6.-p.x*2.);float sea=max(max(p.y-wv,R-1.05),-p.y+.01);return U(o,vec2(sea*.6-.02,2.));`},
speaker:{cam:[.5,.16,1.,1.],src:`
 p.y-=.02;float b=box(p-vec3(0,1.,0),vec3(.62,.98,.46),.12);vec2 o=vec2(b,0.);vec3 q=p-vec3(0,.66,.46);float r=length(q.xy);o.x=max(o.x,-(length(q*vec3(1,1,1.7))-.42));
 o=U(o,vec2(length(vec2(r-.43,q.z))-.05,1.));float cone=abs(q.z+.17-.28*r*r/.18*.5)-.02;cone=max(cone,r-.41);o=U(o,vec2(cone*.6,3.));o=U(o,vec2(length((q-vec3(0,0,-.14))*vec3(1,1,1.2))-.13,2.));
 q=p-vec3(0,1.42,.46);r=length(q.xy);o=U(o,vec2(length(vec2(r-.23,q.z))-.045,1.));o=U(o,vec2(max(r-.22,abs(q.z)-.015),3.));o=U(o,vec2(length((q)*vec3(1,1,1.3))-.1,2.));
 q=p-vec3(.42,1.78,.46);o=U(o,vec2(length(q)-.045,4.));o=U(o,vec2(length(p-vec3(.25,1.78,.46))-.045,4.));return o;`},
record:{cam:[.5,.16,1.,.98],src:`
 vec3 q=p-vec3(-.1,.92,0);q.yz*=rot(-.1);vec2 o=vec2(box(q,vec3(.9,.9,.04),.015),1.);if(q.z>.0&&o.y==1.){float w=q.x*.75+q.y;if(w>.3)o.y=2.;if(length(q.xy-vec2(-.25,-.2))<.34)o.y=0.;}
 vec3 r=q-vec3(.52,0,.1);float R=length(r.xy);float g=.004*sin(R*150.)*step(.34,R)*step(R,.8);float d=max(R-.84,abs(r.z)-.022-g);o=U(o,vec2(d*.8-.006,R<.31?0.:3.));o=U(o,vec2(max(R-.05,abs(r.z)-.04),4.));return o;`},
ball:{cam:[.2,.2,.98,.98],src:`
 vec3 q=p-vec3(0,.98,0);vec3 d=q;d.xy*=rot(.5);d.yz*=rot(.55);float an=(atan(d.z,d.x)+3.14159)/6.28318*6.;float k=floor(an);float m=k==0.?0.:k==2.?2.:k==4.?1.:4.;if(d.y>.86||d.y<-.86)m=3.;float f=abs(fract(an)-.5);float gr=.006*smoothstep(.47,.5,f);return vec2(length(q)-.96+gr,m);`},
house:{cam:[.62,.2,1.16,1.02],src:`
 vec3 q=p-vec3(-.12,.62,0);float b=box(q,vec3(.72,.6,.5),.02);float dr=max(max(abs(q.x+.28)-.17,q.y+.06),-1.);dr=min(dr,length(q.xy-vec2(-.28,-.06))-.17);b=max(b,-max(dr,-(q.z-.38)));
 vec2 o=vec2(b,1.);o=U(o,vec2(max(dr,abs(q.z-.36)-.02),3.));for(int i=0;i<2;i++){vec2 c=vec2(.2+.32*float(i),.06);float w=max(abs(q.x-c.x)-.1,q.y-c.y);w=min(w,length(q.xy-c)-.1);w=max(w,-(q.y+.22));o.x=max(o.x,-max(w,-(q.z-.42)));o=U(o,vec2(max(w,abs(q.z-.4)-.02),2.));}
 vec3 r=p-vec3(-.12,1.24,0);float rf=max(dot(vec2(abs(r.z),r.y),normalize(vec2(.62,.6)))-.44,-r.y);rf=max(rf,abs(r.x)-.8);o=U(o,vec2(rf*.9-.02,0.));
 o=U(o,vec2(box(p-vec3(.24,1.72,-.1),vec3(.1,.28,.1),.02),4.));
 vec3 t=p-vec3(.98,.0,.2);o=U(o,vec2(cyl(t-vec3(0,.78,0),.3,.78,.02),4.));o=U(o,vec2(max(length(t.xz)-.36+.62*(t.y-1.58),-(t.y-1.56))*.8-.01,2.));vec3 g=t-vec3(-.12,1.12,.3);o=U(o,vec2(length(g*vec3(1,1,2.))-.09,3.));
 return U(o,vec2(box(p-vec3(.1,.03,0),vec3(1.32,.03,.82),.02),4.));`},
stairs:{cam:[.6,.28,1.03,.88],src:`
 vec2 o=vec2(1e3,0.);for(int i=0;i<5;i++){float f=float(i);o=U(o,vec2(box(p-vec3(-.62+f*.27,.13+f*.13,0),vec3(.14,.13+f*.13,.42),.018),mod(f,2.)<.5?1.:4.));}
 vec3 q=p-vec3(.86,.9,0);float w=box(q,vec3(.24,.9,.42),.02);o=U(o,vec2(w,0.));float a=max(abs(q.z)-.2,q.y-.0);a=min(a,length(vec2(q.z,q.y))-.2);a=max(a,-(q.y+.9));o.x=max(o.x,-max(a,abs(q.x)-.5));
 o=U(o,vec2(length(p-vec3(.86,2.0,0))-.2,2.));o=U(o,vec2(length(p-vec3(-.62,.46,.02))-.2,0.));o=U(o,vec2(cyl(p-vec3(-.05,.35,.72),.2,.35,.02),2.));o=U(o,vec2(max(length(p.xz-vec2(-.05,.72))-.5*(1.18-p.y),-(p.y-.7))*.85-.01,3.));return o;`},
chair:{cam:[.62,.22,1.04,.82],src:`
 vec3 q=p-vec3(0,.02,0);float s=box(q-vec3(0,.56,.05),vec3(.56,.17,.52),.16);vec3 b=q-vec3(0,1.06,-.48);b.yz*=rot(-.16);float bk=box(b,vec3(.6,.55,.17),.165);vec2 o=vec2(smin(s,bk,.05),0.);
 for(int i=0;i<2;i++){float x=i==0?-.68:.68;vec3 a=q-vec3(x,.72,.02);float ar=box(a,vec3(.15,.34,.56),.148);o=U(o,vec2(ar,1.));}
 vec3 l=vec3(abs(q.x)-.52,q.y,abs(q.z)-.4);o=U(o,vec2(cap(l,vec3(0,.42,0),vec3(.08,.03,.06),.05),3.));vec3 c=q-vec3(.12,.96,-.12);c.xy*=rot(.4);c.yz*=rot(-.35);return U(o,vec2(box(c,vec3(.27,.27,.1),.099),2.));`},
lamp:{cam:[.2,.14,1.02,.94],src:`
 vec3 q=p-vec3(0,1.18,0);float d=max(ell(q,vec3(.86,.66,.86)),-(q.y));d-=.03;d=max(d,-max(ell(q-vec3(0,-.02,0),vec3(.74,.54,.74)),-1.));vec2 o=vec2(d*.9,0.);
 o=U(o,vec2(length(p-vec3(0,1.2,0))-.24,4.));float R=length(p.xz);float r=.12+.24*exp(-p.y*3.4);o=U(o,vec2(max(R-r,abs(p.y-.6)-.6)*.75-.012,1.));o=U(o,vec2(cyl(p-vec3(0,.05,0),.46,.05,.03),3.));
 vec3 c=p-vec3(.32,.86,.0);o=U(o,vec2(cap(c,vec3(0,.3,0),vec3(0,-.12,0),.01),3.));return U(o,vec2(length(c-vec3(0,-.16,0))-.05,2.));`},
donut:{cam:[.25,.3,1.1,.84],src:`
 vec3 q=p-vec3(0,.86,0);q.yz*=rot(.95);float an=atan(q.z,q.x),R=length(q.xz);float d=length(vec2(R-.66,q.y))-.4;vec2 o=vec2(d,1.);
 float ed=.02+.07*sin(an*5.)+.04*sin(an*9.+1.);float ic=length(vec2(R-.66,q.y))-.445;ic=max(ic,-(q.y-ed));o=U(o,vec2(ic*.8,0.));
 for(int i=0;i<16;i++){float a=float(i)*.3927+.1,r=.66+.2*sin(float(i)*2.4),h=sqrt(max(.445*.445-(r-.66)*(r-.66),0.));vec3 c=vec3(cos(a)*r,h+.01,sin(a)*r);float t=float(i)*1.9;vec3 e=vec3(cos(t),0,sin(t))*.055;o=U(o,vec2(cap(q,c-e,c+e,.026),i%3==0?2.:i%3==1?4.:3.));}
 return o;`},
cone:{cam:[.2,.14,1.24,1.2],src:`
 p.xy*=rot(-.12);float t=clamp(p.y/1.15,0.,1.);float r=.03+.44*t;float an=atan(p.z,p.x);float w=.012*(step(.86,abs(sin(an*6.+p.y*7.)))+step(.86,abs(sin(an*6.-p.y*7.))));
 float d=max(length(p.xz)-r-w,max(p.y-1.15,.02-p.y));vec2 o=vec2(d*.72,1.);
 float s1=length(p-vec3(-.02,1.36,0))-.5;s1=smin(s1,length(vec2(length(p.xz)-.42,p.y-1.17))-.1,.12);o=U(o,vec2(s1,0.));
 float s2=length(p-vec3(.04,1.9,0))-.38;s2=smin(s2,length(vec2(length(p.xz-vec2(.03,0))-.31,p.y-1.74))-.07,.1);o=U(o,vec2(s2,2.));
 o=U(o,vec2(length(p-vec3(.06,2.32,.04))-.12,0.));vec3 f=p-vec3(-.2,2.2,-.06);f.xy*=rot(.45);o=U(o,vec2(cyl(f,.05,.34,.015),4.));return o;`},
camera:{cam:[.45,.2,1.08,.72],src:`
 vec3 q=p-vec3(0,.66,0);vec2 o=vec2(box(q,vec3(.98,.6,.3),.12),3.);o=U(o,vec2(box(q-vec3(0,.02,0),vec3(.995,.3,.315),.06),0.));
 o=U(o,vec2(box(q-vec3(.06,.66,0),vec3(.34,.15,.22),.07),3.));vec3 l=q.xzy-vec3(.06,.42,-.02);o=U(o,vec2(cyl(l,.47,.22,.05),4.));o=U(o,vec2(cyl(l-vec3(0,.2,0),.39,.1,.04),3.));
 o=U(o,vec2(length((q-vec3(.06,-.02,.66))*vec3(1,1,1.9))-.29,2.));o=U(o,vec2(cyl(q-vec3(-.66,.66,0),.15,.09,.03),0.));o=U(o,vec2(cyl(q-vec3(.72,.64,0),.12,.06,.02),1.));
 o=U(o,vec2(box(q-vec3(-.7,.4,.3),vec3(.14,.08,.04),.03),1.));return o;`},
can:{cam:[.2,.2,1.02,1.02],src:`
 p.xy*=rot(-.1);float y=p.y;float r=.56-.1*smoothstep(1.72,1.94,y)-.08*smoothstep(.16,.02,y);float R=length(p.xz);float d=max(R-r,abs(y-1.)-.97)-.02;d=max(d,-max(R-.4,1.9-y));
 float an=atan(p.z,p.x);float w=.82+.16*sin(an*2.+.6);vec2 o=vec2(d*.85,y>1.78||y<.12?4.:y>w+.34?0.:y>w+.2?4.:y>w?2.:1.);
 vec3 s=p-vec3(-.05,1.44,.5);if(o.y==0.&&p.z>0.&&length(s.xy)<.17)o.y=4.;
 vec3 t=p-vec3(.03,1.93,.08);o=U(o,vec2(max(length(max(vec2(abs(length(t.xz*vec2(1.3,1.))-.15)-.035,abs(t.y)-.012),0.))-.012,-1.),3.));return o;`},
cassette:{cam:[.35,.16,1.1,.78],src:`
 p.y-=.78;p.xy*=rot(.1);p.yz*=rot(.12);vec2 o=vec2(box(p,vec3(1.08,.7,.14),.09),0.);o=U(o,vec2(box(p-vec3(0,.12,.11),vec3(.92,.43,.05),.045),4.));
 o=U(o,vec2(box(p-vec3(0,.36,.15),vec3(.92,.075,.02),.015),2.));o=U(o,vec2(box(p-vec3(0,.02,.15),vec3(.58,.19,.03),.028),3.));
 for(int i=0;i<2;i++){vec3 q=p-vec3(i==0?-.33:.33,.02,.17);float R=length(q.xy);float g=max(abs(R-.105)-.035,abs(q.z)-.03)-.008;o=U(o,vec2(g,1.));}
 float tz=abs(p.x)-(.62-.12*(p.y+.52));float b=max(max(tz,abs(p.y+.52)-.16),abs(p.z)-.19)-.015;o=U(o,vec2(b,1.));
 o=U(o,vec2(length(p-vec3(-.3,-.53,.2))-.045,3.));o=U(o,vec2(length(p-vec3(.3,-.53,.2))-.045,3.));return o;`},
plane:{step:.6,cam:[.38,.3,1.14,.98],src:`
 p-=vec3(-.05,1.,0);p.xy*=rot(-.38);p.yz*=rot(.02);p.x+=.05;float t=clamp((1.25-p.x)/2.4,0.,1.);float az=abs(p.z);float lim=max(p.x-1.25,-p.x-1.15);
 float wing=max(max(abs(p.y-.02-.24*az)-.02,az-.98*t),lim);vec2 o=vec2(wing,p.z>0.?0.:1.);
 float fold=max(max(abs(az-.1*t*clamp((p.y+.5*t)/(.5*t+.001),0.,1.))-.018,max(p.y-.02,-(p.y+.52*t))),lim);o=U(o,vec2(fold,2.));return o;`},
candle:{cam:[.2,.22,1.04,1.],src:`
 float R=length(p.xz);vec2 o=vec2(cyl(p-vec3(0,.09,0),.78,.08,.05),2.);o=U(o,vec2(length(vec2(R-.74,p.y-.17))-.05,2.));vec3 h=p-vec3(.92,.2,0);o=U(o,vec2(length(vec2(length(h.xy)-.15,h.z))-.05,2.));
 float an=atan(p.z,p.x);float w=cyl(p-vec3(0,.78,0),.33+.018*sin(an*3.+p.y*7.),.66,.05);float dr=cap(p,vec3(.3,1.36,.12),vec3(.33,.92,.14),.065);dr=min(dr,cap(p,vec3(-.2,1.38,.27),vec3(-.21,1.06,.3),.06));dr=min(dr,cap(p,vec3(.06,1.38,.32),vec3(.06,.7,.33),.055));o=U(o,vec2(smin(w,dr,.06)*.8,1.));
 o=U(o,vec2(cap(p,vec3(0,1.42,0),vec3(.01,1.58,0),.022),3.));vec3 f=p-vec3(.0,1.82,0);f.x-=.07*sin(f.y*4.);float rr=.17*smoothstep(-.3,-.08,f.y)*(1.-smoothstep(-.1,.42,f.y))+.004;o=U(o,vec2(max(length(f.xz)-rr,abs(f.y)-.42)*.5,0.));return o;`},
fish:{step:.6,cam:[-.3,.16,1.1,.92],src:`
 p.y-=.95;p.xy*=rot(-.12);p.z+=.1*sin(p.x*2.2);float b=ell(p-vec3(.12,0,0),vec3(.86,.44,.27));vec2 o=vec2(b,p.x>.52?0.:(mod(floor((p.x+2.)*5.4),2.)<.5?0.:1.));
 vec3 t=p-vec3(-.92,0,0);float w=.1+.62*smoothstep(.15,-.45,t.x);float tl=max(max(abs(t.y)-w,abs(t.z)-.045),max(t.x-.2,-(t.x+.42-.28*(1.-smoothstep(0.,.5,abs(t.y))))))-.02;o=U(o,vec2(tl*.8,2.));
 vec3 f=p-vec3(-.02,.42,0);f.xy*=rot(.35);o=U(o,vec2(ell(f,vec3(.44,.24,.06)),2.));f=p-vec3(.1,-.4,.1);f.xy*=rot(-.7);o=U(o,vec2(ell(f,vec3(.26,.13,.05)),2.));f=p-vec3(.16,-.06,.28);f.xy*=rot(-.5);o=U(o,vec2(ell(f,vec3(.22,.12,.05)),2.));
 vec3 e=vec3(p.x-.68,p.y-.1,abs(p.z-.0)-.17);o=U(o,vec2(length(e)-.105,4.));o=U(o,vec2(length(e-vec3(.03,0,.075))-.055,3.));return o;`},
clock:{cam:[.35,.14,1.04,.98],src:`
 vec3 q=p-vec3(0,.98,0);vec3 c=q.xzy;vec2 o=vec2(cyl(c,.78,.24,.1),0.);o=U(o,vec2(cyl(c-vec3(0,.2,0),.66,.06,.02),4.));
 for(int i=0;i<12;i++){float a=float(i)*.5236;vec3 k=q-vec3(sin(a)*.54,cos(a)*.54,.27);o=U(o,vec2(length(k*vec3(1,1,1.6))-(i%3==0?.05:.026),3.));}
 o=U(o,vec2(cap(q,vec3(0,0,.29),vec3(-.24,.2,.29),.036),3.));o=U(o,vec2(cap(q,vec3(0,0,.32),vec3(.2,.38,.32),.027),2.));o=U(o,vec2(length(q-vec3(0,0,.32))-.065,2.));
 vec3 b=vec3(abs(q.x)-.5,q.y-.76,q.z);b.xy*=rot(.6);o=U(o,vec2(max(length(b)-.31,-(b.y+.02))-.01,1.));o=U(o,vec2(cap(q,vec3(0,.76,0),vec3(0,1.02,0),.04),3.));o=U(o,vec2(length(q-vec3(0,1.03,0))-.085,2.));
 o=U(o,vec2(cap(vec3(abs(q.x),q.y,q.z),vec3(.42,-.64,0),vec3(.58,-.92,0),.065),1.));return o;`},
mountain:{step:.55,cam:[.3,.26,1.1,.78],src:`
 float R=length(p.xz);vec2 o=vec2(cyl(p-vec3(0,.11,0),1.16,.11,.08),2.);
 vec3 a=p-vec3(.2,.2,-.15);float an=atan(a.z,a.x);float r=.92*(1.-a.y/1.6)*(1.+.07*cos(an*5.));float m=max((length(a.xz)-r)*.8,max(-a.y,a.y-1.56))-.015;o=U(o,vec2(m,a.y>.98+.12*sin(an*5.)?4.:0.));
 a=p-vec3(-.55,.2,.28);an=atan(a.z,a.x);r=.58*(1.-a.y/.98)*(1.+.07*cos(an*5.+1.));m=max((length(a.xz)-r)*.8,max(-a.y,a.y-.95))-.015;o=U(o,vec2(m,a.y>.6+.08*sin(an*5.)?4.:1.));
 for(int i=0;i<4;i++){vec3 t=p-vec3(i==0?.5:i==1?.82:i==2?.12:-.95,.2,i==0?.78:i==1?.42:i==2?.95:-.1);float h=i==1?.42:.34;float c=max(length(t.xz)-.17*(1.-t.y/h),-t.y)-.012;o=U(o,vec2(c*.8,3.));}
 o=U(o,vec2(length(p-vec3(-.82,1.72,-.3))-.23,1.));return o;`},
tree:{cam:[.2,.18,1.,1.02],src:`
 vec3 q=p;vec2 o=vec2(1e3,0.);float pr=.36+.1*smoothstep(0.,.55,p.y);float R=length(p.xz);float d=max(R-pr,abs(p.y-.28)-.26)-.02;d=max(d,-max(R-pr+.06,-(p.y-.46)));o=vec2(d*.9,0.);o=U(o,vec2(box(p-vec3(0,.52,0),vec3(.49,.05,.49),.02)*.0+max(max(R-.5,abs(p.y-.54)-.05),-(R-.4))-.012,0.));o=U(o,vec2(max(R-.41,abs(p.y-.47)-.02),3.));
 o=U(o,vec2(cap(p,vec3(0,.4,0),vec3(.02,1.5,0),.045),3.));o=U(o,vec2(length(p-vec3(0,1.02,0))-.31,2.));o=U(o,vec2(length(p-vec3(0,1.5,0))-.25,1.));o=U(o,vec2(length(p-vec3(0,1.9,0))-.185,2.));o=U(o,vec2(length(p-vec3(.2,1.12,.24))-.06,0.));o=U(o,vec2(length(p-vec3(-.13,1.58,.21))-.05,0.));return o;`},
// Christmas
fir:{step:.6,cam:[.2,.14,1.12,1.16],src:`
 vec2 o=vec2(cyl(p-vec3(0,.17,0),.3+.06*p.y,.17,.04),0.);o=U(o,vec2(cyl(p-vec3(0,.36,0),.09,.12,.02),3.));float an=atan(p.z,p.x),R=length(p.xz);
 for(int i=0;i<4;i++){float f=float(i),b=.42+f*.42,r=.82-f*.17,h=.82-f*.06,y=p.y-b,wave=.5+.5*cos(an*(11.-f*2.)+f*1.7),rr=r*(1.-y/h);float d=max((R-rr*(1.-.09*wave*(1.-y/h)))*.7,-(y+.07*wave*smoothstep(.2,r,R)));d=max(d,y-h)-.018;o=U(o,vec2(d,y<.045+.03*wave?1.:2.));
  float n=7.-f,c=6.28318/n,a=mod(an+f*.7,c)-c*.5,k=floor((an+f*.7)/c);vec3 q=vec3(R*cos(a)-r*.97,y+.06,R*sin(a));o=U(o,vec2(length(q)-.1+.01*f,0.));}
 vec3 s=p-vec3(0,2.36,0);s.xz*=rot(-.2);float sa=atan(s.x,s.y),sr=length(s.xy);sa=abs(mod(sa+.62832,1.25664)-.62832);vec2 u=vec2(sr*cos(sa),sr*sin(sa));float st=dot(u-vec2(.2,0),normalize(vec2(.42,.9)));o=U(o,vec2(max(st,abs(s.z)-.075*(1.-sr*2.6)-.012)*.8-.01,1.));
 return o;`},
gift:{step:.6,cam:[.55,.3,1.02,.82],src:`
 vec2 o=vec2(box(p-vec3(0,.56,0),vec3(.68,.56,.68),.05),0.);o=U(o,vec2(box(p-vec3(0,1.1,0),vec3(.74,.14,.74),.05),0.));
 float w=.12;o=U(o,vec2(min(box(p-vec3(0,.57,0),vec3(w,.565,.695),.02),box(p-vec3(0,.57,0),vec3(.695,.565,w),.02)),1.));o=U(o,vec2(min(box(p-vec3(0,1.1,0),vec3(w,.155,.755),.02),box(p-vec3(0,1.1,0),vec3(.755,.155,w),.02)),1.));
 {vec3 b=p-vec3(0,1.29,0);b/=1.15;vec3 k=vec3(abs(b.x),b.y,b.z);k.xy-=vec2(.33,.17);k.xy*=rot(.5);vec2 e=vec2(length(k.xy/vec2(.36,.2))-1.,0.);float ring=abs(e.x*.2)-.022;ring=max(ring,abs(k.z)-.13*smoothstep(-.42,.1,k.x)-.05);o=U(o,vec2(ring*.6*1.15,1.));
 o=U(o,vec2(box(b-vec3(0,.05,0),vec3(.1,.09,.13),.05)*1.15,1.));vec3 t=vec3(abs(b.x),b.y,b.z);t-=vec3(.24,-.03,.1);t.xy*=rot(-.35);o=U(o,vec2(box(t,vec3(.24,.02,.085),.015)*.9*1.15,1.));}return o;`},
santa:{step:.7,rough:.25,cam:[.1,.14,1.,.78],src:`
 float d=1e3;vec3 c=vec3(0,.3,0);for(int i=0;i<9;i++){float t=float(i)/8.;vec3 q=vec3(-.1+.12*sin(t*3.)+.86*t*t*t*t+.12*t*t,.26+1.55*t-.98*t*t*t,0.);float r=mix(.6,.13,pow(t,.8));d=i==0?ell(p-q,vec3(r,.42,r)):smin(d,length(p-q)-r,.16);}
 d=max(d,-(p.y-.1));vec2 o=vec2(d,0.);vec3 b=p-vec3(-.06,.17,0);float a=atan(b.z,b.x);o=U(o,vec2((length(vec2((length(b.xz)-.6)*.95,b.y))-.165-.012*sin(a*17.)*sin(b.y*24.+a*5.))*.9,1.));
 vec3 m=p-vec3(1.02,.74,.02);o=U(o,vec2((length(m)-.21-.012*sin(m.x*34.)*sin(m.y*34.)*sin(m.z*34.))*.9,1.));return o;`},
snowman:{step:.7,rough:.3,cam:[.15,.12,1.04,1.06],src:`
 float d=smin(ell(p-vec3(0,.56,0),vec3(.68,.6,.66)),length(p-vec3(0,1.38,0))-.42,.1);vec2 o=vec2(max(d,-p.y),1.);
 float sc=length(vec2(length(p.xz)-.33,(p.y-1.06)*.9))-.115;sc=min(sc,box(p-vec3(.2,.8,.5),vec3(.105,.25,.05),.045));o=U(o,vec2(sc*.9,0.));
 o=U(o,vec2(cyl(p-vec3(0,1.72,0),.46,.035,.02),3.));o=U(o,vec2(cyl(p-vec3(0,1.95,0),.3,.24,.03),3.));o=U(o,vec2(cyl(p-vec3(0,1.8,0),.315,.06,.02),0.));
 vec3 n=p-vec3(0,1.36,.4);float cn=max(length(n.xy)-.075*(1.-n.z/.42),-n.z)*.8;cn=max(cn,n.z-.4);o=U(o,vec2(cn,2.));
 vec3 e=vec3(abs(p.x)-.15,p.y-1.5,p.z-.38);o=U(o,vec2(length(e)-.045,3.));for(int i=0;i<2;i++)o=U(o,vec2(length(p-vec3(-.04,.78-float(i)*.27,.62+float(i)*.045))-.055,3.));
 for(float s=-1.;s<2.;s+=2.){vec3 a=vec3(s*.6,.82,.05),b=vec3(s*1.02,1.24,.12);o=U(o,vec2(cap(p,a,b,.032),3.));o=U(o,vec2(cap(p,mix(a,b,.62),vec3(s*1.08,1.0,.16),.022),3.));}return o;`},
};
// The bow on the packed box at Christmas, seen from where the box is seen
OBJECTS.bow={step:.6,rough:.12,cam:[0,.4,.8,.2],src:`
 vec2 o=vec2(1e3,0.); {vec3 b=p-vec3(0,.05,0);b/=1.25;vec3 k=vec3(abs(b.x),b.y,b.z);k.xy-=vec2(.33,.17);k.xy*=rot(.5);vec2 e=vec2(length(k.xy/vec2(.36,.2))-1.,0.);float ring=abs(e.x*.2)-.022;ring=max(ring,abs(k.z)-.13*smoothstep(-.42,.1,k.x)-.05);o=U(o,vec2(ring*.6*1.25,0.));
 o=U(o,vec2(box(b-vec3(0,.05,0),vec3(.1,.09,.13),.05)*1.25,0.));vec3 t=vec3(abs(b.x),b.y,b.z);t-=vec3(.24,-.03,.1);t.xy*=rot(-.35);o=U(o,vec2(box(t,vec3(.24,.02,.085),.015)*.9*1.25,0.));}return o;`};
// A box that closes, in ten pictures. The camera looks straight at it, so its front edge stays level.
for(let i=0;i<10;i++){const ease=t=>{t=Math.min(1,Math.max(0,t));return t*t*(3-2*t)},side=(1-ease(i/5))*3.65-1.5708,front=(1-ease((i-3)/5))*3.72-1.5708,n=v=>v.toFixed(4);
OBJECTS['pack'+i]={step:.7,rough:.3,cam:[0,.4,1.3,.75],src:`
 vec3 q=p-vec3(0,.56,0);float d=box(q,vec3(1.02,.55,.72),.03);d=max(d,-box(q-vec3(0,.06,0),vec3(.98,.55,.68),.01));vec2 o=vec2(d,1.);
 vec3 a=vec3(abs(p.x)-1.,p.y-1.085,p.z);float c=${n(Math.cos(side))},s=${n(Math.sin(side))};vec3 l=vec3(a.y*c+a.x*s,a.x*c-a.y*s,a.z);o=U(o,vec2(box(l-vec3(.34,0,0),vec3(.34,.018,.68),.012),1.));
 a=vec3(p.x,p.y-1.12,abs(p.z)-.7);c=${n(Math.cos(front))};s=${n(Math.sin(front))};l=vec3(a.x,a.y*c+a.z*s,a.z*c-a.y*s);o=U(o,vec2(box(l-vec3(0,.345,0),vec3(1.01,.345,.018),.012),1.));
 ${i===9?'o=U(o,vec2(box(p-vec3(0,1.145,0),vec3(1.03,.008,.15),.004),2.));':''}return o;`}}
