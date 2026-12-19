/* 06_js_dom_basics：書き換えて画面が変わる部品 */
(function () {
  const { put, playground, stepper, explorer } = WB;

  WB.tryits({
 "t1": {
  "title": "✏️ 探して、書き換えてみよう",
  "html": "<h1 id=\"title\">もとの見出し</h1>\n<p class=\"lead\">もとの文章です。</p>",
  "js": "const title = document.querySelector(\"#title\");\ntitle.textContent = \"新しい見出し\";\n\nconst lead = document.querySelector(\".lead\");\nlead.textContent = \"文章も書き換えました。\";",
  "height": 100,
  "note": "文字を変えて、「▶ 実行」を押します。セレクタを間違えると、Consoleにエラーが出ます。"
 },
 "t2": {
  "title": "✏️ 1つ探す・まとめて探す",
  "html": "<ul>\n  <li class=\"item\">りんご</li>\n  <li class=\"item\">みかん</li>\n  <li class=\"item\">ぶどう</li>\n</ul>",
  "js": "const first = document.querySelector(\".item\");\nfirst.textContent = \"【最初】\" + first.textContent;\n\nconst all = document.querySelectorAll(\".item\");\nconsole.log(all.length);\nall.forEach((li) => {\n  li.textContent = li.textContent + \" ✔\";\n});",
  "height": 130
 },
 "t3": {
  "title": "✏️ class を付け外ししてみよう",
  "html": "<style>.box{padding:10px;border:2px solid #74c0fc;border-radius:8px;margin:6px 0}.active{background:#ffd8a8;font-weight:bold}.hidden{display:none}</style>\n<div class=\"box\" id=\"a\">箱A</div>\n<div class=\"box hidden\" id=\"b\">箱B（最初は隠れている）</div>\n<div class=\"box\" id=\"c\">箱C</div>",
  "js": "const a = document.querySelector(\"#a\");\nconst b = document.querySelector(\"#b\");\n\na.classList.add(\"active\");        // 目立たせる\nb.classList.remove(\"hidden\");     // 現す\nconsole.log(a.classList.contains(\"active\"));",
  "height": 170
 },
 "t4": {
  "title": "✏️ 文字と属性を書き換える",
  "html": "<a id=\"link\" href=\"https://example.com\">リンク</a>\n<p><img id=\"pic\" alt=\"青い四角\" width=\"60\" height=\"40\" src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='40'%3E%3Crect width='60' height='40' fill='%2374c0fc'/%3E%3C/svg%3E\"></p>",
  "js": "const link = document.querySelector(\"#link\");\nlink.textContent = \"MDNを開く\";\nlink.href = \"https://developer.mozilla.org/ja/\";\n\nconst pic = document.querySelector(\"#pic\");\npic.alt = \"書き換えた説明\";\nconsole.log(pic.getAttribute(\"alt\"));",
  "height": 110
 },
 "t5": {
  "title": "✏️ わざとエラーを出して、メッセージを読もう",
  "html": "<p id=\"msg\">メッセージ</p>",
  "js": "const el = document.querySelector(\"#massage\");   // 綴りが違う（msg が正しい）\nconsole.log(el);                                   // null と出る\nel.textContent = \"書き換え\";                       // ここでエラーになる",
  "height": 60,
  "note": "Consoleに出るエラーを読んで、<code>#massage</code>を<code>#msg</code>に直して、もう一度実行します。"
 }
});
})();
