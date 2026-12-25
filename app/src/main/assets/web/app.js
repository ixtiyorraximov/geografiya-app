(function () {
  "use strict";
  var app = document.getElementById("app");
  var titleEl = document.getElementById("title");
  var backBtn = document.getElementById("back");
  var badge = document.getElementById("score-badge");

  // ---------- Saqlash (localStorage) ----------
  function load(key, def) {
    try { var v = localStorage.getItem(key); return v ? JSON.parse(v) : def; } catch (e) { return def; }
  }
  function save(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) { /* saqlash ishlamasa ham ilova ishlaydi */ }
  }
  function getResults() { return load("geo_results", {}); }   // {topicId: {best: 0-100, tries: n}}
  function getHw() { return load("geo_hw", {}); }             // {topicId: {idx: {done, text}}}

  // ---------- Yordamchi ----------
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function allTopics(c) {
    var out = [];
    c.groups.forEach(function (g) { g.topics.forEach(function (t) { out.push(t); }); });
    return out;
  }
  function findTopic(id) {
    for (var i = 0; i < COURSES.length; i++) {
      var list = allTopics(COURSES[i]);
      for (var j = 0; j < list.length; j++) {
        if (list[j].id === id) return { course: COURSES[i], topic: list[j] };
      }
    }
    return null;
  }
  function findCourse(id) {
    for (var i = 0; i < COURSES.length; i++) if (COURSES[i].id === id) return COURSES[i];
    return null;
  }
  function setHeader(title, showBack) {
    titleEl.textContent = title;
    backBtn.hidden = !showBack;
  }
  function topicDone(id) {
    var r = getResults()[id];
    return !!(r && r.best >= 60);
  }
  function hwDoneCount(id, total) {
    var h = getHw()[id] || {}, n = 0;
    for (var i = 0; i < total; i++) if (h[i] && h[i].done) n++;
    return n;
  }

  // ---------- Sahifalar ----------
  function viewHome() {
    setHeader("Geografiya", false);
    var html = '<div class="hero"><img src="icon.png" alt="" width="112" height="112">' +
      '<h2>Xush kelibsiz!</h2><p>Mavzuni tanlang: tushuntirish, online test va uy vazifasi.</p></div>';
    COURSES.forEach(function (c) {
      var list = allTopics(c);
      var done = list.filter(function (t) { return topicDone(t.id); }).length;
      html += '<button class="card" data-go="#/course/' + c.id + '">' +
        '<div class="row"><h2>' + esc(c.title) + ": " + esc(c.subtitle) + '</h2></div>' +
        '<p>' + list.length + ' ta mavzu · test o‘tilgan: ' + done + '/' + list.length + '</p></button>';
    });
    html += '<button class="card" data-go="#/about"><div class="row"><h2>Dasturchilar haqida</h2><span class="pill">Aloqa</span></div>' +
      '<p>Muallif haqida ma’lumot va bog‘lanish</p></button>';
    app.innerHTML = html;
    updateBadge();
  }

  function viewCourse(id) {
    var c = findCourse(id);
    if (!c) return viewHome();
    setHeader(c.title + ": " + c.subtitle, true);
    var html = "";
    c.groups.forEach(function (g) {
      html += '<h3 class="sec">' + esc(g.title) + "</h3>";
      g.topics.forEach(function (t, i) {
        var r = getResults()[t.id];
        var pill = topicDone(t.id) ? '<span class="pill done">Test o‘tildi</span>' :
          (r ? '<span class="pill">' + r.best + "%</span>" : '<span class="pill">Yangi</span>');
        html += '<button class="card" data-go="#/topic/' + t.id + '">' +
          '<div class="row"><h2>' + esc(t.title) + '</h2>' + pill + '</div>' +
          '<p>Tushuntirish · ' + t.quiz.length + ' ta test · ' + t.homework.length + ' ta uy vazifasi</p></button>';
      });
    });
    app.innerHTML = html;
    updateBadge();
  }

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

  function viewTopic(id, tab) {
    var f = findTopic(id);
    if (!f) return viewHome();
    var t = f.topic;
    setHeader(t.title, true);
    tab = tab || "lesson";
    var tabs = '<div class="tabs">' +
      tabBtn("lesson", "Tushuntirish", tab, id) +
      tabBtn("test", "Online test", tab, id) +
      tabBtn("hw", "Uy vazifasi", tab, id) + "</div>";
    var body = "";
    if (tab === "lesson") body = renderLesson(t, f.course);
    else if (tab === "test") body = renderTestIntro(t);
    else body = renderHomework(t);
    app.innerHTML = tabs + body;
    window.scrollTo(0, 0);
    updateBadge();
  }
  function tabBtn(key, label, current, id) {
    return '<button class="' + (key === current ? "on" : "") + '" data-go="#/topic/' + id + "/" + key + '">' + label + "</button>";
  }

  function renderLesson(t, course) {
    var html = '<div class="lesson">';
    t.sections.forEach(function (s) {
      html += '<h3 class="sec">' + esc(s.h) + "</h3>";
      s.p.forEach(function (p) { html += "<p>" + esc(p) + "</p>"; });
    });
    html += '<div class="keybox"><b>Eslab qoling:</b> ' + esc(t.sections[0].p[0]) + "</div>";
    html += "</div>";
    html += '<div style="margin-top:16px"><button class="btn" data-go="#/topic/' + t.id + '/test">Testga o‘tish</button></div>';
    return html;
  }

  // ---------- Test ----------
  var quizState = null;

  function renderTestIntro(t) {
    var r = getResults()[t.id];
    var info = r ? '<p class="muted">Eng yaxshi natija: ' + r.best + "% · urinishlar: " + r.tries + "</p>" : "";
    return '<div class="result"><div class="big">' + t.quiz.length + '</div><p>ta savol. O‘tish uchun 60% va undan yuqori ball kerak.</p>' + info + "</div>" +
      '<button class="btn" data-action="start-quiz" data-topic="' + t.id + '">Testni boshlash</button>';
  }

  function startQuiz(id) {
    var f = findTopic(id);
    if (!f) return;
    quizState = { id: id, i: 0, answers: [], total: f.topic.quiz.length, questions: f.topic.quiz };
    renderQuestion();
  }

  function renderQuestion() {
    var s = quizState, q = s.questions[s.i], pct = Math.round((s.i / s.total) * 100);
    var html = '<div class="progress"><div style="width:' + pct + '%"></div></div>';
    html += '<div class="q"><div class="n">Savol ' + (s.i + 1) + " / " + s.total + '</div><div class="t">' + esc(q.q) + "</div>";
    q.options.forEach(function (o, k) {
      html += '<button class="opt" data-action="answer" data-k="' + k + '">' + esc(o) + "</button>";
    });
    html += '<div id="exp"></div></div>';
    html += '<button class="btn" id="next" data-action="next" disabled>' + (s.i + 1 === s.total ? "Natijani ko‘rish" : "Keyingi savol") + "</button>";
    app.innerHTML = html;
  }

  function answer(k) {
    var s = quizState, q = s.questions[s.i];
    if (s.answers[s.i] !== undefined) return;
    s.answers[s.i] = k;
    var btns = app.querySelectorAll(".opt");
    btns.forEach(function (b, idx) {
      b.disabled = true;
      if (idx === q.answer) b.classList.add("right");
      if (idx === k && k !== q.answer) b.classList.add("wrong");
    });
    document.getElementById("exp").innerHTML = '<div class="exp">' + (k === q.answer ? "To‘g‘ri! " : "Noto‘g‘ri. ") + esc(q.explain) + "</div>";
    document.getElementById("next").disabled = false;
  }

  function next() {
    var s = quizState;
    if (s.i + 1 < s.total) { s.i++; renderQuestion(); }
    else finishQuiz();
  }

  function finishQuiz() {
    var s = quizState, correct = 0;
    s.questions.forEach(function (q, i) { if (s.answers[i] === q.answer) correct++; });
    var pct = Math.round((correct / s.total) * 100);
    var all = getResults(), prev = all[s.id] || { best: 0, tries: 0 };
    all[s.id] = { best: Math.max(prev.best, pct), tries: prev.tries + 1 };
    save("geo_results", all);
    var passed = pct >= 60;
    app.innerHTML = '<div class="result"><div class="big">' + pct + '%</div><p>' + correct + " / " + s.total + " to‘g‘ri javob</p>" +
      '<p class="' + (passed ? "" : "") + '">' + (passed ? "Ajoyib, mavzu o‘zlashtirildi!" : "Yana bir bor mavzuni o‘qib, testni qayta ishlang.") + "</p></div>" +
      '<button class="btn" data-action="start-quiz" data-topic="' + s.id + '">Testni qayta ishlash</button>' +
      '<div style="height:8px"></div><button class="btn ghost" data-go="#/topic/' + s.id + '/hw">Uy vazifasiga o‘tish</button>';
    updateBadge();
  }

  // ---------- Uy vazifasi ----------
  function renderHomework(t) {
    var h = getHw()[t.id] || {};
    var html = '<p class="muted">Har bir vazifani bajargach, belgilang. Javobingizni yozib qo‘yishingiz mumkin (qurilmada saqlanadi).</p>';
    t.homework.forEach(function (hw, i) {
      var st = h[i] || {};
      html += '<div class="hw"><label><input type="checkbox" data-action="hw-done" data-topic="' + t.id + '" data-i="' + i + '"' +
        (st.done ? " checked" : "") + "> " + (i + 1) + ". " + esc(hw.task) + "</label>" +
        '<textarea data-action="hw-text" data-topic="' + t.id + '" data-i="' + i + '" placeholder="Javobingiz...">' + esc(st.text || "") + "</textarea>" +
        '<div class="saved" id="sv-' + t.id + "-" + i + '"></div></div>';
    });
    return html;
  }

  function setHw(topic, i, patch) {
    var all = getHw();
    all[topic] = all[topic] || {};
    all[topic][i] = Object.assign({}, all[topic][i] || {}, patch);
    save("geo_hw", all);
    updateBadge();
  }

  // ---------- Yuqoridagi nishon ----------
  function updateBadge() {
    var total = 0, done = 0;
    COURSES.forEach(function (c) { allTopics(c).forEach(function (t) { total++; if (topicDone(t.id)) done++; }); });
    badge.textContent = done + "/" + total + " test";
  }

  // ---------- Marshrutlash ----------
  function route() {
    var h = location.hash || "#/";
    var parts = h.replace(/^#\/?/, "").split("/");
    quizState = (parts[0] === "topic" && parts[2] === "test") ? quizState : null;
    if (parts[0] === "about") return viewAbout();
    if (parts[0] === "course" && parts[1]) return viewCourse(parts[1]);
    if (parts[0] === "topic" && parts[1]) {
      var tab = parts[2] || "lesson";
      if (tab === "test" && quizState && quizState.id === parts[1] && quizState.i < quizState.total) return renderQuestion();
      return viewTopic(parts[1], tab);
    }
    viewHome();
  }

  // ---------- Hodisalar (delegatsiya) ----------
  document.addEventListener("click", function (e) {
    var el = e.target.closest("[data-go],[data-action]");
    if (!el) return;
    if (el.dataset.go) {
      if (el.dataset.go === location.hash) route(); else location.hash = el.dataset.go;
      return;
    }
    var act = el.dataset.action;
    if (act === "start-quiz") startQuiz(el.dataset.topic);
    else if (act === "answer") answer(parseInt(el.dataset.k, 10));
    else if (act === "next") next();
  });

  document.addEventListener("change", function (e) {
    var el = e.target;
    if (el.dataset.action === "hw-done") setHw(el.dataset.topic, +el.dataset.i, { done: el.checked });
  });

  var saveTimers = {};
  document.addEventListener("input", function (e) {
    var el = e.target;
    if (el.dataset.action !== "hw-text") return;
    var key = el.dataset.topic + "-" + el.dataset.i;
    clearTimeout(saveTimers[key]);
    saveTimers[key] = setTimeout(function () {
      setHw(el.dataset.topic, +el.dataset.i, { text: el.value });
      var sv = document.getElementById("sv-" + key);
      if (sv) sv.textContent = "Saqlandi";
    }, 400);
  });

  backBtn.addEventListener("click", function () {
    var parts = (location.hash || "#/").replace(/^#\/?/, "").split("/");
    if (parts[0] === "topic") location.hash = "#/course/" + (findTopic(parts[1]) || { course: { id: "g8" } }).course.id;
    else location.hash = "#/";
  });

  window.addEventListener("hashchange", route);
  route();
})();
