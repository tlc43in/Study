/* Kiểm tra gói nội dung data/pack.js (không cần thư viện ngoài). Chạy: node tools/test-data.js */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.join(__dirname, "..");
const ctx = { window: {} }; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root, "data/pack.js"), "utf8"), ctx);
const P = ctx.window.APP_PACK;
const out = []; let failed = 0;
const check = (name, ok, detail) => { out.push((ok ? "PASS " : "FAIL ") + name + (detail ? " – " + detail : "")); if (!ok) failed++; };
const strings = (o, fn, p) => { if (typeof o === "string") return fn(o, p); if (o && typeof o === "object") Object.keys(o).forEach((k) => strings(o[k], fn, p + "." + k)); };

check("Có " + P.subjects.length + " môn", Array.isArray(P.subjects) && P.subjects.length > 0);
const ids = {}, dup = [], bad = [], refs = [];
P.subjects.forEach((s) => {
  const bank = new Set();
  s.curriculum.forEach((c) => c.lessons.forEach((l) => {
    [l.id].forEach((id) => { if (ids[id]) dup.push(id); ids[id] = 1; });
    const q = l.quickCheck;
    if (!q || !Array.isArray(q.options) || !(q.answerIndex >= 0 && q.answerIndex < q.options.length)) bad.push(l.id + " quickCheck");
    if (!Array.isArray(l.objectives) || !Array.isArray(l.coreKnowledge)) bad.push(l.id + " thiếu objectives/coreKnowledge");
  }));
  [...(s.exercises || []), ...((s.advanced && s.advanced.exercises) || [])].forEach((e) => {
    if (ids[e.id]) dup.push(e.id); ids[e.id] = 1; bank.add(e.id);
    if (e.options ? !(e.answer >= 0 && e.answer < e.options.length) : !(Array.isArray(e.accepts) && e.accepts.length && e.accepts.every((a) => typeof a === "string"))) bad.push(e.id + " đáp án");
    if (!e.solution || !Array.isArray(e.hints) || !e.hints.length) bad.push(e.id + " thiếu lời giải/gợi ý");
    if (e.options && new Set(e.options).size !== e.options.length) bad.push(e.id + " phương án trùng");
  });
  (s.exams || []).forEach((x) => x.questions.forEach((q) => { if (typeof q === "string" && !bank.has(q)) refs.push(x.id + ":" + q); }));
  (s.simulations || []).forEach((m) => { if (!["formulaLab", "orderMatch", "hotspotCards", "flashcards"].includes(m.template)) bad.push(m.title + " template lạ"); });
});
check("Không trùng id", !dup.length, dup.join(", "));
check("Câu hỏi, đáp án, lời giải hợp lệ", !bad.length, bad.slice(0, 8).join("; "));
check("Đề thi chỉ tham chiếu câu có thật", !refs.length, refs.join(", "));

/* Phân bố đáp án đúng (tránh dồn về một phương án) */
const pos = [0, 0, 0, 0];
P.subjects.forEach((s) => [...(s.exercises || []), ...((s.advanced && s.advanced.exercises) || [])].forEach((e) => { if (e.options && e.options.length === 4) pos[e.answer]++; }));
const tot = pos.reduce((a, b) => a + b, 0);
check("Đáp án đúng phân bố A/B/C/D = " + pos.join("/"), Math.max(...pos) / tot < 0.5);

/* Lỗi thoát kí tự "\text" → TAB, và công thức KaTeX */
const ctrl = []; strings(P, (s, p) => { if (/[\t\f\b\v]/.test(s)) ctrl.push(p); }, "P");
check("Không có \\t \\f \\b \\v lạc (lỗi viết \\text, \\frac…)", !ctrl.length, ctrl.slice(0, 5).join("; "));
const katex = require(path.join(root, "vendor/katex/katex.min.js"));
const texErr = []; let n = 0; const warn = console.warn; console.warn = () => {};
strings(P, (s, p) => { const re = /\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g; let m; while ((m = re.exec(s))) { n++; try { katex.renderToString(m[1] || m[2], { throwOnError: true, strict: "ignore" }); } catch (e) { texErr.push(p + ": " + e.message.slice(0, 60)); } } }, "P");
console.warn = warn;
check(n + " công thức KaTeX hợp lệ", !texErr.length, texErr.slice(0, 5).join(" | "));

/* Biểu thức của mô phỏng formulaLab tính được bằng bộ tính an toàn */
const sctx = { window: {} }; vm.createContext(sctx);
vm.runInContext(fs.readFileSync(path.join(root, "js/universal-sims.js"), "utf8"), sctx);
const E = sctx.window.UniversalSims.evalArith, simErr = [];
P.subjects.forEach((s) => (s.simulations || []).filter((m) => m.template === "formulaLab").forEach((m) => {
  const v = {}; (m.data.params || []).forEach((p) => { v[p.key] = p.default; });
  try { if (!isFinite(E(m.data.evalExpr, v))) simErr.push(m.title); } catch (e) { simErr.push(m.title + ": " + e.message); }
}));
check("Biểu thức mô phỏng tính được (không dùng new Function)", !simErr.length, simErr.join("; "));

console.log(out.join("\n"));
console.log(failed ? `\n${failed} mục KHÔNG ĐẠT` : "\nTất cả kiểm tra dữ liệu đạt.");
process.exit(failed ? 1 : 0);
