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
    ['🐧', 'en pingvin', ['Jeg er en fugl, men jeg kan ikke flyve.', 'Jeg bor, hvor der er koldt.', 'Jeg er sort og hvid og vralter.']],
    ['🦷', 'en tand', ['Jeg sidder i munden.', 'Man skal børste mig.', 'Når jeg falder ud, kommer tandfeen.']],
    ['🌧️', 'regn', ['Jeg kommer fra skyerne.', 'Jeg gør jorden våd.', 'Man tager gummistøvler på, når jeg kommer.']],
    ['🚂', 'et tog', ['Jeg er meget lang.', 'Jeg kører på skinner.', 'Jeg siger tut tut.']],
    ['🍎', 'et æble', ['Jeg vokser på et træ.', 'Jeg kan være rød eller grøn.', 'Jeg er en frugt, som knaser.']],
    ['🦋', 'en sommerfugl', ['Først var jeg en larve.', 'Jeg har smukke vinger.', 'Jeg flyver fra blomst til blomst.']],
    ['🐢', 'en skildpadde', ['Jeg går meget langsomt.', 'Jeg kan gemme hovedet.', 'Jeg har et hus på ryggen.']],
    ['⚽', 'en fodbold', ['Jeg er rund.', 'Man sparker til mig.', 'Man skal få mig i mål.']],
    ['🕷️', 'en edderkop', ['Jeg har otte ben.', 'Jeg fanger fluer.', 'Jeg laver spind.']],
    ['🦕', 'en dinosaur', ['Jeg levede for meget, meget længe siden.', 'Man kan se mine knogler på museum.', 'Jeg var kæmpestor og havde en lang hals.']],
    ['🧲', 'en magnet', ['Jeg kan hænge på køleskabet.', 'Jeg kan trække ting af metal hen til mig.', 'Jeg er ofte rød og formet som en hestesko.']],
    ['🎈', 'en ballon', ['Man puster luft i mig.', 'Jeg er med til fødselsdage.', 'Hvis man slipper mig, flyver jeg op.']],
  ].map(([e, navn, hints]) => ({ e, navn, hints }));
  let roekkefoelge = [], nr = 0;

  function runde() {
    Spil.ryd();
    const n = Spil.brugNiveau('gaet', 3);
    if (nr % gaader.length === 0) roekkefoelge = Spil.bland(gaader);
    const g = roekkefoelge[nr % gaader.length];
    nr++;
    let hint = 0;
    const sigHint = () => Spil.sig((hint === 0 ? 'Hvem er jeg? ' : '') + g.hints[hint]);
    sigHint();

    const prikker = Spil.el('div', { class: 'hint-prikker' });
    const visPrikker = () => { prikker.textContent = g.hints.map((_, i) => (i <= hint ? '💡' : '⚪')).join(' '); };
    visPrikker();
    const mereKnap = Spil.el('button', { class: 'stor-knap hint-knap', 'aria-label': 'Et hint mere' }, '💡', Spil.el('small', {}, 'Et hint mere'));
    mereKnap.addEventListener('click', () => {
      if (hint < g.hints.length - 1) { hint++; visPrikker(); sigHint(); }
      else Spil.sig('Det var det sidste hint. ' + g.hints.join(' '));
    });

    const andre = Spil.bland(gaader.filter(x => x !== g)).slice(0, n + 1);
    const muligheder = Spil.bland([g, ...andre]).map(x => ({ vis: x.e, id: x.e, x }));
    const svar = Spil.svarKnapper(muligheder, g.e,
      () => { Spil.rigtigt(`Ja! Jeg er ${g.navn}!`); Spil.senere(runde, 3000); },
      m => Spil.sig(`Nej, jeg er ikke ${m.x.navn}. Prøv igen`, { gem: false }));
    svar.classList.add('gaet-svar');

    Spil.scene.append(Spil.el('div', { class: 'billede' }, '🤔'), prikker, Spil.el('div', { class: 'valg' }, mereKnap), svar);
  }

  Spil.spil.gaetteri = { start: runde };
})();
