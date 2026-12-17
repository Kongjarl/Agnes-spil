// Tegne og farvelægge: frit tegnebræt, malespand og malebøger.
(() => {
  const farver = ['#2d2324', '#ff4d6d', '#ff9ccf', '#ff9a3c', '#ffd84d', '#5cd67a', '#2fa84f', '#4db8ff', '#2b5bd7', '#9b59ff', '#8a5a3c', '#ffffff'];
  const farveNavne = ['sort', 'rød', 'lyserød', 'orange', 'gul', 'lysegrøn', 'grøn', 'lyseblå', 'blå', 'lilla', 'brun', 'hvid'];
  const stempler = ['⭐', '❤️', '🌸', '🦋', '🐶', '🦄', '🌈', '☀️'];

  // Malebøger tegnes med tykke streger, som malespanden kan fylde ud.
  const sider = {
    hus(c, w, h) {
      const s = Math.min(w, h) / 10, x = w / 2, y = h / 2;
      c.strokeRect(x - 3 * s, y - 0.5 * s, 6 * s, 4 * s);
      c.beginPath(); c.moveTo(x - 3.6 * s, y - 0.5 * s); c.lineTo(x, y - 3.6 * s); c.lineTo(x + 3.6 * s, y - 0.5 * s); c.closePath(); c.stroke();
      c.strokeRect(x - 0.7 * s, y + 1.5 * s, 1.4 * s, 2 * s);
      c.strokeRect(x - 2.4 * s, y + 0.3 * s, 1.2 * s, 1.2 * s);
      c.strokeRect(x + 1.2 * s, y + 0.3 * s, 1.2 * s, 1.2 * s);
      c.beginPath(); c.arc(w - 1.6 * s, 1.6 * s, 0.9 * s, 0, Math.PI * 2); c.stroke();
    },
    fisk(c, w, h) {
      const s = Math.min(w, h) / 10, x = w / 2, y = h / 2;
      c.beginPath(); c.ellipse(x - 0.5 * s, y, 3 * s, 1.8 * s, 0, 0, Math.PI * 2); c.stroke();
      c.beginPath(); c.moveTo(x + 2.3 * s, y); c.lineTo(x + 4 * s, y - 1.5 * s); c.lineTo(x + 4 * s, y + 1.5 * s); c.closePath(); c.stroke();
      c.beginPath(); c.arc(x - 2.3 * s, y - 0.4 * s, 0.35 * s, 0, Math.PI * 2); c.stroke();
      c.beginPath(); c.moveTo(x - 0.5 * s, y - 1.8 * s); c.lineTo(x - 0.5 * s, y + 1.8 * s); c.stroke();
      for (const [bx, by, r] of [[-3.5, -3, 0.4], [-3, -3.8, 0.3], [3, -3.5, 0.5]]) { c.beginPath(); c.arc(x + bx * s, y + by * s, r * s, 0, Math.PI * 2); c.stroke(); }
    },
    blomst(c, w, h) {
      const s = Math.min(w, h) / 10, x = w / 2, y = h / 2 - s;
      for (let i = 0; i < 6; i++) {
        const v = i * Math.PI / 3;
        c.beginPath(); c.ellipse(x + Math.cos(v) * 1.6 * s, y + Math.sin(v) * 1.6 * s, 1.1 * s, 0.7 * s, v, 0, Math.PI * 2); c.stroke();
      }
      c.fillStyle = '#fff'; c.beginPath(); c.arc(x, y, 0.9 * s, 0, Math.PI * 2); c.fill(); c.stroke();
      c.beginPath(); c.moveTo(x, y + 2.3 * s); c.lineTo(x, y + 5 * s); c.stroke();
      c.beginPath(); c.ellipse(x + 0.9 * s, y + 3.8 * s, 0.9 * s, 0.4 * s, -0.5, 0, Math.PI * 2); c.stroke();
    },
  };

  function start() {
    Spil.ryd();
    Spil.sig('Tegn noget flot! Vælg en farve');
    let farve = farver[1], redskab = 'pensel', stempel = stempler[0], side = null;
    const lærred = Spil.el('canvas');
    const c = lærred.getContext('2d', { willReadFrequently: true });
    let w = 0, h = 0, dpr = 1;

    function tegnSide() {
      c.fillStyle = '#fff'; c.fillRect(0, 0, w, h);
      if (!side) return;
      c.strokeStyle = '#2d2324'; c.lineWidth = Math.max(5, Math.min(w, h) / 90); c.lineJoin = 'round'; c.lineCap = 'round';
      sider[side](c, w, h);
    }
    function tilpas() {
      // Gem tegningen, så den ikke forsvinder når iPad'en vendes.
      let gemt = null;
      if (w > 0) { gemt = document.createElement('canvas'); gemt.width = lærred.width; gemt.height = lærred.height; gemt.getContext('2d').drawImage(lærred, 0, 0); }
      const r = lærred.getBoundingClientRect();
      dpr = window.devicePixelRatio || 1;
      // Vi tegner i CSS-pixels; lærredet har ekstra opløsning.
      lærred.width = Math.round(r.width * dpr); lærred.height = Math.round(r.height * dpr);
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      w = r.width; h = r.height;
      if (gemt) { c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); c.drawImage(gemt, 0, 0, w, h); } else tegnSide();
    }

    // Malespand: fyld et område med farve (skanlinje-flood-fill).
    function fyld(px, py) {
      const W = lærred.width, H = lærred.height;
      const x0 = Math.floor(px * dpr), y0 = Math.floor(py * dpr);
      const img = c.getImageData(0, 0, W, H), d = img.data;
      const i0 = (y0 * W + x0) * 4;
      const [r0, g0, b0] = [d[i0], d[i0 + 1], d[i0 + 2]];
      const ny = [parseInt(farve.slice(1, 3), 16), parseInt(farve.slice(3, 5), 16), parseInt(farve.slice(5, 7), 16)];
      if (Math.abs(r0 - ny[0]) + Math.abs(g0 - ny[1]) + Math.abs(b0 - ny[2]) < 10) return;
      const ens = i => Math.abs(d[i] - r0) + Math.abs(d[i + 1] - g0) + Math.abs(d[i + 2] - b0) < 120;
      const set = i => { d[i] = ny[0]; d[i + 1] = ny[1]; d[i + 2] = ny[2]; d[i + 3] = 255; };
      const besoegt = new Uint8Array(W * H);
      const stak = [[x0, y0]];
      while (stak.length) {
        let [x, y] = stak.pop();
        while (x > 0 && !besoegt[y * W + x - 1] && ens((y * W + x - 1) * 4)) x--;
        let op = false, ned = false;
        for (; x < W; x++) {
          const p = y * W + x;
          if (besoegt[p] || !ens(p * 4)) break;
          besoegt[p] = 1; set(p * 4);
          if (y > 0) { const q = p - W; if (!besoegt[q] && ens(q * 4)) { if (!op) { stak.push([x, y - 1]); op = true; } } else op = false; }
          if (y < H - 1) { const q = p + W; if (!besoegt[q] && ens(q * 4)) { if (!ned) { stak.push([x, y + 1]); ned = true; } } else ned = false; }
        }
      }
      c.putImageData(img, 0, 0);
    }

    const tykkelse = () => (redskab === 'viskelaeder' ? 34 : redskab === 'tyk' ? 26 : 10);
    let sidste = null;
    const pos = e => { const r = lærred.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    lærred.addEventListener('pointerdown', e => {
      e.preventDefault();
      const [x, y] = pos(e);
      if (redskab === 'spand') { fyld(x, y); Spil.lyd('pop'); return; }
      if (redskab === 'stempel') {
        c.font = `${Math.min(w, h) / 7}px serif`; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText(stempel, x, y); Spil.lyd('pop'); return;
      }
      lærred.setPointerCapture(e.pointerId);
      sidste = [x, y];
      c.fillStyle = redskab === 'viskelaeder' ? '#fff' : farve;
      c.beginPath(); c.arc(x, y, tykkelse() / 2, 0, Math.PI * 2); c.fill();
    });
    lærred.addEventListener('pointermove', e => {
      if (!sidste) return;
      const [x, y] = pos(e);
      c.strokeStyle = redskab === 'viskelaeder' ? '#fff' : farve;
      c.lineWidth = tykkelse(); c.lineCap = 'round'; c.lineJoin = 'round';
      c.beginPath(); c.moveTo(...sidste); c.lineTo(x, y); c.stroke();
      sidste = [x, y];
    });
    const slip = () => { sidste = null; };
    lærred.addEventListener('pointerup', slip);
    lærred.addEventListener('pointercancel', slip);

    // Værktøjslinjer
    const farveLinje = Spil.el('div', { class: 'bjaelke' });
    farver.forEach((f, i) => {
      const k = Spil.el('button', { class: 'farve' + (f === farve ? ' valgt' : ''), style: `background:${f}`, 'aria-label': farveNavne[i] });
      k.addEventListener('click', () => {
        farve = f;
        farveLinje.querySelectorAll('.farve').forEach(b => b.classList.remove('valgt'));
        k.classList.add('valgt');
        if (redskab === 'viskelaeder' || redskab === 'stempel') vaelgRedskab('pensel');
        Spil.sig(farveNavne[i], { gem: false });
      });
      farveLinje.append(k);
    });

    const redskabsLinje = Spil.el('div', { class: 'bjaelke' });
    const redskaber = [
      { id: 'pensel', ikon: '🖍️', navn: 'Farvekridt' },
      { id: 'tyk', ikon: '🖌️', navn: 'Tyk pensel' },
      { id: 'spand', ikon: '🪣', navn: 'Malespand. Tryk inde i en figur' },
      { id: 'stempel', ikon: '⭐', navn: 'Stempler' },
      { id: 'viskelaeder', ikon: '🧽', navn: 'Viskelæder' },
    ];
    const redskabsKnapper = {};
    function vaelgRedskab(id) {
      redskab = id;
      Object.entries(redskabsKnapper).forEach(([k, b]) => b.classList.toggle('valgt', k === id));
    }
    for (const r of redskaber) {
      const k = Spil.el('button', { class: 'redskab', 'aria-label': r.navn }, r.ikon);
      k.addEventListener('click', () => {
        if (r.id === 'stempel' && redskab === 'stempel') {
          // Tryk igen for at skifte stempel.
          stempel = stempler[(stempler.indexOf(stempel) + 1) % stempler.length];
          k.textContent = stempel;
          Spil.sig('Nyt stempel', { gem: false });
          return;
        }
        vaelgRedskab(r.id); Spil.sig(r.navn, { gem: false });
      });
      redskabsKnapper[r.id] = k;
      redskabsLinje.append(k);
    }
    vaelgRedskab('pensel');
    const sep = () => Spil.el('span', { style: 'width:14px' });
    redskabsLinje.append(sep());
    const sideKnapper = [['📄', null, 'Tomt papir'], ['🏠', 'hus', 'Malebog: et hus'], ['🐟', 'fisk', 'Malebog: en fisk'], ['🌼', 'blomst', 'Malebog: en blomst']];
    for (const [ikon, id, navn] of sideKnapper) {
      const k = Spil.el('button', { class: 'redskab', 'aria-label': navn }, ikon);
      k.addEventListener('click', () => {
        side = id; tegnSide();
        if (id) vaelgRedskab('spand');
        Spil.sig(navn, { gem: false });
      });
      redskabsLinje.append(k);
    }
    const faerdig = Spil.el('button', { class: 'redskab', 'aria-label': 'Færdig' }, '✅');
    faerdig.addEventListener('click', () => Spil.rigtigt(Spil.tilfaeldig(['Sikke en flot tegning!', 'Du er en rigtig kunstner!', 'Den er så flot!'])));
    redskabsLinje.append(sep(), faerdig);

    Spil.scene.append(Spil.el('div', { class: 'tegne' }, redskabsLinje, lærred, farveLinje));
    requestAnimationFrame(tilpas);
    const vedResize = () => tilpas();
    window.addEventListener('resize', vedResize);
    Spil.stopFn = () => window.removeEventListener('resize', vedResize);
  }

  Spil.spil.tegne = { start };
})();
