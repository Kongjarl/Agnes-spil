// Vælg hele sætninger fra test-kørslerne, som skal have deres egen lydfil (bedre tonefald end stykker).
const K = require('/home/user/Agnes-spil/js/lydklip.js');
const t = [...new Set(process.argv.slice(2).flatMap(f => require(f)))];
const ud = new Map();
for (const x of t) for (const y of K.saetninger(x)) {
  const k = K.noegle(y), n = k.split(' ').length;
  if (n > 9 || /^(opskriften siger|kunden vil|kunden ville|find |ja \d|\d)/.test(k)) continue;
  if ((k.match(/\d/g) || []).length > 2) continue;
  if (!ud.has(k)) ud.set(k, y);
}
process.stdout.write(JSON.stringify([...ud.values()]));
console.error('udvalgt', ud.size);
