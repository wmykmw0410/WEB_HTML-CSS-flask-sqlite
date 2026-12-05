/* このページの文章データ。以前は md から自動生成していたが、md は削除したので、このファイルを直接編集する（_shared/build_docs_pages.py の注意を参照） */
const README_TITLE = "Python 文法（発展）";
const README_NAV = "";
const README_LEAD = "<p>ファイルの読み書き・標準ライブラリなど、<a href=\"01_basic.html\">基礎</a>・<a href=\"02_intermediate.html\">中級</a>より一歩進んだ文法。このリポジトリのコードには一部すでに登場しているが、概念としては未解説だったもの（<code>with</code> 文・<code>zip()</code> など）と、まだ登場していないもの（JSON・venv など）をまとめている。</p>";
const README_SECTIONS = [
 {
  "title": "ファイルの読み書き",
  "label": "",
  "html": "<a class=\"anchor\" id=\"ファイルの読み書き\"></a><p>テキストファイルを読み込んだり、書き出したりする方法。</p>\n<a class=\"anchor\" id=\"ファイルを読み込む\"></a><h3>ファイルを読み込む</h3>\n<pre class=\"snippet lang-python\">with open(\"stage.txt\", encoding=\"utf-8\") as f:\n    for line in f:\n        print(line.rstrip(\"\\n\"))   # 行末の改行を取り除いて表示</pre>\n<p><code>with</code> を使うと、ブロックを抜けるときに<b>自動でファイルを閉じてくれる</b>。ファイルを開いたまま閉じ忘れる心配がない。</p>\n<pre class=\"snippet lang-python\"># with を使わない場合（非推奨）\nf = open(\"stage.txt\", encoding=\"utf-8\")\nfor line in f:\n    print(line.rstrip(\"\\n\"))\nf.close()   # 閉じ忘れるとファイルが開いたままになってしまう</pre>\n<a class=\"anchor\" id=\"ファイルに書き込む\"></a><h3>ファイルに書き込む</h3>\n<pre class=\"snippet lang-python\">with open(\"score.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"1234\\n\")</pre>\n<table><tr><th>モード</th><th>意味</th></tr><tr><td><code>\"r\"</code></td><td>読み込み（省略時のデフォルト）</td></tr><tr><td><code>\"w\"</code></td><td>書き込み（既存の内容は消えて上書きされる）</td></tr><tr><td><code>\"a\"</code></td><td>追記（末尾に追加）</td></tr></table>\n<div class=\"callout\">ステージデータの読み込みは、まさにこの <code>with open(...) as f:</code> の形。「ファイルを開いて → 使い終わったら閉じる」という一連の流れを <code>with</code> が面倒みてくれている。</div>",
  "subs": [
   "ファイルを読み込む",
   "ファイルに書き込む"
  ]
 },
 {
  "title": "JSON でデータを保存する",
  "label": "",
  "html": "<a class=\"anchor\" id=\"json-でデータを保存する\"></a><p>辞書やリストのデータを、ファイルに保存したり読み込んだりできる形式。ハイスコアやセーブデータの保存によく使う。</p>\n<pre class=\"snippet lang-python\">import json\n\ndata = {\"name\": \"勇者\", \"score\": 1200, \"cleared\": True}\n\n# 保存する\nwith open(\"save.json\", \"w\", encoding=\"utf-8\") as f:\n    json.dump(data, f)\n\n# 読み込む\nwith open(\"save.json\", encoding=\"utf-8\") as f:\n    loaded = json.load(f)\n\nprint(loaded[\"score\"])   # → 1200</pre>\n<div class=\"callout\">JSON は Python の辞書・リストとほぼ同じ形（キーと値、配列）で書けるので相性がよい。ハイスコアランキングのように「複数のデータをまとめて保存したい」場面に向いている。</div>",
  "subs": []
 },
 {
  "title": "lambda（無名関数）",
  "label": "",
  "html": "<a class=\"anchor\" id=\"lambda無名関数\"></a><p><code>def</code> を使わずに、その場限りの小さな関数を作る書き方。</p>\n<pre class=\"snippet lang-python\"># 通常の関数\ndef double(x):\n    return x * 2\n\n# lambda で書くと\ndouble = lambda x: x * 2\n\ndouble(5)   # → 10</pre>\n<p>書式：</p>\n<pre class=\"snippet\">lambda 引数: 式</pre>\n<a class=\"anchor\" id=\"よく使う場面-sorted-の-key\"></a><h3>よく使う場面: <code>sorted()</code> の <code>key</code></h3>\n<pre class=\"snippet lang-python\">scores = [{\"name\": \"勇者\", \"score\": 80}, {\"name\": \"魔法使い\", \"score\": 95}]\n\n# score の大きい順に並べ替える\nranking = sorted(scores, key=lambda s: s[\"score\"], reverse=True)</pre>\n<p><code>sorted(リスト, key=..., reverse=True)</code> の <code>key</code> に「並べ替えの基準にする値を返す関数」を渡す。1回しか使わない小さな処理なので、わざわざ <code>def</code> で名前をつけずに lambda で済ませることが多い。</p>\n<div class=\"callout\">複雑な処理を書きたくなったら、素直に <code>def</code> で名前付きの関数にした方が読みやすい。</div>",
  "subs": [
   "よく使う場面: sorted() の key"
  ]
 },
 {
  "title": "zip() — 複数のリストを同時に処理する",
  "label": "",
  "html": "<a class=\"anchor\" id=\"zip--複数のリストを同時に処理する\"></a><p>複数の iterable を、同じ順番の要素どうしペアにして取り出す。</p>\n<pre class=\"snippet lang-python\">names  = [\"勇者\", \"魔法使い\", \"戦士\"]\nscores = [80, 95, 70]\n\nfor name, score in zip(names, scores):\n    print(f\"{name}: {score}点\")\n# 勇者: 80点\n# 魔法使い: 95点\n# 戦士: 70点</pre>\n<p><code>enumerate()</code> が「1つのリストに番号をつけて回す」のに対し、<code>zip()</code> は<b>複数のリストを同時に回す</b>ときに使う。</p>\n<div class=\"callout\">「弾のリストと、対応する画像のリストを同時に処理したい」のような場面で使う。<code>for bullet, image in zip(bullets, images):</code> のように書ける。</div>",
  "subs": []
 },
 {
  "title": "イテレータとジェネレータ",
  "label": "",
  "html": "<a class=\"anchor\" id=\"イテレータとジェネレータ\"></a><p><code>for</code> ループで回せる値を、自分で作るための仕組み。</p>\n<a class=\"anchor\" id=\"イテレータ\"></a><h3>イテレータ</h3>\n<p><code>for</code> は内部的に、iterable からイテレータを取り出し、1つずつ値を取り出している。</p>\n<pre class=\"snippet lang-python\">nums = [10, 20, 30]\nit = iter(nums)      # イテレータを取り出す\nnext(it)              # → 10\nnext(it)              # → 20\nnext(it)              # → 30\nnext(it)              # → StopIteration（もう値が無い）</pre>\n<p>普段のコードでこれを直接書くことは少ないが、「<code>for</code> が裏で何をしているか」を知っておくと <code>StopIteration</code> のようなエラーメッセージを理解しやすくなる。</p>\n<a class=\"anchor\" id=\"ジェネレータyield\"></a><h3>ジェネレータ（yield）</h3>\n<p><code>return</code> の代わりに <code>yield</code> を使うと、値を1つずつ返しながら途中の状態を覚えておける関数（ジェネレータ関数）になる。</p>\n<pre class=\"snippet lang-python\">def countdown(n):\n    while n &gt; 0:\n        yield n     # ここで一旦値を返し、次に呼ばれたら続きから再開する\n        n -= 1\n\nfor i in countdown(3):\n    print(i)    # 3 → 2 → 1</pre>\n<p>通常の関数がリストを <code>return</code> で丸ごと返すのに対し、ジェネレータは<b>値を1つずつ、必要になったときだけ計算する</b>。データ量が大きいときにメモリを節約できる。</p>\n<pre class=\"snippet lang-python\"># リストで全部作る場合（すべてメモリに載る）\ndef all_positions(width, height):\n    result = []\n    for y in range(height):\n        for x in range(width):\n            result.append((x, y))\n    return result\n\n# ジェネレータの場合（1つずつしか作らない）\ndef all_positions_gen(width, height):\n    for y in range(height):\n        for x in range(width):\n            yield (x, y)</pre>\n<a class=\"anchor\" id=\"ジェネレータ式\"></a><h3>ジェネレータ式</h3>\n<p>リスト内包表記の <code>[]</code> を <code>()</code> に変えると、ジェネレータ式になる。</p>\n<pre class=\"snippet lang-python\">squares = [x * x for x in range(5)]     # リスト内包表記 → リストを作る\nsquares_gen = (x * x for x in range(5)) # ジェネレータ式 → 1つずつ計算する</pre>\n<div class=\"callout\">このリポジトリのコードでは扱うデータ量が小さく、リストで十分間に合うことが多い。ジェネレータは「データ量が大きい・全部を一度に持ちたくない」ときの選択肢として知っておく。</div>",
  "subs": [
   "イテレータ",
   "ジェネレータ（yield）",
   "ジェネレータ式"
  ]
 },
 {
  "title": "標準ライブラリの概観",
  "label": "",
  "html": "<a class=\"anchor\" id=\"標準ライブラリの概観\"></a><p>import するだけで使える、Python に最初から入っている便利な機能たち。</p>\n<table><tr><th>モジュール</th><th>用途</th><th>よく使う機能</th></tr><tr><td><code>random</code></td><td>乱数</td><td><code>random.randint(a, b)</code>, <code>random.choice(list)</code></td></tr><tr><td><code>sys</code></td><td>プログラム制御</td><td><code>sys.exit()</code></td></tr><tr><td><code>pathlib</code></td><td>ファイルパス</td><td><code>Path(__file__).parent / \"images\"</code></td></tr><tr><td><code>math</code></td><td>数学関数</td><td><code>math.sqrt()</code>, <code>math.pi</code></td></tr><tr><td><code>time</code></td><td>時間</td><td><code>time.sleep(sec)</code></td></tr><tr><td><code>datetime</code></td><td>日付・時刻</td><td><code>datetime.datetime.now()</code></td></tr><tr><td><code>os</code></td><td>OS 操作</td><td><code>os.listdir(\".\")</code>（フォルダの中身一覧）</td></tr><tr><td><code>json</code></td><td>JSON 形式の読み書き</td><td><code>json.dump()</code>, <code>json.load()</code></td></tr><tr><td><code>re</code></td><td>正規表現</td><td><code>re.match()</code>, <code>re.findall()</code></td></tr></table>\n<a class=\"anchor\" id=\"datetime-の例\"></a><h3>datetime の例</h3>\n<pre class=\"snippet lang-python\">import datetime\n\nstart = datetime.datetime.now()\n# ...ゲームをプレイ...\nend = datetime.datetime.now()\nelapsed = end - start\nprint(f\"プレイ時間: {elapsed.seconds}秒\")</pre>\n<a class=\"anchor\" id=\"os-の例\"></a><h3>os の例</h3>\n<pre class=\"snippet lang-python\">import os\n\nfiles = os.listdir(\"images\")   # フォルダの中のファイル名一覧を取得\nprint(files)   # → ['kaeru1.png', 'kaeru2.png', ...]</pre>\n<div class=\"callout\">すべて覚える必要はない。「こういう機能が欲しいときは標準ライブラリを探してみる」という発想を持っておくことが大事。</div>",
  "subs": [
   "datetime の例",
   "os の例"
  ]
 },
 {
  "title": "仮想環境（venv）とパッケージ",
  "label": "",
  "html": "<a class=\"anchor\" id=\"仮想環境venvとパッケージ\"></a><a class=\"anchor\" id=\"なぜ仮想環境が必要か\"></a><h3>なぜ仮想環境が必要か</h3>\n<p>複数のプロジェクトを扱っていると、「プロジェクト A は pygame 2.5系が必要だが、プロジェクト B は 2.6系が必要」のように、<b>プロジェクトごとに必要なライブラリのバージョンが異なる</b>ことがある。パソコン全体に1つしか Python 環境が無いと、この使い分けができない。</p>\n<p><b>仮想環境（venv）</b> は、プロジェクトごとに独立した Python 環境を作る仕組み。</p>\n<a class=\"anchor\" id=\"作り方使い方\"></a><h3>作り方・使い方</h3>\n<pre class=\"snippet lang-bash\"># 仮想環境を作る（初回のみ）\npython3 -m venv venv\n\n# 仮想環境を有効にする（Mac/Linux）\nsource venv/bin/activate\n\n# 仮想環境を有効にする（Windows）\nvenv\\Scripts\\activate\n\n# 必要なライブラリをインストールする\npip install pygame\n\n# 仮想環境を抜ける\ndeactivate</pre>\n<p>有効化すると、以降の <code>pip install</code> はこのプロジェクト専用の場所にインストールされ、他のプロジェクトに影響しない。</p>\n<div class=\"callout\">このリポジトリでは <code>pip install pygame</code> のようにシステム全体にインストールする前提で進めてきたが、複数の Python プロジェクトを掛け持ちするようになったら venv を使う習慣をつけておくとよい。</div>",
  "subs": [
   "なぜ仮想環境が必要か",
   "作り方・使い方"
  ]
 }
];
