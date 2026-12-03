(function () {
  "use strict";
  const app = () => window.StudyAIApp || {};
  const mathify = (el) => { if (app().renderMath) app().renderMath(el); };
  const shuffle = (arr) => { for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; } return arr; };

  /* Tính biểu thức số học an toàn (thay cho new Function: không chạy mã tùy ý, và không bị
     chính sách bảo mật của extension MV3 chặn). Hỗ trợ: số, biến, + − × ÷ (* /), %, ^, ngoặc, PI và các hàm pow/sqrt/abs/round/floor/ceil/min/max. */
  /* Chỉ các hàm toán học an toàn này được phép (viết "pow(a, n)" hoặc "Math.pow(a, n)"). */
  const FUNCS = { pow: Math.pow, sqrt: Math.sqrt, abs: Math.abs, round: Math.round, floor: Math.floor, ceil: Math.ceil, min: Math.min, max: Math.max };
  function evalArith(expr, vars) {
    const src = String(expr);
    let i = 0;
    const peek = () => { while (src[i] === " ") i++; return src[i]; };
    const fail = (m) => { throw new Error(m || "Biểu thức không hợp lệ"); };
    function primary() {
      const c = peek();
      if (c === "(") { i++; const v = sum(); if (peek() !== ")") fail("Thiếu dấu )"); i++; return v; }
      if (c === "-") { i++; return -primary(); }
      if (c === "+") { i++; return primary(); }
      let m = /^\d+(\.\d+)?/.exec(src.slice(i));
      if (m) { i += m[0].length; return Number(m[0]); }
      m = /^[A-Za-z_][A-Za-z0-9_]*(\.[A-Za-z_][A-Za-z0-9_]*)?/.exec(src.slice(i));
      if (m) {
        i += m[0].length;
        const name = m[0].replace(/^Math\./, "");
        if (peek() === "(") {
          if (!Object.prototype.hasOwnProperty.call(FUNCS, name)) fail("Hàm không được hỗ trợ: " + m[0]);
          i++;
          const args = [];
          if (peek() !== ")") { args.push(sum()); while (peek() === ",") { i++; args.push(sum()); } }
          if (peek() !== ")") fail("Thiếu dấu )");
          i++;
          return FUNCS[name].apply(null, args);
        }
        if (name === "PI") return Math.PI;
        if (!Object.prototype.hasOwnProperty.call(vars, m[0])) fail("Biến lạ: " + m[0]);
        return Number(vars[m[0]]);
      }
      return fail();
    }
    function power() { let v = primary(); if (peek() === "^") { i++; v = Math.pow(v, power()); } return v; }
    function product() {
      let v = power();
      for (;;) {
        const c = peek();
        if (c === "*" || c === "×") { i++; v *= power(); }
        else if (c === "/" || c === ":" || c === "÷") { i++; v /= power(); }
        else if (c === "%") { i++; v %= power(); }
        else return v;
      }
    }
    function sum() {
      let v = product();
      for (;;) {
        const c = peek();
        if (c === "+") { i++; v += product(); }
        else if (c === "-" || c === "−") { i++; v -= product(); }
        else return v;
      }
    }
    const v = sum();
    if (peek() !== undefined) fail();
    return v;
  }
  function renderFormulaLab(root, sim) {
    const { params = [], formulaDesc = "", evalExpr = "0", unit = "" } = sim.data;
    const vals = {};
    params.forEach((p) => { vals[p.key] = p.default; });

    root.innerHTML = `
      <div class="card">
        <h3 style="margin-top:0;">${sim.title}</h3>
        <p class="text-muted">${sim.goal}</p>
        <div class="callout info" style="margin-bottom:0.75rem;">${formulaDesc}</div>
        <div class="grid grid-2">
          <div>
            ${params.map((p) => `
              <label style="display:block;margin-bottom:0.65rem;">
                ${p.label}: <strong id="fl-v-${p.key}">${p.default}</strong>
                <input type="range" class="fl-rng" data-k="${p.key}" aria-label="${String(p.label).replace(/<[^>]+>/g, "").replace(/"/g, "&quot;")}" min="${p.min}" max="${p.max}" step="${p.step || 1}" value="${p.default}" style="width:100%;" />
              </label>
            `).join("")}
          </div>
          <div class="card" style="background:var(--surface-2);display:flex;flex-direction:column;justify-content:center;align-items:center;">
            <span class="text-muted">Kết quả tính toán</span>
            <strong id="fl-out" style="font-size:1.8rem;margin-top:0.35rem;">—</strong>
          </div>
        </div>
      </div>
    `;

    const calc = () => {
      try {
        const res = evalArith(evalExpr, vals);
        if (!isFinite(res)) throw new Error("Không xác định");
        root.querySelector("#fl-out").textContent = `${Math.round(res * 1000) / 1000}${unit ? " " + unit : ""}`;
      } catch (e) {
        root.querySelector("#fl-out").textContent = "Lỗi biểu thức";
      }
    };
    root.querySelectorAll(".fl-rng").forEach((inp) => {
      inp.addEventListener("input", () => {
        vals[inp.dataset.k] = Number(inp.value);
        root.querySelector(`#fl-v-${inp.dataset.k}`).textContent = inp.value;
        calc();
      });
    });
    calc();
    mathify(root);
  }

  function renderOrderMatch(root, sim) {
    const correct = sim.data.items || [];
    let pool = shuffle(correct.map((t, i) => ({ t, i })));
    let picked = [];

    const draw = () => {
      root.innerHTML = `
        <div class="card">
          <h3 style="margin-top:0;">${sim.title}</h3>
          <p class="text-muted">${sim.goal}</p>
          <div style="min-height:54px;border:1px dashed var(--border);border-radius:8px;padding:0.5rem;margin-bottom:0.65rem;display:flex;gap:0.4rem;flex-wrap:wrap;">
            ${picked.map((x, idx) => `<button class="btn btn-xs btn-primary om-rem" data-idx="${idx}">${x.t}</button>`).join("") || '<span class="text-muted">Bấm chọn các thẻ bên dưới theo đúng thứ tự...</span>'}
          </div>
          <div style="display:flex;gap:0.4rem;flex-wrap:wrap;margin-bottom:0.65rem;">
            ${pool.map((x, idx) => `<button class="btn btn-xs btn-outline om-add" data-idx="${idx}">${x.t}</button>`).join("")}
          </div>
          <div style="display:flex;gap:0.4rem;">
            <button class="btn btn-sm btn-primary" id="om-check">Kiểm tra</button>
            <button class="btn btn-sm btn-outline" id="om-reset">↺ Đặt lại</button>
          </div>
          <div id="om-fb" style="margin-top:0.6rem;"></div>
        </div>
      `;
      root.querySelectorAll(".om-add").forEach((b) => b.addEventListener("click", () => {
        const it = pool.splice(Number(b.dataset.idx), 1)[0];
        if (it) picked.push(it);   // bấm liên tục/nút cũ: bỏ qua thay vì làm lỗi
        draw();
      }));
      root.querySelectorAll(".om-rem").forEach((b) => b.addEventListener("click", () => {
        const it = picked.splice(Number(b.dataset.idx), 1)[0];
        if (it) pool.push(it);
        draw();
      }));
      root.querySelector("#om-reset").addEventListener("click", () => {
        picked = [];
        pool = shuffle(correct.map((t, i) => ({ t, i })));
        draw();
      });
      root.querySelector("#om-check").addEventListener("click", () => {
        const ok = picked.length === correct.length && picked.every((x, idx) => x.i === idx);
        const right = picked.filter((x, idx) => x.i === idx).length;
        root.querySelector("#om-fb").innerHTML = `<div class="callout ${ok ? "ok" : "warn"}">${ok ? "Chính xác hoàn toàn!" : picked.length < correct.length ? "Em chưa chọn hết các thẻ." : "Thứ tự chưa đúng (" + right + "/" + correct.length + " thẻ đúng vị trí), hãy kiểm tra lại."}</div>`;
      });
      mathify(root);
    };
    draw();
  }

  function renderHotspotCards(root, sim) {
    const cards = sim.data.cards || [];
    root.innerHTML = `
      <div class="card">
        <h3 style="margin-top:0;">${sim.title}</h3>
        <p class="text-muted">${sim.goal}</p>
        <div class="grid grid-3" style="margin-bottom:0.75rem;">
          ${cards.map((c, i) => `
            <div class="card hs-card" data-i="${i}" role="button" tabindex="0" style="text-align:center;cursor:pointer;background:var(--surface-2);">
              <div style="font-size:2rem;">${c.icon || "📌"}</div>
              <strong>${c.title}</strong>
            </div>
          `).join("")}
        </div>
        <div id="hs-detail" class="callout info">Bấm vào một mục ở trên để xem giải thích chi tiết.</div>
      </div>
    `;
    root.querySelectorAll(".hs-card").forEach((el) => {
      const show = () => {
        const c = cards[Number(el.dataset.i)];
        const box = root.querySelector("#hs-detail");
        box.innerHTML = `<strong>${c.icon || ""} ${c.title}:</strong> ${c.detail}`;
        root.querySelectorAll(".hs-card").forEach((x) => x.setAttribute("aria-pressed", x === el ? "true" : "false"));
        mathify(box);
      };
      el.addEventListener("click", show);
      el.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); show(); } });
    });
    mathify(root);
  }

  function renderFlashcards(root, sim) {
    const cards = sim.data.cards || [];
    let i = 0;
    let flip = false;
    const draw = () => {
      const c = cards[i] || { front: "—", back: "—" };
      root.innerHTML = `
        <div class="card">
          <h3 style="margin-top:0;">${sim.title}</h3>
          <div class="card" id="ufc-card" role="button" tabindex="0" aria-label="Thẻ ${i + 1}: bấm để lật" style="text-align:center;cursor:pointer;background:var(--surface-2);min-height:110px;">
            <span class="badge">${i + 1}/${cards.length}</span>
            <h3 style="margin:0.5rem 0;">${flip ? c.back : c.front}</h3>
            <small class="text-muted">(Bấm để lật thẻ)</small>
          </div>
          <div style="display:flex;gap:0.4rem;margin-top:0.65rem;">
            <button class="btn btn-sm btn-outline" id="ufc-prev">◀ Trước</button>
            <button class="btn btn-sm btn-primary" id="ufc-flip">🔄 Lật thẻ</button>
            <button class="btn btn-sm btn-outline" id="ufc-next">Tiếp ▶</button>
          </div>
        </div>
      `;
      root.querySelector("#ufc-card").addEventListener("click", () => { flip = !flip; draw(); });
      root.querySelector("#ufc-card").addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip = !flip; draw(); root.querySelector("#ufc-card").focus(); } });
      root.querySelector("#ufc-flip").addEventListener("click", () => { flip = !flip; draw(); });
      root.querySelector("#ufc-prev").addEventListener("click", () => { i = (i - 1 + cards.length) % cards.length; flip = false; draw(); });
      root.querySelector("#ufc-next").addEventListener("click", () => { i = (i + 1) % cards.length; flip = false; draw(); });
      mathify(root);
    };
    draw();
  }

  window.UniversalSims = {
    evalArith,
    render(sim, container) {
      const map = {
        formulaLab: renderFormulaLab,
        orderMatch: renderOrderMatch,
        hotspotCards: renderHotspotCards,
        flashcards: renderFlashcards
      };
      (map[sim.template] || renderHotspotCards)(container, sim);
    }
  };
})();
