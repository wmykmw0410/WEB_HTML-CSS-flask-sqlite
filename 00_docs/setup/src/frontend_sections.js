/* このページの文章データ。以前は md から自動生成していたが、md は削除したので、このファイルを直接編集する（_shared/build_docs_pages.py の注意を参照） */
const README_TITLE = "環境構築（フロントエンド編）";
const README_NAV = "<a href=\"../../../01_frontend/src/index.html\">フロントエンド編</a>を始める前に行います。最初の章は<a href=\"../../../01_frontend/01_html_basics/src/index.html\">01_frontend/01_html_basics</a>です。バックエンド編に進むときは、<a href=\"backend.html\">backend</a>の手順を追加で行います。";
const README_LEAD = "<p>フロントエンド編で使うブラウザ・VS Code・拡張機能を用意します。HTML・CSS・JavaScriptは、ブラウザとテキストエディタがあれば動くので、バックエンド編のようなライブラリのインストールはありません。Pythonは、12_js_dataの章から「簡易サーバー」を起動するためだけに使います。</p>";
const README_SECTIONS = [
 {
  "title": "ブラウザを用意する",
  "label": "",
  "html": "<a class=\"anchor\" id=\"ブラウザを用意する\"></a><p><b>Google Chrome</b>をおすすめします。このカリキュラムの「開発者ツール」の説明（Elements・Console・Networkなどのパネルの名前や、ショートカットキー）は、Chromeに合わせています。Edgeも中身はChromeと同じ仕組みなので、ほぼ同じように使えます。</p>\n<ul>\n<li>ダウンロード：&lt;https://www.google.com/chrome/&gt;\n</li></ul>\n<p>インストールしたら、どこかのWebページを開き、<b>開発者ツール</b>を開けるか確かめます。HTML・CSS・JavaScriptの学習で一番使う道具です（使い方は<a href=\"../../../01_frontend/01_html_basics/src/index.html#0-はじめに学習環境と開発者ツール\">01_frontend/01_html_basics</a>）。</p>\n<table><tr><th>OS</th><th>開発者ツールを開くキー</th></tr><tr><td>Mac</td><td><code>Cmd + Option + I</code></td></tr><tr><td>Windows</td><td><code>F12</code>（または<code>Ctrl + Shift + I</code>）</td></tr></table>\n<p>SafariやFirefoxは、完成したページが他のブラウザでも崩れないかを確かめるとき（<a href=\"../../../01_frontend/13_homepage/src/index.html\">01_frontend/13_homepage</a>）に使います。</p>",
  "subs": []
 },
 {
  "title": "VS Codeを入れる",
  "label": "",
  "html": "<a class=\"anchor\" id=\"vs-codeを入れる\"></a><p>コードを書くエディタとして、<b>Visual Studio Code</b>（VS Code）を使います。</p>\n<ul>\n<li>ダウンロード：&lt;https://code.visualstudio.com/&gt;\n</li></ul>\n<p>インストールしたら、このリポジトリのフォルダを開きます。</p>\n<ol>\n<li>VS Codeの「ファイル」→「フォルダーを開く」（Mac：「File」→「Open Folder」）\n</li>\n<li>このリポジトリのフォルダ（<code>00_docs/</code>・<code>01_frontend/</code>・<code>02_backend/</code>があるフォルダ）を選ぶ\n</li>\n<li>左側のエクスプローラーに、フォルダとファイルの一覧が表示される\n</li></ol>\n<p>ターミナル（コマンドを打つ画面）は、「表示」→「ターミナル」（ショートカットは<code>Ctrl + `</code>。<code>`</code>はバッククォート）で、VS Codeの下側に開けます。</p>",
  "subs": []
 },
 {
  "title": "VS Codeの拡張機能を入れる",
  "label": "",
  "html": "<a class=\"anchor\" id=\"vs-codeの拡張機能を入れる\"></a><p>VS Codeの左端の、四角が4つ並んだアイコン（拡張機能）から、名前で検索してインストールします。</p>\n<table><tr><th>拡張機能</th><th>発行元</th><th>できること</th></tr><tr><td>Japanese Language Pack for Visual Studio Code</td><td>Microsoft</td><td>VS Codeのメニューを日本語にする（任意）。インストール後、右下の<code>Change Language and Restart</code>を押す</td></tr><tr><td>Live Server</td><td>Ritwick Dey</td><td><code>.html</code>ファイルを、保存するたびに自動で再読み込みしながらブラウザで表示する</td></tr></table>\n<p><b>Live Serverの使い方</b>：<code>.html</code>ファイルをエディタで開いた状態で、右クリック →<code>Open with Live Server</code>を選ぶと、ブラウザで<code>http://127.0.0.1:5500/…</code>が開きます。以後、ファイルを保存するたびにブラウザが自動で更新されます。止めるときは、VS Codeの右下の<code>Port : 5500</code>を押します。</p>\n<p>そのほかの便利な拡張機能と使い方は、<a href=\"vscode.html\">vscode</a>にまとめています。</p>",
  "subs": []
 },
 {
  "title": "Pythonを用意する（12_js_dataから）",
  "label": "",
  "html": "<a class=\"anchor\" id=\"pythonを用意する12_js_dataから\"></a><p><a href=\"../../../01_frontend/12_js_data/src/index.html\">01_frontend/12_js_data</a>からは、<code>fetch()</code>でJSONファイルを読み込むため、ページを<code>file://</code>ではなく<code>http://</code>で開く必要があります。そのための<b>簡易サーバー</b>を、Pythonで起動します（Pythonのプログラムを書くわけではありません）。</p>\n<p>ターミナルで、Pythonが入っているかを確かめます。</p>\n<pre class=\"snippet lang-bash\">python3 --version     # Mac\npython --version      # Windows</pre>\n<p><code>Python 3.10</code>以上が表示されればOKです（バックエンド編でも3.10以上を使います）。表示されないときは、<a href=\"https://www.python.org/downloads/\">python.org</a>からインストールします（Windowsでは、インストーラーの最初の画面で「Add python.exe to PATH」にチェックを入れます）。</p>\n<p>簡易サーバーは、次のように起動します（Macで<code>python</code>が見つからない場合は<code>python3</code>と打ちます）。</p>\n<pre class=\"snippet lang-bash\">cd 01_frontend/12_js_data\npython -m http.server 8000\n# → ブラウザで http://localhost:8000/ を開く（止めるときは Ctrl + C）</pre>\n<p>Live Serverで開いたページも<code>http://127.0.0.1:5500/…</code>なので、<code>fetch()</code>が動きます。どちらを使っても構いません。</p>\n<p>フロントエンド編では、Pythonのライブラリのインストールや仮想環境は必要ありません。</p>",
  "subs": []
 },
 {
  "title": "Gitを用意する（13_homepageの公開をするときだけ）",
  "label": "",
  "html": "<a class=\"anchor\" id=\"gitを用意する13_homepageの公開をするときだけ\"></a><p><a href=\"../../../01_frontend/13_homepage/src/index.html#補足github-pagesで公開する\">01_frontend/13_homepage</a>の補足で、作ったオリジナルHPをGitHub Pagesで公開するときに、<b>Git</b>と<b>GitHubのアカウント</b>を使います。公開しない場合は不要です。</p>\n<p>インストールとGitHubへのpushの手順は、<a href=\"../../github/src/index.html\">github</a>にまとめています。</p>",
  "subs": []
 },
 {
  "title": "動作確認",
  "label": "",
  "html": "<a class=\"anchor\" id=\"動作確認\"></a><table><tr><th>確認する操作</th><th>確認したいこと</th></tr><tr><td>Chromeで好きなWebページを開き、開発者ツールを開く</td><td>Elements・Console・Networkなどのタブが表示される</td></tr><tr><td>VS Codeで<a href=\"../../../01_frontend/01_html_basics/example/01_structure/index.html\">01_frontend/01_html_basics/example/01_structure/index.html</a>を開き、右クリック →<code>Open with Live Server</code></td><td>ブラウザでページが開く。<code>&lt;h1&gt;</code>の文字を書き換えて保存すると、ブラウザの表示も自動で変わる（確認後は元に戻す）</td></tr><tr><td>ターミナルで<code>cd 01_frontend/12_js_data</code>→<code>python -m http.server 8000</code>を実行し、&lt;http://localhost:8000/example/02_fetch/index.html&gt;を開く</td><td>ページが表示され、「data/memos.json を読み込む」を押すとメモが表示される</td></tr></table>\n<p>すべて確認できたら、<a href=\"../../../01_frontend/01_html_basics/src/index.html\">01_frontend/01_html_basics</a>から始めましょう。Webページが表示されるしくみは、<a href=\"../../web_basic/src/index.html\">web_basic</a>で必要なときに確かめられます。</p>",
  "subs": []
 }
];
