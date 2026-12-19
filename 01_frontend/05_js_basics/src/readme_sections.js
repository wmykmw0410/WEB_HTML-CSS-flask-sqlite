/* この章のページの文章データ。このファイルを直接編集する */
const README_TITLE = "05 JavaScriptの基礎";
const README_NAV = "前の章：<a href=\"../../04_css_tailwind/src/index.html\">04_css_tailwind</a> ／ 次の章：<a href=\"../../06_js_dom_basics/src/index.html\">06_js_dom_basics</a>";
const README_LEAD = "<p>JavaScriptは、Webページに<b>動き</b>を付けるプログラミング言語です。この章では、画面は使わず、<b>文法だけ</b>を学びます。変数・関数・条件分岐・繰り返し・配列を、最小限に絞っています。</p><p>各節の<b>書き換えて、実行してみよう</b>は、コードを直接書き換えて「▶ 実行」を押せます。<b>コンソール</b>に、結果が出ます。</p><div class=\"callout\"><b>Pythonを学んだ人へ：</b>考え方はほぼ同じです。最後の節に、Pythonとの対応表をまとめています。</div>";
const README_SECTIONS = [
 {
  "title": "JavaScriptの動かし方とConsole",
  "label": "1. ",
  "html": "<a class=\"anchor\" id=\"1-javascriptの動かし方とconsole\"></a><div class=\"callout\"><a href=\"../example/01_console/index.html\">example/01_console/index.html</a></div>\n<p>JavaScriptは、HTMLの<code>&lt;script&gt;</code>タグの中に書きます。<code>console.log()</code>で、<b>ブラウザのConsole</b>に値を出力できます。</p>\n<pre class=\"snippet lang-html\">&lt;!doctype html&gt;\n&lt;html lang=\"ja\"&gt;\n&lt;body&gt;\n    &lt;h1&gt;はじめてのJS&lt;/h1&gt;\n    &lt;script&gt;\n        console.log(\"こんにちは\");\n    &lt;/script&gt;\n&lt;/body&gt;\n&lt;/html&gt;</pre>\n<p>ブラウザでこのページを開き、<b>F12 → Console</b>を見ると、「こんにちは」と出ます。まず、下で書き換えて、動かしてみます。</p>\n<div data-tryit=\"t1\"></div>\n<table><tr><th>書き方</th><th>意味</th></tr><tr><td><code>console.log(値)</code></td><td>Consoleに値を出力する。<b>調べたいときの基本</b></td></tr><tr><td><code>// コメント</code></td><td>1行のコメント（Pythonの<code>#</code>にあたる）</td></tr><tr><td><code>文の終わりの ;</code></td><td>文の終わりに付ける（省略もできるが、この教材では付ける）</td></tr></table>\n<div class=\"callout\"><b>エラーが出たら、Consoleを見ます。</b>赤い文字で、何行目で何が起きたかが書いてあります。</div>\n<a class=\"anchor\" id=\"script-の置き場所\"></a><h3>script の置き場所</h3>\n<table><tr><th>書き方</th><th>説明</th></tr><tr><td><code>&lt;script&gt;…&lt;/script&gt;</code></td><td>HTMLの中に直接書く。小さな例向き</td></tr><tr><td><code>&lt;script src=\"app.js\"&gt;&lt;/script&gt;</code></td><td>別ファイルを読み込む。<b>本格的にはこちら</b>。<code>&lt;/body&gt;</code>の直前に書くと、HTMLを読み込んだあとに動く</td></tr></table>",
  "subs": []
 },
 {
  "title": "変数とデータ型",
  "label": "2. ",
  "html": "<a class=\"anchor\" id=\"2-変数とデータ型\"></a><div class=\"callout\"><a href=\"../example/02_variables/index.html\">example/02_variables/index.html</a></div>\n<p><b>変数</b>は、値に名前を付けて、しまっておく箱です。<code>const</code>（あとで変えない）と<code>let</code>（あとで変える）で作ります。</p>\n<pre class=\"snippet lang-javascript\">const name = \"田中\";     // 文字列（変えない）\nlet count = 0;            // 数値（変える）\ncount = count + 1;        // 1にする\nconsole.log(name, count);</pre>\n<p>下の図で、1行ずつ進めて、変数の中身が変わる様子を見ます。</p>\n<table><tr><th>型</th><th>例</th><th>メモ</th></tr><tr><td>文字列</td><td><code>\"こんにちは\" / 'abc'</code></td><td>引用符で囲む</td></tr><tr><td>数値</td><td><code>42 / 3.14</code></td><td>整数も小数も、同じ「数値」</td></tr><tr><td>真偽値</td><td><code>true / false</code></td><td>条件分岐で使う</td></tr><tr><td>配列</td><td><code>[1, 2, 3]</code></td><td>並んだ値（5節）</td></tr><tr><td>オブジェクト</td><td><code>{ name: \"田中\", age: 20 }</code></td><td>名前付きの値のまとまり（5節）</td></tr><tr><td>なし</td><td><code>null / undefined</code></td><td>値がない。<code>undefined</code>は「まだ決まっていない」</td></tr></table>\n<a class=\"anchor\" id=\"文字列に値を埋め込むテンプレートリテラル\"></a><h3>文字列に値を埋め込む：テンプレートリテラル</h3>\n<p>バッククォート<code>`</code>で囲むと、<code>${ }</code>の中に、変数や式を書けます（Pythonのf文字列にあたる）。</p>\n<div data-tryit=\"t2\"></div>\n<div class=\"callout\"><b>const を基本にします。</b>あとで値を変える変数だけ、<code>let</code>にします。<code>var</code>は、古い書き方なので使いません。</div>",
  "subs": []
 },
 {
  "title": "関数",
  "label": "3. ",
  "html": "<a class=\"anchor\" id=\"3-関数\"></a><div class=\"callout\"><a href=\"../example/03_functions/index.html\">example/03_functions/index.html</a></div>\n<p><b>関数</b>は、処理にまとめて名前を付けたものです。<b>引数</b>（入力）を受け取り、<b>戻り値</b>（出力）を<code>return</code>で返します。</p>\n<pre class=\"snippet lang-javascript\">function add(a, b) {\n  return a + b;\n}\n\nconst add2 = (a, b) =&gt; a + b;   // アロー関数（短い書き方）\n\nconsole.log(add(2, 3));          // 5</pre>\n<div data-tryit=\"t3\"></div>\n<table><tr><th>書き方</th><th>使いどころ</th></tr><tr><td><code>function 名前(引数) { … }</code></td><td>普通の関数。名前を付けて、何度も呼ぶ</td></tr><tr><td><code>(引数) =&gt; 式</code></td><td>アロー関数。<b>短い関数を、渡すとき</b>に多用する（6節）</td></tr></table>\n<a class=\"anchor\" id=\"練習問題1関数を作る\"></a><h3>練習問題1：関数を作る</h3>\n<div class=\"callout\">問題：<a href=\"../question/01_function/index.html\">question/01_function/index.html</a> ｜ 解答：<a href=\"../question/answer/01_function/index.html\">question/answer/01_function/index.html</a></div>\n<details>\n<summary>問題の内容を開く</summary>\n<p><code>TODO</code>に、関数を書きます。Consoleに期待どおりの値が出れば合格です。</p><table><tr><th>#</th><th>やること</th><th>期待する出力</th></tr><tr><td>1</td><td><code>double(n)</code>：<code>n</code>を2倍にして返す</td><td><code>double(4)</code> → 8</td></tr><tr><td>2</td><td><code>greet(name)</code>：「こんにちは、○○さん」を返す（テンプレートリテラル）</td><td><code>greet(\"田中\")</code> → こんにちは、田中さん</td></tr></table>\n</details>",
  "subs": []
 },
 {
  "title": "条件分岐と繰り返し",
  "label": "4. ",
  "html": "<a class=\"anchor\" id=\"4-条件分岐と繰り返し\"></a><div class=\"callout\"><a href=\"../example/04_control/index.html\">example/04_control/index.html</a></div>\n<pre class=\"snippet lang-javascript\">const score = 75;\nif (score &gt;= 80) {\n  console.log(\"合格\");\n} else {\n  console.log(\"もう少し\");\n}\n\nfor (let i = 1; i &lt;= 3; i++) {\n  console.log(i + \"回目\");\n}</pre>\n<p>繰り返しの動きを、下の図で、1行ずつ確かめます。</p>\n<table><tr><th>書き方</th><th>意味</th></tr><tr><td><code>if (条件) { … } else { … }</code></td><td>条件が<code>true</code>なら前、そうでなければ後</td></tr><tr><td><code>=== / !==</code></td><td>等しい / 等しくない。<b>必ず3つの=で比べる</b>（<code>==</code>は使わない）</td></tr><tr><td><code>&amp;&amp; / || / !</code></td><td>かつ / または / ではない</td></tr><tr><td><code>for (let i = 0; i &lt; n; i++)</code></td><td>回数を決めた繰り返し</td></tr><tr><td><code>for (const x of 配列)</code></td><td>配列の要素を、1つずつ取り出す</td></tr></table>\n<div data-tryit=\"t4\"></div>",
  "subs": []
 },
 {
  "title": "配列とオブジェクト",
  "label": "5. ",
  "html": "<a class=\"anchor\" id=\"5-配列とオブジェクト\"></a><div class=\"callout\"><a href=\"../example/05_arrays/index.html\">example/05_arrays/index.html</a></div>\n<p>画面に出すデータは、<b>配列</b>（並んだ値）と<b>オブジェクト</b>（名前付きの値）の組み合わせで表します。これは、あとのDOMや、データの章で、毎回出てきます。</p>\n<pre class=\"snippet lang-javascript\">const fruits = [\"りんご\", \"みかん\"];      // 配列\nfruits.push(\"ぶどう\");                    // 末尾に追加\nconsole.log(fruits[0], fruits.length);    // りんご 3\n\nconst user = { name: \"田中\", age: 20 };   // オブジェクト\nconsole.log(user.name);                   // 田中</pre>\n<table><tr><th>操作</th><th>書き方</th></tr><tr><td>要素を取り出す（0から数える）</td><td><code>fruits[0]</code></td></tr><tr><td>要素の数</td><td><code>fruits.length</code></td></tr><tr><td>末尾に追加する</td><td><code>fruits.push(\"ぶどう\")</code></td></tr><tr><td>オブジェクトの値を読む・書く</td><td><code>user.name / user.age = 21</code></td></tr><tr><td>オブジェクトの配列</td><td><code>[{ title: \"A\" }, { title: \"B\" }]</code></td></tr></table>\n<div data-tryit=\"t5\"></div>\n<div class=\"callout\"><b>オブジェクトの配列</b>は、一覧表示のデータの基本形です（<a href=\"../../10_js_render/src/index.html\">10_js_render</a>）。</div>",
  "subs": []
 },
 {
  "title": "関数を渡す：コールバック",
  "label": "6. ",
  "html": "<a class=\"anchor\" id=\"6-関数を渡すコールバック\"></a><div class=\"callout\"><a href=\"../example/06_callbacks/index.html\">example/06_callbacks/index.html</a></div>\n<p>JavaScriptでは、<b>関数を、値として渡す</b>ことができます。渡された関数を、<b>コールバック関数</b>といいます。クリックされたとき・データが届いたときの処理を書く、基本の形です。</p>\n<pre class=\"snippet lang-javascript\">const nums = [1, 2, 3];\nnums.forEach((n) =&gt; {\n  console.log(n * 2);     // 各要素に対して、この関数が呼ばれる\n});</pre>\n<div data-tryit=\"t6\"></div>\n<table><tr><th>書き方</th><th>意味</th></tr><tr><td><code>配列.forEach((x) =&gt; { … })</code></td><td>各要素に、処理をする</td></tr><tr><td><code>配列.map((x) =&gt; 式)</code></td><td>各要素を変換した、新しい配列を作る</td></tr><tr><td><code>setTimeout(() =&gt; { … }, 1000)</code></td><td>1秒後に、この関数を呼ぶ</td></tr></table>\n<a class=\"anchor\" id=\"練習問題2配列を処理する\"></a><h3>練習問題2：配列を処理する</h3>\n<div class=\"callout\">問題：<a href=\"../question/02_array/index.html\">question/02_array/index.html</a> ｜ 解答：<a href=\"../question/answer/02_array/index.html\">question/answer/02_array/index.html</a></div>\n<details>\n<summary>問題の内容を開く</summary>\n<p><code>TODO</code>に書きます。Consoleに期待どおりの値が出れば合格です。</p><table><tr><th>#</th><th>やること</th><th>期待する出力</th></tr><tr><td>1</td><td><code>for...of</code>で、<code>fruits</code>の各要素を、1行ずつ出力する</td><td>りんご / みかん / ぶどう</td></tr><tr><td>2</td><td><code>map</code>で、<code>prices</code>の各値を1.1倍した配列を作って出力する</td><td>[110,220,330]（<code>Math.round</code>で整数に）</td></tr></table>\n</details>",
  "subs": []
 },
 {
  "title": "Pythonとの対応表",
  "label": "7. ",
  "html": "<a class=\"anchor\" id=\"7-pythonとの対応表\"></a><table><tr><th>やりたいこと</th><th>Python</th><th>JavaScript</th></tr><tr><td>出力</td><td><code>print(\"a\")</code></td><td><code>console.log(\"a\")</code></td></tr><tr><td>変数</td><td><code>x = 1</code></td><td><code>let x = 1; / const x = 1;</code></td></tr><tr><td>文字列に埋め込む</td><td><code>f\"{x}円\"</code></td><td><code>`${x}円`</code></td></tr><tr><td>関数</td><td><code>def f(a): return a</code></td><td><code>function f(a) { return a; }</code></td></tr><tr><td>条件分岐</td><td><code>if / elif / else</code></td><td><code>if / else if / else</code></td></tr><tr><td>繰り返し</td><td><code>for x in list:</code></td><td><code>for (const x of list) {}</code></td></tr><tr><td>リスト・辞書</td><td><code>[1, 2] / {'a': 1}</code></td><td><code>[1, 2] / { a: 1 }</code></td></tr><tr><td>かつ・または</td><td><code>and / or</code></td><td><code>&amp;&amp; / ||</code></td></tr><tr><td>ブロック</td><td>インデント</td><td>波かっこ <code>{ }</code></td></tr></table>\n<div class=\"callout\"><b>インデントに意味はありません。</b>見やすくするためにそろえますが、ブロックを決めるのは<code>{ }</code>です。</div>",
  "subs": []
 },
 {
  "title": "次のステップ",
  "label": "",
  "html": "<a class=\"anchor\" id=\"次のステップ\"></a><p>続きは <a href=\"../../06_js_dom_basics/src/index.html\">06_js_dom_basics</a> です。HTMLの要素を、JavaScriptで探して、書き換えます。</p>\n<p>この章で省いたこと（<code>switch</code>、<code>while</code>、分割代入、クラス、<code>this</code>など）は、必要になったときに、MDNなどで調べます。</p>",
  "subs": []
 }
];
