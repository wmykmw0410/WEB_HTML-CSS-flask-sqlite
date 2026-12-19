/* この章のページの文章データ。Tailwind版のドラフト。このファイルを直接編集する */
const README_TITLE = "03 テンプレート（Jinja2）";
const README_NAV = "バックエンド編 ／ 前の章：<a href=\"../../02_flask_basic/src/index.html\">02_flask_basic</a> ／ 次の章：<a href=\"../../04_form/src/index.html\">04_form</a>";
const README_LEAD = "<p>前の章では、HTMLをPythonの文字列として返していました。ページが増えると、これでは書けません。この章では、<b>HTMLを別のファイル（テンプレート）に分け、そこへPythonの値を埋め込む</b>方法を学びます。Flaskが使うテンプレートエンジンは<b>Jinja2</b>です。</p>\n<p>この章のゴールは、<a href=\"../../../01_frontend/13_homepage/src/index.html\">13_homepage</a>の4ページで重なっている<b>ヘッダーとフッターを1か所にまとめ</b>、作品の一覧を、データから作れるようにすることです。</p>";
const README_SECTIONS = [
 {
  "title": "render_templateと変数",
  "label": "1. ",
  "html": "<a class=\"anchor\" id=\"1-render_templateと変数\"></a><p>HTMLファイルを<code>templates</code>フォルダに置き、<code>render_template</code>で呼び出します。Pythonの値は、名前を付けて渡します。</p>\n<pre class=\"snippet lang-python\">from flask import render_template\n\n@app.route('/hello')\ndef hello():\n    return render_template('hello.html', name='山田 太郎', age=25)</pre>\n<pre class=\"snippet lang-html\">&lt;h1&gt;{{ name }} さんのページ&lt;/h1&gt;\n&lt;p&gt;{{ age }} 歳です。&lt;/p&gt;</pre>\n<div class=\"callout\"><a href=\"../example/ex01_variables.py\">example/ex01_variables.py</a></div>\n<p><code>{{ ... }}</code>の中に書いた変数が、渡された値に置き換わります。リストや辞書の中身は、<code>{{ work.title }}</code>・<code>{{ tags[0] }}</code>のように取り出せます。</p>\n<p><code>templates</code>フォルダは、<code>app.py</code>と同じ場所に置きます。名前は決まりなので、変えられません。</p>\n<a class=\"anchor\" id=\"テンプレートとは\"></a><h3>テンプレートとは</h3>\n<p>ページの<b>形は同じで、中身だけが、そのつど変わる</b>ことがあります。たとえば、「〇〇さんのページ」は、名前の部分だけが違います。そこで、<b>中身を入れる場所を空けた、HTMLのひな型</b>（テンプレート）を用意し、Pythonから値を渡して、<b>完成したHTML</b>を作ります。</p>\n<table><tr><th>用語</th><th>意味</th></tr><tr><td><b>テンプレート</b></td><td>中身を入れる場所を空けた、HTMLのひな型（<code>templates/hello.html</code>）</td></tr><tr><td><b>テンプレートエンジン</b></td><td>テンプレートに値を差し込んで、HTMLを作る仕組み。Flaskが使うのは<b>Jinja2</b></td></tr><tr><td><b>レンダリング</b></td><td>テンプレートに値を差し込んで、完成したHTMLを作ること（<code>render_template</code>が行う）</td></tr><tr><td><b>変数</b></td><td>テンプレートの中の<code>{{ name }}</code>。渡された値に置き換わる</td></tr><tr><td><b>文</b></td><td><code>{% … %}</code>。値を出すのではなく、繰り返しや条件分岐などの<b>処理</b>を書く</td></tr><tr><td><b>コメント</b></td><td><code>{# … #}</code>。ブラウザには、出力されない</td></tr></table>\n<a class=\"anchor\" id=\"確認問題1節\"></a><h3>確認問題（1節）</h3>\n<p>学習した直後に、取り組みます。問題のフォルダにあるファイルに書き足して、<code>python</code>・ブラウザ・<code>curl</code>で確かめます。最初の説明文（docstring）に、内容とヒントがあります。</p>\n<ul>\n<li><a href=\"../question/01_variables/templates/index.html\">01_variables</a>：<code>{{ }}</code>で、渡された変数を表示するテンプレートを書く（解答：<a href=\"../question/answer/01_variables/templates/index.html\">answer</a>）\n</li></ul>",
  "subs": [
   "テンプレートとは",
   "確認問題（1節）"
  ]
 },
 {
  "title": "繰り返しと条件分岐",
  "label": "2. ",
  "html": "<a class=\"anchor\" id=\"2-繰り返しと条件分岐\"></a><p><code>{% ... %}</code>で囲んだ部分は、値を出すのではなく、<b>処理</b>を書きます。</p>\n<pre class=\"snippet lang-html\">&lt;ul&gt;\n    {% for work in works %}\n    &lt;li&gt;{{ work.title }}（{{ work.date }}）&lt;/li&gt;\n    {% else %}\n    &lt;li&gt;作品はまだありません。&lt;/li&gt;\n    {% endfor %}\n&lt;/ul&gt;\n\n{% if user %}\n&lt;p&gt;こんにちは、{{ user }} さん&lt;/p&gt;\n{% else %}\n&lt;p&gt;ログインしていません。&lt;/p&gt;\n{% endif %}</pre>\n<div class=\"callout\"><a href=\"../example/ex02_loop_if.py\">example/ex02_loop_if.py</a></div>\n<table><tr><th>書き方</th><th>意味</th></tr><tr><td><code>{% for x in items %}…{% endfor %}</code></td><td><code>items</code>の要素を1つずつ取り出して、繰り返す</td></tr><tr><td><code>{% for … %}…{% else %}…{% endfor %}</code></td><td>要素が1つも無いときだけ、<code>else</code>の部分を出す</td></tr><tr><td><code>{% if 条件 %}…{% elif 条件 %}…{% else %}…{% endif %}</code></td><td>条件で、出す内容を切り替える</td></tr><tr><td><code>loop.index</code></td><td><code>for</code>の中で、1から数える番号</td></tr></table>\n<p>JavaScriptで、データから<code>createElement</code>でHTMLを作っていた処理（<a href=\"../../../01_frontend/10_js_render/src/index.html\">10_js_render</a>）を、<b>サーバー側で</b>やっているイメージです。</p>\n<a class=\"anchor\" id=\"確認問題2節\"></a><h3>確認問題（2節）</h3>\n<ul>\n<li><a href=\"../question/02_loop/templates/works.html\">02_loop</a>：<code>for</code>と<code>else</code>で、作品の一覧を表示する（解答：<a href=\"../question/answer/02_loop/templates/works.html\">answer</a>）\n</li></ul>",
  "subs": [
   "確認問題（2節）"
  ]
 },
 {
  "title": "フィルター",
  "label": "3. ",
  "html": "<a class=\"anchor\" id=\"3-フィルター\"></a><p><code>{{ 値|フィルター }}</code>の形で、表示する前に値を加工できます。</p>\n<table><tr><th>フィルター</th><th>例</th><th>結果</th></tr><tr><td><code>length</code></td><td>`{{ works</td><td>length }}`</td><td>要素の数</td></tr><tr><td><code>join</code></td><td>`{{ tags</td><td>join(' / ') }}`</td><td><code>HTML/CSS / JavaScript</code></td></tr><tr><td><code>upper</code>・<code>lower</code></td><td>`{{ 'abc'</td><td>upper }}`</td><td><code>ABC</code></td></tr><tr><td><code>default</code></td><td>`{{ nickname</td><td>default('名無し') }}`</td><td>値が渡されていないときの、代わりの値。<code>None</code>や空文字のときも代わりにするには、<code>default('名無し', true)</code>と、2つ目の引数に<code>true</code>を付ける</td></tr><tr><td><code>truncate</code></td><td>`{{ text</td><td>truncate(20) }}`</td><td>20文字で切って<code>...</code>を付ける</td></tr></table>\n<p>自分でフィルターを作ることもできます（<a href=\"../../08_sample_site/app/app.py\">08_sample_site/app/app.py</a>の<code>jpdate</code>）。</p>\n<a class=\"anchor\" id=\"確認問題3節\"></a><h3>確認問題（3節）</h3>\n<ul>\n<li><a href=\"../question/04_filter/templates/profile.html\">04_filter</a>：<code>upper</code>・<code>length</code>・<code>join</code>・<code>default</code>のフィルターを使う（解答：<a href=\"../question/answer/04_filter/templates/profile.html\">answer</a>）\n</li></ul>",
  "subs": [
   "確認問題（3節）"
  ]
 },
 {
  "title": "自動エスケープ",
  "label": "4. ",
  "html": "<a class=\"anchor\" id=\"4-自動エスケープ\"></a><p>Jinja2は、<code>{{ }}</code>で出す値の<code>&lt;</code>や<code>&gt;</code>を、<b>自動で無害な文字に変換</b>します（エスケープ）。</p>\n<pre class=\"snippet lang-python\">return render_template('hello.html', name='&lt;script&gt;alert(1)&lt;/script&gt;')</pre>\n<p><code>{{ name }}</code>と書くと、画面には<code>&lt;script&gt;alert(1)&lt;/script&gt;</code>という<b>文字がそのまま表示</b>され、スクリプトとしては実行されません。これは、利用者が入力した文字に、悪意のあるスクリプトが含まれていても、実行されないようにするための、大切な仕組みです。</p>\n<p>HTMLをそのまま出したいときの<code>{{ x|safe }}</code>は、<b>中身を自分で完全に管理できる値にしか使いません</b>。</p>\n<table><tr><th>用語</th><th>意味</th></tr><tr><td><b>エスケープ</b></td><td><code>&lt;</code>・<code>&gt;</code>・<code>&amp;</code>のような、HTMLで特別な意味を持つ文字を、<b>ただの文字として表示できる形</b>（<code>&amp;lt;</code>・<code>&amp;gt;</code>・<code>&amp;amp;</code>）に変えること</td></tr><tr><td><b>XSS</b>（クロスサイトスクリプティング）</td><td>利用者が入力した文字に、悪意のあるスクリプトを混ぜ、<b>ほかの人のブラウザで実行させる</b>攻撃。エスケープで、防ぐ</td></tr></table>",
  "subs": []
 },
 {
  "title": "テンプレートの継承（ひな型）",
  "label": "5. ",
  "html": "<a class=\"anchor\" id=\"5-テンプレートの継承ひな型\"></a><p>13_homepageの4ページには、同じヘッダーとフッターが、4回書かれていました。ヘッダーを直すときは、4つのファイルを直す必要があります。</p>\n<p>テンプレートの<b>継承</b>を使うと、共通の部分を<b>1つのひな型</b>にまとめられます。</p>\n<table><tr><th>用語</th><th>意味</th></tr><tr><td><b>継承</b></td><td>ほかのテンプレートの内容を、引き継いで使うこと（<code>{% extends \"base.html\" %}</code>）</td></tr><tr><td><b>ひな型</b>（親テンプレート）</td><td>共通の部分を書いたテンプレート（<code>base.html</code>）</td></tr><tr><td><b>子テンプレート</b></td><td>ひな型を引き継いで、ページごとの違う部分だけを書いたテンプレート</td></tr><tr><td><b>ブロック</b></td><td>ひな型の中で、子が<b>中身を差し込める場所</b>（<code>{% block content %}{% endblock %}</code>）</td></tr></table>\n<p><b>ひな型（base.html）</b>：ページごとに変わる場所を、<code>block</code>で空けておきます。</p>\n<pre class=\"snippet lang-html\">&lt;!doctype html&gt;\n&lt;html lang=\"ja\"&gt;\n&lt;head&gt;\n    &lt;meta charset=\"UTF-8\"&gt;\n    &lt;title&gt;{% block title %}山田 太郎{% endblock %}&lt;/title&gt;\n    &lt;script src=\"https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4\"&gt;&lt;/script&gt;\n&lt;/head&gt;\n&lt;body&gt;\n    &lt;header&gt;…ヘッダー…&lt;/header&gt;\n\n    {% block content %}{% endblock %}\n\n    &lt;footer&gt;…フッター…&lt;/footer&gt;\n&lt;/body&gt;\n&lt;/html&gt;</pre>\n<p><b>各ページ（works.html）</b>：ひな型を<code>extends</code>し、<code>block</code>の中身だけを書きます。</p>\n<pre class=\"snippet lang-html\">{% extends \"base.html\" %}\n\n{% block title %}制作実績 | 山田 太郎{% endblock %}\n\n{% block content %}\n&lt;main class=\"mx-auto max-w-3xl px-4 py-6\"&gt;\n    &lt;h1 class=\"text-2xl font-bold\"&gt;制作実績&lt;/h1&gt;\n    …\n&lt;/main&gt;\n{% endblock %}</pre>\n<div class=\"callout\"><a href=\"../example/ex03_inheritance.py\">example/ex03_inheritance.py</a></div>\n<a class=\"anchor\" id=\"確認問題5節\"></a><h3>確認問題（5節）</h3>\n<ul>\n<li><a href=\"../question/03_inherit/templates/page.html\">03_inherit</a>：ひな型を継承して、タイトルと本文を書く（解答：<a href=\"../question/answer/03_inherit/templates/page.html\">answer</a>）\n</li></ul>",
  "subs": [
   "確認問題（5節）"
  ]
 },
 {
  "title": "url_forと静的ファイル",
  "label": "6. ",
  "html": "<a class=\"anchor\" id=\"6-url_forと静的ファイル\"></a><p>リンクや、画像・JavaScriptのURLは、<code>url_for</code>で作ります。見た目は、Tailwindを<code>script</code>1行で読み込むので、CSSのファイルは要りません。</p>\n<pre class=\"snippet lang-html\">&lt;img src=\"{{ url_for('static', filename='img/avatar.png') }}\" alt=\"アイコン\"&gt;\n&lt;a href=\"{{ url_for('works') }}\"&gt;制作実績&lt;/a&gt;\n&lt;a href=\"{{ url_for('work_detail', work_id=work.id) }}\"&gt;詳細&lt;/a&gt;</pre>\n<table><tr><th>書き方</th><th>意味</th><th>作られるURL</th></tr><tr><td><code>url_for('static', filename='img/avatar.png')</code></td><td><code>static</code>フォルダのファイル</td><td><code>/static/img/avatar.png</code></td></tr><tr><td><code>url_for('works')</code></td><td><code>works</code>という<b>関数名</b>のルート</td><td><code>/works</code></td></tr><tr><td><code>url_for('work_detail', work_id=3)</code></td><td>URLの変数を指定する</td><td><code>/works/3</code></td></tr></table>\n<p>URLを直接書かずに<code>url_for</code>を使うと、<b>ルートのURLを変えたときに、リンクを直さなくて済みます</b>。</p>\n<p>今いるページのリンクだけを強調するには、<code>request.endpoint</code>（今のルートの名前）と比べます。</p>\n<pre class=\"snippet lang-html\">&lt;a class=\"px-3 py-2{% if request.endpoint == 'works' %} font-bold text-blue-600{% endif %}\" href=\"{{ url_for('works') }}\"&gt;制作実績&lt;/a&gt;</pre>",
  "subs": []
 },
 {
  "title": "練習問題：サイトに組み込む",
  "label": "7. ",
  "html": "<a class=\"anchor\" id=\"7-練習問題サイトに組み込む\"></a><p><a href=\"../challenge/\">challenge/</a>に、<code>challenge.py</code>と、ひな型の<code>templates/base.html</code>があります。解答は<a href=\"../challenge/answer/\">answer/</a>です。</p>\n<ol>\n<li><b>作品の一覧</b>：<code>templates/works.html</code>を作り、<code>for</code>で、作品をカード（<code>&lt;li class=\"rounded-lg border p-4 shadow-sm\"&gt;</code>）として並べる。タイトル・制作年月・短い説明を出す\n</li>\n<li><b>タグの表示</b>：各カードに、タグを<code>&lt;ul class=\"flex gap-1\"&gt;</code>で並べる（<code>for</code>の入れ子）\n</li>\n<li><b>作品の詳細</b>：<code>templates/work_detail.html</code>を作る。詳細（<code>detail</code>）と、工夫した点（<code>points</code>）を、<code>for</code>で並べる\n</li>\n<li><b>今いるページの強調</b>：<code>base.html</code>のナビで、今いるページのリンクに、強調のクラス（<code>font-bold text-blue-600</code>）を付ける\n</li></ol>",
  "subs": []
 },
 {
  "title": "00_my_appに組み込む",
  "label": "8. ",
  "html": "<a class=\"anchor\" id=\"8-00_my_appに組み込む\"></a><p>13_homepageの4ページ（ホーム・プロフィール・制作実績・お問い合わせ）を、テンプレートにします。</p>\n<ul>\n<li><code>00_my_app/app/templates/base.html</code>に、ヘッダーとフッターをまとめる\n</li>\n<li>4ページを、<code>base.html</code>を継承したテンプレートにして、ルートを書く\n</li>\n<li>完成した形は、<a href=\"../../08_sample_site/app/templates/\">08_sample_site/app/templates</a>です\n</li></ul>",
  "subs": []
 }
];
