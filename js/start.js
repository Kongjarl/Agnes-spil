// Startskærmen med alle aktiviteter.
const aktiviteter = [
  { id: 'makeup', ikon: '💄', navn: 'Make-up og hår', f: '#ffd1e8' },
  { id: 'gemmeleg', ikon: '🙈', navn: 'Gemmeleg', f: '#d4f5c9' },
  { id: 'bage', ikon: '🧁', navn: 'Bage', f: '#ffe5c4' },
  { id: 'matematik', ikon: '🔢', navn: 'Matematik', f: '#cfe9ff' },
  { id: 'dansk', ikon: '🔤', navn: 'Dansk', f: '#fff3b8' },
  { id: 'gaetteri', ikon: '❓', navn: 'Gætteri', f: '#e3d6ff' },
  { id: 'magi', ikon: '🪄', navn: 'Magi', f: '#f3d1ff' },
  { id: 'dyr', ikon: '🐶', navn: 'Dyr', f: '#d6f3ee' },
  { id: 'tegne', ikon: '🎨', navn: 'Tegne', f: '#ffd9d1' },
  { id: 'historier', ikon: '📖', navn: 'Historier', f: '#fff0c9', bred: true },
];

function visStart() {
  Spil.ryd();
  document.body.classList.add('paa-start');
  document.getElementById('titel').textContent = "Agnes' spil";
  const gitter = Spil.el('div', { class: 'gitter' });
  for (const a of aktiviteter) {
    const klar = !!Spil.spil[a.id];
    gitter.append(Spil.el('button', {
      class: 'flise' + (klar ? '' : ' snart') + (a.bred ? ' bred' : ''), style: `--f:${a.f}`,
      onclick: () => {
        if (!klar) { Spil.sig(a.navn + '. Det kommer snart!', { gem: false }); return; }
        Spil.lyd('pop');
        aabnSpil(a);
      },
    }, a.ikon, Spil.el('small', {}, a.navn)));
  }
  Spil.scene.append(Spil.el('div', { class: 'hilsen' }, 'Hvad vil du lege? 🌈'), gitter);
}

function aabnSpil(a) {
  document.body.classList.remove('paa-start');
  document.getElementById('titel').textContent = a.ikon + ' ' + a.navn;
  Spil.ryd();
  try { Spil.spil[a.id].start(); } catch (e) { setTimeout(() => { throw e; }); }
}

document.getElementById('hjem').addEventListener('click', () => {
  document.getElementById('fejl').classList.remove('vis'); Spil.sig('Hjem', { gem: false }); visStart(); });
document.getElementById('gentag').addEventListener('click', () => Spil.gentag());
Spil.visStjerner();
visStart();

// Velkomstskærm: det første tryk låser også lyden op på iPad.
document.getElementById('startknap').addEventListener('click', () => {
  Spil.lyd('start');
  Spil.sig('Hej Agnes! Hvad vil du lege i dag?');
  document.getElementById('velkomst').classList.add('vaek');
});
