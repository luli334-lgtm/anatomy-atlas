/* Skull geometry: signed-distance model + surface nets. Units: 1 = 10 cm.
   x = lateral (+ = left side of the subject), y = up, z = anterior. */
var SKM=(function(){
'use strict';
const abs=Math.abs,sqrt=Math.sqrt,min=Math.min,max=Math.max,exp=Math.exp;
const clamp=(v,a,b)=>v<a?a:v>b?b:v,sm=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)},mix=(a,b,t)=>a+(b-a)*t;
function smin(a,b,k){const h=clamp(.5+.5*(b-a)/k,0,1);return mix(b,a,h)-k*h*(1-h)}
function smax(a,b,k){return -smin(-a,-b,k)}
function ell(x,y,z,a,b,c){const k0=sqrt((x/a)**2+(y/b)**2+(z/c)**2),k1=sqrt((x/a/a)**2+(y/b/b)**2+(z/c/c)**2);return k1<1e-9?-min(a,b,c):k0*(k0-1)/k1}
function cap(x,y,z,ax,ay,az,bx,by,bz,r,sx,sy,sz){sx=sx||1;sy=sy||1;sz=sz||1;const px=(x-ax)/sx,py=(y-ay)/sy,pz=(z-az)/sz,qx=(bx-ax)/sx,qy=(by-ay)/sy,qz=(bz-az)/sz;
  const h=clamp((px*qx+py*qy+pz*qz)/(qx*qx+qy*qy+qz*qz),0,1);return (sqrt((px-qx*h)**2+(py-qy*h)**2+(pz-qz*h)**2)-r)*min(sx,sy,sz)}
function rbox(x,y,z,cx,cy,cz,hx,hy,hz,r){const qx=abs(x-cx)-hx+r,qy=abs(y-cy)-hy+r,qz=abs(z-cz)-hz+r;return sqrt(max(qx,0)**2+max(qy,0)**2+max(qz,0)**2)+min(max(qx,qy,qz),0)-r}
const sph=(x,y,z,r)=>sqrt(x*x+y*y+z*z)-r;

/* ---------- arches ---------- */
const UA=s=>[.37*s,-.56,.67-.55*s*s],LA=s=>[.42*s,-.85+.03*s*s,.62-.55*s*s];
const TS=[.07,.2,.33,.45,.57,.69,.81,.92];
const TR=[[.03,.05,.024],[.027,.048,.024],[.032,.058,.03],[.034,.046,.034],[.034,.046,.034],[.046,.044,.046],[.046,.044,.046],[.043,.042,.043]];
function teeth(x,y,z,up){if(up?(y<-.73||y>-.55):(y<-.8||y>-.6))return 1;if(z<-.05)return 1;let d=1;
  for(let i=0;i<8;i++){const s=TS[i],r=TR[i];let cx,cy,cz;if(up){cx=.37*s;cy=-.64;cz=.67-.55*s*s}else{cx=.355*s;cy=-.705;cz=.615-.55*s*s}
    const ax=abs(x)-cx;if(abs(ax)>.06||abs(z-cz)>.06)continue;d=min(d,ell(ax,y-cy,z-cz,r[0],r[1],r[2]))}return d}

/* ---------- cranial cavity floor ---------- */
function floorInfo(ax,z){
  const zA=.12,wA=sm(zA-.05,zA+.05,z);
  const zP=ax<.1?-.1:-.1-.58*(ax-.1),wP=sm(zP-.05,zP+.05,z);
  const ridge=exp(-(((z-zP)/.035)**2))*sm(.08,.14,ax)*(1-sm(.5,.6,ax));
  let mid=mix(-.13,.02,1-sm(.1,.17,ax));const sel=exp(-((ax/.055)**2+((z+.03)/.04)**2));mid-=.075*sel;
  let fy=mix(-.28,mid,wP);fy=mix(fy,.005,ridge);
  const ant=ax<.07?mix(.17,.24,sm(.04,.07,ax)):.24+.05*sm(.1,.4,ax)*(1-sm(.4,.55,ax));
  fy=mix(fy,ant,wA);return{fy,wA,wP,ridge,sel,zP}}
