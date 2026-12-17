// Historier: korte billedbøger, der læses højt. Nogle sider har et valg, og til sidst er der et spørgsmål.
(() => {
  // Hver side: s = billeder, t = tekst, v = valg [[ikon, navn, side]], n = næste side (ellers +1).
  const boeger = [
    {
      titel: 'Luna og den forsvundne regnbue', ikon: '🦄', farve: '#ffe3f3',
      sider: [
        { s: '🦄 🌈', t: 'Der var engang en lille enhjørning, der hed Luna. Luna havde den smukkeste regnbue-hale i hele skoven.' },
        { s: '🦄 💨 🍃', t: 'En dag kom der en stor vind. Vuuush! Den blæste alle farverne af Lunas hale. Nu var halen helt hvid.' },
        { s: '🦄 😢', t: 'Luna blev ked af det. Men så fik hun en idé. Jeg må finde mine farver igen! Hvor skal Luna lede først? I skoven eller ved havet?',
          v: [['🌳', 'I skoven', 3], ['🌊', 'Ved havet', 4]] },
        { s: '🍓 🐞 🍎', t: 'I skoven fandt Luna røde jordbær, en rød mariehøne og et rødt æble. Og en glad frø gav hende grøn. Nu var halen rød og grøn!', n: 5 },
        { s: '🐳 💦 🐸', t: 'Ved havet mødte Luna en blå hval. Hvalen sprøjtede blåt vand på hendes hale. Og en glad frø gav hende grøn. Nu var halen blå og grøn!', n: 5 },
        { s: '☀️ 🐥 🌻', t: 'Så fløj Luna op mod solen. Solen og en lille gul kylling gav hende den gule farve. Pip pip, sagde kyllingen.' },
        { s: '🦄 🌈 ✨', t: 'Til sidst var alle farverne tilbage. Luna dansede rundt, og hendes regnbue-hale var smukkere end nogensinde. Slut.' },
      ],
      spoerg: { t: 'Hvad blæste farverne af Lunas hale?', svar: ['💨', '🐸', '🍎'], rigtig: '💨', ros: 'Ja! Det var vinden!' },
    },
    {
      titel: 'Agnes og trylle-kagen', ikon: '🧁', farve: '#fff1dc',
      sider: [
        { s: '👧 🧁', t: 'Agnes elskede at bage. En lørdag morgen sagde hun: I dag vil jeg bage en helt særlig kage!' },
        { s: '🥚 🥚 🥚 🥛 🌾', t: 'Hun tog tre æg, et glas mælk og noget mel. Hun rørte rundt og rundt og rundt.' },
        { s: '🍓 🍓 🍓 🍓 🍓', t: 'På toppen lagde hun fem røde jordbær. Kan du tælle dem? En, to, tre, fire, fem!' },
        { s: '✨ 🎂 ✨', t: 'Da kagen kom ud af ovnen, begyndte den at glimte. Det var en trylle-kage! Hvem skal smage den først? Katten eller Agnes?',
          v: [['🐱', 'Katten', 4], ['👧', 'Agnes', 5]] },
        { s: '🐱 🎈', t: 'Katten tog en lille bid og begyndte at svæve op under loftet. Miav! Hvor sjovt!', n: 6 },
        { s: '👧 🎈', t: 'Agnes tog en lille bid og begyndte at svæve op under loftet. Hun kunne se hele køkkenet oppefra!', n: 6 },
        { s: '🐶 😮', t: 'Så kom hunden Bobby ind i køkkenet. Vov! Han kunne slet ikke tro sine egne øjne.' },
        { s: '🎂 💖 🎈', t: 'Alle fik et stykke trylle-kage, og de svævede og grinede hele eftermiddagen. Det var den bedste lørdag nogensinde. Slut.' },
      ],
      spoerg: { t: 'Hvor mange jordbær lagde Agnes på kagen?', svar: ['3', '5', '7'], rigtig: '5', ros: 'Ja! Fem jordbær!' },
    },
    {
      titel: 'Pindsvinet Pip leger gemmeleg', ikon: '🦔', farve: '#e6f6dc',
      sider: [
        { s: '🦔 🌲 🍄', t: 'Ude i skoven boede et lille pindsvin, der hed Pip. Pip elskede at lege gemmeleg.' },
        { s: '🦔 🙈', t: 'En dag sagde Pip til sine venner: Jeg tæller til ti, og så skal I gemme jer! En, to, tre, fire, fem, seks, syv, otte, ni, ti. Nu kommer jeg!' },
        { s: '🌳 🪨 🍂', t: 'Hvor skal Pip kigge først? Bag træet eller bag stenen?',
          v: [['🌳', 'Bag træet', 3], ['🪨', 'Bag stenen', 4]] },
        { s: '🌳 🐿️', t: 'Bag træet sad egernet! Fundet, grinede Pip. Og bag stenen sad kaninen.', n: 5 },
        { s: '🪨 🐰', t: 'Bag stenen sad kaninen og rystede med ørerne! Fundet, grinede Pip. Og bag træet sad egernet.', n: 5 },
        { s: '🍂 🦊', t: 'Men hvor var ræven? Pip ledte og ledte. Til sidst så han en rød hale stikke ud af bunken med blade.' },
        { s: '🦔 🐿️ 🐰 🦊', t: 'Fundet! Alle vennerne grinede. Nu var det rævens tur til at tælle.' },
        { s: '🌙 🦔 💤', t: 'Da det blev aften, krøb Pip i seng i sin hule af blade. Han drømte om gemmeleg. Godnat, Pip. Slut.' },
      ],
      spoerg: { t: 'Hvem gemte sig i bunken med blade?', svar: ['🦊', '🐸', '🐶'], rigtig: '🦊', ros: 'Ja! Det var ræven!' },
    },
    {
      titel: 'Dragen Dino og mørket', ikon: '🐉', farve: '#e3e6ff',
      sider: [
        { s: '🐉 🏔️', t: 'På toppen af et bjerg boede en lille grøn drage, der hed Dino.' },
        { s: '🐉 🌙 😨', t: 'Dino kunne spy ild og flyve højt. Men når det blev mørkt, blev han bange.' },
        { s: '🦉 🌙', t: 'En nat kom uglen Ulla flyvende. Uhu! Hvorfor ser du så bange ud, Dino?' },
        { s: '🐉 🦉', t: 'Hvad skal Dino gøre? Fortælle uglen det, eller gemme sig?',
          v: [['💬', 'Fortælle det', 4], ['🙈', 'Gemme sig', 5]] },
        { s: '🐉 💬 🦉', t: 'Jeg er bange for mørket, sagde Dino stille. Det er helt okay, sagde Ulla. Alle er bange for noget.', n: 6 },
        { s: '🐉 🙈 🦉', t: 'Dino gemte sig under sine vinger. Men Ulla satte sig tæt ved ham og ventede, til han var klar til at fortælle det.', n: 6 },
        { s: '✨ 🐉 ✨', t: 'Så kaldte Ulla på alle ildfluerne. De kom og lyste som små stjerner omkring Dino.' },
        { s: '🐉 😊 ⭐', t: 'Nu var mørket slet ikke så farligt. Det var faktisk ret smukt. Dino faldt i søvn med et smil. Slut.' },
      ],
      spoerg: { t: 'Hvem hjalp Dino?', svar: ['🦉', '🐱', '🐮'], rigtig: '🦉', ros: 'Ja! Det var uglen Ulla!' },
    },
  ];

  function hylde() {
    Spil.ryd();
    Spil.sig('Hvilken historie vil du høre?');
    const boks = Spil.el('div', { class: 'boghylde' });
    for (const b of boeger) {
      boks.append(Spil.el('button', { class: 'bog-knap', style: `--f:${b.farve}`, onclick: () => { Spil.lyd('pop'); laes(b, 0, []); } },
        Spil.el('span', { class: 'bog-ikon' }, b.ikon), Spil.el('span', { class: 'bog-titel' }, b.titel)));
    }
    Spil.scene.append(Spil.el('div', { class: 'spoergsmaal' }, '📖 Hvilken historie vil du høre?'), boks);
  }

  function laes(b, nr, spor) {
    Spil.ryd();
    const side = b.sider[nr];
    Spil.sig(nr === 0 ? `${b.titel}. ${side.t}` : side.t);

    const billede = Spil.el('div', { class: 'bog-billede', style: `background:${b.farve}` });
    side.s.split(' ').forEach((e, i) => billede.append(Spil.el('span', { style: `animation-delay:${i * 0.15}s` }, e)));
    const tekst = Spil.el('p', { class: 'bog-tekst' }, side.t);
    const prikker = Spil.el('div', { class: 'bog-prikker' }, `${nr + 1} / ${b.sider.length}`);

    const nav = Spil.el('div', { class: 'bog-nav' });
    const tilbage = Spil.el('button', { class: 'stor-knap', 'aria-label': 'Tilbage' }, '◀');
    tilbage.addEventListener('click', () => { Spil.lyd('pop'); if (spor.length) laes(b, spor[spor.length - 1], spor.slice(0, -1)); else hylde(); });
    nav.append(tilbage);
    if (side.v) {
      for (const [ikon, navn, til] of side.v) {
        const k = Spil.el('button', { class: 'stor-knap valg-knap', 'aria-label': navn }, ikon, Spil.el('small', {}, navn));
        k.addEventListener('click', () => { Spil.lyd('magi'); Spil.sig(navn, { gem: false }); laes(b, til, [...spor, nr]); });
        nav.append(k);
      }
    } else {
      const frem = Spil.el('button', { class: 'stor-knap frem', 'aria-label': 'Næste side' }, '▶');
      const naeste = side.n != null ? side.n : nr + 1;
      frem.addEventListener('click', () => { Spil.lyd('pop'); if (naeste >= b.sider.length || /Slut\.$/.test(side.t)) spoerg(b); else laes(b, naeste, [...spor, nr]); });
      nav.append(frem);
    }
    Spil.scene.append(Spil.el('div', { class: 'bog' }, billede, tekst, prikker, nav));
  }

  function spoerg(b) {
    Spil.ryd();
    const q = b.spoerg;
    Spil.sig(q.t);
    const svar = Spil.svarKnapper(Spil.bland(q.svar).map(x => ({ vis: x, id: x })), q.rigtig, () => {
      Spil.rigtigt(q.ros);
      Spil.senere(() => {
        Spil.ryd();
        Spil.sig('Vil du høre den igen, eller en anden historie?');
        const igen = Spil.el('button', { class: 'flise', style: `--f:${b.farve}`, onclick: () => laes(b, 0, []) }, '🔁', Spil.el('small', {}, 'Igen'));
        const andre = Spil.el('button', { class: 'flise', style: '--f:#e3d6ff', onclick: hylde }, '📚', Spil.el('small', {}, 'Andre historier'));
        Spil.scene.append(Spil.el('div', { class: 'spoergsmaal' }, '⭐ Godt lyttet! ⭐'), Spil.el('div', { class: 'menu-valg' }, igen, andre));
      }, 2600);
    });
    Spil.scene.append(Spil.el('div', { class: 'billede' }, b.ikon), Spil.el('div', { class: 'spoergsmaal' }, q.t), svar);
  }

  Spil.spil.historier = { start: hylde };
})();
