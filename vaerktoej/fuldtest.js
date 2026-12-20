// Fuld test af hele spillet: alle aktiviteter, mange skærmstørrelser (iPad, gammel iPad mini, Android, computer),
// spillets stemme (lydfiler) og tjek for ting, ældre Safari ikke kan.
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const acorn = require('acorn');
const ROD = process.argv[2] || '/home/user/Agnes-spil';
const URL = process.argv[3] || 'http://localhost:8765/index.html';
let fejl = 0; const log = (ok, t) => { if (!ok) fejl++; console.log((ok ? '  ✓ ' : '  ✗ ') + t); };

// 1) Ældre Safari (iOS 12): kode skal kunne læses som ES2018, og CSS uden nye funktioner.
console.log('Gammel iPad (iOS 12) – kode:');
for (const f of fs.readdirSync(ROD + '/js')) {
  const kode = fs.readFileSync(path.join(ROD, 'js', f), 'utf8');
  try { acorn.parse(kode, { ecmaVersion: 2018 }); log(true, f + ' er ES2018'); } catch (e) { log(false, f + ': ' + e.message); }
  if (/replaceChildren\(|\.at\(|structuredClone|Object\.hasOwn\(/.test(kode)) log(false, f + ' bruger nye funktioner');
}
const css = fs.readFileSync(ROD + '/style.css', 'utf8');
log(!/clamp\(|:has\(|\binset\s*:|overflow-wrap:\s*anywhere/.test(css), 'style.css uden clamp/:has/inset/overflow-wrap:anywhere');

// 2) Lydfiler: alle filer i oversigten findes.
const m = JSON.parse(fs.readFileSync(ROD + '/lyd/lyd.json', 'utf8'));
const filer = new Set(fs.readdirSync(ROD + '/lyd'));
const mangler = Object.values(m.k).filter(f => !filer.has(f + '.mp3'));
log(mangler.length === 0, `alle ${Object.keys(m.k).length} lydstykker har en fil`);

const enheder = [
  { navn: 'iPad på langs i Safari', w: 1180, h: 710, touch: true },
  { navn: 'gammel iPad mini, stående', w: 768, h: 950, touch: true, gammel: true },
  { navn: 'gammel iPad mini, liggende', w: 1024, h: 690, touch: true, gammel: true },
  { navn: 'iPad mini 768×1024', w: 768, h: 1024, touch: true },
  { navn: 'Android-telefon, stående', w: 412, h: 915, touch: true, android: true },
  { navn: 'Android-telefon, liggende', w: 915, h: 412, touch: true, android: true },
  { navn: 'lille Android 360×740', w: 360, h: 740, touch: true, android: true },
  { navn: 'Android-tablet 800×1280', w: 800, h: 1280, touch: true, android: true },
  { navn: 'computer 1440×900', w: 1440, h: 900, touch: false },
];

(async () => {
  const b = await chromium.launch({ args: ['--autoplay-policy=user-gesture-required'] });
  for (const e of enheder) {
    console.log(`\n${e.navn} (${e.w}×${e.h}):`);
    const ctx = await b.newContext({ viewport: { width: e.w, height: e.h }, hasTouch: e.touch, isMobile: e.touch && e.w < 900,
      userAgent: e.android ? 'Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Mobile Safari/537.36'
        : e.gammel ? 'Mozilla/5.0 (iPad; CPU OS 12_5_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/12.1.2 Mobile/15E148 Safari/604.1' : undefined });
    const p = await ctx.newPage();
    const sidefejl = [];
    p.on('pageerror', x => sidefejl.push(String(x)));
    p.on('console', x => { if (x.type() === 'error') sidefejl.push(x.text()); });
    await p.addInitScript(gammel => {
      window.__enhedTale = [];
      if ('speechSynthesis' in window) { const o = speechSynthesis.speak.bind(speechSynthesis); speechSynthesis.speak = u => { window.__enhedTale.push(u.text); }; }
      if (gammel) { try { delete window.PointerEvent; window.PointerEvent = undefined; } catch (x) {} }
    }, !!e.gammel);
    await p.goto(URL);
    await p.waitForFunction(() => window.Klip && Klip.kort);
    await p.click('#startknap', { force: true });
    await p.waitForTimeout(400);
    const forside = await p.evaluate(() => ({ ac: Klip.ac && Klip.ac.state, kilder: Klip.kilder.length, enhed: window.__enhedTale.length }));
    log(forside.ac === 'running', 'lyden låses op ved første tryk (' + forside.ac + ')');
    await p.waitForTimeout(600);
    const lyd1 = await p.evaluate(() => ({ slut: Klip.slut, enhed: window.__enhedTale.slice() }));
    log(lyd1.enhed.length > 0 && !lyd1.slut, '"Hej Agnes!" siges med enhedens stemme (standard)');
    const akt = await p.evaluate(() => aktiviteter.map(a => a.id));
    for (const id of akt) {
      await p.evaluate(id => { window.__enhedTale = []; visStart(); aabnSpil(aktiviteter.find(a => a.id === id)); }, id);
      await p.waitForTimeout(250);
      // Tryk rundt i spillet som et barn.
      for (let i = 0; i < 25; i++) {
        await p.evaluate(() => {
          const kand = [...document.querySelectorAll('#scene button, #scene .t, #scene .sted, #scene .kort, #scene .billede, #scene .flaske, #scene span, #scene canvas')].filter(x => x.offsetParent !== null);
          const k = kand[Math.floor(Math.random() * kand.length)];
          if (k) { const r = k.getBoundingClientRect(); const o = { bubbles: true, clientX: r.left + r.width / 2, clientY: r.top + r.height / 2, pointerId: 1 };
            if (window.PointerEvent) { k.dispatchEvent(new PointerEvent('pointerdown', o)); k.dispatchEvent(new PointerEvent('pointerup', o)); }
            else { k.dispatchEvent(new MouseEvent('mousedown', o)); k.dispatchEvent(new MouseEvent('mouseup', o)); }
            k.click(); }
        });
        await p.waitForTimeout(60);
      }
      const r = await p.evaluate(() => {
        const vw = document.documentElement.clientWidth;
        const ud = [...document.querySelectorAll('#scene button, #scene .flise')].filter(x => { const b = x.getBoundingClientRect(); return b.width && (b.right > vw + 2 || b.left < -2); });
        return { bred: document.documentElement.scrollWidth > vw + 2, ud: ud.length, enhed: window.__enhedTale.slice(), fejlVist: document.getElementById('fejl').classList.contains('vis') };
      });
      log(!r.bred && !r.ud && !r.fejlVist, `${id}: intet stikker ud til siden, ingen fejl`);
      log(r.enhed.length > 0, `${id}: taler med enhedens stemme`);
    }
    // Spillets indtalte stemme kan stadig vælges under ⚙️.
    await p.evaluate(() => Spil.gem('stemmeType', 'spil'));
    // Ros må ikke afbrydes af næste spørgsmål, men "prøv igen" afbryder.
    const koe = await p.evaluate(() => new Promise(ok => {
      Spil.rigtigt('Flot klaret!');
      setTimeout(() => { Spil.sig('Hvor mange æbler er der?'); setTimeout(() => ok({ koe: Klip.kilder.length, slut: Klip.slut - Klip.ac.currentTime }), 500); }, 300);
    }));
    log(koe.koe >= 2, 'ros spilles færdig, og næste spørgsmål venter i kø');
    // Indstillinger: vælg enhedens stemme og tilbage igen.
    await p.evaluate(() => { document.getElementById('indstil').click(); });
    const ind = await p.evaluate(() => [...document.querySelectorAll('#indstillinger .ind-stemme')].map(k => k.textContent));
    log(ind.length >= 4 && /indtalte stemme/.test(ind[ind.length - 4]) && /✅/.test(ind[ind.length - 4]), 'indstillinger: valg af spillets stemme vises');
    await p.evaluate(() => Spil.gem('stemmeType', 'enhed'));
    await p.evaluate(() => { document.querySelector('#indstillinger .stor-knap').click(); });
    log(sidefejl.length === 0, 'ingen fejl i konsollen' + (sidefejl.length ? ': ' + sidefejl.slice(0, 3).join(' | ') : ''));
    await p.screenshot({ path: `/tmp/piper/skærm-${e.w}x${e.h}.png` });
    await ctx.close();
  }
  await b.close();
  console.log(fejl ? `\n${fejl} FEJL` : '\nALT OK');
  process.exit(fejl ? 1 : 0);
})();
