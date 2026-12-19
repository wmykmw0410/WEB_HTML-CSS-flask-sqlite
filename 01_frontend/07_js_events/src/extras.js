/* 07_js_events：イベントの読み方の図と、操作できる部品 */
(function () {
  const { put, playground, stepper, explorer } = WB;
  put(1, explorer("🔍 addEventListener の読み方：色のついた部分を、クリックしてみよう", [
    [{ t: "button", k: "el" }, ".addEventListener(", { t: '"click"', k: "type" }, ", ", { t: "() => {\n  console.log(\"押されました\");\n}", k: "fn" }, ");"]
  ], {
    el: [1, "どの要素に？", "<code>querySelector</code>で探した要素。この要素に対する操作を、待ちます"],
    type: [2, "どの出来事を？", "イベントの種類。<code>\"click\"</code>・<code>\"input\"</code>・<code>\"keydown\"</code>など"],
    fn: [3, "何をする？", "ハンドラ（コールバック関数）。<b>出来事が起きたときに</b>、この中身が動きます"]
  }), "afterPre:0");
  WB.tryits({
 "t1": {
  "title": "✏️ ボタンを押すと、文字が変わる",
  "html": "<button id=\"btn\">押してください</button>\n<p id=\"msg\">まだ押されていません</p>",
  "js": "const btn = document.querySelector(\"#btn\");\nconst msg = document.querySelector(\"#msg\");\n\nbtn.addEventListener(\"click\", () => {\n  msg.textContent = \"押されました！\";\n  console.log(\"クリック\");\n});",
  "height": 90,
  "note": "画面のボタンを押してみます。メッセージの文字を、書き換えて、「▶ 実行」を押し直します。"
 },
 "t2": {
  "title": "✏️ 入力すると、文字数が変わる",
  "html": "<input id=\"memo\" placeholder=\"何か入力してください\">\n<p><span id=\"len\">0</span>文字</p>",
  "js": "const memo = document.querySelector(\"#memo\");\nconst len = document.querySelector(\"#len\");\n\nmemo.addEventListener(\"input\", () => {\n  len.textContent = memo.value.length;\n});",
  "height": 90,
  "note": "画面の入力欄に、文字を入力します。"
 },
 "t3": {
  "title": "✏️ event で、何が起きたかを調べる",
  "html": "<ul id=\"list\">\n  <li>りんご</li>\n  <li>みかん</li>\n  <li>ぶどう</li>\n</ul>\n<input id=\"key\" placeholder=\"キーを押してください\">",
  "js": "const list = document.querySelector(\"#list\");\nlist.addEventListener(\"click\", (event) => {\n  console.log(\"押された要素：\", event.target.textContent);\n  event.target.textContent += \" ✔\";\n});\n\ndocument.querySelector(\"#key\").addEventListener(\"keydown\", (event) => {\n  console.log(\"押されたキー：\", event.key);\n});",
  "height": 170,
  "note": "リストの項目を押したり、入力欄でキーを押したりして、Consoleの出力を見ます。"
 }
});
})();
