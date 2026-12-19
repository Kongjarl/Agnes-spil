// Spillets egen stemme: forud-indtalte lydfiler (lavet med den danske Piper-stemme).
// Så lyder stemmen ens på iPad, Android og computer, også på ældre enheder.
// Hver sætning slås op i lyd/lyd.json. Findes hele sætningen ikke, sættes den sammen af
// de længste stykker, der findes (fx "Ja!" + "katten" + "bor" + "på bondegården").
// Mangler et ord helt, bruges enhedens egen stemme i stedet.
var Klip = {
  mappe: 'lyd/',
  kort: null,        // nøgle -> filnavn
  maxOrd: 1,         // længste nøgle i ord
  // ---------- Rene hjælpere (bruges også af værktøjet, der laver lydfilerne) ----------
  // Del en tekst i sætninger. Skilletegn følger med sætningen.
  saetninger(tekst) {
    const ud = [];
    const re = /[^.!?]+[.!?]*|[.!?]+/g;
    let m;
    while ((m = re.exec(String(tekst)))) { const s = m[0].trim(); if (/[0-9A-Za-zÆØÅæøåÉéÜüÄäÖö]/.test(s)) ud.push(s); }
    return ud;
  },
  // Ord i en sætning: [{o: 'katten', p: ','}] (p = tegnet lige efter ordet).
  ord(saetning) {
    const ud = [];
    const re = /([0-9A-Za-zÆØÅæøåÉéÜüÄäÖö]+(?:-[0-9A-Za-zÆØÅæøåÉéÜüÄäÖö]+)*)([^0-9A-Za-zÆØÅæøåÉéÜüÄäÖö]*)/g;
    let m;
    while ((m = re.exec(saetning))) ud.push({ o: m[1].toLowerCase(), p: m[2].replace(/\s/g, '') });
    return ud;
  },
  noegle(tekst) { return this.ord(tekst).map(w => w.o).join(' '); },
  // Find de stykker, en tekst skal siges med: [{f: fil, pause: sek}] eller null, hvis noget mangler.
  stykker(tekst, kort = this.kort, maxOrd = this.maxOrd) {
    if (!kort) return null;
    const ud = [];
    const saet = this.saetninger(tekst);
    for (let si = 0; si < saet.length; si++) {
      const w = this.ord(saet[si]);
      let i = 0;
      while (i < w.length) {
        let fundet = 0;
        for (let n = Math.min(maxOrd, w.length - i); n >= 1; n--) {
          const k = w.slice(i, i + n).map(x => x.o).join(' ');
          if (Object.prototype.hasOwnProperty.call(kort, k)) { ud.push({ f: kort[k], pause: 0.05 }); fundet = n; break; }
        }
        if (!fundet) return null;
        i += fundet;
        const p = w[i - 1].p;
        if (/[,:;]/.test(p)) ud[ud.length - 1].pause = 0.2;
      }
      if (ud.length) ud[ud.length - 1].pause = 0.35;
    }
    return ud.length ? ud : null;
  },

  // ---------- Afspilning ----------
  ac: null,
  buffere: {},       // fil -> AudioBuffer (cache)
  cacheRaekke: [],
  henter: {},        // fil -> [ventende callbacks]
  kilder: [],
  koe: [],
  gen: 0,
  slut: 0,
  // Lyden i spillet (effekter og tale) deler én lydkontekst.
  kontekst() {
    if (this.ac) return this.ac;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    try { this.ac = new AC(); } catch (e) { return null; }
    return this.ac;
  },
  // Kaldes ved første tryk: iPad/iPhone og Android spiller først lyd efter et tryk.
  laasOp() {
    const ac = this.kontekst();
    if (!ac) return;
    try {
      if (ac.state === 'suspended' && ac.resume) ac.resume();
      const b = ac.createBuffer(1, 1, 22050), s = ac.createBufferSource();
      s.buffer = b; s.connect(ac.destination);
      if (s.start) s.start(0); else s.noteOn(0);
    } catch (e) {}
    // iPhone/iPad med lydløs-knappen slået til: få lyden ud alligevel.
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {}
    if (!this.stille && /iP(hone|ad|od)|Macintosh/.test(navigator.userAgent) && !navigator.audioSession) {
      try {
        const a = document.createElement('audio');
        a.setAttribute('x-webkit-airplay', 'deny');
        a.preload = 'auto'; a.loop = true;
        a.src = 'data:audio/wav;base64,UklGRiwAAABXQVZFZm10IBAAAAABAAEAIlYAAESsAAACABAAZGF0YQgAAAAAAAAAAAAAAA==';
        const p = a.play(); if (p && p.catch) p.catch(() => {});
        this.stille = a;
        document.addEventListener('visibilitychange', () => { try { if (document.hidden) a.pause(); else { const q = a.play(); if (q && q.catch) q.catch(() => {}); } } catch (e) {} });
      } catch (e) {}
    }
  },
  hentKort(faerdig) {
    try {
      const x = new XMLHttpRequest();
      x.open('GET', this.mappe + 'lyd.json');
      x.onload = () => {
        try {
          if (x.status && x.status !== 200) return;
          const d = JSON.parse(x.responseText);
          this.kort = d.k; this.maxOrd = d.max || 1;
          if (faerdig) faerdig();
        } catch (e) {}
      };
      x.send();
    } catch (e) {}
  },
  hentFil(f, cb) {
    if (this.buffere[f]) { cb(this.buffere[f]); return; }
    if (this.henter[f]) { this.henter[f].push(cb); return; }
    this.henter[f] = [cb];
    const faerdig = b => {
      const vent = this.henter[f] || []; delete this.henter[f];
      if (b) {
        this.buffere[f] = b; this.cacheRaekke.push(f);
        if (this.cacheRaekke.length > 400) delete this.buffere[this.cacheRaekke.shift()];
      }
      vent.forEach(c => c(b));
    };
    const ac = this.kontekst();
    if (!ac) { faerdig(null); return; }
    try {
      const x = new XMLHttpRequest();
      x.open('GET', this.mappe + f + '.mp3');
      x.responseType = 'arraybuffer';
      x.onload = () => {
        if ((x.status && x.status !== 200) || !x.response) { faerdig(null); return; }
        try {
          // Ældre Safari kender kun callback-udgaven af decodeAudioData.
          const p = ac.decodeAudioData(x.response, b => faerdig(b), () => faerdig(null));
          if (p && p.catch) p.catch(() => {});
        } catch (e) { faerdig(null); }
      };
      x.onerror = () => faerdig(null);
      x.send();
    } catch (e) { faerdig(null); }
  },
  // Hent filer på forhånd (fx ros), så de spiller med det samme.
  forvarm(tekster) {
    for (const t of tekster) { const st = this.stykker(t); if (st) st.forEach(s => this.hentFil(s.f, () => {})); }
  },
  igang() { return this.koe.length > 0 || (this.ac && this.slut > this.ac.currentTime + 0.02); },
  stop() {
    this.gen++;
    this.koe = [];
    this.kilder.forEach(s => { try { s.onended = null; if (s.stop) s.stop(0); else s.noteOff(0); } catch (e) {} });
    this.kilder = [];
    this.slut = 0;
  },
  // Sig en tekst. iKoe = vent til det, der bliver sagt nu, er færdigt. nej = kaldes, hvis det ikke kan lade sig gøre.
  sig(tekst, iKoe, nej) {
    const st = this.stykker(tekst);
    const ac = this.kontekst();
    if (!st || !ac) return false;
    if (!iKoe) this.stop();
    if (ac.state === 'suspended' && ac.resume) { try { ac.resume(); } catch (e) {} }
    const job = { gen: this.gen, st, buf: [], mangler: st.length, klar: false, fejl: false, nej };
    this.koe.push(job);
    st.forEach((s, i) => this.hentFil(s.f, b => {
      if (!b) job.fejl = true;
      job.buf[i] = b;
      if (--job.mangler === 0) { job.klar = true; this.koerKoe(); }
    }));
    return true;
  },
  koerKoe() {
    while (this.koe.length && this.koe[0].klar) {
      const job = this.koe.shift();
      if (job.gen !== this.gen) continue;
      if (job.fejl) { if (job.nej) job.nej(); continue; }
      const ac = this.ac;
      let t = Math.max(ac.currentTime + 0.03, this.slut);
      job.buf.forEach((b, i) => {
        const s = ac.createBufferSource();
        s.buffer = b; s.connect(ac.destination);
        if (s.start) s.start(t); else s.noteOn(t);
        this.kilder.push(s);
        s.onended = () => { const j = this.kilder.indexOf(s); if (j >= 0) this.kilder.splice(j, 1); };
        t += b.duration + job.st[i].pause;
      });
      this.slut = t - (job.st.length ? job.st[job.st.length - 1].pause : 0);
    }
  },
};
if (typeof module !== 'undefined') module.exports = Klip;
