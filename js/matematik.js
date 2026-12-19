// Matematik: tælle, plus, minus, hvilket tal mangler og hvor er der flest. Bliver sværere med niveauet.
(() => {
  const ting = [
    { e: '🍎', fl: 'æbler' }, { e: '🍌', fl: 'bananer' }, { e: '⭐', fl: 'stjerner' },
    { e: '🐶', fl: 'hunde' }, { e: '🐱', fl: 'katte' }, { e: '🌸', fl: 'blomster' },
    { e: '🚗', fl: 'biler' }, { e: '🐟', fl: 'fisk' }, { e: '🦋', fl: 'sommerfugle' },
    { e: '🧁', fl: 'kager' }, { e: '🎈', fl: 'balloner' }, { e: '🐥', fl: 'kyllinger' },
  ];
  const tal = n => talOrd[n] || String(n);
  const tilf = (a, b) => a + Math.floor(Math.random() * (b - a + 1));

  // Svarknapper med tal tæt på det rigtige.
  function svarmuligheder(rigtig, antal = 3, min = 0, max = 20) {
    const s = new Set([rigtig]);
    let forsoeg = 0;
    while (s.size < antal && forsoeg++ < 100) {
      const t = rigtig + tilf(-3, 3);
      if (t >= min && t <= max) s.add(t);
    }
    return Spil.bland([...s]);
  }
  function svar(rigtig, naeste, { antal = 3, min = 0, tekst } = {}) {
    const muligheder = svarmuligheder(rigtig, antal, min).map(t => ({ vis: String(t), id: t }));
    return Spil.svarKnapper(muligheder, rigtig, () => {
      Spil.rigtigt(tekst || tal(rigtig) + '! ' + Spil.tilfaeldig(Spil.ros));
      Spil.senere(naeste, 2600);
    });
  }

  // Ting i rækker af fem (som en tæller-ramme). Tryk for at tælle højt.
  function taelbar(antal, emoji, taeller, { streg = 0 } = {}) {
    const g = Spil.el('div', { class: 'gruppe femmer' + (antal > 10 ? ' over10' : '') });
    for (let i = 0; i < antal; i++) {
      const t = Spil.el('span', { class: 't' + (i >= antal - streg ? ' streg' : '') }, emoji);
      t.addEventListener('click', () => {
        if (t.classList.contains('talt') || t.classList.contains('streg')) return;
        t.classList.add('talt');
        taeller.n++;
        Spil.lyd('pop');
        Spil.sig(tal(taeller.n), { gem: false });
      });
      g.append(t);
    }
    return g;
  }

  function taelle() {
    Spil.ryd();
    const n = Spil.brugNiveau('mat-taelle', 4);
    const [a, b] = [[1, 5], [3, 10], [6, 15], [10, 20]][n - 1];
    const t1 = Spil.tilfaeldig(ting), antal = tilf(a, b);
    const sp = `Hvor mange ${t1.fl} er der?`;
    Spil.sig(sp);
    Spil.scene.append(Spil.el('div', { class: 'spoergsmaal' }, sp),
      Spil.el('div', { class: 'ting' }, taelbar(antal, t1.e, { n: 0 })), svar(antal, taelle, { min: 1, antal: n >= 3 ? 4 : 3 }));
  }

  function plus() {
    Spil.ryd();
    const n = Spil.brugNiveau('mat-plus', 5);
    const maks = [5, 10, 10, 15, 20][n - 1];
    const t1 = Spil.tilfaeldig(ting);
    const a = tilf(1, maks - 1), b = tilf(1, Math.min(maks - a, n >= 4 ? 9 : 5));
    const sp = `Hvad er ${tal(a)} plus ${tal(b)}?`;
    Spil.sig(sp);
    const taeller = { n: 0 };
    // På højere niveau står det første tal som et tal-kort: så tæller man videre derfra.
    const foerste = n >= 3 ? Spil.el('div', { class: 'talkort' }, String(a)) : taelbar(a, t1.e, taeller);
    if (n >= 3) taeller.n = a;
    Spil.scene.append(Spil.el('div', { class: 'spoergsmaal' }, `${a} + ${b} = ?`),
      Spil.el('div', { class: 'ting raekke' }, foerste, Spil.el('span', { class: 'plus' }, '+'), taelbar(b, t1.e, taeller)),
      svar(a + b, plus, { antal: n >= 2 ? 4 : 3 }));
  }

  function minus() {
    Spil.ryd();
    const n = Spil.brugNiveau('mat-minus', 4);
    const maks = [5, 10, 15, 20][n - 1];
    const t1 = Spil.tilfaeldig(ting);
    const a = tilf(2, maks), b = tilf(1, Math.min(a - 1, n >= 3 ? 9 : 5));
    const sp1 = `Der er ${tal(a)} ${t1.fl}.`;
    const sp2 = `${tal(b)} ${b === 1 ? 'forsvinder' : 'forsvinder'}. Hvor mange er der tilbage?`;
    Spil.sig(sp1);
    const gruppe = taelbar(a, t1.e, { n: 0 });
    const spg = Spil.el('div', { class: 'spoergsmaal' }, `${a} − ? = ?`);
    const svarPlads = Spil.el('div');
    Spil.scene.append(spg, Spil.el('div', { class: 'ting' }, gruppe), svarPlads);
    const alle = [...gruppe.children];
    Spil.senere(() => {
      spg.textContent = `${a} − ${b} = ?`;
      for (let i = 0; i < b; i++) alle[a - 1 - i].classList.add('streg');
      Spil.lyd('magi');
      Spil.sig(sp2);
      svarPlads.append(svar(a - b, minus, { antal: n >= 2 ? 4 : 3 }));
    }, 1800);
  }

  function mangler() {
    Spil.ryd();
    const n = Spil.brugNiveau('mat-mangler', 5);
    const skridt = [1, 1, -1, 2, 5][n - 1];
    const loft = [10, 20, 20, 20, 50][n - 1];
    let start;
    if (skridt > 0) start = tilf(skridt === 1 ? 1 : 0, loft - 4 * skridt) - (skridt === 5 ? 0 : 0);
    else start = tilf(5, loft);
    if (skridt === 2) start -= start % 2;
    if (skridt === 5) start = 5 * tilf(0, 5);
    const raekke = [0, 1, 2, 3, 4].map(i => start + i * skridt);
    const hul = tilf(1, 3);
    const rigtig = raekke[hul];
    const sp = skridt === 1 ? 'Hvilket tal mangler?' : skridt === -1 ? 'Vi tæller baglæns. Hvilket tal mangler?' : `Vi tæller med ${tal(skridt)} ad gangen. Hvilket tal mangler?`;
    Spil.sig(sp + ' ' + raekke.map((t, i) => (i === hul ? 'hmm' : t)).join(', '));
    const linje = Spil.el('div', { class: 'tallinje' });
    raekke.forEach((t, i) => linje.append(Spil.el('span', { class: i === hul ? 'hul' : '' }, i === hul ? '?' : String(t))));
    const muligheder = new Set([rigtig]);
    while (muligheder.size < (n >= 2 ? 4 : 3)) { const t = rigtig + skridt * tilf(-2, 2) + (Math.random() < .3 ? 1 : 0); if (t >= 0) muligheder.add(t); }
    const knapper = Spil.svarKnapper(Spil.bland([...muligheder]).map(t => ({ vis: String(t), id: t })), rigtig, () => {
      linje.children[hul].textContent = String(rigtig); linje.children[hul].classList.add('fundet');
      Spil.rigtigt(`Ja! ${raekke.join(', ')}!`);
      Spil.senere(mangler, 3600);
    });
    Spil.scene.append(Spil.el('div', { class: 'spoergsmaal' }, '🔢 ?'), linje, knapper);
  }

  function flest() {
    Spil.ryd();
    const n = Spil.brugNiveau('mat-flest', 4);
    const [t1, t2] = Spil.bland(ting);
    const forskel = [3, 2, 1, 1][n - 1];
    const maks = [6, 8, 10, 12][n - 1];
    let a = tilf(1, maks - forskel), b = a + tilf(forskel, Math.max(forskel, 3));
    if (Math.random() < .5) [a, b] = [b, a];
    const faerrest = n >= 2 && Math.random() < .5;
    const rigtigVenstre = faerrest ? a < b : a > b;
    const ord = faerrest ? 'færrest' : 'flest';
    const sp = `Er der ${ord} ${t1.fl} eller ${t2.fl}? Tryk på den gruppe`;
    Spil.sig(sp);
    let faerdig = false;
    const lav = (antal, t, venstre) => {
      const g = Spil.el('button', { class: 'flest-gruppe' });
      for (let i = 0; i < antal; i++) g.append(Spil.el('span', {}, t.e));
      g.addEventListener('click', () => {
        if (faerdig) return;
        if (venstre === rigtigVenstre) {
          faerdig = true; g.classList.add('rigtig');
          Spil.rigtigt(`Ja! Der er ${ord} ${t.fl}. ${tal(antal)} ${t.fl}!`);
          Spil.senere(flest, 3200);
        } else { Spil.ryst(g); Spil.sig(`Tæl dem en gang til. ${Spil.tilfaeldig(Spil.proevIgen)}`, { gem: false }); }
      });
      return g;
    };
    Spil.scene.append(Spil.el('div', { class: 'spoergsmaal' }, faerrest ? 'Hvor er der færrest? 👇' : 'Hvor er der flest? 👆'),
      Spil.el('div', { class: 'flest-raekke' }, lav(a, t1, true), lav(b, t2, false)));
  }

  Spil.spil.matematik = {
    start() {
      Spil.undermenu('Hvad vil du regne?', [
        { ikon: '🔢', navn: 'Tælle', start: taelle },
        { ikon: '➕', navn: 'Plus', start: plus },
        { ikon: '➖', navn: 'Minus', start: minus },
        { ikon: '❓', navn: 'Hvilket tal mangler?', start: mangler },
        { ikon: '⚖️', navn: 'Hvor er der flest?', start: flest },
      ]);
    },
  };
})();
