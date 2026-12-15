<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

#[Fillable(['tema_id', 'numurs', 'nosaukums', 'saturs', 'bezmaksas'])]
class Solis extends Model
{
    protected $table = 'soli';

    protected function casts(): array
    {
        return [
            'saturs' => 'array',
            'bezmaksas' => 'boolean',
        ];
    }

    public function tema(): BelongsTo
    {
        return $this->belongsTo(Tema::class);
    }
}
