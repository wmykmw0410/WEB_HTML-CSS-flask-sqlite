/* 01_frontend 共通：コードを書き換えて「▶ 実行」できる部品。節の中の <div data-tryit="キー"></div> を、この部品に置き換える。
   cfg: { title, html（実行する画面のHTML）, js（最初のコード）, height（画面の高さ）, bootstrap（true でBootstrapのCSS/JSも読む）, tailwind（true でTailwind CSSも読む）, note } */
(function () {
  const BCSS = "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css";
  const TWJ = "https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4";
  const BJS = "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js";
  const st = document.createElement("style");
  st.textContent = `.ti textarea{width:100%;box-sizing:border-box;min-height:120px;background:#212529;color:#f8f9fa;border:0;border-radius:8px;padding:10px 14px;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:15px;line-height:1.6;resize:vertical;tab-size:2}
  .ti iframe{width:100%;border:1px solid #ced4da;border-radius:6px;background:#fff;display:block}
  .ti .ti-log{background:#212529;color:#f1f3f5;border-radius:8px;padding:6px 10px;margin-top:6px;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:14px;min-height:34px;white-space:pre-wrap}
  .ti .ti-log b{font-family:sans-serif;font-size:12px;color:#adb5bd;display:block}.ti .ti-log .err{color:#ff8787}
  .ti .ti-lab{font-size:12px;color:#495057;font-weight:bold;margin:8px 0 2px}`;
  document.head.append(st);
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  function build(cfg) {
    const id = "ti" + Math.random().toString(36).slice(2);
    const el = document.createElement("div");
    el.className = "wb ti";
    el.innerHTML = `<div class="wb-title">${cfg.title || "✏️ 書き換えて、実行してみよう"}</div>
      <div class="ti-lab">コード（書き換えられます）</div><textarea spellcheck="false">${esc(cfg.js || "")}</textarea>
      <div class="wb-ctl"><button class="main ti-run">▶ 実行</button><button class="ti-reset">↺ 元に戻す</button></div>
      ${cfg.html ? '<div class="ti-lab">画面（実行すると、ここが変わります）</div><iframe sandbox="allow-scripts allow-same-origin"></iframe>' : ""}
      <div class="ti-log"><b>🖥️ コンソール（console.log の出力）</b><span class="ti-out"></span></div>
      ${cfg.note ? `<div class="wb-caption">${cfg.note}</div>` : ""}`;
    const ta = el.querySelector("textarea"), out = el.querySelector(".ti-out"), fr = el.querySelector("iframe");
    ta.onkeydown = (e) => { if (e.key === "Tab") { e.preventDefault(); const s = ta.selectionStart; ta.setRangeText("  ", s, ta.selectionEnd, "end"); } };
    const log = (t, cls) => { const d = document.createElement("div"); if (cls) d.className = cls; d.textContent = t; out.append(d); };
    const run = () => {
      out.textContent = "";
      const code = ta.value;
      const base = `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">${cfg.bootstrap ? `<link rel="stylesheet" href="${BCSS}">` : ""}${cfg.tailwind ? `<script src="${TWJ}"><\/script>` : ""}<style>body{margin:8px;font-family:sans-serif}</style>${cfg.html || ""}`;
      const hook = `<script>(function(){const send=(t,c)=>parent.postMessage({tiId:"${id}",text:t,cls:c},"*");const f=(a)=>a.map(x=>typeof x==="object"&&x!==null?(()=>{try{return JSON.stringify(x)}catch(e){return String(x)}})():String(x)).join(" ");console.log=(...a)=>send(f(a));console.error=(...a)=>send(f(a),"err");window.onerror=(m,s,l)=>{send("エラー: "+m+"（"+l+"行目）","err");return true};addEventListener("unhandledrejection",e=>send("エラー: "+(e.reason&&e.reason.message||e.reason),"err"))})()<\/script>`;
      const doc = base + hook + (cfg.bootstrap ? `<script src="${BJS}"><\/script>` : "") + `<script>${code.replace(/<\/script/gi, "<\\/script")}<\/script>`;
      if (fr) { fr.style.height = (cfg.height || 120) + "px"; fr.srcdoc = doc; }
      else { const tmp = document.createElement("iframe"); tmp.style.display = "none"; tmp.setAttribute("sandbox", "allow-scripts allow-same-origin"); el.append(tmp); tmp.srcdoc = doc; setTimeout(() => tmp.remove(), 4000); }
    };
    addEventListener("message", (e) => { if (e.data && e.data.tiId === id) log(e.data.text, e.data.cls); });
    el.querySelector(".ti-run").onclick = run;
    el.querySelector(".ti-reset").onclick = () => { ta.value = cfg.js || ""; run(); };
    setTimeout(run, 0);
    return el;
  }
  WB.tryit = build;
  WB.tryits = (map) => document.querySelectorAll("[data-tryit]").forEach((n) => { const c = map[n.dataset.tryit]; if (c) n.replaceWith(build(c)); else console.warn("tryit: 定義がない", n.dataset.tryit); });
})();
