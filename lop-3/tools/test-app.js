/* Kiểm thử giao diện bằng jsdom qua máy chủ tĩnh cục bộ. Cài: npm install · Chạy: npm run test:app
   (hoặc node tools/test-app.js <đường-dẫn-jsdom>) */
"use strict";
const http = require("http"), fs = require("fs"), path = require("path");
const { JSDOM, VirtualConsole } = require(process.argv[2] || "jsdom");
const ROOT = path.join(__dirname, "..");
const server = http.createServer((req, res) => {
  const f = path.join(ROOT, decodeURIComponent(req.url.split("?")[0]));
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
  res.end(fs.readFileSync(f));
});
const results = [], errors = [];
const ok = (name, cond, extra) => { results.push((cond ? "PASS " : "FAIL ") + name + (extra ? " – " + extra : "")); if (!cond) errors.push("FAIL " + name); };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
async function until(fn, ms = 5000) { const t = Date.now(); while (Date.now() - t < ms) { try { if (fn()) return true; } catch (e) { /* chờ */ } await wait(20); } return false; }
const KEY = "studyai_pack_studyai-lop3-kntt_v1";

async function open(base, storage, fastTimer) {
  const errs = [];
  const vc = new VirtualConsole();
  vc.on("error", (e) => errs.push("console.error " + String(e && e.message || e)));
  vc.on("jsdomError", (e) => { if (!/Not implemented|parse CSS/.test(e.message)) errs.push("jsdom " + e.message); });
  const dom = await JSDOM.fromURL(base + "index.html", {
    runScripts: "dangerously", resources: "usable", virtualConsole: vc,
    beforeParse(w) {
      Object.entries(storage || {}).forEach(([k, v]) => w.localStorage.setItem(k, v));
      w.matchMedia = () => ({ matches: false, addEventListener() {} });
      w.scrollTo = () => {};
      w.speechSynthesis = { speak() {}, cancel() {}, getVoices: () => [] };
      w.SpeechSynthesisUtterance = function (t) { this.text = t; };
      w.URL.createObjectURL = () => "blob:x"; w.URL.revokeObjectURL = () => {};
      if (fastTimer) { const si = w.setInterval.bind(w); w.setInterval = (fn) => si(fn, 1); }
      w.addEventListener("error", (e) => errs.push("window.error " + e.message));
    }
  });
  const w = dom.window;
  await new Promise((r) => (w.document.readyState === "complete" ? r() : w.addEventListener("load", r)));
  await wait(150);
  const toasts = [...w.document.getElementById("toast-container").children].map((n) => n.textContent);
  new w.MutationObserver((ms) => ms.forEach((m) => m.addedNodes.forEach((n) => toasts.push(n.textContent)))).observe(w.document.getElementById("toast-container"), { childList: true });
  return { w, d: w.document, errs, toasts };
}
const dump = (w) => { const o = {}; for (let i = 0; i < w.localStorage.length; i++) { const k = w.localStorage.key(i); o[k] = w.localStorage.getItem(k); } return o; };

