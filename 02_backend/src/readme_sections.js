/* この章のページの文章データ。以前は README.md から自動生成していたが、README.md は削除したので、このファイルを直接編集する（_shared/build_chapter_page.py の注意を参照） */
const README_TITLE = "バックエンド編";
const README_NAV = "";
const README_LEAD = "<p>サーバーの中で動く<b>Python・Flask・データベース</b>を学びます。</p>";
const README_SECTIONS = [
 {
  "title": "ゴール",
  "label": "",
  "html": "<a class=\"anchor\" id=\"ゴール\"></a><p>フロントエンド編で作ったポートフォリオ（<a href=\"../../01_frontend/13_homepage/src/index.html\">13_homepage</a>）を、<b>自分で更新できるサイト</b>にします。完成例は<a href=\"../08_sample_site/src/index.html\">08_sample_site</a>です。まず動かして、ゴールを体験しておきましょう。</p>\n<table><tr><th>機能</th><th>フロントエンド編</th><th>バックエンド編のゴール</th></tr><tr><td>制作実績</td><td><code>works.json</code>を<code>fetch</code>して表示</td><td>データベースに保存し、管理画面で追加・編集・削除する。APIで、JavaScriptに渡す</td></tr><tr><td>お知らせ</td><td>HTMLに直接書く</td><td>データベースに保存し、管理画面から投稿する</td></tr><tr><td>お問い合わせ</td><td>JavaScriptのチェックだけで、送信先が無い</td><td>サーバーで受け取って、データベースに保存する</td></tr></table>\n<p>環境構築は<a href=\"../../00_docs/setup/src/backend.html\">00_docs/setup/backend</a>（ライブラリは<a href=\"../../00_docs/setup/requirements.txt\">00_docs/setup/requirements.txt</a>でまとめてインストール）、章をまたいで出てくる用語は<a href=\"../../00_docs/glossary/src/index.html\">00_docs/glossary</a>（用語集）にまとめています。</p>",
  "subs": []
 },
 {
  "title": "章の構成",
  "label": "",
  "html": "<a class=\"anchor\" id=\"章の構成\"></a><table><tr><th>章</th><th>内容</th><th>作るもの</th></tr><tr><td><a href=\"../01_server/src/index.html\">01_server</a></td><td>サーバーとは。リクエストとレスポンス・URL・Networkタブ・<code>curl</code>・はじめてのFlask</td><td>最初のFlaskアプリ</td></tr><tr><td><a href=\"../02_flask_basic/src/index.html\">02_flask_basic</a></td><td>ルーティング・デコレータ・URLの変数・HTTPメソッド・エラーページ</td><td>ホーム・制作実績・作品の詳細のURL</td></tr><tr><td><a href=\"../03_template/src/index.html\">03_template</a></td><td>Jinja2・テンプレートの継承</td><td>共通のヘッダーとフッター・作品の一覧</td></tr><tr><td><a href=\"../04_form/src/index.html\">04_form</a></td><td>フォーム・入力チェック・<code>flash</code>・Flask-WTF・CSRF対策</td><td>お問い合わせフォーム</td></tr><tr><td><a href=\"../05_sql/src/index.html\">05_sql</a></td><td>SQLの基本（CREATE・INSERT・SELECT・UPDATE・DELETE・JOIN）</td><td>作品・お知らせ・お問い合わせのテーブル</td></tr><tr><td><a href=\"../06_flask_sqlalchemy/src/index.html\">06_flask_sqlalchemy</a></td><td>Flask-SQLAlchemy・CRUD・リレーション</td><td>データベースに保存する</td></tr><tr><td><a href=\"../07_login/src/index.html\">07_login</a></td><td>Cookieとセッション・パスワードのハッシュ化・Flask-Login</td><td>管理者だけが使える管理画面</td></tr><tr><td><a href=\"../../00_docs/api/src/index.html\">api</a></td><td>API・JSON・REST・<code>fetch</code></td><td><code>/api/works</code>と、<code>fetch</code>で表示するページ</td></tr><tr><td><a href=\"../../00_docs/deploy/src/index.html\">deploy</a></td><td>本番環境・Gunicorn・環境変数・公開・Flask-Migrate</td><td>公開できる形のサイト</td></tr><tr><td><a href=\"../08_sample_site/src/index.html\">08_sample_site</a></td><td>完成例</td><td>自分で更新できるポートフォリオサイト</td></tr><tr><td><a href=\"../00_my_app/src/index.html\">00_my_app</a></td><td>自分のサイト</td><td>各章で学んだ内容を、ここに積み上げていく</td></tr></table>",
  "subs": []
 },
 {
  "title": "進め方",
  "label": "",
  "html": "<a class=\"anchor\" id=\"進め方\"></a><ol>\n<li><a href=\"../08_sample_site/src/index.html\">08_sample_site</a>を動かして、完成した形を見ておく\n</li>\n<li><a href=\"../01_server/src/index.html\">01_server</a>から、順に進める。各章は、次の3つで構成されている\n<ul>\n<li><code>example/</code>：動かして学ぶサンプル\n</li>\n<li><code>question/</code>：1つの考え方を確かめる、短い確認問題（4〜6問）。<b>学習した節の、すぐ後ろ</b>にある。解答は<code>question/answer/</code>\n</li>\n<li><code>challenge/</code>：サイトに組み込む、長めの練習問題（解答は<code>challenge/answer/</code>）\n</li></ul>\n</li>\n<li>各章の最後の「00_my_appに組み込む」で、自分のサイト（<a href=\"../00_my_app/src/index.html\">00_my_app</a>）を育てる\n</li>\n<li>迷ったら、完成例と見比べる\n</li></ol>",
  "subs": []
 }
];
