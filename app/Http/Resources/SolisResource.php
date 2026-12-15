<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Facades\Gate;

/** @mixin \App\Models\Solis */
class SolisResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        $atverts = Gate::allows('skatit', $this->resource);

        return [
            'numurs' => $this->numurs,
            'nosaukums' => $this->nosaukums,
            'bezmaksas' => $this->bezmaksas,
            'slegts' => ! $atverts,
            // slēgtam solim saturs vispār netiek nosūtīts uz pārlūku
            'saturs' => $this->when($atverts, $this->saturs),
        ];
    }
}
