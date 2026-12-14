/* Interactive schematic 3D skull: plain WebGL, no libraries.
   Coordinates: x = right/left, y = up, z = forward (anterior). */
function initSkull3D(root){
'use strict';
const cv=root.querySelector('canvas');
const gl=cv.getContext('webgl',{antialias:true,preserveDrawingBuffer:false});
if(!gl){root.querySelector('.s3-info').innerHTML='<p>הדפדפן לא תומך בתלת-ממד (WebGL).</p>';return}

/* ---------- parts (id -> info) ---------- */
const G='<span class="s3pill">מהסיכום של גל</span> ',L='<span class="s3pill">הערת המרצה</span> ',B='<span class="s3pill">מסיכום אנטומיה ב</span> ',M='<span class="s3pill">מתמונה במצגת</span> ';
const P={
 1:{en:'Frontal',he:'עצם המצח',k:'bone',c:[0.478,0.651,0.855],d:'עצם בודדת, שטוחה. יוצרת את המצח ואת הגג של ארובות העיניים (roof of orbits). בלידה יש 2 עצמות פרונטליות, והן מתאחות עד גיל 8. יש בה סינוס.'},
 2:{en:'Parietal',he:'עצם הקודקוד (×2)',k:'bone',c:[0.275,0.549,0.216],d:'זוג עצמות שטוחות בחלק העליון של הגולגולת. התפר מול ה-Frontal: Coronal suture. התפר בין שתיהן: Sagittal suture.'},
 4:{en:'Occipital',he:'עצם העורף',k:'bone',c:[0.502,0.235,0.824],d:'עצם בודדת, שטוחה, בחלק האחורי. מכילה את ה-Foramen magnum. סובבי את הגולגולת ותסתכלי מלמטה.'},
 5:{en:'Temporal',he:'עצם הרקה (×2)',k:'bone',c:[0.871,0.204,0.141],d:'זוג, Irregular, בצד ובבסיס הגולגולת. מכילה את כל חלקי האוזן. לפי התמונה במצגת היא בנויה מ-3 חלקים: Squamous (למעלה), Tympanic (סביב פתח האוזן) ו-Petromastoid (מאחור ובפנים), ויש לה 2 זיזים: Zygomatic process ו-Styloid process. מבחוץ רואים גם את ה-External auditory meatus ואת ה-Mastoid process. מבפנים: ה-Petrous temporal bone (האוזן התיכונה והפנימית) וה-Internal auditory meatus.'},
 6:{en:'Sphenoid',he:'עצם היתד',k:'bone',c:[0.886,0.871,0.157],d:'עצם בודדת, Irregular, בבסיס הגולגולת. רק חלק קטן ממנה נראה מבחוץ, באזור הרקה (ובעומק ארובת העין). במרכזה ה-Sella turcica, שבו יושבת יותרת המוח. יש בה סינוס. '+G+'בצורת עטלף.'},
 7:{en:'Ethmoid',he:'עצם המסננת',k:'bone',c:[0.157,0.753,0.886],d:'עצם בודדת, Irregular, בין ה-Frontal ל-Sphenoid, על קו האמצע. מבחוץ רואים אותה רק בדופן המדיאלית של ארובת העין. בתוכה ה-Cribriform plate עם חורים לעצב הריח, וה-Crista galli. בונה את הגג והדפנות של חלל האף ואת החלק העליון של מחיצת האף. יש בה סינוס.'},
 8:{en:'Maxilla',he:'הלסת העליונה',k:'bone',c:[0.627,0.871,0.376],d:'Irregular. בה ה-Infraorbital foramen (עצב ה-trigeminal). '+G+'כל השיניים העליונות יושבות בה, והיא יוצרת חלק מהחלק העליון של הפה. יוצרת את הקדמה של החיך הקשה. יש בה סינוס.'},
 9:{en:'Zygomatic',he:'עצם הלחי (×2)',k:'bone',c:[0.918,0.392,0.118],d:G+'במבט מלפנים מתחברת ל-Maxilla ול-Frontal. במבט מהצד מתחברת ל-Temporal ויוצרת קשת. יוצרת את החלק הלטרלי של ארובת העין ואת מבנה הלחיים.'},
 10:{en:'Nasal',he:'עצמות האף (×2)',k:'bone',c:[0.784,0.471,0.157],d:G+'שתי עצמות קטנות ושטוחות שיוצרות את החלק החיצוני של האף (גשר האף).'},
 11:{en:'Lacrimal',he:'עצם הדמעות (×2)',k:'bone',c:[0.839,0.196,0.745],d:G+'בצד המדיאלי של ארובת העין, והצד הלטרלי של האף. הדמעות מתנקזות בתעלת ניקוז הדמעות אל חלל האף.'},
 12:{en:'Palatine',he:'עצם החיך',k:'bone',c:[0.910,0.376,0.588],d:'החלק האחורי של החיך הקשה (מקדימה Maxilla). בשלב העוברי יש 2 עצמות palatine, ואם הן לא מתחברות נוצר חיך שסוע. בונה את רצפת חלל האף יחד עם ה-Maxilla.'},
 13:{en:'Vomer',he:'ה-Vomer',k:'bone',c:[0.235,0.353,0.784],d:'החלק התחתון של מחיצת האף (מעליו ה-Ethmoid, ומקדימה סחוס היאליני).'},
 14:{en:'Mandible',he:'הלסת התחתונה',k:'bone',c:[0.157,0.706,0.933],d:'עצם בודדת. השיניים התחתונות יושבות בה. מחוברת לגולגולת במפרק ה-temporo-mandibular (מפרק הלסת). '+G+'מתחברת לגולגולת לפני האוזן, במפרק סינוביאלי. אפשר להסתיר אותה בכפתור למטה כדי לראות את החיך.'},
 20:{en:'Coronal suture',he:'התפר הקורונלי',k:'sut',d:'התפר בין ה-Frontal ל-Parietal. מפרק פיברוטי (suture). '+G+'עובר במישור הקורונלי.'},
 21:{en:'Sagittal suture',he:'התפר הסגיטלי',k:'sut',d:'התפר בין שתי ה-Parietal, על קו האמצע. '+G+'עובר במישור הסגיטלי.'},
 22:{en:'Suture',he:'תפר',k:'none',d:''},
 23:{en:'Suture',he:'תפר',k:'sut',d:'המפרקים בין עצמות הכיפה הם מפרקים מסוג sutures (פיברוטיים), והם נעלמים עם הגיל כי הרקמה הפיברוטית מתגרמת. '+G+'ה-Temporal יוצרת תפרים עם ה-Occipital ועם ה-Parietal. (במצגת מופיעים בשם רק ה-Coronal וה-Sagittal.)'},
 24:{en:'Bregma',he:'ברגמה',k:'feat',c:[.97,.97,.97],d:'נקודת המפגש בין ה-Coronal וה-Sagittal suture. אצל תינוק כאן ה-Anterior fontanelle, האזור הרך.'},
 25:{en:'Foramen magnum',he:'החור הגדול',k:'hole',d:'ב-Occipital. דרכו חוט השדרה, שמתחיל במוח, עובר אל עמוד השדרה.'},
 26:{en:'External auditory meatus',he:'פתח תעלת האוזן',k:'hole',d:'ב-Temporal. הפתח של תעלת השמע החיצונית.'},
 27:{en:'Mastoid process',he:'הזיז הפטמתי',k:'feat',of:5,d:'ב-Temporal. '+G+'זיז גדול מאחורי פתח השמע, בצורת פטמה. מתחבר אליו שריר גדול שאחראי על תנועת הצוואר.'},
 28:{en:'Styloid process',he:'הזיז המרצעי',k:'feat',of:5,d:'ב-Temporal. '+G+'זיז קטן וחד.'},
 29:{en:'Zygomatic process',he:'הזיז הזיגומטי של ה-Temporal',k:'feat',of:5,d:M+'זיז קדמי של ה-Temporal, שאליו מתחברת עצם הלחי. יחד הם יוצרים את הקשת שבצד הפנים.'},
 30:{en:'Infraorbital foramen',he:'הנקב שמתחת לארובה',k:'hole',d:'ב-Maxilla, מתחת לארובת העין. דרכו עובר עצב ה-trigeminal, שמעביר תחושות מגע וכאב מהפנים, העיניים והשיניים אל המוח.'},
 33:{en:'TMJ',he:'מפרק הלסת',k:'feat',of:14,d:'המפרק בין ראש ה-Mandible ל-Temporal, ממש לפני פתח האוזן. מפרק סינוביאלי מיוחד: יש בו דיסק של סחוס פיברוטי. Temporalis ו-Masseter מרימים את הלסת, ה-Pterygoids מזיזים מצד לצד, ו-Supra & infra hyoid מורידים.'},
 34:{en:'Sella turcica',he:'"האוכף הטורקי"',k:'feat',of:6,d:'שקע במרכז ה-Sphenoid, בתוך קרקעית הגולגולת. בו יושבת בלוטת יותרת המוח (hypophysis). '+G+'שבר ב-Sella turcica עלול לפגוע בבלוטה. הסירי את כיפת הגולגולת כדי לראות אותו.'},
 35:{en:'Cribriform plate',he:'הלוח המחורר',k:'feat',of:7,d:'החלק של ה-Ethmoid בקרקעית הגולגולת, משני צדי ה-Crista galli. דרך החורים הקטנים בו עוברים סעיפי עצב הריח מהאף אל המוח. '+G+'שבר בו עלול לפגוע בחוש הריח.'},
 36:{en:'Crista galli',he:'הכרבולת',k:'feat',of:7,d:'בליטה קטנה של ה-Ethmoid על קו האמצע, בחלק הקדמי של קרקעית הגולגולת מבפנים.'},
 37:{en:'Petromastoid',he:'החלק הפטרו-מסטואידי של ה-Temporal',k:'feat',of:5,c:[.72,.16,.2],d:M+'החלק האחורי של ה-Temporal: Petrous + Mastoid. מבחוץ, מאחורי פתח האוזן, נמצא ה-Mastoid process. מבפנים, בקרקעית הגולגולת, זה ה-Petrous temporal bone: '+G+'רכס שהולך באלכסון מלטרל למדיאל. בתוכו האוזן התיכונה והפנימית, ובו ה-Internal auditory meatus, שדרכו עצב השמיעה עובר אל המוח. הסירי את הכיפה כדי לראות את הרכס.'},
 38:{en:'Squamous',he:'החלק הקשקשי של ה-Temporal',k:'feat',of:5,c:[.96,.5,.45],d:M+'החלק הדק והשטוח למעלה. בונה את דופן הגולגולת בצד (אזור הרקה), ויוצר תפר עם ה-Parietal.'},
 39:{en:'Tympanic',he:'החלק הטימפני של ה-Temporal',k:'feat',of:5,c:[.99,.7,.55],d:M+'החלק הקטן שמקיף את פתח תעלת האוזן (External auditory meatus).'},
};

const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
/* ---------- geometry (model.js) ---------- */
const HOLE=[.16,.12,.11],SUT=[.35,.27,.22],TOOTH=[.97,.95,.88];
const MESH=SKM.build(.017);
const pos=MESH.pos,nor=MESH.nor,col=[],ids=[],part=MESH.part;
const bns=[],HB={25:4,26:5,30:8};
for(let i=0;i<MESH.lab.length;i++){let l=MESH.lab[i],c,id;
  if(l===90){id=8;c=TOOTH}else if(l===91){id=14;c=TOOTH}
  else if(l>=100){id=l-100;c=P[id].c.map(v=>v*.6)}
  else{id=l===3?2:l;const p=P[id];if(p.k==='hole')c=HOLE;else if(p.k==='sut')c=SUT;else if(p.k==='feat')c=p.c||P[p.of].c.map(v=>Math.min(1,v*1.15+.05));else c=p.c}
  const p=P[id];let bo=p.k==='bone'?id:(p.of||HB[id]||0);if(l===90||l===91)bo=-5;
  col.push(c[0],c[1],c[2]);ids.push(id);bns.push(bo)}
/* ---------- GL ---------- */
const nv=pos.length/3;
function buf(a,sz,loc){const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(a),gl.STATIC_DRAW);return{b,sz}}
const bp=buf(pos,3),bn=buf(nor,3),bc=buf(col,3),bi=buf(ids,1);
const bm=buf(part,1),bb=buf(bns,1);
const vs=`attribute vec3 p,n,c;attribute float id,md,bo;uniform mat4 M,Pm;uniform float sel,hov,hideM,pick,lift,allc,iso;uniform mediump float pass;varying vec3 vc,vn;varying float vid;
void main(){vec4 w=M*vec4(p,1.);gl_Position=Pm*w;if(md>1.5&&hideM>.5)gl_Position=vec4(2.,2.,2.,1.);if(md>.5&&md<1.5){w=M*vec4(p+vec3(0.,lift*1.6,-lift*.3),1.);gl_Position=Pm*w;if(lift>.99)gl_Position=vec4(2.,2.,2.,1.);}vn=mat3(M)*n;vid=id;float mt=(abs(id-sel)<.5||abs(bo-sel)<.5)?1.:0.;if(iso>.5&&((pass<.5&&mt<.5)||(pass>.5&&mt>.5)))gl_Position=vec4(2.,2.,2.,1.);
 float s=(abs(id-sel)<.5||abs(bo-sel)<.5)?1.:0.,h=(abs(id-hov)<.5||abs(bo-hov)<.5)?1.:0.;float L=dot(c,vec3(.3,.55,.15));vec3 g=bo<-1.?c:(L<.2?c:vec3(.93,.9,.84)*(.72+.28*smoothstep(.25,.6,L)));
 vec3 k=mix(g,c,max(s,allc));k=mix(k,k*1.12+.05,h*(1.-s)*.7);vc=k;}`;
