// Dansk: første bogstav, skriv ord, rim. Sværere med niveauet.
(() => {
  const ord = [
    ['abe', '🐒'], ['bil', '🚗'], ['cykel', '🚲'], ['due', '🕊️'], ['elefant', '🐘'], ['fisk', '🐟'],
    ['giraf', '🦒'], ['hund', '🐶'], ['is', '🍦'], ['jordbær', '🍓'], ['kat', '🐱'], ['løve', '🦁'],
    ['mus', '🐭'], ['næse', '👃'], ['orm', '🪱'], ['pige', '👧'], ['regnbue', '🌈'], ['sol', '☀️'],
    ['tog', '🚂'], ['ugle', '🦉'], ['vand', '💧'], ['zebra', '🦓'], ['æble', '🍎'], ['øre', '👂'],
    ['blomst', '🌸'], ['hest', '🐴'], ['ko', '🐮'], ['and', '🦆'], ['gris', '🐷'], ['mund', '👄'],
    ['tiger', '🐯'], ['banan', '🍌'], ['drage', '🐉'], ['kage', '🎂'], ['måne', '🌙'], ['yoyo', '🪀'],
  ].map(([o, e]) => ({ o, e }));
  const alfabet = 'ABCDEFGHIJKLMNOPRSTUVYZÆØÅ'.split('');
  // Bogstaver der ligner hinanden, til de svære niveauer.
  const ligner = { B: 'DPH', D: 'BPT', P: 'BDR', M: 'NW', N: 'MH', E: 'FA', F: 'EV', O: 'ØQU', Ø: 'OÆ', U: 'VY', V: 'UY', G: 'KC', K: 'GH', S: 'ZC', T: 'DF', A: 'ÆÅ', Æ: 'AE', Å: 'AØ' };

  const staveOrd = [
    ['agnes', '👧'], ['mor', '👩'], ['far', '👨'], ['kat', '🐱'], ['sol', '☀️'], ['is', '🍦'], ['ko', '🐮'], ['bil', '🚗'],
    ['mus', '🐭'], ['tog', '🚂'], ['hus', '🏠'], ['æg', '🥚'], ['ost', '🧀'], ['bog', '📖'], ['sko', '👟'], ['ske', '🥄'],
    ['hund', '🐶'], ['fisk', '🐟'], ['hest', '🐴'], ['gris', '🐷'], ['ugle', '🦉'], ['stol', '🪑'], ['kage', '🎂'], ['måne', '🌙'],
    ['æble', '🍎'], ['løve', '🦁'], ['zebra', '🦓'], ['giraf', '🦒'], ['banan', '🍌'], ['tiger', '🐯'], ['kanin', '🐰'], ['pizza', '🍕'],
    ['drage', '🐉'], ['blomst', '🌸'], ['regnbue', '🌈'], ['elefant', '🐘'],
  ].map(([o, e]) => ({ o, e }));

  const rim = [
    ['kat', '🐱', 'hat', '🎩'], ['mus', '🐭', 'hus', '🏠'], ['ko', '🐮', 'sko', '👟'], ['is', '🍦', 'gris', '🐷'],
    ['hund', '🐶', 'mund', '👄'], ['træ', '🌳', 'knæ', '🦵'], ['and', '🦆', 'tand', '🦷'], ['hest', '🐴', 'fest', '🎉'],
    ['ugle', '🦉', 'kugle', '🔮'], ['sol', '☀️', 'stol', '🪑'], ['bil', '🚗', 'pil', '🏹'], ['mand', '👨', 'vand', '💧'],
    ['ost', '🧀', 'kost', '🧹'], ['ske', '🥄', 'sne', '❄️'], ['tog', '🚂', 'bog', '📖'],
  ];

  function foersteBogstav() {
    Spil.ryd();
    const n = Spil.brugNiveau('dansk-bogstav', 4);
    const smaa = n >= 3;
    const valgt = Spil.tilfaeldig(ord);
    const rigtig = valgt.o[0].toUpperCase();
    let andre = n >= 4 && ligner[rigtig] ? ligner[rigtig].split('') : [];
    andre = [...new Set([...andre, ...Spil.bland(alfabet)])].filter(b => b !== rigtig).slice(0, n >= 2 ? 3 : 2);
    const vis = b => (smaa ? b.toLowerCase() : b);
    const sp = `${valgt.o}. Hvilket bogstav starter ${valgt.o} med?`;
    Spil.sig(sp);
    const muligheder = Spil.bland([rigtig, ...andre]).map(b => ({ vis: vis(b), id: b }));
    const knapper = Spil.svarKnapper(muligheder, rigtig,
      () => { Spil.rigtigt(`Ja! ${valgt.o} starter med ${rigtig}`); Spil.senere(foersteBogstav, 2800); },
      m => Spil.sig(`Det er ${m.id}. ${Spil.tilfaeldig(Spil.proevIgen)}`, { gem: false }));
    knapper.classList.add('bogstaver');
    Spil.scene.append(
      Spil.el('div', { class: 'billede', onclick: () => Spil.sig(valgt.o, { gem: false }) }, valgt.e),
      Spil.el('div', { class: 'spoergsmaal' }, '_' + vis(valgt.o.slice(1).toUpperCase())),
      knapper,
    );
  }

  // Skriv ord. Niveau 1: grå hjælpebogstaver. 2: uden hjælp. 3: længere ord med hjælp. 4: længere uden hjælp. 5: kun lyd, intet billede.
  let staveNr = 0;
  function stave() {
    Spil.ryd();
    const n = Spil.brugNiveau('dansk-stave', 5);
    const laengde = n <= 2 ? [2, 3] : n <= 4 ? [4, 5] : [3, 7];
    const kandidater = staveOrd.filter(w => w.o.length >= laengde[0] && w.o.length <= laengde[1]);
    const valgt = (n === 1 && staveNr === 0) ? staveOrd[0] : Spil.tilfaeldig(kandidater);
    staveNr++;
    const hjaelp = n === 1 || n === 3;
    const kunLyd = n === 5;
    const bogst = valgt.o.toUpperCase().split('');
    let pos = 0;
    Spil.sig(kunLyd ? `Lyt godt efter. Skriv ordet ${valgt.o}` : `Kan du skrive ${valgt.o}? Tryk på bogstaverne`);

    const felt = Spil.el('div', { class: 'ord-felt' + (hjaelp ? '' : ' uden-hjaelp') });
    const pladser = bogst.map(b => Spil.el('span', {}, b));
    pladser[0].classList.add('naeste');
    felt.append(...pladser);

    const unikke = [...new Set(bogst)];
    const ekstraAntal = Math.max(2, (n >= 3 ? 9 : 6) - unikke.length);
    const ekstra = Spil.bland(alfabet.filter(b => !unikke.includes(b))).slice(0, ekstraAntal);
    const boks = Spil.el('div', { class: 'valg bogstaver' });
    for (const b of Spil.bland([...unikke, ...ekstra])) {
      const k = Spil.el('button', { class: 'stor-knap' }, b);
      k.addEventListener('click', () => {
        if (pos >= bogst.length) return;
        if (b === bogst[pos]) {
          pladser[pos].classList.remove('naeste'); pladser[pos].classList.add('sat');
          Spil.lyd('pop');
          pos++;
          if (pos < bogst.length) { pladser[pos].classList.add('naeste'); Spil.sig(b, { gem: false }); }
          else { Spil.rigtigt(`${bogst.join(' ')}. Det staver ${valgt.o}! ${Spil.tilfaeldig(Spil.ros)}`); Spil.senere(stave, 4400); }
        } else {
          Spil.sig(`Det er ${b}. ${hjaelp ? 'Vi leder efter ' + bogst[pos] : 'Prøv et andet bogstav'}`, { gem: false });
          Spil.ryst(k);
        }
      });
      boks.append(k);
    }
    const billede = kunLyd
      ? Spil.el('button', { class: 'billede lyt', onclick: () => Spil.sig(valgt.o, { gem: false }) }, '👂')
      : Spil.el('div', { class: 'billede', onclick: () => Spil.sig(valgt.o, { gem: false }) }, valgt.e);
    Spil.scene.append(billede, felt, boks);
  }

  function rimLeg() {
    Spil.ryd();
    const n = Spil.brugNiveau('dansk-rim', 3);
    const par = Spil.tilfaeldig(rim);
    const [o, e, r, re] = Math.random() < .5 ? par : [par[2], par[3], par[0], par[1]];
    const andre = Spil.bland(rim.filter(p => p !== par)).slice(0, n >= 2 ? 3 : 2).map(p => (Math.random() < .5 ? [p[0], p[1]] : [p[2], p[3]]));
    const sp = `Hvad rimer på ${o}?`;
    Spil.sig(sp);
    const muligheder = Spil.bland([[r, re], ...andre]).map(([w, em]) => ({ vis: em, id: w }));
    const knapper = Spil.svarKnapper(muligheder, r,
      () => { Spil.rigtigt(`Ja! ${o} og ${r}. Det rimer!`); Spil.senere(rimLeg, 3000); },
      m => Spil.sig(`${m.id}. ${o}, ${m.id}. Det rimer ikke. Prøv igen`, { gem: false }));
    knapper.classList.add('gaet-svar');
    Spil.scene.append(
      Spil.el('div', { class: 'billede', onclick: () => Spil.sig(o, { gem: false }) }, e),
      Spil.el('div', { class: 'spoergsmaal' }, n >= 3 ? 'Hvad rimer? 🎵' : `${o} … 🎵`),
      knapper,
    );
  }

  Spil.spil.dansk = {
    start() {
      Spil.undermenu('Hvad vil du lege?', [
        { ikon: '🅰️', navn: 'Første bogstav', start: foersteBogstav },
        { ikon: '✏️', navn: 'Skriv ord', start: stave },
        { ikon: '🎵', navn: 'Rim', start: rimLeg },
      ]);
    },
  };
})();
