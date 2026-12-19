// "Abe-test": trykker tilfældigt rundt i alle spil og samler alt, hvad spillet siger.
const { chromium } = require('playwright');
const fs = require('fs');
const runder = +process.argv[2] || 150;
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1024, height: 768 }, hasTouch: false });
  const fejl = [];
  p.on('pageerror', e => fejl.push(String(e)));
  await p.addInitScript(() => {
    const st = window.setTimeout; window.setTimeout = (f, ms, ...a) => st(f, Math.min(ms || 0, 60), ...a);
    window.__tale = [];
  });
  await p.goto('http://localhost:8765/index.html');
  await p.evaluate(() => { const o = Spil.sig.bind(Spil); Spil.sig = (t, x) => { window.__tale.push(t); return o(t, x); }; });
  await p.click('#startknap', { force: true });
  const akt = await p.evaluate(() => aktiviteter.map(a => a.id));
  for (let r = 0; r < runder; r++) {
    for (const id of akt) {
      await p.evaluate(id => { visStart(); aabnSpil(aktiviteter.find(a => a.id === id)); }, id);
      for (let i = 0; i < 40; i++) {
        await p.evaluate(() => {
          const kand = [...document.querySelectorAll('#scene button, #scene .t, #scene .sted, #scene .kort, #scene .billede, #scene .flaske, #scene [class*="knap"], #scene .hat, #scene .skaal, #scene span, #scene div')]
            .filter(e => e.offsetParent !== null && !e.disabled);
          const knapper = kand.filter(e => e.tagName === 'BUTTON');
          const liste = Math.random() < .7 && knapper.length ? knapper : kand;
          const e = liste[Math.floor(Math.random() * liste.length)];
          if (e) { const r = e.getBoundingClientRect(); const o = { bubbles: true, clientX: r.left + r.width / 2, clientY: r.top + r.height / 2, pointerId: 1 };
            e.dispatchEvent(new PointerEvent('pointerdown', o)); e.dispatchEvent(new PointerEvent('pointerup', o)); e.click(); }
        });
        await p.waitForTimeout(15);
      }
    }
    if (r % 20 === 0) console.error('runde', r, await p.evaluate(() => window.__tale.length));
  }
  const tale = await p.evaluate(() => window.__tale);
  fs.writeFileSync(process.argv[3] || '/tmp/piper/tale.json', JSON.stringify([...new Set(tale)]));
  console.error('unikke:', new Set(tale).size, 'fejl:', fejl.slice(0, 5));
  await b.close();
})();
