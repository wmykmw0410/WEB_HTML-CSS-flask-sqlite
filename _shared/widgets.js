/* Webのしくみ用の部品：ノードの間を飛ぶアニメーション（makeFlow）・クリックで説明が出る文字（explorer）・差し込み位置（put）。章ごとの src/extras.js が使う。ライブラリは使わない */
window.WB = (function () {
  const $ = (s, r = document) => r.querySelector(s);
  const h = (html) => { const d = document.createElement("div"); d.innerHTML = html.trim(); return d.firstElementChild; };
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  /* 節の探し方：数字なら「N. ○○」の節、文字なら見出しにその文字を含む節（.q > h2）。 */
  function secOf(key) {
    const hs = [...document.querySelectorAll(".q > h2")];
    const hit = typeof key === "number" ? hs.find((x) => new RegExp("^\\s*[^\\d\\s]{0,4}\\s*" + key + "\\.").test(x.textContent)) : hs.find((x) => x.textContent.includes(key));
    return hit ? hit.parentElement : null;
  }
  /* 差し込み：where = "top"（最初の段落のあと） / "end"（節の最後） / "beforeTable" / "afterPre:N" / {after: "見出しの文字", tag: "pre"}（その見出しの次の pre/table などのあと） */
  function put(key, el, where) {
    const sec = secOf(key); const doc = sec && sec.querySelector(".doc");
    if (!doc) { console.warn("WB.put: 節が見つからない", key); return; }
    if (where === "end") doc.append(el);
    else if (where === "beforeTable") { const t = $("table", doc); t ? t.before(el) : doc.append(el); }
    else if (typeof where === "string" && where.startsWith("afterPre:")) { const p = doc.querySelectorAll("pre")[+where.split(":")[1]]; p ? p.after(el) : doc.append(el); }
    else if (where && where.after) {
      const head = [...doc.querySelectorAll("h3,h4")].find((x) => x.textContent.includes(where.after));
      if (!head) { console.warn("WB.put: 見出しが見つからない", where.after); doc.append(el); return; }
      let n = head.nextElementSibling;
      while (n && !/^H[1-6]$/.test(n.tagName) && !n.matches(where.tag || "pre")) n = n.nextElementSibling;
      n && !/^H[1-6]$/.test(n.tagName) ? n.after(el) : (n ? n.before(el) : doc.append(el));
    } else {   // 節の先頭。最初の要素が段落ならその後ろ、見出しなどなら、その前
      const first = [...doc.children].find((c) => !c.classList.contains("anchor"));
      first ? (first.tagName === "P" ? first.after(el) : first.before(el)) : doc.append(el);
    }
  }

  /* ---------- 共通：ノードの間を、パケット（絵文字）が飛ぶアニメーション ---------- */
  function makeFlow(host, cfg) {
    const nodes = cfg.nodes.map((n) => `<div class="wb-node" data-id="${n.id}"><div class="wb-emoji">${n.emoji}</div><div class="wb-name">${n.name}</div><div class="wb-sub">${n.sub || ""}</div></div>`).join("");
    const root = h(`<div class="wb"><div class="wb-title">${cfg.title}</div>
      <div class="wb-stage">${nodes}</div>
      <div class="wb-caption">▶ を押すと始まります</div>
      <div class="wb-ctl"><button class="main wb-play">▶ 再生</button><button class="wb-next">次へ ▷</button><button class="wb-reset">↺ 最初から</button><span class="wb-step"></span></div></div>`);
    host.replaceWith(root);
    const stage = $(".wb-stage", root), cap = $(".wb-caption", root), stepLabel = $(".wb-step", root);
    let idx = 0, token = 0;
    const pos = (id) => { const n = $(`[data-id="${id}"] .wb-emoji`, stage).getBoundingClientRect(), s = stage.getBoundingClientRect(); return { x: n.left - s.left + n.width / 2, y: n.top - s.top + n.height / 2 }; };
    const api = {
      async send(from, to, emoji, label, opt = {}) {
        const a = pos(from), b = pos(to), my = token;
        const p = h(`<div class="wb-packet"><span>${emoji}</span><small>${label || ""}</small></div>`);
        stage.append(p);
        const dy = opt.lane || 0;
        const anim = p.animate([{ transform: `translate(${a.x}px,${a.y + dy}px)`, opacity: 0.2 }, { transform: `translate(${a.x}px,${a.y + dy}px)`, opacity: 1, offset: 0.1 }, { transform: `translate(${b.x}px,${b.y + dy}px)`, opacity: 1, offset: 0.9 }, { transform: `translate(${b.x}px,${b.y + dy}px)`, opacity: 0.2 }], { duration: opt.ms || 1100, easing: "ease-in-out", fill: "forwards" });
        await anim.finished.catch(() => {});
        if (!opt.keep) p.remove(); else p.classList.add("kept");
        return my === token;
      },
      say(node, text) { const n = $(`[data-id="${node}"]`, stage); const b = h(`<div class="wb-bubble">${text}</div>`); n.append(b); return b; },
      mark(node, on) { $(`[data-id="${node}"]`, stage).classList.toggle("hot", on !== false); },
      clearAll() { stage.querySelectorAll(".wb-packet,.wb-bubble").forEach((x) => x.remove()); stage.querySelectorAll(".hot").forEach((x) => x.classList.remove("hot")); }
    };
    const setCap = (i) => { cap.innerHTML = `<b>${i + 1}.</b> ${cfg.steps[i].text}`; stepLabel.textContent = `${i + 1} / ${cfg.steps.length}`; };
    async function runStep(i) { const my = token; api.clearAll(); setCap(i); await cfg.steps[i].run(api); return my === token; }
    $(".wb-next", root).onclick = async () => { token++; if (idx >= cfg.steps.length) idx = 0; await runStep(idx); idx++; };
    $(".wb-reset", root).onclick = () => { token++; idx = 0; api.clearAll(); cap.textContent = "▶ を押すと始まります"; stepLabel.textContent = ""; };
    $(".wb-play", root).onclick = async () => { token++; const my = token; api.clearAll(); idx = 0; for (let i = 0; i < cfg.steps.length; i++) { if (!(await runStep(i)) || my !== token) return; idx = i + 1; await sleep(500); } };
    return root;
  }

  /* ---------- 共通：クリックで説明が出る「部品つきの文字」 ---------- */
  function explorer(title, lines, parts) {   // lines: [[{t:"文字", k:"キー"}...]]（改行は "\n"）  parts: {キー:[色, 名前, 説明]}
    const code = lines.map((line) => line.map((s) => (typeof s === "string" ? s.replace(/</g, "&lt;") : `<span class="wb-seg c${parts[s.k][0]}" data-k="${s.k}" tabindex="0">${s.t.replace(/</g, "&lt;")}</span>`)).join("")).join("\n");
    const el = h(`<div class="wb"><div class="wb-title">${title}</div><pre class="wb-code">${code}</pre><div class="wb-explain">👆 色のついた部分を、クリック（またはタップ）すると、説明が出ます</div></div>`);
    const box = $(".wb-explain", el);
    el.querySelectorAll(".wb-seg").forEach((s) => {
      const show = () => { el.querySelectorAll(".wb-seg").forEach((x) => x.classList.toggle("on", x === s)); const [c, name, desc] = parts[s.dataset.k]; box.className = `wb-explain c${c}`; box.innerHTML = `<b>${name}</b>　${desc}`; };
      s.onclick = show; s.onkeydown = (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); show(); } }; s.onmouseenter = show;
    });
    return el;
  }


  /* ---------- プログラムを、1行ずつ動かして見せる（変数の箱・出力つき） ----------
     cfg: { title, code: ["1行目", ...], steps: [{ line: 行番号(0始まり), vars: {名前: 値}, out: ["出力", ...], note: "説明" }] } */
  function stepper(cfg) {
    const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
    const el = h(`<div class="wb"><div class="wb-title">${cfg.title}</div>
      <div class="wb-step-grid"><pre class="wb-code wb-lines">${cfg.code.map((l, i) => `<span class="wb-ln" data-i="${i}">${esc(l) || " "}</span>`).join("")}</pre>
        <div class="wb-side"><div class="wb-vars"></div><div class="wb-out"><b>🖥️ コンソール</b><div class="wb-outbody"></div></div></div></div>
      <div class="wb-caption">▶ 次へ を押すと、1行ずつ進みます</div>
      <div class="wb-ctl"><button class="wb-back">◁ 戻る</button><button class="main wb-fwd">次へ ▷</button><button class="wb-reset">↺ 最初から</button><span class="wb-step"></span></div></div>`);
    let i = -1;
    const render = () => {
      el.querySelectorAll(".wb-ln").forEach((x) => x.classList.toggle("cur", i >= 0 && +x.dataset.i === cfg.steps[i].line));
      const s = i >= 0 ? cfg.steps[i] : { vars: {}, out: [], note: "▶ 次へ を押すと、1行ずつ進みます" };
      const vars = s.vars || {}, prev = i > 0 ? (cfg.steps[i - 1].vars || {}) : {};
      el.querySelector(".wb-vars").innerHTML = Object.keys(vars).length ? Object.entries(vars).map(([k, v]) => `<div class="wb-var${prev[k] === undefined || String(prev[k]) !== String(v) ? " chg" : ""}"><span>${esc(k)}</span><b>${esc(v)}</b></div>`).join("") : '<div class="wb-sub">（変数は、まだありません）</div>';
      el.querySelector(".wb-outbody").innerHTML = (s.out || []).map((o) => `<div>${esc(o)}</div>`).join("") || '<div class="wb-sub">（出力なし）</div>';
      el.querySelector(".wb-caption").innerHTML = s.note || "";
      el.querySelector(".wb-step").textContent = i >= 0 ? `${i + 1} / ${cfg.steps.length}` : "";
    };
    const go = (d) => { i = Math.max(-1, Math.min(cfg.steps.length - 1, i + d)); render(); };
    el.querySelector(".wb-fwd").onclick = () => go(1); el.querySelector(".wb-back").onclick = () => go(-1);
    el.querySelector(".wb-reset").onclick = () => { i = -1; render(); };
    render();
    return el;
  }

  /* 数値スライダー・選択肢などの操作部品を並べて、変えるたびに render(values) を呼ぶ（スタイルの実験場） */
  function playground(cfg) {
    const el = h(`<div class="wb"><div class="wb-title">${cfg.title}</div><div class="wb-pg"><div class="wb-pg-ctl"></div><div class="wb-pg-out"></div></div><pre class="wb-code wb-pg-code"></pre></div>`);
    const ctl = $(".wb-pg-ctl", el), out = $(".wb-pg-out", el), code = $(".wb-pg-code", el);
    const vals = {};
    cfg.controls.forEach((c) => {
      vals[c.id] = c.value;
      const row = h(`<label class="wb-field"><span>${c.label}</span></label>`);
      let inp;
      if (c.type === "range") { inp = h(`<input type="range" min="${c.min}" max="${c.max}" value="${c.value}">`); const o = h(`<output>${c.value}${c.unit || ""}</output>`); row.append(inp, o); inp.oninput = () => { vals[c.id] = +inp.value; o.textContent = inp.value + (c.unit || ""); draw(); }; }
      else { inp = h(`<select>${c.options.map((o) => `<option${o === c.value ? " selected" : ""}>${o}</option>`).join("")}</select>`); row.append(inp); inp.onchange = () => { vals[c.id] = inp.value; draw(); }; }
      ctl.append(row);
    });
    function draw() { const r = cfg.render(vals); out.innerHTML = r.html; code.textContent = r.code; }
    draw();
    return el;
  }
  return { $, h, sleep, put, secOf, makeFlow, explorer, stepper, playground };
})();
