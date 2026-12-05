/* このページの文章データ。以前は md から自動生成していたが、md は削除したので、このファイルを直接編集する（_shared/build_docs_pages.py の注意を参照） */
const README_TITLE = "Python 文法（基礎）";
const README_NAV = "";
const README_LEAD = "<p>変数・制御構文・リスト/タプル/辞書/集合など、Python プログラムを組み立てるための土台になる文法。</p>";
const README_SECTIONS = [
 {
  "title": "変数と型",
  "label": "",
  "html": "<a class=\"anchor\" id=\"変数と型\"></a><p>変数に値を入れるとき、型の宣言は不要（代入するだけでよい）</p>\n<pre class=\"snippet lang-python\">name  = \"勇者\"      # str  （文字列）\nhp    = 100         # int  （整数）\nspeed = 1.5         # float（小数）\nalive = True        # bool （真偽値: True / False）</pre>\n<a class=\"anchor\" id=\"型を確認する\"></a><h3>型を確認する</h3>\n<pre class=\"snippet lang-python\">print(type(hp))     # → &lt;class 'int'&gt;</pre>\n<a class=\"anchor\" id=\"型を変換する\"></a><h3>型を変換する</h3>\n<pre class=\"snippet lang-python\">n = int(\"42\")       # 文字列 → 整数\ns = str(42)         # 整数   → 文字列\nf = float(\"3.14\")   # 文字列 → 小数</pre>\n<a class=\"anchor\" id=\"none\"></a><h3>None</h3>\n<p>「値がない」「まだ決まっていない」を表す特別な値。</p>\n<pre class=\"snippet lang-python\">result = None       # まだ値がない状態\n\ndef greet(name):\n    print(f\"こんにちは、{name}!\")\n    # return がないと None が返る\n\nx = greet(\"勇者\")   # → こんにちは、勇者!\nprint(x)            # → None</pre>\n<p><b><code>None</code> の比較には <code>is</code> を使う</b></p>\n<pre class=\"snippet lang-python\">result = None\n\n# 推奨\nif result is None:\n    print(\"まだ値がない\")\n\nif result is not None:\n    print(\"値がある\")\n\n# 非推奨（動くが意図が伝わりにくい）\nif result == None:\n    ...</pre>\n<p>よく使う場面：</p>\n<pre class=\"snippet lang-python\"># デフォルト引数に None を使い、呼び出し時に省略できるようにする\ndef create_enemy(name, color=None):\n    if color is None:\n        color = pg.Color(\"RED\")   # 省略時のデフォルト\n    ...</pre>",
  "subs": [
   "型を確認する",
   "型を変換する",
   "None"
  ]
 },
 {
  "title": "演算子",
  "label": "",
  "html": "<a class=\"anchor\" id=\"演算子\"></a><a class=\"anchor\" id=\"算術演算子\"></a><h3>算術演算子</h3>\n<table><tr><th>演算子</th><th>意味</th><th>例</th><th>結果</th></tr><tr><td><code>+</code></td><td>足し算</td><td><code>3 + 2</code></td><td><code>5</code></td></tr><tr><td><code>-</code></td><td>引き算</td><td><code>3 - 2</code></td><td><code>1</code></td></tr><tr><td><code>*</code></td><td>掛け算</td><td><code>3 * 2</code></td><td><code>6</code></td></tr><tr><td><code>/</code></td><td>割り算（小数）</td><td><code>7 / 2</code></td><td><code>3.5</code></td></tr><tr><td><code>//</code></td><td>割り算（整数）</td><td><code>7 // 2</code></td><td><code>3</code></td></tr><tr><td><code>%</code></td><td>余り</td><td><code>7 % 2</code></td><td><code>1</code></td></tr><tr><td><code>**</code></td><td>べき乗</td><td><code>2 ** 3</code></td><td><code>8</code></td></tr></table>\n<a class=\"anchor\" id=\"比較演算子\"></a><h3>比較演算子</h3>\n<pre class=\"snippet lang-python\">10 == 10   # True  （等しい）\n10 != 5    # True  （等しくない）\n10 &gt; 5     # True  （より大きい）\n10 &gt;= 10   # True  （以上）\n10 &lt; 5     # False （より小さい）\n10 &lt;= 9    # False （以下）</pre>\n<p><b>比較を連続して書く（チェーン比較）</b></p>\n<pre class=\"snippet lang-python\">x = 5\n1 &lt; x &lt; 10     # True（1 &lt; x かつ x &lt; 10 と同じ意味）\n0 &lt;= x &lt; 10    # 範囲チェックによく使う書き方</pre>\n<p><code>1 &lt; x &lt; 10</code> は <code>1 &lt; x and x &lt; 10</code> と同じ意味になる。「値がある範囲に収まっているか」を判定するときに読みやすい書き方。</p>\n<a class=\"anchor\" id=\"論理演算子\"></a><h3>論理演算子</h3>\n<pre class=\"snippet lang-python\">True and False  # False（両方 True のとき True）\nTrue or  False  # True （どちらかが True のとき True）\nnot True        # False（True/False を逆にする）</pre>\n<a class=\"anchor\" id=\"代入演算子\"></a><h3>代入演算子</h3>\n<pre class=\"snippet lang-python\">x = 10\nx += 3   # x = x + 3  → 13\nx -= 2   # x = x - 2  → 11\nx *= 2   # x = x * 2  → 22\nx //= 3  # x = x // 3 → 7</pre>\n<a class=\"anchor\" id=\"多重代入\"></a><h3>多重代入</h3>\n<p><b>同じ値</b>を複数の変数に一度に代入できる。</p>\n<pre class=\"snippet lang-python\">x = y = z = 0\nprint(x, y, z)   # → 0 0 0</pre>\n<p><code>=</code> を連続させて書くと、右端の値がすべての変数に代入される。3つとも独立した変数になる（1つを書き換えても他は変わらない）。</p>\n<pre class=\"snippet lang-python\">x = y = 0\nx += 5\nprint(x, y)   # → 5 0（x だけが変わる）</pre>\n<p><b>複数の値</b>を、複数の変数にまとめて代入することもできる。</p>\n<pre class=\"snippet lang-python\">name, hp, attack = \"勇者\", 100, 20\nprint(name, hp, attack)   # → 勇者 100 20</pre>\n<p>これは右辺の <code>(\"勇者\", 100, 20)</code> というタプルを、左辺の変数にそれぞれ<b>アンパック</b>（展開）している（詳しくは<a href=\"#タプル\">タプル</a>を参照）。この仕組みを使うと、一時変数を使わずに値を入れ替えられる。</p>\n<pre class=\"snippet lang-python\">a, b = 1, 2\na, b = b, a   # 一時変数を使わずに入れ替え\nprint(a, b)   # → 2 1</pre>",
  "subs": [
   "算術演算子",
   "比較演算子",
   "論理演算子",
   "代入演算子",
   "多重代入"
  ]
 },
 {
  "title": "文字列",
  "label": "",
  "html": "<a class=\"anchor\" id=\"文字列\"></a><pre class=\"snippet lang-python\">s = \"Hello, World!\"\n\nlen(s)           # 文字数: 13\ns[0]             # 先頭の文字: 'H'\ns[-1]            # 末尾の文字: '!'\ns[0:5]           # スライス: 'Hello'\ns.upper()        # 大文字: 'HELLO, WORLD!'\ns.lower()        # 小文字: 'hello, world!'\ns.replace(\"World\", \"Python\")  # 'Hello, Python!'\n\"Hello\" in s     # True（含まれているか）</pre>\n<a class=\"anchor\" id=\"f-文字列変数を埋め込む\"></a><h3>f 文字列（変数を埋め込む）</h3>\n<pre class=\"snippet lang-python\">name = \"勇者\"\nhp   = 80\nprint(f\"{name} の HP は {hp} です\")  # → 勇者 の HP は 80 です\nprint(f\"HP: {hp:3d}\")                # → HP:  80  （3桁右寄せ）</pre>\n<a class=\"anchor\" id=\"文字列を組み立てる他の方法参考\"></a><h3>文字列を組み立てる他の方法（参考）</h3>\n<p>f文字列以外にも、次のような書き方がある。新しく書くコードは f文字列で統一してよいが、他の人のコードを読むときのために知っておく。</p>\n<pre class=\"snippet lang-python\">name, hp = \"勇者\", 80\n\nf\"{name} の HP は {hp}\"            # f文字列（推奨）\n\"{} の HP は {}\".format(name, hp)  # str.format()\n\"%s の HP は %d\" % (name, hp)      # % 演算子（古い書き方）</pre>",
  "subs": [
   "f 文字列（変数を埋め込む）",
   "文字列を組み立てる他の方法（参考）"
  ]
 },
 {
  "title": "プログラムの三大構造",
  "label": "",
  "html": "<a class=\"anchor\" id=\"プログラムの三大構造\"></a><p>すべてのプログラムは、次の3つの組み合わせで成り立っている。</p>\n<table><tr><th>構造</th><th>意味</th><th>Python での書き方</th></tr><tr><td>順次処理</td><td>上から順に1行ずつ実行する</td><td>（普通に並べて書くだけ）</td></tr><tr><td>条件分岐</td><td>条件によって実行する処理を変える</td><td><code>if</code> / <code>elif</code> / <code>else</code></td></tr><tr><td>繰り返し</td><td>同じ処理を何度も実行する</td><td><code>for</code> / <code>while</code></td></tr></table>\n<pre class=\"snippet lang-python\"># ① 順次処理：上から順に実行される\nname = \"勇者\"\nhp   = 100\nprint(f\"{name} が現れた！\")   # 1行目が終わってから次へ進む\n\n# ② 条件分岐：hp の値によって表示が変わる\nif hp &lt;= 0:\n    print(\"戦闘不能\")\nelse:\n    print(\"元気\")\n\n# ③ 繰り返し：同じ処理を 3 回くり返す\nfor i in range(3):\n    print(f\"{i + 1} 回目の攻撃！\")</pre>\n<div class=\"callout\">この3つを組み合わせるだけで、どんな複雑なプログラムも作れる。</div>",
  "subs": []
 },
 {
  "title": "制御構文",
  "label": "",
  "html": "<a class=\"anchor\" id=\"制御構文\"></a><a class=\"anchor\" id=\"if--elif--else\"></a><h3>if / elif / else</h3>\n<pre class=\"snippet lang-python\">hp = 30\n\nif hp &lt;= 0:\n    print(\"戦闘不能\")\nelif hp &lt;= 50:\n    print(\"ピンチ！\")\nelse:\n    print(\"元気\")</pre>\n<a class=\"anchor\" id=\"三項演算子\"></a><h3>三項演算子</h3>\n<p><code>if / else</code> を1行で書く省略記法。</p>\n<pre class=\"snippet lang-python\"># 通常の if / else\nif hp &gt; 0:\n    status = \"生存\"\nelse:\n    status = \"戦闘不能\"\n\n# 三項演算子（1行で書ける）\nstatus = \"生存\" if hp &gt; 0 else \"戦闘不能\"</pre>\n<p>書式：</p>\n<pre class=\"snippet\">値A if 条件 else 値B</pre>\n<p>条件が <code>True</code> なら <code>値A</code>、<code>False</code> なら <code>値B</code> が返る。</p>\n<div class=\"callout\">読みやすさ優先なら通常の if / else で書いてよい。<br>条件と値がシンプルなときだけ使うのがおすすめ。</div>\n<a class=\"anchor\" id=\"for-と-while-の使い分け\"></a><h3>for と while の使い分け</h3>\n<table><tr><th>ループ</th><th>使うとき</th><th>例</th></tr><tr><td><code>for</code></td><td><b>回数・対象が決まっている</b>とき</td><td>リストを全部処理する、3回繰り返す</td></tr><tr><td><code>while</code></td><td><b>条件が満たされる間</b>繰り返すとき</td><td>HP が 0 になるまで、ボタンが押されるまで</td></tr></table>\n<a class=\"anchor\" id=\"iterableイテラブル\"></a><h3>iterable（イテラブル）</h3>\n<p><code>for</code> ループで順番に取り出せるオブジェクトを <b>iterable（反復可能なオブジェクト）</b> と呼ぶ。</p>\n<table><tr><th>iterable の例</th><th>説明</th></tr><tr><td><code>[1, 2, 3]</code></td><td>リスト</td></tr><tr><td><code>(1, 2, 3)</code></td><td>タプル</td></tr><tr><td><code>\"abc\"</code></td><td>文字列（1文字ずつ取り出せる）</td></tr><tr><td><code>{\"a\": 1}</code></td><td>辞書（キーを順番に取り出せる）</td></tr><tr><td><code>range(5)</code></td><td>連番を生成するオブジェクト</td></tr></table>\n<pre class=\"snippet lang-python\">for ch in \"abc\":\n    print(ch)   # a → b → c\n\nfor key in {\"name\": \"勇者\", \"hp\": 100}:\n    print(key)  # name → hp</pre>\n<a class=\"anchor\" id=\"for-ループ\"></a><h3>for ループ</h3>\n<pre class=\"snippet lang-python\"># リストを順番に取り出す\nfor name in [\"勇者\", \"魔法使い\", \"戦士\"]:\n    print(name)\n\n# 0〜4 の数を繰り返す\nfor i in range(5):\n    print(i)           # 0, 1, 2, 3, 4\n\n# 開始・終了・ステップを指定\nfor i in range(1, 10, 2):\n    print(i)           # 1, 3, 5, 7, 9\n\n# インデックスと値を同時に取り出す\nfor i, name in enumerate([\"勇者\", \"魔法使い\"]):\n    print(i, name)     # 0 勇者 / 1 魔法使い</pre>\n<a class=\"anchor\" id=\"while-ループ\"></a><h3>while ループ</h3>\n<pre class=\"snippet lang-python\">hp = 100\nwhile hp &gt; 0:\n    hp -= 10\n    print(f\"HP: {hp}\")\n\n# break: ループを抜ける\n# continue: 次の繰り返しへスキップ\nwhile True:\n    key = input(\"コマンド: \")\n    if key == \"q\":\n        break      # ループを抜ける\n    if key == \"\":\n        continue   # 入力が空なら次へ\n    print(f\"コマンド: {key}\")</pre>\n<a class=\"anchor\" id=\"pass-文\"></a><h3>pass 文</h3>\n<p>「何もしない」ことを明示する文。構文上、文が必須の場所に「とりあえず何もしない」と書きたいときに使う。</p>\n<pre class=\"snippet lang-python\">def not_implemented_yet():\n    pass   # あとで実装する、という仮置き\n\nif hp &lt;= 0:\n    pass   # まだ処理を書いていない\nelse:\n    print(\"元気\")</pre>\n<a class=\"anchor\" id=\"ループの-else-節\"></a><h3>ループの else 節</h3>\n<p><code>for</code>/<code>while</code> は、<b>途中で <code>break</code> されずに最後まで実行しきったときだけ</b> <code>else</code> ブロックが実行される、という少し特殊な機能を持つ。</p>\n<pre class=\"snippet lang-python\">enemies = [\"スライム\", \"ゴブリン\"]\n\nfor e in enemies:\n    if e == \"ドラゴン\":\n        print(\"ドラゴンを発見！\")\n        break\nelse:\n    print(\"ドラゴンはいなかった\")   # break されなかったときだけ実行される</pre>\n<div class=\"callout\">「リストの中を探して、見つかったら break、最後まで見つからなければ else」という探索処理でよく使われる書き方。</div>",
  "subs": [
   "if / elif / else",
   "三項演算子",
   "for と while の使い分け",
   "iterable（イテラブル）",
   "for ループ",
   "while ループ",
   "pass 文",
   "ループの else 節"
  ]
 },
 {
  "title": "リスト",
  "label": "",
  "html": "<a class=\"anchor\" id=\"リスト\"></a><p>順番のある値の集まり。値を後から変更できる。</p>\n<pre class=\"snippet lang-python\">party = [\"勇者\", \"魔法使い\", \"戦士\"]\n\nparty[0]          # \"勇者\"（インデックスは 0 始まり）\nparty[-1]         # \"戦士\"（末尾）\nlen(party)        # 3\n\n\"勇者\" in party   # True（含まれているか）</pre>\n<a class=\"anchor\" id=\"リストの主なメソッド\"></a><h3>リストの主なメソッド</h3>\n<table><tr><th>メソッド</th><th>意味</th><th>例</th></tr><tr><td><code>append(x)</code></td><td>末尾に1つ追加する</td><td><code>party.append(\"僧侶\")</code></td></tr><tr><td><code>extend(iterable)</code></td><td>別のリストなどの要素をすべて追加する</td><td><code>party.extend([\"盗賊\", \"狩人\"])</code></td></tr><tr><td><code>insert(i, x)</code></td><td>指定位置に挿入する</td><td><code>party.insert(1, \"盗賊\")</code></td></tr><tr><td><code>remove(x)</code></td><td>指定した値を先頭から探して削除する（無いと <code>ValueError</code>）</td><td><code>party.remove(\"魔法使い\")</code></td></tr><tr><td><code>pop(i)</code></td><td>指定位置の要素を取り出して削除する（省略時は末尾）</td><td><code>party.pop()</code> / <code>party.pop(0)</code></td></tr><tr><td><code>clear()</code></td><td>すべての要素を削除する</td><td><code>party.clear()</code></td></tr><tr><td><code>index(x)</code></td><td>指定した値が最初に現れる位置を返す（無いと <code>ValueError</code>）</td><td><code>party.index(\"戦士\")</code></td></tr><tr><td><code>count(x)</code></td><td>指定した値がいくつ含まれるか数える</td><td><code>party.count(\"勇者\")</code></td></tr><tr><td><code>sort()</code></td><td>昇順に並べ替える（元のリストを直接書き換える）</td><td><code>party.sort()</code></td></tr><tr><td><code>reverse()</code></td><td>並び順を逆にする（元のリストを直接書き換える）</td><td><code>party.reverse()</code></td></tr><tr><td><code>copy()</code></td><td>リストのコピーを作る</td><td><code>backup = party.copy()</code></td></tr></table>\n<pre class=\"snippet lang-python\">party = [\"勇者\", \"魔法使い\"]\nparty.extend([\"戦士\", \"僧侶\"])   # → ['勇者', '魔法使い', '戦士', '僧侶']\nparty.index(\"戦士\")              # → 2\nparty.count(\"勇者\")              # → 1\nparty.reverse()                  # → ['僧侶', '戦士', '魔法使い', '勇者']</pre>\n<a class=\"anchor\" id=\"del-文で要素を削除する\"></a><h3>del 文で要素を削除する</h3>\n<pre class=\"snippet lang-python\">nums = [10, 20, 30, 40]\ndel nums[0]      # 先頭を削除 → [20, 30, 40]\ndel nums[0:2]    # スライスでまとめて削除 → [40]</pre>\n<p><code>pop()</code> は削除した値を受け取れるのに対し、<code>del</code> は「値は要らず、削除だけしたい」ときに使う。</p>\n<a class=\"anchor\" id=\"スタックキューとして使う\"></a><h3>スタック・キューとして使う</h3>\n<pre class=\"snippet lang-python\"># スタック（後入れ先出し）: append() と pop() だけで実現できる\nstack = []\nstack.append(\"A\")\nstack.append(\"B\")\nstack.pop()      # → \"B\"（最後に入れたものが先に出る）\n\n# キュー（先入れ先出し）には collections.deque を使うのが定石\nfrom collections import deque\nqueue = deque([\"A\", \"B\"])\nqueue.append(\"C\")\nqueue.popleft()   # → \"A\"（最初に入れたものが先に出る）</pre>\n<div class=\"callout\">リストの先頭に対する <code>pop(0)</code> は要素数が多いと遅くなるため、キューとして使うなら <code>deque</code> を使うのが定石。</div>\n<a class=\"anchor\" id=\"スライス\"></a><h3>スライス</h3>\n<pre class=\"snippet lang-python\">nums = [10, 20, 30, 40, 50]\nnums[1:3]    # [20, 30]（インデックス 1〜2）\nnums[:3]     # [10, 20, 30]（先頭から 3 つ）\nnums[2:]     # [30, 40, 50]（インデックス 2 以降）\nnums[::-1]   # [50, 40, 30, 20, 10]（逆順）</pre>\n<a class=\"anchor\" id=\"二次元リスト\"></a><h3>二次元リスト</h3>\n<pre class=\"snippet lang-python\">grid = [\n    [0, 0, 0],\n    [0, 1, 0],\n    [0, 0, 0],\n]\ngrid[1][1]   # 1（行・列の順）</pre>\n<a class=\"anchor\" id=\"リスト内包表記\"></a><h3>リスト内包表記</h3>\n<p><code>for</code> ループでリストを作る処理を1行で書く省略記法。</p>\n<pre class=\"snippet lang-python\"># 通常の for ループ\nresult = []\nfor x in range(5):\n    result.append(x * 2)\n# result → [0, 2, 4, 6, 8]\n\n# リスト内包表記（1行で書ける）\nresult = [x * 2 for x in range(5)]</pre>\n<p>書式：</p>\n<pre class=\"snippet\">[式 for 変数 in iterable]</pre>\n<p>条件フィルタ付き：</p>\n<pre class=\"snippet lang-python\"># 通常の for ループ（偶数だけ集める）\nevens = []\nfor x in range(10):\n    if x % 2 == 0:\n        evens.append(x)\n\n# リスト内包表記\nevens = [x for x in range(10) if x % 2 == 0]\n# evens → [0, 2, 4, 6, 8]</pre>\n<p>書式：</p>\n<pre class=\"snippet\">[式 for 変数 in iterable if 条件]</pre>\n<div class=\"callout\">処理が複雑になる場合は通常の for ループで書いた方が読みやすい。</div>",
  "subs": [
   "リストの主なメソッド",
   "del 文で要素を削除する",
   "スタック・キューとして使う",
   "スライス",
   "二次元リスト",
   "リスト内包表記"
  ]
 },
 {
  "title": "タプル",
  "label": "",
  "html": "<a class=\"anchor\" id=\"タプル\"></a><p>リストと似ているが、値を後から変更できない。</p>\n<pre class=\"snippet lang-python\">point = (100, 200)   # (x, y)\npoint[0]             # 100\nx, y = point         # アンパック（変数に展開）</pre>\n<div class=\"callout\">pygame では座標・サイズなどの引数にタプルを多用する<br>例: <code>pg.draw.rect(screen, color, (x, y, w, h))</code></div>\n<a class=\"anchor\" id=\"immutableイミュータブルと-mutableミュータブル\"></a><h3>immutable（イミュータブル）と mutable（ミュータブル）</h3>\n<p>作成後に値を<b>変更できない</b>オブジェクトを <b>immutable（不変）</b>、変更できるものを <b>mutable（可変）</b> と呼ぶ。</p>\n<table><tr><th>種類</th><th>型</th><th>例</th></tr><tr><td>immutable（変更不可）</td><td><code>int</code> <code>float</code> <code>bool</code> <code>str</code> <code>tuple</code></td><td><code>(1, 2)</code> の中身は変えられない</td></tr><tr><td>mutable（変更可）</td><td><code>list</code> <code>dict</code> <code>set</code></td><td><code>[1, 2]</code> の要素はあとから変えられる</td></tr></table>\n<pre class=\"snippet lang-python\"># タプルは変更しようとするとエラーになる\npoint = (100, 200)\npoint[0] = 50        # → TypeError: 'tuple' object does not support item assignment\n\n# リストは変更できる\ncoords = [100, 200]\ncoords[0] = 50       # OK → [50, 200]</pre>\n<div class=\"callout\">immutable なオブジェクトは「絶対に変わらない値」として使うのに向いている。<br>座標・サイズなど「変えるつもりのない値」にはタプルを使うと意図が明確になる。</div>",
  "subs": [
   "immutable（イミュータブル）と mutable（ミュータブル）"
  ]
 },
 {
  "title": "集合（set）",
  "label": "",
  "html": "<a class=\"anchor\" id=\"集合set\"></a><p><b>重複しない値の集まり</b>。順番を持たず、同じ値は1つしか持てない。</p>\n<pre class=\"snippet lang-python\">defeated = {\"スライム\", \"ゴブリン\", \"スライム\"}   # 重複は自動でまとめられる\nprint(defeated)   # → {'スライム', 'ゴブリン'}（'スライム' は1つだけ残る）\n\ndefeated.add(\"ドラゴン\")       # 要素を追加\ndefeated.discard(\"ゴブリン\")   # 要素を削除（要素が無くてもエラーにならない）\n\n\"スライム\" in defeated   # True（含まれているか）\nlen(defeated)            # 要素数</pre>\n<a class=\"anchor\" id=\"空の集合を作る\"></a><h3>空の集合を作る</h3>\n<pre class=\"snippet lang-python\">seen = set()   # {} と書くと空の辞書になってしまうので、空集合には set() を使う\nseen.add((3, 5))</pre>\n<div class=\"callout\">ゲームでは「すでに倒した敵」「一度でも訪れたマス」のように、<b>同じものが何度出てきても1回として扱いたいとき</b>によく使う。<code>dead_enemies = set()</code> のように、リストと同じ感覚で <code>add()</code> していける。</div>\n<a class=\"anchor\" id=\"集合の演算\"></a><h3>集合の演算</h3>\n<pre class=\"snippet lang-python\">a = {1, 2, 3}\nb = {2, 3, 4}\n\na | b   # 和集合 → {1, 2, 3, 4}\na &amp; b   # 積集合 → {2, 3}\na - b   # 差集合 → {1}</pre>\n<p>リストとの違い：<b>順番が無い</b>・<b>同じ値を2つ持てない</b>・<b>インデックスでのアクセスができない</b>（<code>defeated[0]</code> はできない）。「順番や重複が意味を持つか」で、リストと集合のどちらを使うか判断する。</p>",
  "subs": [
   "空の集合を作る",
   "集合の演算"
  ]
 },
 {
  "title": "辞書",
  "label": "",
  "html": "<a class=\"anchor\" id=\"辞書\"></a><p>キーと値のペアで管理する。順番でアクセスするリストと違い、<b>名前（キー）でアクセスしたいデータ</b>に向いている。</p>\n<pre class=\"snippet lang-python\">player = {\n    \"name\":   \"勇者\",\n    \"hp\":     100,\n    \"attack\": 25,\n}\n\nplayer[\"name\"]          # \"勇者\"（キーでアクセス）\nplayer[\"hp\"] = 80       # 値を変更\nplayer[\"level\"] = 5     # 新しいキーを追加\ndel player[\"level\"]     # キーを削除\n\n\"hp\" in player          # True（キーが存在するか）\nlen(player)              # キーの数</pre>\n<a class=\"anchor\" id=\"辞書の主なメソッド\"></a><h3>辞書の主なメソッド</h3>\n<table><tr><th>メソッド</th><th>意味</th><th>例</th></tr><tr><td><code>keys()</code></td><td>キーの一覧を返す</td><td><code>player.keys()</code></td></tr><tr><td><code>values()</code></td><td>値の一覧を返す</td><td><code>player.values()</code></td></tr><tr><td><code>items()</code></td><td><code>(キー, 値)</code> のペアの一覧を返す</td><td><code>player.items()</code></td></tr><tr><td><code>get(key, default)</code></td><td>キーが無くてもエラーにならずに取得する</td><td><code>player.get(\"mp\", 0)</code></td></tr><tr><td><code>pop(key)</code></td><td>キーを取り出して削除する</td><td><code>player.pop(\"level\")</code></td></tr><tr><td><code>setdefault(key, default)</code></td><td>キーが無ければ追加し、値を返す（あればそのまま）</td><td><code>player.setdefault(\"mp\", 0)</code></td></tr><tr><td><code>update(other)</code></td><td>別の辞書の内容をまとめて反映する</td><td><code>player.update({\"hp\": 100, \"mp\": 30})</code></td></tr></table>\n<a class=\"anchor\" id=\"存在しないキーへの安全なアクセスget\"></a><h3>存在しないキーへの安全なアクセス（get）</h3>\n<pre class=\"snippet lang-python\">player[\"mp\"]          # → KeyError（\"mp\" というキーが無い）\nplayer.get(\"mp\")      # → None（エラーにならない）\nplayer.get(\"mp\", 0)   # → 0（デフォルト値を指定できる）</pre>\n<p>「キーがあるとは限らない」場面では、<code>[]</code> ではなく <code>get()</code> を使うとエラーを避けられる。</p>\n<a class=\"anchor\" id=\"ループでキーと値を同時に取り出す\"></a><h3>ループでキーと値を同時に取り出す</h3>\n<pre class=\"snippet lang-python\">for key, value in player.items():\n    print(f\"{key}: {value}\")\n# name: 勇者\n# hp: 80\n# attack: 25</pre>\n<p><code>.items()</code> は「キーと値のペア」を返すので、<code>for key, value in ...</code> の形で2つの変数に同時に受け取れる（<a href=\"03_advanced.html#zip--複数のリストを同時に処理する\">zip() の説明</a>も参照）。</p>\n<a class=\"anchor\" id=\"辞書を作る他の方法\"></a><h3>辞書を作る他の方法</h3>\n<pre class=\"snippet lang-python\"># dict() 関数とキーワード引数で作る\nplayer = dict(name=\"勇者\", hp=100, attack=25)\n\n# 辞書内包表記（リスト内包表記の辞書版）\nsquares = {x: x * x for x in range(5)}\n# → {0: 0, 1: 1, 2: 4, 3: 9, 4: 16}</pre>\n<a class=\"anchor\" id=\"キーに使える型\"></a><h3>キーに使える型</h3>\n<p>辞書のキーには、<b>immutable（変更できない）な型しか使えない</b>（<code>int</code>/<code>str</code>/<code>tuple</code> など）。リストのような mutable な型はキーにできない。</p>\n<pre class=\"snippet lang-python\">positions = {}\npositions[(3, 5)] = \"宝箱\"   # タプルはキーにできる\npositions[[3, 5]] = \"宝箱\"   # → TypeError: unhashable type: 'list'</pre>\n<div class=\"callout\">immutable/mutable の違いは<a href=\"#タプル\">タプル</a>の節を参照。「座標をキーにしてマスの情報を管理したい」ときは、リストではなくタプルを使う。</div>",
  "subs": [
   "辞書の主なメソッド",
   "存在しないキーへの安全なアクセス（get）",
   "ループでキーと値を同時に取り出す",
   "辞書を作る他の方法",
   "キーに使える型"
  ]
 }
];
