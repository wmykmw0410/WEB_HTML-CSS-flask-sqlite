/* この章のページの文章データ。以前は README.md から自動生成していたが、README.md は削除したので、このファイルを直接編集する（_shared/build_chapter_page.py の注意を参照） */
const README_TITLE = "08_sample_site：自分で更新できるポートフォリオサイト（完成例）";
const README_NAV = "<b>お問い合わせは、サイトのデータベースに保存されるだけです。</b> メールなどでの通知はありません。管理者が管理画面（<code>/admin/contacts</code>）を開いて、確認します。";
const README_LEAD = "<p><a href=\"../../../01_frontend/13_homepage/src/index.html\">01_frontend/13_homepage</a>で作った山田 太郎のポートフォリオを、Flask で動かして、<b>自分で更新できるようにした</b>サイトです。</p>\n<table><tr><th>機能</th><th>13_homepage（フロントエンドだけ）</th><th>08_sample_site（サーバーあり）</th></tr><tr><td>制作実績</td><td><code>data/works.json</code> を <code>fetch</code> して表示</td><td>DB に入れ、管理画面で追加・編集・削除。<code>/api/works</code> を <code>fetch</code> して表示</td></tr><tr><td>お知らせ</td><td><code>index.html</code> に直接書く</td><td>DB に入れ、管理画面で投稿。トップに表示</td></tr><tr><td>お問い合わせ</td><td>JavaScript のチェックだけで、送信先が無い</td><td>サーバーで受け取って DB に保存。管理画面で既読・削除</td></tr></table>";
const README_SECTIONS = [
 {
  "title": "動かし方",
  "label": "",
  "html": "<a class=\"anchor\" id=\"動かし方\"></a><p>仮想環境を有効にして、次を実行します。</p>\n<pre class=\"snippet lang-bash\">pip install -r 02_backend/08_sample_site/app/requirements.txt\ncd 02_backend/08_sample_site/app\npython seed.py      # 初回だけ：管理者（admin / admin1234）、作品、お知らせ、お問い合わせの例を入れる\npython app.py       # http://127.0.0.1:5090 を開く</pre>",
  "subs": []
 },
 {
  "title": "ページ",
  "label": "",
  "html": "<a class=\"anchor\" id=\"ページ\"></a><table><tr><th>URL</th><th>内容</th><th>ログイン</th></tr><tr><td><code>/</code> <code>/about</code> <code>/works</code></td><td>ホーム・プロフィール・制作実績</td><td>不要</td></tr><tr><td><code>/contact</code></td><td>お問い合わせフォーム（サーバーでも入力チェック。DB に保存）</td><td>不要</td></tr><tr><td><code>/auth/login</code></td><td>管理者ログイン</td><td>不要</td></tr><tr><td><code>/admin/</code></td><td>管理画面のトップ</td><td>必要</td></tr><tr><td><code>/admin/works</code> <code>/admin/news</code> <code>/admin/contacts</code></td><td>作品・お知らせ・お問い合わせの管理</td><td>必要</td></tr></table>",
  "subs": []
 },
 {
  "title": "API",
  "label": "",
  "html": "<a class=\"anchor\" id=\"api\"></a><table><tr><th>メソッド</th><th>URL</th><th>内容</th><th>ログイン</th><th>成功時</th></tr><tr><td>GET</td><td><code>/api/works</code></td><td>作品の一覧（<code>?tag=Python</code> で絞り込み）</td><td>不要</td><td>200</td></tr><tr><td>GET</td><td><code>/api/works/&lt;id&gt;</code></td><td>1件を取得</td><td>不要</td><td>200</td></tr><tr><td>POST</td><td><code>/api/works</code></td><td>作品を追加</td><td>必要</td><td>201</td></tr><tr><td>PUT</td><td><code>/api/works/&lt;id&gt;</code></td><td>送った項目だけ更新</td><td>必要</td><td>200</td></tr><tr><td>DELETE</td><td><code>/api/works/&lt;id&gt;</code></td><td>削除</td><td>必要</td><td>204</td></tr><tr><td>GET</td><td><code>/api/news</code></td><td>お知らせの一覧</td><td>不要</td><td>200</td></tr></table>\n<ul>\n<li>入力が正しくないときは 400、無いものは 404、ログインしていない書き込みは 401 を、<code>{\"error\": \"...\"}</code> で返します。\n</li>\n<li>書き込みは CSRF 対策のため、ページの <code>&lt;meta name=\"csrf-token\"&gt;</code> の値を <code>X-CSRFToken</code> ヘッダーに付けて送ります。\n</li></ul>",
  "subs": []
 },
 {
  "title": "13_homepage からの変更点",
  "label": "",
  "html": "<a class=\"anchor\" id=\"13_homepage-からの変更点\"></a><ul>\n<li>各ページの HTML を、<code>base.html</code>（ひな型）と、ページごとのテンプレートに分けました。\n</li>\n<li><code>home.js</code>・<code>works.js</code> の <code>fetch('data/works.json')</code> を、<code>fetch('/api/works')</code> に変えました。\n</li>\n<li><code>contact.js</code> は、入力に問題があるときだけ送信を止め、問題が無ければサーバーへ送ります（通知はサーバーの <code>flash()</code> が出します）。\n</li></ul>",
  "subs": []
 },
 {
  "title": "設計のポイント",
  "label": "",
  "html": "<a class=\"anchor\" id=\"設計のポイント\"></a><ul>\n<li>管理画面は、Blueprint の <code>before_request</code> に <code>login_required</code> を付けて、すべてのページを保護しています。\n</li>\n<li>管理者は <code>seed.py</code> で作ります（来訪者の登録機能はありません）。パスワードは、環境変数 <code>ADMIN_PASSWORD</code> で変えられます。\n</li>\n<li>ログイン後の移動先（<code>?next=</code>）は、このサイト内のパスだけを許可します。\n</li>\n<li>設定は環境変数（<code>SECRET_KEY</code>・<code>DATABASE_URL</code>）から読みます。公開するときは必ず設定します。\n</li>\n<li>テーブルは <code>db.create_all()</code> で作ります。列を足すときは、<code>instance/site.sqlite</code> を消して作り直します。\n</li></ul>",
  "subs": []
 }
];
