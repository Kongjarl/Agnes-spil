// Dyr: hvem siger det? og huskespil.
(() => {
  const dyr = [
    ['🐶', 'hund', 'hunden', 'vov vov'], ['🐱', 'kat', 'katten', 'miav'], ['🐮', 'ko', 'koen', 'muuh'],
    ['🐷', 'gris', 'grisen', 'øf øf'], ['🦆', 'and', 'anden', 'rap rap'], ['🐓', 'hane', 'hanen', 'kykeliky'],
    ['🐑', 'får', 'fåret', 'mææh'], ['🦉', 'ugle', 'uglen', 'uhu'], ['🦁', 'løve', 'løven', 'roaaar'],
    ['🐸', 'frø', 'frøen', 'kvæk kvæk'], ['🐭', 'mus', 'musen', 'pip pip'], ['🐝', 'bi', 'bien', 'bzzz'],
    ['🐍', 'slange', 'slangen', 'ssssss'], ['🐺', 'ulv', 'ulven', 'auuuu'], ['🐴', 'hest', 'hesten', 'ihihihi'],
  ].map(([e, navn, bestemt, lyd]) => ({ e, navn, bestemt, lyd }));

  function lyde() {
    Spil.ryd();
    const d = Spil.tilfaeldig(dyr);
    const sp = `Hvem siger ${d.lyd}?`;
    Spil.sig(sp);
    const muligheder = Spil.bland([d, ...Spil.bland(dyr.filter(x => x !== d)).slice(0, 2)]).map(x => ({ vis: x.e, id: x.e, x }));
    const svar = Spil.svarKnapper(muligheder, d.e,
      () => { Spil.rigtigt(`Ja! ${d.bestemt} siger ${d.lyd}!`); Spil.senere(lyde, 3000); },
      m => Spil.sig(`Nej, det er ${m.x.bestemt}. ${m.x.bestemt} siger ${m.x.lyd}. Prøv igen`, { gem: false }));
    svar.querySelectorAll('.stor-knap').forEach(k => { k.style.height = '150px'; k.style.minWidth = '150px'; k.style.fontSize = '96px'; });
    Spil.scene.append(Spil.el('div', { class: 'billede', onclick: () => Spil.gentag() }, '🔊'), Spil.el('div', { class: 'spoergsmaal' }, `"${d.lyd}"`), svar);
  }

  function huskespil() {
    Spil.ryd();
    Spil.sig('Find to ens dyr! Vend to kort');
    const par = Spil.bland(dyr).slice(0, 6);
    const kort = Spil.bland([...par, ...par]);
    const braet = Spil.el('div', { class: 'huske' });
    let vendt = [], fundet = 0, laast = false;
    kort.forEach(d => {
      const k = Spil.el('button', { class: 'kort' }, Spil.el('span', { class: 'for' }, d.e), Spil.el('span', { class: 'bag' }, '⭐'));
      k.addEventListener('click', () => {
        if (laast || k.classList.contains('vendt')) return;
        k.classList.add('vendt');
        Spil.lyd('pop');
        Spil.sig(d.navn, { gem: false });
        vendt.push([k, d]);
        if (vendt.length < 2) return;
        const [[k1, d1], [k2, d2]] = vendt;
        vendt = [];
        if (d1 === d2) {
          fundet++;
          Spil.lyd('magi');
          k1.classList.add('par'); k2.classList.add('par');
          if (fundet === par.length) { Spil.rigtigt('Du fandt alle parrene! Sikke en god hukommelse!'); Spil.senere(huskespil, 4000); }
          else Spil.senere(() => Spil.sig(`Et par! To ens. ${d1.bestemt} siger ${d1.lyd}`, { gem: false }), 600);
        } else {
          laast = true;
          Spil.senere(() => { k1.classList.remove('vendt'); k2.classList.remove('vendt'); laast = false; }, 1300);
        }
      });
      braet.append(k);
    });
    Spil.scene.append(braet);
  }

  Spil.spil.dyr = {
    start() {
      Spil.undermenu('Hvad vil du lege?', [
        { ikon: '🔊', navn: 'Hvem siger det?', start: lyde },
        { ikon: '🃏', navn: 'Huskespil', start: huskespil },
      ]);
    },
  };
})();
