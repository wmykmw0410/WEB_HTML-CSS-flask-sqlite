"use strict";
/* ブラウザで、キーボード・マウスを使って試すデモの、共通の部品（画面と出力の欄・キーの監視・60回/秒のくり返し） */
const OPENWIN = (t) => ({ w: 800, h: 600, title: t });
const KEYMAP = { ArrowUp: "UP", ArrowDown: "DOWN", ArrowLeft: "LEFT", ArrowRight: "RIGHT", " ": "SPACE", Enter: "RETURN" };
/* 画面と、出力の欄（print の結果）を作る */
function shell(body, o) {
  body.innerHTML = `<div class="kopts">${o.opts || ""}</div><div class="stage" style="margin-top:8px"><div class="panel"><h3>ウィンドウ（${o.focus ? "ここをクリックしてから、キーを押す" : "マウスを動かす・押す"}）</h3><div class="khost" tabindex="0" style="outline:none"></div></div>
    <div class="panel"><h3>${o.logTitle || "出力（print の結果）"}</h3><div class="out chat klog" style="min-height:8em;max-height:16em;overflow:auto"></div><p class="hint kinfo"></p></div></div>`;
  const host = body.querySelector(".khost"), log = body.querySelector(".klog"), info = body.querySelector(".kinfo");
  const sh = { body, host, info, lines: 0,
    show(ops, title, note) { host.innerHTML = ""; host.appendChild(windowView("ウィンドウ", ops, OPENWIN(title), note || "")); },
    say(t) { log.appendChild(el("div", "", t)); sh.lines++; while (log.childElementCount > 40) log.removeChild(log.firstChild); log.scrollTop = log.scrollHeight; },
    clear() { log.innerHTML = ""; },
    opt(cls) { return body.querySelector(cls); },
    pos(e) { const svg = host.querySelector("svg"); if (!svg) return null; const r = svg.getBoundingClientRect(); return [Math.round((e.clientX - r.left) * 800 / r.width), Math.round((e.clientY - r.top) * 600 / r.height)]; } };
  return sh;
}
const keyWatcher = (host) => {
  const down = new Set();
  host.addEventListener("keydown", (e) => { const k = KEYMAP[e.key]; if (k) { down.add(k); e.preventDefault(); } });
  host.addEventListener("keyup", (e) => { const k = KEYMAP[e.key]; if (k) down.delete(k); });
  host.addEventListener("blur", () => down.clear());
  return down;
};
const every60 = (fn) => { const t = setInterval(fn, 1000 / 60); return { destroy() { clearInterval(t); } }; };
const cb = (cls, label, on) => `<label style="margin-right:14px"><input type="checkbox" class="${cls}"${on ? " checked" : ""}> ${label}</label>`;

