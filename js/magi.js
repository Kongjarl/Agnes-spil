// Magi: trylledrik (bland farver) og tryllehat (tæl kaninerne).
(() => {
  const grund = { rød: '#ff4d6d', gul: '#ffd84d', blå: '#4d8bff', hvid: '#ffffff' };
  const blandinger = {
    'gul+rød': ['orange', '#ff9a3c'], 'blå+gul': ['grøn', '#4fcf6f'], 'blå+rød': ['lilla', '#9b59ff'],
    'hvid+rød': ['lyserød', '#ff9ccf'], 'blå+hvid': ['lyseblå', '#a8dcff'], 'gul+hvid': ['lysegul', '#fff2a8'],
  };
  const vaesner = [['🦄', 'en enhjørning'], ['🐉', 'en drage'], ['🧚', 'en fe'], ['🐸', 'en frø'], ['👸', 'en prinsesse'], ['🧜‍♀️', 'en havfrue'], ['🦋', 'en sommerfugl'], ['🐱', 'en kat']];

  function bland(a, b) {
    if (a === b) return [a, grund[a]];
    return blandinger[[a, b].sort().join('+')];
  }

  function trylledrik() {
    Spil.ryd();
    Spil.sig('Vælg to flasker og bland en trylledrik!');
    const fundne = new Set(Spil.hent('farver', []));
    let valgt = [];

    const gryde = Spil.el('div', { class: 'gryde' }, Spil.el('div', { class: 'drik' }), Spil.el('div', { class: 'pot' }), Spil.el('div', { class: 'ild' }, '🔥🔥🔥'));
    const resultat = Spil.el('div', { class: 'spoergsmaal' }, ' ');
    const samling = Spil.el('div', { class: 'samling' });
    const visSamling = () => {
      samling.innerHTML = '';
      for (const [navn, farve] of Object.values(blandinger)) {
        samling.append(Spil.el('span', { class: fundne.has(navn) ? 'fundet' : '', style: `background:${fundne.has(navn) ? farve : '#fff5'}`, title: navn }, fundne.has(navn) ? '' : '?'));
      }
    };
    visSamling();

    const flasker = Spil.el('div', { class: 'valg' });
    for (const [navn, farve] of Object.entries(grund)) {
      const k = Spil.el('button', { class: 'flaske', style: `--f:${farve}`, 'aria-label': navn }, '🧪');
      k.addEventListener('click', () => {
        if (valgt.length >= 2) return;
        valgt.push(navn);
        Spil.lyd('pop');
        Spil.sig(navn, { gem: false });
        gryde.firstChild.style.background = farve;
        gryde.classList.remove('hop'); void gryde.offsetWidth; gryde.classList.add('hop');
        if (valgt.length === 2) {
          const [nyNavn, nyFarve] = bland(valgt[0], valgt[1]);
          const [ve, vnavn] = Spil.tilfaeldig(vaesner);
          Spil.senere(() => {
            gryde.firstChild.style.background = nyFarve;
            Spil.lyd('magi');
            resultat.textContent = `${valgt[0]} + ${valgt[1]} = ${nyNavn} ${ve}`;
            const tekst = valgt[0] === valgt[1]
              ? `${valgt[0]} og ${valgt[1]} bliver bare ${nyNavn}. Simsalabim! Der kom ${vnavn}!`
              : `${valgt[0]} og ${valgt[1]} bliver til ${nyNavn}! Simsalabim! Der kom ${vnavn}!`;
            if (valgt[0] !== valgt[1] && !fundne.has(nyNavn)) {
              fundne.add(nyNavn); Spil.gem('farver', [...fundne]); visSamling();
              Spil.rigtigt('En ny farve! ' + tekst);
            } else {
              Spil.sig(tekst, { gem: false });
              Spil.konfetti([ve, '✨']);
            }
            Spil.senere(() => { valgt = []; gryde.firstChild.style.background = ''; resultat.textContent = ' '; }, 3500);
          }, 700);
        }
      });
      flasker.append(k);
    }
    Spil.scene.append(samling, gryde, resultat, flasker);
  }

  function tryllehat() {
    Spil.ryd();
    const dyr = Spil.tilfaeldig([['🐰', 'kaniner', 'kanin'], ['🕊️', 'duer', 'due'], ['🐥', 'kyllinger', 'kylling']]);
    const n = Spil.brugNiveau('magi-hat', 3);
    const [fra, til] = [[3, 7], [5, 10], [8, 14]][n - 1];
    const antal = fra + Math.floor(Math.random() * (til - fra + 1));
    const scene = Spil.el('div', { class: 'ting' });
    const hat = Spil.el('button', { class: 'stor-skaal tryllehat' }, '🎩');
    const sp = Spil.el('div', { class: 'spoergsmaal' }, '🪄 ➜ 🎩');
    const svarPlads = Spil.el('div');
    Spil.sig('Tryk på hatten og tryl!');
    let tryllet = false;
    hat.addEventListener('click', () => {
      if (tryllet) return;
      tryllet = true;
      Spil.sig('Simsalabim!', { gem: false });
      Spil.lyd('magi');
      for (let i = 0; i < antal; i++) Spil.senere(() => { scene.append(Spil.el('span', { class: 't hop' }, dyr[0])); Spil.lyd('pop'); }, 900 + i * 450);
      Spil.senere(spoerg1, 900 + antal * 450 + 300);
    });

    function spoerg1() {
      const tekst = `Hvor mange ${dyr[1]} kom der op af hatten?`;
      Spil.sig(tekst); sp.textContent = tekst;
      svarPlads.replaceChildren(svar(antal, () => {
        Spil.rigtigt(`Ja, ${talOrd[antal]} ${dyr[1]}!`);
        Spil.senere(minus, 2500);
      }));
    }
    function minus() {
      const vaek = 1 + Math.floor(Math.random() * (antal - 1));
      const tekst = `Nu hopper ${talOrd[vaek]} tilbage i hatten. Hvor mange er der så tilbage?`;
      Spil.sig(tekst); sp.textContent = `${antal} − ${vaek} = ?`;
      svarPlads.replaceChildren();
      const ting = [...scene.children];
      for (let i = 0; i < vaek; i++) Spil.senere(() => ting[ting.length - 1 - i].classList.add('vaek'), 2500 + i * 700);
      Spil.senere(() => svarPlads.replaceChildren(svar(antal - vaek, () => {
        Spil.rigtigt(`Ja! Der er ${talOrd[antal - vaek]} tilbage!`);
        Spil.senere(tryllehat, 3000);
      })), 2500 + vaek * 700);
    }
    function svar(rigtig, ok) {
      const s = new Set([rigtig]);
      while (s.size < 3) { const t = rigtig + Math.floor(Math.random() * 5) - 2; if (t >= 0 && t <= 20) s.add(t); }
      return Spil.svarKnapper(Spil.bland([...s]).map(t => ({ vis: String(t), id: t })), rigtig, ok);
    }
    Spil.scene.append(sp, hat, scene, svarPlads);
  }

  // Tryllemester: lav en bestemt farve.
  function tryllemester() {
    Spil.ryd();
    const n = Spil.brugNiveau('magi-mester', 2);
    const muligeMaal = Object.entries(blandinger).filter(([k]) => n >= 2 || !k.includes('hvid'));
    const [noegle, [maalNavn, maalFarve]] = Spil.tilfaeldig(muligeMaal);
    let valgt = [];
    Spil.sig(`Kan du trylle ${maalNavn}? Vælg to flasker`);
    const maal = Spil.el('div', { class: 'maal-farve', style: `--f:${maalFarve}` }, '🎯');
    const gryde = Spil.el('div', { class: 'gryde' }, Spil.el('div', { class: 'drik' }), Spil.el('div', { class: 'pot' }), Spil.el('div', { class: 'ild' }, '🔥🔥🔥'));
    const resultat = Spil.el('div', { class: 'spoergsmaal' }, '? + ? = ' + maalNavn);
    const flasker = Spil.el('div', { class: 'valg' });
    for (const [navn, farve] of Object.entries(grund)) {
      const k = Spil.el('button', { class: 'flaske', style: `--f:${farve}`, 'aria-label': navn }, '🧪');
      k.addEventListener('click', () => {
        if (valgt.length >= 2) return;
        valgt.push(navn);
        Spil.lyd('pop');
        Spil.sig(navn, { gem: false });
        gryde.firstChild.style.background = farve;
        if (valgt.length < 2) return;
        const [nyNavn, nyFarve] = bland(valgt[0], valgt[1]);
        Spil.senere(() => {
          gryde.firstChild.style.background = nyFarve;
          resultat.textContent = `${valgt[0]} + ${valgt[1]} = ${nyNavn}`;
          if (nyNavn === maalNavn) {
            Spil.lyd('magi');
            Spil.rigtigt(`Simsalabim! ${valgt[0]} og ${valgt[1]} bliver til ${maalNavn}! Du er en rigtig tryllemester!`);
            Spil.senere(tryllemester, 3800);
          } else {
            Spil.stime = 0;
            Spil.lyd('forkert');
            Spil.sig(`Hov, det blev ${nyNavn}. Vi skulle lave ${maalNavn}. Prøv igen`, { gem: false });
            Spil.senere(() => { valgt = []; gryde.firstChild.style.background = ''; resultat.textContent = '? + ? = ' + maalNavn; }, 2600);
          }
        }, 700);
      });
      flasker.append(k);
    }
    Spil.scene.append(maal, gryde, resultat, flasker);
  }

  Spil.spil.magi = {
    start() {
      Spil.undermenu('Hvad vil du trylle med?', [
        { ikon: '🧪', navn: 'Trylledrik', start: trylledrik },
        { ikon: '🎯', navn: 'Tryllemester', start: tryllemester },
        { ikon: '🎩', navn: 'Tryllehat', start: tryllehat },
      ]);
    },
  };
})();
