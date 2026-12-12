/* ===== 07c-konts.js: konts (Supabase) un progresa saglabāšana mākonī ===== */
/* Jāielādē PĒC Supabase bibliotēkas un PIRMS 08-app.js.
   Šī (publiskā) atslēga drīkst būt lapā. Service atslēgu šeit NEKAD neliec. */
(function () {
  const ADRESE = "https://banicoctqitrflusyshm.supabase.co";
  const ATSLEGA = "sb_publishable_gcuurQACvO8-8QxAAv6YAg_79NTMevD";
  const { $, esc } = FZ;
  const parzimet = () => window.dispatchEvent(new HashChangeEvent("hashchange"));

  if (!window.supabase) {
    FZ.views.konts = root => { root.innerHTML = '<div class="card"><p>Konts nav pieejams bez interneta.</p></div>'; };
    return;
  }
  const sb = window.supabaseKlients = window.supabase.createClient(ADRESE, ATSLEGA, { auth: { flowType: "pkce" } });
  /* atceramies, ka tika prasīta paroles atjaunošana (saite der 1 stundu, tajā pašā pārlūkā) */
  const AT = "fizikalv:atjaunot";
  const atjaunosana = () => { try { return Date.now() - Number(localStorage.getItem(AT)) < 36e5; } catch (e) { return false; } };
  let lietotajs = null, ielade = false, taimeris = null, jaunaParole = false;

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
    const { error } = await sb.from("progress").upsert({ lietotajs_id: lietotajs.id, dati: FZ.store.get(), atjaunots: new Date().toISOString() });
    if (error) FZ.toast("Neizdevās saglabāt mākonī");
  }

  /* pēc pieteikšanās: ielādē mākoņa progresu, apvieno ar vietējo un saglabā */
  async function sinhronizet() {
    const { data, error } = await sb.from("progress").select("dati").eq("lietotajs_id", lietotajs.id).maybeSingle();
    if (error) return FZ.toast("Neizdevās ielādēt progresu");
    const s = FZ.store.get();
    Object.assign(s, saplust(s, data ? data.dati : {}));
    s.visited = s.visited.slice(0, 5);
    ielade = true;
    FZ.store.save();
    parzimet();
  }

  /* katra saglabāšana (01-store.js) nosūta progresu mākonī ar 2 sekunžu aizkavi */
  FZ.onSave = () => {
    if (!lietotajs || !ielade) return;
    clearTimeout(taimeris); taimeris = setTimeout(sutit, 2000);
  };

  sb.auth.onAuthStateChange((ev, ses) => {
    lietotajs = ses ? ses.user : null;
    if (ev === "PASSWORD_RECOVERY" || (ev === "SIGNED_IN" && atjaunosana())) { jaunaParole = true; location.hash = "#/konts"; setTimeout(parzimet, 0); }
    if (lietotajs && !ielade && (ev === "SIGNED_IN" || ev === "INITIAL_SESSION")) setTimeout(sinhronizet, 0);
  });

  FZ.views.konts = function (root) {
    const galva = n => '<div class="page-head"><h1>🔐 ' + n + "</h1></div>";

    if (jaunaParole) {
      root.innerHTML = galva("Jauna parole") + '<div class="card"><label class="f">Jaunā parole<input type="password" id="jp" autocomplete="new-password"></label><button class="btn primary mt" id="sg">Saglabāt</button><div id="zin" class="mt"></div></div>';
      $("#sg", root).onclick = async () => {
        const { error } = await sb.auth.updateUser({ password: $("#jp", root).value });
        if (error) return ($("#zin", root).innerHTML = '<span class="no">' + esc(error.message) + "</span>");
        jaunaParole = false; try { localStorage.removeItem(AT); } catch (e) {}
        FZ.toast("Parole nomainīta"); parzimet();
      };
      return;
    }

    if (lietotajs) {
      root.innerHTML = galva("Konts") + '<div class="card"><p>Pieteicies kā <b>' + esc(lietotajs.email) + '</b></p><p class="muted">Progress tiek saglabāts mākonī un ir pieejams visās ierīcēs.</p><button class="btn" id="iz">Izrakstīties</button></div>';
      $("#iz", root).onclick = async () => {
        clearTimeout(taimeris); await sutit(); await sb.auth.signOut();
        FZ.store.reset(); location.hash = "#/sakums"; location.reload();
      };
      return;
    }

    root.innerHTML = galva("Konts") + '<div class="card"><p class="muted">Piesakies, lai progress būtu pieejams visās ierīcēs.</p>' +
      '<label class="f">E-pasts<input type="email" id="ep" autocomplete="email"></label>' +
      '<label class="f">Parole<input type="password" id="pa" autocomplete="current-password"></label>' +
      '<div class="row mt"><button class="btn primary" id="pi">Pieteikties</button><button class="btn" id="re">Reģistrēties</button><button class="btn" id="ai">Aizmirsu paroli</button></div>' +
      '<div id="zin" class="mt"></div><p class="mt"><a href="#/sakums">Turpināt kā viesis</a></p></div>';

    const dati = () => ({ email: $("#ep", root).value.trim(), password: $("#pa", root).value });
    const atpakal = location.origin + location.pathname;
    const darit = (id, f) => ($(id, root).onclick = async () => {
      $("#zin", root).innerHTML = '<span class="muted">Brīdi…</span>';
      const { error, zinojums } = await f();
      $("#zin", root).innerHTML = error ? '<span class="no">' + esc(error.message) + "</span>" : '<span class="ok">' + zinojums + "</span>";
    });

    darit("#pi", async () => {
      try { localStorage.removeItem(AT); } catch (e) {}
      const r = await sb.auth.signInWithPassword(dati());
      if (!r.error) location.hash = "#/sakums";
      return { error: r.error, zinojums: "" };
    });
    darit("#re", async () => {
      const r = await sb.auth.signUp({ ...dati(), options: { emailRedirectTo: atpakal } });
      return { error: r.error, zinojums: r.data && r.data.session ? "Konts izveidots!" : "Pārbaudi e-pastu un apstiprini reģistrāciju." };
    });
    darit("#ai", async () => {
      try { localStorage.setItem(AT, Date.now()); } catch (e) {}
      const r = await sb.auth.resetPasswordForEmail(dati().email, { redirectTo: atpakal });
      return { error: r.error, zinojums: "Ja šāds konts pastāv, uz e-pastu atnāks saite paroles maiņai." };
    });
  };
})();
