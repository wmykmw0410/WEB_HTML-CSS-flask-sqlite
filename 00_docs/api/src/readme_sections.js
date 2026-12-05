/* この章のページの文章データ。以前は README.md から自動生成していたが、README.md は削除したので、このファイルを直接編集する（_shared/build_chapter_page.py の注意を参照） */
const README_TITLE = "08 API";
const README_NAV = "バックエンド編 ／ 前の章：<a href=\"../../../02_backend/07_login/src/index.html\">07_login</a> ／ 次の章：<a href=\"../../deploy/src/index.html\">deploy</a>";
const README_LEAD = "<p>これまでは、サーバーが<b>HTMLのページ</b>を返していました。この章では、サーバーが<b>データ（JSON）だけ</b>を返す仕組み、<b>API</b>を作ります。そして、フロントエンド編で学んだ<code>fetch</code>で、そのデータを取得して、ページを書き換えます。</p>\n<p><a href=\"../../../01_frontend/13_homepage/src/index.html\">13_homepage</a>では、<code>data/works.json</code>というファイルを<code>fetch</code>して、作品を表示していました。この章で、そのJSONを、<b>サーバーが作る</b>ようにします（<code>/api/works</code>）。</p>";
const README_SECTIONS = [
 {
  "title": "APIとは",
  "label": "1. ",
  "html": "<a class=\"anchor\" id=\"1-apiとは\"></a><p><b>API</b>（Application Programming Interface）は、プログラムどうしが、データをやり取りするための窓口です。Webで使うAPIは、<b>URLにリクエストを送ると、JSONが返ってくる</b>形が、ほとんどです。</p>\n<table><tr><th></th><th>ページを返す（03〜07章）</th><th>APIを返す（この章）</th></tr><tr><td>返すもの</td><td>HTML</td><td>JSON</td></tr><tr><td>受け取る側</td><td>ブラウザ（そのまま表示する）</td><td>JavaScript・ほかのプログラム（データとして使う）</td></tr><tr><td>画面の更新</td><td>ページ全体を読み込み直す</td><td>JavaScriptが、必要な部分だけを書き換える</td></tr></table>\n<p>APIにすると、<b>画面とデータが切り離せます</b>。同じAPIを、Webページ・スマートフォンのアプリ・ほかのサービスが、使えます。</p>\n<table><tr><th>用語</th><th>意味</th></tr><tr><td><b>API</b></td><td>プログラムどうしが、データをやり取りするための<b>窓口</b></td></tr><tr><td><b>エンドポイント</b></td><td>APIの<b>入り口のURL</b>（<code>/api/works</code>）</td></tr><tr><td><b>リソース</b></td><td>APIが扱う<b>もの</b>（作品・お知らせなど）。URLは、リソースを表す</td></tr><tr><td><b>リクエスト／レスポンス</b></td><td>APIでも同じ。送るのは、URL・メソッド・（必要なら）JSON</td></tr></table>\n<p>下の図で、同じデータを、ページとAPIで返すと、どう違うかを比べましょう。</p>",
  "subs": []
 },
 {
  "title": "JSONを返す",
  "label": "2. ",
  "html": "<a class=\"anchor\" id=\"2-jsonを返す\"></a><p>JSONは、<a href=\"../../../01_frontend/12_js_data/src/index.html\">12_js_data</a>で学んだ、データの書き方です。Flaskでは、<code>jsonify</code>で、PythonのリストやディクショナリをJSONにして返します。</p>\n<pre class=\"snippet lang-python\">from flask import Flask, jsonify\n\napp = Flask(__name__)\n\nWORKS = [\n    {'id': 1, 'title': 'メモ帳アプリ', 'tags': ['JavaScript', 'Python']},\n    {'id': 2, 'title': 'ポートフォリオサイト', 'tags': ['HTML/CSS', 'JavaScript']},\n]\n\n\n@app.route('/api/works')\ndef list_works():\n    return jsonify(WORKS)</pre>\n<div class=\"callout\"><a href=\"../example/ex01_api.py\">example/ex01_api.py</a></div>\n<table><tr><th>用語</th><th>意味</th></tr><tr><td><b>JSON</b></td><td>データを、文字で表す書き方。<code>{\"id\": 1, \"title\": \"…\"}</code>のように、<code>{}</code>（オブジェクト）と<code>[]</code>（配列）でできている</td></tr><tr><td><code>jsonify</code></td><td>Pythonのリスト・辞書を、<b>JSON</b>にして、レスポンスにする関数。<code>Content-Type</code>も、<code>application/json</code>にしてくれる</td></tr></table>\n<p>PythonとJSONでは、値の書き方が少し違います。下の図で、対応を確かめましょう。</p>\n<p>ブラウザで<code>/api/works</code>を開くと、JSONの文字が表示されます。レスポンスヘッダーの<code>Content-Type</code>が、<code>application/json</code>になっていることを、Networkタブで確かめます。</p>\n<a class=\"anchor\" id=\"確認問題2節\"></a><h3>確認問題</h3>\n<p>学習した直後に、取り組みます。問題のフォルダにあるファイルに書き足して、<code>python</code>・ブラウザ・<code>curl</code>で確かめます。最初の説明文（docstring）に、内容とヒントがあります。</p>\n<ul>\n<li><a href=\"../question/01_list/app.py\">01_list</a>：<code>jsonify</code>で、一覧をJSONで返す（GET）（解答：<a href=\"../question/answer/01_list/app.py\">answer</a>）\n</li></ul>",
  "subs": [
   "確認問題"
  ]
 },
 {
  "title": "RESTのURLとメソッド",
  "label": "3. ",
  "html": "<a class=\"anchor\" id=\"3-restのurlとメソッド\"></a><p>APIのURLの付け方に、<b>REST</b>という、広く使われている考え方があります。<b>URLは「もの（リソース）」を表し、操作は、HTTPメソッドで表す</b>というものです。</p>\n<table><tr><th>メソッド</th><th>URL</th><th>操作</th><th>成功したときのステータス</th></tr><tr><td>GET</td><td><code>/api/works</code></td><td>一覧を取得</td><td>200</td></tr><tr><td>GET</td><td><code>/api/works/3</code></td><td>3番を取得</td><td>200</td></tr><tr><td>POST</td><td><code>/api/works</code></td><td>新しく追加</td><td><b>201</b></td></tr><tr><td>PUT</td><td><code>/api/works/3</code></td><td>3番を更新</td><td>200</td></tr><tr><td>DELETE</td><td><code>/api/works/3</code></td><td>3番を削除</td><td><b>204</b></td></tr></table>\n<p>URLに<code>/api/addWork</code>・<code>/api/deleteWork</code>のような<b>動詞を入れず</b>、<code>/api/works</code>という名詞に、メソッドで操作を表します。<a href=\"../../../02_backend/05_sql/src/index.html\">05_sql</a>で学んだCRUDと、対応しています。</p>\n<table><tr><th>CRUD</th><th>SQL</th><th>HTTPメソッド</th></tr><tr><td>Create</td><td>INSERT</td><td>POST</td></tr><tr><td>Read</td><td>SELECT</td><td>GET</td></tr><tr><td>Update</td><td>UPDATE</td><td>PUT</td></tr><tr><td>Delete</td><td>DELETE</td><td>DELETE</td></tr></table>\n<a class=\"anchor\" id=\"試してみる\"></a><h3>試してみる</h3>\n<p>下の図は、メモリ上に作品を持つ、小さなAPIの動きです。リクエストを選んで、レスポンスと、データの変化を確かめましょう。</p>",
  "subs": [
   "試してみる"
  ]
 },
 {
  "title": "ステータスコードで、結果を伝える",
  "label": "4. ",
  "html": "<a class=\"anchor\" id=\"4-ステータスコードで結果を伝える\"></a><p>APIは、画面を持たないので、<b>ステータスコード</b>が、結果を伝える大切な手段です。</p>\n<table><tr><th>コード</th><th>意味</th><th>使う場面</th></tr><tr><td>200</td><td>成功</td><td>取得・更新に成功した</td></tr><tr><td>201</td><td>作成した</td><td>追加に成功した</td></tr><tr><td>204</td><td>成功したが、返す中身は無い</td><td>削除に成功した</td></tr><tr><td>400</td><td>送られた内容が正しくない</td><td>必須の項目が無い・形式が違う</td></tr><tr><td>401</td><td>ログインが必要</td><td>未ログインで、書き込みを試みた</td></tr><tr><td>404</td><td>見つからない</td><td>存在しない番号を指定した</td></tr></table>\n<p>エラーのときも、<b>JSONで理由を返します</b>。</p>\n<pre class=\"snippet lang-python\">return jsonify(error='作品が見つかりません'), 404</pre>\n<p>2つ目の値がステータスコードです（<a href=\"../../../02_backend/02_flask_basic/src/index.html\">02_flask_basic</a>）。</p>\n<a class=\"anchor\" id=\"どのステータスコードを返す\"></a><h3>どのステータスコードを返す？</h3>\n<p>場面ごとに、どのステータスコードを返すかを、下の図で、考えてみましょう。</p>",
  "subs": [
   "どのステータスコードを返す？"
  ]
 },
 {
  "title": "送られたJSONを受け取る",
  "label": "5. ",
  "html": "<a class=\"anchor\" id=\"5-送られたjsonを受け取る\"></a><p>POST・PUTでは、JavaScriptが、JSONをリクエストの本体に入れて送ります。Flaskでは、<code>request.get_json()</code>で受け取ります。</p>\n<pre class=\"snippet lang-python\">from flask import request\n\n@app.post('/api/works')\ndef create_work():\n    data = request.get_json(silent=True)       # JSONでないときは、エラーにせず None\n    if not isinstance(data, dict) or not data.get('title'):\n        return jsonify(error='title は必須です'), 400\n\n    work = {'id': next_id(), 'title': data['title'], 'tags': data.get('tags', [])}\n    WORKS.append(work)\n    return jsonify(work), 201</pre>\n<p><code>@app.post(...)</code>・<code>@app.get(...)</code>・<code>@app.put(...)</code>・<code>@app.delete(...)</code>は、<code>@app.route(..., methods=[...])</code>の短い書き方です。</p>\n<p><b>APIでも、入力のチェックは、必ず行います。</b> curlなどを使えば、誰でも、フォームを通さずに、好きな内容を送れます（<a href=\"../../../02_backend/04_form/src/index.html\">04_form</a>）。型（文字列か）・長さ・形式（日付の形）を、確認します。実際のチェックは、<a href=\"../../../02_backend/08_sample_site/app/views/api.py\">08_sample_site/app/views/api.py</a>の<code>validate_work</code>にあります。</p>\n<a class=\"anchor\" id=\"確認問題5節\"></a><h3>確認問題</h3>\n<ul>\n<li><a href=\"../question/02_create/app.py\">02_create</a>：JSONを受け取って追加する（POST・201・400）（解答：<a href=\"../question/answer/02_create/app.py\">answer</a>）\n</li>\n<li><a href=\"../question/03_delete/app.py\">03_delete</a>：削除する（DELETE・204・404）（解答：<a href=\"../question/answer/03_delete/app.py\">answer</a>）\n</li>\n<li><a href=\"../question/04_update/app.py\">04_update</a>：更新する（PUT・200・404・400）（解答：<a href=\"../question/answer/04_update/app.py\">answer</a>）\n</li></ul>",
  "subs": [
   "確認問題"
  ]
 },
 {
  "title": "curlで試す",
  "label": "6. ",
  "html": "<a class=\"anchor\" id=\"6-curlで試す\"></a><p>APIは、ブラウザのアドレス欄では、GETしか試せません。<code>curl</code>を使うと、すべてのメソッドを試せます。</p>\n<pre class=\"snippet lang-bash\"># 一覧（GET）\ncurl -i http://127.0.0.1:5000/api/works\n\n# 追加（POST）：JSONを送るので、Content-Type を指定する\ncurl -i -X POST http://127.0.0.1:5000/api/works \\\n  -H \"Content-Type: application/json\" \\\n  -d '{\"title\": \"新しい作品\", \"tags\": [\"Python\"]}'\n\n# 更新（PUT）・削除（DELETE）\ncurl -i -X PUT    http://127.0.0.1:5000/api/works/1 -H \"Content-Type: application/json\" -d '{\"title\": \"更新後\"}'\ncurl -i -X DELETE http://127.0.0.1:5000/api/works/1</pre>\n<p>返ってきたステータスコードと、JSONを、確認します。</p>",
  "subs": []
 },
 {
  "title": "JavaScriptから使う",
  "label": "7. ",
  "html": "<a class=\"anchor\" id=\"7-javascriptから使う\"></a><p>ページの中のJavaScriptから、<code>fetch</code>でAPIを呼びます（<a href=\"../../../01_frontend/12_js_data/src/index.html\">12_js_data</a>）。</p>\n<pre class=\"snippet lang-javascript\">// 取得\nconst response = await fetch('/api/works');\nif (!response.ok) throw new Error(`HTTP ${response.status}`);\nconst works = await response.json();\n\n// 追加\nconst created = await fetch('/api/works', {\n    method: 'POST',\n    headers: { 'Content-Type': 'application/json' },\n    body: JSON.stringify({ title: '新しい作品', tags: ['Python'] }),\n});\n\n// 削除\nawait fetch('/api/works/1', { method: 'DELETE' });</pre>\n<div class=\"callout\"><a href=\"../example/ex02_fetch.py\">example/ex02_fetch.py</a></div>\n<table><tr><th>用語</th><th>意味</th></tr><tr><td><b><code>fetch</code></b></td><td>JavaScriptから、サーバーにリクエストを送る関数</td></tr><tr><td><b>非同期</b></td><td>返事を待つあいだ、ほかの処理を<b>止めない</b>こと。<code>await</code>で、結果を待つ</td></tr><tr><td><b>DOM</b></td><td>ブラウザが持つ、ページの部品の木。JavaScriptで書き換えると、画面が変わる（<a href=\"../../../01_frontend/06_js_dom_basics/src/index.html\">06_js_dom_basics</a>）</td></tr></table>\n<a class=\"anchor\" id=\"画面が書き換わるまで\"></a><h3>画面が書き換わるまで</h3>\n<p>下の図で、<code>fetch</code>から、画面が書き換わるまでの流れを確かめましょう。</p>\n<p>追加や削除が終わったら、画面の一覧を、<b>ページを再読み込みせずに</b>、JavaScriptで書き換えます。<code>fetch</code>の結果は、Networkタブの「Fetch/XHR」で、確かめられます。</p>\n<p><b>CSRF対策のトークン</b>を、<code>X-CSRFToken</code>ヘッダーで送る必要がある場合があります。これは、ログインした利用者のブラウザから、別のサイトが勝手にAPIを呼ばせる攻撃を、防ぐためです。Flask-WTFの<code>CSRFProtect</code>は、フォームだけでなく、POST・PUT・DELETEのAPIも守ります。ページの<code>&lt;head&gt;</code>に、トークンを埋め込んでおきます。</p>\n<pre class=\"snippet lang-html\">&lt;meta name=\"csrf-token\" content=\"{{ csrf_token() }}\"&gt;</pre>\n<pre class=\"snippet lang-javascript\">const token = document.querySelector('meta[name=\"csrf-token\"]').content;\n\nawait fetch('/api/works', {\n    method: 'POST',\n    headers: { 'Content-Type': 'application/json', 'X-CSRFToken': token },\n    body: JSON.stringify({ title: '新しい作品' }),\n});</pre>",
  "subs": [
   "画面が書き換わるまで"
  ]
 },
 {
  "title": "ログインとAPI",
  "label": "8. ",
  "html": "<a class=\"anchor\" id=\"8-ログインとapi\"></a><p>読むだけ（GET）は誰でも、書き込み（POST・PUT・DELETE）は管理者だけ、という使い分けが、よくあります。</p>\n<pre class=\"snippet lang-python\">from flask_login import current_user\n\n@api_bp.before_request\ndef require_login_for_write():\n    if request.method != 'GET' and not current_user.is_authenticated:\n        return jsonify(error='ログインが必要です'), 401</pre>\n<p>APIでは、ログインしていないときに、<b>ログイン画面（HTML）へ移動させません</b>。JavaScriptやcurlは、HTMLを受け取っても困るので、<b>401とJSON</b>を返します。<code>before_request</code>が値を返すと、その場でレスポンスになり、ルートの関数は呼ばれません。</p>\n<a class=\"anchor\" id=\"ログインしていないとどうなるか\"></a><h3>ログインしていないと、どうなるか</h3>\n<p>下の図で、ログイン状態と、リクエストの種類を選んで、結果を確かめましょう。</p>\n<p>完成例では、<code>/api/works</code>の読み取りを、ホームと制作実績のページが<code>fetch</code>し、書き込みは、ログインした管理者だけが使えます（<a href=\"../../../02_backend/08_sample_site/app/views/api.py\">08_sample_site/app/views/api.py</a>）。</p>\n<a class=\"anchor\" id=\"確認問題8節\"></a><h3>確認問題</h3>\n<ul>\n<li><a href=\"../question/05_require_login/app.py\">05_require_login</a>：書き込みだけを、ログイン必須にする（401）（解答：<a href=\"../question/answer/05_require_login/app.py\">answer</a>）\n</li></ul>",
  "subs": [
   "ログインしていないと、どうなるか",
   "確認問題"
  ]
 },
 {
  "title": "練習問題：サイトに組み込む",
  "label": "9. ",
  "html": "<a class=\"anchor\" id=\"9-練習問題サイトに組み込む\"></a><p><a href=\"../challenge/challenge.py\">challenge/challenge.py</a>は、<a href=\"../../../02_backend/07_login/src/index.html\">07_login</a>のお知らせ管理に、<b>APIを足す</b>練習です。画面（<code>templates/news_js.html</code>）は、<code>fetch</code>を使う形で用意してあります。解答は<a href=\"../challenge/answer/challenge.py\">answer/challenge.py</a>です。</p>\n<ol>\n<li><b>一覧</b>：<code>GET /api/news</code>で、お知らせをJSONで返す（日付の新しい順）\n</li>\n<li><b>追加</b>：<code>POST /api/news</code>で、<code>{\"date\": \"2026-10-01\", \"text\": \"…\"}</code>を受け取って追加し、作ったものを<code>201</code>で返す。内容が正しくなければ<code>400</code>。<b>ログインしていなければ<code>401</code></b>\n</li>\n<li><b>削除</b>：<code>DELETE /api/news/&lt;id&gt;</code>で削除し、<code>204</code>を返す。存在しない番号は<code>404</code>、未ログインは<code>401</code>\n</li>\n<li><b>確認</b>：<code>/news-js</code>を開き、ページの再読み込みなしで、一覧の表示・追加・削除ができることを確かめる。Networkタブで、<code>fetch</code>のリクエストを、見る\n</li>\n<li><b>curlで確認</b>：ログインせずに<code>POST</code>して、<code>401</code>が返ることを確かめる\n</li></ol>",
  "subs": []
 },
 {
  "title": "00_my_appに組み込む",
  "label": "10. ",
  "html": "<a class=\"anchor\" id=\"10-00_my_appに組み込む\"></a><p><code>/api/works</code>を作り、ページから使います。</p>\n<ul>\n<li><code>views/api.py</code>に、<code>/api/works</code>（一覧・取得・追加・更新・削除）と、<code>/api/news</code>（一覧）を書く\n</li>\n<li>読み取りは誰でも、書き込みは、ログインした管理者だけにする（401）\n</li>\n<li>ホームのスライドショーと、制作実績ページの<code>fetch</code>の宛先を、<code>data/works.json</code>から、<code>/api/works</code>に変える\n</li>\n<li>完成した形は、<a href=\"../../../02_backend/08_sample_site/src/index.html\">08_sample_site</a>です\n</li></ul>",
  "subs": []
 }
];
