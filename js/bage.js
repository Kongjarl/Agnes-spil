// Bage: vælg hvad du vil bage, følg billedopskriften, rør, bag og pynt.
(() => {
  const opskrifter = [
    {
      id: 'kage', ikon: '🎂', navn: 'Kage', bund: 'kage',
      ingredienser: [['🥚', 'æg', 'æg', 1, 'æg'], ['🥛', 'glas mælk', 'glas mælk', 1, 'mælk'], ['🌾', 'skefuld mel', 'skefulde mel', 0, 'mel'], ['🍫', 'stykke chokolade', 'stykker chokolade', 1, 'chokolade']],
      pynt: [['🍓', 'jordbær'], ['🍒', 'kirsebær'], ['🫐', 'blåbær'], ['🍫', 'chokolade'], ['🕯️', 'lys'], ['✨', 'glimmer']],
    },
    {
      id: 'muffins', ikon: '🧁', navn: 'Muffins', bund: 'muffin',
      ingredienser: [['🥚', 'æg', 'æg', 1, 'æg'], ['🧈', 'klat smør', 'klatter smør', 0, 'smør'], ['🌾', 'skefuld mel', 'skefulde mel', 0, 'mel'], ['🍌', 'banan', 'bananer', 0, 'bananer']],
      pynt: [['🍓', 'jordbær'], ['🫐', 'blåbær'], ['🍫', 'chokolade'], ['🍒', 'kirsebær'], ['⭐', 'stjerne'], ['💖', 'hjerte']],
    },
    {
      id: 'pizza', ikon: '🍕', navn: 'Pizza', bund: 'pizza',
      ingredienser: [['🌾', 'skefuld mel', 'skefulde mel', 0, 'mel'], ['💧', 'glas vand', 'glas vand', 1, 'vand'], ['🫒', 'sjat olie', 'sjatter olie', 0, 'olie'], ['🧂', 'knivspids salt', 'knivspidser salt', 0, 'salt']],
      pynt: [['🍅', 'tomat'], ['🧀', 'ost'], ['🍄', 'svampe'], ['🫑', 'peberfrugt'], ['🍍', 'ananas'], ['🌿', 'basilikum']],
    },
  ];
  const fjolleTing = [['🧦', 'sokker'], ['👟', 'sko'], ['🧸', 'bamser'], ['🪥', 'tandbørster']];
  const antalOrd = (n, et) => (n === 1 ? (et ? 'et' : 'en') : talOrd[n]);

  function vaelg() {
    Spil.undermenu('Hvad vil du bage?', opskrifter.map(o => ({ ikon: o.ikon, navn: o.navn, start: () => ingredienser(o) })));
  }

  // Trin 1: put det rigtige antal af hver ingrediens i skålen.
  function ingredienser(o) {
    Spil.ryd();
    // Niveau 1: billeder af det hele. Niveau 2: tal + billede (op til 4). Niveau 3: fire ting, op til 5, og man læser selv opskriften.
    const n = Spil.niveau('bage');
    const maks = [3, 4, 5][n - 1];
    const valgte = Spil.bland(o.ingredienser).slice(0, n >= 3 ? 4 : 3).map(([e, navn, fl, et, kort]) => ({ e, navn, fl, et, kort, skal: 1 + Math.floor(Math.random() * maks), har: 0 }));
    const fjol = Spil.tilfaeldig(fjolleTing);
    const laesOp = v => `${antalOrd(v.skal, v.et)} ${v.skal > 1 ? v.fl : v.navn}`;
    const sp = n >= 3
      ? 'Kig på opskriften og læg det rigtige i skålen. Tryk på en linje, hvis du vil høre den'
      : 'Opskriften siger: ' + valgte.map(laesOp).join(', ') + '. Tryk på tingene på hylden';
    Spil.sig(sp);

    const opskrift = Spil.el('div', { class: 'opskrift' });
    const raekker = valgte.map(v => {
      const r = Spil.el('div', { class: 'raekke' + (n >= 2 ? ' skjult' : ''), onclick: () => Spil.sig(laesOp(v), { gem: false }) });
      if (n >= 2) r.append(Spil.el('span', { class: 'tal' }, String(v.skal)), Spil.el('span', { class: 'ikon' }, v.e));
      for (let i = 0; i < v.skal; i++) r.append(Spil.el('span', { class: 'slot' }, v.e));
      opskrift.append(r);
      return r;
    });
    const skaal = Spil.el('div', { class: 'skaal' }, Spil.el('div', { class: 'indhold' }), Spil.el('span', {}, '🥣'));
    const hylde = Spil.el('div', { class: 'hylde' });
    for (const [e, , , , kort] of Spil.bland([...o.ingredienser, [fjol[0], '', '', 0, fjol[1]]])) {
      const k = Spil.el('button', { class: 'stor-knap' }, e);
      k.addEventListener('click', () => {
        const v = valgte.find(x => x.e === e);
        if (e === fjol[0]) { Spil.sig(`Nej da! Der skal ikke ${fjol[1]} i!`, { gem: false }); Spil.ryst(k); return; }
        if (!v) { Spil.sig(`Der skal ikke ${kort} i denne gang`, { gem: false }); Spil.ryst(k); return; }
        if (v.har >= v.skal) { Spil.sig(`Vi har nok ${v.kort}`, { gem: false }); return; }
        v.har++;
        Spil.lyd('pop');
        raekker[valgte.indexOf(v)].querySelectorAll('.slot')[v.har - 1].classList.add('i');
        skaal.firstChild.append(Spil.el('span', {}, e));
        skaal.classList.remove('hop'); void skaal.offsetWidth; skaal.classList.add('hop');
        if (valgte.every(x => x.har >= x.skal)) {
          Spil.sig('Det hele er i skålen! Godt klaret!', { gem: false });
          Spil.senere(() => roere(o), 2200);
        } else {
          Spil.sig(talOrd[v.har], { gem: false });
        }
      });
      hylde.append(k);
    }
    Spil.scene.append(Spil.el('div', { class: 'bage-top' }, opskrift, skaal), hylde);
  }

  // Trin 2: rør rundt.
  function roere(o) {
    Spil.ryd();
    Spil.sig('Rør rundt! Tryk på skålen mange gange');
    let gange = 0;
    const skaal = Spil.el('button', { class: 'stor-skaal' }, '🥣', Spil.el('span', { class: 'ske' }, '🥄'));
    skaal.addEventListener('click', () => {
      gange++;
      Spil.lyd('pop');
      skaal.style.transform = `rotate(${gange % 2 ? 12 : -12}deg)`;
      if (gange === 8) { Spil.sig('Dejen er klar! Nu skal den i ovnen', { gem: false }); Spil.senere(() => ovn(o), 2200); }
      else if (gange < 8) Spil.sig(Spil.tilfaeldig(['Rør, rør', 'Rundt og rundt', 'Mere!']), { gem: false });
    });
    Spil.scene.append(Spil.el('div', { class: 'spoergsmaal bage-roer-tekst' }, '👆 🔄'), skaal);
  }

  // Trin 3: ovnen tæller ned.
  function ovn(o) {
    Spil.ryd();
    const tal = Spil.el('div', { class: 'ovn-tal' }, '5');
    const vindue = Spil.el('div', { class: 'ovn-vindue' }, Spil.el('span', {}, '🥣'));
    Spil.scene.append(Spil.el('div', { class: 'ovn' }, Spil.el('div', { class: 'ovn-knapper' }, '🔘 🔘 🔘'), vindue, tal));
    Spil.sig('Ind i ovnen! Vi tæller ned sammen');
    for (let i = 5; i >= 0; i--) {
      Spil.senere(() => {
        if (i > 0) { tal.textContent = i; Spil.lyd('pop'); Spil.sig(talOrd[i], { gem: false }); vindue.style.setProperty('--h', (6 - i) / 6); }
        else { tal.textContent = '🔔'; vindue.firstChild.textContent = o.ikon; Spil.lyd('start'); Spil.sig('Ding! Den er færdig. Nu skal vi pynte', { gem: false }); }
      }, 1600 + (5 - i) * 1000);
    }
    Spil.senere(() => pynt(o), 1600 + 6 * 1000 + 1800);
  }

  // Trin 4: pynt. Vælg pynt, tryk på kagen.
  function pynt(o) {
    Spil.ryd();
    const n = Spil.brugNiveau('bage', 3);
    const hvad = o.id === 'pizza' ? 'pizzaen' : o.id === 'muffins' ? 'muffinen' : 'kagen';
    // Fra niveau 2 bestiller en kunde en bestemt pynt.
    const bestilt = n < 2 ? [] : Spil.bland(o.pynt).slice(0, n - 1).map(p => ({ p, skal: 2 + Math.floor(Math.random() * (n >= 3 ? 4 : 3)) }));
    const bestTekst = bestilt.map(b => `${talOrd[b.skal]} ${b.p[1]}`).join(' og ');
    Spil.sig(bestilt.length ? `Kunden vil gerne have ${bestTekst} på ${hvad}. Vælg pynt og tryk på ${hvad}` : 'Vælg pynt og tryk på ' + hvad);
    let valgt = bestilt.length ? bestilt[0].p : o.pynt[0];
    const antal = {};
    const bestilling = bestilt.length ? Spil.el('div', { class: 'bestilling', onclick: () => Spil.sig(`Kunden vil gerne have ${bestTekst}`, { gem: false }) }, '👧💬') : null;
    const bestEl = bestilt.map(b => { const e = Spil.el('span', { class: 'best' }, String(b.skal), b.p[0]); bestilling.append(e); return e; });
    const opdater = () => bestilt.forEach((b, i) => bestEl[i].classList.toggle('ok', (antal[b.p[1]] || 0) === b.skal));
    const bund = Spil.el('div', { class: 'bund ' + o.bund });
    bund.addEventListener('pointerdown', e => {
      const r = bund.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width) * 100, y = ((e.clientY - r.top) / r.height) * 100;
      bund.append(Spil.el('span', { class: 'pynt', 'data-navn': valgt[1], style: `left:${x}%;top:${y}%` }, valgt[0]));
      antal[valgt[1]] = (antal[valgt[1]] || 0) + 1;
      Spil.lyd('pop'); opdater();
      Spil.sig(`${talOrd[antal[valgt[1]]] || antal[valgt[1]]} ${valgt[1]}`, { gem: false });
    });
    const valg = Spil.el('div', { class: 'valg pynt-valg' });
    for (const p of o.pynt) {
      const k = Spil.el('button', { class: 'stor-knap' + (p === valgt ? ' rigtig' : '') }, p[0]);
      k.addEventListener('click', () => {
        valgt = p;
        valg.querySelectorAll('button').forEach(b => b.classList.remove('rigtig'));
        k.classList.add('rigtig');
        Spil.sig(p[1], { gem: false });
      });
      valg.append(k);
    }
    // Fortryd: tag den sidste pynt af igen.
    const fortryd = Spil.el('button', { class: 'stor-knap', 'aria-label': 'Tag den sidste af' }, '↩️');
    fortryd.addEventListener('click', () => {
      const sidste = [...bund.querySelectorAll('.pynt')].pop();
      if (!sidste) return;
      const navn = sidste.dataset.navn;
      sidste.remove(); antal[navn]--;
      Spil.lyd('pop'); opdater();
      Spil.sig(`${talOrd[antal[navn]] || antal[navn]} ${navn}`, { gem: false });
    });
    valg.append(fortryd);
    const faerdig = Spil.el('button', { class: 'stor-knap' }, '✅');
    faerdig.addEventListener('click', () => {
      const mangler = bestilt.find(b => (antal[b.p[1]] || 0) !== b.skal);
      if (mangler) {
        const har = antal[mangler.p[1]] || 0;
        Spil.ryst(faerdig);
        Spil.sig(`Kunden ville have ${talOrd[mangler.skal]} ${mangler.p[1]}. Der er ${talOrd[har] || har}. ` + (har > mangler.skal ? 'Tryk på pilen for at tage en af' : 'Læg lidt flere på'), { gem: false });
        return;
      }
      if (bestilt.length) Spil.sig('Kunden er glad!', { gem: false });
      Spil.rigtigt(Spil.tilfaeldig(['Mmm, det ser lækkert ud!', 'Du er en rigtig bager!', 'Nam nam!']));
      Spil.senere(vaelg, 3500);
    });
    valg.append(faerdig);
    Spil.scene.append(...(bestilling ? [bestilling] : []), bund, valg);
  }

  Spil.spil.bage = { start: vaelg };
})();
