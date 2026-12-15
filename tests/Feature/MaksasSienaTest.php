<?php

namespace Tests\Feature;

use App\Models\Tema;
use App\Models\User;
use Database\Seeders\TemaSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class MaksasSienaTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        $tema = Tema::create(['slug' => 'testa-tema', 'nosaukums' => 'Testa tēma', 'ikona' => '🧪', 'apaksvirsraksts' => 'Tests', 'apraksts' => 'Apraksts', 'kartiba' => 1]);
        $tema->soli()->create(['numurs' => 0, 'nosaukums' => 'Brīvais', 'saturs' => ['teksts' => 'BRIVS_SATURS'], 'bezmaksas' => true]);
        $tema->soli()->create(['numurs' => 1, 'nosaukums' => 'Maksas', 'saturs' => ['teksts' => 'SLEGTS_SATURS'], 'bezmaksas' => false]);
    }

    public function test_viesis_redz_tikai_bezmaksas_saturu(): void
    {
        $this->get('/')->assertOk()
            ->assertSee('BRIVS_SATURS', false)
            ->assertDontSee('SLEGTS_SATURS', false);
    }

    public function test_lietotajs_bez_premium_neredz_maksas_saturu(): void
    {
        $this->actingAs(User::factory()->create())->get('/')
            ->assertDontSee('SLEGTS_SATURS', false);
    }

    public function test_premium_lietotajs_redz_visu(): void
    {
        $this->actingAs(User::factory()->premium()->create())->get('/')
            ->assertSee('BRIVS_SATURS', false)
            ->assertSee('SLEGTS_SATURS', false);
    }

    public function test_premium_nevar_iedot_sev_registrejoties(): void
    {
        $this->postJson('/registreties', ['email' => 'a@b.lv', 'password' => 'parole123', 'premium' => true])->assertCreated();

        $this->assertFalse(User::where('email', 'a@b.lv')->first()->premium);
    }

    public function test_seeder_ielade_visas_temas(): void
    {
        $this->seed(TemaSeeder::class);

        $optika = Tema::where('slug', 'optika')->firstOrFail();
        $this->assertGreaterThan(1, $optika->soli()->count());
        $this->assertSame(1, $optika->soli()->where('bezmaksas', true)->count());
    }
}
