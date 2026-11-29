"use strict";
/* 位置を動かす（四角・画像）。o: { mode: "move"|"exercise", controls, button, image: { src, w, h }, title } */
function mountAnim(body, o) {
  body.innerHTML = (o.controls ? '<div class="calc-inputs"><label>dx（x の増え方） <input type="number" class="dx" value="1" min="-20" max="20"></label><label>dy <input type="number" class="dy" value="0" min="-20" max="20"></label><label>FPS <input type="number" class="fps" value="60" min="1" max="120"></label></div>' : "") +
    '<div class="ahost" style="margin-top:8px"></div><p class="hint aout"></p><pre class="code acode" style="margin:8px 0"></pre><div class="buttons"><button type="button" class="reset main">' + (o.button ? "動かす" : "最初から") + '</button><button type="button" class="pause sub">一時停止</button></div>';
  const host = body.querySelector(".ahost"), out = body.querySelector(".aout"), code = body.querySelector(".acode"), q = (c) => body.querySelector(c);
  const open = { w: 800, h: 600, title: o.title || (o.mode === "exercise" ? "斜め移動して拡大" : "四角形が横に移動する") };
  let r, timer = null, paused = false, frames = 0;
  const reset = () => { r = o.image ? { x: 100, y: 100, w: o.image.w, h: o.image.h } : { x: 100, y: 100, w: 100, h: 150 }; frames = 0; };
  const num = (c, d) => (q(c) ? parseInt(q(c).value, 10) || 0 : d);
  const draw = () => {
    host.innerHTML = ""; const ops = [{ fill: "WHITE" }, o.image ? { image: [o.image.src, r.x, r.y, r.w, r.h] } : { rect: ["RED", r.x, r.y, r.w, r.h] }, { update: true }];
    host.appendChild(windowView("ウィンドウ", ops, open, ""));
  };
  const tick = () => {
    if (paused) return;
    if (o.mode === "exercise") { frames++; if (frames <= 180) { r.x += 2; r.y += 2; } else { r.w += 2; r.h += 2; } out.textContent = frames <= 180 ? `経過 ${(frames / 60).toFixed(1)} 秒: 斜めに移動中（x=${r.x}, y=${r.y}）` : `3秒たった: 拡大中（幅 ${r.w}, 高さ ${r.h}）`; }
    else { r.x += num(".dx", 1); r.y += num(".dy", 0); out.textContent = `myrect.x = ${r.x}, myrect.y = ${r.y}` + (r.x > 800 || r.x + r.w < 0 ? "（画面の外に出た。x は増え続ける）" : ""); code.textContent = `myrect.x += ${num(".dx", 1)}\n` + (num(".dy", 0) ? `myrect.y += ${num(".dy", 0)}\n` : "") + (o.image ? "screen.blit(img1, myrect)" : `pg.draw.rect(screen, pg.Color("RED"), myrect)`) + `\nclock.tick(${num(".fps", 60)})`; }
    draw();
  };
  const restart = () => { clearInterval(timer); timer = setInterval(tick, 1000 / Math.max(1, Math.min(120, num(".fps", 60)))); };
  q(".reset").addEventListener("click", () => { reset(); paused = false; q(".pause").textContent = "一時停止"; restart(); });
  q(".pause").addEventListener("click", () => { paused = !paused; q(".pause").textContent = paused ? "再開" : "一時停止"; });
  const fps = q(".fps"); if (fps) fps.addEventListener("input", restart);
  reset(); draw();
  if (o.button) out.textContent = "「動かす」をおすと、始まります。"; else restart();
  return { destroy() { clearInterval(timer); } };
}