const fs=`precision mediump float;varying vec3 vc,vn;varying float vid;uniform float pick,pass;
void main(){if(pick>.5){gl_FragColor=vec4(vid/255.,0.,0.,1.);return;}vec3 n=normalize(vn);if(n.z<0.)n=-n;
 float d=max(dot(n,normalize(vec3(.35,.55,1.))),0.),r=max(dot(n,normalize(vec3(-.6,.2,.4))),0.);
 if(pass>.5){gl_FragColor=vec4(vec3(.55,.53,.5)*(.6+.4*d),.045);return;}gl_FragColor=vec4(vc*(.38+.62*d+.18*r),1.);}`;
function sh(t,s){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(o);return o}
const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,vs));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))console.error("LINK",gl.getProgramInfoLog(pr));gl.useProgram(pr);
for(const[nm,b]of [['p',bp],['n',bn],['c',bc],['id',bi],['md',bm],['bo',bb]]){const l=gl.getAttribLocation(pr,nm);gl.bindBuffer(gl.ARRAY_BUFFER,b.b);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,b.sz,gl.FLOAT,false,0,0)}
const U=n=>gl.getUniformLocation(pr,n),uM=U('M'),uP=U('Pm'),uS=U('sel'),uH=U('hov'),uHM=U('hideM'),uPk=U('pick'),uL=U('lift'),uA=U('allc'),uI=U('iso'),uPs=U('pass');
gl.enable(gl.DEPTH_TEST);
let fb=null,fbt=null,fbr=null,fw=0,fh=0;
function ensureFB(w,h){if(fb&&fw===w&&fh===h)return;fw=w;fh=h;if(!fb){fb=gl.createFramebuffer();fbt=gl.createTexture();fbr=gl.createRenderbuffer()}
  gl.bindTexture(gl.TEXTURE_2D,fbt);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);
  gl.bindRenderbuffer(gl.RENDERBUFFER,fbr);gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT16,w,h);
  gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,fbt,0);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,fbr);gl.bindFramebuffer(gl.FRAMEBUFFER,null)}

