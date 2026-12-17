// Make-up og hår: pynt en pige med frisure, farver, make-up og pynt.
(() => {
  const HUD = '#f6d2b8';
  const frisurer = [
    { id: 'lang', navn: 'Langt hår' }, { id: 'kort', navn: 'Kort hår' },
    { id: 'fletninger', navn: 'Fletninger' }, { id: 'knold', navn: 'Hårknold' },
  ];
  const haarFarver = [
    ['brun', '#7a4a2a'], ['blond', '#f2c96b'], ['sort', '#2d2324'], ['rød', '#c8502d'],
    ['lyserød', '#ff8cc6'], ['lilla', '#a173e0'], ['blå', '#5cb8ff'], ['grøn', '#63d18a'],
  ];
  const laebeFarver = [
    ['naturlig', '#d98880'], ['rød', '#e8336d'], ['lyserød', '#ff6fa8'], ['mørkerød', '#a8285e'],
    ['orange', '#ff9a4d'], ['lilla', '#9b59ff'],
  ];
  const skyggeFarver = [
    ['ingen', null], ['lyserød', '#ff9ad5'], ['lilla', '#b38cff'], ['blå', '#7fd4ff'], ['grøn', '#9be89b'], ['gul', '#ffd166'],
  ];
  const kindFarver = [['ingen', null], ['lyserød', '#ff8fab'], ['rød', '#ff6b6b'], ['fersken', '#ffb38a']];
  const kjoleFarver = [
    ['lyserød', '#ff9ccf'], ['lilla', '#b58cff'], ['blå', '#7cc6ff'], ['gul', '#ffd84d'], ['grøn', '#7fe0a0'], ['rød', '#ff6b6b'],
  ];
  const pynt = [
    { e: '', navn: 'ingen pynt', x: 0, y: 0, s: 0 },
    { e: '👑', navn: 'krone', x: 200, y: 95, s: 90 },
    { e: '🎀', navn: 'sløjfe', x: 290, y: 115, s: 70 },
    { e: '🌸', navn: 'blomst', x: 115, y: 125, s: 62 },
    { e: '🦋', navn: 'sommerfugl', x: 285, y: 120, s: 62 },
    { e: '⭐', navn: 'stjerne', x: 120, y: 120, s: 58 },
    { e: '🕶️', navn: 'solbriller', x: 200, y: 232, s: 120 },
  ];
  const glimmerPladser = [[130, 110], [270, 100], [200, 70], [95, 180], [305, 175], [160, 300], [245, 140], [330, 260], [70, 270]];

  let tilstand;
  function nulstil() {
    tilstand = { haar: 'lang', haarFarve: '#7a4a2a', laeber: '#d98880', skygge: null, kinder: null, kjole: '#ff9ccf', pynt: 0, glimmer: false };
  }
  nulstil();

  function haarBag(t) {
    const f = t.haarFarve;
    switch (t.haar) {
      case 'lang': return `<rect x="88" y="85" width="224" height="320" rx="105" fill="${f}"/>`;
      case 'kort': return `<rect x="78" y="78" width="244" height="230" rx="110" fill="${f}"/>`;
      case 'fletninger': {
        let s = `<ellipse cx="200" cy="185" rx="120" ry="122" fill="${f}"/>`;
        for (const x of [82, 318]) for (let i = 0; i < 5; i++) s += `<circle cx="${x}" cy="${235 + i * 34}" r="${22 - i * 1.5}" fill="${f}"/>`;
        s += `<circle cx="82" cy="400" r="12" fill="#ff6fa8"/><circle cx="318" cy="400" r="12" fill="#ff6fa8"/>`;
        return s;
      }
      case 'knold': return `<ellipse cx="200" cy="185" rx="112" ry="115" fill="${f}"/><circle cx="200" cy="68" r="52" fill="${f}"/>`;
    }
  }
  function haarFor(t) {
    const f = t.haarFarve;
    if (t.haar === 'knold' || t.haar === 'fletninger')
      return `<path d="M100 205 Q98 92 200 90 Q302 92 300 205 Q285 130 205 118 L200 140 L195 118 Q115 130 100 205Z" fill="${f}"/>`;
    return `<path d="M100 215 Q95 88 200 86 Q305 88 300 215 Q290 150 230 135 Q200 160 160 140 Q115 150 100 215Z" fill="${f}"/>`;
  }
  function oeje(cx) {
    return `<ellipse cx="${cx}" cy="212" rx="21" ry="15" fill="#fff"/>
      <circle cx="${cx}" cy="212" r="11" fill="#5b3a29"/><circle cx="${cx}" cy="212" r="5.5" fill="#111"/>
      <circle cx="${cx + 4}" cy="208" r="3.5" fill="#fff"/>
      <path d="M${cx - 21} 207 Q${cx} 190 ${cx + 21} 207" stroke="#3a2a22" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <path d="M${cx + 14} 200 l6 -7 M${cx + 19} 205 l8 -5" stroke="#3a2a22" stroke-width="3" stroke-linecap="round"/>`;
  }

  function tegn(t) {
    const p = pynt[t.pynt];
    const skygge = t.skygge ? `<ellipse cx="160" cy="203" rx="31" ry="18" fill="${t.skygge}" opacity=".6"/><ellipse cx="240" cy="203" rx="31" ry="18" fill="${t.skygge}" opacity=".6"/>` : '';
    const kinder = t.kinder ? `<circle cx="138" cy="258" r="22" fill="${t.kinder}" opacity=".5"/><circle cx="262" cy="258" r="22" fill="${t.kinder}" opacity=".5"/>` : '';
    const glimmer = t.glimmer ? glimmerPladser.map(([x, y], i) => `<text x="${x}" y="${y}" font-size="${22 + (i % 3) * 8}" text-anchor="middle">✨</text>`).join('') : '';
    return `<svg viewBox="0 0 400 460" xmlns="http://www.w3.org/2000/svg">
      ${haarBag(t)}
      <ellipse cx="200" cy="470" rx="150" ry="95" fill="${t.kjole}"/>
      <rect x="172" y="300" width="56" height="85" rx="20" fill="${HUD}"/>
      <circle cx="102" cy="222" r="19" fill="${HUD}"/><circle cx="298" cy="222" r="19" fill="${HUD}"/>
      <ellipse cx="200" cy="215" rx="100" ry="115" fill="${HUD}"/>
      ${skygge}${oeje(160)}${oeje(240)}
      <path d="M138 180 Q160 168 182 178 M218 178 Q240 168 262 180" stroke="#6b4a35" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M200 228 Q193 250 203 252" stroke="#d9a58a" stroke-width="4" fill="none" stroke-linecap="round"/>
      ${kinder}
      <path d="M168 282 Q184 272 200 279 Q216 272 232 282 Q216 286 200 285 Q184 286 168 282Z" fill="${t.laeber}"/>
      <path d="M168 282 Q200 312 232 282 Q200 290 168 282Z" fill="${t.laeber}"/>
      <path d="M190 293 Q200 296 208 292" stroke="#fff" stroke-width="3" opacity=".5" fill="none" stroke-linecap="round"/>
      ${haarFor(t)}
      ${p.e ? `<text x="${p.x}" y="${p.y}" font-size="${p.s}" text-anchor="middle" dominant-baseline="middle">${p.e}</text>` : ''}
      ${glimmer}
    </svg>`;
  }

  function start() {
    Spil.ryd();
    Spil.sig('Gør hende flot! Vælg hår, farver og make-up');
    const billede = Spil.el('div', { class: 'portraet' });
    const paletter = Spil.el('div', { class: 'paletter' });
    const faner = Spil.el('div', { class: 'faner' });
    const opdater = () => { billede.innerHTML = tegn(tilstand); Spil.lyd('pop'); };

    function farveKnapper(liste, noegle, ord) {
      paletter.innerHTML = '';
      for (const [navn, farve] of liste) {
        const k = Spil.el('button', { style: farve ? `background:${farve}` : '' }, farve ? '' : '❌');
        k.addEventListener('click', () => {
          tilstand[noegle] = farve; opdater();
          Spil.sig(farve ? `${navn} ${ord}` : 'ingen ' + ord, { gem: false });
        });
        paletter.append(k);
      }
    }

    const fanerListe = [
      { ikon: '💇', navn: 'Frisure', vis() {
        paletter.innerHTML = '';
        for (const fr of frisurer) {
          const k = Spil.el('button', { style: 'padding:0;overflow:hidden' });
          k.innerHTML = tegn({ ...tilstand, haar: fr.id, pynt: 0, glimmer: false });
          k.addEventListener('click', () => { tilstand.haar = fr.id; opdater(); Spil.sig(fr.navn, { gem: false }); });
          paletter.append(k);
        }
      } },
      { ikon: '🎨', navn: 'Hårfarve', vis: () => farveKnapper(haarFarver, 'haarFarve', 'hår') },
      { ikon: '💄', navn: 'Læbestift', vis: () => farveKnapper(laebeFarver, 'laeber', 'læbestift') },
      { ikon: '👁️', navn: 'Øjenskygge', vis: () => farveKnapper(skyggeFarver, 'skygge', 'øjenskygge') },
      { ikon: '😊', navn: 'Rouge på kinderne', vis: () => farveKnapper(kindFarver, 'kinder', 'rouge') },
      { ikon: '👗', navn: 'Kjole', vis: () => farveKnapper(kjoleFarver, 'kjole', 'kjole') },
      { ikon: '👑', navn: 'Pynt', vis() {
        paletter.innerHTML = '';
        pynt.forEach((p, i) => {
          const k = Spil.el('button', {}, p.e || '❌');
          k.addEventListener('click', () => { tilstand.pynt = i; opdater(); Spil.sig(p.navn, { gem: false }); });
          paletter.append(k);
        });
      } },
      { ikon: '✨', navn: 'Glimmer', vis() {
        paletter.innerHTML = '';
        const til = Spil.el('button', {}, '✨');
        til.addEventListener('click', () => { tilstand.glimmer = true; opdater(); Spil.sig('Glimmer!', { gem: false }); });
        const fra = Spil.el('button', {}, '❌');
        fra.addEventListener('click', () => { tilstand.glimmer = false; opdater(); Spil.sig('Ingen glimmer', { gem: false }); });
        paletter.append(til, fra);
      } },
    ];
    for (const f of fanerListe) {
      const k = Spil.el('button', { 'aria-label': f.navn }, f.ikon);
      k.addEventListener('click', () => {
        faner.querySelectorAll('button').forEach(b => b.classList.remove('valgt'));
        k.classList.add('valgt');
        Spil.sig(f.navn, { gem: false });
        f.vis();
      });
      faner.append(k);
    }

    const tilfaeldig = Spil.el('button', { class: 'stor-knap', 'aria-label': 'Overrask mig' }, '🎲');
    tilfaeldig.addEventListener('click', () => {
      const v = l => Spil.tilfaeldig(l)[1];
      tilstand = {
        haar: Spil.tilfaeldig(frisurer).id, haarFarve: v(haarFarver), laeber: v(laebeFarver), skygge: v(skyggeFarver),
        kinder: v(kindFarver), kjole: v(kjoleFarver), pynt: Math.floor(Math.random() * pynt.length), glimmer: Math.random() < 0.5,
      };
      opdater();
      Spil.sig('Simsalabim!', { gem: false }); Spil.lyd('magi');
    });
    const faerdig = Spil.el('button', { class: 'stor-knap', 'aria-label': 'Færdig' }, '✅');
    faerdig.addEventListener('click', () => Spil.rigtigt(Spil.tilfaeldig(['Hun er så flot!', 'Wow, sikke en flot frisure!', 'Du er en rigtig frisør!'])));
    const forfra = Spil.el('button', { class: 'stor-knap', 'aria-label': 'Start forfra' }, '🔄');
    forfra.addEventListener('click', () => { nulstil(); opdater(); Spil.sig('Forfra', { gem: false }); });

    Spil.scene.append(Spil.el('div', { class: 'makeup' }, billede,
      Spil.el('div', { class: 'vaerktoej' }, faner, paletter, Spil.el('div', { class: 'makeup-knapper' }, tilfaeldig, forfra, faerdig))));
    opdater();
    faner.firstChild.classList.add('valgt');
    fanerListe[0].vis();
  }

  Spil.spil.makeup = { start };
})();
