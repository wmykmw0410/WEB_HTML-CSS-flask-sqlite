/* この章のページの文章データ。Tailwind版のドラフト。このファイルを直接編集する */
const README_TITLE = "00_my_app：自分のサイトを積み上げる";
const README_NAV = "バックエンド編 ／ 完成例：<a href=\"../../08_sample_site/src/index.html\">08_sample_site</a>";
const README_LEAD = "<p>各章で学んだことを、<b>自分のポートフォリオサイト</b>に積み上げていくフォルダです。練習問題で書いたコードを、章ごとにここへ組み込んでいくと、最後には<a href=\"../../08_sample_site/src/index.html\">08_sample_site</a>と同じ機能を持つサイトになります。</p>\n<p><code>app/static/</code>には、フロントエンド編の<a href=\"../../../01_frontend/13_homepage/src/index.html\">13_homepage</a>のJavaScript・画像・データが入っています。<b>CSSのファイルはありません</b>（見た目はTailwindのクラスで書き、<code>script</code>1行で読み込みます）。HTMLは、03章でテンプレートにします。</p>";
const README_SECTIONS = [
 {
  "title": "組み込む内容",
  "label": "",
  "html": "<a class=\"anchor\" id=\"組み込む内容\"></a><table><tr><th>章</th><th>00_my_appに組み込む内容</th></tr><tr><td><a href=\"../../02_flask_basic/src/index.html\">02_flask_basic</a></td><td><code>/</code>・<code>/works</code>・<code>/works/&lt;int:work_id&gt;</code>のルートと、404のエラーページ</td></tr><tr><td><a href=\"../../03_template/src/index.html\">03_template</a></td><td><code>templates/base.html</code>（ヘッダーとフッター）と、4ページのテンプレート</td></tr><tr><td><a href=\"../../04_form/src/index.html\">04_form</a></td><td>お問い合わせフォーム（入力チェック・<code>flash</code>・<code>redirect</code>）</td></tr><tr><td><a href=\"../../06_flask_sqlalchemy/src/index.html\">06_flask_sqlalchemy</a></td><td>作品・お知らせ・お問い合わせをDBに保存する</td></tr><tr><td><a href=\"../../07_login/src/index.html\">07_login</a></td><td>管理者のログインと、管理画面</td></tr><tr><td><a href=\"../../../00_docs/api/src/index.html\">api</a></td><td><code>/api/works</code>と、<code>fetch</code>で作品を表示するページ</td></tr><tr><td><a href=\"../../../00_docs/deploy/src/index.html\">deploy</a></td><td>設定の環境変数化と、公開の準備</td></tr></table>",
  "subs": []
 },
 {
  "title": "動かし方",
  "label": "",
  "html": "<a class=\"anchor\" id=\"動かし方\"></a><pre class=\"snippet lang-bash\">cd 02_backend/00_my_app/app\npython app.py</pre>\n<p>迷ったら、完成例の<a href=\"../../08_sample_site/app/\">08_sample_site/app</a>と見比べます。</p>",
  "subs": []
 }
];