/* ---------- camera ---------- */
const st={yaw:-.6,pitch:.15,dist:4.6,sel:-1,hov:-1,hideM:0,tg:[0,-.05,0],lift:0,allc:0,iso:0};
let anim=null;
function mats(){const w=cv.width,h=cv.height,asp=w/h,f=1/Math.tan(.5*.62);const n=.1,fr=20;
  const Pm=[f/asp,0,0,0,0,f,0,0,0,0,(fr+n)/(n-fr),-1,0,0,2*fr*n/(n-fr),0];
  const cy=Math.cos(st.yaw),sy=Math.sin(st.yaw),cp=Math.cos(st.pitch),sp=Math.sin(st.pitch);
  // M = T(0,0,-dist) * Rx(pitch) * Ry(yaw) * T(0,-ty,0)   (column-major)
  const R=[cy,sp*sy,-cp*sy,0, 0,cp,sp,0, sy,-sp*cy,cp*cy,0, 0,0,0,1];
  const g=st.tg;for(let k=0;k<3;k++)R[12+k]=-(R[k]*g[0]+R[4+k]*g[1]+R[8+k]*g[2]);R[14]-=st.dist;
  return{Pm,M:R}}
function draw(pick){const dpr=Math.min(window.devicePixelRatio||1,2),w=Math.round(cv.clientWidth*dpr),h=Math.round(cv.clientHeight*dpr);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
  const{Pm,M}=mats();gl.uniformMatrix4fv(uM,false,M);gl.uniformMatrix4fv(uP,false,Pm);gl.uniform1f(uS,st.sel);gl.uniform1f(uH,st.hov);gl.uniform1f(uHM,st.hideM);gl.uniform1f(uPk,pick?1:0);gl.uniform1f(uL,st.lift);gl.uniform1f(uA,st.allc);gl.uniform1f(uI,st.iso);gl.uniform1f(uPs,0);
  if(pick){ensureFB(w,h);gl.bindFramebuffer(gl.FRAMEBUFFER,fb)}else gl.bindFramebuffer(gl.FRAMEBUFFER,null);
  gl.viewport(0,0,w,h);const dk=document.documentElement.dataset.theme==='dark'||root.classList.contains('dark');
  if(pick)gl.clearColor(0,0,0,1);else gl.clearColor(0,0,0,0);
  gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.drawArrays(gl.TRIANGLES,0,nv);
  if(st.iso&&!pick){gl.uniform1f(uPs,1);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);gl.drawArrays(gl.TRIANGLES,0,nv);gl.depthMask(true);gl.disable(gl.BLEND);gl.uniform1f(uPs,0)}}
