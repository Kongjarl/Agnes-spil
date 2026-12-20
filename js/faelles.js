// Fælles hjælpere: tale, stjerner, konfetti, skærmskift.
const Spil = {
  scene: document.getElementById('scene'),
  sidsteTale: '',
  stemme: null,

  // ---------- Tale ----------
  // Find de danske stemmer på enheden, bedste først.
  // Forbedrede/premium stemmer (som skal hentes i iPad-indstillingerne) lyder meget mere naturligt.
  danskeStemmer() {
    if (!('speechSynthesis' in window)) return [];
    const point = v => {
      const n = (v.name + ' ' + v.voiceURI).toLowerCase();
      let p = 0;
      if (/premium/.test(n)) p += 100;
      if (/enhanced|forbedret|neural|natural|online/.test(n)) p += 80;
      if (/google/.test(n)) p += 40;
      if (/sara|christel|naja|magnus|jeppe/.test(n)) p += 20;
      // Apples sjove stemmer (Rocko, Bedstemor osv.) lyder kunstige.
      if (/eddy|flo|grandma|grandpa|bedste|reed|rocko|sandy|shelley|bubbles|bells|bad news|good news|jester|organ|trinoids|whisper|zarvox|albert|fred|junior|ralph|kathy|superstar|wobble|cellos|boing/.test(n)) p -= 200;
      if (v.localService) p += 5;
      return p;
    };
    return speechSynthesis.getVoices()
      .filter(v => v.lang && v.lang.toLowerCase().replace('_', '-').startsWith('da'))
      .sort((a, b) => point(b) - point(a));
  },
  stemmeNoegle(v) { return v ? v.name + '|' + v.voiceURI : ''; },
  findStemme() {
    const stemmer = this.danskeStemmer();
    // Den valgte stemme gemmes som "navn|voiceURI": på iPad kan flere stemmer have samme voiceURI.
    const valgt = this.hent('stemme', null);
    this.stemme = stemmer.find(v => this.stemmeNoegle(v) === valgt) || stemmer.find(v => v.voiceURI === valgt) || stemmer[0] || null;
    this.tempo = this.hent('tempo', 0.95);
  },
  // Enhedens stemme bruges som standard (Mads' valg 19/12). Spillets indtalte stemme (lydfiler) kan vælges under ⚙️.
  egenStemme() { return this.hent('stemmeType', 'enhed') === 'spil'; },
  // Læs tekst højt. Ros må ikke blive afbrudt af næste spørgsmål, så det stilles i kø.
  // Safari på iPad sluger nogle gange en sætning lige efter cancel(), derfor en lille pause.
  sig(tekst, { gem = true, ros = false } = {}) {
    if (gem) this.sidsteTale = tekst;
    if (this.egenStemme() && window.Klip) {
      const iKoe = !!(this.rosIgang && !ros && Klip.igang());
      if (iKoe) this.rosIgang = false; else this.rosIgang = ros;
      // Hvis en lydfil ikke kan hentes, siges teksten med enhedens stemme i stedet.
      if (Klip.sig(tekst, iKoe, () => this.sigEnhed(tekst, { ros }))) {
        if (!iKoe && 'speechSynthesis' in window && (speechSynthesis.speaking || speechSynthesis.pending)) speechSynthesis.cancel();
        return;
      }
    }
    if (window.Klip) Klip.stop();
    this.sigEnhed(tekst, { ros });
  },
  // Enhedens egen stemme (speechSynthesis).
  sigEnhed(tekst, { ros = false } = {}) {
    if (!('speechSynthesis' in window)) return;
    const s = speechSynthesis;
    // iPad/Safari giver ofte en tom stemmeliste ved start og siger ikke altid til, når den er klar.
    // Derfor finder vi stemmen igen, hvis vi ikke har en, eller hvis listen er skiftet ud.
    const liste = s.getVoices();
    if (!this.stemme || (liste.length && !liste.includes(this.stemme))) this.findStemme();
    const u = new SpeechSynthesisUtterance(tekst);
    u.lang = this.stemme ? this.stemme.lang : 'da-DK';
    if (this.stemme) u.voice = this.stemme;
    u.rate = this.tempo || 0.95;
    u.pitch = 1;
    this._u = u; // holder fast i den, så browseren ikke smider den væk før den er færdig
    const igang = s.speaking || s.pending;
    if (this.rosIgang && igang && !ros) { s.speak(u); this.rosIgang = false; return; }
    this.rosIgang = ros;
    clearTimeout(this._taleTimer);
    if (igang) { s.cancel(); this._taleTimer = setTimeout(() => s.speak(u), 80); }
    else s.speak(u);
  },
  gentag() { if (this.sidsteTale) this.sig(this.sidsteTale); },

  // ---------- Lydeffekter (laves i browseren, ingen lydfiler) ----------
  lyd(type) {
    try {
      const ac = window.Klip ? Klip.kontekst() : null;
      if (!ac) return;
      if (ac.state === 'suspended') ac.resume();
      const toner = {
        pop: [[660, 0, .08]],
        rigtig: [[523, 0, .12], [659, .1, .12], [784, .2, .25]],
        forkert: [[300, 0, .14], [240, .12, .2]],
        start: [[523, 0, .1], [659, .08, .1], [784, .16, .1], [1047, .24, .3]],
        magi: [[880, 0, .08], [1175, .07, .08], [1397, .14, .08], [1760, .21, .25]],
      }[type] || [];
      for (const [frek, start, laengde] of toner) {
        const o = ac.createOscillator(), g = ac.createGain();
        o.type = type === 'forkert' ? 'triangle' : 'sine';
        o.frequency.value = frek;
        const t = ac.currentTime + start;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.18, t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t + laengde);
        o.connect(g).connect(ac.destination);
        o.start(t); o.stop(t + laengde + 0.05);
      }
    } catch (e) {}
  },

  // ---------- Stjerner ----------
  hentStjerner() { try { return parseInt(localStorage.getItem('agnes-stjerner') || '0', 10); } catch (e) { return this._stjerner || 0; } },
  visStjerner() { document.getElementById('antal').textContent = this.hentStjerner(); },
  giveStjerne() {
    this._stjerner = this.hentStjerner() + 1;
    try { localStorage.setItem('agnes-stjerner', String(this._stjerner)); } catch (e) {}
    this.visStjerner();
    const el = document.getElementById('stjerner');
    el.classList.remove('hop'); void el.offsetWidth; el.classList.add('hop');
  },

  // ---------- Ros og trøst ----------
  ros: ['Flot klaret!', 'Super godt!', 'Du er så dygtig!', 'Rigtigt!', 'Hurra!', 'Fantastisk!', 'Godt gået!'],
  proevIgen: ['Prøv igen', 'Næsten! Prøv igen', 'Hov, prøv en gang til'],
  tilfaeldig(liste) { return liste[Math.floor(Math.random() * liste.length)]; },
  bland(liste) {
    const a = liste.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  },
  // ---------- Niveauer ----------
  // Hvert spil/del har sit eget niveau. Tre rigtige i træk = et niveau op. Man går aldrig ned.
  niveauNoegle: null, niveauMax: 5, stime: 0, _stimeNoegle: null,
  brugNiveau(noegle, max = 5) {
    this.niveauNoegle = noegle; this.niveauMax = max;
    if (this._stimeNoegle !== noegle) { this.stime = 0; this._stimeNoegle = noegle; }
    this.visNiveau();
    return this.niveau();
  },
  niveau(n = this.niveauNoegle) { return n ? Math.min(this.hent('niveau-' + n, 1), n === this.niveauNoegle ? this.niveauMax : 99) : 1; },
  visNiveau(hop = false) {
    const el = document.getElementById('niveau');
    if (!el) return;
    if (!this.niveauNoegle) { el.classList.remove('vis'); return; }
    const n = this.niveau();
    el.textContent = '🏅 ' + n;
    el.setAttribute('aria-label', 'Niveau ' + n);
    el.classList.add('vis');
    if (hop) { el.classList.remove('hop'); void el.offsetWidth; el.classList.add('hop'); }
  },
  // Kaldes ved rigtigt svar. Returnerer ekstra tekst, hvis man stiger et niveau.
  tjekNiveau() {
    if (!this.niveauNoegle) return '';
    this.stime++;
    const n = this.niveau();
    if (this.stime >= 3 && n < this.niveauMax) {
      this.stime = 0;
      this.gem('niveau-' + this.niveauNoegle, n + 1);
      this.visNiveau(true);
      setTimeout(() => this.lyd('start'), 500);
      this.konfetti(['🏅', '⭐', '🎉', '🌟']);
      return ' Nyt niveau! Nu bliver det lidt sværere.';
    }
    return '';
  },
  rigtigt(tekst) {
    this.lyd('rigtig');
    tekst = (tekst || this.tilfaeldig(this.ros)) + this.tjekNiveau();
    this.sig(tekst, { gem: false, ros: true });
    this.giveStjerne();
    this.konfetti();
  },
  ryst(el) { this.stime = 0; this.lyd('forkert'); el.classList.remove('ryst'); void el.offsetWidth; el.classList.add('ryst'); },
  forkert(el) {
    this.stime = 0;
    this.lyd('forkert');
    this.sig(this.tilfaeldig(this.proevIgen), { gem: false });
    if (el) { el.classList.remove('ryst'); void el.offsetWidth; el.classList.add('ryst'); }
  },
  konfetti(tegn = ['⭐', '🌟', '✨', '💖', '🎉', '🦄', '🌈']) {
    const boks = document.getElementById('konfetti');
    for (let i = 0; i < 24; i++) {
      const s = document.createElement('span');
      s.textContent = this.tilfaeldig(tegn);
      s.style.left = Math.random() * 100 + 'vw';
      s.style.animationDuration = 1.6 + Math.random() * 1.6 + 's';
      s.style.animationDelay = Math.random() * 0.5 + 's';
      boks.appendChild(s);
      setTimeout(() => s.remove(), 4000);
    }
  },

  // ---------- Skærme ----------
  spil: {},          // registreres af hvert spil: { navn, ikon, tale, start(scene) }
  timere: [],
  senere(fn, ms) { this.timere.push(setTimeout(fn, ms)); },
  ryd() {
    this.timere.forEach(clearTimeout); this.timere = [];
    this.niveauNoegle = null; this.visNiveau();
    if (this.stopFn) { this.stopFn(); this.stopFn = null; }
    this.scene.innerHTML = '';
    this.scene.scrollTop = 0;
  },
  // Lille hjælper til at lave elementer: el('div', {class:'x', onclick:fn}, 'tekst', barn...)
  el(tag, attrs = {}, ...boern) {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
      else if (k === 'class') e.className = v;
      else if (k === 'style') e.style.cssText = v;
      else e.setAttribute(k, v);
    }
    for (const b of boern) if (b != null) e.append(b);
    return e;
  },
  // Store svarknapper. muligheder: [{vis, id}], rigtigId. vedRigtig(knap) / vedForkert(mulighed, knap).
  svarKnapper(muligheder, rigtigId, vedRigtig, vedForkert) {
    const boks = this.el('div', { class: 'valg' });
    let faerdig = false;
    for (const m of muligheder) {
      const k = this.el('button', { class: 'stor-knap' }, m.vis);
      k.addEventListener('click', () => {
        if (faerdig) return;
        if (m.id === rigtigId) { faerdig = true; k.classList.add('rigtig'); vedRigtig(k); }
        else if (vedForkert) { vedForkert(m, k); this.ryst(k); }
        else this.forkert(k);
      });
      boks.append(k);
    }
    // Klasser i stedet for CSS :has(), som ældre iPads ikke kender.
    if (muligheder.length >= 4) boks.classList.add('mange4');
    if (muligheder.length >= 5) boks.classList.add('mange5');
    return boks;
  },
  // Tryk og træk. Bruger pointer-hændelser, og touch/mus på ældre iPads (før iOS 13), som ikke har dem.
  tryk(el, { ned, flyt, slip }) {
    if (window.PointerEvent) {
      el.addEventListener('pointerdown', e => { if (ned) ned(e, e.clientX, e.clientY); try { el.setPointerCapture(e.pointerId); } catch (x) {} });
      if (flyt) el.addEventListener('pointermove', e => flyt(e, e.clientX, e.clientY));
      if (slip) { el.addEventListener('pointerup', slip); el.addEventListener('pointercancel', slip); }
      return;
    }
    el.addEventListener('touchstart', e => { e.preventDefault(); const t = e.changedTouches[0]; if (ned) ned(e, t.clientX, t.clientY); }, { passive: false });
    if (flyt) el.addEventListener('touchmove', e => { e.preventDefault(); const t = e.changedTouches[0]; flyt(e, t.clientX, t.clientY); }, { passive: false });
    if (slip) { el.addEventListener('touchend', slip); el.addEventListener('touchcancel', slip); }
    el.addEventListener('mousedown', e => { if (ned) ned(e, e.clientX, e.clientY); });
    if (flyt) el.addEventListener('mousemove', e => flyt(e, e.clientX, e.clientY));
    if (slip) el.addEventListener('mouseup', slip);
  },
  // Tøm et element og indsæt nyt (replaceChildren findes ikke på ældre iPads).
  erstat(el, ...boern) { el.innerHTML = ''; for (const b of boern) el.append(b); },
  // Gem/hent små ting på enheden (tåler at localStorage mangler).
  gem(noegle, v) { try { localStorage.setItem('agnes-' + noegle, JSON.stringify(v)); } catch (e) {} },
  hent(noegle, std) { try { const v = localStorage.getItem('agnes-' + noegle); return v == null ? std : JSON.parse(v); } catch (e) { return std; } },

  // Menu med to (eller flere) store valg inde i et spil.
  undermenu(spoergsmaal, valg) {
    this.ryd();
    this.sig(spoergsmaal);
    const boks = this.el('div', { class: 'menu-valg' });
    for (const v of valg) {
      boks.append(this.el('button', { class: 'flise', onclick: () => { this.sig(v.navn, { gem: false }); v.start(); } },
        v.ikon, this.el('small', {}, v.navn)));
    }
    this.scene.append(this.el('div', { class: 'spoergsmaal' }, spoergsmaal), boks);
  },
};

