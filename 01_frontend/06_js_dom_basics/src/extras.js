/* 06_js_dom_basics：HTML → DOM ツリー → 画面。getElementById / querySelector は、ツリーから探す */
(function () {
  const { h, $, put } = WB;
  const tree = [
    ["html", [["head", [["title", []]]], ["body", [["h1#title", []], ["p.lead", []], ["ul#list", [["li.item", []], ["li.item", []], ["li.item", []]]]]]]]
  ];
  const draw = (nodes) => `<ul class="${nodes === tree ? "dt-tree" : ""}">${nodes.map(([n, kids]) => `<li><span class="dt-node" data-n="${n}">${n.replace(/^(\w+)(#.*|\..*)?$/, (m, tag, rest) => `&lt;${tag}${rest ? (rest[0] === "#" ? ` id="${rest.slice(1)}"` : ` class="${rest.slice(1)}"`) : ""}&gt;`)}</span>${kids.length ? draw(kids) : ""}</li>`).join("")}</ul>`;
  const queries = [
    { q: "document.getElementById('title')", sel: "h1#title", ret: "要素が <b>1つ</b>（<code>&lt;h1&gt;</code>）" },
    { q: "document.querySelector('.lead')", sel: "p.lead", ret: "要素が <b>1つ</b>（<code>&lt;p&gt;</code>）" },
    { q: "document.querySelector('li')", sel: "li.item:first", ret: "<b>最初の1つだけ</b>（<code>&lt;li&gt;</code>）" },
    { q: "document.querySelectorAll('.item')", sel: "li.item", ret: "要素が <b>3つ</b>（NodeList）。<code>forEach</code> で1つずつ使う" },
    { q: "document.getElementById('nothing')", sel: "", ret: "見つからない → <b>null</b>（このあと <code>.textContent</code> を書くとエラーになる）" }
  ];
  const el = h(`<div class="wb"><div class="wb-title">🌳 図で見る：ブラウザは、HTMLを「DOMツリー」にして持っている</div>
    <div class="dt-pipe"><span class="step">📄 HTML ファイル</span><span class="arrow">→ ブラウザが読む →</span><span class="step">🌳 DOM ツリー</span><span class="arrow">→ CSS を当てて配置 →</span><span class="step">🖼️ 画面</span><span class="arrow">／ JavaScript は、<b>DOMツリーを書き換えて</b>画面を変える</span></div>
    <div class="wb-pg"><div class="wb-pg-ctl"><b style="font-size:14px">▼ 要素を探してみよう</b>${queries.map((q, i) => `<button class="dt-q" data-i="${i}" style="text-align:left;font-family:ui-monospace,Menlo,monospace;font-size:13px;padding:4px 8px;border:2px solid #adb5bd;border-radius:8px;background:#fff;cursor:pointer">${q.q}</button>`).join("")}</div>
      <div class="wb-pg-out">${draw(tree)}<div class="dt-ret wb-note">👆 ボタンを押すと、ツリーのどの要素が見つかるかが光ります</div></div></div></div>`);
  el.querySelectorAll(".dt-q").forEach((b) => (b.onclick = () => {
    const q = queries[+b.dataset.i];
    el.querySelectorAll(".dt-node").forEach((n) => n.classList.remove("hit"));
    const first = q.sel.endsWith(":first"), sel = q.sel.replace(":first", "");
    const hits = [...el.querySelectorAll(".dt-node")].filter((n) => sel && n.dataset.n === sel);
    (first ? hits.slice(0, 1) : hits).forEach((n) => n.classList.add("hit"));
    el.querySelector(".dt-ret").innerHTML = `<code>${q.q}</code> の結果：${q.ret}`;
  }));
  put(1, el, "top");
})();