let raf=0;const req=()=>{if(!raf)raf=requestAnimationFrame(()=>{raf=0;if(anim)anim();draw(false)})};
function pickAt(cx,cy){const r=cv.getBoundingClientRect(),dpr=cv.width/r.width;draw(true);const px=new Uint8Array(4);gl.readPixels(Math.round((cx-r.left)*dpr),Math.round(cv.height-(cy-r.top)*dpr),1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);gl.bindFramebuffer(gl.FRAMEBUFFER,null);const id=px[0];return id&&P[id]&&P[id].k!=='none'?id:-1}

/* ---------- interaction ---------- */
const info=root.querySelector('.s3-info'),tip=root.querySelector('.s3-tip'),lg=root.querySelector('.s3-legend');
let quiz=null;
/* sub-structures of each bone, as described in the texts above (added 03.12.2026) */
const KIDS={1:[20,24],2:[20,21,24],4:[25],5:[38,39,37,26,27,28,29,33],6:[34],7:[35,36],8:[30],14:[33]};
const PARENT={};Object.entries(KIDS).forEach(([b,L])=>L.forEach(k=>{(PARENT[k]=PARENT[k]||[]).push(+b)}));
const VIEWOF={20:'top',21:'top',24:'top',38:'side',39:'side',25:'bottom',26:'side',27:'side',28:'side',29:'side',33:'side',30:'front',34:'in',35:'in',36:'in',37:'in'};
const NAMES=Object.keys(P).map(Number).filter(i=>P[i].k!=='none'&&i!==23).sort((a,b)=>P[b].en.length-P[a].en.length),BYN={};NAMES.forEach(i=>BYN[P[i].en]=i);
const NRE=new RegExp('\\b('+NAMES.map(i=>P[i].en.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')\\b','g');
const linkify=(d,self)=>d.split(/(<[^>]+>)/).map(s=>s.charAt(0)==='<'?s:s.replace(NRE,m=>BYN[m]===self?m:`<button class="s3lnk" data-p="${BYN[m]}" dir="ltr">${m}</button>`)).join('');
const chip=k=>`<button class="s3-lk" data-p="${k}" dir="ltr">${P[k].en}</button>`;
const LNK={};function chapLinks(id){if(LNK[id]!=null)return LNK[id];const re=new RegExp('\\b'+P[id].en.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\b','i');let sec='',fig='';
  for(const ch of ['skull','headcav']){const V=document.getElementById('v-'+ch);if(!V)continue;
   if(!sec)for(const h of V.querySelectorAll('h3')){if(h.closest('.s3')||/תלת-ממד|בדקי את עצמך/.test(h.textContent))continue;let t=h.textContent,n=h.nextElementSibling;while(n&&n.tagName!=='H3'){if(!n.querySelector('#s3root'))t+=' '+n.textContent;n=n.nextElementSibling}
    if(re.test(t)){const lab=h.textContent.replace(/\s+/g,' ').trim();sec=`<button class="s3j" data-jch="${ch}" data-jsec="${lab.slice(0,18).replace(/"/g,'')}">בפרק: ${lab.length>40?lab.slice(0,38)+'…':lab}</button>`;break}}
   if(!fig){const f=[...V.querySelectorAll('figure[data-src]')].find(f=>re.test(f.dataset.cap||''));if(f){const n=f.dataset.src.split('/').pop().replace(/\.webp$/,'.jpg');fig=`<button class="s3j" data-jch="${ch}" data-jimg="${f.dataset.src}">תמונה מהמצגת</button>`}}}
  return LNK[id]=sec||fig?`<p class="s3-more">${[sec,fig].filter(Boolean).join(' · ')}</p>`:''}
function legSel(id){if(lg)lg.querySelectorAll('[data-l],[data-p]').forEach(b=>b.classList.toggle('on',+(b.dataset.l||b.dataset.p)===id))}
function goPart(k){if(quiz)return;const v=VIEWOF[k];stopSpin();if(v==='in'){if(!capOn)cb.onclick()}else if(v)goView(v);show(k)}
function show(id){if(st.iso&&id<0)return;st.sel=id;req();updIso();const bg=root.querySelector('.s3-badge span');if(bg)bg.textContent=(!quiz&&id>0&&P[id])?P[id].en+' · '+P[id].he:'';if(quiz){quizAnswer(id);return}legSel(id);
  if(id<0){info.innerHTML=intro;return}const p=P[id],par=PARENT[id]||[],kids=KIDS[id]||[];
  info.innerHTML=`<div class="s3-name"><b dir="ltr">${p.en}</b><span>${p.he}</span></div>${par.length?`<p class="s3-par">חלק מ: ${par.map(chip).join(' ')}</p>`:''}<p>${linkify(p.d,id)}</p>${kids.length?`<div class="s3-kids"><b>מבנים ב-<span dir="ltr">${p.en}</span>, לחצי כדי לסמן:</b><div>${kids.map(chip).join('')}</div></div>`:''}${chapLinks(id)}`;
  info.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>goPart(+b.dataset.p));
  info.querySelectorAll('.s3j').forEach(b=>b.onclick=()=>{const go=()=>{const V=document.getElementById('v-'+b.dataset.jch);if(!V)return;
   const el=b.dataset.jimg?V.querySelector(`figure[data-src="${b.dataset.jimg}"]`):[...V.querySelectorAll('h3')].find(h=>h.textContent.replace(/\s+/g,' ').trim().startsWith(b.dataset.jsec));if(!el)return;
   el.scrollIntoView({block:b.dataset.jimg?'center':'start'});if(!b.dataset.jimg)window.scrollBy(0,-84);el.classList.add('s3flash');setTimeout(()=>el.classList.remove('s3flash'),2400)};
   if(location.hash!=='#'+b.dataset.jch){location.hash='#'+b.dataset.jch;setTimeout(go,150)}else go()})}
const intro=info.innerHTML;
let drag=null,pts=new Map();
cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY]);drag={x:e.clientX,y:e.clientY,moved:0,yaw:st.yaw,pitch:st.pitch,d0:pts.size===2?dist2():0,dist:st.dist};anim=null;stopSpin()});
function dist2(){const a=[...pts.values()];return Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1])}
cv.addEventListener('pointermove',e=>{if(pts.has(e.pointerId))pts.set(e.pointerId,[e.clientX,e.clientY]);
  if(drag&&pts.size===2){if(!drag.d0){drag.d0=dist2();drag.dist=st.dist}st.dist=clamp(drag.dist*drag.d0/dist2(),2.2,7);drag.moved=99;req();return}
  if(drag){const dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag.moved=Math.max(drag.moved,Math.abs(dx)+Math.abs(dy));st.yaw=drag.yaw+dx*.01;st.pitch=clamp(drag.pitch+dy*.01,-1.5,1.5);tip.hidden=true;req();return}
  if(e.pointerType==='mouse'){const id=pickAt(e.clientX,e.clientY);if(id!==st.hov){st.hov=id;req()}
    if(id>0&&!quiz){const r=root.getBoundingClientRect();tip.hidden=false;tip.textContent=P[id].en;tip.style.left=(e.clientX-r.left+12)+'px';tip.style.top=(e.clientY-r.top+12)+'px'}else tip.hidden=true}});
