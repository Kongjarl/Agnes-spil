// Fælles hjælpere: tale, stjerner, konfetti, skærmskift.
const Spil = {
  scene: document.getElementById('scene'),
  sidsteTale: '',
  stemme: null,

  // ---------- Tale ----------
  findStemme() {
    if (!('speechSynthesis' in window)) return;
    const stemmer = speechSynthesis.getVoices();
    this.stemme = stemmer.find(s => s.lang && s.lang.toLowerCase().startsWith('da')) || null;
  },
  sig(tekst, { gem = true } = {}) {
    if (gem) this.sidsteTale = tekst;
    if (!('speechSynthesis' in window)) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(tekst);
    u.lang = 'da-DK';
    if (this.stemme) u.voice = this.stemme;
    u.rate = 0.9;
    u.pitch = 1.1;
    speechSynthesis.speak(u);
  },
  gentag() { if (this.sidsteTale) this.sig(this.sidsteTale); },

  // ---------- Stjerner ----------
  hentStjerner() { return parseInt(localStorage.getItem('agnes-stjerner') || '0', 10); },
  visStjerner() { document.getElementById('antal').textContent = this.hentStjerner(); },
  giveStjerne() {
    localStorage.setItem('agnes-stjerner', String(this.hentStjerner() + 1));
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
  rigtigt(tekst) {
    this.sig(tekst || this.tilfaeldig(this.ros), { gem: false });
    this.giveStjerne();
    this.konfetti();
  },
  forkert(el) {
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

const talOrd = ['nul', 'en', 'to', 'tre', 'fire', 'fem', 'seks', 'syv', 'otte', 'ni', 'ti'];

if ('speechSynthesis' in window) {
  Spil.findStemme();
  speechSynthesis.onvoiceschanged = () => Spil.findStemme();
}
