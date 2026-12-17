// Matematik: tælle og plus op til 10.
(() => {
  const ting = [
    { e: '🍎', fl: 'æbler' }, { e: '🍌', fl: 'bananer' }, { e: '⭐', fl: 'stjerner' },
    { e: '🐶', fl: 'hunde' }, { e: '🐱', fl: 'katte' }, { e: '🌸', fl: 'blomster' },
    { e: '🚗', fl: 'biler' }, { e: '🐟', fl: 'fisk' }, { e: '🦋', fl: 'sommerfugle' },
    { e: '🧁', fl: 'kager' }, { e: '🎈', fl: 'balloner' }, { e: '🐥', fl: 'kyllinger' },
  ];

  // Tre svarmuligheder: det rigtige + to andre tæt på.
  function svarmuligheder(rigtig, max = 10) {
    const s = new Set([rigtig]);
    while (s.size < 3) {
      const t = rigtig + Math.floor(Math.random() * 5) - 2;
      if (t >= 1 && t <= max) s.add(t);
    }
    return Spil.bland([...s]);
  }

  function svarKnapper(rigtig, naeste) {
    const boks = Spil.el('div', { class: 'valg' });
    let faerdig = false;
    for (const tal of svarmuligheder(rigtig)) {
      const k = Spil.el('button', { class: 'stor-knap' }, String(tal));
      k.addEventListener('click', () => {
        if (faerdig) return;
        if (tal === rigtig) {
          faerdig = true;
          k.classList.add('rigtig');
          Spil.rigtigt(talOrd[tal] + '! ' + Spil.tilfaeldig(Spil.ros));
          Spil.senere(naeste, 2200);
        } else {
          Spil.forkert(k);
        }
      });
      boks.append(k);
    }
    return boks;
  }

  // Tryk på tingene for at tælle dem højt.
  function taelbarGruppe(antal, emoji, taeller) {
    const g = Spil.el('div', { class: 'gruppe' });
    for (let i = 0; i < antal; i++) {
      const t = Spil.el('span', { class: 't' }, emoji);
      t.addEventListener('click', () => {
        if (t.classList.contains('talt')) return;
        t.classList.add('talt');
        taeller.n++;
        Spil.lyd('pop');
        Spil.sig(talOrd[taeller.n] || String(taeller.n), { gem: false });
      });
      g.append(t);
    }
    return g;
  }

  function taelle() {
    Spil.ryd();
    const ting1 = Spil.tilfaeldig(ting);
    const antal = 1 + Math.floor(Math.random() * 10);
    const sp = `Hvor mange ${ting1.fl} er der?`;
    Spil.sig(sp);
    const taeller = { n: 0 };
    const t = Spil.el('div', { class: 'ting' }, taelbarGruppe(antal, ting1.e, taeller));
    t.firstChild.style.width = 'auto';
    t.firstChild.style.maxWidth = 'min(900px, 92vw)';
    t.firstChild.style.background = 'none';
    Spil.scene.append(Spil.el('div', { class: 'spoergsmaal' }, sp), t, svarKnapper(antal, taelle));
  }

  function plus() {
    Spil.ryd();
    const ting1 = Spil.tilfaeldig(ting);
    const a = 1 + Math.floor(Math.random() * 5);
    const b = 1 + Math.floor(Math.random() * Math.min(5, 10 - a));
    const sp = `Hvad er ${talOrd[a]} plus ${talOrd[b]}?`;
    Spil.sig(sp);
    const taeller = { n: 0 };
    const t = Spil.el('div', { class: 'ting' },
      taelbarGruppe(a, ting1.e, taeller), Spil.el('span', { class: 'plus' }, '+'), taelbarGruppe(b, ting1.e, taeller));
    Spil.scene.append(Spil.el('div', { class: 'spoergsmaal' }, `${a} + ${b} = ?`), t, svarKnapper(a + b, plus));
  }

  Spil.spil.matematik = {
    start() {
      Spil.undermenu('Vil du tælle eller lægge sammen?', [
        { ikon: '🔢', navn: 'Tælle', start: taelle },
        { ikon: '➕', navn: 'Plus', start: plus },
      ]);
    },
  };
})();
