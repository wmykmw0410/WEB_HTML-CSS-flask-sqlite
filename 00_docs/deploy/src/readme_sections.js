/* この章のページの文章データ。以前は README.md から自動生成していたが、README.md は削除したので、このファイルを直接編集する（_shared/build_chapter_page.py の注意を参照） */
const README_TITLE = "09 公開する（デプロイ）";
const README_NAV = "バックエンド編 ／ 前の章：<a href=\"../../api/src/index.html\">api</a> ／ 次の章：<a href=\"../../../02_backend/08_sample_site/src/index.html\">08_sample_site（完成例）</a>";
const README_LEAD = "<p>ここまで作ったサイトは、自分のパソコンの中でしか見られません。この章では、<b>インターネットに公開</b>して、URLを人に見せられるようにするための準備を学びます。公開することを、<b>デプロイ</b>といいます。</p>";
const README_SECTIONS = [
 {
  "title": "開発と本番は、違う",
  "label": "1. ",
  "html": "<a class=\"anchor\" id=\"1-開発と本番は違う\"></a><p>自分のパソコンで動かす環境を<b>開発環境</b>、公開するサーバーを<b>本番環境</b>といいます。本番では、次のことが変わります。</p>\n<table><tr><th>項目</th><th>開発</th><th>本番</th></tr><tr><td>サーバーの起動</td><td><code>python app.py</code>（Flaskの開発用サーバー）</td><td><b>Gunicorn</b>などの、本番用のサーバー</td></tr><tr><td><code>debug</code></td><td><code>True</code>（エラーの詳細が見える。コードを変えると再起動する）</td><td><b>必ず<code>False</code></b></td></tr><tr><td><code>SECRET_KEY</code></td><td>コードに書いた仮の値</td><td><b>推測できない長い文字列を、環境変数で渡す</b></td></tr><tr><td>データベース</td><td>SQLiteのファイル</td><td>多くの場合、外部のデータベース（PostgreSQLなど）</td></tr><tr><td>通信</td><td>HTTP（<code>127.0.0.1</code>）</td><td><b>HTTPS</b>（暗号化された通信）</td></tr></table>\n<div class=\"callout\"><b><code>debug=True</code>のまま公開してはいけません。</b> エラーの画面から、サーバー内のコードや変数が見えてしまい、場合によっては、外部からPythonのコードを実行されてしまいます。</div>\n<table><tr><th>用語</th><th>意味</th></tr><tr><td><b>デプロイ</b></td><td>作ったアプリを、<b>インターネットに公開して、動かす</b>こと</td></tr><tr><td><b>開発環境</b></td><td>自分のパソコンで、動作を試す環境</td></tr><tr><td><b>本番環境</b></td><td>実際に、利用者が使う、<b>公開用の</b>サーバー</td></tr><tr><td><b>HTTPS</b></td><td>通信を<b>暗号化</b>したHTTP。第三者に、通信の内容を読まれにくい</td></tr></table>\n<a class=\"anchor\" id=\"debugtrueの危険\"></a><h3>debug=Trueの危険</h3>\n<p>下の図で、エラーが起きたときに、<code>debug</code>の設定で、何が見えるかを比べましょう。</p>",
  "subs": [
   "debug=Trueの危険"
  ]
 },
 {
  "title": "本番用のサーバー：Gunicorn",
  "label": "2. ",
  "html": "<a class=\"anchor\" id=\"2-本番用のサーバーgunicorn\"></a><p><code>app.run()</code>で起動するFlaskのサーバーは、<b>開発用</b>です。多くのアクセスを同時にさばけず、安全性も、本番を想定していません。本番では、<b>Gunicorn</b>のような<b>WSGIサーバー</b>でFlaskのアプリを動かします。</p>\n<pre class=\"snippet lang-bash\">pip install gunicorn\ngunicorn wsgi:app            # wsgi.py の中の app を起動する\ngunicorn -w 2 -b 127.0.0.1:8000 wsgi:app    # ワーカー（処理する人）を2つ、ポート8000で</pre>\n<div class=\"callout\"><a href=\"../example/ex02_gunicorn/\">example/ex02_gunicorn/</a></div>\n<p><code>wsgi:app</code>は、「<code>wsgi.py</code>というファイルの、<code>app</code>という名前のもの」です。</p>\n<pre class=\"snippet lang-python\"># wsgi.py\nfrom app import create_app\n\napp = create_app()</pre>\n<p>Webサイトの構成は、ふつう、次のように、役割が分かれています。</p>\n<pre class=\"snippet\">ブラウザ ──▶ Webサーバー（Nginxなど）──▶ APサーバー（Gunicorn + Flask）──▶ データベース\n              静的ファイルの配信・HTTPS      Pythonのアプリを動かす           データを保存する</pre>\n<p>多くのデプロイ用のサービスは、HTTPSやWebサーバーの部分を、サービスが用意してくれます。自分で用意するのは、<b>Gunicornで動くFlaskアプリ</b>と、<b>データベース</b>です。</p>\n<table><tr><th>用語</th><th>意味</th></tr><tr><td><b>WSGI</b></td><td>PythonのWebアプリと、Webサーバーをつなぐ、<b>共通の決まり</b>。Flaskは、この決まりに従っている</td></tr><tr><td><b>WSGIサーバー</b>（Gunicorn）</td><td>WSGIに従うアプリを、<b>本番向けに動かす</b>サーバー</td></tr><tr><td><b>ワーカー</b></td><td>リクエストを<b>実際に処理する</b>プロセス。複数あると、同時に処理できる（<code>-w 2</code>）</td></tr><tr><td><b>Webサーバー</b>（リバースプロキシ）</td><td>ブラウザの窓口になって、<b>HTTPSの処理</b>や静的ファイルの配信をし、リクエストをAPサーバーに<b>取り次ぐ</b></td></tr><tr><td><b>APサーバー</b></td><td>アプリケーション（Flask）を、動かすサーバー</td></tr></table>\n<p>下の図で、1回のアクセスが、どう取り次がれるかを確かめましょう。</p>\n<a class=\"anchor\" id=\"確認問題2節\"></a><h3>確認問題</h3>\n<p>学習した直後に、取り組みます。問題のフォルダにあるファイルに書き足して、<code>python</code>・ブラウザ・<code>curl</code>で確かめます。最初の説明文（docstring）に、内容とヒントがあります。</p>\n<ul>\n<li><a href=\"../question/04_wsgi/wsgi.py\">04_wsgi</a>：Gunicornが読み込む入口（<code>wsgi.py</code>）を書く（解答：<a href=\"../question/answer/04_wsgi/wsgi.py\">answer</a>）\n</li></ul>",
  "subs": [
   "確認問題"
  ]
 },
 {
  "title": "設定は、環境変数で渡す",
  "label": "3. ",
  "html": "<a class=\"anchor\" id=\"3-設定は環境変数で渡す\"></a><p><code>SECRET_KEY</code>やデータベースのパスワードを、コードに書いてはいけません。コードをGitHubに置くと、<b>誰にでも読めてしまう</b>からです。<b>環境変数</b>で、実行するときに渡します。</p>\n<pre class=\"snippet lang-python\">import os\n\nSECRET_KEY = os.environ.get('SECRET_KEY')\nif not SECRET_KEY:\n    raise RuntimeError('環境変数 SECRET_KEY を設定してください')    # 無いまま、動かさない</pre>\n<div class=\"callout\"><a href=\"../example/ex01_config.py\">example/ex01_config.py</a></div>\n<pre class=\"snippet lang-bash\">export SECRET_KEY=\"$(python -c 'import secrets; print(secrets.token_hex(32))')\"\npython example/ex01_config.py</pre>\n<p><code>secrets.token_hex(32)</code>は、推測できない、ランダムな文字列を作ります。</p>\n<table><tr><th>用語</th><th>意味</th></tr><tr><td><b>環境変数</b></td><td>プログラムの<b>外側</b>から、実行時に渡す、「名前と値」の設定</td></tr><tr><td><b>シークレット</b></td><td>外に漏れてはいけない値（<code>SECRET_KEY</code>・データベースのパスワード）</td></tr><tr><td><code>.env</code></td><td>環境変数を、開発中に書いておくファイル。<b>Gitに載せない</b></td></tr><tr><td><code>.env.example</code></td><td><code>.env</code>の<b>項目名だけ</b>を書いた見本。Gitに載せる</td></tr><tr><td><code>.gitignore</code></td><td>Gitに載せないファイルを、指定するファイル</td></tr></table>\n<a class=\"anchor\" id=\"コードに書くとどうなるか\"></a><h3>コードに書くと、どうなるか</h3>\n<p>下の図で、秘密の値を、コードに書いた場合と、環境変数で渡した場合を比べましょう。</p>\n<p>開発中に、環境変数を毎回入力するのは大変です。<code>.env</code>ファイルに書き、読み込む方法もあります。<b><code>.env</code>は、必ず<code>.gitignore</code>に入れて、Gitに載せません。</b>代わりに、中身の<b>項目名だけ</b>を書いた、<code>.env.example</code>を、Gitに載せておきます。</p>\n<pre class=\"snippet\"># .env.example（値は空にして、Git に載せる）\nSECRET_KEY=\nDATABASE_URL=\nADMIN_PASSWORD=</pre>\n<a class=\"anchor\" id=\"確認問題3節\"></a><h3>確認問題</h3>\n<ul>\n<li><a href=\"../question/01_load_config/solution.py\">01_load_config</a>：環境変数から設定を作り、<code>SECRET_KEY</code>が無ければ止める（解答：<a href=\"../question/answer/01_load_config/solution.py\">answer</a>）\n</li></ul>",
  "subs": [
   "コードに書くと、どうなるか",
   "確認問題"
  ]
 },
 {
  "title": "必要なライブラリを、書き出す",
  "label": "4. ",
  "html": "<a class=\"anchor\" id=\"4-必要なライブラリを書き出す\"></a><p>本番のサーバーは、まっさらな環境です。必要なライブラリを、<code>requirements.txt</code>に書いておくと、<code>pip install -r requirements.txt</code>で、同じ環境を作れます。</p>\n<pre class=\"snippet\">Flask==2.3.3\nFlask-WTF==1.2.2\nFlask-Login==0.6.3\nFlask-SQLAlchemy==3.0.3\nSQLAlchemy==2.0.48\nemail-validator&gt;=2.0\ngunicorn==23.0.0\npsycopg2-binary          # PostgreSQL を使うとき</pre>\n<p><a href=\"../../../02_backend/08_sample_site/app/requirements.txt\">08_sample_site/app/requirements.txt</a>が、この形です。<code>pip freeze</code>で、いま入っているものを書き出すこともできます。</p>",
  "subs": []
 },
 {
  "title": "データベースを、本番用にする",
  "label": "5. ",
  "html": "<a class=\"anchor\" id=\"5-データベースを本番用にする\"></a><p>SQLiteは、1つのファイルにデータを保存します。公開用のサービスでは、<b>再起動やデプロイのたびに、ファイルが消える</b>ことがあります。本番では、アプリとは別に動く、<b>外部のデータベース</b>（PostgreSQLなど）を使うことが多いです。</p>\n<p>Flask-SQLAlchemyは、接続先を<b>URL</b>で指定するだけなので、コードはほとんど変えずに、切り替えられます。</p>\n<pre class=\"snippet lang-python\">uri = os.environ.get('DATABASE_URL', 'sqlite:///site.sqlite')      # 無ければ、SQLite\nif uri.startswith('postgres://'):                                  # 古い書き方の URL を直す\n    uri = uri.replace('postgres://', 'postgresql://', 1)\napp.config['SQLALCHEMY_DATABASE_URI'] = uri</pre>\n<table><tr><th>DB</th><th>URLの例</th></tr><tr><td>SQLite</td><td><code>sqlite:///site.sqlite</code></td></tr><tr><td>PostgreSQL</td><td><code>postgresql://ユーザー:パスワード@ホスト:5432/データベース名</code></td></tr></table>\n<p>接続のURLには、パスワードが入っています。<b>環境変数に入れて、コードには書きません。</b></p>\n<a class=\"anchor\" id=\"sqliteのファイルは消えることがある\"></a><h3>SQLiteのファイルは、消えることがある</h3>\n<p>公開用のサービスでは、アプリの<b>ファイルが、再デプロイや再起動のたびに、作り直される</b>ことがあります。SQLiteのデータベースは、アプリと同じ場所の<b>ファイル</b>なので、いっしょに消えることがあります。下の図で、確かめましょう。</p>\n<a class=\"anchor\" id=\"接続のurlの読み方\"></a><h3>接続のURLの読み方</h3>\n<p>データベースのURLは、次のように、読みます。</p>\n<a class=\"anchor\" id=\"確認問題5節\"></a><h3>確認問題</h3>\n<ul>\n<li><a href=\"../question/02_fix_db_url/solution.py\">02_fix_db_url</a>：<code>postgres://</code>を<code>postgresql://</code>に直す（解答：<a href=\"../question/answer/02_fix_db_url/solution.py\">answer</a>）\n</li>\n<li><a href=\"../question/03_mask_url/solution.py\">03_mask_url</a>：ログに出す前に、URLのパスワードを隠す（解答：<a href=\"../question/answer/03_mask_url/solution.py\">answer</a>）\n</li></ul>",
  "subs": [
   "SQLiteのファイルは、消えることがある",
   "接続のURLの読み方",
   "確認問題"
  ]
 },
 {
  "title": "公開する流れ",
  "label": "6. ",
  "html": "<a class=\"anchor\" id=\"6-公開する流れ\"></a><p>多くのデプロイ用のサービス（PaaS）は、<b>GitHubにコードを置き、サービスに連携すると、自動で動かしてくれる</b>仕組みです。サービスごとに、画面や手順、無料枠の条件が違い、変わりやすいので、<b>各サービスの公式の説明に従います</b>。共通の流れは、次のとおりです。</p>\n<ol>\n<li>コードを、GitHubに置く（<code>.env</code>・<code>instance/</code>・<code>__pycache__/</code>は、<code>.gitignore</code>で除く）\n</li>\n<li>サービスに登録し、GitHubのリポジトリを連携する\n</li>\n<li><b>起動のコマンド</b>を指定する（例：<code>gunicorn wsgi:app</code>）\n</li>\n<li><b>環境変数</b>を設定する（<code>SECRET_KEY</code>・<code>DATABASE_URL</code>・<code>ADMIN_PASSWORD</code>など）\n</li>\n<li>データベースを用意する（サービスのデータベース機能を使う）\n</li>\n<li>初回に、初期データ（管理者）を作る（<code>python seed.py</code>を、サービスで実行する）\n</li>\n<li>発行されたURLを開いて、動作を確かめる\n</li></ol>\n<p>起動のコマンドを、<code>Procfile</code>というファイルに書くサービスもあります。</p>\n<pre class=\"snippet\">web: gunicorn wsgi:app</pre>",
  "subs": []
 },
 {
  "title": "公開したあとの確認",
  "label": "7. ",
  "html": "<a class=\"anchor\" id=\"7-公開したあとの確認\"></a><p>公開したら、次の点を確かめます。</p>\n<table><tr><th>確認</th><th>方法</th></tr><tr><td>ページが表示される</td><td>全ページを開く</td></tr><tr><td>HTTPSになっている</td><td>アドレス欄が<code>https://</code>で始まる</td></tr><tr><td>管理画面にログインできる</td><td>ログインして、作品を追加してみる</td></tr><tr><td>未ログインでは、管理画面に入れない</td><td>ログアウトして、<code>/admin/</code>を開く（ログイン画面へ移動する）</td></tr><tr><td>エラーの詳細が見えない</td><td>存在しないURLを開く（簡単なエラーページだけが出る）</td></tr><tr><td>データが消えない</td><td>作品を追加して、サービスの再起動のあとに、残っているか見る</td></tr><tr><td>開発者ツールのNetwork</td><td>制作実績ページで<code>/api/works</code>が、200で返る</td></tr></table>\n<p>うまく動かないときは、サービスの<b>ログ</b>を見ます。Flaskのエラーは、ログに出ます。</p>\n<p>そのほかの公開前の確認として、管理者のパスワード（<code>seed.py</code>の<code>admin1234</code>）を、<b>必ず、推測されにくいものに変えます</b>（<code>ADMIN_PASSWORD</code>環境変数）。</p>",
  "subs": []
 },
 {
  "title": "更新と、データベースの構造の変更",
  "label": "8. ",
  "html": "<a class=\"anchor\" id=\"8-更新とデータベースの構造の変更\"></a><p>コードを直したら、GitHubに送ると、サービスが自動で、新しいコードで動かし直します。</p>\n<p>ただし、<b>データベースの構造</b>（テーブルや列）を変えたいときは、注意が必要です。<code>db.create_all()</code>は、すでにあるテーブルを変更しません。学習中は、データベースを作り直して済ませましたが、<b>公開したサイトのデータは、消せません</b>。</p>\n<p>データを残したまま、構造を変えるのが、<b>マイグレーション</b>です。Flaskでは、<b>Flask-Migrate</b>を使います。</p>\n<pre class=\"snippet lang-python\">from flask_migrate import Migrate\n\nmigrate = Migrate(app, db)</pre>\n<pre class=\"snippet lang-bash\">export FLASK_APP=app.py          # Flask アプリの場所（Windows は set FLASK_APP=app.py）\nflask db init                    # 最初に1回だけ：migrations フォルダを作る\nflask db migrate -m \"add is_featured\"    # モデルとDBの違いを調べて、変更の手順書（マイグレーションファイル）を作る\nflask db upgrade                 # 手順書を、データベースに適用する\nflask db downgrade               # 1つ前に戻す</pre>\n<div class=\"callout\"><a href=\"../example/ex03_migrate/\">example/ex03_migrate/</a></div>\n<p>流れは、次のとおりです。</p>\n<ol>\n<li>モデルに、列を足す（例：<code>Work</code>に<code>is_featured = db.Column(db.Boolean, default=False)</code>）\n</li>\n<li><code>flask db migrate -m \"説明\"</code>で、変更の手順書を作る\n</li>\n<li><b><code>migrations/versions/</code>にできたファイルを、目で見て確かめる</b>（自動で作られた内容が、意図どおりか）\n</li>\n<li><code>flask db upgrade</code>で、適用する\n</li></ol>\n<table><tr><th>用語</th><th>意味</th></tr><tr><td><b>マイグレーション</b></td><td>テーブルの構造の変更を、<b>データを残したまま</b>行うこと。変更の手順を、ファイルとして記録する</td></tr><tr><td><b>マイグレーションファイル</b></td><td>変更の手順書（<code>migrations/versions/</code>の中のファイル）。<code>upgrade</code>と<code>downgrade</code>が書かれている</td></tr><tr><td><code>flask db upgrade</code></td><td>手順書を、データベースに<b>適用する</b></td></tr><tr><td><code>flask db downgrade</code></td><td>適用した手順書を、<b>1つ戻す</b></td></tr></table>\n<a class=\"anchor\" id=\"列を足したいときどうなるか\"></a><h3>列を足したいとき、どうなるか</h3>\n<p>すでにデータが入っているテーブルに、列を足したいときの、3つのやり方を、下の図で比べましょう。</p>\n<div class=\"callout\"><b>列の名前を変えると、「削除して、追加」と解釈されることがあります。</b> その場合、データが消えます。生成されたファイルは、必ず確認します。</div>",
  "subs": [
   "列を足したいとき、どうなるか"
  ]
 },
 {
  "title": "練習問題：サイトに組み込む",
  "label": "9. ",
  "html": "<a class=\"anchor\" id=\"9-練習問題サイトに組み込む\"></a><p><a href=\"../challenge/challenge.py\">challenge/challenge.py</a>は、設定が、すべてコードに書かれたアプリです。これを、<b>公開できる形</b>に直す練習です。解答は<a href=\"../challenge/answer/\">answer/</a>です。</p>\n<ol>\n<li><b>設定を環境変数にする</b>：<code>SECRET_KEY</code>は、環境変数から読み、無ければ、起動を止める。<code>DEBUG</code>は、環境変数<code>FLASK_DEBUG</code>が<code>1</code>のときだけ、有効にする\n</li>\n<li><b>データベースのURLを、環境変数にする</b>：<code>DATABASE_URL</code>があればそれを使い、無ければSQLiteにする。<code>postgres://</code>で始まるときは、<code>postgresql://</code>に直す\n</li>\n<li><b>公開用のファイルを用意する</b>：<code>wsgi.py</code>・<code>requirements.txt</code>・<code>Procfile</code>・<code>.env.example</code>・<code>.gitignore</code>を作る\n</li>\n<li><b>Gunicornで動かす</b>：ローカルで、<code>gunicorn wsgi:app</code>で起動して、ブラウザで開く\n</li>\n<li><b>（発展）マイグレーション</b>：<code>ex03_migrate</code>のとおりに、モデルに列を足して、<code>flask db migrate</code>と<code>upgrade</code>を行う\n</li></ol>",
  "subs": []
 },
 {
  "title": "00_my_appを、公開できる形にする",
  "label": "10. ",
  "html": "<a class=\"anchor\" id=\"10-00_my_appを公開できる形にする\"></a><p><a href=\"../../../02_backend/00_my_app/src/index.html\">00_my_app</a>を、公開できる形に直します。</p>\n<ul>\n<li><code>app.py</code>を、<code>create_app()</code>を作る形にして、設定を環境変数から読む\n</li>\n<li><code>wsgi.py</code>・<code>requirements.txt</code>・<code>Procfile</code>・<code>.env.example</code>・<code>.gitignore</code>を用意する\n</li>\n<li>管理者のパスワードを、環境変数で渡せるようにする（<a href=\"../../../02_backend/08_sample_site/app/seed.py\">08_sample_site/app/seed.py</a>）\n</li>\n<li>公開する前に、確認の表を、1つずつ試す\n</li></ul>",
  "subs": []
 },
 {
  "title": "次のステップ",
  "label": "11. ",
  "html": "<a class=\"anchor\" id=\"11-次のステップ\"></a><p>ここまでで、<b>HTML・CSS・JavaScriptのページを、Flaskのサーバーで動かし、データベースに保存して、管理者だけが更新でき、APIでデータを渡す、サイト</b>が作れました。完成例は、<a href=\"../../../02_backend/08_sample_site/src/index.html\">08_sample_site</a>です。</p>\n<p>さらに学ぶなら、次のような内容があります。</p>\n<ul>\n<li><b>アプリの構造化</b>：ルートが増えたときの、Blueprintでの分け方\n</li>\n<li><b>テスト</b>：<code>pytest</code>と、Flaskの<code>test_client</code>で、動作を確認するコードを書く\n</li>\n<li><b>型ヒント</b>：関数の引数や戻り値に、型を書いて、読みやすく・間違えにくくする\n</li>\n<li><b>JOINなどの、SQLの応用</b>：複数のテーブルを、使いこなす\n</li></ul>",
  "subs": []
 }
];
