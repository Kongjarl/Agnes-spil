// Gemmeleg: dyrene gemmer sig bag ting i haven. Tryk for at kigge.
(() => {
  const dyr = [
    { e: '🐱', navn: 'katten' }, { e: '🐶', navn: 'hunden' }, { e: '🐰', navn: 'kaninen' },
    { e: '🐭', navn: 'musen' }, { e: '🦆', navn: 'anden' }, { e: '🦊', navn: 'ræven' },
    { e: '🐿️', navn: 'egernet' }, { e: '🦔', navn: 'pindsvinet' }, { e: '🐸', navn: 'frøen' },
  ];
  const gemmesteder = ['🌳', '🌲', '🏠', '🪨', '📦', '🧺', '🌷', '🚗', '⛺', '🛝'];
  // Pladser i haven (procent fra venstre, procent fra toppen).
  const pladser = [[12, 42], [38, 38], [65, 42], [88, 46], [20, 62], [47, 58], [75, 64], [30, 86], [58, 88], [86, 84]];
  let niveau = 0;

  function opremse(navne) {
    return navne.length === 1 ? navne[0] : navne.slice(0, -1).join(', ') + ' og ' + navne[navne.length - 1];
  }

  function runde() {
    Spil.ryd();
    const antalDyr = Math.min(2 + niveau, 5);
    const antalSteder = Math.min(6 + niveau, 10);
    const valgteDyr = Spil.bland(dyr).slice(0, antalDyr);
    const steder = Spil.bland(pladser).slice(0, antalSteder);
    const ting = Spil.bland(gemmesteder);
    const gemt = Spil.bland(steder.map((_, i) => i)).slice(0, antalDyr); // hvilke steder der har et dyr
    let fundet = 0;

    const sp = `Find ${opremse(valgteDyr.map(d => d.navn))}! Tryk på tingene for at kigge`;
    Spil.sig(sp);

    const liste = Spil.el('div', { class: 'find-liste' });
    const ikoner = valgteDyr.map(d => { const s = Spil.el('span', {}, d.e); liste.append(s); return s; });

    const have = Spil.el('div', { class: 'have' });
    steder.forEach(([x, y], i) => {
      const dyrNr = gemt.indexOf(i);
      const sted = Spil.el('button', { class: 'gemmested', style: `left:${x}%;top:${y}%` });
      if (dyrNr >= 0) sted.append(Spil.el('span', { class: 'dyr' }, valgteDyr[dyrNr].e));
      const ting1 = Spil.el('span', { class: 'ting1' }, ting[i % ting.length]);
      sted.append(ting1);
      sted.addEventListener('click', () => {
        if (sted.classList.contains('aaben')) return;
        sted.classList.add('aaben');
        Spil.lyd('pop');
        if (dyrNr < 0) { Spil.sig(Spil.tilfaeldig(['Ikke her!', 'Her er ingen', 'Tomt!']), { gem: false }); setTimeout(() => sted.classList.remove('aaben'), 900); return; }
        fundet++;
        Spil.lyd('magi');
        ikoner[dyrNr].classList.add('fundet');
        if (fundet < antalDyr) {
          Spil.sig(`Du fandt ${valgteDyr[dyrNr].navn}! Du har fundet ${talOrd[fundet]}. Der mangler ${talOrd[antalDyr - fundet]}`, { gem: false });
        } else {
          niveau++;
          Spil.rigtigt(`Du fandt ${valgteDyr[dyrNr].navn}! Du fandt dem alle sammen!`);
          Spil.senere(runde, 3500);
        }
      });
      have.append(sted);
    });
    Spil.scene.append(liste, have);
  }

  Spil.spil.gemmeleg = { start() { niveau = 0; runde(); } };
})();
