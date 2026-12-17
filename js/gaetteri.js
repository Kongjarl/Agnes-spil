// Gætteri: "Hvem er jeg?" Ledetråde læses højt, og man gætter blandt tre billeder.
(() => {
  const gaader = [
    ['🐮', 'en ko', ['Jeg bor på en bondegård.', 'Jeg giver mælk.', 'Jeg siger muh.']],
    ['🐱', 'en kat', ['Jeg har lange knurhår.', 'Jeg kan godt lide at fange mus.', 'Jeg siger miav.']],
    ['🐘', 'en elefant', ['Jeg er meget, meget stor.', 'Jeg er grå.', 'Jeg har en lang snabel.']],
    ['🦒', 'en giraf', ['Jeg bor i Afrika.', 'Jeg spiser blade fra høje træer.', 'Jeg har en meget lang hals.']],
    ['☀️', 'solen', ['Jeg er oppe på himlen.', 'Jeg er varm og gul.', 'Jeg skinner om dagen.']],
    ['🌙', 'månen', ['Jeg er på himlen om natten.', 'Nogle gange er jeg rund, og nogle gange ligner jeg en banan.', 'Jeg lyser, når det er mørkt.']],
    ['🍦', 'en is', ['Jeg er kold.', 'Man spiser mig om sommeren.', 'Jeg smelter i solen.']],
    ['🍌', 'en banan', ['Jeg er en frugt.', 'Aber elsker mig.', 'Jeg er gul og bøjet.']],
    ['🚗', 'en bil', ['Jeg har fire hjul.', 'Jeg kører på vejen.', 'Jeg siger brum brum.']],
    ['🐟', 'en fisk', ['Jeg bor i vandet.', 'Jeg har finner.', 'Jeg kan svømme, men ikke gå.']],
    ['⛄', 'en snemand', ['Jeg er ude om vinteren.', 'Jeg har en gulerod som næse.', 'Jeg smelter, når det bliver varmt.']],
    ['🎄', 'et juletræ', ['Jeg er grøn.', 'Man pynter mig til jul.', 'Gaverne ligger under mig.']],
    ['🐰', 'en kanin', ['Jeg har lange ører.', 'Jeg hopper.', 'Jeg elsker gulerødder.']],
    ['🌈', 'en regnbue', ['Jeg kommer, når det både regner og er sol.', 'Jeg er oppe på himlen.', 'Jeg har mange farver.']],
    ['🪥', 'en tandbørste', ['Man bruger mig hver morgen og aften.', 'Jeg bor på badeværelset.', 'Jeg gør tænderne rene.']],
    ['🦉', 'en ugle', ['Jeg er en fugl.', 'Jeg er vågen om natten.', 'Jeg siger uhu.']],
    ['🐝', 'en bi', ['Jeg er lille og kan flyve.', 'Jeg er gul og sort.', 'Jeg laver honning.']],
    ['🎅', 'julemanden', ['Jeg har langt hvidt skæg.', 'Jeg har rødt tøj på.', 'Jeg kommer med gaver til jul.']],
  ].map(([e, navn, hints]) => ({ e, navn, hints }));
  let roekkefoelge = [], nr = 0;

  function runde() {
    Spil.ryd();
    if (nr % gaader.length === 0) roekkefoelge = Spil.bland(gaader);
    const g = roekkefoelge[nr % gaader.length];
    nr++;
    let hint = 0;
    const sigHint = () => Spil.sig((hint === 0 ? 'Hvem er jeg? ' : '') + g.hints[hint]);
    sigHint();

    const prikker = Spil.el('div', { class: 'hint-prikker' });
    const visPrikker = () => { prikker.textContent = g.hints.map((_, i) => (i <= hint ? '💡' : '⚪')).join(' '); };
    visPrikker();
    const mereKnap = Spil.el('button', { class: 'stor-knap', 'aria-label': 'Et hint mere' }, '💡➕');
    mereKnap.addEventListener('click', () => {
      if (hint < g.hints.length - 1) { hint++; visPrikker(); sigHint(); }
      else Spil.sig('Det var det sidste hint. ' + g.hints.join(' '));
    });

    const andre = Spil.bland(gaader.filter(x => x !== g)).slice(0, 2);
    const muligheder = Spil.bland([g, ...andre]).map(x => ({ vis: x.e, id: x.e, x }));
    const svar = Spil.svarKnapper(muligheder, g.e,
      () => { Spil.rigtigt(`Ja! Jeg er ${g.navn}!`); Spil.senere(runde, 3000); },
      m => Spil.sig(`Nej, jeg er ikke ${m.x.navn}. Prøv igen`, { gem: false }));
    svar.style.marginTop = '30px';
    svar.querySelectorAll('.stor-knap').forEach(k => { k.style.height = '140px'; k.style.minWidth = '140px'; k.style.fontSize = '84px'; });

    Spil.scene.append(Spil.el('div', { class: 'billede' }, '🤔'), prikker, Spil.el('div', { class: 'valg' }, mereKnap), svar);
  }

  Spil.spil.gaetteri = { start: runde };
})();
