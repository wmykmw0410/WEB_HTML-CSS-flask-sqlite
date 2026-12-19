/* この章のページの文章データ。このファイルを直接編集する */
const README_TITLE = "12 データの扱い：JSON・fetch・localStorage";
const README_NAV = "前の章：<a href=\"../../11_js_ui/src/index.html\">11_js_ui</a> ／ 次の章：<a href=\"../../13_homepage/src/index.html\">13_homepage</a>";
const README_LEAD = "<p>この章のゴールは、<b>データを、ファイルから読み込み、ブラウザに保存する</b>ことです。データをJavaScriptの中に直接書く代わりに、<b>JSONファイル</b>に分けて、<code>fetch</code>で読み込みます。</p><p>この章のあとの<a href=\"../../../02_backend/src/index.html\">バックエンド編</a>では、データの置き場所が、サーバーとデータベースに変わります。<b>JSONとfetchは、その土台</b>です。</p>";
const README_SECTIONS = [
 {
  "title": "この章は、サーバー経由で開く",
  "label": "1. ",
  "html": "<a class=\"anchor\" id=\"1-この章はサーバー経由で開く\"></a><p><code>fetch</code>で、ファイルを読み込むページは、<b>ファイルを直接開く（<code>file://</code>）と、動きません</b>。ブラウザの安全のための制限です。次のどちらかで、<b>サーバー経由</b>で開きます。</p>\n<table><tr><th>方法</th><th>やり方</th></tr><tr><td>Live Server（VS Code）</td><td>HTMLを右クリック →「Open with Live Server」（<a href=\"../../../00_docs/setup/src/vscode.html\">00_docs/setup/vscode</a>）</td></tr><tr><td>Pythonの簡易サーバー</td><td><code>python3 -m http.server 8000</code>を、フォルダで実行して、<code>http://localhost:8000/…</code>を開く</td></tr></table>\n<div class=\"callout\"><b>この章の「書き換えて、実行してみよう」は、そのまま動きます</b>（ページの中で、データを用意しています）。<b>例（<code>example/</code>）のファイルは、サーバー経由で開きます。</b></div>",
  "subs": []
 },
 {
  "title": "JSON：データの文字列表現",
  "label": "2. ",
  "html": "<a class=\"anchor\" id=\"2-jsonデータの文字列表現\"></a><div class=\"callout\"><a href=\"../example/01_json/index.html\">example/01_json/index.html</a></div>\n<p><b>JSON</b>は、データを<b>文字列</b>で表す形式です。JavaScriptのオブジェクトとほぼ同じ見た目ですが、<b>名前を、必ず<code>\"</code>で囲む</b>などの決まりがあります。ファイルに保存したり、サーバーとやり取りしたりするときに使います。</p>\n<pre class=\"snippet lang-json\">[\n  { \"title\": \"電卓アプリ\", \"tag\": \"JS\" },\n  { \"title\": \"ToDoリスト\", \"tag\": \"JS\" }\n]</pre>\n<table><tr><th>書き方</th><th>意味</th></tr><tr><td><code>JSON.parse(文字列)</code></td><td>JSONの文字列を、JavaScriptの値（配列・オブジェクト）にする</td></tr><tr><td><code>JSON.stringify(値)</code></td><td>JavaScriptの値を、JSONの文字列にする</td></tr></table>\n<div data-tryit=\"t1\"></div>",
  "subs": []
 },
 {
  "title": "fetchで読み込む",
  "label": "3. ",
  "html": "<a class=\"anchor\" id=\"3-fetchで読み込む\"></a><div class=\"callout\"><a href=\"../example/02_fetch/index.html\">example/02_fetch/index.html</a>（<a href=\"../example/02_fetch/works.json\">works.json</a>を読む）</div>\n<pre class=\"snippet lang-javascript\">async function load() {\n  const response = await fetch(\"works.json\");   // ① 取りに行く（待つ）\n  const works = await response.json();          // ② JSONを、値にする（待つ）\n  console.log(works);\n}\nload();</pre>\n<table><tr><th>書き方</th><th>意味</th></tr><tr><td><code>fetch(URL)</code></td><td>URLのデータを、取りに行く。<b>すぐには終わらない</b></td></tr><tr><td><code>await</code></td><td>終わるまで、<b>待つ</b>。<code>await</code>は、<code>async</code>を付けた関数の中でだけ使える</td></tr><tr><td><code>response.json()</code></td><td>取れたデータを、JSONとして、値にする</td></tr></table>\n<div data-tryit=\"t2\"></div>\n<div class=\"callout\"><b>fetchは、データが届くまで、時間がかかります。</b>だから、<code>await</code>で待ってから、次の処理に進みます。</div>\n<a class=\"anchor\" id=\"練習問題1jsonを読み込んで一覧を作る\"></a><h3>練習問題1：JSONを読み込んで、一覧を作る</h3>\n<div class=\"callout\">問題：<a href=\"../question/01_fetch/index.html\">question/01_fetch/index.html</a>（サーバー経由で開く） ｜ 解答：<a href=\"../question/answer/01_fetch/index.html\">question/answer/01_fetch/index.html</a></div>\n<details>\n<summary>問題の内容を開く</summary>\n<p><code>books.json</code>を読み込んで、一覧にします。<code>TODO</code>に書きます。</p><table><tr><th>#</th><th>やること</th><th>確認したいこと</th></tr><tr><td>1</td><td><code>fetch</code>で、<code>books.json</code>を読み、<code>response.json()</code>で値にする</td><td>—</td></tr><tr><td>2</td><td>各要素から<code>li</code>を作り、<code>#list</code>に入れる</td><td>3件の本が出る</td></tr></table>\n</details>",
  "subs": []
 },
 {
  "title": "エラーを扱う",
  "label": "4. ",
  "html": "<a class=\"anchor\" id=\"4-エラーを扱う\"></a><div class=\"callout\"><a href=\"../example/02_fetch/index.html\">example/02_fetch/index.html</a>に、エラー処理も入っています。</div>\n<p>ファイルが無い・ネットワークが切れた、など、<b>読み込みは失敗することがあります</b>。失敗しても、画面にメッセージを出せるように、<code>try / catch</code>で包みます。</p>\n<pre class=\"snippet lang-javascript\">try {\n  const response = await fetch(\"works.json\");\n  if (!response.ok) {                       // 404 などの失敗\n    throw new Error(\"読み込みに失敗しました\");\n  }\n  const works = await response.json();\n} catch (error) {\n  console.log(\"エラー：\" + error.message);\n}</pre>\n<table><tr><th>書き方</th><th>意味</th></tr><tr><td><code>try { … } catch (error) { … }</code></td><td><code>try</code>の中でエラーが起きたら、<code>catch</code>に移る</td></tr><tr><td><code>response.ok</code></td><td>読み込みが成功したか（<code>true</code> / <code>false</code>）。<b>404でも、fetch自体は失敗しない</b>ので、必ず確かめる</td></tr></table>\n<div data-tryit=\"t3\"></div>",
  "subs": []
 },
 {
  "title": "localStorage：ブラウザに保存する",
  "label": "5. ",
  "html": "<a class=\"anchor\" id=\"5-localstorageブラウザに保存する\"></a><div class=\"callout\"><a href=\"../example/03_storage/index.html\">example/03_storage/index.html</a></div>\n<p><b>localStorage</b>は、ブラウザの中に、データを<b>文字列で</b>保存する仕組みです。ページを閉じても、残ります。ToDoリストや、設定の保存に使います。</p>\n<table><tr><th>書き方</th><th>意味</th></tr><tr><td><code>localStorage.setItem(\"キー\", 文字列)</code></td><td>保存する</td></tr><tr><td><code>localStorage.getItem(\"キー\")</code></td><td>読み出す（無ければ<code>null</code>）</td></tr><tr><td><code>localStorage.removeItem(\"キー\")</code></td><td>消す</td></tr></table>\n<div class=\"callout\"><b>文字列しか保存できません。</b>配列やオブジェクトは、<code>JSON.stringify</code>で文字列にして保存し、<code>JSON.parse</code>で戻します。</div>\n<div data-tryit=\"t4\"></div>\n<a class=\"anchor\" id=\"練習問題2メモを保存して復元する\"></a><h3>練習問題2：メモを保存して、復元する</h3>\n<div class=\"callout\">問題：<a href=\"../question/02_storage/index.html\">question/02_storage/index.html</a> ｜ 解答：<a href=\"../question/answer/02_storage/index.html\">question/answer/02_storage/index.html</a></div>\n<details>\n<summary>問題の内容を開く</summary>\n<p><code>TODO</code>に書きます。</p><table><tr><th>#</th><th>やること</th><th>確認したいこと</th></tr><tr><td>1</td><td>入力されるたびに、<code>#memo</code>の値を、<code>localStorage</code>に保存する</td><td>—</td></tr><tr><td>2</td><td>ページを開いたときに、保存してある値を、<code>#memo</code>に戻す</td><td>再読み込みしても、文字が残る</td></tr></table>\n</details>",
  "subs": []
 },
 {
  "title": "次のステップ",
  "label": "",
  "html": "<a class=\"anchor\" id=\"次のステップ\"></a><p>続きは <a href=\"../../13_homepage/src/index.html\">13_homepage</a> です。フロントエンド編の総仕上げとして、オリジナルのHPを完成させます。</p>\n<p>この章で省いたこと（<code>fetch</code>の<code>POST</code>送信、<code>Promise</code>の書き方、<code>sessionStorage</code>、IndexedDBなど）は、必要になったときに、MDNなどで調べます。<code>POST</code>送信は、バックエンド編で扱います。</p>",
  "subs": []
 }
];
