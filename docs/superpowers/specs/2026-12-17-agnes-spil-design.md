# Agnes' spil – design

## Hvorfor
Et spil til Agnes (6 år), som er både sjovt og lærerigt. Hun vælger selv mellem aktiviteter hun kan lide. Alt er på dansk.

## Rammer
- Agnes kan ikke læse. Alt skal kunne klares med billeder, store knapper og oplæst dansk tale (browserens talesyntese, da-DK). Tekst vises kun som støtte.
- De spiller ofte sammen, men hun skal kunne spille alene.
- Kører i browseren på iPad og computer, via GitHub Pages. Ingen login, ingen reklamer, ingen netværkskald.
- Man kan aldrig tabe, kun få ros. Forkerte svar giver et venligt "prøv igen".
- Stjerner og klistermærker gemmes lokalt på enheden (localStorage).

## Mål / ikke-mål
- Mål: 9 aktiviteter på sigt: make-up og hår, gemmeleg, bage, matematik, dansk, gætteri, magi, dyr, tegne/farve.
- Version 1: startskærm med alle 9 knapper (de ikke-færdige viser "kommer snart"), og 4 færdige spil: make-up og hår, matematik, dansk, tegne/farve.
- Ikke-mål: konti, flere spillere, lyd-filer optaget af mennesker (kan komme senere).
- Anti-mål: tidspres, straf, tekst hun skal læse for at komme videre.

## Tilgang
Ren HTML/CSS/JavaScript uden byggeværktøjer, så det kan åbnes direkte og hostes gratis på GitHub Pages. Grafik som emoji og SVG/CSS, så der ikke skal tegnes billeder. (Alternativ: spilmotor som Phaser – fravalgt, unødvendigt tungt til knap- og trække-spil.)

## Spillene i version 1
- **Make-up og hår:** en figur; vælg frisure, hårfarve, læbestift, øjenskygge, glimmer, hårpynt. Stjerne når hun er færdig.
- **Matematik:** "Hvor mange?" – tæl ting og tryk på tallet; lette plusstykker op til 10 med billeder.
- **Dansk:** hør et ord (med billede), vælg forbogstavet blandt 3; plus "skriv dit navn" med store bogstaver.
- **Tegne/farve:** frit tegnebræt med store farver, pensler, viskelæder og "ryd".

Udseendet må ændres hen ad vejen.