function cavity(x,y,z){const ax=abs(x);const tp=1-.16*sm(-.2,.6,z);const e=ell(x/tp,y-.22,z+.15,.63,.68,.85)*tp;const f=floorInfo(ax,z);let d=smax(e,(f.fy-y)*.8,.03);
  d=max(d,-cap(x,y,z,0,.17,.66,0,.27,.52,.02,1,1,1));return d}

/* ---------- parts ---------- */
function cranium(x,y,z){const ax=abs(x);
  const tp=1-.16*sm(-.2,.6,z);let d=ell(x/tp,y-.2,z+.15,.7,.76,.92)*tp;d=smax(d,-.33-y,.08);
  d=max(d,-ell(ax-.71,y+.06,z-.1,.13,.2,.25));
  d=smin(d,ell(x,y+.02,z+.98,.08,.05,.05),.04);
  d=smin(d,ell(ax-.55,y+.29,z+.3,.06,.1,.07),.05);
  d=min(d,cap(ax,y,z,.45,-.29,-.12,.41,-.5,-.02,.011));d=smin(d,min(cap(ax,y,z,.47,-.13,.36,.56,-.15,.05,.03,1,1.4,1),cap(ax,y,z,.56,-.15,.05,.55,-.15,-.08,.03,1,1.4,1)),.03);
  d=smin(d,ell(ax-.12,y+.35,z+.29,.05,.035,.07),.02);
  return d}
function face(x,y,z){const ax=abs(x);
  let d=ell(x,y+.1,z-.33,.42,.46,.45);
  let al=1;for(let i=0;i<10;i++){const s0=-.95+i*.19,s1=s0+.19,a=UA(s0),b=UA(s1);al=min(al,cap(x,y,z,a[0],a[1],a[2],b[0],b[1],b[2],.045,1,1.3,1))}
  d=smin(d,al,.08);
  d=smin(d,ell(ax-.43,y+.12,z-.46,.09,.12,.11),.06);
  d=smin(d,cap(x,y,z,-.28,.19,.7,.28,.19,.7,.035,1,.6,1),.07);
  d=smin(d,cap(x,y,z,0,.13,.775,0,-.06,.84,.028,1.5,1,1),.04);
  d=smin(d,rbox(x,y,z,0,-.4,-.01,.14,.1,.1,.04),.04);
  d=smin(d,cap(ax,y,z,.15,-.3,.12,.17,-.5,.17,.02,1,1,2),.03);
  return d}
function nasalCav(x,y,z){const ax=abs(x);let d=rbox(x,y,z,0,-.25,.41,.1,.23,.33,.04);d=min(d,rbox(x,y,z,0,-.45,.14,.09,.07,.08,.02));const sep=max(ax-.012,z-.74,y+.03*0);d=max(d,-sep);
  d=max(d,-min(ell(ax-.1,y+.36,z-.42,.045,.035,.3),ell(ax-.1,y+.2,z-.4,.04,.03,.26),ell(ax-.1,y+.08,z-.32,.035,.025,.18)));
  d=smin(d,ell(x,y+.25,z-.8,.105,.17,.2),.02);d=smin(d,ell(x,y+.34,z-.78,.13,.08,.2),.03);return d}
const orbit=(x,y,z)=>ell(abs(x)-.3,y,z-.52,.2,.17,.37);
const fmag=(x,y,z)=>ell(x,y+.33,z+.42,.13,.2,.16);
const ear=(x,y,z)=>cap(abs(x),y,z,.75,-.17,-.17,.42,-.17,-.17,.038);
const infra=(x,y,z)=>sph(abs(x)-.24,y+.21,z-.69,.022);
const palate=(x,y,z)=>ell(x,y+.655,z-.33,.23,.06,.22);
function skullSolid(x,y,z){let d=smin(cranium(x,y,z),face(x,y,z),.06);d=min(d,teeth(x,y,z,1));
  d=max(d,-orbit(x,y,z));d=max(d,-nasalCav(x,y,z));d=max(d,-palate(x,y,z));d=max(d,-fmag(x,y,z));d=max(d,-ear(x,y,z));d=max(d,-infra(x,y,z));
  d=max(d,-sph(abs(x)-.5,y+.16,z+.06,.045));d=max(d,-cavity(x,y,z));return d}
