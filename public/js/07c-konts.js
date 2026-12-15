/* ===== 07c-konts.js: konts (Laravel) un progresa saglabāšana mākonī ===== */
/* Jāielādē PĒC 01-store.js un PIRMS 08-app.js. Dati no servera: window.FZ_SERVERIS */
(function () {
  const { $, esc } = FZ;
  const S = window.FZ_SERVERIS || {};
  const lietotajs = S.lietotajs;
  const adrese = S.adrese || "";
  const parzimet = () => window.dispatchEvent(new HashChangeEvent("hashchange"));
  const parladet = hash => { location.hash = hash; location.reload(); };
  let ielade = false, taimeris = null;

  /* pieprasījums serverim (sesijas sīkdatne + CSRF žetons) */
  async function api(metode, cels, dati) {
    const r = await fetch(adrese + cels, {
      method: metode,
      credentials: "same-origin",
      headers: { "Content-Type": "application/json", Accept: "application/json", "X-CSRF-TOKEN": document.querySelector('meta[name="csrf-token"]').content },
      body: dati ? JSON.stringify(dati) : undefined,
    });
    const j = r.status === 204 ? {} : await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(j.message || "Kļūda (" + r.status + ")");
    return j;
  }
  FZ.api = api;

  /* apvieno viesa (a) un mākoņa (b) progresu: skaitļi — lielākais, saraksti — apvienoti, teksti — viesa, ja nav tukšs */
  function saplust(a, b) {
    if (typeof a === "number" && typeof b === "number") return Math.max(a, b);
    if (typeof a === "boolean") return a || !!b;
    if (Array.isArray(a) && Array.isArray(b)) return [...new Map([...a, ...b].map(x => [JSON.stringify(x), x])).values()];
    if (a && b && typeof a === "object" && typeof b === "object" && !Array.isArray(a) && !Array.isArray(b)) {
      const r = { ...b }; for (const k in a) r[k] = k in b ? saplust(a[k], b[k]) : a[k]; return r;
    }
    return a === "" || a == null ? b : a;
  }

  async function sutit() {
    if (!lietotajs) return;
    try { await api("PUT", "/api/progress", { dati: FZ.store.get() }); } catch (e) { FZ.toast("Neizdevās saglabāt mākonī"); }
  }

  /* pēc lapas ielādes: ielādē mākoņa progresu, apvieno ar vietējo un saglabā */
  async function sinhronizet() {
    try {
      const { dati } = await api("GET", "/api/progress");
      const s = FZ.store.get();
      Object.assign(s, saplust(s, dati || {}));
      s.visited = s.visited.slice(0, 5);
      ielade = true;
      FZ.store.save();
      parzimet();
    } catch (e) { FZ.toast("Neizdevās ielādēt progresu"); }
  }

  /* katra saglabāšana (01-store.js) nosūta progresu mākonī ar 2 sekunžu aizkavi */
  FZ.onSave = () => {
    if (!lietotajs || !ielade) return;
    clearTimeout(taimeris); taimeris = setTimeout(sutit, 2000);
  };

  if (lietotajs) setTimeout(sinhronizet, 0);
  if (S.zinojums) setTimeout(() => FZ.toast(S.zinojums), 0);

  FZ.views.konts = function (root) {
    const galva = '<div class="page-head"><h1>🔐 Konts</h1></div>';

    if (lietotajs) {
      root.innerHTML = galva + '<div class="card"><p>Pieteicies kā <b>' + esc(lietotajs.epasts) + "</b>" + (lietotajs.premium ? " · ⭐ Pro" : "") +
        '</p><p class="muted">Progress tiek saglabāts mākonī un ir pieejams visās ierīcēs.</p><button class="btn" id="iz">Izrakstīties</button></div>';
      $("#iz", root).onclick = async () => {
        clearTimeout(taimeris); await sutit();
        try { await api("POST", "/izrakstities"); } catch (e) {}
        FZ.store.reset(); parladet("#/sakums");
      };
      return;
    }

    root.innerHTML = galva + '<div class="card"><p class="muted">Piesakies, lai progress būtu pieejams visās ierīcēs.</p>' +
      '<label class="f">E-pasts<input type="email" id="ep" autocomplete="email"></label>' +
      '<label class="f">Parole<input type="password" id="pa" autocomplete="current-password"></label>' +
      '<div class="row mt"><button class="btn primary" id="pi">Pieteikties</button><button class="btn" id="re">Reģistrēties</button><button class="btn" id="ai">Aizmirsu paroli</button></div>' +
      '<div id="zin" class="mt"></div><p class="mt"><a href="#/sakums">Turpināt kā viesis →</a></p></div>';

    const dati = () => ({ email: $("#ep", root).value.trim(), password: $("#pa", root).value });
    const darit = (id, f) => ($(id, root).onclick = async () => {
      $("#zin", root).innerHTML = '<span class="muted">Brīdi…</span>';
      try { $("#zin", root).innerHTML = '<span class="ok">' + esc(await f()) + "</span>"; }
      catch (e) { $("#zin", root).innerHTML = '<span class="no">' + esc(e.message) + "</span>"; }
    });

    darit("#pi", async () => { await api("POST", "/pieteikties", dati()); parladet("#/sakums"); return ""; });
    darit("#re", async () => { await api("POST", "/registreties", dati()); parladet("#/sakums"); return "Konts izveidots!"; });
    darit("#ai", async () => (await api("POST", "/parole/aizmirsu", { email: dati().email })).zinojums);
  };
})();
