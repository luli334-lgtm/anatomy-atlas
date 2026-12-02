// Before/after preview of a proposed CSS change, WITHOUT touching index.html.
// Usage (from repo root):  node tools/preview_css.js docs/proposals/stage1-design.css <out-dir> [view ...]
// Copies index.html to <out-dir>/after/index.html with the CSS injected before </style>,
// then screenshots each view (default: home) at 1440px, 375px and 1440px dark, before and after.
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const [css, out, ...views] = process.argv.slice(2);
if (!css || !out) { console.error('usage: node tools/preview_css.js <file.css> <out-dir> [view ...]'); process.exit(1); }
const root = path.resolve(__dirname, '..'), after = path.join(out, 'after');
fs.mkdirSync(after, { recursive: true });
for (const d of ['img', 'icons', 'sheets', 'data']) { const l = path.join(after, d); if (!fs.existsSync(l)) fs.symlinkSync(path.join(root, d), l); }
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8').replace('</style>', fs.readFileSync(css, 'utf8') + '</style>');
fs.writeFileSync(path.join(after, 'index.html'), html);
(async () => {
  const b = await chromium.launch();
  for (const [n, w, h, dark] of [['desk', 1440, 900, 0], ['phone', 375, 812, 0], ['dark', 1440, 900, 1]])
    for (const [tag, f] of [['before', path.join(root, 'index.html')], ['after', path.join(after, 'index.html')]])
      for (const v of views.length ? views : ['home']) {
        const p = await b.newPage({ viewport: { width: w, height: h }, colorScheme: dark ? 'dark' : 'light' });
        await p.goto('file://' + f + '#' + v); await p.waitForTimeout(1200);
        await p.screenshot({ path: path.join(out, `${n}-${v}-${tag}.png`), fullPage: true });
        const ov = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        if (ov > 1) console.log(`overflow ${ov}px: ${n} ${v} ${tag}`);
        await p.close();
      }
  await b.close(); console.log('screenshots in', out);
})();
