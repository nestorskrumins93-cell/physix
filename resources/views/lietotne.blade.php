<!DOCTYPE html>
<html lang="lv" data-theme="dark">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="csrf-token" content="{{ csrf_token() }}">
  <title>FizikaLV – fizikas mācību platforma</title>
  <meta name="description" content="Interaktīva fizikas mācību platforma skolēniem: teorija, simulācijas, kalkulators, testi un skolotājs.">
  <link rel="icon" type="image/svg+xml" href="{{ asset('logo.svg') }}">
  <meta name="theme-color" content="#000000">
  <link rel="stylesheet" href="{{ asset('css/style.css') }}">
</head>
<body>
  <div class="bg-orbs" aria-hidden="true"><i></i><i></i><i></i></div>

  <div class="topbar">
    <button id="menu-btn" class="icon-btn" aria-label="Izvēlne">☰</button>
    <a class="brand-mini" href="#/sakums" style="text-decoration:none;color:inherit"><img src="{{ asset('logo.svg') }}" alt="">FizikaLV</a>
    <span class="xp-mini" id="xp-mini"></span>
  </div>

  <div class="app">
    <aside class="sidebar" id="sidebar">
      <a class="brand" href="#/sakums">
        <img src="{{ asset('logo.svg') }}" alt="" width="32">
        <span><b>Fizika</b>LV<small>mācies · eksperimentē</small></span>
      </a>
      <nav id="nav">
        <a href="#/temas" data-route="temas"><i>📚</i>Mācību tēmas</a>
        <a href="#/simulacijas" data-route="simulacijas"><i>🧪</i>Simulācijas</a>
        <a href="#/uzdevumi" data-route="uzdevumi"><i>📝</i>Uzdevumi un testi</a>
        <a href="#/skolotajs" data-route="skolotajs"><i>🤖</i>Skolotājs</a>
        <a href="#/sasniegumi" data-route="sasniegumi"><i>🏆</i>Sasniegumi</a>
        <a href="#/konts" data-route="konts"><i>🔐</i>Konts</a>
        <a href="#/profils" data-route="profils"><i>👤</i>Mans profils</a>
      </nav>
      <div class="side-card" id="side-card"></div>
    </aside>
    <div class="scrim" id="scrim"></div>
    <main id="view" class="view"></main>
  </div>

  <div id="toasts" aria-live="polite"></div>

  {{-- servera dati: lietotājs un tēmas (slēgtiem soļiem bez satura) --}}
  <script>window.FZ_SERVERIS = @json($serveris);</script>

  {{-- secība ir svarīga: 01 pirmais, 08 pēdējais --}}
  @foreach (['01-store', '02-calc', '03-data', '04-tests', '05-sims', '06-lesson', '07-tutor', '07b-gaze', '07c-konts', '09-nodarbibas', '08-app'] as $fails)
    <script src="{{ asset("js/$fails.js") }}"></script>
  @endforeach
</body>
</html>
