/* このページの文章データ。以前は md から自動生成していたが、md は削除したので、このファイルを直接編集する（_shared/build_docs_pages.py の注意を参照） */
const README_TITLE = "環境構築（バックエンド編）";
const README_NAV = "<a href=\"../../../02_backend/src/index.html\">バックエンド編</a>を始める前に行います。最初の章は<a href=\"../../../02_backend/01_server/src/index.html\">02_backend/01_server</a>です。ブラウザ・VS Codeの入れ方は<a href=\"frontend.html\">frontend</a>にあります（フロントエンド編から進めている場合は、用意済みです）。";
const README_LEAD = "<p>バックエンド編で使うPython・ライブラリ・VS Codeの拡張機能を用意します。最初に1回だけ行えば、バックエンド編のすべての章で使えます。フロントエンド編（HTML・CSS・JavaScript）だけを進める間は不要です（VS Codeの拡張機能は、<a href=\"vscode.html#htmlcssフロントエンド\">vscode</a>を参照してください）。</p>";
const README_SECTIONS = [
 {
  "title": "Pythonを確かめる",
  "label": "",
  "html": "<a class=\"anchor\" id=\"pythonを確かめる\"></a><p>ターミナル（VS Codeなら「表示」→「ターミナル」）で、Pythonのバージョンを確かめます。<b>3.10以上</b>が必要です（このカリキュラムは3.11・3.13で動作確認しています）。</p>\n<pre class=\"snippet lang-bash\">python3 --version     # Mac\npython --version      # Windows</pre>\n<p>表示されない・3.9以下のときは、<a href=\"https://www.python.org/downloads/\">python.org</a>から最新版をインストールします（Windowsでは、インストーラーの最初の画面で「Add python.exe to PATH」にチェックを入れます）。</p>",
  "subs": []
 },
 {
  "title": "仮想環境を作る",
  "label": "",
  "html": "<a class=\"anchor\" id=\"仮想環境を作る\"></a><p><b>仮想環境</b>は、このカリキュラム専用のライブラリ置き場です。パソコン全体のPythonを汚さずに、決まったバージョンのライブラリを入れられます。リポジトリの一番上のフォルダ（<code>00_docs</code>・<code>01_frontend</code>・<code>02_backend</code>があるフォルダ）で作ります。</p>\n<pre class=\"snippet lang-bash\">cd （このリポジトリのフォルダ）\npython3 -m venv flaskenv          # Mac（Windowsは python -m venv flaskenv）</pre>\n<p>作った仮想環境を<b>有効にします</b>。ターミナルを開き直したときは、毎回この操作が必要です。</p>\n<pre class=\"snippet lang-bash\">source flaskenv/bin/activate      # Mac\nflaskenv\\Scripts\\activate          # Windows（PowerShell）</pre>\n<p>行の先頭に<code>(flaskenv)</code>と表示されれば、有効になっています。有効な間は、Mac でも<code>python</code>・<code>pip</code>と打つだけで、この仮想環境のものが使われます。</p>",
  "subs": []
 },
 {
  "title": "ライブラリをインストールする",
  "label": "",
  "html": "<a class=\"anchor\" id=\"ライブラリをインストールする\"></a><p>仮想環境が有効な状態で、バックエンド編（01〜08章と、api・deploy）で使うライブラリをまとめてインストールします。使うライブラリとバージョンは、このフォルダの<a href=\"../requirements.txt\">requirements.txt</a>に書いてあります。バージョンは、このカリキュラムで動作確認したものに合わせています。</p>\n<pre class=\"snippet lang-bash\">pip install -r 00_docs/setup/requirements.txt</pre>\n<p>リポジトリのルート（<code>00_docs</code>・<code>01_frontend</code>・<code>02_backend</code>がある場所）で実行します。<code>requirements.txt</code>は「このプロジェクトに必要なライブラリの一覧」を書いたファイルで、Pythonのプロジェクトでよく使われます。</p>\n<table><tr><th>ライブラリ</th><th>用途</th><th>使い始める章</th></tr><tr><td>Flask</td><td>Webアプリを作る本体（Jinja2・Werkzeugも一緒に入る）</td><td><a href=\"../../../02_backend/01_server/src/index.html\">01_server</a></td></tr><tr><td>Flask-WTF</td><td>フォームの入力チェック・CSRF対策</td><td><a href=\"../../../02_backend/04_form/src/index.html\">04_form</a></td></tr><tr><td>SQLAlchemy</td><td>SQLを書かずにデータベースを扱う（ORM）</td><td><a href=\"../../../02_backend/06_flask_sqlalchemy/src/index.html\">06_flask_sqlalchemy</a></td></tr><tr><td>Flask-SQLAlchemy</td><td>SQLAlchemyをFlaskで使う（SQLAlchemyも一緒に入る）</td><td><a href=\"../../../02_backend/06_flask_sqlalchemy/src/index.html\">06_flask_sqlalchemy</a></td></tr><tr><td>Flask-Migrate</td><td>テーブルの作成・変更を管理する（<code>flask db</code>コマンド）</td><td><a href=\"../../deploy/src/index.html\">deploy</a></td></tr><tr><td>Flask-Login</td><td>ログイン機能</td><td><a href=\"../../../02_backend/07_login/src/index.html\">07_login</a></td></tr><tr><td>email-validator</td><td>フォームのメールアドレスの形式チェック（WTFormsの<code>Email()</code>が使う）</td><td><a href=\"../../../02_backend/04_form/src/index.html\">04_form</a></td></tr><tr><td>Gunicorn</td><td>公開用のサーバー</td><td><a href=\"../../deploy/src/index.html\">deploy</a></td></tr></table>\n<p>SQLite（データベース）とsqlite3（PythonからSQLiteを使う道具）は、Pythonに最初から入っているので、インストールは不要です。</p>\n<p>インストールできたかは、次のコマンドで確かめられます。</p>\n<pre class=\"snippet lang-bash\">pip list</pre>",
  "subs": []
 },
 {
  "title": "VS Codeの拡張機能を入れる",
  "label": "",
  "html": "<a class=\"anchor\" id=\"vs-codeの拡張機能を入れる\"></a><p>VS Codeの左端の、四角が4つ並んだアイコン（拡張機能）から、名前で検索してインストールします。</p>\n<table><tr><th>拡張機能</th><th>発行元</th><th>できること</th></tr><tr><td>Python</td><td>Microsoft</td><td>Pythonの色分け・補完・エラー表示。型を表示する<b>Pylance</b>も一緒に入る</td></tr><tr><td>Jinja</td><td>wholroyd</td><td>テンプレート（<code>templates/</code>の<code>.html</code>）の<code>{{ }}</code>・<code>{% %}</code>を色分けする</td></tr><tr><td>SQLite Viewer</td><td>Florian Klampfer</td><td>データベースのファイル（<code>.db</code>・<code>.sqlite</code>）をクリックすると、中身を表で見られる</td></tr></table>\n<p>インストールしたら、VS Codeで使うPythonを、作った仮想環境に切り替えます。</p>\n<ol>\n<li>コマンドパレット（Mac：<code>Cmd + Shift + P</code>／Windows：<code>Ctrl + Shift + P</code>）を開く\n</li>\n<li><code>Python: Select Interpreter</code>を選ぶ\n</li>\n<li>一覧から<code>flaskenv</code>と書かれたPythonを選ぶ\n</li></ol>\n<p>これで、<code>import flask</code>の行に波線（「見つからない」の警告）が出なくなります。そのほかの便利な拡張機能と使い方は、<a href=\"vscode.html\">vscode</a>にまとめています。</p>",
  "subs": []
 }
];
