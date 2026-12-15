<?php

namespace App\Http\Controllers;

use App\Http\Resources\TemaResource;
use App\Models\Tema;
use Illuminate\Http\Request;
use Illuminate\View\View;

// atdod lietotnes lapu ar tēmām (tikai atļautais saturs) un lietotāja datiem
class LietotneController extends Controller
{
    public function __invoke(Request $request): View
    {
        $lietotajs = $request->user();
        $temas = Tema::with('soli')->orderBy('kartiba')->get();

        return view('lietotne', [
            'serveris' => [
                'adrese' => url('/'),
                'lietotajs' => $lietotajs ? ['epasts' => $lietotajs->email, 'premium' => $lietotajs->premium] : null,
                'temas' => TemaResource::collection($temas),
                'zinojums' => session('statuss'),
            ],
        ]);
    }
}
