/* 01_html_basics：要素・タグ・属性（クリックで説明）と、HTMLの木（ツリー）の図 */
(function () {
  const { h, put, explorer } = WB;

  put(2, explorer("🔍 要素・タグ・属性：色のついた部分を、クリックしてみよう", [
    [{ t: '<a href="/memos" target="_blank">', k: "open" }, { t: "メモ一覧", k: "body" }, { t: "</a>", k: "close" }]
  ], {
    open: [1, "開始タグ（と属性）", "<code>a</code>はタグの名前。<code>href</code>・<code>target</code>が<b>属性</b>で、<code>名前=\"値\"</code>の形。リンクの行き先や、開き方を指定します"],
    body: [2, "内容", "画面に表示される文字です"],
    close: [3, "終了タグ", "要素の終わりを示す印。<code>/</code>が付きます。全体（開始タグ〜終了タグ）で<b>要素</b>になります"]
  }), "afterPre:0");

  /* 3節：HTMLの木 */
  const node = (label, children, cls) =>
    `<div style="display:flex;flex-direction:column;align-items:center"><div class="${cls || ""}" style="border:2px solid #74c0fc;background:#e7f5ff;border-radius:8px;padding:4px 10px;font-size:14px;white-space:nowrap">${label}</div>` +
    (children && children.length ? `<div style="width:2px;height:12px;background:#adb5bd"></div><div style="display:flex;gap:14px;align-items:flex-start;border-top:2px solid #adb5bd;padding-top:12px">${children.join("")}</div>` : "") + `</div>`;
  const tree = h(`<div class="wb"><div class="wb-title">🌳 HTMLの木（ツリー）：入れ子が、そのまま木になる</div>
    <div style="display:flex;gap:24px;flex-wrap:wrap;align-items:flex-start;padding:8px">
      <pre class="wb-code" style="margin:0">&lt;body&gt;
  &lt;ul&gt;
    &lt;li&gt;りんご&lt;/li&gt;
    &lt;li&gt;みかん&lt;/li&gt;
  &lt;/ul&gt;
&lt;/body&gt;</pre>
      <div style="overflow:auto">${node("body", [node('ul', [node('li<br>りんご'), node('li<br>みかん')])])}</div>
    </div>
    <div class="wb-explain">上が<b>親</b>、下が<b>子</b>です。<code>ul</code>の子が、2つの<code>li</code>です。</div></div>`);
  put(3, tree, "afterPre:0");
})();