const CUT=(y,z)=>y-(.36-.06*z);
const baseSolid=(x,y,z)=>max(skullSolid(x,y,z),CUT(y,z));
const calvSolid=(x,y,z)=>max(skullSolid(x,y,z),-CUT(y,z));
function mandSolid(x,y,z){const ax=abs(x);let d=1;
  for(let i=0;i<16;i++){const s0=-1.1+i*.1375,s1=s0+.1375,a=LA(s0),b=LA(s1);d=min(d,cap(x,y,z,a[0],a[1],a[2],b[0],b[1],b[2],.05,1,2.3,1))}
  d=smin(d,ell(x,y+.94,z-.61,.13,.07,.05),.04);
  let r=rbox(ax,y,z,.45,-.55,.05,.022,.29,.08,.012);
  r=smin(r,cap(ax,y,z,.44,-.86,-.01,.49,-.28,-.06,.03,.7,1,1),.03);
  r=smin(r,cap(ax,y,z,.41,-.74,.16,.435,-.23,.125,.022,.8,1,1),.02);
  r=max(r,-sph(ax-.47,y+.17,z-.035,.085));
  r=smin(r,ell(ax-.5,y+.215,z+.06,.075,.035,.042),.025);
  d=smin(d,r,.05);
  d=max(d,-sph(ax-.235,y+.86,z-.495,.018));
  d=min(d,teeth(x,y,z,0));return d}

/* ---------- labels ---------- */
// ids: see P table in viewer. 3 = right parietal (internal), 90 = tooth(maxilla) 91 tooth(mandible)
function vault(x,y,z){const ax=abs(x);
  if(y<-.2){ if(ax>.4&&z>-.5)return 5; if(z<-.17-.5*max(0,ax-.13))return 4; return 6}
  const t=clamp((.95-y)/.8,0,1);if(z>.08+.22*t)return 1;
  if(z<-.4&&ax<.58*clamp((.84-y)/.96,0,1))return 4;
  if(ax>.42&&y>-.08&&y<.1&&z>.14&&z<.32)return 6;
  if(ax>.38&&y<.2-1.0*(z+.2)**2&&z<.14&&z>-.62)return 5;
  return x>0?2:3}
function faceLab(x,y,z){const ax=abs(x);
  if(ax<.06&&y>-.06&&y<.14&&z>.72)return 10;
  if(y>.1||(ax>.36&&y>.04&&z>.4))return 1;
  if(ax>.33&&y>-.3&&((ax-.44)**2/.017+(y+.1)**2/.04)<1)return 9;
  return 8}
function orbitLab(x,y,z){const ax=abs(x),dx=(ax-.3)/.2,dy=y/.17,dz=(z-.52)/.37;
  if(dz<-.6)return 6;
  if(dy>.4)return 1;
  if(dx<-.45){if(dz>.62)return 8;if(dz>.3)return 11;return 7}
  if(dx>.45)return dz>.05?9:6;
  if(dy<-.4){if(dz<-.35&&dx<0)return 12;return dx>.15&&dz>.2?9:8}
  return dy>0?1:8}
function innerLab(x,y,z){const ax=abs(x);
  const f=floorInfo(ax,z);if(y>f.fy+.07)return vault(x,y,z);if(f.wA>.08&&f.wA<.92&&ax>.08)return 6;
  if(cap(x,y,z,0,.17,.66,0,.27,.52,.02)<.025&&y>.18)return 36;
  if(f.wA>.5){if(ax<.07)return 35;return y>.1?1:1}
  if(f.ridge>.35)return 37;
  if(f.wP>.5){if(ax<.15){return f.sel>.35?34:6}if(z>-.02-.3*(ax-.14))return 6;return 5}
  if(ax>.5&&z>-.45)return 5;
  return 4}
