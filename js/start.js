// Startskærmen med alle aktiviteter.
const aktiviteter = [
  { id: 'makeup', ikon: '💄', navn: 'Make-up og hår' },
  { id: 'gemmeleg', ikon: '🙈', navn: 'Gemmeleg' },
  { id: 'bage', ikon: '🧁', navn: 'Bage' },
  { id: 'matematik', ikon: '🔢', navn: 'Matematik' },
  { id: 'dansk', ikon: '🔤', navn: 'Dansk' },
  { id: 'gaetteri', ikon: '❓', navn: 'Gætteri' },
  { id: 'magi', ikon: '🪄', navn: 'Magi' },
  { id: 'dyr', ikon: '🐶', navn: 'Dyr' },
  { id: 'tegne', ikon: '🎨', navn: 'Tegne' },
];

function visStart() {
  Spil.ryd();
  document.body.classList.add('paa-start');
  document.getElementById('titel').textContent = "Agnes' spil";
  const gitter = Spil.el('div', { class: 'gitter' });
  for (const a of aktiviteter) {
    const klar = !!Spil.spil[a.id];
    gitter.append(Spil.el('button', {
      class: 'flise' + (klar ? '' : ' snart'),
      onclick: () => {
        if (!klar) { Spil.sig(a.navn + '. Det kommer snart!', { gem: false }); return; }
        aabnSpil(a);
      },
    }, a.ikon, Spil.el('small', {}, a.navn)));
  }
  Spil.scene.append(gitter);
}

function aabnSpil(a) {
  document.body.classList.remove('paa-start');
  document.getElementById('titel').textContent = a.ikon + ' ' + a.navn;
  Spil.ryd();
  Spil.spil[a.id].start();
}

document.getElementById('hjem').addEventListener('click', () => { Spil.sig('Hjem', { gem: false }); visStart(); });
document.getElementById('gentag').addEventListener('click', () => Spil.gentag());
Spil.visStjerner();
visStart();
