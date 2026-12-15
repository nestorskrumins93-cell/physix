<?php

namespace Database\Seeders;

use App\Models\Tema;
use Illuminate\Database\Seeder;

// ielādē tēmas no database/dati/temas.json; 1. solis katrā tēmā ir bezmaksas
class TemaSeeder extends Seeder
{
    public function run(): void
    {
        $temas = json_decode(file_get_contents(database_path('dati/temas.json')), true);

        foreach ($temas as $t) {
            $tema = Tema::updateOrCreate(['slug' => $t['slug']], collect($t)->except('soli')->all());

            foreach ($t['soli'] as $i => $s) {
                $tema->soli()->updateOrCreate(
                    ['numurs' => $i],
                    ['nosaukums' => $s['nosaukums'], 'saturs' => $s['saturs'], 'bezmaksas' => $i === 0]
                );
            }
        }
    }
}