function baseLab(x,y,z){const ax=abs(x),E=.013;
  if(teeth(x,y,z,1)<.005)return 90;
  if(abs(fmag(x,y,z))<E&&y<-.15)return 25;
  if(abs(ear(x,y,z))<E)return 26;
  if(abs(infra(x,y,z))<E)return 30;
  if(cap(ax,y,z,.45,-.29,-.12,.41,-.5,-.02,.011)<E)return 28;
  if(ell(ax-.55,y+.29,z+.3,.06,.1,.07)<E&&y<-.24&&ax>.47)return 27;
  if(min(cap(ax,y,z,.47,-.13,.36,.56,-.15,.05,.03,1,1.4,1),cap(ax,y,z,.56,-.15,.05,.55,-.15,-.08,.03,1,1.4,1))<E&&ax>.47)return z>.2?9:29;
  if(abs(sph(ax-.5,y+.16,z+.06,.045))<E)return 5;
  if(abs(cavity(x,y,z))<E*1.5)return innerLab(x,y,z);
  if(abs(orbit(x,y,z))<E)return orbitLab(x,y,z);
  if(abs(nasalCav(x,y,z))<E){if(ax<.02)return y<-.2?13:7;if(z>.72)return 8;if(ell(ax-.1,y+.36,z-.42,.06,.05,.32)<0)return 8;return y>-.28?7:8}
  if(abs(palate(x,y,z))<E||(y<-.5&&ax<.3&&z<.2&&z>-.02)){return z<.17?12:8}
  if(cap(ax,y,z,.15,-.3,.12,.17,-.5,.17,.02,1,1,2)<E)return 6;
  if(ax<.15&&y<-.25&&z>-.15&&z<.15)return 6;
  if((y<-.35&&z>.1)||(z>.3&&y<.2))return faceLab(x,y,z);
  return vault(x,y,z)}
function mandLab(x,y,z){if(teeth(x,y,z,0)<.005)return 91;if(sph(abs(x)-.5,y+.215,z+.06,.085)<0)return 33;return 14}
const SUT={'1|2':20,'1|3':20,'2|3':21,'2|4':23,'3|4':23,'2|5':23,'3|5':23,'4|5':23,'5|6':23,'1|6':23,'2|6':23,'3|6':23,'1|5':23};
const VB=new Set([1,2,3,4,5,6]);

/* temporal bone parts (slide 20): Squamous 38, Tympanic 39, Petromastoid 37 */
function tsub(x,y,z){const ax=abs(x);
  if(ax<=.5&&y>-.2)return 5;
  if(y<-.2&&ax<.6)return 37;
  const r=Math.hypot(y+.17,z+.17);if(r<.09&&(y<-.15||z>-.15))return 39;
  if(z<-.24&&y<-.04)return 37;
  return 38}
/* ---------- surface nets ---------- */
function nets(f,b0,b1,h){
  const nx=Math.ceil((b1[0]-b0[0])/h)+1,ny=Math.ceil((b1[1]-b0[1])/h)+1,nz=Math.ceil((b1[2]-b0[2])/h)+1;
  const V=new Float32Array(nx*ny*nz);
  // coarse pass to skip far regions
  const C=4,cx=Math.ceil((nx-1)/C)+1,cy=Math.ceil((ny-1)/C)+1,cz=Math.ceil((nz-1)/C)+1,CV=new Float32Array(cx*cy*cz);
  for(let k=0;k<cz;k++)for(let j=0;j<cy;j++)for(let i=0;i<cx;i++)CV[i+cx*(j+cy*k)]=f(b0[0]+i*C*h,b0[1]+j*C*h,b0[2]+k*C*h);
  const T=C*h*1.9;
  for(let K=0;K<cz-1;K++)for(let J=0;J<cy-1;J++)for(let I=0;I<cx-1;I++){
    let far=true,v0=CV[I+cx*(J+cy*K)];for(let c=0;c<8;c++){const v=CV[(I+(c&1))+cx*((J+(c>>1&1))+cy*(K+(c>>2&1)))];if(abs(v)<T||(v<0)!==(v0<0)){far=false;break}}
    for(let k=K*C;k<=min(K*C+C,nz-1);k++)for(let j=J*C;j<=min(J*C+C,ny-1);j++)for(let i=I*C;i<=min(I*C+C,nx-1);i++){const id=i+nx*(j+ny*k);
      if(far)V[id]=v0;else if(V[id]===0)V[id]=f(b0[0]+i*h,b0[1]+j*h,b0[2]+k*h)||1e-6}}
  const CI=new Int32Array((nx-1)*(ny-1)*(nz-1)).fill(-1),P=[];
  const E=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];
  const cv=new Float32Array(8);
  for(let k=0;k<nz-1;k++)for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){let m=0;
    for(let c=0;c<8;c++){const v=V[(i+(c&1))+nx*((j+(c>>1&1))+ny*(k+(c>>2&1)))];cv[c]=v;if(v<0)m|=1<<c}
    if(m===0||m===255)continue;let sx=0,sy=0,sz=0,n=0;
    for(const[a,b]of E){const va=cv[a],vb=cv[b];if((va<0)===(vb<0))continue;const t=va/(va-vb);
      sx+=(a&1)+((b&1)-(a&1))*t;sy+=(a>>1&1)+((b>>1&1)-(a>>1&1))*t;sz+=(a>>2&1)+((b>>2&1)-(a>>2&1))*t;n++}
    CI[i+(nx-1)*(j+(ny-1)*k)]=P.length/3;P.push(b0[0]+(i+sx/n)*h,b0[1]+(j+sy/n)*h,b0[2]+(k+sz/n)*h)}
  const F=[],cid=(i,j,k)=>CI[i+(nx-1)*(j+(ny-1)*k)];
  for(let k=1;k<nz-1;k++)for(let j=1;j<ny-1;j++)for(let i=1;i<nx-1;i++){const v0=V[i+nx*(j+ny*k)];
    const q=(a,b,c,d,fl)=>{if(a<0||b<0||c<0||d<0)return;if(fl)F.push(a,b,c,a,c,d);else F.push(a,c,b,a,d,c)};
    if(i<nx-1){const v1=V[i+1+nx*(j+ny*k)];if((v0<0)!==(v1<0))q(cid(i,j-1,k-1),cid(i,j,k-1),cid(i,j,k),cid(i,j-1,k),v0<0)}
    if(j<ny-1){const v1=V[i+nx*(j+1+ny*k)];if((v0<0)!==(v1<0))q(cid(i-1,j,k-1),cid(i-1,j,k),cid(i,j,k),cid(i,j,k-1),v0<0)}
    if(k<nz-1){const v1=V[i+nx*(j+ny*(k+1))];if((v0<0)!==(v1<0))q(cid(i-1,j-1,k),cid(i,j-1,k),cid(i,j,k),cid(i-1,j,k),v0<0)}}
  return{P,F}}

