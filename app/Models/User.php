<?php

namespace App\Models;

use Database\Factories\UserFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Hidden;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;

// premium NAV fillable: to drīkst mainīt tikai serveris (komanda vai Stripe webhook)
#[Fillable(['name', 'email', 'password'])]
#[Hidden(['password', 'remember_token', 'stripe_klients'])]
class User extends Authenticatable
{
    /** @use HasFactory<UserFactory> */
    use HasFactory, Notifiable;

    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
            'premium' => 'boolean',
        ];
    }

    public function progress(): HasOne
    {
        return $this->hasOne(Progress::class);
    }
}
