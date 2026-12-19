// Indstillinger for voksne: vælg stemme og tempo.
(() => {
  const panel = Spil.el('div', { id: 'indstillinger', role: 'dialog', 'aria-label': 'Indstillinger' });
  document.body.append(panel);

  const god = v => /premium|enhanced|forbedret|neural|natural|siri/i.test(v.name + ' ' + v.voiceURI);
  // Lille prik på ⚙️, hvis der kun er robot-stemmen.
  function tjekPrik() {
    const k = document.getElementById('indstil');
    const stemmer = Spil.danskeStemmer();
    k.classList.toggle('prik', !Spil.egenStemme() && stemmer.length > 0 && !stemmer.some(god));
  }
  setTimeout(tjekPrik, 1500); setTimeout(tjekPrik, 5000);
  if ('speechSynthesis' in window && speechSynthesis.addEventListener) speechSynthesis.addEventListener('voiceschanged', tjekPrik);

  function vis() {
    Spil.findStemme();
    const stemmer = Spil.danskeStemmer();
    panel.innerHTML = '';
    const boks = Spil.el('div', { class: 'ind-boks' });
    boks.append(Spil.el('h2', {}, '⚙️ For voksne: stemme'));
    const ios = (navigator.userAgent.match(/OS (\d+)_(\d+)/) || [])[1];
    const egen = Spil.egenStemme();
    // Spillets egen stemme: lydfiler, der lyder ens på alle enheder.
    const egenKnap = Spil.el('button', { class: 'ind-stemme' + (egen ? ' valgt' : '') }, (egen ? '✅ ' : '🦄 ') + 'Spillets stemme (anbefalet, ens på alle enheder)');
    egenKnap.addEventListener('click', () => {
      Spil.gem('stemmeType', 'spil'); tjekPrik();
      Spil.sig('Hej Agnes! Sådan lyder jeg.', { gem: false });
      vis();
    });
    boks.append(Spil.el('div', { class: 'ind-liste' }, egenKnap));
    boks.append(Spil.el('h2', {}, 'Eller enhedens egen stemme'));
    if (!egen && Spil.stemme) boks.append(Spil.el('p', { class: 'ind-nu' }, 'Bruger nu: ' + Spil.stemme.name + (ios ? ` (iOS ${ios})` : '')));
    if (!egen && stemmer.length && !stemmer.some(god)) {
      boks.append(Spil.el('p', { class: 'ind-advarsel' },
        '⚠️ Der er kun den simple robot-stemme på denne enhed. Vælg hellere spillets stemme ovenfor.'));
    }
    if (!stemmer.length) {
      boks.append(Spil.el('p', {}, 'Der er ingen dansk stemme på denne enhed.'));
    } else {
      const liste = Spil.el('div', { class: 'ind-liste' });
      stemmer.forEach(v => {
        const valgt = !egen && Spil.stemme && Spil.stemmeNoegle(v) === Spil.stemmeNoegle(Spil.stemme);
        const k = Spil.el('button', { class: 'ind-stemme' + (valgt ? ' valgt' : '') }, (valgt ? '✅ ' : '🔈 ') + v.name);
        k.addEventListener('click', () => {
          Spil.gem('stemmeType', 'enhed'); Spil.gem('stemme', Spil.stemmeNoegle(v)); Spil.findStemme(); tjekPrik();
          Spil.sig('Hej Agnes! Sådan lyder jeg.', { gem: false });
          vis();
        });
        liste.append(k);
      });
      boks.append(liste);
    }
    boks.append(Spil.el('h2', {}, 'Tempo (enhedens stemme)'));
    const tempoRaekke = Spil.el('div', { class: 'ind-tempo' });
    for (const [navn, v] of [['🐢 Langsom', 0.8], ['🙂 Normal', 0.95], ['🐇 Hurtig', 1.08]]) {
      const k = Spil.el('button', { class: 'ind-stemme' + (Math.abs((Spil.tempo || 0.95) - v) < 0.01 ? ' valgt' : '') }, navn);
      k.addEventListener('click', () => { Spil.gem('tempo', v); Spil.findStemme(); Spil.sig('Sådan her taler jeg nu.', { gem: false }); vis(); });
      tempoRaekke.append(k);
    }
    boks.append(tempoRaekke);
    boks.append(Spil.el('p', { class: 'ind-tip' }, 'Spillets stemme er indtalt på forhånd, så den lyder ens på iPad, Android og computer. Tempoet her gælder kun enhedens egen stemme.'));
    const luk = Spil.el('button', { class: 'stor-knap', 'aria-label': 'Luk' }, '✖️');
    luk.addEventListener('click', () => panel.classList.remove('vis'));
    boks.append(luk);
    panel.append(boks);
    panel.classList.add('vis');
  }

  document.getElementById('indstil').addEventListener('click', vis);
})();
