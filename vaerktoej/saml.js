// Saml alle tekststykker, spillet kan sige. Udskriver JSON: [{k: nøgle, t: tekst}]
const fs = require('fs'), path = require('path');
const acorn = require('acorn'), walk = require('acorn-walk');
const Klip = require(process.argv[2] + '/js/lydklip.js');
const dir = process.argv[2] + '/js';
const ekstra = process.argv[3] ? JSON.parse(fs.readFileSync(process.argv[3], 'utf8')) : [];
const enheder = new Map(); // nøgle -> tekst
const ordSaet = new Set();
const ikkeTale = new Set(['class','id','style','type','role','src','href','f','farve','bund','e','ikon','s','aria-label']);
function tilfoej(tekst, kilde) {
  for (const s of Klip.saetninger(tekst)) {
    const k = Klip.noegle(s);
    if (!k) continue;
    k.split(' ').forEach(o => ordSaet.add(o));
    const gammel = enheder.get(k);
    if (!gammel || (!/[.!?]$/.test(gammel) && /[.!?]$/.test(s))) enheder.set(k, s);
  }
}
const ligner = s => !/^[A-ZÆØÅ]{2,}$/.test(s) && !/[a-z][A-Z]/.test(s) && !/^(touchend|click|keydown|sine|triangle|da-DK|skjult|bund|rigtig|uden-hjaelp|huske par|gaard|hav|skov|afrika|left:|rotate\(|deg\))$/.test(s) && /[A-Za-zÆØÅæøå]/.test(s) && !/[<>{}=#\\/_]|\.js|px|%|rgba|^\s*$/.test(s) && !/^--/.test(s);
for (const fil of fs.readdirSync(dir)) {
  if (!fil.endsWith('.js') || fil === 'lydklip.js') continue;
  const kode = fs.readFileSync(path.join(dir, fil), 'utf8');
  const ast = acorn.parse(kode, { ecmaVersion: 2022 });
  walk.ancestor(ast, {
    Literal(n, _, anc) {
      if (typeof n.value !== 'string' || !ligner(n.value)) return;
      const far = anc[anc.length - 2];
      if (far.type === 'Property' && far.value === n && ikkeTale.has(far.key.name || far.key.value)) return;
      if (far.type === 'Property' && far.key === n) return;
      if (far.type === 'MemberExpression') return;
      const enkelt = /^[a-z0-9-]+$/.test(n.value);
      if (far.type === 'CallExpression' && enkelt) {
        const c = far.callee; const navn = c.property ? c.property.name : c.name;
        if (!/^(sig|rigtigt|undermenu)$/.test(navn)) return;
      }
      if (far.type === 'BinaryExpression' && enkelt) return;
      if (far.type === 'SwitchCase') return;
      if (far.type === 'CallExpression' && /^(test|match|replace|getItem|setItem|querySelector|querySelectorAll|getElementById|createElement|setAttribute|setProperty|addEventListener|add|remove|toggle|contains|el)$/.test(far.callee.property ? far.callee.property.name : far.callee.name) && far.arguments[0] === n) return;
      tilfoej(n.value);
    },
    TemplateLiteral(n) {
      for (const q of n.quasis) { const t = q.value.cooked; if (ligner(t)) tilfoej(t); }
    },
  });
}
for (const t of ekstra) tilfoej(t);
// Tal 0-100 og hvert enkelt ord for sig, så alt kan sættes sammen.
for (let i = 0; i <= 100; i++) tilfoej(String(i));
for (const b of 'ABCDEFGHIJKLMNOPQRSTUVWXYZÆØÅ') tilfoej(b);
for (const o of ordSaet) if (!enheder.has(o)) enheder.set(o, o);
const ud = [...enheder].map(([k, t]) => ({ k, t }));
process.stdout.write(JSON.stringify(ud, null, 0));
console.error('enheder:', ud.length, 'ord:', ordSaet.size);
