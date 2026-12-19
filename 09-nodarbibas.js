/* ===== 09 nodarbības: 14 skolo.lv tēmas no temas-10.js un temas-11.js ===== */
/* Ielādē PĒC temas-*.js un 07b-gaze.js, PIRMS 08-app.js. Viena tēmas daļa = viens solis. */
(function () {
  if (typeof FZ === "undefined") { console.error("09: objekts FZ nav ielādēts — pārbaudi skriptu secību"); return; }
  const { esc } = FZ;
  const saraksts = (rindas, cls) => '<div class="' + cls + '">' + rindas.map(x => '<div class="st">' + esc(x) + "</div>").join("") + "</div>";

  /* viena daļa -> HTML. Pareizā testa atbilde datos ir pirmā, rādot sajaucam. */
  function dalaHtml(d) {
    const [pTeksts, ...pSoli] = d.piemers, [dMerkis, ...dSoli] = d.darbs || [];
    return "<h2>" + esc(d.nosaukums) + "</h2>" +
      d.teorija.map(([v, ...r]) => '<div class="card"><h3>📖 ' + esc(v) + "</h3>" + r.map(t => "<p>" + esc(t) + "</p>").join("") + "</div>").join("") +
      '<div class="card"><h3>✏️ Piemērs</h3><p><b>' + esc(pTeksts) + "</b></p>" + saraksts(pSoli, "timeline") + "</div>" +
      (d.sim ? '<div class="card"><h3>🧪 Simulācija</h3><div data-sim="' + esc(d.sim) + '"></div></div>' : "") +
      (d.darbs ? '<div class="card"><h3>🔬 Laboratorijas darbs</h3><p><b>Mērķis:</b> ' + esc(dMerkis) + "</p>" + saraksts(dSoli, "timeline") + "</div>" : "") +
      '<div class="card"><h3>📝 Uzdevums</h3><p>' + esc(d.uzdevums[0]) + '</p><button class="btn" data-atbilde>Rādīt atbildi</button><p class="muted" hidden>' + esc(d.uzdevums[1]) + "</p></div>" +
      '<div class="card"><h3>✅ Pārbaudi sevi</h3>' + d.tests.map(([j, ...v], i) =>
        "<p><b>" + (i + 1) + ". " + esc(j) + '</b></p><div class="opts">' +
        FZ.shuffle(v.map((t, k) => '<button class="opt" data-pareizi="' + (k === 0) + '">' + esc(t) + "</button>")).join("") + "</div>").join("") + "</div>";
  }

  /* klikšķi: atbilde, testa varianti, tēmas pabeigšana */
  function piesaistit(r, tema) {
    r.onclick = e => {
      const b = e.target.closest("button");
      if (!b || !r.contains(b)) return;
      if (b.hasAttribute("data-atbilde")) { b.nextElementSibling.hidden = false; b.hidden = true; return; }
      if (b.id === "beigt") { FZ.store.get().completed.push(tema.id); FZ.store.save(); FZ.store.addXP(50, "tēma pabeigta"); b.outerHTML = '<span class="tag good">✔ Tēma pabeigta</span>'; return; }
      const rinda = b.parentElement;
      if (!b.classList.contains("opt") || rinda.dataset.atbildets) return;
      rinda.dataset.atbildets = "1";
      rinda.querySelectorAll(".opt").forEach(x => { x.disabled = true; if (x.dataset.pareizi === "true") x.classList.add("right"); });
      const ok = b.dataset.pareizi === "true";
      if (!ok) b.classList.add("wrong");
      FZ.store.recordTag(tema.id, ok);
      if (ok) { FZ.store.get().solved++; FZ.store.addXP(2, "pareiza atbilde"); }
    };
  }

  function attelot(r, tema, d, pedeja) {
    r.innerHTML = dalaHtml(d) + (pedeja ? '<div class="row mt">' + (FZ.store.get().completed.includes(tema.id) ? '<span class="tag good">✔ Tēma pabeigta</span>' : '<button class="btn primary" id="beigt">✅ Pabeigt tēmu</button>') + "</div>" : "");
    piesaistit(r, tema);
    const vieta = r.querySelector("[data-sim]"), sim = vieta && (FZ.sims || []).find(s => s.id === vieta.dataset.sim);
    return sim ? FZ.mountSim(sim, vieta) : undefined;
  }

  [...TEMAS_10.map(t => ({ ...t, klase: "10. klase" })), ...TEMAS_11.map(t => ({ ...t, klase: "11. klase" }))].forEach(t =>
    FZ.topics.push({
      id: t.id, no: t.no, icon: t.icon, title: t.nosaukums, grade: t.klase, klase: t.klase, desc: t.apraksts,
      steps: t.dalas.map((d, i) => ({ title: d.nosaukums, render: r => attelot(r, t, d, i === t.dalas.length - 1) })),
    }));

  /* ievads un gāzes nodarbība iekļaujas klašu grupās */
  FZ.topics.forEach(t => {
    if (t.id === "ko-maca-fizika") t.klase = "Ievads";
    if (t.id === "ideala-gaze") Object.assign(t, { klase: "11. klase", no: "8.1", grade: "11. klase · papildu" });
  });
  FZ.topics.sort((a, b) => (a.klase === "Ievads" ? -1 : b.klase === "Ievads" ? 1 : parseFloat(a.no) - parseFloat(b.no)));
  FZ.comingSoon = [];
})();
