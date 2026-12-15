/* ===== 09 fizikas nodarbības: tēmas no servera (FZ_SERVERIS.temas) ===== */
/* Ielādē PIRMS 08-app.js. Katra nodarbības daļa ir viens solis. */
(function () {
  if (typeof FZ === "undefined") { console.error("09: objekts FZ nav ielādēts — pārbaudi skriptu secību"); return; }
  const { esc } = FZ;

  /* tēmas atnāk no servera (Laravel); slēgtiem soļiem saturs netiek atsūtīts */
  const TEMAS = (window.FZ_SERVERIS && FZ_SERVERIS.temas) || [];

  /* "Abonē, lai atvērtu" ekrāns slēgtam solim */
  const slegtsHtml = nosaukums => '<div class="card center"><div class="icon-lg">🔒</div><h3>' + esc(nosaukums) +
    '</h3><p class="muted">Šis solis ir pieejams ar abonementu.</p>' +
    (FZ_SERVERIS.lietotajs ? "" : '<a class="btn primary" href="#/konts">Pieteikties</a>') + "</div>";

  /* viena nodarbības daļa -> HTML: slaidi, uzdevums ar atbildi un testa jautājumi */
  function dalaHtml(nosaukums, d) {
    const slaidi = d.slaidi.map(s => '<div class="card"><h3>' + esc(s.virsraksts) + "</h3>" + s.teksts.map(t => "<p>" + esc(t) + "</p>").join("") + "</div>").join("");
    const testi = d.tests.map((q, i) =>
      "<h3>" + (i + 1) + ". " + esc(q.j) + "</h3>" +
      '<div class="opts">' + q.variants.map((v, k) => '<button class="opt" data-pareizi="' + (k === q.pareizs) + '">' + esc(v) + "</button>").join("") + "</div>").join("");
    return "<h2>" + esc(nosaukums) + "</h2>" + slaidi +
      '<div class="card"><h3>Uzdevums</h3><p>' + esc(d.uzdevums.teksts) + "</p>" +
      '<button class="btn" data-atbilde>Rādīt atbildi</button><p class="muted" hidden>' + esc(d.uzdevums.atbilde) + "</p></div>" +
      '<div class="card"><h2>Pārbaudi sevi</h2>' + testi + "</div>";
  }

  /* klikšķi: rāda atbildi vai atzīmē testa variantu (katru jautājumu var atbildēt vienu reizi) */
  function piesaistit(r) {
    r.onclick = e => {
      const b = e.target.closest("button");
      if (!b || !r.contains(b)) return;
      if (b.hasAttribute("data-atbilde")) { b.nextElementSibling.hidden = false; b.hidden = true; return; }
      if (!b.classList.contains("opt")) return;
      const rinda = b.parentElement;
      if (rinda.dataset.atbildets) return;
      rinda.dataset.atbildets = "1";
      rinda.querySelectorAll(".opt").forEach(x => { x.disabled = true; if (x.dataset.pareizi === "true") x.classList.add("right"); });
      if (b.dataset.pareizi !== "true") b.classList.add("wrong");
    };
  }

  /* tēmas kļūst par mācību tēmām: viena nodarbības daļa = viens solis */
  TEMAS.forEach(m => {
    FZ.topics.push({
      id: m.slug, no: m.kartiba, icon: m.ikona, title: m.nosaukums, grade: m.apaksvirsraksts, desc: m.apraksts,
      steps: m.soli.map(d => ({
        title: (d.slegts ? "🔒 " : "") + d.nosaukums,
        render: r => { if (d.slegts) { r.innerHTML = slegtsHtml(d.nosaukums); return; } r.innerHTML = dalaHtml(d.nosaukums, d.saturs); piesaistit(r); },
      })),
    });
  });

  /* šīs tēmas tagad ir pieejamas, tāpēc tās vairs nerādām sarakstā "Drīzumā" */
  const PIEEJAMAS = ["Mehānika", "Kinemātika", "Dinamika", "Spēki un Ņūtona likumi", "Darbs, enerģija un jauda", "Siltumfizika", "Elektrība un magnētisms", "Optika", "Svārstības un viļņi"];
  if (FZ.comingSoon) FZ.comingSoon = FZ.comingSoon.filter(x => !PIEEJAMAS.includes(x));
})();
