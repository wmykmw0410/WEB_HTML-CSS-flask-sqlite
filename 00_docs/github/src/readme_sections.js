/* このページの文章データ。以前は md から自動生成していたが、md は削除したので、このファイルを直接編集する（_shared/build_docs_pages.py の注意を参照） */
const README_TITLE = "GitHubへのpush・cloneの手順（Git・GitHub初学者向け）";
const README_NAV = "";
const README_LEAD = "<p>ここでは、Git・GitHubを初めて使う人向けに、<b>変更履歴を残す</b>（commit）、<b>GitHubに送る</b>（push）、<b>GitHubから取得する</b>（clone・pull）、<b>ブランチを分けて作業する</b>までの基本を説明します。クラウドサービスへのデプロイも、多くの場合「GitHubのリポジトリと連携する」形で行います。</p>";
const README_SECTIONS = [
 {
  "title": "用意したファイル",
  "label": "",
  "html": "<a class=\"anchor\" id=\"用意したファイル\"></a><pre class=\"snippet\">00_docs/github/\n└── example/\n    └── .gitignore   Flask学習プロジェクト向けの.gitignoreサンプル</pre>",
  "subs": []
 },
 {
  "title": "GitとGitHubの違い",
  "label": "1. ",
  "html": "<a class=\"anchor\" id=\"1-gitとgithubの違い\"></a><p>名前が似ていますが、役割が違う別々のものです。</p>\n<table><tr><th></th><th>役割</th></tr><tr><td><b>Git</b></td><td>ファイルの変更履歴を記録・管理する<b>ツール</b>（自分のパソコンの中だけで完結する）</td></tr><tr><td><b>GitHub</b></td><td>Gitのリポジトリ（後述）をインターネット上に保管し、他の人と共有できるようにする<b>サービス</b>（Webサイト）</td></tr></table>\n<p>例えるなら、Gitは「変更履歴を保存できる高機能なフォルダ」、GitHubは「そのフォルダをアップロードしておける倉庫」です。Gitだけでも自分のパソコン内でバージョン管理はできますが、他の人と共有したり、別の場所（クラウドサービスなど）から参照したりするためにGitHubを使います。</p>",
  "subs": []
 },
 {
  "title": "基本用語",
  "label": "2. ",
  "html": "<a class=\"anchor\" id=\"2-基本用語\"></a><table><tr><th>用語</th><th>意味</th></tr><tr><td>リポジトリ（repository）</td><td>変更履歴ごと管理されているプロジェクトのフォルダ</td></tr><tr><td>コミット（commit）</td><td>「この時点の変更内容」を記録するスナップショット。こまめに作る</td></tr><tr><td>ステージング（staging）</td><td>「次のコミットに含めるファイル」を選んでおく場所</td></tr><tr><td>リモート（remote）</td><td>手元のリポジトリと紐づけた、GitHub上などにあるリポジトリの参照先</td></tr><tr><td>ブランチ（branch）</td><td>作業の分岐。特に指示がなければ<code>main</code>という名前のブランチを使う</td></tr><tr><td>push</td><td>手元のコミットをリモート（GitHubなど）に送ること</td></tr><tr><td>pull / clone</td><td>リモートの内容を手元に持ってくること（<code>clone</code>は新規に丸ごとコピー、<code>pull</code>は既存リポジトリへの反映）</td></tr><tr><td>マージ（merge）</td><td>別のブランチでの変更を、今いるブランチに取り込むこと</td></tr><tr><td>Pull Request（PR）</td><td>「このブランチの変更をmainに取り込んでほしい」とGitHub上で提案し、レビュー・議論してからマージする仕組み</td></tr></table>",
  "subs": []
 },
 {
  "title": "Gitの初期設定（パソコンごとに最初の1回だけ）",
  "label": "3. ",
  "html": "<a class=\"anchor\" id=\"3-gitの初期設定パソコンごとに最初の1回だけ\"></a><p>まずGitがインストールされているか確認します。</p>\n<pre class=\"snippet lang-bash\">git --version</pre>\n<p>バージョンが表示されればインストール済みです。表示されない場合は<a href=\"https://git-scm.com/\">公式サイト</a>からインストールしてください。</p>\n<p>次に、コミットに記録される名前とメールアドレスを設定します（これはコミットの「作者情報」として記録されるもので、GitHubへのログイン情報とは別物です）。</p>\n<pre class=\"snippet lang-bash\">git config --global user.name \"あなたの名前\"\ngit config --global user.email \"your-email@example.com\"</pre>\n<p><code>--global</code>を付けると、このパソコン上のすべてのリポジトリで共通の設定になります。一度設定すれば、以降のプロジェクトで毎回設定し直す必要はありません。</p>",
  "subs": []
 },
 {
  "title": "ローカルでの基本的な流れ",
  "label": "4. ",
  "html": "<a class=\"anchor\" id=\"4-ローカルでの基本的な流れ\"></a><p>GitHubに触れる前に、Git単体での基本の流れを押さえます。ファイルの状態は次の3段階で管理されています。</p>\n<pre class=\"snippet\">作業ディレクトリ  --git add--&gt;  ステージング  --git commit--&gt;  リポジトリ（コミット履歴）\n（普段編集する場所）           （次のコミットの準備）          （確定した変更履歴）</pre>\n<table><tr><th>コマンド</th><th>説明</th></tr><tr><td><code>git init</code></td><td>今いるフォルダをGitで管理し始める（最初の1回だけ）</td></tr><tr><td><code>git status</code></td><td>今どのファイルが変更されている・ステージングされているかを確認する（迷ったらまずこれ）</td></tr><tr><td><code>git add &lt;ファイル名&gt;</code> / <code>git add .</code></td><td>変更したファイルをステージングに追加する（<code>.</code>はカレントディレクトリ以下すべて）</td></tr><tr><td><code>git commit -m \"変更内容\"</code></td><td>ステージングした内容を1つの記録（コミット）として確定する</td></tr><tr><td><code>git log</code> / <code>git log --oneline</code></td><td>これまでのコミット履歴を確認する（<code>--oneline</code>は1コミット1行の簡易表示）</td></tr><tr><td><code>git diff</code></td><td>まだステージングしていない変更の差分を確認する</td></tr></table>\n<pre class=\"snippet lang-bash\">cd プロジェクトのフォルダ\ngit init                        # このフォルダをGit管理下にする（最初の1回だけ）\ngit status                      # 状態を確認（すべて「Untracked files」と表示されるはず）\ngit add .                       # すべての変更をステージングに追加\ngit commit -m \"Initial commit\"  # 最初のコミットを作成</pre>\n<p><code>git commit -m \"...\"</code> の<code>\"...\"</code>の部分は<b>コミットメッセージ</b>と呼ばれ、「何を変更したか」を短くまとめた説明文です。後で履歴を見返すときの手がかりになるので、<code>\"fix\"</code>のような曖昧な文言ではなく、内容が分かるように書く習慣をつけましょう。</p>",
  "subs": []
 },
 {
  "title": "コミットしてはいけないファイルを除外する（.gitignore）",
  "label": "5. ",
  "html": "<a class=\"anchor\" id=\"5-コミットしてはいけないファイルを除外するgitignore\"></a><p>DBファイルやキャッシュなど、環境ごとに生成される・人によって内容が変わるファイルはコミットしません。リポジトリ直下に<code>.gitignore</code>というファイルを作り、除外したいパターンを書きます。</p>\n<div class=\"callout\"><a href=\"../example/.gitignore\">example/.gitignore</a></div>\n<pre class=\"snippet\">__pycache__/\n*.pyc\n*.pyo\n*.db\n*.sqlite\n*.sqlite3\ninstance/\nmigrations/\n.pytest_cache/\n.env</pre>\n<pre class=\"snippet lang-bash\">cp 00_docs/github/example/.gitignore .gitignore</pre>\n<table><tr><th>パターン</th><th>除外する理由</th></tr><tr><td><code>__pycache__/</code> / <code>*.pyc</code> / <code>*.pyo</code></td><td>Pythonが自動生成するキャッシュファイル。実行するたびに再生成されるためコミット不要</td></tr><tr><td><code>*.db</code> / <code>*.sqlite</code> / <code>*.sqlite3</code> / <code>instance/</code></td><td>SQLiteのDBファイル。各自の手元データであり、他人の環境に持ち込むべきではない</td></tr><tr><td><code>migrations/</code></td><td><code>flask db init</code>で生成されるマイグレーション管理フォルダ。各自の手元で生成する前提のファイルであり、環境ごとに内容が変わりうるためリポジトリには含めない</td></tr><tr><td><code>.env</code></td><td><code>SECRET_KEY</code>など、秘密情報を書く可能性のあるファイル</td></tr></table>\n<p><code>.gitignore</code>に書いたファイルは<code>git status</code>にも<code>git add .</code>にも出てこなくなります。</p>\n<p><b>注意</b>：すでにコミットしてしまったファイルは、後から<code>.gitignore</code>に追加しても追跡が止まりません。誤ってコミットしていた場合は次のコマンドで追跡から外します（ファイル自体は手元に残ります）。</p>\n<pre class=\"snippet lang-bash\">git rm -r --cached instance migrations</pre>",
  "subs": []
 },
 {
  "title": "GitHubでアカウントを作り、空のリポジトリを作成する",
  "label": "6. ",
  "html": "<a class=\"anchor\" id=\"6-githubでアカウントを作り空のリポジトリを作成する\"></a><ol>\n<li><a href=\"https://github.com/\">GitHub</a>にアクセスし、アカウントを作成（すでにお持ちならログイン）する\n</li>\n<li>右上の <b>+</b> → <b>New repository</b> を選ぶ\n</li>\n<li>リポジトリ名を入力する（例: <code>my-flask-app</code>）\n</li>\n<li><b>Public</b>（誰でも見られる）か<b>Private</b>（自分だけ）かを選ぶ。学習用なら公開してよければPublicで問題ありません\n</li>\n<li><b>README・.gitignore・LICENSEは追加しない</b>（チェックを入れない）。すでに手元にあるプロジェクトをpushする場合、GitHub側で先にこれらを作ってしまうと、手元の履歴とぶつかる原因になります\n</li>\n<li><b>Create repository</b> をクリックする\n</li></ol>\n<p>作成が終わると、<code>https://github.com/&lt;ユーザー名&gt;/&lt;リポジトリ名&gt;.git</code> のようなURLが発行された画面が表示されます。このURLは次の手順で使うので控えておきます。</p>",
  "subs": []
 },
 {
  "title": "ローカルのリポジトリとGitHubを繋いでpushする",
  "label": "7. ",
  "html": "<a class=\"anchor\" id=\"7-ローカルのリポジトリとgithubを繋いでpushする\"></a><p>「4. ローカルでの基本的な流れ」まで終わっている（<code>git init</code>してコミット済み）前提で進めます。</p>\n<pre class=\"snippet lang-bash\">git remote add origin https://github.com/&lt;ユーザー名&gt;/&lt;リポジトリ名&gt;.git\ngit branch -M main\ngit push -u origin main</pre>\n<table><tr><th>コマンド</th><th>説明</th></tr><tr><td><code>git remote add origin &lt;URL&gt;</code></td><td>手元のリポジトリに「origin」という名前でGitHub上のリポジトリを紐づける（<code>origin</code>は慣習的に使われる名前）</td></tr><tr><td><code>git branch -M main</code></td><td>現在のブランチ名を<code>main</code>に変更する（デフォルトブランチ名を統一する）</td></tr><tr><td><code>git push -u origin main</code></td><td><code>main</code>ブランチをGitHubにpushする。<code>-u</code>を付けると、以降は<code>git push</code>だけでこの紐づけ先にpushできるようになる</td></tr></table>\n<pre class=\"snippet\">[作業ディレクトリ] -- add --&gt; [ステージング] -- commit --&gt; [手元のリポジトリ]\n                                                                    |\n                                                                  push\n                                                                    ↓\n                                                        [GitHub上のリポジトリ (origin)]</pre>\n<p>pushが終わったら、GitHub上のリポジトリページを再読み込みしてファイル一覧が反映されているか確認してください。</p>\n<a class=\"anchor\" id=\"すでにリモートが設定されているか確認する\"></a><h3>すでにリモートが設定されているか確認する</h3>\n<p>このリポジトリのように、すでに誰か（または過去の自分）が<code>git remote add</code>を済ませている場合もあります。</p>\n<pre class=\"snippet lang-bash\">git remote -v</pre>\n<p><code>origin</code>が表示されればすでに連携済みです。その場合は<code>git remote add</code>をやり直す必要はなく、2回目以降と同じ手順で進められます。</p>",
  "subs": [
   "すでにリモートが設定されているか確認する"
  ]
 },
 {
  "title": "2回目以降：変更を反映する",
  "label": "8. ",
  "html": "<a class=\"anchor\" id=\"8-2回目以降変更を反映する\"></a><p>最初のpushが終わったら、以降はファイルを変更するたびに次の3つを繰り返すだけです。</p>\n<pre class=\"snippet lang-bash\">git status                    # 何が変更されたか確認（習慣にすると安心）\ngit add .\ngit commit -m \"変更内容の説明\"\ngit push</pre>",
  "subs": []
 },
 {
  "title": "既存のリポジトリを手元に取得する（git clone）",
  "label": "9. ",
  "html": "<a class=\"anchor\" id=\"9-既存のリポジトリを手元に取得するgit-clone\"></a><p>ここまでは、手元のプロジェクトをGitHubに<b>送る</b>（push）手順でした。反対に、GitHub上にすでにあるリポジトリを、自分のパソコンに<b>丸ごと取得する</b>のが<code>git clone</code>です。次のような場面で使います。</p>\n<ul>\n<li>別のパソコンで、同じプロジェクトの続きを作業する\n</li>\n<li>他の人が公開しているリポジトリ（このカリキュラムのリポジトリなど）を、手元に持ってくる\n</li>\n<li>手元のフォルダを壊してしまったので、GitHub上の状態から作り直す\n</li></ul>\n<a class=\"anchor\" id=\"手順\"></a><h3>手順</h3>\n<ol>\n<li>取得したいリポジトリのGitHubのページを開く\n</li>\n<li>緑色の <b>Code</b> ボタンを押す\n</li>\n<li><b>HTTPS</b>のタブを選び、表示されたURLをコピーする（右側のコピーボタンを押す）\n</li>\n<li>ターミナルで、取得先にしたいフォルダ（例：<code>~/programing</code>）に移動し、<code>git clone</code>を実行する\n</li></ol>\n<pre class=\"snippet lang-bash\">cd ~/programing\ngit clone https://github.com/&lt;ユーザー名&gt;/&lt;リポジトリ名&gt;.git\ncd &lt;リポジトリ名&gt;</pre>\n<p><code>git clone</code>を実行した場所に、<b>リポジトリ名と同じ名前のフォルダ</b>が作られ、その中にファイルと変更履歴がすべてコピーされます。最後の<code>cd</code>で、そのフォルダの中に入ります。</p>\n<p>フォルダ名を変えたいときは、URLの後ろに名前を付けます。</p>\n<pre class=\"snippet lang-bash\">git clone https://github.com/&lt;ユーザー名&gt;/&lt;リポジトリ名&gt;.git my-folder</pre>\n<table><tr><th>コマンド</th><th>説明</th></tr><tr><td><code>git clone &lt;URL&gt;</code></td><td>リポジトリを、変更履歴ごと新しいフォルダにコピーする。<code>origin</code>というリモートも自動で設定される</td></tr><tr><td><code>git clone &lt;URL&gt; &lt;フォルダ名&gt;</code></td><td>指定した名前のフォルダにコピーする</td></tr></table>\n<a class=\"anchor\" id=\"cloneしたあとにすること\"></a><h3>cloneしたあとにすること</h3>\n<pre class=\"snippet lang-bash\">git status            # On branch main ... と表示される\ngit remote -v         # origin が設定済みになっている\ngit log --oneline -3  # 変更履歴（直近3件）が見られる</pre>\n<p><code>git init</code>や<code>git remote add</code>は、<b>cloneでは不要</b>です（cloneが自動で済ませています）。作業の流れは、これまでと同じです。</p>\n<pre class=\"snippet lang-bash\"># ファイルを編集したら\ngit add .\ngit commit -m \"変更内容の説明\"\ngit push\n\n# GitHub側に新しいコミットがあるか確認し、手元に取り込むとき\ngit pull</pre>\n<table><tr><th>手元の状態</th><th>使うコマンド</th></tr><tr><td>まだ何も無く、GitHubのリポジトリを取得したい</td><td><code>git clone</code></td></tr><tr><td>すでにcloneしてあり、GitHub側の最新の内容を取り込みたい</td><td><code>git pull</code>（何度でも実行してよい）</td></tr><tr><td>手元にあるプロジェクトを、GitHubに初めて送りたい</td><td><code>git init</code> → <a href=\"#7-ローカルのリポジトリとgithubを繋いでpushする\">7. ローカルのリポジトリとGitHubを繋いでpushする</a></td></tr></table>\n<a class=\"anchor\" id=\"注意すること\"></a><h3>注意すること</h3>\n<ul>\n<li><b>すでにGitのリポジトリになっているフォルダの中では、cloneしない</b>。リポジトリの中に別のリポジトリができてしまい、混乱の原因になります。cloneは、何も無い場所（例：<code>~/programing</code>）で行います。\n</li>\n<li><b>Privateリポジトリ</b>は、認証が必要です。Personal Access Token（トラブルシューティング参照）が要ります。\n</li>\n<li><b>コピーされるのは、リポジトリに入っているファイルだけ</b>です。<code>.gitignore</code>で除外されているファイル（仮想環境の<code>venv/</code>・<code>.env</code>・データベースファイルなど）は含まれないので、cloneしたあとに、環境構築（仮想環境の作成とライブラリのインストール）をやり直します。\n</li>\n</ul>\n<a class=\"anchor\" id=\"動作確認\"></a><h3>動作確認</h3>\n<table><tr><th>確認する操作</th><th>確認したいこと</th></tr><tr><td><code>git clone &lt;URL&gt;</code>を実行する</td><td><code>Cloning into '&lt;リポジトリ名&gt;'...</code>と表示され、エラーなく終わる</td></tr><tr><td><code>ls</code>（Windowsは<code>dir</code>）でフォルダを確認する</td><td>リポジトリ名のフォルダができている</td></tr><tr><td>フォルダの中で<code>git remote -v</code>を実行する</td><td><code>origin</code>が、cloneしたURLになっている</td></tr><tr><td>フォルダの中で<code>git log --oneline -3</code>を実行する</td><td>GitHub上と同じコミットが表示される</td></tr></table>",
  "subs": [
   "手順",
   "cloneしたあとにすること",
   "注意すること",
   "動作確認"
  ]
 },
 {
  "title": "ブランチを使った作業",
  "label": "10. ",
  "html": "<a class=\"anchor\" id=\"10-ブランチを使った作業\"></a><p>ここまでは<code>main</code>ブランチに直接コミットしてきましたが、新機能の開発や実験的な変更は<b>別のブランチ</b>で行い、完成してから<code>main</code>に取り込むのが一般的です。<code>main</code>を常に「動く状態」に保てるのが利点です。</p>\n<pre class=\"snippet lang-bash\">git switch -c feature/add-search   # 新しいブランチを作って切り替える\n# ここでファイルを編集する\ngit add .\ngit commit -m \"検索機能を追加\"\ngit push -u origin feature/add-search   # このブランチをGitHubにも送る</pre>\n<table><tr><th>コマンド</th><th>説明</th></tr><tr><td><code>git switch -c &lt;ブランチ名&gt;</code></td><td>新しいブランチを作成し、そのブランチに切り替える（<code>git checkout -b &lt;ブランチ名&gt;</code>と同じ意味の新しい書き方）</td></tr><tr><td><code>git switch &lt;ブランチ名&gt;</code></td><td>既存のブランチに切り替える（<code>main</code>に戻るときも使う）</td></tr><tr><td><code>git branch</code></td><td>ローカルに存在するブランチの一覧を表示する（<code>*</code>が付いているのが現在のブランチ）</td></tr><tr><td><code>git push -u origin &lt;ブランチ名&gt;</code></td><td>新しいブランチを初めてGitHubに送るとき。以降は<code>git push</code>だけでよい</td></tr></table>\n<p>ブランチ名は<code>feature/xxx</code>（新機能）・<code>fix/xxx</code>（修正）のように、何のための変更かが分かる名前を付けると、後から履歴を見返しやすくなります。</p>\n<a class=\"anchor\" id=\"動作確認-1\"></a><h3>動作確認</h3>\n<table><tr><th>確認する操作</th><th>確認したいこと</th></tr><tr><td><code>git switch -c feature/example</code>の直後に<code>git branch</code></td><td><code>main</code>と<code>feature/example</code>の両方が表示され、<code>feature/example</code>の方に<code>*</code>が付いている</td></tr><tr><td><code>git switch main</code>で<code>main</code>に戻る</td><td>ブランチで行った編集内容が（コミットしていなければ）見えなくなる。<code>git switch feature/example</code>で戻ると再び見える</td></tr></table>",
  "subs": [
   "動作確認"
  ]
 },
 {
  "title": "Pull Requestを出す",
  "label": "11. ",
  "html": "<a class=\"anchor\" id=\"11-pull-requestを出す\"></a><p>ブランチをGitHubにpushしただけでは、まだ<code>main</code>には反映されません。<b>Pull Request（PR）</b>を作成し、「この変更をmainに取り込んでほしい」と提案する形を取ります。1人で開発している場合でも、変更内容を見直す・記録に残すという点でPRを使う価値があります。</p>\n<ol>\n<li><code>git push -u origin feature/add-search</code>を実行すると、GitHubのリポジトリページに「Compare &amp; pull request」というボタンが表示される（表示されない場合はリポジトリページの<b>Pull requests</b>タブ→<b>New pull request</b>から作成する）\n</li>\n<li>タイトルと説明を書く（何を・なぜ変更したか）\n</li>\n<li><b>Create pull request</b> をクリックする\n</li>\n<li>内容を確認し、問題なければ <b>Merge pull request</b> で<code>main</code>に取り込む\n</li>\n<li>マージ後、GitHub上で不要になったブランチを削除してよい（<b>Delete branch</b>ボタン）\n</li></ol>\n<p>マージが終わったら、手元の<code>main</code>にも反映させます。</p>\n<pre class=\"snippet lang-bash\">git switch main\ngit pull</pre>\n<table><tr><th>用語</th><th>意味</th></tr><tr><td>Base branch</td><td>取り込み先のブランチ（通常<code>main</code>）</td></tr><tr><td>Compare branch</td><td>変更内容を持っているブランチ（今回の<code>feature/add-search</code>）</td></tr><tr><td>レビュー</td><td>他の人（または未来の自分）がPRの差分を読んで、コメントを付けたり承認したりすること</td></tr><tr><td>マージ方法（Merge / Squash and merge / Rebase and merge）</td><td>GitHubのマージボタンには3種類あり、「Squash and merge」を選ぶとブランチ内の複数コミットが1つにまとめられて履歴が読みやすくなる。迷ったら「Squash and merge」でよい</td></tr></table>\n<a class=\"anchor\" id=\"動作確認-2\"></a><h3>動作確認</h3>\n<table><tr><th>確認する操作</th><th>確認したいこと</th></tr><tr><td>ブランチをpushした直後にGitHubのリポジトリページを開く</td><td>「Compare &amp; pull request」ボタンが表示されている</td></tr><tr><td>PRを作成する</td><td>差分（Files changedタブ）に、そのブランチで変更したファイルだけが表示される</td></tr><tr><td>マージ後に手元で<code>git switch main &amp;&amp; git pull</code></td><td>PRで加えた変更が手元の<code>main</code>にも反映されている</td></tr></table>",
  "subs": [
   "動作確認"
  ]
 },
 {
  "title": "変更を取り消す",
  "label": "12. ",
  "html": "<a class=\"anchor\" id=\"12-変更を取り消す\"></a><p>作業中に「間違えた」「やっぱり元に戻したい」という場面はよくあります。状況に応じて使うコマンドが変わります。</p>\n<table><tr><th>やりたいこと</th><th>コマンド</th><th>説明</th></tr><tr><td>編集したがまだ<code>git add</code>していない変更を取り消す</td><td><code>git restore &lt;ファイル名&gt;</code></td><td>ファイルを直前のコミットの状態に戻す（<b>この変更は失われる</b>）</td></tr><tr><td><code>git add</code>した内容をステージングから外す（変更自体は残す）</td><td><code>git restore --staged &lt;ファイル名&gt;</code></td><td>「コミットに含める予定」から外すだけで、編集内容は手元に残る</td></tr><tr><td>すでにpushしたコミットを打ち消したい</td><td><code>git revert &lt;コミットのハッシュ&gt;</code></td><td>指定したコミットの内容を打ち消す、<b>新しいコミットを追加する</b>。履歴を書き換えないので、共同作業でも安全に使える</td></tr></table>\n<pre class=\"snippet lang-bash\">git log --oneline           # 取り消したいコミットのハッシュ（例: a1b2c3d）を確認する\ngit revert a1b2c3d          # そのコミットの変更を打ち消す新しいコミットを作る</pre>\n<p><b>注意（<code>git reset --hard</code>について）</b>：Web検索すると<code>git reset --hard</code>というコマンドもよく紹介されますが、これは<b>コミット自体を消してしまう</b>強力なコマンドです。一度実行すると元に戻すのが難しく、特にpush済みの履歴に対して使うと事故につながりやすいため、このカリキュラムでは扱いません。「元に戻したい」ときは、まず<code>git restore</code>（コミット前）か<code>git revert</code>（コミット後）を検討してください。</p>",
  "subs": []
 },
 {
  "title": "トラブルシューティング",
  "label": "",
  "html": "<a class=\"anchor\" id=\"トラブルシューティング\"></a><table><tr><th>症状</th><th>原因・対処</th></tr><tr><td><code>git: command not found</code></td><td>Gitがインストールされていない。<a href=\"https://git-scm.com/\">公式サイト</a>からインストールする</td></tr><tr><td><code>fatal: destination path '...' already exists and is not an empty directory</code></td><td><code>git clone</code>の取得先に、同じ名前のフォルダがすでにある。別の場所でcloneするか、<code>git clone &lt;URL&gt; &lt;別のフォルダ名&gt;</code>で名前を変える</td></tr><tr><td><code>fatal: repository '...' not found</code>（<code>Repository not found</code>）</td><td>URLの綴り（ユーザー名・リポジトリ名）が違う、またはPrivateリポジトリで認証できていない。GitHubの<b>Code</b>ボタンのURLを、そのままコピーし直す</td></tr><tr><td><code>fatal: not a git repository</code></td><td><code>git init</code>していないフォルダでコマンドを実行している。プロジェクトのフォルダに移動してから<code>git init</code>する</td></tr><tr><td><code>fatal: remote origin already exists</code></td><td>すでに<code>origin</code>という名前でリモートが設定されている。<code>git remote -v</code>で確認し、URLを変更したい場合は<code>git remote set-url origin &lt;新しいURL&gt;</code>を使う</td></tr><tr><td><code>Updates were rejected because the remote contains work that you do not have locally</code></td><td>GitHub側にローカルに無いコミット（README生成など）がある。<code>git pull origin main --allow-unrelated-histories</code>で取り込んでからpushし直す</td></tr><tr><td>pushしたのに<code>instance/</code>や<code>*.sqlite</code>がGitHub上に見える</td><td><code>.gitignore</code>を追加する前にコミットしてしまっている。「5. コミットしてはいけないファイルを除外する」の<code>git rm -r --cached</code>で追跡を外してから再度コミット・pushする</td></tr><tr><td>GitHubへのpushでユーザー名・パスワードを求められて失敗する</td><td>GitHubはパスワード認証を廃止済み。<a href=\"https://docs.github.com/ja/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens\">Personal Access Token</a>を発行して、パスワード欄に使う</td></tr><tr><td><code>git revert</code>したのにファイルの中身が変わらない</td><td><code>git revert</code>は新しいコミットを作るだけなので、<code>git pull</code>していない・違うブランチで確認しているなど、実際に見ているファイルが最新の状態になっているか確認する</td></tr></table>",
  "subs": []
 }
];