const up=e=>{pts.delete(e.pointerId);if(drag&&drag.moved<6&&pts.size===0)show(pickAt(e.clientX,e.clientY));if(pts.size===0)drag=null};
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',e=>{pts.delete(e.pointerId);drag=null});
cv.addEventListener('pointerleave',()=>{if(st.hov!==-1){st.hov=-1;req()}tip.hidden=true});
cv.addEventListener('wheel',e=>{e.preventDefault();st.dist=clamp(st.dist*Math.exp(e.deltaY*.0012),2.2,7);req()},{passive:false});
/* views */
const VIEWS={front:[0,.08],side:[-Math.PI/2,.05],back:[Math.PI,.1],top:[0,1.45],bottom:[0,-1.35],oblique:[-.6,.15]};
function goView(k){const[ty,tp]=VIEWS[k];let y0=st.yaw,p0=st.pitch;let dy=ty-y0;dy=Math.atan2(Math.sin(dy),Math.cos(dy));const t0=performance.now();
  anim=()=>{const t=Math.min(1,(performance.now()-t0)/600),e=t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;st.yaw=y0+dy*e;st.pitch=p0+(tp-p0)*e;if(t<1)req();else anim=null};req()}
root.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{stopSpin();goView(b.dataset.view)});
const mb=root.querySelector('[data-act="mand"]');mb.onclick=()=>{st.hideM=st.hideM?0:1;mb.classList.toggle('on',!!st.hideM);mb.textContent=st.hideM?'הצג לסת תחתונה':'הסתר לסת תחתונה';req()};
const cb=root.querySelector('[data-act="cap"]');let capOn=0;
cb.onclick=()=>{capOn^=1;cb.classList.toggle('on',!!capOn);cb.textContent=capOn?'החזר את כיפת הגולגולת':'הסר את כיפת הגולגולת';const a0=st.lift,a1=capOn?1:0,t0=performance.now();
  const prev=anim;anim=()=>{const t=Math.min(1,(performance.now()-t0)/700);st.lift=a0+(a1-a0)*(t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2);if(t<1)req();else anim=null};
  if(capOn&&Math.abs(st.pitch)<.6){const y0=st.yaw,p0=st.pitch,t1=performance.now();const base=anim;anim=()=>{base&&base();const t=Math.min(1,(performance.now()-t1)/700),e=t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;st.pitch=p0+(1.0-p0)*e;if(t<1)req()}}
  req()};
