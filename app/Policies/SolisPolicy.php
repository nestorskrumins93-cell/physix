<?php

namespace App\Policies;

use App\Models\Solis;
use App\Models\User;

// maksas siena: vienīgā vieta, kas izlemj, kurš redz soļa saturu
class SolisPolicy
{
    public function skatit(?User $user, Solis $solis): bool
    {
        return $solis->bezmaksas || (bool) $user?->premium;
    }
}
