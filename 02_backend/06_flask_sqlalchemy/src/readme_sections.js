/* この章のページの文章データ。以前は README.md から自動生成していたが、README.md は削除したので、このファイルを直接編集する（_shared/build_chapter_page.py の注意を参照） */
const README_TITLE = "06 Flask-SQLAlchemyでデータを保存する";
const README_NAV = "バックエンド編 ／ 前の章：<a href=\"../../05_sql/src/index.html\">05_sql</a> ／ 次の章：<a href=\"../../07_login/src/index.html\">07_login</a>";
const README_LEAD = "<p>前の章では、SQLを直接書きました。この章では、<b>テーブルをPythonのクラスとして扱い、SQLを書かずにCRUDを行う</b>方法を学びます。使うのは<b>Flask-SQLAlchemy</b>です。</p>\n<p>作品・お知らせ・お問い合わせを、データベースに保存して、画面に出せるようになります。</p>";
const README_SECTIONS = [
 {
  "title": "ORMとは",
  "label": "1. ",
  "html": "<a class=\"anchor\" id=\"1-ormとは\"></a><p><b>ORM</b>（Object-Relational Mapper）は、<b>テーブルの行を、Pythonのオブジェクトとして扱う</b>仕組みです。</p>\n<table><tr><th>SQL（05章）</th><th>ORM（この章）</th></tr><tr><td>テーブル<code>news</code></td><td>クラス<code>News</code></td></tr><tr><td>1行</td><td><code>News</code>のインスタンス（オブジェクト）</td></tr><tr><td>列<code>text</code></td><td>属性<code>news.text</code></td></tr><tr><td><code>INSERT INTO news …</code></td><td><code>db.session.add(News(…))</code></td></tr><tr><td><code>SELECT * FROM news</code></td><td><code>News.query.all()</code></td></tr></table>\n<table><tr><th>用語</th><th>意味</th></tr><tr><td><b>ORM</b></td><td>テーブルを<b>クラス</b>、行を<b>オブジェクト</b>として扱う仕組み</td></tr><tr><td><b>モデル</b></td><td>テーブルを表す、Pythonの<b>クラス</b>（<code>db.Model</code>を引き継ぐ）</td></tr><tr><td><b>オブジェクト</b>（インスタンス）</td><td>クラスから作った、1つ1つの実体。ORMでは、<b>1行</b>にあたる</td></tr><tr><td><b>マッピング</b></td><td>クラス・属性・オブジェクトを、テーブル・列・行に<b>対応づける</b>こと</td></tr><tr><td><b>クエリ</b></td><td>データベースへの<b>問い合わせ</b>（<code>News.query…</code>）</td></tr><tr><td><b>セッション</b>（<code>db.session</code>）</td><td>変更を<b>ためて</b>、まとめてデータベースに反映する窓口</td></tr></table>\n<p>下の図で、クラスとテーブルの対応を確かめましょう。</p>\n<p>SQLを覚えて使いこなすことは大切ですが、ORMを使うと、SQLの文字列を書き間違えにくくなり、PythonのコードとしてIDEの補完も使えます。内部では、ORMがSQLを作って実行しています。</p>",
  "subs": []
 },
 {
  "title": "セットアップ",
  "label": "2. ",
  "html": "<a class=\"anchor\" id=\"2-セットアップ\"></a><pre class=\"snippet lang-python\">from flask import Flask\nfrom flask_sqlalchemy import SQLAlchemy\n\napp = Flask(__name__)\napp.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///site.sqlite'   # データベースの場所\napp.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False\n\ndb = SQLAlchemy(app)</pre>\n<table><tr><th>設定</th><th>意味</th></tr><tr><td><code>SQLALCHEMY_DATABASE_URI</code></td><td>データベースの場所。<code>sqlite:///名前</code>なら、SQLiteのファイル（Flaskの<code>instance</code>フォルダに作られる）</td></tr><tr><td><code>db = SQLAlchemy(app)</code></td><td>データベースを使うための窓口。モデルの定義も、操作も、<code>db</code>を通して行う</td></tr></table>\n<p>アプリを作る関数と、モデルを別のファイルに分けるときは、<code>db = SQLAlchemy()</code>を先に作り、あとから<code>db.init_app(app)</code>で結びつけます（<a href=\"../../08_sample_site/app/app.py\">08_sample_site/app/app.py</a>）。</p>",
  "subs": []
 },
 {
  "title": "モデルを定義する",
  "label": "3. ",
  "html": "<a class=\"anchor\" id=\"3-モデルを定義する\"></a><p>テーブルは、<code>db.Model</code>を継承したクラスとして書きます。</p>\n<pre class=\"snippet lang-python\">class News(db.Model):\n    __tablename__ = 'news'\n\n    id   = db.Column(db.Integer, primary_key=True)\n    date = db.Column(db.String(10), nullable=False)\n    text = db.Column(db.String(200), nullable=False)</pre>\n<table><tr><th>書き方</th><th>意味</th></tr><tr><td><code>db.Column(型, …)</code></td><td>テーブルの列</td></tr><tr><td><code>db.Integer</code>・<code>db.String(200)</code>・<code>db.Boolean</code>・<code>db.DateTime</code></td><td>列の型（<code>String</code>の数字は、最大の長さ）</td></tr><tr><td><code>primary_key=True</code></td><td>主キー（自動で番号が振られる）</td></tr><tr><td><code>nullable=False</code></td><td>空を許さない（SQLの<code>NOT NULL</code>）</td></tr><tr><td><code>default=…</code></td><td>指定しなかったときの値</td></tr></table>\n<p>テーブルは、モデルの定義から作れます。</p>\n<pre class=\"snippet lang-python\">with app.app_context():\n    db.create_all()      # 無いテーブルだけ作る（すでにあるテーブルは変更しない）</pre>\n<p><code>app.app_context()</code>は、「今、どのFlaskアプリで動いているか」をFlask-SQLAlchemyに教えるための決まりです。ルートの関数の中では、Flaskが自動で用意するので、書く必要はありません。ルートの外（スクリプトとして動かすとき）だけ、<code>with app.app_context():</code>が要ります。</p>\n<div class=\"callout\"><code>db.create_all()</code>は、<b>すでにあるテーブルに、列を足したり変えたりしません</b>。モデルに列を足したのに反映されないときは、<code>instance</code>フォルダのデータベースのファイルを消して、作り直します（学習中の方法です。データを残したまま構造を変える方法は、<a href=\"../../../00_docs/deploy/src/index.html\">deploy</a>で触れます）。</div>\n<a class=\"anchor\" id=\"確認問題3節\"></a><h3>確認問題（3節）</h3>\n<p>学習した直後に、取り組みます。問題のフォルダにあるファイルに書き足して、<code>python</code>・ブラウザ・<code>curl</code>で確かめます。最初の説明文（docstring）に、内容とヒントがあります。</p>\n<ul>\n<li><a href=\"../question/01_model/app.py\">01_model</a>：モデルを定義する（型・主キー・<code>nullable</code>・<code>default</code>）（解答：<a href=\"../question/answer/01_model/app.py\">answer</a>）\n</li></ul>",
  "subs": [
   "確認問題（3節）"
  ]
 },
 {
  "title": "CRUD：追加・取得・更新・削除",
  "label": "4. ",
  "html": "<a class=\"anchor\" id=\"4-crud追加取得更新削除\"></a><pre class=\"snippet lang-python\"># 追加（Create）\nnews = News(date='2026-10-01', text='サイトを更新しました')\ndb.session.add(news)\ndb.session.commit()            # commit するまで、データベースには反映されない\n\n# 取得（Read）\nNews.query.all()                                       # すべて（リスト）\nNews.query.order_by(News.date.desc()).all()            # 新しい順\nNews.query.filter_by(text='サイトを更新しました').first()   # 条件に合う最初の1件（無ければ None）\ndb.session.get(News, 1)                                # 主キーで1件（無ければ None）\nNews.query.count()                                     # 件数\n\n# 更新（Update）：取り出したオブジェクトの属性を書き換えて、commit する\nnews = db.session.get(News, 1)\nnews.text = 'サイトをリニューアルしました'\ndb.session.commit()\n\n# 削除（Delete）\ndb.session.delete(news)\ndb.session.commit()</pre>\n<div class=\"callout\"><a href=\"../example/ex01_crud.py\">example/ex01_crud.py</a></div>\n<p><code>db.session</code>は、<b>変更をためておく場所</b>です。<code>add</code>や<code>delete</code>は、ためるだけで、<code>commit()</code>で、まとめてデータベースに反映します。途中でエラーが起きたときは、<code>db.session.rollback()</code>で、ためた変更を取り消せます。</p>\n<a class=\"anchor\" id=\"dbsessionは買い物かご\"></a><h3>db.sessionは、買い物かご</h3>\n<p><code>db.session</code>を、<b>買い物かご</b>にたとえると、分かりやすくなります。</p>\n<table><tr><th>ORMの操作</th><th>買い物でいうと</th></tr><tr><td><code>db.session</code></td><td><b>かご</b>（まだ買っていない商品を、ためておく）</td></tr><tr><td><code>add</code>・属性の書き換え・<code>delete</code></td><td>商品を、かごに入れる・入れ替える・出す（<b>まだ、買っていない</b>）</td></tr><tr><td><code>commit()</code></td><td><b>レジで支払う</b>。ここで初めて、確定する</td></tr><tr><td><code>rollback()</code></td><td>かごを、<b>空に戻す</b>（買わなかったことにする）</td></tr></table>\n<p>下の図で、かごの中身と、データベースの違いを確かめましょう。</p>\n<a class=\"anchor\" id=\"ormが作るsql\"></a><h3>ORMが作るSQL</h3>\n<table><tr><th>SQL</th><th>ORM</th></tr><tr><td><code>SELECT * FROM news ORDER BY date DESC</code></td><td><code>News.query.order_by(News.date.desc()).all()</code></td></tr><tr><td><code>SELECT … WHERE tags LIKE '%Python%'</code></td><td><code>Work.query.filter(Work.tags.like('%Python%')).all()</code></td></tr><tr><td><code>SELECT COUNT(*) FROM contacts WHERE is_read = 0</code></td><td><code>Contact.query.filter_by(is_read=False).count()</code></td></tr></table>\n<a class=\"anchor\" id=\"確認問題4節\"></a><h3>確認問題（4節）</h3>\n<ul>\n<li><a href=\"../question/02_query/app.py\">02_query</a>：<code>filter_by</code>・<code>like</code>・<code>count</code>で、取り出す（解答：<a href=\"../question/answer/02_query/app.py\">answer</a>）\n</li>\n<li><a href=\"../question/03_update_delete/app.py\">03_update_delete</a>：見つけて、更新・削除する（見つからないときの扱い）（解答：<a href=\"../question/answer/03_update_delete/app.py\">answer</a>）\n</li></ul>",
  "subs": [
   "db.sessionは、買い物かご",
   "ORMが作るSQL",
   "確認問題（4節）"
  ]
 },
 {
  "title": "Flaskの画面と結びつける",
  "label": "5. ",
  "html": "<a class=\"anchor\" id=\"5-flaskの画面と結びつける\"></a><p>ルートの中で、データベースの値を、テンプレートに渡します。前の章までの<code>WORKS</code>（リスト）を、<code>Work.query.all()</code>に置き換えるイメージです。</p>\n<pre class=\"snippet lang-python\">@app.route('/news')\ndef news_list():\n    items = News.query.order_by(News.date.desc()).all()\n    return render_template('news.html', items=items)\n\n\n@app.route('/news/new', methods=['GET', 'POST'])\ndef news_new():\n    form = NewsForm()\n    if form.validate_on_submit():\n        db.session.add(News(date=form.date.data, text=form.text.data))\n        db.session.commit()\n        flash('お知らせを追加しました。')\n        return redirect(url_for('news_list'))      # 保存したら、一覧へリダイレクト\n    return render_template('news_form.html', form=form)\n\n\n@app.route('/news/&lt;int:news_id&gt;/delete', methods=['POST'])\ndef news_delete(news_id):\n    item = db.session.get(News, news_id)\n    if item is None:\n        abort(404)\n    db.session.delete(item)\n    db.session.commit()\n    return redirect(url_for('news_list'))</pre>\n<div class=\"callout\"><a href=\"../example/ex02_site.py\">example/ex02_site.py</a></div>\n<p><b>削除のように、データを変える操作は、必ず<code>POST</code>にします。</b> <code>GET</code>にすると、リンクを開いただけで、データが消えてしまいます（検索エンジンやブラウザの先読みでも、実行されてしまいます）。</p>\n<p>削除のボタンは、入力欄の無い小さなフォームです。ここにも<b>CSRFトークン</b>（<a href=\"../../04_form/src/index.html\">04_form</a>）が要るので、<code>CSRFProtect(app)</code>を使います。アプリに1行足すと、すべてのPOSTが自動で守られ、テンプレートで<code>{{ csrf_token() }}</code>が使えるようになります。</p>\n<pre class=\"snippet lang-python\">from flask_wtf.csrf import CSRFProtect\n\nCSRFProtect(app)</pre>\n<pre class=\"snippet lang-html\">&lt;form method=\"post\" action=\"{{ url_for('news_delete', news_id=item.id) }}\"&gt;\n    &lt;input type=\"hidden\" name=\"csrf_token\" value=\"{{ csrf_token() }}\"&gt;\n    &lt;button type=\"submit\"&gt;削除&lt;/button&gt;\n&lt;/form&gt;</pre>\n<p>フォームの内容を、そのままモデルに入れたいときは、<code>form.populate_obj(item)</code>が便利です。フォームの項目名と、モデルの属性名が同じなら、まとめて値を入れてくれます（<a href=\"../../08_sample_site/app/views/admin.py\">08_sample_site/app/views/admin.py</a>）。</p>",
  "subs": []
 },
 {
  "title": "1対多のリレーション",
  "label": "6. ",
  "html": "<a class=\"anchor\" id=\"6-1対多のリレーション\"></a><p>「1つの種別に、たくさんのお問い合わせがある」という関係を、モデルで表します。</p>\n<pre class=\"snippet lang-python\">class Category(db.Model):\n    id       = db.Column(db.Integer, primary_key=True)\n    label    = db.Column(db.String(50), nullable=False)\n    contacts = db.relationship('Contact', backref='category')     # 1 → 多\n\n\nclass Contact(db.Model):\n    id          = db.Column(db.Integer, primary_key=True)\n    name        = db.Column(db.String(50), nullable=False)\n    category_id = db.Column(db.Integer, db.ForeignKey('category.id'), nullable=False)   # 外部キー</pre>\n<div class=\"callout\"><a href=\"../example/ex03_relationship.py\">example/ex03_relationship.py</a></div>\n<table><tr><th>書き方</th><th>意味</th></tr><tr><td><code>db.ForeignKey('category.id')</code></td><td>外部キー。「<code>category</code>テーブルの<code>id</code>を指す」（05章の<code>REFERENCES</code>）</td></tr><tr><td><b>リレーションシップ</b>（<code>db.relationship</code>）</td><td>テーブルどうしの関係を、<b>属性</b>として使えるようにする。<b>1対多</b>は、「1」の側に「多」のリストができる</td></tr><tr><td><code>db.relationship('Contact', backref='category')</code></td><td><code>category.contacts</code>で、その種別のお問い合わせの一覧を、<code>contact.category</code>で、種別を、取り出せる</td></tr></table>\n<a class=\"anchor\" id=\"属性をたどって取り出す\"></a><h3>属性をたどって、取り出す</h3>\n<p>JOINを書かなくても、<code>contact.category.label</code>のように、<b>属性をたどるだけ</b>で、関連するデータを取り出せます。下の図で、お問い合わせと種別を選んで、たどってみましょう。</p>\n<a class=\"anchor\" id=\"確認問題6節\"></a><h3>確認問題（6節）</h3>\n<ul>\n<li><a href=\"../question/04_relationship/app.py\">04_relationship</a>：1対多のリレーションを書いて、たどる（解答：<a href=\"../question/answer/04_relationship/app.py\">answer</a>）\n</li></ul>",
  "subs": [
   "属性をたどって、取り出す",
   "確認問題（6節）"
  ]
 },
 {
  "title": "コラム：素のSQLAlchemyとの違い",
  "label": "7. ",
  "html": "<a class=\"anchor\" id=\"7-コラム素のsqlalchemyとの違い\"></a><p>Flask-SQLAlchemyは、<b>SQLAlchemy</b>というライブラリを、Flaskで使いやすくしたものです。モデルの書き方（列・リレーション・クエリの考え方）は、SQLAlchemyと同じです。違うのは、土台の部分だけです。</p>\n<table><tr><th>やりたいこと</th><th>Flask-SQLAlchemy</th><th>素のSQLAlchemy</th></tr><tr><td>モデルの親クラス</td><td><code>db.Model</code></td><td><code>Base</code>（<code>declarative_base()</code>）</td></tr><tr><td>列の型</td><td><code>db.Column(db.String)</code></td><td><code>Column(String)</code></td></tr><tr><td>操作の窓口</td><td><code>db.session</code>（リクエストごとに、自動で開閉する）</td><td><code>Session(engine)</code>（自分で開いて閉じる）</td></tr><tr><td>テーブルの作成</td><td><code>db.create_all()</code></td><td><code>Base.metadata.create_all(engine)</code></td></tr><tr><td>接続の設定</td><td><code>app.config['SQLALCHEMY_DATABASE_URI']</code></td><td><code>create_engine('sqlite:///site.db')</code></td></tr></table>\n<p>FlaskではないPythonのプログラム（スクリプトやほかのフレームワーク）でも、ここで学んだ考え方は、そのまま使えます。</p>",
  "subs": []
 },
 {
  "title": "練習問題：サイトに組み込む",
  "label": "8. ",
  "html": "<a class=\"anchor\" id=\"8-練習問題サイトに組み込む\"></a><p><a href=\"../challenge/challenge.py\">challenge/challenge.py</a>に、お知らせ（<code>News</code>）を管理するアプリの、枠があります。テンプレートとフォームは用意してあります。解答は<a href=\"../challenge/answer/challenge.py\">answer/challenge.py</a>です。</p>\n<ol>\n<li><b>モデル</b>：<code>News</code>モデル（<code>id</code>・<code>date</code>・<code>text</code>）を書き、<code>db.create_all()</code>でテーブルを作る\n</li>\n<li><b>一覧</b>：<code>/news</code>で、お知らせを、日付の新しい順に表示する\n</li>\n<li><b>追加</b>：<code>/news/new</code>で、フォームから追加する（保存したら、一覧へリダイレクト）\n</li>\n<li><b>削除</b>：一覧の「削除」ボタン（<code>POST</code>）で、お知らせを削除する。存在しない番号は404にする\n</li>\n<li><b>（発展）編集</b>：<code>/news/&lt;int:news_id&gt;/edit</code>で、既存の内容を入れたフォームを出し、更新する（ヒント：<code>NewsForm(obj=item)</code>）\n</li></ol>",
  "subs": []
 },
 {
  "title": "00_my_appに組み込む",
  "label": "9. ",
  "html": "<a class=\"anchor\" id=\"9-00_my_appに組み込む\"></a><p>作品・お知らせ・お問い合わせを、<a href=\"../../00_my_app/src/index.html\">00_my_app</a>に組み込みます。</p>\n<ul>\n<li><code>models.py</code>に、<code>Work</code>・<code>News</code>・<code>Contact</code>を書く\n</li>\n<li>作品の一覧（<code>/works</code>）を、<code>WORKS</code>のリストから、<code>Work.query</code>に変える\n</li>\n<li>トップページのお知らせを、DBから表示する\n</li>\n<li>お問い合わせフォームの送信内容を、<code>Contact</code>としてDBに保存する\n</li>\n<li>完成した形は、<a href=\"../../08_sample_site/app/models.py\">08_sample_site/app/models.py</a>です\n</li></ul>",
  "subs": []
 }
];