/* ---------- build ---------- */
function build(h){h=h||.017;const out={pos:[],nor:[],lab:[],part:[]};
  const parts=[[baseSolid,baseLab,[-.8,-.78,-1.12],[.8,.5,.95],0],[calvSolid,baseLab,[-.8,.22,-1.12],[.8,1.02,.95],1],[mandSolid,mandLab,[-.62,-1.06,-.2],[.62,-.12,.75],2]];
  for(const[f,L,b0,b1,part]of parts){const{P,F}=nets(f,b0,b1,h);
    const N=new Float32Array(P.length),e=h*.5;
    for(let v=0;v<P.length;v+=3){const x=P[v],y=P[v+1],z=P[v+2];let gx=f(x+e,y,z)-f(x-e,y,z),gy=f(x,y+e,z)-f(x,y-e,z),gz=f(x,y,z+e)-f(x,y,z-e);const l=Math.hypot(gx,gy,gz)||1;N[v]=gx/l;N[v+1]=gy/l;N[v+2]=gz/l}
    for(let t=0;t<F.length;t+=3){const a=F[t]*3,b=F[t+1]*3,c=F[t+2]*3;
      const x=(P[a]+P[b]+P[c])/3,y=(P[a+1]+P[b+1]+P[c+1])/3,z=(P[a+2]+P[b+2]+P[c+2])/3;let l=L(x,y,z);
      if(VB.has(l)){const s=.016;for(const[dx,dy,dz]of[[s,0,0],[-s,0,0],[0,s,0],[0,-s,0],[0,0,s],[0,0,-s]]){const m=L(x+dx,y+dy,z+dz);if(m!==l&&VB.has(m)){const k=SUT[min(l,m)+'|'+max(l,m)];if(k){l=k;break}}}}
      else if(l<20){const s=.012;for(const[dx,dy,dz]of[[s,0,0],[-s,0,0],[0,s,0],[0,-s,0],[0,0,s],[0,0,-s]]){const m=L(x+dx,y+dy,z+dz);if(m!==l&&m<20&&m!==3&&l!==3){l=100+l;break}}}
      if(l===5&&part!==2)l=tsub(x,y,z);
      for(const q of[a,b,c]){out.pos.push(P[q],P[q+1],P[q+2]);out.nor.push(N[q],N[q+1],N[q+2]);out.lab.push(l);out.part.push(part)}}}
  return out}
return{build,vault,floorInfo};
})();
if(typeof module!=='undefined')module.exports=SKM;
