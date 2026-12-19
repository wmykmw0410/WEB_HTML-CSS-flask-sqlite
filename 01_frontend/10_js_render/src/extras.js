/* 10_js_render：配列メソッドと、データからの画面作り */
(function () {
  const { put, playground, stepper, explorer } = WB;

  WB.tryits({
 "t1": {
  "title": "✏️ filter・map・find・sort を試そう",
  "js": "const works = [\n  { title: \"電卓アプリ\", tag: \"JS\", year: 2025 },\n  { title: \"ToDoリスト\", tag: \"JS\", year: 2026 },\n  { title: \"自己紹介ページ\", tag: \"HTML\", year: 2024 }\n];\n\nconsole.log(works.filter((w) => w.tag === \"JS\"));\nconsole.log(works.map((w) => w.title));\nconsole.log(works.find((w) => w.year === 2026));\nconsole.log([...works].sort((a, b) => b.year - a.year).map((w) => w.title));",
  "note": "条件を書き換えて、結果が変わるのを確かめます。"
 },
 "t2": {
  "title": "✏️ データから、カードを作ろう",
  "tailwind": true,
  "html": "<div class=\"grid grid-cols-1 gap-2 md:grid-cols-3\" id=\"list\"></div>",
  "js": "const works = [\n  { title: \"電卓アプリ\", tag: \"JS\", year: 2025 },\n  { title: \"ToDoリスト\", tag: \"JS\", year: 2026 },\n  { title: \"自己紹介ページ\", tag: \"HTML\", year: 2024 }\n];\n\nconst html = works.map((w) => `\n  <div class=\"rounded-lg border border-gray-200 bg-white p-4 shadow-sm\">\n    <h2 class=\"font-bold\">${w.title}</h2>\n    <span class=\"inline-block rounded bg-gray-600 px-2 py-0.5 text-xs text-white\">${w.tag}</span>\n  </div>`).join(\"\");\ndocument.querySelector(\"#list\").innerHTML = html;",
  "height": 130,
  "note": "データを1件足して、「▶ 実行」を押すと、カードが増えます。"
 },
 "t3": {
  "title": "✏️ ボタンで絞り込もう",
  "tailwind": true,
  "html": "<div class=\"mb-2 flex gap-2\"><button class=\"rounded border border-blue-600 px-2 py-1 text-sm text-blue-600 hover:bg-blue-50\" data-tag=\"\">すべて</button> <button class=\"rounded border border-blue-600 px-2 py-1 text-sm text-blue-600 hover:bg-blue-50\" data-tag=\"JS\">JS</button> <button class=\"rounded border border-blue-600 px-2 py-1 text-sm text-blue-600 hover:bg-blue-50\" data-tag=\"HTML\">HTML</button></div>\n<div class=\"grid grid-cols-1 gap-2 md:grid-cols-3\" id=\"list\"></div>",
  "js": "const works = [\n  { title: \"電卓アプリ\", tag: \"JS\", year: 2025 },\n  { title: \"ToDoリスト\", tag: \"JS\", year: 2026 },\n  { title: \"自己紹介ページ\", tag: \"HTML\", year: 2024 }\n];\n\nfunction render(items) {\n  document.querySelector(\"#list\").innerHTML = items.map((w) => `\n    <div class=\"rounded-lg border border-gray-200 bg-white p-4 shadow-sm\">${w.title}（${w.tag}）</div>`).join(\"\");\n}\nrender(works);\n\ndocument.querySelectorAll(\"button[data-tag]\").forEach((btn) => {\n  btn.addEventListener(\"click\", () => {\n    const tag = btn.dataset.tag;\n    render(tag === \"\" ? works : works.filter((w) => w.tag === tag));\n  });\n});",
  "height": 170,
  "note": "ボタンの<code>data-tag</code>の値で、絞り込む種類を決めています。"
 }
});
})();