const ab=root.querySelector('[data-act="all"]');ab.onclick=()=>{st.allc=st.allc?0:1;ab.classList.toggle('on',!!st.allc);ab.textContent=st.allc?'חזרה לשחור-לבן':'צבע את כל העצמות';req()};
const ib=root.querySelector('[data-act="iso"]');
function flyTo(tg,ds){const g0=st.tg.slice(),d0=st.dist,t0=performance.now();anim=()=>{const t=Math.min(1,(performance.now()-t0)/600),e=t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;st.tg=g0.map((v,k)=>v+(tg[k]-v)*e);st.dist=d0+(ds-d0)*e;if(t<1)req();else anim=null};req()}
function isoFocus(){let n=0,c=[0,0,0],lo=[9,9,9],hi=[-9,-9,-9];for(let i=0;i<ids.length;i++){if(!(ids[i]===st.sel||bns[i]===st.sel))continue;if(part[i]===2&&st.hideM)continue;if(part[i]===1&&st.lift>.5)continue;
  for(let k=0;k<3;k++){const v=pos[i*3+k];c[k]+=v;if(v<lo[k])lo[k]=v;if(v>hi[k])hi[k]=v}n++}
  if(!n)return;const ctr=lo.map((v,k)=>(v+hi[k])/2),r=Math.hypot(hi[0]-lo[0],hi[1]-lo[1],hi[2]-lo[2])/2;flyTo(ctr,clamp(r*3.4,1.4,4.6))}