server.listen(0, async () => {
  const base = "http://127.0.0.1:" + server.address().port + "/";
  try {
    let { w, d, errs, toasts } = await open(base);
    const $ = (s) => d.querySelector(s), $$ = (s) => [...d.querySelectorAll(s)];
    const click = (e) => e && e.dispatchEvent(new w.MouseEvent("click", { bubbles: true, cancelable: true }));
    const nav = (re) => click($$("#main-nav .nav-item").find((b) => re.test(b.textContent)));

    /* 1. Mọi môn × mọi trang */
    let pages = 0;
    for (const id of $$(".subject-btn").map((b) => b.dataset.s)) {
      click($(`.subject-btn[data-s="${id}"]`)); await wait(20);
      for (let i = 0; i < $$("#main-nav .nav-item").length; i++) { click($$("#main-nav .nav-item")[i]); await wait(15); pages++; $$("#main-content button").slice(0, 10).forEach(click); await wait(5); }
    }
    ok("Mở " + pages + " trang của mọi môn", pages > 40);

    /* 2. Kiểm tra: mở đề, công thức hiển thị, nộp bài */
    click($('.subject-btn[data-s="toan3"]')); await wait(20); nav(/Kiểm tra/); await wait(20);
    click($$(".exm-start").pop()); await wait(40);
    ok("Đề kiểm tra mở được, có đồng hồ", !!$("#u-exm-t") && /\d\d:\d\d/.test($("#u-exm-t").textContent));
    ok("Công thức trong đề được hiển thị (KaTeX)", $$("#main-content .katex").length > 0 && !/\$[^$]{1,30}\$/.test($("#main-content").textContent));
    const fill = $(".uq-fill"); if (fill) { fill.value = '"><img src=x id=pwnA>'; fill.dispatchEvent(new w.Event("input", { bubbles: true })); }
    click($("#u-exm-sub")); await wait(30);
    ok("Nộp bài: có kết quả và công thức trong lời giải", /Kết quả:/.test($("#main-content").textContent) && $$("#main-content .katex").length > 0 && !$("#pwnA"));

    /* 3. Mô phỏng: biểu thức an toàn & thẻ lật */
    nav(/Mô phỏng/); await wait(30);
    ok("Mô phỏng diện tích: 8 × 5 = 40", /^40/.test(($("#fl-out") || {}).textContent || ""));
    click($$(".sm-pick").find((b) => /Thẻ ghi nhớ/.test(b.textContent))); await wait(20); click($("#ufc-flip")); await wait(20);
    ok("Lật thẻ ghi nhớ: công thức vẫn hiển thị", !/\$[^$]{1,30}\$/.test($("#sim-mount").textContent));

    /* 4. Trợ lý: chống XSS, aria-hidden */
    click($("#assistant-toggle-btn"));
    $("#assistant-input").value = "<img src=x id=pwn1 onerror=alert(1)>";
    $("#assistant-form").dispatchEvent(new w.Event("submit", { bubbles: true, cancelable: true })); await wait(20);
    ok("Trợ lý không chèn HTML của người dùng; aria-hidden theo trạng thái mở", !$("#pwn1") && $("#assistant-drawer").getAttribute("aria-hidden") === "false");

    /* 5. Cài đặt: gói sai cấu trúc bị từ chối; gói có mã độc được làm sạch */
    nav(/Cài đặt/); await wait(20);
    $("#u-json").value = "{}"; click($("#u-save-json")); await wait(20);
    ok("Lưu gói {} bị từ chối, ứng dụng vẫn chạy", !JSON.parse(w.localStorage.getItem(KEY)).customPack && !w.localStorage.getItem(KEY + "::customPack") && toasts.some((t) => /chưa hợp lệ/.test(t)));
    nav(/Cài đặt/); await wait(20);
    const pk = JSON.parse($("#u-json").value);
    pk.subjects[0].name = "Toán <img src=x id=pwn2 onerror=alert(1)>";
    pk.subjects[0].curriculum[0].title = "</textarea><img src=x id=pwn3>";
    $("#u-json").value = JSON.stringify(pk); click($("#u-save-json")); await wait(30);
    nav(/Cài đặt/); await wait(20);
    ok("Gói có mã độc: được làm sạch, không tạo phần tử", !$("#pwn2") && !$("#pwn3") && /Toán/.test($(".subject-btn").textContent) && !!w.localStorage.getItem(KEY + "::customPack"));
    click($("#u-reset-json")); await wait(20);
    nav(/Cài đặt/); await wait(20); click($("#u-save-json")); await wait(20);
    ok("Lưu gói không đổi gì → không chép thành bản riêng", !w.localStorage.getItem(KEY + "::customPack"));

    /* 6. Trạng thái hỏng / gói hỏng đã lưu từ trước */
    const r1 = await open(base, { [KEY]: '{"activeSubject":"toan3","streak":null,"bySubject":{"toan3":null}}', [KEY + "::customPack"]: "{}" });
    ok("Trạng thái thiếu trường + gói hỏng: vẫn mở được, có báo", r1.d.querySelectorAll(".subject-btn").length === 7 && r1.d.querySelector("#main-content").children.length > 0 && !r1.errs.length && r1.toasts.some((t) => /tùy chỉnh bị lỗi/.test(t)), r1.errs.join(" | "));

    /* 7. Hết giờ khi đang ở trang khác: tự nộp, không đè trang */
    const r2 = await open(base, null, true);
    const c2 = (e) => e && e.dispatchEvent(new r2.w.MouseEvent("click", { bubbles: true }));
    c2([...r2.d.querySelectorAll("#main-nav .nav-item")].find((b) => /Kiểm tra/.test(b.textContent))); await wait(20);
    c2(r2.d.querySelector(".exm-start")); await wait(20);
    c2([...r2.d.querySelectorAll("#main-nav .nav-item")].find((b) => /Bài học/.test(b.textContent))); await wait(20);
    await until(() => r2.toasts.some((t) => /Hết giờ/.test(t)), 8000);
    ok("Hết giờ khi đang ở trang Bài học: tự nộp, báo, không đè trang", r2.toasts.some((t) => /Hết giờ/.test(t)) && !/Kết quả:/.test(r2.d.querySelector("#main-content").textContent) && /Mục tiêu/.test(r2.d.querySelector("#main-content").textContent));

    /* 8. Bộ nhớ đầy */
    const orig = w.Storage.prototype.setItem;
    w.Storage.prototype.setItem = function () { const e = new Error("QuotaExceededError"); e.name = "QuotaExceededError"; throw e; };
    toasts.length = 0; nav(/Bài học/); await wait(20); click($("#ls-done")); await wait(20);
    w.Storage.prototype.setItem = orig;
    ok("Bộ nhớ đầy: báo cho học sinh", toasts.some((t) => /Không lưu được tiến độ/.test(t)));

    /* 9. Bố cục bài học không còn cột cố định viết inline */
    ok("Trang bài học dùng lớp .lesson-layout (co giãn trên điện thoại)", !!$(".lesson-layout") && !/250px/.test($(".lesson-layout").getAttribute("style") || ""));

    ok("Không có lỗi JavaScript", !errs.length && !r2.errs.length, errs.concat(r2.errs).slice(0, 4).join(" | "));
  } catch (e) { errors.push("TEST CRASH: " + e.stack); }
  console.log(results.join("\n"));
  console.log(errors.length ? "\n" + errors.length + " LỖI:\n" + errors.join("\n") : "\nTất cả kiểm tra giao diện đạt.");
  server.close(); process.exit(errors.length ? 1 : 0);
});
