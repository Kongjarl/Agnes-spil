// Make-up og hår: pynt en pige foran et spejl med lys. Gem dine looks i fotoalbummet.
(() => {
  const frisurer = [
    { id: 'lang', navn: 'Langt hår' }, { id: 'kort', navn: 'Kort hår' }, { id: 'fletninger', navn: 'Fletninger' },
    { id: 'knold', navn: 'Hårknold' }, { id: 'hestehale', navn: 'Hestehale' }, { id: 'kroller', navn: 'Krøller' },
  ];
  const haarFarver = [
    ['brun', '#7a4a2a'], ['lysebrun', '#a8743f'], ['blond', '#f2c96b'], ['sort', '#2d2324'], ['rød', '#c8502d'],
    ['lyserød', '#ff8cc6'], ['lilla', '#a173e0'], ['blå', '#5cb8ff'], ['grøn', '#63d18a'], ['regnbue', 'regnbue'],
  ];
  const hudFarver = [['lys', '#ffe0cc'], ['lysebrun', '#f6cba8'], ['gylden', '#e0a878'], ['brun', '#b97a50'], ['mørkebrun', '#7d4b2e']];
  const oejenFarver = [['brune', '#6b3d20'], ['blå', '#3d8fe0'], ['grønne', '#3aa36b'], ['grå', '#7a8a99'], ['lilla', '#9b59ff']];
  const laebeFarver = [['naturlig', '#e08f8a'], ['rød', '#e8336d'], ['lyserød', '#ff6fa8'], ['mørkerød', '#a8285e'], ['orange', '#ff9a4d'], ['lilla', '#9b59ff'], ['glimmer', '#ffb3d9']];
  const skyggeFarver = [['ingen', null], ['lyserød', '#ff9ad5'], ['lilla', '#b38cff'], ['blå', '#7fd4ff'], ['grøn', '#9be89b'], ['gul', '#ffd166'], ['guld', '#e8b84a']];
  const kindFarver = [['ingen', null], ['lyserød', '#ff8fab'], ['rød', '#ff6b6b'], ['fersken', '#ffb38a']];
  const kjoleFarver = [['lyserød', '#ff9ccf'], ['lilla', '#b58cff'], ['blå', '#7cc6ff'], ['gul', '#ffd84d'], ['grøn', '#7fe0a0'], ['rød', '#ff6b6b'], ['hvid', '#ffffff']];
  const oereringe = [['ingen øreringe', null], ['guld', '#f5c542'], ['perler', '#fff8f0'], ['lyserøde', '#ff6fa8'], ['blå', '#5cb8ff']];
  const pynt = [
    { e: '', navn: 'ingen pynt' }, { e: '👑', navn: 'krone', x: 200, y: 78, s: 92 }, { e: '🎀', navn: 'sløjfe', x: 292, y: 112, s: 72 },
    { e: '🌸', navn: 'blomst', x: 112, y: 120, s: 64 }, { e: '🦋', navn: 'sommerfugl', x: 288, y: 118, s: 62 },
    { e: '⭐', navn: 'stjerne', x: 116, y: 118, s: 58 }, { e: '🕶️', navn: 'solbriller', x: 200, y: 222, s: 122 },
    { e: '🌼', navn: 'blomsterkrans', krans: true },
  ];
  const glimmerPladser = [[130, 112], [272, 100], [200, 66], [92, 190], [308, 180], [160, 318], [248, 140], [330, 270], [70, 280], [214, 330]];

  const std = () => ({ haar: 'lang', haarFarve: '#7a4a2a', hud: '#f6cba8', oejne: '#6b3d20', laeber: '#e08f8a', skygge: null, kinder: '#ff8fab', kjole: '#ff9ccf', oere: null, pynt: 0, glimmer: false });
  let t = Spil.hent('makeup', null) || std();
  t = { ...std(), ...t };

  // Gør en farve lysere/mørkere: f > 0 lysere, f < 0 mørkere.
  function nuance(hex, f) {
    const n = parseInt(hex.slice(1), 16);
    let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    const m = f > 0 ? 255 : 0, a = Math.abs(f);
    r = Math.round(r + (m - r) * a); g = Math.round(g + (m - g) * a); b = Math.round(b + (m - b) * a);
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }

  let idNr = 0;
  function tegn(t, lille = false) {
    const id = 'm' + (idNr++);
    const regnbue = t.haarFarve === 'regnbue';
    const hf = lille ? (regnbue ? '#ff8cc6' : t.haarFarve) : regnbue ? `url(#${id}rb)` : `url(#${id}h)`;
    const hfBase = regnbue ? '#ff8cc6' : t.haarFarve;
    const p = pynt[t.pynt] || pynt[0];

    const haarBag = {
      lang: `<path d="M86 200 Q80 80 200 74 Q320 80 314 200 L322 390 Q260 420 200 410 Q140 420 78 390Z" fill="${hf}"/>`,
      kort: `<path d="M76 205 Q72 70 200 66 Q328 70 324 205 L318 300 Q200 330 82 300Z" fill="${hf}"/>`,
      fletninger: `<ellipse cx="200" cy="182" rx="120" ry="120" fill="${hf}"/>` +
        [80, 320].map(x => [0, 1, 2, 3, 4].map(i => `<ellipse cx="${x}" cy="${238 + i * 32}" rx="${21 - i * 1.6}" ry="19" fill="${hf}" stroke="${nuance(hfBase, -0.25)}" stroke-width="2"/>`).join('') +
          `<circle cx="${x}" cy="398" r="11" fill="#ff6fa8"/>`).join(''),
      knold: `<ellipse cx="200" cy="182" rx="112" ry="114" fill="${hf}"/><circle cx="200" cy="62" r="50" fill="${hf}"/><path d="M168 54 Q200 30 232 54" stroke="${nuance(hfBase, 0.4)}" stroke-width="5" fill="none" opacity=".6" stroke-linecap="round"/>`,
      hestehale: `<ellipse cx="200" cy="182" rx="112" ry="114" fill="${hf}"/><path d="M290 110 Q370 130 352 250 Q340 330 380 370 Q300 360 300 260 Q298 180 270 140Z" fill="${hf}"/><circle cx="288" cy="118" r="14" fill="#ff6fa8"/>`,
      kroller: [[200, 70, 50], [130, 86, 46], [270, 86, 46], [92, 140, 44], [308, 140, 44], [80, 205, 42], [320, 205, 42], [84, 268, 40], [316, 268, 40], [100, 325, 36], [300, 325, 36]]
        .map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${hf}"/><path d="M${x - r * 0.5} ${y - r * 0.2} Q${x} ${y - r * 0.7} ${x + r * 0.5} ${y - r * 0.2}" stroke="${nuance(hfBase, 0.35)}" stroke-width="4" fill="none" opacity=".55" stroke-linecap="round"/>`).join(''),
    }[t.haar];
    const pandehaar = (t.haar === 'kroller')
      ? [[140, 112, 30], [182, 98, 30], [222, 98, 30], [262, 112, 30]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${hf}"/>`).join('')
      : (t.haar === 'knold' || t.haar === 'fletninger' || t.haar === 'hestehale')
        ? `<path d="M100 205 Q98 90 200 88 Q302 90 300 205 Q286 128 206 116 L200 138 L194 116 Q114 128 100 205Z" fill="${hf}"/>`
        : `<path d="M98 218 Q94 84 200 82 Q306 84 302 218 Q292 146 232 132 Q202 160 158 138 Q112 150 98 218Z" fill="${hf}"/>`;
    const glans = t.haar === 'kroller' ? '' : `<path d="M135 110 Q165 92 195 96" stroke="#fff" stroke-width="7" fill="none" opacity=".35" stroke-linecap="round"/><path d="M222 98 Q246 100 262 112" stroke="#fff" stroke-width="5" fill="none" opacity=".25" stroke-linecap="round"/>`;

    const oeje = cx => `
      <ellipse cx="${cx}" cy="214" rx="24" ry="19" fill="#fff"/>
      <circle cx="${cx}" cy="216" r="14" fill="${iris}"/><circle cx="${cx}" cy="216" r="6.5" fill="#1d1418"/>
      <circle cx="${cx + 5}" cy="210" r="4.5" fill="#fff"/><circle cx="${cx - 5}" cy="222" r="2" fill="#fff" opacity=".8"/>
      <path d="M${cx - 25} 210 Q${cx} 188 ${cx + 25} 210" stroke="#2a1d1a" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M${cx + (cx < 200 ? -20 : 20)} 202 l${cx < 200 ? -8 : 8} -7 M${cx + (cx < 200 ? -24 : 24)} 208 l${cx < 200 ? -9 : 9} -4 M${cx + (cx < 200 ? -14 : 14)} 198 l${cx < 200 ? -5 : 5} -8" stroke="#2a1d1a" stroke-width="3" stroke-linecap="round"/>`;

    const skygge = t.skygge ? [158, 242].map(x => `<ellipse cx="${x}" cy="203" rx="33" ry="17" fill="${t.skygge}" opacity=".65"/>`).join('') +
      (t.skygge === '#e8b84a' ? [150, 166, 234, 250].map((x, i) => `<circle cx="${x}" cy="${197 + (i % 2) * 4}" r="2" fill="#fff"/>`).join('') : '') : '';
    const kinder = t.kinder ? [134, 266].map(x => lille ? `<ellipse cx="${x}" cy="262" rx="20" ry="14" fill="${t.kinder}" opacity=".4"/>` : `<ellipse cx="${x}" cy="262" rx="24" ry="17" fill="url(#${id}k)"/>`).join('') : '';
    const laebeGlimmer = t.laeber === '#ffb3d9' ? [182, 196, 210, 222].map((x, i) => `<circle cx="${x}" cy="${288 + (i % 2) * 6}" r="1.8" fill="#fff"/>`).join('') : '';
    const oere = t.oere ? [100, 300].map(x => `<circle cx="${x}" cy="252" r="9" fill="${t.oere}" stroke="${nuance(t.oere, -0.25)}" stroke-width="2"/><circle cx="${x - 3}" cy="249" r="2.5" fill="#fff" opacity=".9"/>`).join('') : '';
    const krans = p.krans ? [[112, 150], [130, 118], [158, 96], [200, 88], [242, 96], [270, 118], [288, 150]].map(([x, y], i) => `<text x="${x}" y="${y}" font-size="38" text-anchor="middle" dominant-baseline="middle">${['🌼', '🌸', '🌷'][i % 3]}</text>`).join('') : '';
    const pyntTegn = p.e && !p.krans ? `<text x="${p.x}" y="${p.y}" font-size="${p.s}" text-anchor="middle" dominant-baseline="middle">${p.e}</text>` : '';
    const glimmer = t.glimmer ? glimmerPladser.map(([x, y], i) => `<text x="${x}" y="${y}" font-size="${20 + (i % 3) * 9}" text-anchor="middle">✨</text>`).join('') : '';

    const ansigt = lille ? t.hud : `url(#${id}f)`, iris = lille ? t.oejne : `url(#${id}o)`, kjole = lille ? t.kjole : `url(#${id}d)`;
    const defs = lille ? '' : `<defs>
        <linearGradient id="${id}h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${nuance(hfBase, 0.18)}"/><stop offset="1" stop-color="${nuance(hfBase, -0.22)}"/></linearGradient>
        <linearGradient id="${id}rb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff6b8b"/><stop offset=".25" stop-color="#ffb84d"/><stop offset=".45" stop-color="#ffe066"/><stop offset=".65" stop-color="#6fdc8c"/><stop offset=".82" stop-color="#5cb8ff"/><stop offset="1" stop-color="#a173e0"/></linearGradient>
        <radialGradient id="${id}f" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="${nuance(t.hud, 0.12)}"/><stop offset="1" stop-color="${nuance(t.hud, -0.06)}"/></radialGradient>
        <radialGradient id="${id}o" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="${nuance(t.oejne, 0.35)}"/><stop offset="1" stop-color="${t.oejne}"/></radialGradient>
        <radialGradient id="${id}k"><stop offset="0" stop-color="${t.kinder || '#fff'}" stop-opacity=".7"/><stop offset="1" stop-color="${t.kinder || '#fff'}" stop-opacity="0"/></radialGradient>
        <linearGradient id="${id}d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${nuance(t.kjole, 0.15)}"/><stop offset="1" stop-color="${nuance(t.kjole, -0.12)}"/></linearGradient>
      </defs>`;
    return `<svg viewBox="0 0 400 460" xmlns="http://www.w3.org/2000/svg">
      ${defs}
      ${haarBag}
      <path d="M50 460 Q60 380 200 372 Q340 380 350 460Z" fill="${kjole}"/>
      <path d="M150 380 Q200 420 250 380" stroke="${nuance(t.kjole, -0.2)}" stroke-width="5" fill="none" stroke-linecap="round"/>
      <rect x="170" y="300" width="60" height="86" rx="24" fill="${nuance(t.hud, -0.08)}"/>
      <circle cx="101" cy="226" r="20" fill="${t.hud}"/><circle cx="299" cy="226" r="20" fill="${t.hud}"/>
      <ellipse cx="200" cy="218" rx="101" ry="112" fill="${ansigt}"/>
      ${skygge}${oeje(158)}${oeje(242)}
      <path d="M132 176 Q156 164 180 173 M220 173 Q244 164 268 176" stroke="${nuance(t.haarFarve === 'regnbue' ? '#7a4a2a' : t.haarFarve, -0.2)}" stroke-width="5.5" fill="none" stroke-linecap="round"/>
      <path d="M194 246 Q200 252 206 246" stroke="${nuance(t.hud, -0.25)}" stroke-width="4" fill="none" stroke-linecap="round"/>
      ${kinder}
      <path d="M170 280 Q200 316 230 280 Q215 286 200 284 Q185 286 170 280Z" fill="${t.laeber}"/>
      <path d="M172 281 Q186 271 200 278 Q214 271 228 281 Q200 288 172 281Z" fill="${nuance(t.laeber, -0.12)}"/>
      <path d="M188 296 Q200 300 212 295" stroke="#fff" stroke-width="3.5" opacity=".6" fill="none" stroke-linecap="round"/>
      ${laebeGlimmer}${oere}
      ${pandehaar}${glans}${krans}${pyntTegn}${glimmer}
    </svg>`;
  }

  function start() {
    Spil.ryd();
    Spil.sig('Velkommen til skønhedssalonen! Vælg hår, farver og make-up');
    const portraet = Spil.el('div', { class: 'portraet' });
    const spejl = Spil.el('div', { class: 'spejl' }, portraet, Spil.el('div', { class: 'blink' }));
    const paletter = Spil.el('div', { class: 'paletter' });
    const faner = Spil.el('div', { class: 'faner' });
    const album = Spil.el('div', { class: 'album' });
    let aktivFane = null;
    let opgave = null; // "Kopiér looket": { maal, felter }
    const kopiBoks = Spil.el('div', { class: 'kopi-boks' });
    const opdater = (lyd = true) => {
      portraet.innerHTML = tegn(t);
      Spil.gem('makeup', t);
      if (opgave && opgave.felter.every(f => t[f.k] === opgave.maal[f.k])) {
        opgave = null;
        kopiBoks.classList.add('klaret');
        Spil.senere(() => {
          Spil.rigtigt('Præcis som kunden ville have det! Du er en rigtig stylist!');
          Spil.senere(() => { kopiBoks.innerHTML = ''; kopiBoks.classList.remove('klaret', 'vis'); }, 2500);
        }, 400);
        return;
      }
      if (lyd) {
        Spil.lyd('pop');
        portraet.classList.remove('glimt'); void portraet.offsetWidth; portraet.classList.add('glimt');
      }
    };

    function farveKnapper(liste, noegle, ord) {
      paletter.innerHTML = '';
      for (const [navn, farve] of liste) {
        const stil = farve === 'regnbue' ? 'background:linear-gradient(#ff6b8b,#ffe066,#6fdc8c,#5cb8ff,#a173e0)' : farve ? `background:${farve}` : '';
        const k = Spil.el('button', { style: stil, class: t[noegle] === farve ? 'valgt' : '' }, farve ? '' : '❌');
        k.addEventListener('click', () => {
          t[noegle] = farve; opdater();
          paletter.querySelectorAll('button').forEach(b => b.classList.remove('valgt')); k.classList.add('valgt');
          Spil.sig(farve ? (ord ? `${navn} ${ord}` : navn) : 'ingen ' + ord, { gem: false });
        });
        paletter.append(k);
      }
    }
    function billedKnapper(liste, sæt, vis) {
      paletter.innerHTML = '';
      liste.forEach((x, i) => {
        const k = Spil.el('button', { class: 'billedknap' });
        k.innerHTML = vis(x, i);
        k.addEventListener('click', () => { sæt(x, i); opdater(); Spil.sig(x.navn, { gem: false }); });
        paletter.append(k);
      });
    }

    const fanerListe = [
      { ikon: '💇', navn: 'Frisure', vis: () => billedKnapper(frisurer, fr => { t.haar = fr.id; }, fr => tegn({ ...t, haar: fr.id, pynt: 0, glimmer: false }, true)) },
      { ikon: '🎨', navn: 'Hårfarve', vis: () => farveKnapper(haarFarver, 'haarFarve', 'hår') },
      { ikon: '👀', navn: 'Øjenfarve', vis: () => farveKnapper(oejenFarver, 'oejne', 'øjne') },
      { ikon: '🌈', navn: 'Øjenskygge', vis: () => farveKnapper(skyggeFarver, 'skygge', 'øjenskygge') },
      { ikon: '💄', navn: 'Læbestift', vis: () => farveKnapper(laebeFarver, 'laeber', 'læbestift') },
      { ikon: '😊', navn: 'Rouge på kinderne', vis: () => farveKnapper(kindFarver, 'kinder', 'rouge') },
      { ikon: '🖐️', navn: 'Hudfarve', vis: () => farveKnapper(hudFarver, 'hud', 'hud') },
      { ikon: '👗', navn: 'Kjole', vis: () => farveKnapper(kjoleFarver, 'kjole', 'kjole') },
      { ikon: '💎', navn: 'Øreringe', vis: () => farveKnapper(oereringe, 'oere', 'øreringe') },
      { ikon: '👑', navn: 'Pynt i håret', vis: () => billedKnapper(pynt, (_, i) => { t.pynt = i; }, x => x.e ? `<span style="font-size:36px">${x.e}</span>` : '❌') },
      { ikon: '✨', navn: 'Glimmer', vis() {
        paletter.innerHTML = '';
        for (const [tegnet, til, navn] of [['✨', true, 'Glimmer!'], ['❌', false, 'Ingen glimmer']]) {
          const k = Spil.el('button', {}, tegnet);
          k.addEventListener('click', () => { t.glimmer = til; opdater(); if (til) Spil.lyd('magi'); Spil.sig(navn, { gem: false }); });
          paletter.append(k);
        }
      } },
    ];
    for (const f of fanerListe) {
      const k = Spil.el('button', { 'aria-label': f.navn }, f.ikon);
      k.addEventListener('click', () => {
        faner.querySelectorAll('button').forEach(b => b.classList.remove('valgt'));
        k.classList.add('valgt'); aktivFane = f;
        Spil.sig(f.navn, { gem: false });
        f.vis();
      });
      faner.append(k);
    }

    function visAlbum() {
      album.innerHTML = '';
      const fotos = Spil.hent('makeup-album', []);
      fotos.forEach(foto => {
        const k = Spil.el('button', { class: 'foto' });
        k.innerHTML = tegn(foto, true);
        k.addEventListener('click', () => { t = { ...std(), ...foto }; opdater(); if (aktivFane) aktivFane.vis(); Spil.sig('Det look igen!', { gem: false }); });
        album.append(k);
      });
    }

    // Kopiér looket: en kunde viser et look, og man skal lave det samme.
    const kopiFelter = [
      { k: 'haar', valg: frisurer.map(f => [f.navn.toLowerCase(), f.id]) },
      { k: 'haarFarve', valg: haarFarver, ord: 'hår' },
      { k: 'laeber', valg: laebeFarver, ord: 'læbestift' },
      { k: 'kjole', valg: kjoleFarver, ord: 'kjole' },
      { k: 'skygge', valg: skyggeFarver.filter(x => x[1]), ord: 'øjenskygge' },
      { k: 'oejne', valg: oejenFarver, ord: 'øjne' },
      { k: 'oere', valg: oereringe.filter(x => x[1]), ord: 'øreringe' },
      { k: 'pynt', valg: pynt.map((x, i) => [x.navn, i]).filter(x => x[1] > 0) },
    ];
    const beskriv = f => { const v = f.valg.find(x => x[1] === opgave.maal[f.k]); return v ? (f.ord ? `${v[0]} ${f.ord}` : v[0]) : ''; };
    const sigOpgave = () => {
      if (!opgave) return;
      const mangler = opgave.felter.filter(f => t[f.k] !== opgave.maal[f.k]).map(beskriv);
      Spil.sig('Kunden vil gerne have ' + (mangler.length === 1 ? mangler[0] : mangler.slice(0, -1).join(', ') + ' og ' + mangler[mangler.length - 1]), { gem: false });
    };
    function nyOpgave() {
      const n = Spil.brugNiveau('makeup-kopi', 4);
      const felter = Spil.bland(kopiFelter).slice(0, n + 1);
      const maal = { ...t };
      for (const f of felter) maal[f.k] = Spil.tilfaeldig(f.valg.filter(x => x[1] !== t[f.k]))[1];
      opgave = { maal, felter };
      kopiBoks.innerHTML = '';
      const kort = Spil.el('button', { class: 'foto kopi-maal', 'aria-label': 'Kundens look' });
      kort.innerHTML = tegn(maal, true);
      kort.addEventListener('click', sigOpgave);
      kopiBoks.append(Spil.el('span', { class: 'kopi-maerke' }, '🎯'), kort);
      kopiBoks.classList.remove('klaret'); kopiBoks.classList.add('vis');
      Spil.lyd('start');
      Spil.sig('En kunde vil gerne se sådan ud. Kan du lave det samme look? Tryk på kunden for at høre, hvad der mangler');
    }

    const knap = (ikon, navn, fn) => { const k = Spil.el('button', { class: 'stor-knap', 'aria-label': navn }, ikon); k.addEventListener('click', fn); return k; };
    const knapper = Spil.el('div', { class: 'makeup-knapper' },
      knap('🎯', 'Kopiér looket', nyOpgave),
      knap('🎲', 'Overrask mig', () => {
        const v = l => Spil.tilfaeldig(l)[1];
        t = { haar: Spil.tilfaeldig(frisurer).id, haarFarve: v(haarFarver), hud: t.hud, oejne: v(oejenFarver), laeber: v(laebeFarver), skygge: v(skyggeFarver),
          kinder: v(kindFarver), kjole: v(kjoleFarver), oere: v(oereringe), pynt: Math.floor(Math.random() * pynt.length), glimmer: Math.random() < 0.5 };
        opdater(); Spil.lyd('magi'); Spil.sig('Simsalabim!', { gem: false });
        if (aktivFane) aktivFane.vis();
      }),
      knap('🔄', 'Start forfra', () => { const hud = t.hud; t = { ...std(), hud }; opdater(); if (aktivFane) aktivFane.vis(); Spil.sig('Forfra', { gem: false }); }),
      knap('📸', 'Tag et billede', () => {
        const fotos = Spil.hent('makeup-album', []);
        fotos.unshift({ ...t });
        Spil.gem('makeup-album', fotos.slice(0, 8));
        spejl.classList.remove('flash'); void spejl.offsetWidth; spejl.classList.add('flash');
        visAlbum();
        Spil.rigtigt(Spil.tilfaeldig(['Smil! Klik! Sikke et flot billede!', 'Klik! Du er en rigtig stylist!', 'Klik! Hun er så flot!']));
      }),
    );

    Spil.scene.append(Spil.el('div', { class: 'makeup' },
      Spil.el('div', { class: 'spejl-side' }, spejl, kopiBoks, album),
      Spil.el('div', { class: 'vaerktoej' }, faner, paletter, knapper)));
    opdater(false);
    visAlbum();
    faner.firstChild.classList.add('valgt'); aktivFane = fanerListe[0];
    fanerListe[0].vis();
  }

  Spil.spil.makeup = { start };
})();
