/* 11_js_ui：自分で書くタブ・ドロップダウン・モーダル */
(function () {
  WB.tryits({
 "t1": {
  "title": "✏️ タブ切り替えを、自分で書いてみよう",
  "tailwind": true,
  "html": "<div class=\"flex gap-1\">\n  <button class=\"rounded-t border px-4 py-2 bg-blue-600 text-white\" data-p=\"p1\">概要</button>\n  <button class=\"rounded-t border px-4 py-2\" data-p=\"p2\">使い方</button>\n</div>\n<div class=\"panel border p-3\" id=\"p1\">概要の内容です。</div>\n<div class=\"panel hidden border p-3\" id=\"p2\">使い方の内容です。</div>",
  "js": "const tabs = document.querySelectorAll(\"[data-p]\");\nconst panels = document.querySelectorAll(\".panel\");\n\ntabs.forEach((tab) => {\n  tab.addEventListener(\"click\", () => {\n    tabs.forEach((t) => t.classList.remove(\"bg-blue-600\", \"text-white\"));  // ② すべて外す\n    panels.forEach((p) => p.classList.add(\"hidden\"));\n    tab.classList.add(\"bg-blue-600\", \"text-white\");                         // ③ 押されたものだけ付ける\n    document.querySelector(\"#\" + tab.dataset.p).classList.remove(\"hidden\");\n  });\n});",
  "height": 130,
  "note": "タブを押して、動きを確かめます。仕組みは、<b>classの付け外し</b>だけです。"
 },
 "t2": {
  "title": "✏️ ドロップダウンを、自分で書いてみよう",
  "tailwind": true,
  "html": "<div class=\"relative inline-block\">\n  <button id=\"btn\" class=\"rounded bg-gray-600 px-4 py-2 text-white\">メニュー ▼</button>\n  <ul id=\"menu\" class=\"absolute left-0 mt-1 hidden w-36 rounded border bg-white shadow\">\n    <li><a class=\"block px-3 py-2 hover:bg-gray-100\" href=\"#\">編集</a></li>\n    <li><a class=\"block px-3 py-2 hover:bg-gray-100\" href=\"#\">削除</a></li>\n  </ul>\n</div>",
  "js": "const btn = document.querySelector(\"#btn\");\nconst menu = document.querySelector(\"#menu\");\n\nbtn.addEventListener(\"click\", (event) => {\n  event.stopPropagation();          // 下の「外をクリック」に、伝えない\n  menu.classList.toggle(\"hidden\");\n});\n\ndocument.addEventListener(\"click\", () => {   // メニューの外をクリックしたら閉じる\n  menu.classList.add(\"hidden\");\n});",
  "height": 150
 },
 "t3": {
  "title": "✏️ モーダルを、JavaScriptから開こう",
  "tailwind": true,
  "html": "<button id=\"del\" class=\"rounded bg-red-600 px-3 py-1 text-white\">削除</button>\n<dialog id=\"m\" class=\"m-auto w-72 rounded-lg p-5 backdrop:bg-black/50\">\n  <p id=\"body\" class=\"mb-4\"></p>\n  <form method=\"dialog\"><button class=\"rounded border px-3 py-1\">閉じる</button></form>\n</dialog>",
  "js": "const modal = document.querySelector(\"#m\");\n\ndocument.querySelector(\"#del\").addEventListener(\"click\", () => {\n  document.querySelector(\"#body\").textContent = \"りんごを削除しますか？\";\n  modal.showModal();                // 開く（閉じるときは modal.close()）\n});",
  "height": 220,
  "note": "<code>dialog</code>は、<code>showModal()</code>で開きます。"
 }
});
})();
