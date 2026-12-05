/* この章のページの文章データ。以前は README.md から自動生成していたが、README.md は削除したので、このファイルを直接編集する（_shared/build_chapter_page.py の注意を参照） */
const README_TITLE = "01 サーバーとは";
const README_NAV = "バックエンド編 ／ 前の章：<a href=\"../../../01_frontend/13_homepage/src/index.html\">01_frontend/13_homepage</a> ／ 次の章：<a href=\"../../02_flask_basic/src/index.html\">02_flask_basic</a>";
const README_LEAD = "<p>フロントエンド編では、ブラウザの中で動くHTML・CSS・JavaScriptを学びました。この章からは、<b>サーバーの中で動くPython</b>を学びます。最初に「サーバーとは何か」「ブラウザとサーバーは何をやり取りしているのか」を、実際に手を動かして確かめます。</p>\n<p>この編のゴールは、フロントエンド編で作ったポートフォリオ（<a href=\"../../../01_frontend/13_homepage/src/index.html\">13_homepage</a>）を、<b>自分で更新できるサイト</b>にすることです。完成例は<a href=\"../../08_sample_site/src/index.html\">08_sample_site</a>にあります。</p>";
const README_SECTIONS = [
 {
  "title": "リクエストとレスポンス",
  "label": "1. ",
  "html": "<a class=\"anchor\" id=\"1-リクエストとレスポンス\"></a><p>Webは、<b>ブラウザ（クライアント）がお願いを送り、サーバーが答えを返す</b>ことで成り立っています。</p>\n<table><tr><th>用語</th><th>意味</th><th>例</th></tr><tr><td>リクエスト</td><td>ブラウザからサーバーへの「お願い」</td><td>「<code>/works</code> のページをください」</td></tr><tr><td>レスポンス</td><td>サーバーからブラウザへの「答え」</td><td>HTMLや、JSONなどのデータ</td></tr><tr><td>クライアント</td><td>お願いを送る側</td><td>ブラウザ</td></tr><tr><td>サーバー</td><td>お願いを受けて答える側</td><td>この編で作るFlaskのアプリ</td></tr></table>\n<a class=\"anchor\" id=\"httpとは\"></a><h3>HTTPとは</h3>\n<p>ブラウザとサーバーは、<b>HTTP</b>（エイチティーティーピー）という<b>決まり</b>に従って、やり取りします。「最初に何を書き、次に何を書くか」を決めた、共通の約束です。決まりがあるので、どのブラウザでも、どのサーバーとでも、話が通じます。このような通信の決まりを、<b>プロトコル</b>といいます。</p>\n<a class=\"anchor\" id=\"リクエストとレスポンスの中身\"></a><h3>リクエストとレスポンスの中身</h3>\n<p>実際にやり取りされる内容は、<b>文字</b>です。リクエストは、たとえば、次のような文字になります。</p>\n<pre class=\"snippet\">GET /works HTTP/1.1\nHost: 127.0.0.1:5000\nAccept: text/html</pre>\n<p>レスポンスは、次のような文字です。</p>\n<pre class=\"snippet\">HTTP/1.1 200 OK\nContent-Type: text/html; charset=utf-8\nContent-Length: 1234\n\n&lt;!doctype html&gt;&lt;title&gt;制作実績&lt;/title&gt;…</pre>\n<p>どちらも、次の4つの部分でできています。</p>\n<table><tr><th>部分</th><th>内容</th><th>例</th></tr><tr><td>スタートライン（1行目）</td><td>リクエストは「<b>メソッド</b>と<b>パス</b>」、レスポンスは「<b>ステータスコード</b>」</td><td><code>GET /works HTTP/1.1</code>・<code>HTTP/1.1 200 OK</code></td></tr><tr><td><b>ヘッダー</b></td><td>付け足しの情報（名前: 値）。何の種類のデータか、何文字か、など</td><td><code>Content-Type: text/html</code></td></tr><tr><td>空行</td><td>ヘッダーの終わりの目印</td><td></td></tr><tr><td><b>ボディ</b>（本体）</td><td>送るデータ本体。レスポンスでは、HTMLやJSON</td><td><code>&lt;!doctype html&gt;…</code></td></tr></table>\n<table><tr><th>用語</th><th>意味</th></tr><tr><td>メソッド</td><td>「何をしたいか」を表す言葉。ページを<b>取得</b>するなら<code>GET</code>、データを<b>送る</b>なら<code>POST</code>（<a href=\"../../02_flask_basic/src/index.html\">02_flask_basic</a>）</td></tr><tr><td>パス</td><td>サーバーの中の、どのページかを表す部分（<code>/works</code>）</td></tr><tr><td>ステータスコード</td><td>結果を表す3桁の数字（200・404など。3節）</td></tr><tr><td>ヘッダー</td><td>リクエストやレスポンスに付く、付け足しの情報</td></tr><tr><td>ボディ</td><td>送るデータ本体</td></tr></table>\n<p>フロントエンド編では、HTMLファイルを直接開いていました。そのときサーバーは使っていません。サーバーがあると、<b>リクエストの内容によって、答えを変えられます</b>。たとえば、ログインしている人にだけ管理画面を見せたり、データベースの内容でページを作ったりできます。</p>",
  "subs": [
   "HTTPとは",
   "リクエストとレスポンスの中身"
  ]
 },
 {
  "title": "URLの読み方",
  "label": "2. ",
  "html": "<a class=\"anchor\" id=\"2-urlの読み方\"></a><p>URLは、サーバーのどこにお願いするのかを表す住所です。</p>\n<pre class=\"snippet\">http://127.0.0.1:5000/works?tag=Python\n└─┬─┘   └────┬────┘└┬─┘└──┬──┘└───┬────┘\nスキーム    ホスト   ポート パス   クエリ</pre>\n<table><tr><th>部分</th><th>意味</th></tr><tr><td>スキーム</td><td>通信の方式。<code>http</code>のほかに、暗号化された<code>https</code>がある</td></tr><tr><td>ホスト</td><td>どのコンピュータか。名前（<code>example.com</code>）か、IPアドレス（<code>127.0.0.1</code>）で表す</td></tr><tr><td>ポート</td><td>そのコンピュータの、どの入り口か。省略すると、httpは80、httpsは443</td></tr><tr><td>パス</td><td>サーバーの中のどのページか</td></tr><tr><td>クエリ</td><td>追加の条件。<code>?名前=値</code>の形で、<code>&amp;</code>でつなぐ</td></tr></table>\n<a class=\"anchor\" id=\"ipアドレスホスト名ポート\"></a><h3>IPアドレス・ホスト名・ポート</h3>\n<p>インターネット上のコンピュータは、<b>IPアドレス</b>という番号で、見分けられます。ただ、数字は覚えにくいので、ふつうは<b>ホスト名</b>（<code>example.com</code>）という名前を付けます。名前から番号を調べる仕組みが、<b>DNS</b>です。</p>\n<table><tr><th>用語</th><th>意味</th><th>たとえ</th></tr><tr><td><b>IPアドレス</b></td><td>コンピュータの番号</td><td>建物の<b>住所</b></td></tr><tr><td><b>ホスト名</b></td><td>IPアドレスに付けた名前</td><td>建物の<b>名前</b>（「〇〇ビル」）</td></tr><tr><td><b>DNS</b></td><td>ホスト名から、IPアドレスを調べる仕組み</td><td><b>電話帳</b></td></tr><tr><td><b>ポート</b></td><td>1台のコンピュータの中の、通信の入り口の番号</td><td>建物の<b>部屋番号</b></td></tr></table>\n<p>1台のコンピュータでは、複数のプログラム（Webサーバー・データベースなど）が動いています。<b>ポート番号</b>で、「どのプログラムに届けるか」を決めます。</p>\n<p>自分のパソコンで動かすときは、ホストに<b><code>127.0.0.1</code></b>（または<code>localhost</code>）を使います。「自分自身」を指す特別なアドレスで、外からは見えません。Flaskの初期のポートは<b>5000</b>です。</p>\n<a class=\"anchor\" id=\"確認問題2節\"></a><h3>確認問題（2節）</h3>\n<p>学習した直後に、取り組みます。問題のフォルダにあるファイルに書き足して、<code>python</code>・ブラウザ・<code>curl</code>で確かめます。最初の説明文（docstring）に、内容とヒントがあります。</p>\n<ul>\n<li><a href=\"../question/04_parse_url/solution.py\">04_parse_url</a>：URLを、スキーム・ホスト・ポート・パス・クエリに分ける関数を書く（解答：<a href=\"../question/answer/04_parse_url/solution.py\">answer</a>）\n</li></ul>",
  "subs": [
   "IPアドレス・ホスト名・ポート",
   "確認問題（2節）"
  ]
 },
 {
  "title": "開発者ツールで、通信を見る",
  "label": "3. ",
  "html": "<a class=\"anchor\" id=\"3-開発者ツールで通信を見る\"></a><p>ブラウザの開発者ツール（F12キー）の<b>Networkタブ</b>を開いてからページを読み込むと、やり取りされたリクエストとレスポンスが一覧で見えます。</p>\n<ol>\n<li>F12キーで開発者ツールを開き、Networkタブを選ぶ\n</li>\n<li>ページを再読み込みする\n</li>\n<li>一覧の1行をクリックして、「Headers」を見る\n</li></ol>\n<table><tr><th>見る場所</th><th>分かること</th></tr><tr><td>Request URL・Request Method</td><td>どこへ、どの方法（GETなど）で送ったか</td></tr><tr><td>Status Code</td><td>結果。200は成功、404は見つからない、など</td></tr><tr><td>Response Headers</td><td>サーバーが返した情報（<code>Content-Type</code>など）</td></tr><tr><td>Response</td><td>返ってきた中身</td></tr></table>\n<p>ステータスコードは、<b>頭の数字</b>で、おおまかな意味が分かります。</p>\n<table><tr><th>頭の数字</th><th>意味</th></tr><tr><td>2</td><td><b>成功</b>した</td></tr><tr><td>3</td><td><b>別の場所</b>を見に行ってください（リダイレクト）</td></tr><tr><td>4</td><td><b>お願いの側</b>に、問題がある（URLが違う・ログインが必要など）</td></tr><tr><td>5</td><td><b>サーバーの側</b>に、問題がある（プログラムのエラーなど）</td></tr></table>\n<p>主なステータスコードは、次のとおりです。</p>\n<table><tr><th>コード</th><th>意味</th></tr><tr><td>200</td><td>成功</td></tr><tr><td>302</td><td>別のURLへ移動してください（リダイレクト）</td></tr><tr><td>400</td><td>お願いの内容が正しくない</td></tr><tr><td>401</td><td>ログインが必要</td></tr><tr><td>404</td><td>見つからない</td></tr><tr><td>500</td><td>サーバー側のエラー</td></tr></table>",
  "subs": []
 },
 {
  "title": "curlでリクエストを送る",
  "label": "4. ",
  "html": "<a class=\"anchor\" id=\"4-curlでリクエストを送る\"></a><p><code>curl</code>は、ターミナルからリクエストを送るコマンドです。ブラウザを使わずに、サーバーとのやり取りを確かめられます。</p>\n<pre class=\"snippet lang-bash\">curl -i http://127.0.0.1:5000/</pre>\n<p><code>-i</code>を付けると、レスポンスのヘッダーも表示されます。1行目の<code>HTTP/1.1 200 OK</code>がステータス、その下がヘッダー、空行のあとが中身です。</p>",
  "subs": []
 },
 {
  "title": "はじめてのFlask",
  "label": "5. ",
  "html": "<a class=\"anchor\" id=\"5-はじめてのflask\"></a><p><b>Flask</b>は、PythonでWebサーバーを作るためのライブラリです。次の数行で、サーバーが動きます。</p>\n<table><tr><th>用語</th><th>意味</th></tr><tr><td><b>ライブラリ</b></td><td>便利な機能を、まとめて貸してくれる部品集。自分のプログラムから、必要なものを呼び出して使う</td></tr><tr><td><b>フレームワーク</b></td><td>アプリを作るための、土台と決まりごとのセット。Flaskは、Webアプリ用の<b>軽い</b>フレームワーク</td></tr><tr><td><b>ルート</b></td><td>「このURLに来たら、この関数を実行する」という対応（<a href=\"../../02_flask_basic/src/index.html\">02_flask_basic</a>）</td></tr><tr><td><b>開発用サーバー</b></td><td>自分のパソコンで、動作を試すための、簡易なサーバー（<code>app.run()</code>で動く）。公開用ではない</td></tr><tr><td><b>デバッグモード</b></td><td><code>debug=True</code>。コードを保存すると自動で再起動し、エラーの詳細を画面に出す、開発用の設定</td></tr></table>\n<pre class=\"snippet lang-python\">from flask import Flask\n\napp = Flask(__name__)\n\n\n@app.route('/')\ndef index():\n    return 'Hello, Flask!'\n\n\nif __name__ == '__main__':\n    app.run(port=5000, debug=True)</pre>\n<div class=\"callout\"><a href=\"../example/ex01_hello.py\">example/ex01_hello.py</a></div>\n<p>実行してから、ブラウザで<code>http://127.0.0.1:5000/</code>を開きます。</p>\n<pre class=\"snippet lang-bash\">python 02_backend/01_server/example/ex01_hello.py</pre>\n<p>ターミナルに、ブラウザのアクセスごとに<code>GET / HTTP/1.1\" 200</code>のような行が出ます。これが、さきほどNetworkタブで見たリクエストです。止めるときは、ターミナルで<code>Ctrl+C</code>を押します。</p>\n<p><code>debug=True</code>は、コードを変えると自動で再起動し、エラーの詳細も表示する、開発中の設定です。<b>公開するときは、必ず外します</b>（<a href=\"../../../00_docs/deploy/src/index.html\">deploy</a>）。</p>\n<a class=\"anchor\" id=\"flaskの中で何が起きるか\"></a><h3>Flaskの中で何が起きるか</h3>\n<p>ブラウザが<code>/</code>にアクセスすると、Flaskは、<b>ルートの一覧</b>から、そのURLの担当の関数を探して、<b>呼び出します</b>。関数が<code>return</code>で返した値を、<b>レスポンス</b>にして、ブラウザに返します。<code>@app.route('/')</code>は、「この関数を、<code>/</code>の担当にする」という<b>登録</b>でした。</p>\n<a class=\"anchor\" id=\"確認問題5節\"></a><h3>確認問題（5節）</h3>\n<ul>\n<li><a href=\"../question/01_about/app.py\">01_about</a>：<code>/about</code>のルートを足して、「プロフィール」と表示する（解答：<a href=\"../question/answer/01_about/app.py\">answer</a>）\n</li>\n<li><a href=\"../question/02_html/app.py\">02_html</a>：文字列ではなく、HTML（見出しと段落）を返す（解答：<a href=\"../question/answer/02_html/app.py\">answer</a>）\n</li>\n<li><a href=\"../question/03_request_info/app.py\">03_request_info</a>：<code>request</code>を使って、届いたリクエストのメソッドとパスを表示する（解答：<a href=\"../question/answer/03_request_info/app.py\">answer</a>）\n</li></ul>",
  "subs": [
   "Flaskの中で何が起きるか",
   "確認問題（5節）"
  ]
 },
 {
  "title": "Pythonからリクエストを送る",
  "label": "6. ",
  "html": "<a class=\"anchor\" id=\"6-pythonからリクエストを送る\"></a><p>ブラウザやcurlの代わりに、Pythonからもリクエストを送れます。標準ライブラリの<code>urllib</code>を使います。</p>\n<pre class=\"snippet lang-python\">from urllib.request import urlopen\n\nwith urlopen('http://127.0.0.1:5000/') as response:\n    print(response.status)                       # 200\n    print(response.headers['Content-Type'])      # text/html; charset=utf-8\n    print(response.read().decode('utf-8'))       # Hello, Flask!</pre>\n<div class=\"callout\"><a href=\"../example/ex02_request.py\">example/ex02_request.py</a></div>\n<p>Flaskのサーバーを動かしたまま、別のターミナルで実行します。<b>ブラウザもcurlもPythonも、同じ決まり（HTTP）でサーバーと話している</b>ことが分かります。</p>",
  "subs": []
 },
 {
  "title": "完成例を動かして、ゴールを見る",
  "label": "7. ",
  "html": "<a class=\"anchor\" id=\"7-完成例を動かしてゴールを見る\"></a><p>この編で作るサイトの完成例を、先に動かしてみましょう。<a href=\"../../08_sample_site/src/index.html\">08_sample_site</a>のREADMEの手順で起動します。</p>\n<ol>\n<li>トップ・制作実績・お問い合わせのページを開き、Networkタブで通信を見る\n</li>\n<li>制作実績のページを開いたときに、<code>/api/works</code>へのリクエストが出ていることを確かめる\n</li>\n<li><code>/admin/</code>を開くと、ログイン画面に移動する（302）ことを確かめる\n</li>\n<li>ログイン（<code>admin</code> / <code>admin1234</code>）して、作品やお知らせを追加してみる\n</li></ol>\n<p>どんな機能を、どの章で作るのかは、次のとおりです。</p>\n<table><tr><th>章</th><th>作るもの</th></tr><tr><td><a href=\"../../02_flask_basic/src/index.html\">02_flask_basic</a></td><td>ページごとのURLと、エラーページ</td></tr><tr><td><a href=\"../../03_template/src/index.html\">03_template</a></td><td>共通のヘッダー・フッターと、作品の一覧</td></tr><tr><td><a href=\"../../04_form/src/index.html\">04_form</a></td><td>お問い合わせフォーム</td></tr><tr><td><a href=\"../../05_sql/src/index.html\">05_sql</a>・<a href=\"../../06_flask_sqlalchemy/src/index.html\">06_flask_sqlalchemy</a></td><td>データベースに保存する</td></tr><tr><td><a href=\"../../07_login/src/index.html\">07_login</a></td><td>管理者だけが使える管理画面</td></tr><tr><td><a href=\"../../../00_docs/api/src/index.html\">api</a></td><td>作品のAPIと、JavaScriptからの利用</td></tr><tr><td><a href=\"../../../00_docs/deploy/src/index.html\">deploy</a></td><td>インターネットに公開する</td></tr></table>\n<p>環境構築（Python・仮想環境・ライブラリ）は、<a href=\"../../../00_docs/setup/src/backend.html\">00_docs/setup/backend</a>で済ませておきます。</p>",
  "subs": []
 },
 {
  "title": "練習問題：サイトに組み込む",
  "label": "8. ",
  "html": "<a class=\"anchor\" id=\"8-練習問題サイトに組み込む\"></a><p><a href=\"../challenge/challenge.py\">challenge/challenge.py</a>に、解答用のファイルがあります。解答は<a href=\"../challenge/answer/\">answer/</a>です。</p>\n<ol>\n<li><b>ポートを変える</b>：サーバーを5000番ではなく、<b>5050番</b>で起動します。ブラウザで開き、URLのどこが変わるかを確かめます。\n</li>\n<li><b>ページを足す</b>：<code>/hello</code>にアクセスすると、<code>こんにちは</code>を返すようにします。\n</li>\n<li><b>ヘッダーを見る</b>：curlで<code>/hello</code>にアクセスして、ステータスコードと<code>Content-Type</code>を確かめます。\n</li>\n<li><b>404を見る</b>：存在しないURL（<code>/nothing</code>）にアクセスして、Networkタブでステータスコードを確かめます。\n</li></ol>",
  "subs": []
 }
];
