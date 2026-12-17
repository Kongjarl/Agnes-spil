// Dansk: første bogstav og stav et ord.
(() => {
  const ord = [
    ['abe', '🐒'], ['bil', '🚗'], ['cykel', '🚲'], ['due', '🕊️'], ['elefant', '🐘'], ['fisk', '🐟'],
    ['giraf', '🦒'], ['hund', '🐶'], ['is', '🍦'], ['jordbær', '🍓'], ['kat', '🐱'], ['løve', '🦁'],
    ['mus', '🐭'], ['næse', '👃'], ['orm', '🪱'], ['pige', '👧'], ['regnbue', '🌈'], ['sol', '☀️'],
    ['tog', '🚂'], ['ugle', '🦉'], ['vand', '💧'], ['zebra', '🦓'], ['æble', '🍎'], ['ø', '🏝️'],
    ['blomst', '🌸'], ['hest', '🐴'], ['ko', '🐮'], ['and', '🦆'], ['gris', '🐷'], ['mund', '👄'],
  ].map(([o, e]) => ({ o, e }));
  const alfabet = 'ABCDEFGHIJKLMNOPRSTUVYZÆØÅ'.split('');

  // Ord til at stave: korte og kendte. Agnes' navn først.
  const staveord = [
    { o: 'agnes', e: '👧' }, { o: 'mor', e: '👩' }, { o: 'far', e: '👨' }, { o: 'kat', e: '🐱' },
    { o: 'hund', e: '🐶' }, { o: 'sol', e: '☀️' }, { o: 'is', e: '🍦' }, { o: 'ko', e: '🐮' },
    { o: 'bil', e: '🚗' }, { o: 'mus', e: '🐭' }, { o: 'fisk', e: '🐟' }, { o: 'tog', e: '🚂' },
  ];
  let staveNr = 0;

  function bogstavKnap(b, ved) {
    const k = Spil.el('button', { class: 'stor-knap' }, b);
    k.addEventListener('click', () => ved(k));
    return k;
  }

  function foersteBogstav() {
    Spil.ryd();
    const valgt = Spil.tilfaeldig(ord);
    const rigtig = valgt.o[0].toUpperCase();
    const andre = Spil.bland(alfabet.filter(b => b !== rigtig)).slice(0, 2);
    const sp = `${valgt.o}. Hvilket bogstav starter ${valgt.o} med?`;
    Spil.sig(sp);
    let faerdig = false;
    const boks = Spil.el('div', { class: 'valg bogstaver' });
    for (const b of Spil.bland([rigtig, ...andre])) {
      boks.append(bogstavKnap(b, k => {
        if (faerdig) return;
        if (b === rigtig) {
          faerdig = true;
          k.classList.add('rigtig');
          Spil.rigtigt(`Ja! ${valgt.o} starter med ${b}`);
          Spil.senere(foersteBogstav, 2600);
        } else {
          Spil.sig(`Det er ${b}. ${Spil.tilfaeldig(Spil.proevIgen)}`, { gem: false });
          k.classList.remove('ryst'); void k.offsetWidth; k.classList.add('ryst');
        }
      }));
    }
    Spil.scene.append(
      Spil.el('div', { class: 'billede', onclick: () => Spil.sig(valgt.o, { gem: false }) }, valgt.e),
      Spil.el('div', { class: 'spoergsmaal' }, '_' + valgt.o.slice(1).toUpperCase()),
      boks,
    );
  }

  function stave() {
    Spil.ryd();
    const valgt = staveord[staveNr % staveord.length];
    const bogst = valgt.o.toUpperCase().split('');
    let pos = 0;
    const sp = `Kan du skrive ${valgt.o}? Tryk på bogstaverne`;
    Spil.sig(sp);

    const felt = Spil.el('div', { class: 'ord-felt' });
    const pladser = bogst.map(b => Spil.el('span', {}, b));
    pladser[0].classList.add('naeste');
    felt.append(...pladser);

    // Bogstaverne i ordet + et par ekstra, blandet.
    const unikke = [...new Set(bogst)];
    const ekstra = Spil.bland(alfabet.filter(b => !unikke.includes(b))).slice(0, Math.max(2, 6 - unikke.length));
    const boks = Spil.el('div', { class: 'valg bogstaver' });
    for (const b of Spil.bland([...unikke, ...ekstra])) {
      boks.append(bogstavKnap(b, k => {
        if (pos >= bogst.length) return;
        if (b === bogst[pos]) {
          pladser[pos].classList.remove('naeste');
          pladser[pos].classList.add('sat');
          pos++;
          if (pos < bogst.length) {
            pladser[pos].classList.add('naeste');
            Spil.sig(b, { gem: false });
          } else {
            Spil.rigtigt(`${bogst.join(' ')}. Det staver ${valgt.o}! ${Spil.tilfaeldig(Spil.ros)}`);
            staveNr++;
            Spil.senere(stave, 4200);
          }
        } else {
          Spil.sig(`Det er ${b}. Vi leder efter ${bogst[pos]}`, { gem: false });
          k.classList.remove('ryst'); void k.offsetWidth; k.classList.add('ryst');
        }
      }));
    }
    Spil.scene.append(
      Spil.el('div', { class: 'billede', onclick: () => Spil.sig(valgt.o, { gem: false }) }, valgt.e),
      felt, boks,
    );
  }

  Spil.spil.dansk = {
    start() {
      Spil.undermenu('Hvad vil du lege?', [
        { ikon: '🅰️', navn: 'Første bogstav', start: foersteBogstav },
        { ikon: '✏️', navn: 'Skriv ord', start: stave },
      ]);
    },
  };
})();
