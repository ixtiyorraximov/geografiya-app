(function () {
  "use strict";
  var app = document.getElementById("app");
  var titleEl = document.getElementById("title");
  var backBtn = document.getElementById("back");
  var badge = document.getElementById("score-badge");

  // ---------- Saqlash (localStorage). Kalitlar o‘zgarmaydi: eski natijalar saqlanadi ----------
  function load(key, def) { try { var v = localStorage.getItem(key); return v ? JSON.parse(v) : def; } catch (e) { return def; } }
  function save(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {} }
  function getResults() { return load("geo_results", {}); }   // {topicId: {best, tries}}
  function getHw() { return load("geo_hw", {}); }             // {topicId: {idx: {done, text, at}}}
  function getWrong() { return load("geo_wrong", {}); }       // {topicId: [questionIndex,...]}
  function getProfile() { return load("geo_profile", { name: "", grade: "8", school: "" }); }

  // ---------- Yordamchi ----------
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function allTopics(c) { var out = []; c.groups.forEach(function (g) { g.topics.forEach(function (t) { out.push(t); }); }); return out; }
  function findTopic(id) {
    for (var i = 0; i < COURSES.length; i++) {
      var list = allTopics(COURSES[i]);
      for (var j = 0; j < list.length; j++) if (list[j].id === id) return { course: COURSES[i], topic: list[j] };
    }
    return null;
  }
  function findCourse(id) { for (var i = 0; i < COURSES.length; i++) if (COURSES[i].id === id) return COURSES[i]; return null; }
  function setHeader(title, showBack) { titleEl.textContent = title; backBtn.hidden = !showBack; }
  function topicDone(id) { var r = getResults()[id]; return !!(r && r.best >= 60); }
  function allCount() { var n = 0; COURSES.forEach(function (c) { n += allTopics(c).length; }); return n; }
  function updateBadge() {
    var done = 0;
    COURSES.forEach(function (c) { allTopics(c).forEach(function (t) { if (topicDone(t.id)) done++; }); });
    badge.textContent = done + "/" + allCount() + " test";
  }
  function nowStr() { var d = new Date(); return d.toLocaleString("uz-UZ"); }

  // ---------- Bosh sahifa: qidiruv va modullar ----------
  function viewHome() {
    setHeader("O‘zbekiston geografiyasi", false);
    var p = getProfile();
    var html = '<div class="hero"><img src="icon.png" alt="" width="112" height="112">' +
      '<h2>Xush kelibsiz' + (p.name ? ", " + esc(p.name.split(" ")[0]) : "!") + '</h2>' +
      '<p>Mavzuni tanlang: tushuntirish, vizual materiallar, online test va uy vazifasi.</p></div>';
    html += '<input class="search" id="q" type="search" placeholder="Mavzu, atama yoki shahar qidirish..." data-action="search">';
    html += '<div id="sr"></div>';
    html += '<div class="modules" id="modules">' +
      moduleTile("#/course/g8", "8-sinf", "Tabiiy geografiya", "🏔️") +
      moduleTile("#/course/g9", "9-sinf", "Iqtisodiy-ijtimoiy", "🏭") +
      moduleTile("#/map", "Xarita", "Interaktiv xarita", "🗺️") +
      moduleTile("#/tools", "Amaliy mashqlar", "Hisoblash va masala", "🧮") +
      moduleTile("#/glossary", "Lug‘at", "Geografik atamalar", "📖") +
      moduleTile("#/stats", "Statistika", "Natijalar monitoringi", "📊") +
      moduleTile("#/cabinet", "Shaxsiy kabinet", "Profil va ma’lumotlar", "👤") +
      moduleTile("#/about", "Dasturchilar", "Muallif va aloqa", "✉️") +
      '</div>';
    app.innerHTML = html;
    updateBadge();
  }
  function moduleTile(href, title, sub, icon) {
    return '<button class="tile" data-go="' + href + '"><span class="ticon">' + icon + '</span><b>' + esc(title) + '</b><small>' + esc(sub) + '</small></button>';
  }
  function searchAll(q) {
    q = q.trim().toLowerCase();
    if (!q) return "";
    var out = [];
    COURSES.forEach(function (c) {
      allTopics(c).forEach(function (t) {
        var text = (t.title + " " + t.sections.map(function (s) { return s.h + " " + s.p.join(" "); }).join(" ")).toLowerCase();
        if (text.indexOf(q) !== -1) out.push({ href: "#/topic/" + t.id, title: t.title, sub: c.title + " · mavzu" });
      });
    });
    GLOSSARY.forEach(function (g) {
      if ((g.term + " " + g.def).toLowerCase().indexOf(q) !== -1) out.push({ href: "#/glossary", title: g.term, sub: "Lug‘at" });
    });
    MAP_PLACES.forEach(function (m) {
      if (m.name.toLowerCase().indexOf(q) !== -1) out.push({ href: "#/map", title: m.name, sub: "Xarita · " + m.type });
    });
    if (!out.length) return '<p class="muted">Hech narsa topilmadi.</p>';
    return out.slice(0, 30).map(function (r) {
      return '<button class="card compact" data-go="' + r.href + '"><h2>' + esc(r.title) + '</h2><p>' + esc(r.sub) + '</p></button>';
    }).join("");
  }

  // ---------- Kurs sahifasi ----------
  function viewCourse(id) {
    var c = findCourse(id);
    if (!c) return viewHome();
    setHeader(c.title + ": " + c.subtitle, true);
    var html = "";
    c.groups.forEach(function (g) {
      html += '<h3 class="sec">' + esc(g.title) + "</h3>";
      g.topics.forEach(function (t) {
        var r = getResults()[t.id];
        var wrong = (getWrong()[t.id] || []).length;
        var pill = topicDone(t.id) ? '<span class="pill done">Test o‘tildi</span>' :
          (r ? '<span class="pill">' + r.best + "%</span>" : '<span class="pill">Yangi</span>');
        html += '<button class="card" data-go="#/topic/' + t.id + '">' +
          '<div class="row"><h2>' + esc(t.title) + '</h2>' + pill + '</div>' +
          '<p>' + (VISUALS[t.id] ? "Vizual · " : "") + t.quiz.length + ' ta test · ' + t.homework.length + ' ta uy vazifasi' +
          (wrong ? ' · <span class="warn">' + wrong + ' ta xato</span>' : '') + '</p></button>';
      });
    });
    app.innerHTML = html;
    updateBadge();
  }

  // ---------- Mavzu: tushuntirish, test, uy vazifasi ----------
  function viewTopic(id, tab) {
    var f = findTopic(id);
    if (!f) return viewHome();
    var t = f.topic;
    setHeader(t.title, true);
    tab = tab || "lesson";
    var tabs = '<div class="tabs">' + tabBtn("lesson", "Tushuntirish", tab, id) + tabBtn("test", "Online test", tab, id) + tabBtn("hw", "Uy vazifasi", tab, id) + "</div>";
    var body = tab === "lesson" ? renderLesson(t) : tab === "test" ? renderTestIntro(t) : renderHomework(t);
    app.innerHTML = tabs + body;
    window.scrollTo(0, 0);
    updateBadge();
  }
  function tabBtn(key, label, current, id) {
    return '<button class="' + (key === current ? "on" : "") + '" data-go="#/topic/' + id + "/" + key + '">' + label + "</button>";
  }
  function renderLesson(t) {
    var html = '<div class="lesson">';
    t.sections.forEach(function (s) {
      html += '<h3 class="sec">' + esc(s.h) + "</h3>";
      s.p.forEach(function (p) { html += "<p>" + esc(p) + "</p>"; });
    });
    if (VISUALS[t.id]) {
      var v = VISUALS[t.id];
      html += '<h3 class="sec">Vizual jadval</h3><div class="tablewrap"><table class="vis"><caption>' + esc(v.title) + '</caption><thead><tr>' +
        v.headers.map(function (h) { return "<th>" + esc(h) + "</th>"; }).join("") + "</tr></thead><tbody>" +
        v.rows.map(function (r) { return "<tr>" + r.map(function (c) { return "<td>" + esc(c) + "</td>"; }).join("") + "</tr>"; }).join("") +
        "</tbody></table></div>";
    }
    html += '<div class="keybox"><b>Eslab qoling:</b> ' + esc(t.sections[0].p[0]) + "</div></div>";
    html += '<div style="margin-top:16px"><button class="btn" data-go="#/topic/' + t.id + '/test">Testga o‘tish</button></div>';
    return html;
  }

  // ---------- Test (asosiy va xatolar ustida ishlash) ----------
  var quizState = null;
  function renderTestIntro(t) {
    var r = getResults()[t.id];
    var wrong = getWrong()[t.id] || [];
    var info = r ? '<p class="muted">Eng yaxshi natija: ' + r.best + "% · urinishlar: " + r.tries + "</p>" : "";
    var html = '<div class="result"><div class="big">' + t.quiz.length + '</div><p>ta savol. O‘tish uchun 60% va undan yuqori ball kerak.</p>' + info + "</div>" +
      '<button class="btn" data-action="start-quiz" data-topic="' + t.id + '" data-mode="all">Testni boshlash</button>';
    if (wrong.length) {
      html += '<div style="height:10px"></div><button class="btn ghost" data-action="start-quiz" data-topic="' + t.id + '" data-mode="wrong">Xatolar ustida ishlash (' + wrong.length + ' ta)</button>';
    }
    return html;
  }
  function startQuiz(id, mode) {
    var f = findTopic(id);
    if (!f) return;
    var idx = [];
    if (mode === "wrong") idx = (getWrong()[id] || []).slice();
    else f.topic.quiz.forEach(function (q, i) { idx.push(i); });
    if (!idx.length) return;
    quizState = { id: id, mode: mode, idx: idx, i: 0, answers: [], total: idx.length, questions: f.topic.quiz };
    renderQuestion();
  }
  function renderQuestion() {
    var s = quizState, q = s.questions[s.idx[s.i]], pct = Math.round((s.i / s.total) * 100);
    var html = '<div class="progress"><div style="width:' + pct + '%"></div></div>';
    html += '<div class="q"><div class="n">' + (s.mode === "wrong" ? "Xatolar · " : "") + "Savol " + (s.i + 1) + " / " + s.total + '</div><div class="t">' + esc(q.q) + "</div>";
    q.options.forEach(function (o, k) { html += '<button class="opt" data-action="answer" data-k="' + k + '">' + esc(o) + "</button>"; });
    html += '<div id="exp"></div></div>';
    html += '<button class="btn" id="next" data-action="next" disabled>' + (s.i + 1 === s.total ? "Natijani ko‘rish" : "Keyingi savol") + "</button>";
    app.innerHTML = html;
  }
  function answer(k) {
    var s = quizState, q = s.questions[s.idx[s.i]];
    if (s.answers[s.i] !== undefined) return;
    s.answers[s.i] = k;
    app.querySelectorAll(".opt").forEach(function (b, idx) {
      b.disabled = true;
      if (idx === q.answer) b.classList.add("right");
      if (idx === k && k !== q.answer) b.classList.add("wrong");
    });
    document.getElementById("exp").innerHTML = '<div class="exp">' + (k === q.answer ? "To‘g‘ri! " : "Noto‘g‘ri. ") + esc(q.explain) + "</div>";
    document.getElementById("next").disabled = false;
  }
  function next() {
    var s = quizState;
    if (s.i + 1 < s.total) { s.i++; renderQuestion(); } else finishQuiz();
  }
  function finishQuiz() {
    var s = quizState, correct = 0, wrongNow = [];
    s.idx.forEach(function (qi, i) {
      if (s.answers[i] === s.questions[qi].answer) correct++; else wrongNow.push(qi);
    });
    var pct = Math.round((correct / s.total) * 100);
    // Natijani saqlash
    var all = getResults(), prev = all[s.id] || { best: 0, tries: 0 };
    if (s.mode === "all") all[s.id] = { best: Math.max(prev.best, pct), tries: prev.tries + 1 };
    save("geo_results", all);
    // Xatolar ro‘yxatini yangilash
    var wr = getWrong();
    var cur = wr[s.id] || [];
    if (s.mode === "all") cur = wrongNow.slice();
    else cur = cur.filter(function (qi) { return wrongNow.indexOf(qi) !== -1; });
    if (cur.length) wr[s.id] = cur; else delete wr[s.id];
    save("geo_wrong", wr);

    var passed = pct >= 60;
    app.innerHTML = '<div class="result"><div class="big">' + pct + '%</div><p>' + correct + " / " + s.total + " to‘g‘ri javob</p>" +
      '<p>' + (s.mode === "wrong"
        ? (cur.length ? cur.length + " ta xato qoldi. Yana urinib ko‘ring." : "Barcha xatolar tuzatildi!")
        : (passed ? "Ajoyib, mavzu o‘zlashtirildi!" : "Mavzuni yana bir bor o‘qib, testni qayta ishlang.")) + "</p></div>" +
      '<button class="btn" data-action="start-quiz" data-topic="' + s.id + '" data-mode="all">Testni qayta ishlash</button>' +
      (cur.length ? '<div style="height:8px"></div><button class="btn ghost" data-action="start-quiz" data-topic="' + s.id + '" data-mode="wrong">Xatolar ustida ishlash</button>' : "") +
      '<div style="height:8px"></div><button class="btn ghost" data-go="#/topic/' + s.id + '/hw">Uy vazifasiga o‘tish</button>';
    quizState = null;
    updateBadge();
  }

  // ---------- Uy vazifasi (saqlash, tahrirlash, tozalash) ----------
  function renderHomework(t) {
    var h = getHw()[t.id] || {};
    var html = '<p class="muted">Har bir vazifani bajargach belgilang. Javobingizni yozing va tahrirlang: u qurilmada avtomatik saqlanadi.</p>';
    t.homework.forEach(function (hw, i) {
      var st = h[i] || {};
      html += '<div class="hw"><label><input type="checkbox" data-action="hw-done" data-topic="' + t.id + '" data-i="' + i + '"' +
        (st.done ? " checked" : "") + "> " + (i + 1) + ". " + esc(hw.task) + "</label>" +
        '<textarea data-action="hw-text" data-topic="' + t.id + '" data-i="' + i + '" placeholder="Javobingiz...">' + esc(st.text || "") + "</textarea>" +
        '<div class="hwfoot"><span class="saved" id="sv-' + t.id + "-" + i + '">' + (st.at ? "Oxirgi saqlash: " + esc(st.at) : "") + '</span>' +
        '<button class="linkbtn" data-action="hw-clear" data-topic="' + t.id + '" data-i="' + i + '">Tozalash</button></div></div>';
    });
    return html;
  }
  function setHw(topic, i, patch) {
    var all = getHw();
    all[topic] = all[topic] || {};
    all[topic][i] = Object.assign({}, all[topic][i] || {}, patch);
    save("geo_hw", all);
  }

  // ---------- Statistika ----------
  function viewStats() {
    setHeader("Statistika", true);
    var res = getResults(), hw = getHw(), wr = getWrong();
    var totalTests = allCount(), passedN = 0, triedN = 0, scoreSum = 0, hwTotal = 0, hwDone = 0, wrongTotal = 0;
    var weak = [];
    COURSES.forEach(function (c) {
      allTopics(c).forEach(function (t) {
        hwTotal += t.homework.length;
        var h = hw[t.id] || {};
        t.homework.forEach(function (_, i) { if (h[i] && h[i].done) hwDone++; });
        wrongTotal += (wr[t.id] || []).length;
        var r = res[t.id];
        if (r) { triedN++; scoreSum += r.best; if (r.best >= 60) passedN++; if (r.best < 60) weak.push({ t: t, best: r.best }); }
        else weak.push({ t: t, best: -1 });
      });
    });
    var avg = triedN ? Math.round(scoreSum / triedN) : 0;
    var pctPassed = Math.round((passedN / totalTests) * 100);
    var html = '<div class="stats">' +
      statBox(passedN + "/" + totalTests, "Test o‘tildi") +
      statBox(avg + "%", "O‘rtacha natija") +
      statBox(hwDone + "/" + hwTotal, "Uy vazifasi") +
      statBox(wrongTotal, "Ochiq xatolar") +
      "</div>";
    html += '<h3 class="sec">Umumiy o‘zlashtirish</h3><div class="progress big"><div style="width:' + pctPassed + '%"></div></div><p class="muted">' + pctPassed + "% mavzu o‘tildi.</p>";
    html += '<h3 class="sec">Zaif mavzular (diqqat talab)</h3>';
    var weakShown = weak.filter(function (w) { return w.best !== -1 || true; }).sort(function (a, b) { return a.best - b.best; }).slice(0, 12);
    weakShown.forEach(function (w) {
      var label = w.best === -1 ? "Hali ishlanmagan" : w.best + "%";
      html += '<button class="card compact" data-go="#/topic/' + w.t.id + '"><div class="row"><h2>' + esc(w.t.title) + '</h2><span class="pill">' + label + '</span></div></button>';
    });
    app.innerHTML = html;
    updateBadge();
  }
  function statBox(v, l) { return '<div class="stat"><b>' + esc(v) + '</b><small>' + esc(l) + '</small></div>'; }

  // ---------- Shaxsiy kabinet ----------
  function viewCabinet() {
    setHeader("Shaxsiy kabinet", true);
    var p = getProfile();
    app.innerHTML =
      '<div class="panel"><h3 class="sec">Profil</h3>' +
      '<label class="field">Ism va familiya<input id="pf-name" value="' + esc(p.name) + '" placeholder="Masalan: Ali Valiyev"></label>' +
      '<label class="field">Sinf<select id="pf-grade"><option value="8"' + (p.grade === "8" ? " selected" : "") + '>8-sinf</option><option value="9"' + (p.grade === "9" ? " selected" : "") + '>9-sinf</option></select></label>' +
      '<label class="field">Maktab<input id="pf-school" value="' + esc(p.school) + '" placeholder="Maktab raqami"></label>' +
      '<button class="btn" data-action="save-profile">Profilni saqlash</button></div>' +
      '<div class="panel"><h3 class="sec">Ma’lumotlarni zaxiralash</h3>' +
      '<p class="muted">Natijalaringiz qurilmada saqlanadi. Ularni nusxalab saqlab qo‘yishingiz yoki boshqa qurilmaga ko‘chirishingiz mumkin.</p>' +
      '<button class="btn ghost" data-action="export-data">Ma’lumotlarni nusxalash</button>' +
      '<textarea id="pf-data" class="databox" placeholder="Bu yerga zaxira matnini qo‘ying va tiklang"></textarea>' +
      '<button class="btn" data-action="import-data">Zaxiradan tiklash</button>' +
      '<p class="muted" id="pf-msg"></p></div>';
    updateBadge();
  }
  function exportData() {
    var data = { v: 1, geo_results: getResults(), geo_hw: getHw(), geo_wrong: getWrong(), geo_profile: getProfile() };
    var box = document.getElementById("pf-data");
    box.value = JSON.stringify(data);
    box.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) {}
    setMsg(ok ? "Zaxira nusxalandi. Uni xavfsiz joyda saqlang." : "Matn tayyor: qo‘lda nusxalab oling.");
  }
  function importData() {
    var txt = document.getElementById("pf-data").value.trim();
    try {
      var d = JSON.parse(txt);
      if (!d || d.v !== 1) throw new Error("format");
      if (d.geo_results) save("geo_results", d.geo_results);
      if (d.geo_hw) save("geo_hw", d.geo_hw);
      if (d.geo_wrong) save("geo_wrong", d.geo_wrong);
      if (d.geo_profile) save("geo_profile", d.geo_profile);
      setMsg("Ma’lumotlar tiklandi.");
      updateBadge();
    } catch (e) { setMsg("Zaxira matni noto‘g‘ri. Uni to‘liq nusxalab qo‘ying."); }
  }
  function setMsg(m) { var el = document.getElementById("pf-msg"); if (el) el.textContent = m; }
  function saveProfile() {
    save("geo_profile", {
      name: document.getElementById("pf-name").value.trim(),
      grade: document.getElementById("pf-grade").value,
      school: document.getElementById("pf-school").value.trim()
    });
    setMsg("Profil saqlandi.");
  }

  // ---------- Lug‘at ----------
  function viewGlossary(q) {
    setHeader("Geografik atamalar", true);
    var items = GLOSSARY.slice().sort(function (a, b) { return a.term.localeCompare(b.term); });
    var html = '<input class="search" type="search" placeholder="Atama qidirish..." data-action="gloss-search" value="' + esc(q || "") + '">';
    html += '<div id="gl">' + glossaryList(items, q || "") + "</div>";
    app.innerHTML = html;
    updateBadge();
  }
  function glossaryList(items, q) {
    q = (q || "").trim().toLowerCase();
    var list = items.filter(function (g) { return !q || (g.term + " " + g.def).toLowerCase().indexOf(q) !== -1; });
    if (!list.length) return '<p class="muted">Topilmadi.</p>';
    return list.map(function (g) {
      return '<div class="card compact"><h2>' + esc(g.term) + '</h2><p>' + esc(g.def) + '</p></div>';
    }).join("");
  }

  // ---------- Interaktiv xarita (sxematik, oflayn) ----------
  var mapFilter = "hammasi";
  // Taxminiy chegara konturi (sxematik, [kenglik-emas: uzunlik, kenglik])
  var UZ_OUTLINE = [[55.9,41.2],[56.1,42.9],[58.5,43.5],[60.5,44.2],[61.6,44.8],[59.7,45.5],[58.0,45.1],[57.0,44.3],[56.2,43.2],[57.0,42.3],[59.0,41.6],[61.0,41.1],[62.4,41.0],[63.4,39.7],[64.6,38.5],[66.3,37.6],[67.5,37.2],[68.4,37.4],[68.9,37.9],[69.6,38.4],[70.3,39.2],[71.2,40.1],[72.4,40.2],[73.2,40.4],[73.0,40.9],[72.2,41.3],[71.2,41.2],[70.1,42.1],[69.0,42.4],[67.6,42.1],[66.5,41.7],[65.0,41.6],[63.8,41.6],[62.3,41.6],[60.5,41.5],[58.5,41.2],[56.9,41.1]];
  function viewMap(selId) {
    setHeader("Interaktiv xarita", true);
    var W = 600, H = 520, pad = 20;
    var lonMin = 55.5, lonMax = 74.0, latMin = 36.5, latMax = 46.5;
    function px(lon) { return pad + (lon - lonMin) / (lonMax - lonMin) * (W - 2 * pad); }
    function py(lat) { return pad + (latMax - lat) / (latMax - latMin) * (H - 2 * pad); }
    var types = ["hammasi", "shahar", "suv", "relyef"];
    var filters = types.map(function (t) {
      return '<button class="chip' + (mapFilter === t ? " on" : "") + '" data-action="map-filter" data-f="' + t + '">' + (t === "hammasi" ? "Hammasi" : t === "shahar" ? "Shaharlar" : t === "suv" ? "Suv" : "Relyef") + "</button>";
    }).join("");
    var dots = MAP_PLACES.filter(function (m) { return mapFilter === "hammasi" || m.type === mapFilter; }).map(function (m) {
      var x = px(m.lon).toFixed(1), y = py(m.lat).toFixed(1);
      var col = m.type === "shahar" ? "#B5482B" : m.type === "suv" ? "#1B7F9E" : "#C9A227";
      var sel = selId === m.id;
      return '<g class="pt" data-action="map-place" data-id="' + m.id + '"><circle cx="' + x + '" cy="' + y + '" r="' + (sel ? 9 : 6) + '" fill="' + col + '" stroke="#fff" stroke-width="2"/>' +
        '<text x="' + (+x + 9) + '" y="' + (+y + 4) + '" font-size="12" fill="#1E3A8A" font-weight="700">' + esc(m.name) + "</text></g>";
    }).join("");
    var svg = '<svg viewBox="0 0 ' + W + " " + H + '" class="mapsvg" role="img" aria-label="O‘zbekiston sxematik xaritasi">' +
      '<rect x="0" y="0" width="' + W + '" height="' + H + '" fill="#EAF6F8"/>' +
      '<path d="' + UZ_OUTLINE.map(function (pt, i) { return (i ? 'L' : 'M') + px(pt[0]).toFixed(1) + ' ' + py(pt[1]).toFixed(1); }).join(' ') + ' Z" fill="#FFFDF7" stroke="#C9A227" stroke-width="2" stroke-linejoin="round"/>' +
      '<text x="' + (W / 2) + '" y="' + (H - 8) + '" text-anchor="middle" font-size="12" fill="#5b6573">Sxematik ko‘rinish: taxminiy koordinatalar</text>' +
      dots + "</svg>";
    var sel = MAP_PLACES.filter(function (m) { return m.id === selId; })[0];
    var info = sel ? '<div class="card"><div class="row"><h2>' + esc(sel.name) + '</h2><span class="pill">' + esc(sel.type) + '</span></div><p>' + esc(sel.info) + '</p></div>' :
      '<p class="muted">Nuqtani bosing: ma’lumot chiqadi.</p>';
    app.innerHTML = '<div class="chips">' + filters + '</div><div class="mapwrap">' + svg + "</div>" + '<div id="mapinfo">' + info + "</div>";
    updateBadge();
  }

  // ---------- Amaliy mashqlar va hisoblashlar ----------
  function haversine(a, b) {
    var R = 6371, toR = Math.PI / 180;
    var dLat = (b.lat - a.lat) * toR, dLon = (b.lon - a.lon) * toR;
    var h = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(a.lat * toR) * Math.cos(b.lat * toR) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return 2 * R * Math.asin(Math.sqrt(h));
  }
  function placeOptions(sel) {
    return MAP_PLACES.map(function (m) { return '<option value="' + m.id + '"' + (m.id === sel ? " selected" : "") + ">" + esc(m.name) + "</option>"; }).join("");
  }
  function viewTools() {
    setHeader("Amaliy mashqlar", true);
    app.innerHTML =
      '<div class="panel"><h3 class="sec">1. Ikki nuqta orasidagi masofa</h3>' +
      '<label class="field">Birinchi joy<select id="t-a">' + placeOptions("toshkent") + '</select></label>' +
      '<label class="field">Ikkinchi joy<select id="t-b">' + placeOptions("nukus") + '</select></label>' +
      '<button class="btn" data-action="calc-dist">Masofani hisoblash</button><div class="out" id="o-dist"></div></div>' +

      '<div class="panel"><h3 class="sec">2. Aholi zichligi</h3>' +
      '<label class="field">Aholi soni (kishi)<input id="t-pop" type="number" min="0" placeholder="masalan 300000"></label>' +
      '<label class="field">Maydon (km²)<input id="t-area" type="number" min="0" placeholder="masalan 1500"></label>' +
      '<button class="btn" data-action="calc-density">Zichlikni hisoblash</button><div class="out" id="o-dens"></div></div>' +

      '<div class="panel"><h3 class="sec">3. Xarita masshtabi</h3>' +
      '<label class="field">Xaritadagi masofa (sm)<input id="t-cm" type="number" min="0" placeholder="masalan 4"></label>' +
      '<label class="field">Masshtab 1 : <input id="t-scale" type="number" min="1" value="1000000"></label>' +
      '<button class="btn" data-action="calc-scale">Haqiqiy masofani hisoblash</button><div class="out" id="o-scale"></div></div>' +

      '<div class="panel"><h3 class="sec">4. Vaqt mintaqasi farqi</h3>' +
      '<label class="field">Boshqa mamlakat UTC farqi (soat)<input id="t-utc" type="number" min="-12" max="14" value="0"></label>' +
      '<button class="btn" data-action="calc-time">O‘zbekiston vaqtini hisoblash</button><div class="out" id="o-time"></div></div>' +

      '<div class="panel"><h3 class="sec">5. Mashq: koordinatalar</h3>' +
      '<p class="muted">Toshkent kengligi 41.31°, Nukus kengligi 42.46°. Ular orasidagi kenglik farqi necha gradus?</p>' +
      '<label class="field">Javobingiz (gradus)<input id="t-p1" type="number" step="0.01"></label>' +
      '<button class="btn" data-action="check-p1">Tekshirish</button><div class="out" id="o-p1"></div></div>' +

      '<div class="panel"><h3 class="sec">6. Mashq: aholi zichligi</h3>' +
      '<p class="muted">Maydoni 2000 km² bo‘lgan tumanda 60 000 kishi yashaydi. Aholi zichligi necha kishi/km²?</p>' +
      '<label class="field">Javobingiz (kishi/km²)<input id="t-p2" type="number" step="0.1"></label>' +
      '<button class="btn" data-action="check-p2">Tekshirish</button><div class="out" id="o-p2"></div></div>';
    updateBadge();
  }
  function toolOut(id, ok, msg) { var el = document.getElementById(id); el.className = "out " + (ok === null ? "" : ok ? "good" : "bad"); el.textContent = msg; }
  function calc(name) {
    var g = function (id) { return document.getElementById(id); };
    if (name === "dist") {
      var a = MAP_PLACES.filter(function (m) { return m.id === g("t-a").value; })[0];
      var b = MAP_PLACES.filter(function (m) { return m.id === g("t-b").value; })[0];
      if (a.id === b.id) return toolOut("o-dist", false, "Ikki xil joyni tanlang.");
      toolOut("o-dist", null, a.name + " – " + b.name + ": taxminan " + Math.round(haversine(a, b)) + " km (to‘g‘ri chiziq bo‘yicha).");
    }
    if (name === "density") {
      var p = parseFloat(g("t-pop").value), s = parseFloat(g("t-area").value);
      if (!(p >= 0) || !(s > 0)) return toolOut("o-dens", false, "Aholi va maydonni to‘g‘ri kiriting.");
      toolOut("o-dens", null, "Aholi zichligi: " + (p / s).toFixed(1) + " kishi/km²");
    }
    if (name === "scale") {
      var cm = parseFloat(g("t-cm").value), M = parseFloat(g("t-scale").value);
      if (!(cm >= 0) || !(M > 0)) return toolOut("o-scale", false, "Qiymatlarni to‘g‘ri kiriting.");
      toolOut("o-scale", null, "Haqiqiy masofa: " + (cm * M / 100000).toFixed(1) + " km");
    }
    if (name === "time") {
      var u = parseFloat(g("t-utc").value);
      if (isNaN(u)) return toolOut("o-time", false, "UTC farqini kiriting.");
      var diff = 5 - u;
      var txt = diff === 0 ? "Vaqtlar bir xil." : (diff > 0 ? "O‘zbekiston vaqti " + diff + " soat oldinda." : "O‘zbekiston vaqti " + (-diff) + " soat orqada.");
      toolOut("o-time", null, "O‘zbekiston: UTC+5. " + txt);
    }
    if (name === "p1") {
      var v = parseFloat(g("t-p1").value);
      if (isNaN(v)) return toolOut("o-p1", false, "Javob kiriting.");
      var ok = Math.abs(v - 1.15) < 0.02;
      toolOut("o-p1", ok, ok ? "To‘g‘ri! 42.46 − 41.31 = 1.15°" : "Noto‘g‘ri. Ayirmani qayta hisoblang: 42.46 − 41.31.");
    }
    if (name === "p2") {
      var w = parseFloat(g("t-p2").value);
      if (isNaN(w)) return toolOut("o-p2", false, "Javob kiriting.");
      var ok2 = Math.abs(w - 30) < 0.1;
      toolOut("o-p2", ok2, ok2 ? "To‘g‘ri! 60 000 ÷ 2000 = 30 kishi/km²" : "Noto‘g‘ri. Formula: aholi ÷ maydon.");
    }
  }

  // ---------- Dasturchilar haqida ----------
  function viewAbout() {
    setHeader("Dasturchilar haqida", true);
    app.innerHTML =
      '<div class="about">' +
        '<img class="author" src="author.jpg" alt="Raximov Ixtiyor Baxtiyor o‘g‘li">' +
        '<h2>Raximov Ixtiyor Baxtiyor o‘g‘li</h2>' +
        '<p class="role">Namangan davlat pedagogika instituti o‘qituvchisi</p>' +
        '<div class="contact">' +
          '<a class="contact-row" href="tel:+998939126611"><span class="ci">📞</span><span><small>Telefon</small><b>+998 93 912 66 11</b></span></a>' +
          '<a class="contact-row" href="https://t.me/Raximov1xtiyor"><span class="ci">✈️</span><span><small>Telegram</small><b>@Raximov1xtiyor</b></span></a>' +
        '</div>' +
        '<p class="muted about-note">Takliflar, hamkorlik va dastur bo‘yicha fikrlar uchun Telegram orqali yozing.</p>' +
      '</div>';
    updateBadge();
  }

  // ---------- Mavzu test/hw/lesson uchun yordamchi ----------
  // ---------- Marshrutlash ----------
  function route() {
    var h = location.hash || "#/";
    var parts = h.replace(/^#\/?/, "").split("/");
    if (!(parts[0] === "topic" && parts[2] === "test")) quizState = null;
    if (parts[0] === "course" && parts[1]) return viewCourse(parts[1]);
    if (parts[0] === "topic" && parts[1]) return viewTopic(parts[1], parts[2] || "lesson");
    if (parts[0] === "about") return viewAbout();
    if (parts[0] === "glossary") return viewGlossary("");
    if (parts[0] === "map") return viewMap(parts[1] || "");
    if (parts[0] === "tools") return viewTools();
    if (parts[0] === "stats") return viewStats();
    if (parts[0] === "cabinet") return viewCabinet();
    viewHome();
  }

  // ---------- Hodisalar ----------
  document.addEventListener("click", function (e) {
    var el = e.target.closest("[data-go],[data-action]");
    if (!el) return;
    if (el.dataset.go) { if (el.dataset.go === location.hash) route(); else location.hash = el.dataset.go; return; }
    var act = el.dataset.action;
    if (act === "start-quiz") startQuiz(el.dataset.topic, el.dataset.mode || "all");
    else if (act === "answer") answer(parseInt(el.dataset.k, 10));
    else if (act === "next") next();
    else if (act === "hw-clear") {
      setHw(el.dataset.topic, +el.dataset.i, { text: "", done: false, at: "" });
      route();
    }
    else if (act === "map-place") { location.hash = "#/map/" + el.dataset.id; }
    else if (act === "map-filter") { mapFilter = el.dataset.f; viewMap(""); }
    else if (act === "calc-dist") calc("dist");
    else if (act === "calc-density") calc("density");
    else if (act === "calc-scale") calc("scale");
    else if (act === "calc-time") calc("time");
    else if (act === "check-p1") calc("p1");
    else if (act === "check-p2") calc("p2");
    else if (act === "save-profile") saveProfile();
    else if (act === "export-data") exportData();
    else if (act === "import-data") importData();
  });
  document.addEventListener("change", function (e) {
    var el = e.target;
    if (el.dataset.action === "hw-done") setHw(el.dataset.topic, +el.dataset.i, { done: el.checked, at: nowStr() });
  });
  var saveTimers = {};
  document.addEventListener("input", function (e) {
    var el = e.target;
    if (el.dataset.action === "search") { var sr = document.getElementById("sr"); if (sr) sr.innerHTML = searchAll(el.value); return; }
    if (el.dataset.action === "gloss-search") { var gl = document.getElementById("gl"); if (gl) gl.innerHTML = glossaryList(GLOSSARY.slice().sort(function (a, b) { return a.term.localeCompare(b.term); }), el.value); return; }
    if (el.dataset.action !== "hw-text") return;
    var key = el.dataset.topic + "-" + el.dataset.i;
    clearTimeout(saveTimers[key]);
    saveTimers[key] = setTimeout(function () {
      setHw(el.dataset.topic, +el.dataset.i, { text: el.value, at: nowStr() });
      var sv = document.getElementById("sv-" + key);
      if (sv) sv.textContent = "Saqlandi · " + nowStr();
    }, 400);
  });
  backBtn.addEventListener("click", function () {
    var parts = (location.hash || "#/").replace(/^#\/?/, "").split("/");
    if (parts[0] === "topic") { var f = findTopic(parts[1]); location.hash = f ? "#/course/" + f.course.id : "#/"; }
    else location.hash = "#/";
  });
  window.addEventListener("hashchange", route);
  route();
})();
