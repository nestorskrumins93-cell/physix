<?php

use App\Http\Controllers\Auth\ParoleController;
use App\Http\Controllers\Auth\RegistracijaController;
use App\Http\Controllers\Auth\SesijaController;
use App\Http\Controllers\LietotneController;
use App\Http\Controllers\ProgressController;
use Illuminate\Support\Facades\Route;

// lietotne (pārējā maršrutēšana notiek pārlūkā: #/temas, #/konts ...)
Route::get('/', LietotneController::class)->name('sakums');

// konts: ierobežots skaits mēģinājumu minūtē
Route::middleware('throttle:10,1')->group(function () {
    Route::post('/pieteikties', [SesijaController::class, 'store']);
    Route::post('/registreties', RegistracijaController::class);
    Route::post('/parole/aizmirsu', [ParoleController::class, 'sutitSaiti']);
    Route::post('/parole/atjaunot', [ParoleController::class, 'atjaunot'])->name('password.update');
});
Route::get('/parole/atjaunot/{token}', [ParoleController::class, 'forma'])->name('password.reset');

// tikai pieteiktiem lietotājiem
Route::middleware('auth')->group(function () {
    Route::post('/izrakstities', [SesijaController::class, 'destroy']);
    Route::get('/api/progress', [ProgressController::class, 'show']);
    Route::put('/api/progress', [ProgressController::class, 'update']);
});