function updIso(){ib.disabled=!(st.sel>0)&&!st.iso;ib.classList.toggle('on',!!st.iso);ib.textContent=st.iso?'הצג את כל הגולגולת':'בודד את החלק (Isolate)';if(st.iso&&st.sel>0)isoFocus()}
ib.onclick=()=>{if(quiz)return;if(st.iso){st.iso=0;updIso();flyTo([0,-.05,0],4.6)}else if(st.sel>0){st.iso=1;updIso()}req()};
let spin=null;function stopSpin(){if(spin){clearInterval(spin);spin=null}}
/* quiz */
const QL=[1,2,4,5,6,7,8,9,10,11,12,13,14,20,21,24,25,26,27,28,29,30,33,34,35,37,38,39];
const qb=root.querySelector('[data-act="quiz"]');
function quizNext(){const c=QL[Math.floor(Math.random()*QL.length)];quiz={t:c,tries:0,score:quiz?quiz.score:0,n:quiz?quiz.n:0};st.sel=-1;req();
  info.innerHTML=`<div class="s3-q">לחצי על: <b dir="ltr">${P[c].en}</b> <span>(${P[c].he})</span></div><p class="s3-sc">ניקוד: ${quiz.score}/${quiz.n}</p><p class="s3-hint">אפשר לסובב את הגולגולת ולהסתיר את הלסת. עם הכפתור "לא יודעת" יוצג המקום.</p><button class="s3b" data-q="skip">לא יודעת</button>`;
  info.querySelector('[data-q="skip"]').onclick=()=>{quiz.n++;st.sel=quiz.t;req();reveal(false)}}
