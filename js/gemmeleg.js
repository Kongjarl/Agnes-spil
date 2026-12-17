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

  function opremse(navne) {
    return navne.length === 1 ? navne[0] : navne.slice(0, -1).join(', ') + ' og ' + navne[navne.length - 1];
  }

  function runde() {
    Spil.ryd();
    const niveau = Spil.brugNiveau('gem-find', 4) - 1;
    const antalDyr = Math.min(2 + niveau, 5);
    const antalSteder = Math.min(6 + niveau * 1.5, 10) | 0;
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
          Spil.rigtigt(`Du fandt ${valgteDyr[dyrNr].navn}! Du fandt dem alle sammen!`);
          Spil.senere(runde, 3500);
        }
      });
      have.append(sted);
    });
    Spil.scene.append(liste, have);
  }

  // Husk-gemmeleg: dyrene viser sig kort, så gemmer de sig. Hvor gemte katten sig?
  function husk() {
    Spil.ryd();
    const n = Spil.brugNiveau('gem-husk', 4);
    const antalDyr = [2, 3, 3, 4][n - 1];
    const antalSteder = [4, 5, 6, 8][n - 1];
    const visTid = [3500, 3500, 3000, 3000][n - 1];
    const valgteDyr = Spil.bland(dyr).slice(0, antalDyr);
    const steder = Spil.bland(pladser).slice(0, antalSteder);
    const ting = Spil.bland(gemmesteder);
    const gemt = Spil.bland(steder.map((_, i) => i)).slice(0, antalDyr);
    // Fra niveau 3 spørges der efter to dyr i træk.
    const spoerg = Spil.bland(valgteDyr.map((_, i) => i)).slice(0, n >= 3 ? 2 : 1);
    let klar = false;
    Spil.sig('Se godt efter, hvor dyrene gemmer sig!');

    const have = Spil.el('div', { class: 'have' });
    const knapper = steder.map(([x, y], i) => {
      const dyrNr = gemt.indexOf(i);
      const sted = Spil.el('button', { class: 'gemmested aaben', style: `left:${x}%;top:${y}%` });
      if (dyrNr >= 0) sted.append(Spil.el('span', { class: 'dyr' }, valgteDyr[dyrNr].e));
      sted.append(Spil.el('span', { class: 'ting1' }, ting[i % ting.length]));
      sted.addEventListener('click', () => {
        if (!klar || sted.classList.contains('aaben')) return;
        const d = valgteDyr[spoerg[0]];
        if (dyrNr === spoerg[0]) {
          sted.classList.add('aaben');
          Spil.lyd('magi');
          spoerg.shift();
          if (spoerg.length) { klar = false; Spil.sig(`Ja! Der var ${d.navn}!`, { gem: false }); Spil.senere(stil, 2200); }
          else { klar = false; Spil.rigtigt(`Ja! Der gemte ${d.navn} sig! Sikke en god hukommelse!`); Spil.senere(husk, 3500); }
        } else {
          sted.classList.add('aaben');
          Spil.stime = 0;
          Spil.lyd('pop');
          Spil.sig(dyrNr >= 0 ? `Det var ${valgteDyr[dyrNr].navn}. Prøv igen` : 'Ikke her! Prøv igen', { gem: false });
          Spil.senere(() => sted.classList.remove('aaben'), 1200);
        }
      });
      have.append(sted);
      return sted;
    });
    const spoergsmaal = Spil.el('div', { class: 'find-liste' }, '👀');
    function stil() {
      const d = valgteDyr[spoerg[0]];
      spoergsmaal.textContent = d.e + ' ?';
      Spil.sig(`Hvor gemte ${d.navn} sig?`);
      klar = true;
    }
    Spil.senere(() => { knapper.forEach(k => k.classList.remove('aaben')); Spil.lyd('pop'); Spil.senere(stil, 700); }, 1500 + visTid);
    Spil.scene.append(spoergsmaal, have);
  }

  Spil.spil.gemmeleg = {
    start() {
      Spil.undermenu('Hvad vil du lege?', [
        { ikon: '🔍', navn: 'Find dyrene', start: runde },
        { ikon: '🧠', navn: 'Husk hvor de gemmer sig', start: husk },
      ]);
    },
  };
})();
