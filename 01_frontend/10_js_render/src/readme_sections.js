/* この章のページの文章データ。このファイルを直接編集する */
const README_TITLE = "10 データから画面を作る";
const README_NAV = "前の章：<a href=\"../../09_js_dom/src/index.html\">09_js_dom</a> ／ 次の章：<a href=\"../../11_js_ui/src/index.html\">11_js_ui</a>";
const README_LEAD = "<p>この章のゴールは、<b>配列のデータから、画面を作る</b>ことです。HTMLに1つずつ書く代わりに、<b>データ（配列）を用意して、JavaScriptで繰り返し表示</b>します。データを変えるだけで、画面が変わります。</p><p>流れは、<b>① データ（オブジェクトの配列）を用意 → ② 配列メソッドで、絞り込み・並べ替え → ③ 1件ずつ、HTMLにして表示</b>です。</p><p>画面は、<b>Tailwindで作ったカード</b>で整えます（<a href=\"../../04_css_tailwind/src/index.html\">04_css_tailwind</a>）。</p>";
const README_SECTIONS = [
 {
  "title": "配列メソッド：絞り込み・変換・並べ替え",
  "label": "1. ",
  "html": "<a class=\"anchor\" id=\"1-配列メソッド絞り込み・変換・並べ替え\"></a><div class=\"callout\"><a href=\"../example/01_array_methods/index.html\">example/01_array_methods/index.html</a></div>\n<pre class=\"snippet lang-javascript\">const works = [\n  { title: \"電卓アプリ\", tag: \"JS\", year: 2025 },\n  { title: \"ToDoリスト\", tag: \"JS\", year: 2026 },\n  { title: \"自己紹介ページ\", tag: \"HTML\", year: 2024 }\n];</pre>\n<table><tr><th>メソッド</th><th>できること</th><th>例</th></tr><tr><td><code>filter(条件)</code></td><td>条件に合うものだけの、新しい配列</td><td><code>works.filter((w) =&gt; w.tag === \"JS\")</code></td></tr><tr><td><code>map(変換)</code></td><td>各要素を変換した、新しい配列</td><td><code>works.map((w) =&gt; w.title)</code></td></tr><tr><td><code>find(条件)</code></td><td>条件に合う<b>最初の1つ</b>（無ければ<code>undefined</code>）</td><td><code>works.find((w) =&gt; w.title === \"ToDoリスト\")</code></td></tr><tr><td><code>sort(比較)</code></td><td>並べ替える（<b>元の配列が変わる</b>）</td><td><code>[...works].sort((a, b) =&gt; b.year - a.year)</code></td></tr></table>\n<div data-tryit=\"t1\"></div>\n<div class=\"callout\"><b>どれも、<code>(w) =&gt; …</code>の形の、短い関数を渡します</b>（<a href=\"../../05_js_basics/src/index.html\">05_js_basics</a>のコールバック）。</div>",
  "subs": []
 },
 {
  "title": "データから、カードの一覧を作る",
  "label": "2. ",
  "html": "<a class=\"anchor\" id=\"2-データからカードの一覧を作る\"></a><div class=\"callout\"><a href=\"../example/02_render/index.html\">example/02_render/index.html</a></div>\n<p>1件ぶんのHTMLを、<b>テンプレートリテラル</b>で作り、<code>map</code>で全件ぶんに増やして、<code>join</code>で1つの文字列にします。</p>\n<pre class=\"snippet lang-javascript\">const html = works.map((w) =&gt; `\n  &lt;div class=\"rounded-lg border border-gray-200 bg-white p-4 shadow-sm\"&gt;${w.title}&lt;/div&gt;\n`).join(\"\");\ndocument.querySelector(\"#list\").innerHTML = html;</pre>\n<div data-tryit=\"t2\"></div>\n<div class=\"callout\"><b>入力された文字を、そのまま<code>innerHTML</code>に入れてはいけません。</b>悪意のあるタグが、実行されることがあります。ユーザーが入力した文字は、<code>textContent</code>で入れます。この教材のように、<b>自分で書いたデータだけ</b>を、<code>innerHTML</code>に入れます。</div>\n<a class=\"anchor\" id=\"練習問題1データから一覧を作る\"></a><h3>練習問題1：データから一覧を作る</h3>\n<div class=\"callout\">問題：<a href=\"../question/01_render/index.html\">question/01_render/index.html</a> ｜ 解答：<a href=\"../question/answer/01_render/index.html\">question/answer/01_render/index.html</a></div>\n<details>\n<summary>問題の内容を開く</summary>\n<p><code>TODO</code>に、JavaScriptを書きます。</p><table><tr><th>#</th><th>やること</th><th>確認したいこと</th></tr><tr><td>1</td><td><code>books</code>の各要素から、<code>li</code>のHTMLを作る（<code>map</code>）</td><td>—</td></tr><tr><td>2</td><td><code>join(\"\")</code>で1つにして、<code>#list</code>の<code>innerHTML</code>に入れる</td><td>3件の本が、一覧で出る</td></tr></table>\n</details>",
  "subs": []
 },
 {
  "title": "絞り込みボタン",
  "label": "3. ",
  "html": "<a class=\"anchor\" id=\"3-絞り込みボタン\"></a><div class=\"callout\"><a href=\"../example/03_filter/index.html\">example/03_filter/index.html</a></div>\n<p>ボタンを押したら、<code>filter</code>で絞り込んで、一覧を作り直します。<b>「データ → 画面」を、関数にまとめて</b>、何度でも呼べるようにします。</p>\n<div data-tryit=\"t3\"></div>\n<a class=\"anchor\" id=\"練習問題2タグで絞り込む\"></a><h3>練習問題2：タグで絞り込む</h3>\n<div class=\"callout\">問題：<a href=\"../question/02_filter/index.html\">question/02_filter/index.html</a> ｜ 解答：<a href=\"../question/answer/02_filter/index.html\">question/answer/02_filter/index.html</a></div>\n<details>\n<summary>問題の内容を開く</summary>\n<p><code>TODO</code>に書きます。</p><table><tr><th>#</th><th>やること</th><th>確認したいこと</th></tr><tr><td>1</td><td><code>render(items)</code>：渡された配列から、一覧を作る関数を完成させる</td><td>—</td></tr><tr><td>2</td><td>「JS」ボタンで、<code>tag</code>が<code>\"JS\"</code>のものだけ表示する</td><td>2件になる</td></tr><tr><td>3</td><td>「すべて」ボタンで、全件を表示する</td><td>3件に戻る</td></tr></table>\n</details>",
  "subs": []
 },
 {
  "title": "次のステップ",
  "label": "",
  "html": "<a class=\"anchor\" id=\"次のステップ\"></a><p>続きは <a href=\"../../11_js_ui/src/index.html\">11_js_ui</a> です。タブ・ドロップダウン・モーダルを、自分で書いて作ります。</p>\n<p>この章で省いたこと（<code>reduce</code>、<code>some</code>/<code>every</code>、分割代入、<code>template</code>要素など）は、必要になったときに、MDNなどで調べます。</p>",
  "subs": []
 }
];