function reveal(ok){info.innerHTML=`<div class="s3-q ${ok?'ok':'no'}">${ok?'נכון!':'זה כאן (מסומן בצהוב)'} <b dir="ltr">${P[quiz.t].en}</b></div><p>${P[quiz.t].d}</p><p class="s3-sc">ניקוד: ${quiz.score}/${quiz.n}</p><button class="s3b" data-q="next">הבא</button>`;info.querySelector('[data-q="next"]').onclick=quizNext}
function quizAnswer(id){if(id<0)return;if(id===quiz.t){if(quiz.tries===0){quiz.score++}quiz.n++;reveal(true)}else{quiz.tries++;const p=P[id];info.querySelector('.s3-hint').innerHTML=`<span class="s3-wrong">לא, זה <b dir="ltr">${p.en}</b>. נסי שוב.</span>`}}
qb.onclick=()=>{if(st.iso){st.iso=0;updIso();flyTo([0,-.05,0],4.6)}if(quiz){quiz=null;qb.classList.remove('on');qb.textContent='חידון: מצאי את העצם';show(-1)}else{qb.classList.add('on');qb.textContent='יציאה מהחידון';quiz=null;quizNext()}};
/* legend */
if(lg)lg.innerHTML=[1,2,4,5,6,7,8,9,10,11,12,13,14].map(i=>`<div class="s3-lg"><button data-l="${i}"><i style="background:rgb(${P[i].c.map(v=>Math.round(v*255))})"></i><span dir="ltr">${P[i].en}</span><small>${P[i].he}</small></button>${(KIDS[i]||[]).map(chip).join('')}</div>`).join('');
lg&&lg.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{const i=+b.dataset.l;if(quiz)return;show(i)});
lg&&lg.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>goPart(+b.dataset.p));
new ResizeObserver(()=>req()).observe(cv);
req();
root.__s3={st,goView,draw,pickAt,show,req};
}
