/* このページの文章データ。以前は md から自動生成していたが、md は削除したので、このファイルを直接編集する（_shared/build_docs_pages.py の注意を参照） */
const README_TITLE = "Webページが表示されるしくみ";
const README_NAV = "補足資料（<a href=\"../../../roadmap/index.html\">00_docs</a>）";
const README_LEAD = "<p>「URLを入力してから、ページが画面に表示されるまで」に何が起きているのかをまとめた資料です。ここで扱う言葉（リクエスト・レスポンス・URL・ステータスコードなど）は、フロントエンド編・バックエンド編のあちこちで出てきます。章のように順番に読む必要はありません。わからない言葉が出てきたときに、該当する節を読んでください。</p>\n<p>バックエンド編を始めるのに必要な最低限の内容は、<a href=\"../../../02_backend/01_server/src/index.html\">02_backend/01_server</a>の冒頭にも、短くまとめています。</p>\n<p>コードは書きません。最後の節で、ブラウザの開発者ツールを使って、実際の通信を目で見て確かめます。</p>\n<p>サーバーの内部の仕組み（Webサーバー・APサーバー・データベース、Cookieとセッションなど）はバックエンド編で扱います。</p>";
const README_SECTIONS = [
 {
  "title": "Webページが表示されるまで",
  "label": "1. ",
  "html": "<a class=\"anchor\" id=\"1-webページが表示されるまで\"></a><p>Webページは、<b>ブラウザ</b>（Chrome・Safari・Edge・Firefoxなど）が<b>サーバー</b>（インターネットの向こうにあるコンピュータ）にお願い（<b>リクエスト</b>）を送り、サーバーが返事（<b>レスポンス</b>）を返すことで表示されます。</p>\n<pre class=\"snippet\">ブラウザ ──(リクエスト：このページをください)──▶ サーバー\nブラウザ ◀──(レスポンス：HTMLです)───────────── サーバー</pre>\n<table><tr><th>#</th><th>処理</th><th>担当</th></tr><tr><td>1</td><td>ユーザーがURLを入力する（またはリンクをクリックする）</td><td>ユーザー</td></tr><tr><td>2</td><td>URLのドメイン名から、サーバーの住所（IPアドレス）を調べる</td><td>ブラウザ</td></tr><tr><td>3</td><td>サーバーにリクエストを送る</td><td>ブラウザ</td></tr><tr><td>4</td><td>サーバーがHTMLをレスポンスとして返す</td><td>サーバー</td></tr><tr><td>5</td><td>ブラウザがHTMLを読み、必要なCSS・JavaScript・画像を<b>さらにリクエストする</b></td><td>ブラウザ</td></tr><tr><td>6</td><td>受け取ったHTML・CSSから画面を組み立てて表示し、JavaScriptを実行する</td><td>ブラウザ</td></tr></table>\n<p>5番のとおり、1つのページを表示するだけでも、HTML・CSS・画像などの<b>複数のリクエスト</b>が送られています。HTMLに<code>&lt;link rel=\"stylesheet\" href=\"style.css\"&gt;</code>や<code>&lt;img src=\"...\"&gt;</code>と書くと、ブラウザがそのファイルを別にリクエストします（01_html_basics・03_css_basicsで書く内容です）。</p>",
  "subs": []
 },
 {
  "title": "フロントエンドとバックエンド",
  "label": "2. ",
  "html": "<a class=\"anchor\" id=\"2-フロントエンドとバックエンド\"></a><table><tr><th>区分</th><th>動く場所</th><th>主な技術</th><th>役割</th><th>このカリキュラム</th></tr><tr><td>フロントエンド</td><td>ブラウザ（利用者の手元）</td><td>HTML・CSS・JavaScript</td><td>画面の表示・操作への反応</td><td><a href=\"../../../01_frontend/src/index.html\">フロントエンド編</a></td></tr><tr><td>バックエンド</td><td>サーバー</td><td>Python（Flask）・データベースなど</td><td>データの保存・ログイン・計算などの処理</td><td><a href=\"../../../02_backend/src/index.html\">バックエンド編</a></td></tr></table>\n<p>フロントエンド編で作るオリジナルHPは、HTML・CSS・JavaScriptのファイルを<b>そのまま返すだけ</b>のサーバーがあれば動きます。メモ帳アプリでデータを保存したり、ログインした人だけに見せたりするには、バックエンドが必要になります。</p>\n<a class=\"anchor\" id=\"サーバー側の三層構造webサーバーapサーバーdb\"></a><h3>サーバー側の三層構造（Webサーバー・APサーバー・DB）</h3>\n<p>実際のWebサービスでは、バックエンド（サーバー側）の仕事を、役割ごとに3つに分けて動かすのが一般的です。これを<b>三層構造</b>と呼びます。</p>\n<table><tr><th>層</th><th>役割</th><th>例</th></tr><tr><td>Webサーバー</td><td>リクエストを<b>最初に受け取る</b>。HTML・CSS・画像などの静的なファイルは、そのまま返す。それ以外は、APサーバーに渡す</td><td>Nginx・Apache</td></tr><tr><td>APサーバー（アプリケーションサーバー）</td><td>プログラムを実行し、リクエストに応じて、ページやデータをその場で<b>作って</b>返す</td><td>Flask・Django・Node.js</td></tr><tr><td>DB（データベース）サーバー</td><td>データを<b>保存</b>し、APサーバーからの問い合わせに答える</td><td>SQLite・MySQL・PostgreSQL</td></tr></table>\n<pre class=\"snippet\">ブラウザ ─リクエスト→ Webサーバー ─→ APサーバー ─問い合わせ→ DB\nブラウザ ←レスポンス─ Webサーバー ←─ APサーバー ←──結果──── DB</pre>\n<ul>\n<li>静的なファイル（静的サイト）は、Webサーバーだけで返せます。\n</li>\n<li>ログインやメモの保存のように、人や条件で内容が変わる処理（動的サイト）は、APサーバーとDBまで通ります。\n</li>\n<li>バックエンド編の開発中は、Flaskの開発用サーバー1つが、WebサーバーとAPサーバーの両方の役割をしています。詳しくは<a href=\"../../../02_backend/02_flask_basic/src/index.html\">02_backend/02_flask_basic</a>で扱います。\n</li></ul>",
  "subs": [
   "サーバー側の三層構造（Webサーバー・APサーバー・DB）"
  ]
 },
 {
  "title": "URLの構造",
  "label": "3. ",
  "html": "<a class=\"anchor\" id=\"3-urlの構造\"></a><pre class=\"snippet\">https://example.com:443/blog/index.html?page=2#comments\n└─┬─┘   └────┬────┘└┬┘└──────┬──────┘└──┬──┘└───┬───┘\nスキーム  ドメイン  ポート    パス      クエリ  フラグメント</pre>\n<table><tr><th>部分</th><th>意味</th><th>フロントエンド編で出てくる場面</th></tr><tr><td>スキーム</td><td>通信の方法。<code>https</code>（暗号化あり）・<code>http</code>・<code>file</code>（自分のパソコンのファイル）など</td><td>12_js_data：<code>file://</code>で開いたページでは<code>fetch()</code>が使えない</td></tr><tr><td>ドメイン（ホスト名）</td><td>接続先のサーバーの名前。<code>localhost</code>は自分のパソコンを指す</td><td>12_js_data：<code>http://localhost:8000</code></td></tr><tr><td>ポート</td><td>サーバーの中のどの窓口につなぐかの番号。<code>https</code>なら443、<code>http</code>なら80が省略されている</td><td>12_js_data：<code>python -m http.server 8000</code>の<code>8000</code></td></tr><tr><td>パス</td><td>サーバーの中のどのファイル（ページ）か</td><td>01_html_basics：相対パス・絶対パスでのリンク</td></tr><tr><td>クエリ</td><td>サーバーやページに渡す追加の情報。<code>?キー=値&amp;キー=値</code></td><td>02_backend/02_flask_basic：<code>/works?tag=Python</code></td></tr><tr><td>フラグメント</td><td>ページ内の場所（<code>id</code>）。サーバーには送られない</td><td>01_html_basics：ページ内リンク<code>#images</code></td></tr></table>",
  "subs": []
 },
 {
  "title": "リクエストとレスポンス",
  "label": "4. ",
  "html": "<a class=\"anchor\" id=\"4-リクエストとレスポンス\"></a><p>ブラウザとサーバーのやり取りは、<b>HTTP</b>という決まりに従った文字のメッセージです。</p>\n<p>リクエストの例：</p>\n<pre class=\"snippet\">GET /index.html HTTP/1.1\nHost: example.com</pre>\n<p>レスポンスの例：</p>\n<pre class=\"snippet\">HTTP/1.1 200 OK\nContent-Type: text/html; charset=UTF-8\n\n&lt;!doctype html&gt;\n&lt;html&gt;...&lt;/html&gt;</pre>\n<table><tr><th>部分</th><th>役割</th><th>例</th></tr><tr><td>1行目</td><td>リクエストは「<b>メソッド</b>・パス」、レスポンスは「<b>ステータスコード</b>」</td><td><code>GET /index.html</code> ／ <code>200 OK</code></td></tr><tr><td>ヘッダー</td><td>付加情報（<code>名前: 値</code>の形）</td><td><code>Content-Type: text/html</code>（中身がHTMLであること）</td></tr><tr><td>ボディ</td><td>中身そのもの</td><td>HTML・CSS・画像・JSONなど</td></tr></table>\n<p><b>メソッド</b>は「何をしたいか」を表します。フロントエンド編で出てくるのは次の2つです。</p>\n<table><tr><th>メソッド</th><th>意味</th><th>出てくる場面</th></tr><tr><td>GET</td><td>ページやデータを<b>取得する</b>。アドレスバーへの入力・リンクのクリック・<code>fetch()</code>の初期設定はすべてGET</td><td>02_html_semantic_form：<code>&lt;form method=\"get\"&gt;</code>は入力内容がURLのクエリになる</td></tr><tr><td>POST</td><td>データを<b>送る</b></td><td>02_html_semantic_form：<code>&lt;form method=\"post\"&gt;</code>は入力内容がボディに入る（受け取るのはバックエンド編）</td></tr></table>\n<p>このほかにも、データを<b>更新する</b>・<b>削除する</b>ためのメソッドがあります。フロントエンド編では<a href=\"../../../01_frontend/12_js_data/src/index.html#6-httpメソッドを体験するjsonplaceholder発展任意\">12_js_data</a>（発展・任意）で、練習用のAPIに送って体験できます。データを本当に保存・削除するサーバーは、バックエンド編で自分で作ります。</p>\n<table><tr><th>メソッド</th><th>意味</th><th>出てくる場面</th></tr><tr><td>PUT</td><td>データを<b>丸ごと置き換える</b>（更新）</td><td>00_docs/api</td></tr><tr><td>PATCH</td><td>データの<b>一部だけを変える</b>（更新）</td><td>12_js_data（体験のみ。バックエンド編ではPUTを使う）</td></tr><tr><td>DELETE</td><td>データを<b>削除する</b></td><td>00_docs/api</td></tr></table>\n<p>データに対する4つの基本操作（<b>CRUD</b>：Create・Read・Update・Delete）は、メソッドと次のように対応します。</p>\n<table><tr><th>操作</th><th>メソッド</th><th>例（メモ帳アプリ）</th></tr><tr><td>Create（作成）</td><td>POST</td><td><code>POST /api/memos</code>：メモを追加する</td></tr><tr><td>Read（読み取り）</td><td>GET</td><td><code>GET /api/memos</code>：メモの一覧を取得する</td></tr><tr><td>Update（更新）</td><td>PUT</td><td><code>PUT /api/memos/3</code>：3番のメモを書き換える</td></tr><tr><td>Delete（削除）</td><td>DELETE</td><td><code>DELETE /api/memos/3</code>：3番のメモを削除する</td></tr></table>\n<p>HTMLのフォーム（<code>&lt;form method=\"...\"&gt;</code>）で送れるのはGETとPOSTだけです。PUT・DELETEのリクエストは、JavaScriptの<code>fetch()</code>（12_js_dataで学びます）で送ります。</p>\n<p><b>Content-Type</b>は、レスポンスの中身の種類をブラウザに伝えるヘッダーです。<code>text/html</code>・<code>text/css</code>・<code>application/javascript</code>・<code>image/png</code>・<code>application/json</code>（12_js_dataで扱うJSON）などがあります。</p>",
  "subs": []
 },
 {
  "title": "ステータスコード",
  "label": "5. ",
  "html": "<a class=\"anchor\" id=\"5-ステータスコード\"></a><p>レスポンスの1行目には、リクエストの結果を表す3桁の<b>ステータスコード</b>が必ず入っています。</p>\n<table><tr><th>分類</th><th>意味</th></tr><tr><td>2xx</td><td>成功</td></tr><tr><td>3xx</td><td>別の場所へ移動（リダイレクト）</td></tr><tr><td>4xx</td><td>リクエストする側（ブラウザ・URL）の問題</td></tr><tr><td>5xx</td><td>サーバー側の問題</td></tr></table>\n<p>フロントエンド編でよく見るのは次の3つです。</p>\n<table><tr><th>コード</th><th>意味</th><th>見る場面</th></tr><tr><td>200 OK</td><td>成功</td><td>ほとんどのリクエスト</td></tr><tr><td>404 Not Found</td><td>ファイル（ページ）が見つからない</td><td>リンクや<code>src</code>のパスの打ち間違い・12_js_dataで存在しないJSONを読み込んだとき</td></tr><tr><td>304 Not Modified</td><td>前回から変わっていないので、ブラウザに保存してある分を使ってよい</td><td>同じページを再読み込みしたとき</td></tr></table>\n<p>画像が表示されない・CSSが効かないときは、Networkタブでそのファイルが<b>404</b>になっていないかを確認するのが近道です。より詳しいステータスコードはバックエンド編の<a href=\"../../../02_backend/02_flask_basic/src/index.html\">02_flask_basic</a>で扱います。</p>",
  "subs": []
 },
 {
  "title": "HTTPとHTTPS",
  "label": "6. ",
  "html": "<a class=\"anchor\" id=\"6-httpとhttps\"></a><table><tr><th></th><th>説明</th></tr><tr><td>HTTP</td><td>ブラウザとサーバーのやり取りの決まり。中身は暗号化されない</td></tr><tr><td>HTTPS</td><td>HTTPの通信を<b>暗号化</b>したもの。途中で盗み見られたり、書き換えられたりするのを防ぐ</td></tr></table>\n<p>今のWebサイトは、ほぼすべてHTTPSです。ブラウザのアドレスバーに鍵のマークが表示されます。13_homepageの補足で使うGitHub Pagesも、自動でHTTPSになります。</p>\n<p>自分のパソコンの中だけで確認するとき（<code>http://localhost:8000</code>）は、通信が外に出ないのでHTTPのままで問題ありません。</p>",
  "subs": []
 },
 {
  "title": "静的サイトと動的サイト",
  "label": "7. ",
  "html": "<a class=\"anchor\" id=\"7-静的サイトと動的サイト\"></a><table><tr><th>種類</th><th>特徴</th><th>例</th><th>このカリキュラム</th></tr><tr><td>静的サイト</td><td>誰が見ても同じファイル（HTML・CSS・JavaScript・画像）を返す</td><td>会社案内・ポートフォリオ</td><td>フロントエンド編のオリジナルHP</td></tr><tr><td>動的サイト</td><td>見る人や条件によって、サーバーがその場でページを作って返す</td><td>ログインが必要なサービス・ECサイト・SNS</td><td>バックエンド編のメモ帳アプリ</td></tr></table>\n<p>静的サイトでも、JavaScriptを使えばブラウザの中で動きを付けられます（05_js_basics以降）。ただし、データを他の人と共有したり、ログインした人だけに見せたりするには、動的サイト（バックエンド）が必要です。</p>",
  "subs": []
 },
 {
  "title": "ドメインとDNS",
  "label": "8. ",
  "html": "<a class=\"anchor\" id=\"8-ドメインとdns\"></a><p><b>ドメイン</b>は、<code>example.com</code>のような、サーバーに付けられた覚えやすい名前です。コンピュータ同士は、本当は<b>IPアドレス</b>（<code>93.184.215.14</code>のような数字の住所）で通信しています。ドメイン名からIPアドレスを調べる仕組みを<b>DNS</b>と呼びます。</p>\n<pre class=\"snippet\">ブラウザ「example.com の住所は？」 ──▶ DNSサーバー\nブラウザ ◀── 「93.184.215.14 です」\nブラウザ ──(リクエスト)──▶ 93.184.215.14 のサーバー</pre>\n<p>13_homepageの補足でHPを公開すると、<code>ユーザー名.github.io</code>というドメインでアクセスできるようになります。IPアドレスについては次の9節で扱います。</p>",
  "subs": []
 },
 {
  "title": "IPアドレス",
  "label": "9. ",
  "html": "<a class=\"anchor\" id=\"9-ipアドレス\"></a><p>インターネットにつながる機器には、それぞれ<b>IPアドレス</b>という番号が割り当てられています。DNSで調べていたのも、このIPアドレスです。広く使われているIPv4は、0〜255の数を4つ並べた形です（例：<code>192.168.0.1</code>）。</p>\n<a class=\"anchor\" id=\"プライベートip--グローバルip\"></a><h3>プライベートIP / グローバルIP</h3>\n<table><tr><th>種類</th><th>範囲の例</th><th>特徴</th></tr><tr><td>プライベートIP</td><td><code>192.168.0.0〜192.168.255.255</code>、<code>10.0.0.0〜10.255.255.255</code> など</td><td>家庭内LANや社内LANなど、限られた範囲の中だけで使う。別の家で同じアドレスが使われていてもよい</td></tr><tr><td>グローバルIP</td><td>上記以外</td><td>インターネット上で世界に1つだけ。プロバイダから割り当てられる</td></tr><tr><td>ループバック</td><td><code>127.0.0.1</code>（<code>localhost</code>）</td><td>自分自身を指す特別なアドレス。12_js_dataの<code>http://localhost:8000</code>や、バックエンド編のFlaskの開発用サーバーで使う</td></tr></table>\n<p>家庭のルーターは1つのグローバルIPを持ち、その内側にいる各端末（PC・スマホなど）にはルーターがプライベートIPを割り振っています。1つのグローバルIPを複数の端末で共有してインターネットに出る仕組みを、NATといいます。</p>\n<a class=\"anchor\" id=\"確認コマンド\"></a><h3>確認コマンド</h3>\n<table><tr><th>目的</th><th>コマンド</th><th>OS</th></tr><tr><td>自分のIPアドレスを確認する</td><td><code>ipconfig getifaddr en0</code></td><td>Mac</td></tr><tr><td>自分のIPアドレスを確認する</td><td><code>ip a</code></td><td>Linux</td></tr><tr><td>自分のIPアドレスを確認する</td><td><code>ipconfig</code></td><td>Windows</td></tr><tr><td>相手に届くか確認する（疎通確認）</td><td><code>ping 8.8.8.8</code></td><td>共通</td></tr><tr><td>ドメイン名からIPアドレスを調べる</td><td><code>nslookup google.com</code></td><td>共通</td></tr><tr><td>通信の経路を確認する</td><td><code>traceroute 8.8.8.8</code></td><td>Mac / Linux</td></tr><tr><td>通信の経路を確認する</td><td><code>tracert 8.8.8.8</code></td><td>Windows</td></tr></table>\n<p><code>traceroute</code>を実行すると、目的地に届くまでに経由するルーターが1台ずつ表示されます。最初の1〜2つは自宅のルーターなどのプライベートIPで、その先からグローバルIPに変わっていくのが確認できます。</p>\n<pre class=\"snippet\">traceroute to 8.8.8.8, 5 hops max\n 1  192.168.68.1     ← 自宅のルーター（プライベートIP）\n 2  192.168.0.254    ← プロバイダ側の機器（プライベートIP）\n 3  133.205.169.111  ← ここからグローバルIP\n 4  210.147.219.246\n 5  133.208.191.41</pre>\n<p>自分のパソコンのプライベートIPがわかると、同じWi-Fiにつないだスマホから、パソコンで動いているサーバーにアクセスできます（<a href=\"../../../01_frontend/13_homepage/src/index.html#いろいろな環境で見る\">13_homepage</a>の実機確認で使います）。</p>\n<pre class=\"snippet lang-bash\">python -m http.server 8000 --bind 0.0.0.0   # 0.0.0.0：自分以外の端末からの接続も受け付ける\n# → スマホのブラウザで http://（パソコンのプライベートIP）:8000 を開く</pre>\n<p><code>localhost</code>（<code>127.0.0.1</code>）は「自分自身」を指すので、スマホで<code>localhost</code>を開いても、パソコンではなくスマホ自身を指してしまいます。</p>",
  "subs": [
   "プライベートIP / グローバルIP",
   "確認コマンド"
  ]
 },
 {
  "title": "開発者ツールで通信を見る",
  "label": "10. ",
  "html": "<a class=\"anchor\" id=\"10-開発者ツールで通信を見る\"></a><p>ブラウザには、ページの中身や通信を調べる<b>開発者ツール</b>が付いています。各パネルの使い方は<a href=\"../../../01_frontend/01_html_basics/src/index.html#0-はじめに学習環境と開発者ツール\">01_frontend/01_html_basics</a>で詳しく説明しています。ここでは、通信を一覧できる<b>Network</b>タブを使ってみます。</p>\n<table><tr><th>OS</th><th>開き方</th></tr><tr><td>Mac</td><td><code>Cmd + Option + I</code></td></tr><tr><td>Windows</td><td><code>F12</code>（または<code>Ctrl + Shift + I</code>）</td></tr></table>\n<a class=\"anchor\" id=\"動作確認実際の通信を見る\"></a><h3>動作確認：実際の通信を見る</h3>\n<table><tr><th>確認する操作</th><th>確認したいこと</th></tr><tr><td>好きなWebサイトを開き、開発者ツールの<b>Network</b>タブを開いてからページを再読み込みする</td><td>1回の表示で、HTML・CSS・JavaScript・画像などの<b>たくさんのリクエスト</b>が送られている</td></tr><tr><td>一覧の一番上（ページそのもののHTML）をクリックし、Headersを見る</td><td>Request Methodが<code>GET</code>、Status Codeが<code>200</code>、Response Headersの<code>Content-Type</code>が<code>text/html</code>になっている</td></tr><tr><td>アドレスバーで、URLの末尾に存在しないページ名（例：<code>/not-found-page</code>）を付けて開く</td><td>Networkタブで、そのリクエストのStatusが<code>404</code>になっている</td></tr><tr><td>もう一度再読み込みする</td><td>いくつかのファイルのStatusが<code>304</code>になったり、Sizeに<code>(disk cache)</code>や<code>(memory cache)</code>と表示されたりする（ブラウザに保存してある分を使っている）</td></tr><tr><td>アドレスバーの鍵マークをクリックする</td><td>「この接続は保護されています」のように、HTTPSで暗号化されていることがわかる</td></tr></table>",
  "subs": [
   "動作確認：実際の通信を見る"
  ]
 },
 {
  "title": "関連する章",
  "label": "",
  "html": "<a class=\"anchor\" id=\"関連する章\"></a><ul>\n<li>サーバーが返す「HTML」そのものは、フロントエンド編の<a href=\"../../../01_frontend/01_html_basics/src/index.html\">01_frontend/01_html_basics</a>から書いていきます\n</li>\n<li>レスポンスを<b>返す側</b>（サーバー）は、バックエンド編の<a href=\"../../../02_backend/01_server/src/index.html\">02_backend/01_server</a>・<a href=\"../../../02_backend/02_flask_basic/src/index.html\">02_flask_basic</a>から作ります\n</li></ul>",
  "subs": []
 }
];
