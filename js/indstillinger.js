// Indstillinger for voksne: vælg stemme og tempo.
(() => {
  const panel = Spil.el('div', { id: 'indstillinger', role: 'dialog', 'aria-label': 'Indstillinger' });
  document.body.append(panel);

  function vis() {
    Spil.findStemme();
    const stemmer = Spil.danskeStemmer();
    panel.innerHTML = '';
    const boks = Spil.el('div', { class: 'ind-boks' });
    boks.append(Spil.el('h2', {}, '⚙️ For voksne: stemme'));
    if (!stemmer.length) {
      boks.append(Spil.el('p', {}, 'Der er ingen dansk stemme på denne enhed. På iPad: Indstillinger → Tilgængelighed → Oplæst indhold → Stemmer → Dansk.'));
    } else {
      const liste = Spil.el('div', { class: 'ind-liste' });
      stemmer.forEach(v => {
        const valgt = Spil.stemme && v.voiceURI === Spil.stemme.voiceURI;
        const k = Spil.el('button', { class: 'ind-stemme' + (valgt ? ' valgt' : '') }, (valgt ? '✅ ' : '🔈 ') + v.name);
        k.addEventListener('click', () => {
          Spil.gem('stemme', v.voiceURI); Spil.findStemme();
          Spil.sig('Hej Agnes! Sådan lyder jeg.', { gem: false });
          vis();
        });
        liste.append(k);
      });
      boks.append(liste);
    }
    boks.append(Spil.el('h2', {}, 'Tempo'));
    const tempoRaekke = Spil.el('div', { class: 'ind-tempo' });
    for (const [navn, v] of [['🐢 Langsom', 0.8], ['🙂 Normal', 0.95], ['🐇 Hurtig', 1.08]]) {
      const k = Spil.el('button', { class: 'ind-stemme' + (Math.abs((Spil.tempo || 0.95) - v) < 0.01 ? ' valgt' : '') }, navn);
      k.addEventListener('click', () => { Spil.gem('tempo', v); Spil.findStemme(); Spil.sig('Sådan her taler jeg nu.', { gem: false }); vis(); });
      tempoRaekke.append(k);
    }
    boks.append(tempoRaekke);
    boks.append(Spil.el('p', { class: 'ind-tip' }, 'Tip: Den mest naturlige stemme på iPad er "Sara (Forbedret)" eller "Premium". Hent den under Indstillinger → Tilgængelighed → Oplæst indhold → Stemmer → Dansk, og vælg den her bagefter.'));
    const luk = Spil.el('button', { class: 'stor-knap', 'aria-label': 'Luk' }, '✖️');
    luk.addEventListener('click', () => panel.classList.remove('vis'));
    boks.append(luk);
    panel.append(boks);
    panel.classList.add('vis');
  }

  document.getElementById('indstil').addEventListener('click', vis);
})();
