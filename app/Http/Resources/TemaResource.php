<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/** @mixin \App\Models\Tema */
class TemaResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'slug' => $this->slug,
            'nosaukums' => $this->nosaukums,
            'ikona' => $this->ikona,
            'apaksvirsraksts' => $this->apaksvirsraksts,
            'apraksts' => $this->apraksts,
            'kartiba' => $this->kartiba,
            'soli' => SolisResource::collection($this->whenLoaded('soli')),
        ];
    }
}
