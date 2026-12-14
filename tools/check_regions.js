// Checks data/regions.js against the real content. Run from the repo root:  node tools/check_regions.js
// Fails (exit 1) if a reference points at a section, sub-block, image, skeleton-map item or practice set
// that does not exist, or if an aspect (bones/joints/...) is not actually mentioned in what it points to.
const fs = require('fs'), path = require('path');
const root = path.resolve(__dirname, '..');
global.window = {}; global.ATLAS = { d: {} };
for (const f of fs.readdirSync(path.join(root, 'data'))) if (f.endsWith('.js') && f !== '_atlas.js') require(path.join(root, 'data', f));
for (const f of fs.readdirSync(path.join(root, 'data/chapters'))) require(path.join(root, 'data/chapters', f));
const D = ATLAS.d, html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const plain = h => h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const KW = { bones: /עצם|עצמות|bone|חולי|vertebra|גולגולת|skull|Femur|Tibia/i, joints: /מפרק|joint/i, ligaments: /רצוע|ligament|מניסק|menisc/i,
  muscles: /שריר|muscle/i, cavities: /חלל|cavity|ארוב|אוזן|האף|הפה|סינוס|sinus/i, organs: /לרינקס|Larynx|פרינקס|Pharynx|קנה|ושט/i,
  nerves: /עצב|nerve|חוט השדרה/i, clinical: /קליני|Synovitis|סינוביטיס|רנטגן|דלקת|פריצ|כשמשהו משתבש/i };
const RE = s => new RegExp(s.replace(/NECK/g, D.REGION_RE.NECK), 'i');
let bad = 0; const err = m => { bad++; console.log('  FAIL ' + m) };
// chapters that still live inside index.html (unit 5) are read from there
function inlineHtml(ch) { const i = html.indexOf('<section class="view" id="v-' + ch + '"'); if (i < 0) return null; const j = html.indexOf('<section class="view"', i + 10); return html.slice(i, j < 0 ? undefined : j); }
function section(ch, sec) {
  const h = D['HTML_' + ch] || inlineHtml(ch); if (!h) return null;
  if (sec.startsWith('#')) { const i = h.indexOf('id="' + sec.slice(1) + '"'); if (i < 0) return null; const p = h.lastIndexOf('<div class="panel', i); return plain(h.slice(p < 0 ? i : p, h.indexOf('<h3', i) > 0 ? h.indexOf('<h3', i) : undefined)); }
  for (const m of h.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/g)) if (plain(m[1]).startsWith(sec)) { const end = h.indexOf('<h3', m.index + 3); return plain(h.slice(m.index, end > 0 ? end : undefined)); }
  return null;
}
const allQ = Object.keys(D).filter(k => /^Q(_|$)/.test(k)).flatMap(k => D[k]);
for (const m of html.matchAll(/\{t:'(\w+)',q:'((?:[^'\\]|\\.)*)',o:\['((?:[^'\\]|\\.)*)'/g)) allQ.push({ t: m[1], q: m[2], o: [m[3]] });
const SKD = (html.match(/const SKD=\[[\s\S]*?\];/) || [''])[0];
const SLM = D.SLM, slmImgs = new Map(SLM.flatMap(s => s[2].map(i => [i[0], i])));
for (const R of D.REGIONS) {
  console.log(`${R.id} (${R.he})`);
  for (const A of R.aspects) {
    let hit = false;
    for (const r of A.refs) {
      const t = section(r.ch, r.sec);
      if (t == null) { err(`${A.k}: no section "${r.sec}" in ${r.ch}`); continue; }
      let txt = t;
      if (r.sub) { const i = t.indexOf(r.sub); if (i < 0) { err(`${A.k}: no "${r.sub}" inside "${r.sec}"`); continue; } txt = t.slice(i, i + 1500); }
      if (KW[A.k].test(txt)) hit = true;
    }
    if (!hit) err(`aspect "${A.k}" is not mentioned in any of its references`);
    for (const k of A.skel || []) if (!SKD.includes(`["${k}",`)) err(`skeleton map has no "${k}"`);
  }
  for (const n of R.imgs || []) { if (!slmImgs.has(n)) err(`image ${n} is not in the slide strips`); if (!fs.existsSync(path.join(root, 'img', n.replace(/\.jpg$/, '.webp')))) err(`missing file img/${n}`); }
  for (const [ch, a] of R.strips || []) if (!SLM.some(s => s[0] === ch && s[1].startsWith(a))) err(`no slide strip ${ch} ${a}`);
  const qn = allQ.filter(q => (R.practice.q || []).some(r => q.t === r.ch && (!r.re || RE(r.re).test(q.q + ' ' + q.o[0])) && (!r.not || !RE(r.not).test(q.q + ' ' + q.o[0])))).length;
  if (!qn) err('no multiple-choice questions match the practice filter');
  console.log(`  ok: ${R.aspects.length} aspects, ${(R.imgs || []).length} images + ${(R.strips || []).length} strips, ${qn} questions`);
}
// structure cards (data/atlas-cards.js)
const regIds = new Set(D.REGIONS.map(r => r.id)), seenCard = new Set();
for (const c of D.ACARDS || []) {
  const tag = `card ${c.r}/${c.en}`;
  if (!regIds.has(c.r)) err(`${tag}: no region "${c.r}"`);
  if (!D.ASRC[c.src]) err(`${tag}: unknown source "${c.src}"`);
  if (!['bone', 'land', 'joint', 'muscle'].includes(c.k)) err(`${tag}: unknown kind "${c.k}"`);
  if (seenCard.has(c.r + '|' + c.en)) err(`${tag}: duplicate`); seenCard.add(c.r + '|' + c.en);
  if (c.ref && section(c.ref.ch, c.ref.sec) == null) err(`${tag}: no section "${c.ref.sec}" in ${c.ref.ch}`);
  if (c.skel && !SKD.includes(`["${c.skel}",`)) err(`${tag}: skeleton map has no "${c.skel}"`);
  for (const f of ['d', 'o', 'i', 'a', 'n']) for (const m of String(c[f] || '').matchAll(/\{(\w+)\}/g)) if (!D.ASRC[m[1]]) err(`${tag}: unknown source tag {${m[1]}}`);
  if (c.k === 'muscle' && !('o' in c && 'i' in c && 'a' in c && 'n' in c)) err(`${tag}: a muscle needs o, i, a and n (null = not in the materials)`);
}
for (const [img] of Object.entries(D.AMASK || {})) if (!fs.existsSync(path.join(root, 'img', img.replace(/\.jpg$/, '.webp')))) err(`mask for missing image ${img}`);
for (const p of D.APINS || []) { if (!regIds.has(p[0])) err(`pins: no region ${p[0]}`); if (!fs.existsSync(path.join(root, 'img', p[1].replace(/\.jpg$/, '.webp')))) err(`pins: missing image ${p[1]}`); }
console.log(`cards: ${(D.ACARDS || []).length}, pin views: ${(D.APINS || []).length}`);
console.log(bad ? `${bad} problem(s)` : 'OK: all region references exist');
process.exit(bad ? 1 : 0);
