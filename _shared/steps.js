"use strict";
/* 「ステップN.」の見出しごとに、「動作 → ステップ → コード」の3つの details にする。
   demoFor(key, n) は、動作のデモを作る関数 (host) => { destroy() } を返す（なければ null。動作は出ない）。
   key は「親の見出し#N」（親の見出しがなければ「#N」）。
   コード = ソースコードのブロック / ステップ = それ以外の説明。「サンプル:」「練習:」「ここまでで」以降は、そのまま下に残す。 */
function addStepSections(root, demoFor) {
  let openDemo = null;
  const isHead = (e) => e.tagName === "H3" || e.tagName === "H4";
  const isStep = (e) => isHead(e) && /^(ステップ|step)\d+[.．]/i.test(e.textContent);
  const TRAIL = /^(サンプル|練習|ここまでで|問題)/;
  const section = (title, cls) => { const d = document.createElement("details"); d.className = "stepsec " + cls; const sm = document.createElement("summary"); sm.textContent = title; d.appendChild(sm); return d; };
  root.querySelectorAll(".doc").forEach((doc) => {
    let parent = doc.firstElementChild && doc.firstElementChild.dataset && doc.firstElementChild.dataset.parent ? doc.firstElementChild.dataset.parent : "";
    [...doc.children].forEach((h) => {
      if (h.tagName === "H3" && !isStep(h)) parent = h.textContent.trim();
      if (!isStep(h)) return;
      const n = parseInt(h.textContent.match(/^(?:ステップ|step)(\d+)/i)[1], 10), key = parent + "#" + n;
      const items = []; for (let e = h.nextElementSibling; e && !isHead(e); e = e.nextElementSibling) items.push(e);
      const cut = items.findIndex((e) => e.tagName === "P" && TRAIL.test(e.textContent.trim()));
      const body = cut < 0 ? items : items.slice(0, cut), trail = cut < 0 ? [] : items.slice(cut);
      const how = [], code = [];
      body.forEach((e) => {
        if (e.tagName === "DETAILS") {
          const prev = how.length ? how[how.length - 1] : null;
          if (prev && prev.tagName === "P" && /:$/.test(prev.textContent.trim())) code.push(how.pop());
          [...e.children].filter((c) => c.tagName !== "SUMMARY").forEach((c) => code.push(c)); e.remove();
        } else if (e.tagName === "PRE") code.push(e); else how.push(e);
      });
      const out = [];
      const mk = demoFor ? demoFor(key, n) : null;
      if (mk) {
        const demo = section("動作", "demo"), host = document.createElement("div"); host.className = "demohost"; demo.appendChild(host);
        let game = null;
        demo.addEventListener("toggle", () => {
          if (demo.open) { if (openDemo && openDemo !== demo) openDemo.open = false; openDemo = demo; game = mk(host); }
          else if (game) { if (game.destroy) game.destroy(); host.innerHTML = ""; game = null; if (openDemo === demo) openDemo = null; }
        });
        out.push(demo);
      }
      if (how.length) { const d = section("ステップ", "how"); how.forEach((e) => d.appendChild(e)); out.push(d); }
      if (code.length) { const d = section("コード", "code"); code.forEach((e) => d.appendChild(e)); out.push(d); }
      let ref = h; out.concat(trail).forEach((e) => { ref.after(e); ref = e; });
    });
  });
}