const talOrd = ['nul', 'en', 'to', 'tre', 'fire', 'fem', 'seks', 'syv', 'otte', 'ni', 'ti', 'elleve', 'tolv', 'tretten', 'fjorten', 'femten', 'seksten', 'sytten', 'atten', 'nitten', 'tyve'];

// Spillets stemme: hent oversigten over lydfiler, og lås lyden op ved første tryk (iPad/Android kræver det).
if (window.Klip) {
  Klip.hentKort(() => Klip.forvarm(Spil.ros.concat(Spil.proevIgen, ['Hej Agnes! Hvad vil du lege i dag?'])));
  const laas = () => { Klip.laasOp(); };
  ['touchend', 'click', 'keydown'].forEach(t => document.addEventListener(t, laas, true));
}

if ('speechSynthesis' in window) {
  Spil.findStemme();
  speechSynthesis.onvoiceschanged = () => Spil.findStemme();
  if (speechSynthesis.addEventListener) speechSynthesis.addEventListener('voiceschanged', () => Spil.findStemme());
  // Safari kan være langsom til at hente stemmerne: prøv igen et par gange.
  [250, 1000, 2500, 5000].forEach(ms => setTimeout(() => { if (!Spil.stemme) Spil.findStemme(); }, ms));
}

// ---------- Ældre iPads ----------
(() => {
  const html = document.documentElement;
  // Gap i flexbox kom først i Safari 14.1.
  try {
    const f = document.createElement('div');
    f.style.cssText = 'display:flex;flex-direction:column;gap:1px;position:absolute;visibility:hidden';
    f.append(document.createElement('div'), document.createElement('div'));
    document.body.append(f);
    if (f.scrollHeight !== 1) html.classList.add('ingen-flexgap');
    f.remove();
  } catch (e) {}
  // aspect-ratio kom først i Safari 15: sæt højden = bredden på de kvadratiske ting.
  const harRatio = window.CSS && CSS.supports && CSS.supports('aspect-ratio', '1');
  if (harRatio) return;
  html.classList.add('ingen-ratio');
  const bredeFliser = () => window.matchMedia && matchMedia('(orientation: landscape) and (min-width: 900px)').matches;
  const kvadrat = () => {
    document.querySelectorAll('.flise, .kort, .bund, .maal-farve').forEach(el => {
      if (el.closest('.gitter')) return; // forsidens fliser har fast størrelse i CSS
      el.style.height = el.offsetWidth + 'px';
    });
  };
  let ventende = false;
  const planlaeg = () => { if (ventende) return; ventende = true; requestAnimationFrame(() => { ventende = false; kvadrat(); }); };
  new MutationObserver(planlaeg).observe(document.body, { childList: true, subtree: true });
  window.addEventListener('resize', planlaeg);
  window.addEventListener('orientationchange', () => setTimeout(kvadrat, 300));
  planlaeg();
})();

// Den synlige skærmhøjde. Safari på iPad regner 100vh uden bjælker, så vi måler selv.
(() => {
  const saet = () => document.documentElement.style.setProperty('--vh', (window.innerHeight / 100) + 'px');
  saet();
  window.addEventListener('resize', saet);
  window.addEventListener('orientationchange', () => setTimeout(saet, 300));
})();
