"use strict";
/* ブラウザの中で動く、小さなゲームの共通の部品（canvas・キー・マウス・60回/秒・変数の表・ステージの切り替え）。
   spec: { w, h, title, stages: [{ n, label, note }], reset(stage) → state, update(s, io, stage), draw(ctx, s, stage, io), vars(s, stage) → [[名前, 値]], img: { 名前: パス } }
   io: { keys: Set（"LEFT" など）, mouse: { x, y, down }, pressed: Set（このフレームで、押された瞬間のキー） } */
function makeCanvasGame(host, spec, startStage) {
  const W = spec.w || 800, H = spec.h || 600, stages = spec.stages || [{ n: 1, label: "", note: "" }];
  const tabList = spec.tabs || (stages.length > 1 ? stages : []);   // spec.tabs: タブにする段階だけを選ぶ（[] ならタブなし）
  host.innerHTML = `${tabList.length ? '<div class="opbtns cg-tabs" role="group" aria-label="どこまで作るか"></div>' : ""}<div class="stage" style="margin-top:10px"><div class="panel"><h3>ゲーム画面（ここをクリックしてから、キーを押す）</h3><div class="winframe"><div class="wintitle"><span class="dots3">● ● ●</span><span>${spec.title || ""}</span></div>
    <canvas class="cg-canvas" tabindex="0" width="${W}" height="${H}" style="width:100%;display:block;background:#000;outline:none"></canvas></div>
    <div class="buttons"><button type="button" class="pause sub">一時停止</button><button type="button" class="restart sub">最初から</button></div></div>
    <div class="panel"><h3>今の変数（コードの変数と同じ値）</h3><table class="kv cg-vars"></table><p class="hint cg-note"></p></div></div>`;
  const cv = host.querySelector("canvas"), ctx = cv.getContext("2d"), varsEl = host.querySelector(".cg-vars"), noteEl = host.querySelector(".cg-note"), tabs = host.querySelector(".cg-tabs");
  const img = {}; Object.entries(spec.img || {}).forEach(([k, src]) => { const i = new Image(); i.src = src; img[k] = i; });
  const io = { keys: new Set(), mouse: { x: W / 2, y: H / 2, down: false }, pressed: new Set(), img };
  const KM = { ArrowUp: "UP", ArrowDown: "DOWN", ArrowLeft: "LEFT", ArrowRight: "RIGHT", " ": "SPACE", Enter: "RETURN" };
  const keyName = (e) => KM[e.key] || (e.key.length === 1 ? e.key.toUpperCase() : e.key);
  cv.addEventListener("keydown", (e) => { const k = keyName(e); if (!io.keys.has(k)) io.pressed.add(k); io.keys.add(k); if (KM[e.key]) e.preventDefault(); });
  cv.addEventListener("keyup", (e) => io.keys.delete(keyName(e)));
  cv.addEventListener("blur", () => io.keys.clear());
  const pos = (e) => { const r = cv.getBoundingClientRect(); io.mouse.x = Math.round((e.clientX - r.left) * W / r.width); io.mouse.y = Math.round((e.clientY - r.top) * H / r.height); };
  cv.addEventListener("mousemove", pos);
  cv.addEventListener("mousedown", (e) => { cv.focus(); pos(e); if (e.button === 0) io.mouse.down = true; });
  const up = () => { io.mouse.down = false; }; addEventListener("mouseup", up);
  let visible = true, stage = startStage || stages[stages.length - 1].n, s, paused = false, dead = false, raf = 0, last = 0, acc = 0;
  const note = () => (stages.find((x) => x.n === stage) || {}).note || "";
  function showVars() {
    varsEl.innerHTML = ""; const rows = spec.vars ? spec.vars(s, stage) : [];
    rows.forEach(([k, v]) => { const r = varsEl.insertRow(); r.insertCell().className = "k"; r.cells[0].textContent = k; r.insertCell().textContent = v; });
  }
  function setStage(n) { stage = n; s = spec.reset(stage); noteEl.textContent = note(); if (tabs) [...tabs.children].forEach((b, i) => b.classList.toggle("on", tabList[i].n === stage)); frame(); }
  function frame() { spec.update(s, io, stage); io.pressed.clear(); ctx.textAlign = "left"; ctx.textBaseline = "alphabetic"; spec.draw(ctx, s, stage, io); showVars(); }
  if (tabs) tabList.forEach((st) => { const b = el("button", "", st.label); b.type = "button"; b.addEventListener("click", () => setStage(st.n)); tabs.appendChild(b); });
  const pb = host.querySelector(".pause"); pb.addEventListener("click", () => { paused = !paused; pb.textContent = paused ? "再開" : "一時停止"; });
  host.querySelector(".restart").addEventListener("click", () => setStage(stage));
  if ("IntersectionObserver" in window) new IntersectionObserver((es) => es.forEach((en) => { visible = en.isIntersecting; })).observe(cv); // 見えていないときは、止めておく
  function loop(t) { if (dead) return; acc += Math.min(t - last, 100); last = t; while (acc >= 1000 / 60) { acc -= 1000 / 60; if (!paused && visible) frame(); } raf = requestAnimationFrame(loop); }
  setStage(stage); raf = requestAnimationFrame((t) => { last = t; loop(t); });
  return { setStage, destroy() { dead = true; cancelAnimationFrame(raf); removeEventListener("mouseup", up); host.innerHTML = ""; } };
}
/* 長方形の重なり（Rect.colliderect と同じ）／結果の文字（画面の幅に収める） */
const rectHit = (a, b) => a.w > 0 && a.h > 0 && b.w > 0 && b.h > 0 && a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
function bigText(ctx, word, x, y, size, color, W) {
  ctx.fillStyle = color; ctx.font = `bold ${size}px sans-serif`; ctx.textBaseline = "top";
  const sx = Math.min(1, (W - 2 * x) / ctx.measureText(word).width); ctx.save(); ctx.translate(x, y); ctx.scale(sx, 1); ctx.fillText(word, 0, 0); ctx.restore();
}
