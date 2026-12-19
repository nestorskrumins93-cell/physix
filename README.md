# ⚛️ FizikaLV

Interaktīva fizikas mācību lietotne latviešu valodā: teorija, simulācijas, kalkulators, testi un "skolotājs". Darbojas pārlūkā, progress glabājas `localStorage` (atslēga `fizikalv:v2`).

## Palaišana

Nekas nav jāinstalē. Atver `index.html` pārlūkā.

Publicēšana: GitHub → **Settings → Pages → Branch: main → Save**.

## Faili

| Fails | Ko dara |
|---|---|
| `index.html`, `style.css`, `logo.svg` | lapa un izskats |
| `01-store.js` | glabātuve, XP, sērijas (izveido objektu `FZ`) |
| `02-calc.js` | kalkulators, mērvienības |
| `03-data.js` | jautājumu banka, sasniegumi |
| `04-tests.js` | testi |
| `05-sims.js` | simulācijas |
| `06-lesson.js` | 1. nodarbība |
| `07-tutor.js` | skolotājs |
| `07b-gaze.js` | 2. nodarbība (gāzes) |
| `temas-10.js`, `temas-11.js` | 14 skolo.lv tēmas: 10. klase (1.–7.), 11. klase (8.–14.) |
| `09-nodarbibas.js` | tēmu attēlošana: teorija, piemērs, simulācija, lab. darbs, uzdevums, tests |
| `08-app.js` | maršrutēšana, sākums, profils |
| `nodarbibas.sql` | Supabase tabulas un maksas siena (vēl nav pieslēgts) |
| `nodarbibas-ielade.js`, `nodarbibu-skats.js` | nodarbību ielāde no Supabase (vēl nav pieslēgti) |

Skriptu secība `index.html` ir svarīga: `01-store.js` pirmais, `08-app.js` pēdējais.

## Kā papildināt saturu

- **Jautājums:** `03-data.js` → masīvs `FZ.bank` (pareizā atbilde vienmēr pirmā).
- **Formula:** `02-calc.js` → masīvs `formulas`.
- **Simulācija:** `05-sims.js` → masīvs `sims`.
- **Tēmas daļa:** `temas-10.js` vai `temas-11.js` → tēmas masīvs `dalas` (formāts aprakstīts faila sākumā).
- **Nodarbība ar savu kodu:** jauns fails pēc `07b-gaze.js` parauga, pievieno to `index.html` pirms `08-app.js`.
