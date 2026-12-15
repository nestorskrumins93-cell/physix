<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

#[Fillable(['slug', 'nosaukums', 'ikona', 'apaksvirsraksts', 'apraksts', 'kartiba'])]
class Tema extends Model
{
    protected $table = 'temas';

    public function soli(): HasMany
    {
        return $this->hasMany(Solis::class)->orderBy('numurs');
    }

    public function getRouteKeyName(): string
    {
        return 'slug';
    }
}
