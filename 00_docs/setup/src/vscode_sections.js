/* このページの文章データ。以前は md から自動生成していたが、md は削除したので、このファイルを直接編集する（_shared/build_docs_pages.py の注意を参照） */
const README_TITLE = "VS Codeのおすすめ拡張機能";
const README_NAV = "";
const README_LEAD = "<p>このカリキュラムを進める上で役立つVS Code拡張機能と、それぞれの基本的な使い方をまとめます。拡張機能は左端のアイコンバーの四角が4つ並んだアイコン（Extensions）から検索してインストールします。</p>";
const README_SECTIONS = [
 {
  "title": "Python開発",
  "label": "",
  "html": "<a class=\"anchor\" id=\"python開発\"></a><a class=\"anchor\" id=\"pythonmicrosoft\"></a><h3>Python（Microsoft）</h3>\n<p>Python開発の基本になる拡張機能です。インストールすると自動的に<b>Pylance</b>（後述）も一緒に入ります。</p>\n<ul>\n<li><b>インストール</b>: マーケットプレイスで<code>Python</code>を検索（発行元: Microsoft）\n</li>\n<li><b>使い方</b>:\n<ul>\n<li>ファイル右下、またはコマンドパレット（<code>Cmd+Shift+P</code> / <code>Ctrl+Shift+P</code>）から<code>Python: Select Interpreter</code>を実行し、使うPythonのバージョンを選ぶ\n</li>\n<li><code>.py</code>ファイルを開くと自動で構文ハイライト・補完が効くようになる\n</li>\n<li>エディタ右上の▷ボタン、またはターミナルで<code>python app.py</code>を実行してデバッグ実行もできる（左端の「実行とデバッグ」アイコンから<code>F5</code>でブレークポイントを使ったステップ実行も可能）\n</li></ul>\n</li></ul>\n<a class=\"anchor\" id=\"pylancemicrosoft\"></a><h3>Pylance（Microsoft）</h3>\n<p>Python拡張機能に同梱される、型チェック・補完機能です。Pythonのコードで、変数や関数の型の推論・補完・警告を、エディタ上で受けられます。</p>\n<ul>\n<li><b>使い方</b>: 変数や関数にカーソルを合わせると、推論された型がポップアップで表示される。関数の引数と違う型の値を渡すと波線で警告してくれる\n</li></ul>",
  "subs": [
   "Python（Microsoft）",
   "Pylance（Microsoft）"
  ]
 },
 {
  "title": "HTML/CSS/フロントエンド",
  "label": "",
  "html": "<a class=\"anchor\" id=\"htmlcssフロントエンド\"></a><a class=\"anchor\" id=\"live-serverritwick-dey\"></a><h3>Live Server（Ritwick Dey）</h3>\n<p><code>.html</code>ファイルを保存するたびに自動でブラウザをリロードしてくれる拡張機能です。<code>01_frontend/01_html_basics</code>〜<code>01_frontend/13_homepage</code>のようにFlaskを使わず<code>.html</code>を直接開いて確認する場面で便利です。</p>\n<ul>\n<li><b>使い方</b>: <code>.html</code>ファイルをエディタで開いた状態で右クリック →<code>Open with Live Server</code>。ブラウザが自動で開き、以後ファイルを保存するたびに自動更新される\n</li></ul>\n<a class=\"anchor\" id=\"jinjawholroyd\"></a><h3>Jinja（wholroyd）</h3>\n<p>Flaskのテンプレート（<code>{% %}</code>・<code>{{ }}</code>）にシンタックスハイライトを効かせる拡張機能です。<code>.html</code>の中にJinja2構文が混ざっていても見やすくなります（<code>02_backend/03_template</code>以降で使うテンプレートファイル全般）。</p>\n<ul>\n<li><b>使い方</b>: インストールするだけで、<code>templates/</code>以下の<code>.html</code>ファイルを開くと自動的にJinja構文がハイライトされる\n</li></ul>",
  "subs": [
   "Live Server（Ritwick Dey）",
   "Jinja（wholroyd）"
  ]
 },
 {
  "title": "データベース確認",
  "label": "",
  "html": "<a class=\"anchor\" id=\"データベース確認\"></a><a class=\"anchor\" id=\"sqlite-viewerflorian-klampfer-など\"></a><h3>SQLite Viewer（Florian Klampfer など）</h3>\n<p><code>.sqlite</code>ファイルの中身をGUIで確認できる拡張機能です。<code>02_backend/05_sql</code>以降の各章で生成される<code>instance/*.sqlite</code>の中身をSQLを書かずに見たいときに便利です。</p>\n<ul>\n<li><b>使い方</b>: サイドバーのエクスプローラーで<code>.sqlite</code>ファイルをクリックすると、テーブル一覧とデータがGUIで表示される（<code>flask db upgrade</code>などでDBファイルを作成した後に確認するとよい）\n</li></ul>",
  "subs": [
   "SQLite Viewer（Florian Klampfer など）"
  ]
 },
 {
  "title": "JSON APIの動作確認",
  "label": "",
  "html": "<a class=\"anchor\" id=\"json-apiの動作確認\"></a><a class=\"anchor\" id=\"thunder-clientranga-vadhineni\"></a><h3>Thunder Client（Ranga Vadhineni）</h3>\n<p>VS Code内でHTTPリクエストを送信できる拡張機能です。<code>curl</code>コマンドの代わりに使えます。<code>02_backend/04_form</code>のようにJSONを返すルートを作る章で、GET/POST/PUT/DELETEのリクエストをGUIで組み立てて試せます。</p>\n<ul>\n<li><b>使い方</b>:\n<ol>\n<li>左端のアイコンバーの雷マークから<code>Thunder Client</code>を開く\n</li>\n<li><code>New Request</code>でメソッド（GET/POST/PUTなど）とURL（例: <code>http://127.0.0.1:5000/api/memos</code>。ポート番号は各章のアプリに合わせる）を指定する\n</li>\n<li><code>Body</code>タブで<code>JSON</code>を選び、<code>{\"title\": \"テスト\", \"category\": \"仕事\", \"body\": \"本文\"}</code>のように送信データを書く\n</li>\n<li><code>Send</code>を押すとレスポンス（ステータスコード・JSON）が下に表示される\n</li>\n<li>ログインが必要なルートは、先に<code>/auth/login</code>にPOSTしてセッションCookieを取得する必要がある（Thunder ClientはCookieを自動で保持する）\n</li></ol>\n</li></ul>",
  "subs": [
   "Thunder Client（Ranga Vadhineni）"
  ]
 },
 {
  "title": "Docker",
  "label": "",
  "html": "<a class=\"anchor\" id=\"docker\"></a><a class=\"anchor\" id=\"dockermicrosoft\"></a><h3>Docker（Microsoft）</h3>\n<p>Dockerイメージ・コンテナをGUIで確認できる拡張機能です。Dockerを使うときに便利です（このカリキュラムでは、必須ではありません）。</p>\n<ul>\n<li><b>使い方</b>: 左端のアイコンバーのクジラアイコンから、ビルド済みイメージ・起動中のコンテナの一覧を確認できる。コンテナを右クリックして<code>View Logs</code>を選べば、<code>docker logs</code>コマンドを打たなくてもログをその場で確認できる\n</li></ul>",
  "subs": [
   "Docker（Microsoft）"
  ]
 },
 {
  "title": "Git操作",
  "label": "",
  "html": "<a class=\"anchor\" id=\"git操作\"></a><a class=\"anchor\" id=\"gitlensgitkraken\"></a><h3>GitLens（GitKraken）</h3>\n<p>Gitの変更履歴をエディタ上に表示する拡張機能です。<a href=\"../../github/src/index.html\">GitHubへのpush・cloneの手順</a>で学ぶ<code>git</code>コマンドを、GUIでも確認・補完できます。</p>\n<ul>\n<li><b>使い方</b>: コードの各行の右側に、その行を最後に変更したコミット情報が薄く表示される（<code>git blame</code>に相当）。サイドバーの「Source Control」アイコンから、コミット履歴やブランチの様子もグラフで確認できる\n</li></ul>",
  "subs": [
   "GitLens（GitKraken）"
  ]
 },
 {
  "title": "日本語化",
  "label": "",
  "html": "<a class=\"anchor\" id=\"日本語化\"></a><a class=\"anchor\" id=\"japanese-language-pack-for-visual-studio-codemicrosoft\"></a><h3>Japanese Language Pack for Visual Studio Code（Microsoft）</h3>\n<p>VS Code自体のメニュー・設定画面を日本語表示にする拡張機能です。</p>\n<ul>\n<li><b>使い方</b>: インストール後、右下に表示される<code>Change Language and Restart</code>をクリックすると日本語UIに切り替わる（コマンドパレットから<code>Configure Display Language</code>でも変更可能）\n</li></ul>",
  "subs": [
   "Japanese Language Pack for Visual Studio Code（Microsoft）"
  ]
 }
];
