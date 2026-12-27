"""Site health check. Run from the repo root:  python3 tools/check.py
Needs: pip install playwright && playwright install chromium
Opens every view at desktop and phone width and reports: JS errors, broken images,
horizontal overflow, wrong view shown. Exit code 1 if anything is wrong."""
import asyncio, json, os, sys, pathlib
from playwright.async_api import async_playwright
URL = pathlib.Path(__file__).resolve().parent.parent.joinpath('index.html').as_uri()
IGN = ('ERR_', 'goatcounter', 'fonts.g')
async def main():
    bad = 0
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=os.environ.get('CHROME') or None, args=['--no-sandbox'])
        for w, h in [(1440, 900), (375, 812)]:
            pg = await b.new_page(viewport={'width': w, 'height': h}); errs = []
            pg.on('pageerror', lambda e: errs.append('JS ' + str(e)[:200]))
            pg.on('console', lambda m: errs.append('CONSOLE ' + m.text[:200]) if m.type == 'error' and not any(k in m.text for k in IGN) else None)
            await pg.goto(URL + '#home'); await pg.wait_for_timeout(1200)
            views = await pg.evaluate("[...document.querySelectorAll('section.view')].map(s=>s.id.slice(2))")
            for v in views:
                errs.clear()
                await pg.evaluate(f"location.hash='#{v}'"); await pg.wait_for_timeout(500)
                r = await pg.evaluate("""()=>({h:location.hash.slice(1),vis:[...document.querySelectorAll('section.view')].filter(s=>!s.hidden).map(s=>s.id),
                  sw:document.documentElement.scrollWidth,W:document.documentElement.clientWidth,
                  img:[...document.querySelectorAll('img')].filter(i=>i.complete&&i.naturalWidth===0&&i.offsetParent).map(i=>i.getAttribute('src')).slice(0,3)})""")
                probs = []
                if r['vis'] != ['v-' + (r['h'] or v)]:  # old hashes may redirect (#a7 -> #al-1)
                    probs.append('shown=' + str(r['vis']))
                if r['sw'] > r['W'] + 1: probs.append(f"horizontal overflow {r['sw']}>{r['W']}")
                if r['img']: probs.append('broken images ' + str(r['img']))
                probs += errs
                if probs: bad += 1; print(f'[{w}px] #{v}:', ' | '.join(probs))
            await pg.close()
        await b.close()
    print('OK: no problems found' if not bad else f'{bad} problem(s)')
    sys.exit(1 if bad else 0)
asyncio.run(main())
