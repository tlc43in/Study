(function () {
  "use strict";
  const pack = window.APP_PACK;
  const STORAGE_KEY = `studyai_pack_${pack.appId}_v1`;
  const PACK_KEY = STORAGE_KEY + "::customPack";

  /* ================= An toàn dữ liệu ================= */
  const ESC = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  function escapeHtml(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ESC[c]); }
  const isObj = (v) => v !== null && typeof v === "object" && !Array.isArray(v);

  /* Làm sạch HTML của nội dung KHÔNG tin cậy (gói JSON do người dùng sửa / nhập):
     giữ thẻ định dạng & SVG an toàn, bỏ mọi thuộc tính nguy hiểm, thoát phần còn lại. */
  const FORMAT_TAGS = ["b", "strong", "i", "em", "u", "br", "sub", "sup", "code", "small", "mark", "p", "ul", "ol", "li", "span", "div", "hr", "table", "thead", "tbody", "tr", "th", "td", "h4", "h5"];
  const SVG_TAGS = ["svg", "g", "rect", "text", "tspan", "path", "line", "polyline", "polygon", "circle", "ellipse"];
  const ALLOWED = new Set(FORMAT_TAGS.concat(SVG_TAGS));
  const SVG_SET = new Set(SVG_TAGS);
  const SVG_ATTRS = new Set(["viewbox", "width", "height", "xmlns", "x", "y", "x1", "y1", "x2", "y2", "cx", "cy", "r", "rx", "ry", "d", "points", "fill", "stroke", "stroke-width", "stroke-dasharray", "text-anchor", "dominant-baseline", "font-size", "font-weight", "font-family", "transform", "opacity"]);
  function cleanAttrs(tag, raw) {
    if (!SVG_SET.has(tag)) return "";
    let out = "";
    raw.replace(/([a-zA-Z_:][-a-zA-Z0-9_:.]*)\s*=\s*("([^"]*)"|'([^']*)'|([^\s"'>]+))/g, (m, name, _q, v1, v2, v3) => {
      const v = v1 != null ? v1 : v2 != null ? v2 : v3;
      if (SVG_ATTRS.has(name.toLowerCase()) && /^[^<>"'`]*$/.test(v) && !/javascript:|data:|url\(/i.test(v)) out += " " + name + '="' + v + '"';
      return m;
    });
    return out;
  }
  function sanitizeHtml(str) {
    if (typeof str !== "string" || !str) return str;
    const TAG = /<(\/?)([a-zA-Z][a-zA-Z0-9]*)\b([^<>]*)>/g;
    const text = (s) => s.replace(/[<>"']/g, (c) => ESC[c]);
    let out = "", last = 0, m;
    while ((m = TAG.exec(str))) {
      out += text(str.slice(last, m.index));
      const tag = m[2].toLowerCase();
      if (ALLOWED.has(tag)) out += m[1] ? "</" + tag + ">" : "<" + tag + cleanAttrs(tag, m[3]) + (/\/\s*$/.test(m[3]) && SVG_SET.has(tag) ? "/" : "") + ">";
      else out += escapeHtml(m[0]);
      last = TAG.lastIndex;
    }
    return out + text(str.slice(last));
  }
  function sanitizeDeep(v, key, depth) {
    depth = depth || 0;
    if (depth > 30) return undefined;
    if (typeof v === "string") return key && /^(id|.*Id|key|s|template|lang|accent|themeColor|evalExpr)$/.test(key) ? v.replace(/[<>"'`]/g, "") : sanitizeHtml(v);
    if (Array.isArray(v)) return v.map((x) => sanitizeDeep(x, null, depth + 1));
    if (isObj(v)) {
      const o = {};
      Object.keys(v).forEach((k) => { if (!/^(__proto__|constructor|prototype)$/.test(k)) o[k] = sanitizeDeep(v[k], k, depth + 1); });
      return o;
    }
    return v;
  }
  /* Xáo Fisher–Yates (không lệch như sort(() => Math.random() - 0.5)). */
  function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; }
    return arr;
  }

  /* ================= Kiểm tra cấu trúc gói nội dung ================= */
  function validatePack(p) {
    const fail = (msg) => { throw new Error(msg); };
    if (!isObj(p)) fail("Gói nội dung phải là một đối tượng JSON {…}.");
    if (!Array.isArray(p.subjects) || !p.subjects.length) fail('Thiếu mảng "subjects" (danh sách môn học).');
    const ids = new Set();
    p.subjects.forEach((s, si) => {
      const where = `Môn thứ ${si + 1}`;
      if (!isObj(s)) fail(where + " không phải đối tượng.");
      if (typeof s.id !== "string" || !s.id) fail(where + ': thiếu "id".');
      if (ids.has(s.id)) fail(where + ': trùng id "' + s.id + '".');
      ids.add(s.id);
      if (typeof s.name !== "string") fail(where + ': thiếu "name".');
      if (!Array.isArray(s.curriculum)) fail(where + ': "curriculum" phải là mảng chương.');
      s.curriculum.forEach((c, ci) => {
        if (!isObj(c) || !Array.isArray(c.lessons)) fail(`${where}, chương ${ci + 1}: thiếu mảng "lessons".`);
        c.lessons.forEach((l, li) => {
          const w = `${where}, chương ${ci + 1}, bài ${li + 1}`;
          if (!isObj(l) || typeof l.id !== "string" || typeof l.title !== "string") fail(w + ': thiếu "id" hoặc "title".');
          if (l.objectives != null && !Array.isArray(l.objectives)) fail(w + ': "objectives" phải là mảng.');
          if (l.coreKnowledge != null && !Array.isArray(l.coreKnowledge)) fail(w + ': "coreKnowledge" phải là mảng.');
          if (l.quickCheck != null) {
            const q = l.quickCheck;
            if (!isObj(q) || !Array.isArray(q.options) || typeof q.answerIndex !== "number" || q.answerIndex < 0 || q.answerIndex >= q.options.length) fail(w + ': "quickCheck" cần "options" và "answerIndex" hợp lệ.');
          }
        });
      });
      const checkEx = (e, i, label) => {
        const w = `${where}, ${label} ${i + 1}`;
        if (!isObj(e) || typeof e.id !== "string" || typeof e.question !== "string") fail(w + ': thiếu "id" hoặc "question".');
        if (e.options != null) {
          if (!Array.isArray(e.options) || typeof e.answer !== "number" || e.answer < 0 || e.answer >= e.options.length) fail(w + ': "answer" phải là chỉ số trong "options".');
        } else if (!e.isOpenEnded && (!Array.isArray(e.accepts) || !e.accepts.length)) fail(w + ': câu điền cần mảng "accepts".');
      };
      if (s.exercises != null && !Array.isArray(s.exercises)) fail(where + ': "exercises" phải là mảng.');
      (s.exercises || []).forEach((e, i) => checkEx(e, i, "bài tập"));
      if (s.advanced != null && !isObj(s.advanced)) fail(where + ': "advanced" phải là đối tượng.');
      ((s.advanced && s.advanced.exercises) || []).forEach((e, i) => checkEx(e, i, "bài nâng cao"));
      (s.exams || []).forEach((x, i) => {
        if (!isObj(x) || typeof x.id !== "string" || !Array.isArray(x.questions) || !(x.durationMin > 0)) fail(`${where}, đề ${i + 1}: cần "id", "questions" (mảng) và "durationMin" > 0.`);
        x.questions.forEach((q, qi) => { if (isObj(q)) checkEx(q, qi, `đề ${i + 1}, câu`); });
      });
      (s.simulations || []).forEach((m, i) => {
        if (!isObj(m) || typeof m.template !== "string" || !isObj(m.data || {})) fail(`${where}, mô phỏng ${i + 1}: cần "template" và "data".`);
      });
    });
  }
  /* Chuẩn hóa gói không tin cậy: kiểm tra → làm sạch → bổ sung trường thiếu. */
  function cleanPack(raw) {
    validatePack(raw);
    const p = sanitizeDeep(raw);
    p.appId = pack.appId;
    p.grade = p.grade || pack.grade;
    p.bookSeries = p.bookSeries || pack.bookSeries;
    p.subjects.forEach((s) => {
      s.icon = s.icon || "📘"; s.subtitle = s.subtitle || ""; s.exercises = s.exercises || []; s.exams = s.exams || []; s.simulations = s.simulations || [];
      s.curriculum.forEach((c) => {
        c.title = c.title || ""; c.week = c.week || ""; c.description = c.description || "";
        c.lessons.forEach((l) => {
          l.objectives = l.objectives || []; l.coreKnowledge = l.coreKnowledge || [];
          l.quickCheck = l.quickCheck || { question: "", options: [], answerIndex: 0, explain: "" };
        });
      });
      [...s.exercises, ...((s.advanced && s.advanced.exercises) || [])].forEach((e) => {
        e.hints = Array.isArray(e.hints) ? e.hints : []; e.solution = e.solution || ""; e.level = e.level || ""; e.type = e.type || "";
        if (e.accepts) e.accepts = e.accepts.map(String);
      });
    });
    return p;
  }

  /* ================= Ngày & giờ ================= */
  const pad = (n) => String(n).padStart(2, "0");
  /* Ngày theo giờ máy (trước đây dùng UTC nên ở Việt Nam 0h–7h sáng bị tính là hôm trước). */
  function todayStr() {
    const d = new Date();
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  }
  /* So khớp đáp án điền: không phân biệt hoa/thường, bỏ khoảng trắng ("36 cm" = "36cm"). */
  const normAns = (x) => String(x == null ? "" : x).normalize("NFC").toLowerCase().replace(/\s+/g, "");
  function formatTime(sec) {
    sec = Math.max(0, Math.floor(sec || 0));
    return `${pad(Math.floor(sec / 60))}:${pad(sec % 60)}`;
  }

  /* ================= Trạng thái ================= */
  function defaultState() {
    return {
      activeSubject: pack.subjects[0] && pack.subjects[0].id,
      theme: "light",
      fontSize: "md",
      streak: { count: 1, lastDate: todayStr() },
      bySubject: {},
      customPack: null,
      customPackSavedAt: null
    };
  }
  /* Gộp có kiểm tra kiểu dữ liệu vào trạng thái mặc định – trạng thái hỏng/thiếu không làm sập ứng dụng. */
  function normalizeState(raw) {
    const st = defaultState();
    if (!isObj(raw)) return st;
    if (typeof raw.activeSubject === "string") st.activeSubject = raw.activeSubject;
    if (raw.theme === "dark" || raw.theme === "light") st.theme = raw.theme;
    if (["sm", "md", "lg"].includes(raw.fontSize)) st.fontSize = raw.fontSize;
    if (isObj(raw.streak) && typeof raw.streak.count === "number" && raw.streak.count >= 0 && /^\d{4}-\d{2}-\d{2}$/.test(String(raw.streak.lastDate))) {
      st.streak = { count: raw.streak.count, lastDate: raw.streak.lastDate };
    }
    if (isObj(raw.bySubject)) {
      Object.keys(raw.bySubject).forEach((k) => {
        const v = raw.bySubject[k];
        if (!isObj(v)) return;
        st.bySubject[k] = {
          completedLessons: Array.isArray(v.completedLessons) ? v.completedLessons.filter((x) => typeof x === "string") : [],
          exerciseHistory: isObj(v.exerciseHistory) ? v.exerciseHistory : {},
          examHistory: Array.isArray(v.examHistory) ? v.examHistory.filter(isObj).map((x) => ({
            title: escapeHtml(String(x.title || "")), score: Number(x.score) || 0, maxScore: Number(x.maxScore) || 0, date: String(x.date || "").slice(0, 10)
          })) : []
        };
      });
    }
    if (typeof raw.customPackSavedAt === "string") st.customPackSavedAt = raw.customPackSavedAt;
    return st;
  }
  let packWarning = "";
  function loadState() {
    let raw = null;
    try { raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null"); } catch (e) { raw = null; }
    const st = normalizeState(raw);
    let rawPack = null;
    try { rawPack = JSON.parse(localStorage.getItem(PACK_KEY) || "null"); } catch (e) { rawPack = null; }
    if (!rawPack && isObj(raw) && raw.customPack) rawPack = raw.customPack; // dữ liệu kiểu cũ (gói nằm chung khóa)
    if (rawPack) {
      try { st.customPack = cleanPack(rawPack); }
      catch (e) { st.customPack = null; packWarning = "Gói nội dung tùy chỉnh bị lỗi (" + e.message + ") – đang dùng nội dung mặc định."; }
    }
    return st;
  }

  let state = loadState();
  let currentRoute = "home";
  let selectedLessonId = null;
  let exTopic = "all";
  let exLevel = "all";
  let exIdx = 0;
  let activeExam = null;
  let activeTimer = null;

  /* Lưu: tiến độ ở một khóa, gói tùy chỉnh ở khóa riêng (chỉ ghi khi đổi). Thất bại thì báo cho học sinh. */
  let lastPackStr = null, lastSaveWarn = 0;
  function saveState() {
    try {
      const main = Object.assign({}, state, { customPack: null });
      localStorage.setItem(STORAGE_KEY, JSON.stringify(main));
      const ps = state.customPack ? JSON.stringify(state.customPack) : "";
      if (ps !== lastPackStr) {
        if (ps) localStorage.setItem(PACK_KEY, ps); else localStorage.removeItem(PACK_KEY);
        lastPackStr = ps;
      }
      return true;
    } catch (e) {
      if (Date.now() - lastSaveWarn > 15000) {
        lastSaveWarn = Date.now();
        showToast("Không lưu được tiến độ: bộ nhớ trình duyệt đầy hoặc bị chặn. Hãy vào Cài đặt → Xuất tiến độ để sao lưu.");
      }
      return false;
    }
  }

  function touchStreak() {
    const t = todayStr();
    if (state.streak.lastDate === t) return;
    const diff = Math.round((new Date(t) - new Date(state.streak.lastDate)) / 86400000);
    if (diff === 1) state.streak.count += 1;
    else if (diff > 1) state.streak.count = 1;
    state.streak.lastDate = t;
    saveState();
    const el = document.getElementById("header-streak");
    if (el) el.textContent = state.streak.count;
  }

  function getActivePack() {
    return state.customPack || pack;
  }

  function getSubject() {
    const p = getActivePack();
    return p.subjects.find((s) => s.id === state.activeSubject) || p.subjects[0];
  }

  function getSubjState(subjId) {
    if (!state.bySubject[subjId]) {
      state.bySubject[subjId] = { completedLessons: [], exerciseHistory: {}, examHistory: [] };
    }
    return state.bySubject[subjId];
  }

  function showToast(msg) {
    const c = document.getElementById("toast-container");
    if (!c) return;
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    c.appendChild(el);
    setTimeout(() => el.remove(), 3000);
  }

  function renderMath(el) {
    if (typeof window.renderMathInElement === "function") {
      try {
        window.renderMathInElement(el || document.body, {
          delimiters: [{ left: "$$", right: "$$", display: true }, { left: "$", right: "$", display: false }],
          throwOnError: false,
          strict: "ignore"
        });
      } catch (e) {}
    }
  }
  /* Cho mô phỏng (universal-sims.js) gọi lại sau khi tự vẽ lại nội dung. */
  window.StudyAIApp = { renderMath, escapeHtml, shuffle };

  /* Chuyển công thức sang lời đọc đơn giản (đọc "8 nhân 5" thay vì "dollar 8 \\times 5 dollar"). */
  function mathToSpeech(t, lang) {
    const vi = lang !== "en";
    return String(t || "")
      .replace(/<[^>]+>/g, " ")
      .replace(/\$\$?([^$]+)\$\$?/g, (m, f) => " " + f
        .replace(/\\text\{([^}]*)\}/g, "$1")
        .replace(/\\times/g, vi ? " nhân " : " times ")
        .replace(/\\div|:/g, vi ? " chia " : " divided by ")
        .replace(/\\dots|\\ldots/g, "…")
        .replace(/\^2/g, vi ? " vuông" : " squared")
        .replace(/=/g, vi ? " bằng " : " equals ")
        .replace(/\\[a-zA-Z]+/g, " ")
        .replace(/[{}]/g, "") + " ")
      .replace(/\s+/g, " ").trim();
  }
  function speak(text, lang) {
    if (!("speechSynthesis" in window) || typeof window.SpeechSynthesisUtterance !== "function") {
      showToast("Trình duyệt không hỗ trợ đọc giọng nói (Web Speech API).");
      return;
    }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(mathToSpeech(text, lang));
    u.lang = lang === "en" ? "en-US" : "vi-VN";
    const voices = (window.speechSynthesis.getVoices && window.speechSynthesis.getVoices()) || [];
    const v = voices.find((x) => x.lang && x.lang.toLowerCase().startsWith(lang === "en" ? "en" : "vi"));
    if (v) u.voice = v;
    window.speechSynthesis.speak(u);
    showToast(v || lang === "en" ? "Đang đọc nội dung..." : "Đang đọc (máy chưa có giọng tiếng Việt, dùng giọng mặc định)...");
  }

  function mainEl() {
    return document.getElementById("main-content");
  }

  function buildSidebar() {
    const p = getActivePack();
    const sb = document.getElementById("subject-sidebar");
    if (!sb) return;
    sb.innerHTML = p.subjects.map((s) => `
      <button class="subject-btn ${s.id === state.activeSubject ? "active" : ""}" data-s="${s.id}">
        <span class="subj-icon">${s.icon}</span>
        <span class="subj-info"><strong>${s.name}</strong><small>${s.subtitle}</small></span>
      </button>
    `).join("");
    sb.querySelectorAll(".subject-btn").forEach((b) => b.addEventListener("click", () => {
      state.activeSubject = b.dataset.s;
      selectedLessonId = null;
      exTopic = "all"; exLevel = "all"; exIdx = 0;
      activeExam = null;
      saveState();
      buildSidebar();
      buildNav();
      go("home");
    }));
  }

  function buildNav() {
    const s = getSubject();
    document.documentElement.style.setProperty("--accent", s.accent || "#2563eb");
    const tabs = [
      ["home", "🏠 Trang chủ"],
      ["lessons", "📖 Bài học"],
      ["sims", "🧪 Mô phỏng"],
      ["exercises", "✍️ Bài tập"],
      ["exams", "📝 Kiểm tra"],
      ["progress", "📊 Tiến độ"],
      ["settings", "⚙️ Cài đặt"]
    ];
    if (s.advanced && s.advanced.enabled) tabs.splice(5, 0, ["advanced", "🏆 Nâng cao"]);
    const nav = document.getElementById("main-nav");
    if (!nav) return;
    nav.innerHTML = tabs.map(([r, lbl]) => `<button class="nav-item ${r === currentRoute ? "active" : ""}" data-r="${r}">${lbl}</button>`).join("");
    nav.querySelectorAll(".nav-item").forEach((b) => b.addEventListener("click", () => go(b.dataset.r)));
  }

  function go(route, opts = {}) {
    currentRoute = route;
    if (opts.lessonId) selectedLessonId = opts.lessonId;
    buildNav();
    if (route === "home") renderHome();
    else if (route === "lessons") renderLessons();
    else if (route === "sims") renderSims();
    else if (route === "exercises") renderExercises();
    else if (route === "exams") renderExams(opts);
    else if (route === "advanced") renderAdvanced();
    else if (route === "progress") renderProgress();
    else if (route === "settings") renderSettings();
    renderMath(mainEl());
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderHome() {
    const s = getSubject();
    const st = getSubjState(s.id);
    const totalLessons = s.curriculum.reduce((acc, c) => acc + c.lessons.length, 0);
    const doneLessons = st.completedLessons.length;
    const pct = totalLessons ? Math.round((doneLessons / totalLessons) * 100) : 0;
    const exIds = new Set(s.exercises.map((e) => e.id));
    const correctEx = Object.keys(st.exerciseHistory).filter((k) => exIds.has(k) && st.exerciseHistory[k] && st.exerciseHistory[k].lastCorrect).length;
    const avg = st.examHistory.length
      ? (st.examHistory.reduce((a, x) => a + (x.maxScore ? (x.score / x.maxScore) * 10 : 0), 0) / st.examHistory.length).toFixed(1)
      : "—";

    mainEl().innerHTML = `
      <section class="hero-banner">
        <span class="badge" style="background:rgba(255,255,255,0.2);color:#fff;">${s.icon} LỚP ${getActivePack().grade} • ${getActivePack().bookSeries.toUpperCase()}</span>
        <h2>${s.name}</h2>
        <p>${s.subtitle}</p>
        <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-top:0.75rem;">
          <button class="btn btn-primary" id="h-learn">▶ Học tiếp</button>
          <button class="btn btn-outline" style="color:#fff;border-color:rgba(255,255,255,0.45);" id="h-sim">🧪 Mô phỏng</button>
          <button class="btn btn-outline" style="color:#fff;border-color:rgba(255,255,255,0.45);" id="h-ex">✍️ Luyện bài tập</button>
          <button class="btn btn-outline" style="color:#fff;border-color:rgba(255,255,255,0.45);" id="h-exam">📝 Kiểm tra</button>
        </div>
      </section>

      <section class="grid grid-4" style="margin-top:1rem;">
        <div class="card stat-card"><span class="text-muted">Bài hoàn thành</span><strong class="stat-value">${doneLessons}/${totalLessons}</strong></div>
        <div class="card stat-card"><span class="text-muted">Điểm trung bình</span><strong class="stat-value">${avg}</strong></div>
        <div class="card stat-card"><span class="text-muted">Chuỗi ngày học</span><strong class="stat-value">🔥 ${state.streak.count}</strong></div>
        <div class="card stat-card"><span class="text-muted">Bài tập đúng</span><strong class="stat-value">${correctEx}/${s.exercises.length}</strong></div>
      </section>

      <div class="card" style="margin-top:1rem;">
        <div class="flex-between"><strong>Tiến độ ${s.name}</strong><span class="badge">${pct}%</span></div>
        <div class="progress-track" style="margin-top:0.5rem;"><div class="progress-fill" style="width:${pct}%"></div></div>
      </div>

      <div class="grid grid-2" style="margin-top:1rem;">
        ${s.curriculum.map((ch) => `
          <div class="card">
            <span class="badge">${ch.week}</span>
            <h4 style="margin:0.45rem 0 0.25rem;">${ch.title}</h4>
            <p class="text-muted" style="font-size:0.9rem;">${ch.description}</p>
            <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
              ${ch.lessons.map((l) => `<button class="btn btn-xs ${st.completedLessons.includes(l.id) ? "btn-primary" : "btn-outline"} h-ls" data-id="${l.id}">${l.title.split(":")[0]}</button>`).join("")}
            </div>
          </div>
        `).join("")}
      </div>
    `;
    mainEl().querySelector("#h-learn").addEventListener("click", () => go("lessons"));
    mainEl().querySelector("#h-sim").addEventListener("click", () => go("sims"));
    mainEl().querySelector("#h-ex").addEventListener("click", () => go("exercises"));
    mainEl().querySelector("#h-exam").addEventListener("click", () => go("exams"));
    mainEl().querySelectorAll(".h-ls").forEach((b) => b.addEventListener("click", () => go("lessons", { lessonId: b.dataset.id })));
  }

  function renderLessons() {
    const s = getSubject();
    const st = getSubjState(s.id);
    const all = s.curriculum.flatMap((c) => c.lessons.map((l) => ({ ...l, chTitle: c.title, week: c.week })));
    if (!selectedLessonId || !all.some((l) => l.id === selectedLessonId)) selectedLessonId = all[0]?.id;
    const ls = all.find((l) => l.id === selectedLessonId);
    if (!ls) { mainEl().innerHTML = `<div class="callout warn">Chưa có bài học.</div>`; return; }
    const done = st.completedLessons.includes(ls.id);

    mainEl().innerHTML = `
      <div class="grid lesson-layout">
        <aside class="card" style="padding:0.75rem;">
          <h4 style="margin-top:0;">📖 Bài học</h4>
          ${all.map((x) => `<button class="btn btn-sm ${x.id === ls.id ? "btn-primary" : "btn-outline"} ls-pick" data-id="${x.id}" style="width:100%;justify-content:flex-start;text-align:left;margin-bottom:0.25rem;">${st.completedLessons.includes(x.id) ? "✅ " : ""}${x.title}</button>`).join("")}
        </aside>
        <article class="card">
          <div class="flex-between" style="flex-wrap:wrap;">
            <div><span class="badge">${ls.week} • ${ls.chTitle}</span><h2 style="margin:0.35rem 0 0;">${ls.title}</h2></div>
            <div style="display:flex;gap:0.4rem;">
              <button class="btn btn-sm btn-outline" id="ls-say">🔊 Đọc bài</button>
              <button class="btn btn-sm ${done ? "btn-primary" : "btn-outline"}" id="ls-done">${done ? "✓ Đã học" : "Đánh dấu đã học"}</button>
            </div>
          </div>
          <div class="callout info" style="margin-top:0.75rem;"><strong>🎯 Mục tiêu:</strong><ul>${ls.objectives.map((o) => `<li>${o}</li>`).join("")}</ul></div>
          <h4>📌 Kiến thức trọng tâm</h4>
          <ul>${ls.coreKnowledge.map((k) => `<li>${k}</li>`).join("")}</ul>
          ${ls.realLife ? `<div class="callout ok"><strong>🌍 Thực tế:</strong> ${ls.realLife}</div>` : ""}
          <div style="display:flex;gap:0.4rem;flex-wrap:wrap;margin-top:0.75rem;">
            ${ls.simpleExplain ? `<button class="btn btn-sm btn-outline" id="ls-simple">💡 Giải thích đơn giản</button>` : ""}
            ${ls.advancedAnalysis ? `<button class="btn btn-sm btn-outline" id="ls-adv">🔬 Phân tích nâng cao</button>` : ""}
          </div>
          <div id="ls-extra" style="margin-top:0.5rem;"></div>
          <div class="card" style="margin-top:0.85rem;background:var(--surface-2);">
            <strong>⚡ Kiểm tra nhanh:</strong>
            <p>${ls.quickCheck.question}</p>
            <div class="grid grid-2">
              ${ls.quickCheck.options.map((o, i) => `<button class="btn btn-sm btn-outline qc-opt" data-i="${i}" style="text-align:left;justify-content:flex-start;">${o}</button>`).join("")}
            </div>
            <div id="qc-fb" style="margin-top:0.5rem;"></div>
          </div>
        </article>
      </div>
    `;
    mainEl().querySelectorAll(".ls-pick").forEach((b) => b.addEventListener("click", () => { selectedLessonId = b.dataset.id; renderLessons(); renderMath(mainEl()); }));
    mainEl().querySelector("#ls-done").addEventListener("click", () => {
      touchStreak();
      const idx = st.completedLessons.indexOf(ls.id);
      if (idx >= 0) st.completedLessons.splice(idx, 1); else st.completedLessons.push(ls.id);
      saveState(); renderLessons(); renderMath(mainEl());
    });
    mainEl().querySelector("#ls-say").addEventListener("click", () => speak(`${ls.title}. ${ls.coreKnowledge.join(". ")}`, s.lang));
    const sb = mainEl().querySelector("#ls-simple");
    if (sb) sb.addEventListener("click", () => { mainEl().querySelector("#ls-extra").innerHTML = `<div class="callout info">${ls.simpleExplain}</div>`; renderMath(mainEl()); });
    const ab = mainEl().querySelector("#ls-adv");
    if (ab) ab.addEventListener("click", () => { mainEl().querySelector("#ls-extra").innerHTML = `<div class="callout ok">${ls.advancedAnalysis}</div>`; renderMath(mainEl()); });
    mainEl().querySelectorAll(".qc-opt").forEach((b) => b.addEventListener("click", () => {
      const ok = Number(b.dataset.i) === ls.quickCheck.answerIndex;
      mainEl().querySelector("#qc-fb").innerHTML = `<div class="callout ${ok ? "ok" : "warn"}"><strong>${ok ? "Chính xác!" : "Chưa đúng."}</strong> ${ls.quickCheck.explain}</div>`;
      renderMath(mainEl());
    }));
  }

  function renderSims() {
    const s = getSubject();
    const sims = s.simulations || [];
    if (!sims.length) { mainEl().innerHTML = `<div class="callout info">Môn này chưa khai báo mô phỏng trong gói JSON.</div>`; return; }
    let cur = 0;
    mainEl().innerHTML = `
      <div class="card" style="margin-bottom:0.85rem;">
        <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
          ${sims.map((sm, i) => `<button class="btn btn-sm ${i === 0 ? "btn-primary" : "btn-outline"} sm-pick" data-i="${i}">${sm.title}</button>`).join("")}
        </div>
      </div>
      <div id="sim-mount"></div>
    `;
    const mount = mainEl().querySelector("#sim-mount");
    window.UniversalSims.render(sims[0], mount);
    mainEl().querySelectorAll(".sm-pick").forEach((b) => b.addEventListener("click", () => {
      cur = Number(b.dataset.i);
      mainEl().querySelectorAll(".sm-pick").forEach((x) => x.className = x === b ? "btn btn-sm btn-primary sm-pick" : "btn btn-sm btn-outline sm-pick");
      window.UniversalSims.render(sims[cur], mount);
      renderMath(mount);
    }));
  }

  function renderExercises() {
    const s = getSubject();
    const st = getSubjState(s.id);
    const topics = [...new Set(s.exercises.map((e) => e.topicKey))];
    const topicName = (t) => { const c = s.curriculum.find((x) => x.topicKey === t); return c ? c.title.replace(/^Chương\s*\d+\s*:\s*/i, "") : t; };
    const levels = [...new Set(s.exercises.map((e) => e.level))];
    const list = s.exercises.filter((e) => (exTopic === "all" || e.topicKey === exTopic) && (exLevel === "all" || e.level === exLevel));
    if (exIdx >= list.length) exIdx = 0;
    const ex = list[exIdx];

    mainEl().innerHTML = `
      <div class="card" style="margin-bottom:0.85rem;">
        <div class="flex-between" style="flex-wrap:wrap;">
          <h3 style="margin:0;">✍️ Bài tập (${list.length} câu)</h3>
          <div style="display:flex;gap:0.4rem;">
            <select id="ex-tp" aria-label="Chủ đề"><option value="all">Tất cả chủ đề</option>${topics.map((t) => `<option value="${escapeHtml(t)}" ${exTopic === t ? "selected" : ""}>${topicName(t)}</option>`).join("")}</select>
            <select id="ex-lv" aria-label="Mức độ"><option value="all">Tất cả mức độ</option>${levels.map((l) => `<option value="${l}" ${exLevel === l ? "selected" : ""}>${l}</option>`).join("")}</select>
          </div>
        </div>
      </div>
      ${ex ? `
        <div class="card">
          <div class="flex-between"><span class="badge">${ex.level} • ${ex.type}</span><span class="text-muted">${exIdx + 1}/${list.length}</span></div>
          <p style="font-weight:600;margin:0.75rem 0;">${ex.question}</p>
          ${ex.options
            ? `<div class="grid grid-2">${ex.options.map((o, i) => `<button class="btn btn-outline ex-opt" data-i="${i}" style="text-align:left;justify-content:flex-start;">${o}</button>`).join("")}</div>`
            : ex.isOpenEnded
              ? `<div style="display:grid;gap:0.5rem;"><textarea id="ex-inp" rows="3" placeholder="Viết bài làm (tự chấm theo bài mẫu)..." aria-label="Bài làm tự luận" style="width:100%;"></textarea><div><button class="btn btn-outline" id="ex-model">📘 Xem bài mẫu</button></div></div>`
              : `<div style="display:flex;gap:0.4rem;"><input id="ex-inp" type="text" placeholder="Nhập đáp án..." aria-label="Đáp án" style="flex:1;" /><button class="btn btn-primary" id="ex-chk">Kiểm tra</button></div>`}
          <div id="ex-fb" style="margin-top:0.75rem;"></div>
          <div class="flex-between" style="margin-top:0.75rem;">
            <div style="display:flex;gap:0.4rem;">
              <button class="btn btn-sm btn-outline" id="ex-hint">💡 Gợi ý</button>
              <button class="btn btn-sm btn-outline" id="ex-sol">📖 Lời giải</button>
            </div>
            <div style="display:flex;gap:0.4rem;">
              <button class="btn btn-sm btn-outline" id="ex-prev">◀ Trước</button>
              <button class="btn btn-sm btn-primary" id="ex-next">Tiếp ▶</button>
            </div>
          </div>
          <div id="ex-extra" style="margin-top:0.55rem;"></div>
        </div>
      ` : ""}
    `;
    mainEl().querySelector("#ex-tp").addEventListener("change", (e) => { exTopic = e.target.value; exIdx = 0; renderExercises(); renderMath(mainEl()); });
    mainEl().querySelector("#ex-lv").addEventListener("change", (e) => { exLevel = e.target.value; exIdx = 0; renderExercises(); renderMath(mainEl()); });
    if (!ex) return;
    const record = (ok) => {
      touchStreak();
      st.exerciseHistory[ex.id] = { lastCorrect: ok };
      saveState();
      mainEl().querySelector("#ex-fb").innerHTML = `<div class="callout ${ok ? "ok" : "warn"}">${ok ? "<strong>Chính xác!</strong> " + ex.solution : "<strong>Chưa đúng.</strong> Gợi ý: " + (ex.hints[0] || "") + (ex.hints.length > 1 ? " <em>(Bấm 💡 Gợi ý để xem đủ các bước.)</em>" : "")}</div>`;
      renderMath(mainEl());
    };
    mainEl().querySelectorAll(".ex-opt").forEach((b) => b.addEventListener("click", () => record(Number(b.dataset.i) === ex.answer)));
    const chk = mainEl().querySelector("#ex-chk");
    if (chk) mainEl().querySelector("#ex-inp").addEventListener("keydown", (e) => { if (e.key === "Enter") chk.click(); });
    if (chk) chk.addEventListener("click", () => {
      const v = mainEl().querySelector("#ex-inp").value.trim().toLowerCase();
      record((ex.accepts || []).some((a) => normAns(a) === normAns(v)));
    });
    const exModel = mainEl().querySelector("#ex-model");
    if (exModel) exModel.addEventListener("click", () => {
      mainEl().querySelector("#ex-fb").innerHTML = `<div class="callout ok">${ex.solution}</div>`;
      renderMath(mainEl());
    });
    mainEl().querySelector("#ex-hint").addEventListener("click", () => {
      mainEl().querySelector("#ex-extra").innerHTML = `<div class="callout info"><ol style="margin:0 0 0 1.1rem;">${(ex.hints || []).map((h) => `<li>${h}</li>`).join("")}</ol></div>`;
      renderMath(mainEl());
    });
    mainEl().querySelector("#ex-sol").addEventListener("click", () => {
      mainEl().querySelector("#ex-extra").innerHTML = `<div class="callout ok">${ex.solution}</div>`;
      renderMath(mainEl());
    });
    mainEl().querySelector("#ex-prev").addEventListener("click", () => { exIdx = (exIdx - 1 + list.length) % list.length; renderExercises(); renderMath(mainEl()); });
    mainEl().querySelector("#ex-next").addEventListener("click", () => { exIdx = (exIdx + 1) % list.length; renderExercises(); renderMath(mainEl()); });
  }

  function renderExams() {
    const s = getSubject();
    if (activeExam) { renderActiveExam(); return; }
    mainEl().innerHTML = `
      <div class="grid grid-2">
        ${(s.exams || []).map((ex) => `
          <div class="card">
            <div class="flex-between"><span class="badge">${ex.mode.toUpperCase()}</span><span class="text-muted">⏱️ ${ex.durationMin} phút</span></div>
            <h4 style="margin:0.45rem 0;">${ex.title}</h4>
            <button class="btn btn-sm btn-primary exm-start" data-id="${ex.id}">Bắt đầu làm bài</button>
          </div>
        `).join("")}
      </div>
    `;
    mainEl().querySelectorAll(".exm-start").forEach((b) => b.addEventListener("click", () => {
      const found = s.exams.find((x) => x.id === b.dataset.id);
      if (found) {
        clearInterval(activeTimer);
        activeExam = { exam: found, answers: {}, sec: found.durationMin * 60 };
        activeTimer = setInterval(() => {
          if (!activeExam) { clearInterval(activeTimer); return; }
          activeExam.sec--;
          const t = document.getElementById("u-exm-t");
          if (t) t.textContent = formatTime(Math.max(0, activeExam.sec));
          if (activeExam.sec <= 0) gradeExam({ auto: true });
        }, 1000);
        renderActiveExam();
        renderMath(mainEl());
      }
    }));
  }

  function resolveExamQuestions(s, exam) {
    const bank = [...(s.exercises || []), ...((s.advanced && s.advanced.exercises) || [])];
    return (exam.questions || []).map((item) => {
      const q = typeof item === "string" ? bank.find((x) => x.id === item) : item;
      if (!q) return null;
      return {
        ...q,
        points: q.points || 1,
        qType: q.options ? "mcq" : (q.isOpenEnded ? "open" : "fill")
      };
    }).filter(Boolean);
  }

  function renderActiveExam() {
    const { exam, answers, sec } = activeExam;
    const questions = resolveExamQuestions(getSubject(), exam);
    mainEl().innerHTML = `
      <div class="card">
        <div class="flex-between"><strong>${exam.title}</strong><span class="badge">⏱️ <strong id="u-exm-t">${formatTime(sec)}</strong></span></div>
      </div>
      <div style="display:grid;gap:0.75rem;margin-top:0.75rem;">
        ${questions.map((q, i) => `
          <div class="card">
            <strong>Câu ${i + 1} (${q.points}đ)</strong>
            <p>${q.question}</p>
            ${q.qType === "mcq"
              ? `<div class="grid grid-2">${q.options.map((o, oi) => `<label style="display:flex;gap:0.4rem;"><input type="radio" name="uq-${q.id}" value="${oi}" ${answers[q.id] === oi ? "checked" : ""} /><span>${o}</span></label>`).join("")}</div>`
              : q.qType === "open"
                ? `<textarea class="uq-fill" data-qid="${q.id}" rows="3" aria-label="Bài làm câu ${i + 1}" placeholder="Trình bày lời giải tự luận (tự chấm theo bài mẫu)..." style="width:100%;">${escapeHtml(answers[q.id] || "")}</textarea>`
                : `<input class="uq-fill" data-qid="${q.id}" type="text" value="${escapeHtml(answers[q.id] || "")}" aria-label="Đáp án câu ${i + 1}" placeholder="Nhập đáp án..." style="width:100%;" />`}
          </div>
        `).join("")}
      </div>
      <div style="margin-top:0.85rem;display:flex;gap:0.5rem;">
        <button class="btn btn-primary" id="u-exm-sub">Nộp bài</button>
        <button class="btn btn-outline" id="u-exm-exit">Thoát</button>
      </div>
    `;
    mainEl().querySelectorAll('input[type="radio"]').forEach((r) => r.addEventListener("change", () => { activeExam.answers[r.name.replace("uq-", "")] = Number(r.value); }));
    mainEl().querySelectorAll(".uq-fill").forEach((inp) => inp.addEventListener("input", () => { activeExam.answers[inp.dataset.qid] = inp.value; }));
    mainEl().querySelector("#u-exm-exit").addEventListener("click", () => { clearInterval(activeTimer); activeExam = null; renderExams(); renderMath(mainEl()); });
    mainEl().querySelector("#u-exm-sub").addEventListener("click", () => gradeExam());
  }

  /* opts.auto = hết giờ. Nếu học sinh đang ở trang khác thì chỉ lưu điểm và báo, không đè lên trang đang xem. */
  function gradeExam(opts = {}) {
    clearInterval(activeTimer);
    if (!activeExam) return;
    const { exam, answers } = activeExam;
    const questions = resolveExamQuestions(getSubject(), exam);
    let score = 0, maxScore = 0;
    const rows = questions.map((q) => {
      if (q.qType === "open") return { q, ok: null };
      maxScore += q.points;
      let ok = false;
      if (q.qType === "mcq") ok = answers[q.id] === q.answer;
      else ok = (q.accepts || []).some((a) => normAns(a) === normAns(answers[q.id]));
      if (ok) score += q.points;
      return { q, ok };
    });
    const st = getSubjState(getSubject().id);
    st.examHistory.unshift({ title: exam.title, score, maxScore, date: todayStr() });
    if (st.examHistory.length > 50) st.examHistory.length = 50;
    touchStreak();
    saveState();
    activeExam = null;
    if (opts.auto && currentRoute !== "exams") {
      showToast(`⏱️ Hết giờ bài "${exam.title.replace(/<[^>]+>/g, "")}" – đã tự nộp: ${maxScore > 0 ? `${score}/${maxScore} điểm` : "Tự chấm theo bài mẫu"}.`);
      return;
    }
    mainEl().innerHTML = `
      <div class="card"><h2>Kết quả: ${maxScore > 0 ? `${score} / ${maxScore}` : "Tự chấm theo bài mẫu"}</h2><button class="btn btn-sm btn-primary" id="u-exm-back">Quay lại</button></div>
      <div style="display:grid;gap:0.65rem;margin-top:0.75rem;">
        ${rows.map((r, i) => `<div class="card"><div class="flex-between"><strong>Câu ${i + 1}</strong><span class="badge">${r.ok === null ? "Tự chấm" : (r.ok ? "Đúng" : "Sai")}</span></div><p>${r.q.question}</p><div class="callout ok">${r.q.solution}</div></div>`).join("")}
      </div>
    `;
    mainEl().querySelector("#u-exm-back").addEventListener("click", () => { renderExams(); renderMath(mainEl()); });
    renderMath(mainEl());
    if (opts.auto) showToast("⏱️ Hết giờ – bài đã được tự động nộp.");
  }

  let advIdx = 0;
  function renderAdvanced() {
    const s = getSubject();
    const st = getSubjState(s.id);
    const list = (s.advanced && s.advanced.exercises) || [];
    if (!list.length) {
      mainEl().innerHTML = `<div class="card"><h3>🏆 Khu vực Nâng cao</h3><p class="text-muted">Chưa có bài tập nâng cao cho môn này.</p></div>`;
      return;
    }
    if (advIdx >= list.length) advIdx = 0;
    const ex = list[advIdx];
    mainEl().innerHTML = `
      <div class="card" style="margin-bottom:0.85rem;">
        <div class="flex-between" style="flex-wrap:wrap;">
          <h3 style="margin:0;">🏆 Toán & Kiến thức Nâng cao (${list.length} bài)</h3>
          <span class="badge">${advIdx + 1}/${list.length}</span>
        </div>
      </div>
      <div class="card">
        <div class="flex-between"><span class="badge">${ex.level || "Vận dụng cao"} • ${ex.type}</span><span class="text-muted">${ex.topicKey || ""}</span></div>
        <p style="font-weight:600;margin:0.75rem 0;">${ex.question}</p>
        ${ex.options
          ? `<div class="grid grid-2">${ex.options.map((o, i) => `<button class="btn btn-outline adv-opt" data-i="${i}" style="text-align:left;justify-content:flex-start;">${o}</button>`).join("")}</div>`
          : ex.isOpenEnded
            ? `<div style="display:grid;gap:0.5rem;"><textarea id="adv-inp" rows="3" placeholder="Viết bài làm (tự chấm theo bài mẫu)..." aria-label="Bài làm tự luận" style="width:100%;"></textarea><div><button class="btn btn-outline" id="adv-model">📘 Xem bài mẫu</button></div></div>`
            : `<div style="display:flex;gap:0.4rem;"><input id="adv-inp" type="text" placeholder="Nhập đáp án..." aria-label="Đáp án" style="flex:1;" /><button class="btn btn-primary" id="adv-chk">Kiểm tra</button></div>`}
        <div id="adv-fb" style="margin-top:0.75rem;"></div>
        <div class="flex-between" style="margin-top:0.75rem;">
          <div style="display:flex;gap:0.4rem;">
            <button class="btn btn-sm btn-outline" id="adv-hint">💡 Gợi ý</button>
            <button class="btn btn-sm btn-outline" id="adv-sol">📖 Lời giải</button>
          </div>
          <div style="display:flex;gap:0.4rem;">
            <button class="btn btn-sm btn-outline" id="adv-prev">◀ Trước</button>
            <button class="btn btn-sm btn-primary" id="adv-next">Tiếp ▶</button>
          </div>
        </div>
        <div id="adv-extra" style="margin-top:0.55rem;"></div>
      </div>
    `;
    const record = (ok) => {
      touchStreak();
      st.exerciseHistory[ex.id] = { lastCorrect: ok };
      saveState();
      mainEl().querySelector("#adv-fb").innerHTML = `<div class="callout ${ok ? "ok" : "warn"}">${ok ? "<strong>Chính xác!</strong> " + ex.solution : "<strong>Chưa đúng.</strong> Gợi ý: " + ((ex.hints && ex.hints[0]) || "")}</div>`;
      renderMath(mainEl());
    };
    mainEl().querySelectorAll(".adv-opt").forEach((b) => b.addEventListener("click", () => record(Number(b.dataset.i) === ex.answer)));
    const chk = mainEl().querySelector("#adv-chk");
    if (chk) mainEl().querySelector("#adv-inp").addEventListener("keydown", (e) => { if (e.key === "Enter") chk.click(); });
    if (chk) chk.addEventListener("click", () => {
      const v = mainEl().querySelector("#adv-inp").value.trim().toLowerCase();
      record((ex.accepts || []).some((a) => normAns(a) === normAns(v)));
    });
    const advModel = mainEl().querySelector("#adv-model");
    if (advModel) advModel.addEventListener("click", () => {
      mainEl().querySelector("#adv-fb").innerHTML = `<div class="callout ok">${ex.solution}</div>`;
      renderMath(mainEl());
    });
    mainEl().querySelector("#adv-hint").addEventListener("click", () => {
      mainEl().querySelector("#adv-extra").innerHTML = `<div class="callout info"><ol style="margin:0 0 0 1.1rem;">${(ex.hints || []).map((h) => `<li>${h}</li>`).join("")}</ol></div>`;
      renderMath(mainEl());
    });
    mainEl().querySelector("#adv-sol").addEventListener("click", () => {
      mainEl().querySelector("#adv-extra").innerHTML = `<div class="callout ok">${ex.solution}</div>`;
      renderMath(mainEl());
    });
    mainEl().querySelector("#adv-prev").addEventListener("click", () => { advIdx = (advIdx - 1 + list.length) % list.length; renderAdvanced(); renderMath(mainEl()); });
    mainEl().querySelector("#adv-next").addEventListener("click", () => { advIdx = (advIdx + 1) % list.length; renderAdvanced(); renderMath(mainEl()); });
  }

  function renderProgress() {
    const s = getSubject();
    const st = getSubjState(s.id);
    const totalLessons = s.curriculum.reduce((a, c) => a + c.lessons.length, 0);
    const exIds = new Set(s.exercises.map((e) => e.id));
    const tried = Object.keys(st.exerciseHistory).filter((k) => exIds.has(k));
    const right = tried.filter((k) => st.exerciseHistory[k] && st.exerciseHistory[k].lastCorrect).length;
    mainEl().innerHTML = `
      <div class="card">
        <h3 style="margin-top:0;">📊 Tiến độ ${s.name}</h3>
        <p>Bài đã hoàn thành: <strong>${st.completedLessons.length}/${totalLessons}</strong></p>
        <p>Bài tập đã làm: <strong>${tried.length}/${s.exercises.length}</strong> · làm đúng: <strong>${right}</strong></p>
        <p>Bài kiểm tra đã nộp: <strong>${st.examHistory.length}</strong></p>
        ${st.examHistory.length ? `<table class="simple-table"><thead><tr><th>Ngày</th><th>Bài kiểm tra</th><th>Điểm</th></tr></thead><tbody>${st.examHistory.slice(0, 10).map((x) => `<tr><td>${escapeHtml(x.date)}</td><td>${x.title}</td><td>${x.score}/${x.maxScore}</td></tr>`).join("")}</tbody></table>` : ""}
      </div>
    `;
  }

  function download(name, text) {
    const blob = new Blob([text], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }

  function renderSettings() {
    const p = getActivePack();
    mainEl().innerHTML = `
      <div class="card">
        <h3 style="margin-top:0;">💾 Sao lưu tiến độ học tập</h3>
        <p class="text-muted">Tiến độ chỉ lưu trên trình duyệt này. Hãy xuất file để không mất khi đổi máy hoặc xóa dữ liệu trình duyệt.</p>
        <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
          <button class="btn btn-sm btn-primary" id="u-export">⬇️ Xuất tiến độ (JSON)</button>
          <label class="btn btn-sm btn-outline" style="cursor:pointer;">⬆️ Nhập tiến độ<input id="u-import" type="file" accept="application/json,.json" style="display:none;" /></label>
        </div>
      </div>
      <div class="card" style="margin-top:1rem;">
        <h3 style="margin-top:0;">⚙️ Cấu hình gói nội dung (JSON)</h3>
        <p class="text-muted">Dành cho thầy cô / phụ huynh: sửa trực tiếp chương, bài, bài tập, đề thi. Nội dung được kiểm tra cấu trúc và làm sạch trước khi lưu.</p>
        ${state.customPack ? `<div class="callout warn">Đang dùng <strong>nội dung tùy chỉnh</strong>${state.customPackSavedAt ? " (lưu lúc " + escapeHtml(new Date(state.customPackSavedAt).toLocaleString("vi-VN")) + ")" : ""}. Khi ứng dụng có nội dung mới, bấm <strong>↺ Mặc định</strong> để nhận.</div>` : ""}
        <textarea id="u-json" rows="12" style="width:100%;font-family:monospace;" aria-label="Gói nội dung JSON"></textarea>
        <div style="display:flex;gap:0.4rem;flex-wrap:wrap;margin-top:0.65rem;">
          <button class="btn btn-sm btn-primary" id="u-save-json">💾 Lưu JSON</button>
          <button class="btn btn-sm btn-outline" id="u-reset-json">↺ Mặc định</button>
        </div>
      </div>
    `;
    const ta = mainEl().querySelector("#u-json");
    ta.value = JSON.stringify(p, null, 2); // gán .value: nội dung không thể "thoát" khỏi ô soạn thảo
    mainEl().querySelector("#u-save-json").addEventListener("click", () => {
      let parsed;
      try { parsed = JSON.parse(ta.value); } catch (e) { showToast("JSON lỗi cú pháp: " + e.message); return; }
      try {
        if (JSON.stringify(parsed) === JSON.stringify(pack)) { state.customPack = null; state.customPackSavedAt = null; }
        else { state.customPack = cleanPack(parsed); state.customPackSavedAt = new Date().toISOString(); }
      } catch (e) { showToast("Gói nội dung chưa hợp lệ: " + e.message); return; }
      if (!saveState()) return;
      if (!getActivePack().subjects.some((x) => x.id === state.activeSubject)) state.activeSubject = getActivePack().subjects[0].id;
      buildSidebar(); go("home");
      showToast(state.customPack ? "Đã lưu cấu hình JSON." : "Nội dung trùng mặc định – không cần lưu bản riêng.");
    });
    mainEl().querySelector("#u-reset-json").addEventListener("click", () => {
      state.customPack = null; state.customPackSavedAt = null;
      if (!pack.subjects.some((x) => x.id === state.activeSubject)) state.activeSubject = pack.subjects[0].id;
      saveState(); buildSidebar(); go("home"); showToast("Đã khôi phục mặc định.");
    });
    mainEl().querySelector("#u-export").addEventListener("click", () => {
      const data = { app: pack.appId, exportedAt: new Date().toISOString(), progress: Object.assign({}, state, { customPack: null }), customPack: state.customPack };
      download(`${pack.appId}-tien-do-${todayStr()}.json`, JSON.stringify(data, null, 1));
    });
    mainEl().querySelector("#u-import").addEventListener("change", (e) => {
      const f = e.target.files && e.target.files[0];
      if (!f) return;
      const r = new FileReader();
      r.onload = () => {
        try {
          const data = JSON.parse(r.result);
          if (!isObj(data) || !isObj(data.progress)) throw new Error("File không phải bản sao lưu StudyAI.");
          if (data.app && data.app !== pack.appId) throw new Error("File thuộc ứng dụng khác (" + escapeHtml(data.app) + ").");
          const next = normalizeState(data.progress);
          next.customPack = data.customPack ? cleanPack(data.customPack) : null;
          state = next;
          if (!saveState()) return;
          buildSidebar(); go("home");
          document.documentElement.setAttribute("data-theme", state.theme);
          document.documentElement.setAttribute("data-font", state.fontSize);
          document.getElementById("header-streak").textContent = state.streak.count;
          showToast("Đã nhập tiến độ học tập.");
        } catch (err) { showToast("Không nhập được: " + err.message); }
      };
      r.readAsText(f);
    });
  }

  function initAssistant() {
    const drawer = document.getElementById("assistant-drawer");
    const msgs = document.getElementById("assistant-messages");
    const form = document.getElementById("assistant-form");
    const inp = document.getElementById("assistant-input");
    /* who = "user": chèn bằng textContent (không bao giờ hiểu là HTML); "bot": HTML từ dữ liệu bài học. */
    const addMsg = (txt, who) => {
      const d = document.createElement("div");
      d.className = `msg ${who}`;
      if (who === "user") d.textContent = txt; else d.innerHTML = txt;
      msgs.appendChild(d);
      msgs.scrollTop = msgs.scrollHeight;
      if (who !== "user") renderMath(d);
    };
    const setOpen = (open) => {
      drawer.classList.toggle("open", open);
      drawer.setAttribute("aria-hidden", open ? "false" : "true");
      if (open) inp.focus();
    };
    addMsg("Xin chào! Mình là Trợ lý học tập tự động. Hãy hỏi bất kỳ khái niệm nào hoặc gõ <strong>câu hỏi</strong> để luyện tập.", "bot");
    document.getElementById("assistant-toggle-btn").addEventListener("click", () => setOpen(!drawer.classList.contains("open")));
    document.getElementById("assistant-close-btn").addEventListener("click", () => setOpen(false));
    drawer.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const q = inp.value.trim();
      if (!q) return;
      inp.value = "";
      addMsg(q, "user");
      const s = getSubject();
      if (/câu hỏi|luyện|test/i.test(q) && s.exercises.length) {
        const ex = s.exercises[Math.floor(Math.random() * s.exercises.length)];
        addMsg(`<strong>Gợi ý câu hỏi (${ex.level}):</strong><br>${ex.question}<br><em>Đáp án/Giải:</em> ${ex.solution}`, "bot");
        return;
      }
      const lessons = s.curriculum.flatMap((c) => c.lessons);
      const key = q.toLowerCase();
      const hit = lessons.find((l) => (l.title + " " + l.coreKnowledge.join(" ")).replace(/<[^>]+>/g, " ").toLowerCase().includes(key));
      if (hit) addMsg(`<strong>${hit.title}</strong><br>${hit.coreKnowledge[0] || ""}`, "bot");
      else addMsg(`Trong môn <strong>${s.name}</strong> hiện có ${lessons.length} bài học và ${s.exercises.length} bài tập. Hãy gõ từ khóa ngắn có trong tên bài hoặc nội dung bài, hoặc gõ 'câu hỏi'.`, "bot");
    });
  }

  function init() {
    document.documentElement.setAttribute("data-theme", state.theme || "light");
    document.getElementById("theme-toggle-btn").textContent = state.theme === "dark" ? "☀️" : "🌙";
    document.documentElement.setAttribute("data-font", state.fontSize || "md");
    document.getElementById("header-streak").textContent = state.streak.count;
    document.getElementById("theme-toggle-btn").addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", state.theme);
      document.getElementById("theme-toggle-btn").textContent = state.theme === "dark" ? "☀️" : "🌙";
      saveState();
    });
    document.getElementById("font-size-btn").addEventListener("click", () => {
      const ord = ["sm", "md", "lg"];
      state.fontSize = ord[(ord.indexOf(state.fontSize) + 1) % ord.length];
      document.documentElement.setAttribute("data-font", state.fontSize);
      saveState();
      showToast("Cỡ chữ: " + state.fontSize.toUpperCase());
    });
    document.getElementById("subject-sidebar-toggle").addEventListener("click", () => document.getElementById("subject-sidebar").classList.toggle("open"));
    document.getElementById("mobile-menu-btn").addEventListener("click", () => document.getElementById("main-nav").classList.toggle("open"));

    if ((location.protocol === "http:" || location.protocol === "https:") && "serviceWorker" in navigator) {
      navigator.serviceWorker.register("./sw.js", { updateViaCache: "none" }).then((reg) => reg.update().catch(() => {})).catch(() => {});
    }
    let deferredPrompt = null;
    const pwaBtn = document.getElementById("pwa-install-btn");
    window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); deferredPrompt = e; pwaBtn.style.display = "inline-flex"; });
    pwaBtn.addEventListener("click", async () => { if (deferredPrompt) { deferredPrompt.prompt(); await deferredPrompt.userChoice; deferredPrompt = null; pwaBtn.style.display = "none"; } });

    if (!getActivePack().subjects.some((x) => x.id === state.activeSubject)) state.activeSubject = getActivePack().subjects[0].id;
    buildSidebar();
    buildNav();
    initAssistant();
    go("home");
    if (packWarning) { showToast(packWarning); saveState(); }
  }

  window.addEventListener("DOMContentLoaded", init);
})();
