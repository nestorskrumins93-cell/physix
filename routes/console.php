<?php

use App\Models\User;
use Illuminate\Support\Facades\Artisan;

// līdz Stripe pieslēgšanai: php artisan premium epasts@piemers.lv  (vai --nonemt)
Artisan::command('premium {epasts} {--nonemt : Noņemt premium}', function (string $epasts) {
    $lietotajs = User::where('email', $epasts)->first();
    if (! $lietotajs) {
        $this->error("Lietotājs $epasts nav atrasts.");

        return 1;
    }

    $lietotajs->forceFill(['premium' => ! $this->option('nonemt')])->save();
    $this->info($epasts.': premium = '.($lietotajs->premium ? 'jā' : 'nē'));
})->purpose('Iedot vai noņemt lietotājam premium');
