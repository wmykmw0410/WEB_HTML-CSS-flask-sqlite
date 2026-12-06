/* この章のページの文章データ。以前は README.md から自動生成していたが、README.md は削除したので、このファイルを直接編集する（_shared/build_chapter_page.py の注意を参照） */
const README_TITLE = "02 Flaskの基本";
const README_NAV = "バックエンド編 ／ 前の章：<a href=\"../../01_server/src/index.html\">01_server</a> ／ 次の章：<a href=\"../../03_template/src/index.html\">03_template</a>";
const README_LEAD = "<p>この章では、<b>URLごとに、どの関数が答えるか</b>を決める「ルーティング」を学びます。あわせて、ルーティングの書き方に使われる<b>デコレータ</b>（<code>@app.route</code>の<code>@</code>）の意味も、ここで説明します。</p>\n<p>この編を通して、<a href=\"../../../01_frontend/13_homepage/src/index.html\">13_homepage</a>のポートフォリオを、Flaskのサイトにしていきます。この章では、ホーム・プロフィール・制作実績の<b>URLを用意</b>し、存在しないURLには<b>エラーページ</b>を返せるようにします。</p>";
const README_SECTIONS = [
 {
  "title": "ルーティングとデコレータ",
  "label": "1. ",
  "html": "<a class=\"anchor\" id=\"1-ルーティングとデコレータ\"></a><p>Flaskでは、「このURLにお願いが来たら、この関数を実行する」という対応を、関数の上に<code>@app.route(...)</code>と書いて決めます。</p>\n<pre class=\"snippet lang-python\">@app.route('/about')\ndef about():\n    return 'プロフィールのページです'</pre>\n<div class=\"callout\"><a href=\"../example/ex01_routing.py\">example/ex01_routing.py</a></div>\n<a class=\"anchor\" id=\"用語\"></a><h3>用語</h3>\n<table><tr><th>用語</th><th>意味</th></tr><tr><td><b>ルーティング</b></td><td>URLと、そのURLに来たときに動く関数を、<b>結びつける</b>こと</td></tr><tr><td><b>ルート</b></td><td>結びつけた、1つ1つの対応（「<code>/about</code>なら、<code>about</code>関数」）</td></tr><tr><td><b>ビュー関数</b></td><td>ルートに結びつけた関数。リクエストを受けて、レスポンスの中身を返す</td></tr><tr><td><b>デコレータ</b></td><td>関数の上に付ける<code>@…</code>。その関数に、あとから機能を足す</td></tr><tr><td><b>エンドポイント</b></td><td>ルートの<b>名前</b>。ふつうは、関数の名前（<code>about</code>）。<code>url_for('about')</code>で使う（<a href=\"../../03_template/src/index.html\">03_template</a>）</td></tr><tr><td><code>app</code></td><td>Flaskの本体を表すオブジェクト。<code>app = Flask(__name__)</code>で作る</td></tr></table>\n<a class=\"anchor\" id=\"関数のおさらい\"></a><h3>関数のおさらい</h3>\n<p>ビュー関数は、Pythonの<b>関数</b>です。関数が分からなくなったときは、次の形を思い出します。</p>\n<pre class=\"snippet lang-python\">def greet(name):                      # 関数を定義する。name は「引数」（受け取る値）\n    return f'こんにちは、{name}さん'    # return で、結果（「戻り値」）を返す\n\n\nprint(greet('山田'))                  # 呼び出す。→ こんにちは、山田さん</pre>\n<table><tr><th>用語</th><th>意味</th></tr><tr><td><b>関数</b></td><td>処理に名前を付けて、まとめたもの</td></tr><tr><td><b>引数</b></td><td>関数に渡す値</td></tr><tr><td><b>戻り値</b></td><td>関数が<code>return</code>で返す値</td></tr><tr><td><b>呼び出し</b></td><td>関数を実行すること（<code>greet('山田')</code>）</td></tr></table>\n<p>Flaskでは、<b>ブラウザのリクエストが来たときに、Flaskが、ビュー関数を呼び出し</b>、<code>return</code>した値を、レスポンスにします。</p>\n<p>関数の上に付けた<code>@...</code>を<b>デコレータ</b>といいます。デコレータは、「関数に、あとから機能を足す」しくみです。<code>@app.route('/about')</code>は、<code>about</code>関数を「<code>/about</code>の担当」として、Flaskに登録しています。</p>\n<p>デコレータの正体は、<b>関数を受け取って、関数を返す関数</b>です。次の2つは、同じ意味になります。</p>\n<pre class=\"snippet lang-python\">def shout(func):\n    def wrapper():\n        return func().upper() + '!'\n    return wrapper\n\n\n@shout\ndef greet():\n    return 'hello'\n\n# 上の@shoutは、下の1行と同じ意味\n# greet = shout(greet)\n\nprint(greet())   # HELLO!</pre>\n<div class=\"callout\"><a href=\"../example/ex02_decorator.py\">example/ex02_decorator.py</a></div>\n<p>この仕組みは、あとの章で、<code>@login_required</code>（ログインが必要なページにする）のような形で何度も出てきます。ここでは、「関数の上の<code>@</code>は、その関数に機能を足している」とだけ分かっていれば十分です。</p>\n<a class=\"anchor\" id=\"確認問題1節\"></a><h3>確認問題（1節）</h3>\n<p>学習した直後に、取り組みます。問題のフォルダにあるファイルに書き足して、<code>python</code>・ブラウザ・<code>curl</code>で確かめます。最初の説明文（docstring）に、内容とヒントがあります。</p>\n<ul>\n<li><a href=\"../question/04_decorator/solution.py\">04_decorator</a>：関数の呼び出し回数を数えるデコレータを書く（解答：<a href=\"../question/answer/04_decorator/solution.py\">answer</a>）\n</li></ul>",
  "subs": [
   "用語",
   "関数のおさらい",
   "確認問題（1節）"
  ]
 },
 {
  "title": "複数のルートと戻り値",
  "label": "2. ",
  "html": "<a class=\"anchor\" id=\"2-複数のルートと戻り値\"></a><p>ルートは、いくつでも書けます。関数の戻り値が、そのままレスポンスの中身になります。</p>\n<pre class=\"snippet lang-python\">@app.route('/')\ndef index():\n    return '&lt;h1&gt;ホーム&lt;/h1&gt;'\n\n\n@app.route('/works')\ndef works():\n    return '&lt;h1&gt;制作実績&lt;/h1&gt;'</pre>\n<p>文字列を返すと、HTMLとして表示されます。ステータスコードを変えたいときは、<b>2つ目の値</b>に書きます。</p>\n<pre class=\"snippet lang-python\">@app.route('/created')\ndef created():\n    return '作成しました', 201      # 200以外のステータスコード</pre>\n<a class=\"anchor\" id=\"returnした値はレスポンスになる\"></a><h3>returnした値は、レスポンスになる</h3>\n<p>ビュー関数の<code>return</code>は、Flaskによって、<b>レスポンス</b>（ステータスコード・ヘッダー・ボディ）に変えられます（<a href=\"../../01_server/src/index.html\">01_server</a>）。</p>\n<table><tr><th><code>return</code>の書き方</th><th>ステータスコード</th><th>ボディ</th></tr><tr><td><code>return 'こんにちは'</code></td><td>200（省略したときの値）</td><td><code>こんにちは</code></td></tr><tr><td><code>return 'こんにちは', 201</code></td><td>2つ目の値（ここでは201）</td><td><code>こんにちは</code></td></tr><tr><td><code>return '&lt;h1&gt;見出し&lt;/h1&gt;'</code></td><td>200</td><td>HTML（ブラウザが、見出しとして表示する）</td></tr></table>\n<p>HTMLを関数の中に書き続けるのは大変なので、次の章（<a href=\"../../03_template/src/index.html\">03_template</a>）で、HTMLを別のファイルに分けます。</p>",
  "subs": [
   "returnした値は、レスポンスになる"
  ]
 },
 {
  "title": "URLの中の変数",
  "label": "3. ",
  "html": "<a class=\"anchor\" id=\"3-urlの中の変数\"></a><p>URLの一部を変数として受け取るには、<code>&lt;名前&gt;</code>と書きます。受け取った値は、関数の引数になります。このURLの中の変数は、<b>パスパラメータ</b>とも呼ばれます。</p>\n<pre class=\"snippet lang-python\">WORKS = {1: 'メモ帳アプリ', 2: 'ポートフォリオサイト', 3: 'カフェのランディングページ'}\n\n\n@app.route('/works/&lt;int:work_id&gt;')\ndef work_detail(work_id):\n    return f'作品{work_id}：{WORKS[work_id]}'</pre>\n<div class=\"callout\"><a href=\"../example/ex03_url_variables.py\">example/ex03_url_variables.py</a></div>\n<p><code>&lt;int:work_id&gt;</code>の<code>int</code>は、<b>型の指定</b>です。<code>/works/2</code>のように整数のときだけ当てはまり、受け取った値は整数になります。<code>/works/abc</code>のような整数でない値には、当てはまりません（404になります）。</p>\n<table><tr><th>指定</th><th>受け取る値</th></tr><tr><td><code>&lt;name&gt;</code>（省略）</td><td>文字列（<code>/</code>を含まない）</td></tr><tr><td><code>&lt;int:id&gt;</code></td><td>整数</td></tr><tr><td><code>&lt;float:x&gt;</code></td><td>小数</td></tr><tr><td><code>&lt;path:p&gt;</code></td><td><code>/</code>を含む文字列</td></tr></table>\n<p>URLの<code>?</code>のあとの<b>クエリ</b>（<b>クエリパラメータ</b>）は、<code>request.args</code>で受け取ります。</p>\n<pre class=\"snippet lang-python\">from flask import request\n\n@app.route('/search')\ndef search():\n    keyword = request.args.get('q', '')        # /search?q=Python → 'Python'\n    return f'検索：{keyword}'</pre>\n<p>使い分けは、<b>特定の1件を指すときはパス</b>（<code>/works/2</code>）、<b>一覧を絞り込む・並べ替えるなど、条件を添えるときはクエリ</b>（<code>/works?tag=Python</code>）です。</p>\n<a class=\"anchor\" id=\"確認問題3節\"></a><h3>確認問題（3節）</h3>\n<ul>\n<li><a href=\"../question/01_greet/app.py\">01_greet</a>：URLの変数で、名前を受け取って、あいさつを返す（解答：<a href=\"../question/answer/01_greet/app.py\">answer</a>）\n</li>\n<li><a href=\"../question/02_square/app.py\">02_square</a>：<code>&lt;int:n&gt;</code>で整数を受け取り、2乗を返す（整数でないときは404）（解答：<a href=\"../question/answer/02_square/app.py\">answer</a>）\n</li></ul>",
  "subs": [
   "確認問題（3節）"
  ]
 },
 {
  "title": "HTTPメソッドと、ステータスコード",
  "label": "4. ",
  "html": "<a class=\"anchor\" id=\"4-httpメソッドとステータスコード\"></a><p>ブラウザがページを開くときのリクエストは<b>GET</b>、フォームの送信などは<b>POST</b>です。ルートは、初期状態ではGETだけを受け付けます。POSTも受けるときは、<code>methods</code>に書きます。</p>\n<pre class=\"snippet lang-python\">@app.route('/echo', methods=['GET', 'POST'])\ndef echo():\n    if request.method == 'POST':\n        return 'POSTで受け取りました'\n    return 'GETで受け取りました'</pre>\n<div class=\"callout\"><a href=\"../example/ex04_methods.py\">example/ex04_methods.py</a></div>\n<p>主なメソッドの使い分けは、次のとおりです。</p>\n<table><tr><th>メソッド</th><th>使いどころ</th></tr><tr><td>GET</td><td>ページや、データを<b>取得</b>する</td></tr><tr><td>POST</td><td>データを<b>新しく送る</b>（フォームの送信など）</td></tr><tr><td>PUT</td><td>データを<b>更新</b>する（<a href=\"../../../00_docs/api/src/index.html\">api</a>）</td></tr><tr><td>DELETE</td><td>データを<b>削除</b>する（<a href=\"../../../00_docs/api/src/index.html\">api</a>）</td></tr></table>\n<p>ブラウザのアドレス欄からのアクセスは、必ずGETです。POSTを試すには、フォーム（<a href=\"../../04_form/src/index.html\">04_form</a>）か、curlを使います。</p>\n<pre class=\"snippet lang-bash\">curl -i -X POST http://127.0.0.1:5000/echo</pre>\n<a class=\"anchor\" id=\"どのルートが答えるか\"></a><h3>どのルートが答えるか</h3>\n<p>リクエストが届くと、Flaskは、<b>ルートの一覧を、上から順に調べて</b>、答える関数を決めます。下の図で、URLとメソッドを選んで、どう決まるかを確かめましょう。</p>\n<ol>\n<li>まず、<b>URL（パス）</b>が合うルートを探す。合うものが<b>無ければ、404</b>\n</li>\n<li>次に、そのルートが、<b>メソッド</b>を受け付けるかを確かめる。受け付けなければ、<b>405</b>（Method Not Allowed）\n</li>\n<li>両方合えば、その関数を呼び出す\n</li></ol>\n<a class=\"anchor\" id=\"確認問題4節\"></a><h3>確認問題（4節）</h3>\n<ul>\n<li><a href=\"../question/03_methods/app.py\">03_methods</a>：GETとPOSTを受け付けるルートと、POSTだけを受け付けるルートを書く（解答：<a href=\"../question/answer/03_methods/app.py\">answer</a>）\n</li></ul>",
  "subs": [
   "どのルートが答えるか",
   "確認問題（4節）"
  ]
 },
 {
  "title": "エラーページ",
  "label": "5. ",
  "html": "<a class=\"anchor\" id=\"5-エラーページ\"></a><p>存在しないデータを求められたときは、<code>abort()</code>で、エラーのステータスコードを返します。</p>\n<pre class=\"snippet lang-python\">from flask import abort\n\n@app.route('/works/&lt;int:work_id&gt;')\ndef work_detail(work_id):\n    if work_id not in WORKS:\n        abort(404)                   # ここで処理を止めて、404を返す\n    return f'作品{work_id}：{WORKS[work_id]}'</pre>\n<p>エラーのときに表示するページは、<code>@app.errorhandler</code>で作れます。</p>\n<pre class=\"snippet lang-python\">@app.errorhandler(404)\ndef not_found(error):\n    return '&lt;h1&gt;ページが見つかりません&lt;/h1&gt;', 404</pre>\n<div class=\"callout\"><a href=\"../example/ex05_errors.py\">example/ex05_errors.py</a></div>\n<p>エラーページにも、ステータスコード（<code>404</code>）を必ず返します。付け忘れると、見た目はエラーでも、ブラウザや検索エンジンには「成功」と伝わってしまいます。</p>\n<a class=\"anchor\" id=\"エラーのときの流れ\"></a><h3>エラーのときの流れ</h3>\n<p><code>abort(404)</code>を呼ぶと、その<b>場で、関数の処理が止まり</b>、Flaskに、エラーが伝わります。Flaskは、<code>@app.errorhandler(404)</code>を付けた関数を探して、その関数が返したものを、<b>エラーのレスポンス</b>として返します。</p>\n<a class=\"anchor\" id=\"確認問題5節\"></a><h3>確認問題（5節）</h3>\n<ul>\n<li><a href=\"../question/05_not_found/app.py\">05_not_found</a>：存在しない作品に、<code>abort(404)</code>と、エラーページを返す（解答：<a href=\"../question/answer/05_not_found/app.py\">answer</a>）\n</li></ul>",
  "subs": [
   "エラーのときの流れ",
   "確認問題（5節）"
  ]
 },
 {
  "title": "静的ファイル",
  "label": "6. ",
  "html": "<a class=\"anchor\" id=\"6-静的ファイル\"></a><p>CSS・JavaScript・画像のように、<b>中身が変わらないファイル</b>は、<code>static</code>フォルダに置きます。Flaskは、<code>static</code>の中身を、<code>/static/...</code>というURLで自動的に配信します。</p>\n<pre class=\"snippet\">app.py\nstatic/\n├── css/style.css      → http://127.0.0.1:5000/static/css/style.css\n├── js/common.js       → http://127.0.0.1:5000/static/js/common.js\n└── img/avatar.png     → http://127.0.0.1:5000/static/img/avatar.png</pre>\n<p><a href=\"../../../01_frontend/13_homepage/src/index.html\">13_homepage</a>で作ったCSS・JavaScript・画像は、そのまま<code>static</code>に入れられます。HTMLのほうは、次の章で、テンプレートにして使います。</p>",
  "subs": []
 },
 {
  "title": "練習問題：サイトに組み込む",
  "label": "7. ",
  "html": "<a class=\"anchor\" id=\"7-練習問題サイトに組み込む\"></a><p><a href=\"../challenge/challenge.py\">challenge/challenge.py</a>に、制作実績のデータ（<code>WORKS</code>）があります。解答は<a href=\"../challenge/answer/challenge.py\">answer/challenge.py</a>です。</p>\n<ol>\n<li><b>ホームと一覧</b>：<code>/</code>でサイト名を、<code>/works</code>で作品のタイトルを、すべて表示する\n</li>\n<li><b>作品の詳細</b>：<code>/works/&lt;int:work_id&gt;</code>で、その作品のタイトルと説明を表示する。存在しない番号は、404にする\n</li>\n<li><b>エラーページ</b>：404のときに、「ページが見つかりません」と、一覧へのリンクを表示する\n</li>\n<li><b>タグで絞り込む</b>：<code>/works?tag=Python</code>のように、クエリで指定したタグを持つ作品だけを、表示する\n</li></ol>",
  "subs": []
 },
 {
  "title": "00_my_appに組み込む",
  "label": "8. ",
  "html": "<a class=\"anchor\" id=\"8-00_my_appに組み込む\"></a><p>練習問題の内容を、<a href=\"../../00_my_app/src/index.html\">00_my_app</a>に組み込みます。</p>\n<ul>\n<li><code>00_my_app/app/app.py</code>に、<code>/</code>・<code>/works</code>・<code>/works/&lt;int:work_id&gt;</code>のルートと、404のエラーページを書く\n</li>\n<li>13_homepageのCSS・JS・画像を、<code>00_my_app/app/static/</code>に入れる\n</li></ul>",
  "subs": []
 }
];
