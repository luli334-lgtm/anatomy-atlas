// Deterministic snapshot of every view, plus the same checks as tools/check.py (JS errors, missing files,
// broken images, overflow, wrong view) at 1440px and 375px. Random and Date are frozen, so two runs of the
// same site give identical hashes. Use it to prove a refactor did not change what students see:
//   node tools/snapshot.js index.html before.json      (on the old version)
//   node tools/snapshot.js index.html after.json       (after the change)
//   node tools/snapshot.js --compare before.json after.json
const {chromium}=require('playwright');const fs=require('fs');const crypto=require('crypto');
if(process.argv[2]==='--compare'){const a=JSON.parse(fs.readFileSync(process.argv[3])),b=JSON.parse(fs.readFileSync(process.argv[4]));let d=0;
 for(const k of new Set([...Object.keys(a),...Object.keys(b)]))if(!a[k]||!b[k]||a[k].text!==b[k].text||a[k].html!==b[k].html){d++;console.log('DIFF',k)}
 console.log(d?d+' view(s) differ':'IDENTICAL: all '+Object.keys(a).length+' views match');process.exit(d?1:0)}
(async()=>{const b=await chromium.launch();const out={};let bad=0;
for(const [w,h] of [[1440,900],[375,812]]){
 const ctx=await b.newContext({viewport:{width:w,height:h}});
 await ctx.addInitScript(()=>{let x=12345;Math.random=()=>{x=(x*1103515245+12345)%2147483648;return x/2147483648};
   const D=Date;const T=new D('2026-12-01T10:00:00').getTime();window.Date=class extends D{constructor(...a){super(...(a.length?a:[T]))}static now(){return T}};
   try{localStorage.clear()}catch(e){}});
 const p=await ctx.newPage();const errs=[];
 p.on('pageerror',e=>errs.push('JS '+String(e).slice(0,200)));
 p.on('console',m=>{if(m.type()==='error'&&!/ERR_|goatcounter|fonts\.g/.test(m.text()))errs.push('CONSOLE '+m.text().slice(0,200))});
 p.on('requestfailed',r=>{const u=r.url();if(u.startsWith('file:'))errs.push('MISSING '+u)});
 await p.goto('file://'+require('path').resolve(process.argv[2])+'#home');await p.waitForTimeout(1500);
 const views=await p.evaluate(()=>[...document.querySelectorAll('section.view')].map(s=>s.id.slice(2)));
 for(const v of views){errs.length=0;
  await p.evaluate(v=>location.hash='#'+v,v);await p.waitForTimeout(450);
  const r=await p.evaluate(v=>{const s=document.getElementById('v-'+v);return {vis:[...document.querySelectorAll('section.view')].filter(s=>!s.hidden).map(s=>s.id),
   sw:document.documentElement.scrollWidth,W:document.documentElement.clientWidth,
   img:[...document.querySelectorAll('img')].filter(i=>i.complete&&i.naturalWidth===0&&i.offsetParent).map(i=>i.getAttribute('src')).slice(0,3),
   text:s.innerText,html:s.innerHTML.replace(/\s+/g,' ')}},v);
  const pr=[];if(JSON.stringify(r.vis)!==JSON.stringify(['v-'+v]))pr.push('shown='+r.vis);if(r.sw>r.W+1)pr.push('overflow');if(r.img.length)pr.push('broken img '+r.img);pr.push(...errs);
  if(pr.length){bad++;console.log(`[${w}] #${v}: `+pr.join(' | '))}
  out[w+':'+v]={text:crypto.createHash('md5').update(r.text).digest('hex'),html:crypto.createHash('md5').update(r.html).digest('hex'),len:r.text.length};
 }
 await ctx.close()}
await b.close();fs.writeFileSync(process.argv[3],JSON.stringify(out,null,0));
console.log(Object.keys(out).length+' views snapshotted; '+(bad?bad+' problem(s)':'OK: no problems found'));process.exit(bad?1:0)})();
