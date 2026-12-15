# ⚛️ FizikaLV (Laravel)

Interaktīva fizikas mācību lietotne latviešu valodā: teorija, simulācijas, kalkulators, testi un "skolotājs".
Serveris (Laravel) glabā kontus, progresu un nodarbības; maksas siena darbojas uz servera.

## Palaišana

```bash
composer run setup      # instalē, izveido .env, datubāzi un ielādē tēmas
php artisan serve       # http://localhost:8000
```

Premium testēšanai (līdz Stripe pieslēgšanai):

```bash
php artisan premium epasts@piemers.lv            # iedot
php artisan premium epasts@piemers.lv --nonemt   # noņemt
```

Testi: `php artisan test` (palaižas arī GitHub Actions katrā push).

## Struktūra

| Vieta | Ko dara |
|---|---|
| `app/Models` | `User` (premium), `Tema`, `Solis` (saturs + bezmaksas), `Progress` (JSON) |
| `app/Policies/SolisPolicy.php` | **maksas siena**: solis redzams, ja bezmaksas vai lietotājam ir premium |
| `app/Http/Resources` | ko no tēmām/soļiem sūta pārlūkam (slēgtam solim bez satura) |
| `app/Http/Controllers/LietotneController.php` | lietotnes lapa ar tēmām un lietotāja datiem |
| `app/Http/Controllers/ProgressController.php` | `GET/PUT /api/progress` |
| `app/Http/Controllers/Auth` | pieteikšanās, reģistrācija, paroles atjaunošana |
| `routes/web.php` | visi maršruti |
| `routes/console.php` | komanda `premium` |
| `database/dati/temas.json` | nodarbību saturs; ielādē `TemaSeeder` (1. solis bezmaksas) |
| `resources/views` | `lietotne.blade.php` (galvenā lapa), `parole-atjaunot.blade.php` |
| `public/js` | pārlūka kods (01 pirmais, 08 pēdējais); `07c-konts.js` runā ar serveri |
| `tests/Feature` | maksas siena, progress, konts |

## Kā papildināt saturu

- **Nodarbība (tēma):** pievieno to `database/dati/temas.json` → `php artisan db:seed`.
- **Jautājums:** `public/js/03-data.js` → `FZ.bank` (pareizā atbilde vienmēr pirmā).
- **Formula:** `public/js/02-calc.js` → `formulas`.
- **Simulācija:** `public/js/05-sims.js` → `sims`.
