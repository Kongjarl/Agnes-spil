const Klip = require(process.argv[2] + '/js/lydklip.js');
const m = require(process.argv[2] + '/lyd/lyd.json');
const tale = require(process.argv[3]);
let hele = 0, stykket = 0, mangler = 0; const mangl = new Set(), stk = new Map();
for (const t of tale) for (const s of Klip.saetninger(t)) {
  const k = Klip.noegle(s);
  if (m.k[k]) hele++;
  else if (Klip.stykker(s, m.k, m.max)) { stykket++; stk.set(k, s); }
  else { mangler++; mangl.add(s); }
}
console.log({ hele, stykket, mangler });
console.log('MANGLER:', [...mangl].slice(0, 30));
console.log('STYKKET (eks):', [...stk.values()].slice(0, 40));
