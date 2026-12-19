/* 09_js_dom：作る・加える・消す */
(function () {
  const { put, playground, stepper, explorer } = WB;
  put(1, stepper({
    title: "👣 要素を作って、木に加える",
    code: ['const li = document.createElement("li");', 'li.textContent = "ぶどう";', 'document.querySelector("#list").append(li);'],
    steps: [
      { line: 0, vars: { li: "<li></li>（まだ画面に無い）" }, out: [], note: "新しい<code>li</code>要素を作る。<b>まだ、画面には出ません</b>" },
      { line: 1, vars: { li: "<li>ぶどう</li>（まだ画面に無い）" }, out: [], note: "中身の文字を入れる" },
      { line: 2, vars: { li: "<li>ぶどう</li>（画面に出た）" }, out: [], note: "<code>#list</code>の最後に加える。<b>はじめて、画面に出ます</b>" }]
  }), "afterPre:0");
  WB.tryits({
 "t1": {
  "title": "✏️ 要素を作って、追加しよう",
  "html": "<ul id=\"list\">\n  <li>りんご</li>\n  <li>みかん</li>\n</ul>",
  "js": "const list = document.querySelector(\"#list\");\n\nconst li = document.createElement(\"li\");\nli.textContent = \"ぶどう\";\nlist.append(li);\n\nconst first = document.createElement(\"li\");\nfirst.textContent = \"【先頭】もも\";\nlist.prepend(first);",
  "height": 140
 },
 "t2": {
  "title": "✏️ 要素を削除しよう",
  "html": "<ul id=\"list\">\n  <li>りんご</li>\n  <li>みかん</li>\n</ul>",
  "js": "const items = document.querySelectorAll(\"#list li\");\nitems[0].remove();        // 最初の項目を消す\nconsole.log(document.querySelectorAll(\"#list li\").length);",
  "height": 110,
  "note": "<code>items[0]</code>を<code>items[1]</code>に変えると、どうなるか試します。"
 },
 "t3": {
  "title": "✏️ 親にハンドラを付けて、押した項目を消そう",
  "html": "<ul id=\"list\">\n  <li>りんご</li>\n  <li>みかん</li>\n  <li>ぶどう</li>\n</ul>\n<button id=\"add\">追加</button>",
  "js": "const list = document.querySelector(\"#list\");\nlet n = 1;\n\n// 親に1つだけ付ける\nlist.addEventListener(\"click\", (event) => {\n  const li = event.target.closest(\"li\");\n  if (li) li.remove();\n});\n\n// あとから追加した項目も、押すと消える\ndocument.querySelector(\"#add\").addEventListener(\"click\", () => {\n  const li = document.createElement(\"li\");\n  li.textContent = \"追加\" + n++;\n  list.append(li);\n});",
  "height": 190,
  "note": "項目を押すと消えます。「追加」で増やした項目も、押すと消えます。"
 }
});
})();
