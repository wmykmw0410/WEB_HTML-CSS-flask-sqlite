/* この章のページの文章データ。このファイルを直接編集する */
const README_TITLE = "07 イベント：クリックや入力に反応する";
const README_NAV = "前の章：<a href=\"../../06_js_dom_basics/src/index.html\">06_js_dom_basics</a> ／ 次の章：<a href=\"../../08_js_forms/src/index.html\">08_js_forms</a>";
const README_LEAD = "<p>この章のゴールは、<b>クリックや入力などの操作に反応して、画面を書き換える</b>ことです。<b>イベント</b>は、「クリックされた」「文字が入力された」のような、ブラウザで起きる出来事のことです。</p><p>前の章の「探して書き換える」に、<b>「いつ動かすか」</b>が加わります。<b>① 探す → ② 出来事を待つ（イベントを登録）→ ③ 書き換える</b>の3ステップです。</p><p>各節の<b>書き換えて、実行してみよう</b>で、実際に押したり、入力したりして、動きを確かめます。</p>";
const README_SECTIONS = [
 {
  "title": "クリックで動く",
  "label": "1. ",
  "html": "<a class=\"anchor\" id=\"1-クリックで動く\"></a><div class=\"callout\"><a href=\"../example/01_click/index.html\">example/01_click/index.html</a></div>\n<pre class=\"snippet lang-javascript\">const button = document.querySelector(\"#btn\");\nbutton.addEventListener(\"click\", () =&gt; {\n  console.log(\"押されました\");\n});</pre>\n<p>下の図で、色のついた部分を、クリックしてみてください。</p>\n<table><tr><th>部分</th><th>役割</th></tr><tr><td><code>addEventListener(\"click\", 関数)</code></td><td>「<b>この出来事が起きたら、この関数を呼ぶ</b>」と登録する</td></tr><tr><td>第1引数 <code>\"click\"</code></td><td><b>イベントの種類</b>（何を待つか）</td></tr><tr><td>第2引数 の関数</td><td><b>ハンドラ</b>。出来事が起きたときに、動く処理（<a href=\"../../05_js_basics/src/index.html\">05_js_basics</a>のコールバック関数）</td></tr></table>\n<div data-tryit=\"t1\"></div>\n<div class=\"callout\"><b>登録しただけでは、何も起きません。</b>ボタンを押したときに、はじめて関数が動きます。</div>\n<a class=\"anchor\" id=\"練習問題1クリックされた回数を数える\"></a><h3>練習問題1：クリックされた回数を数える</h3>\n<div class=\"callout\">問題：<a href=\"../question/01_counter/index.html\">question/01_counter/index.html</a> ｜ 解答：<a href=\"../question/answer/01_counter/index.html\">question/answer/01_counter/index.html</a></div>\n<details>\n<summary>問題の内容を開く</summary>\n<p><code>TODO</code>に、JavaScriptを書きます。</p><table><tr><th>#</th><th>やること</th><th>確認したいこと</th></tr><tr><td>1</td><td><code>#btn</code>がクリックされたら、<code>count</code>を1増やす</td><td>押すたびに、増える</td></tr><tr><td>2</td><td><code>#count</code>の文字を、<code>count</code>にする</td><td>画面の数字が、1・2・3…と変わる</td></tr></table>\n</details>",
  "subs": []
 },
 {
  "title": "入力に反応する",
  "label": "2. ",
  "html": "<a class=\"anchor\" id=\"2-入力に反応する\"></a><div class=\"callout\"><a href=\"../example/02_input/index.html\">example/02_input/index.html</a></div>\n<p>入力欄に文字が入力されるたびに、<code>input</code>イベントが起きます。入力欄の<b>いまの値</b>は、<code>.value</code>で読めます。</p>\n<table><tr><th>書き方</th><th>意味</th></tr><tr><td><code>input.addEventListener(\"input\", …)</code></td><td>入力されるたびに動く</td></tr><tr><td><code>input.value</code></td><td>入力欄の、いまの文字（<b>textContentではなくvalue</b>）</td></tr><tr><td><code>input.value.length</code></td><td>文字数</td></tr></table>\n<div data-tryit=\"t2\"></div>\n<div class=\"callout\"><b>入力欄は、<code>.value</code>で読み書きします。</b><code>checkbox</code>は<code>.checked</code>（<code>true</code> / <code>false</code>）です。</div>\n<a class=\"anchor\" id=\"練習問題2文字数カウンター\"></a><h3>練習問題2：文字数カウンター</h3>\n<div class=\"callout\">問題：<a href=\"../question/02_counter_input/index.html\">question/02_counter_input/index.html</a> ｜ 解答：<a href=\"../question/answer/02_counter_input/index.html\">question/answer/02_counter_input/index.html</a></div>\n<details>\n<summary>問題の内容を開く</summary>\n<p><code>TODO</code>に、JavaScriptを書きます。</p><table><tr><th>#</th><th>やること</th><th>確認したいこと</th></tr><tr><td>1</td><td><code>#memo</code>に入力されるたびに動くようにする（<code>input</code>イベント）</td><td>入力するたびに、動く</td></tr><tr><td>2</td><td><code>#len</code>の文字を、入力された文字数にする</td><td>「3文字」のように表示される</td></tr><tr><td>3</td><td>50文字を超えたら、<code>#len</code>に<code>warn</code>というclassを付ける（超えなければ外す）</td><td>文字が赤くなる</td></tr></table>\n</details>",
  "subs": []
 },
 {
  "title": "いろいろなイベント",
  "label": "3. ",
  "html": "<a class=\"anchor\" id=\"3-いろいろなイベント\"></a><div class=\"callout\"><a href=\"../example/03_events/index.html\">example/03_events/index.html</a></div>\n<table><tr><th>イベント</th><th>いつ起きる？</th><th>よく使う場面</th></tr><tr><td><code>click</code></td><td>クリックされたとき</td><td>ボタン・カード</td></tr><tr><td><code>input</code></td><td>入力されるたび</td><td>検索・文字数カウンター</td></tr><tr><td><code>change</code></td><td>選択・確定されたとき</td><td><code>select</code>・<code>checkbox</code></td></tr><tr><td><code>keydown</code></td><td>キーが押されたとき</td><td>Enterで確定</td></tr><tr><td><code>mouseover / mouseout</code></td><td>マウスが乗った・離れたとき</td><td>ホバーの表示</td></tr></table>\n<a class=\"anchor\" id=\"イベントの情報引数-event\"></a><h3>イベントの情報：引数 event</h3>\n<p>ハンドラ関数は、<b>引数</b>で、イベントの情報（<code>event</code>）を受け取れます。</p>\n<table><tr><th>書き方</th><th>意味</th></tr><tr><td><code>event.target</code></td><td><b>実際に操作された要素</b></td></tr><tr><td><code>event.key</code></td><td>押されたキー（<code>keydown</code>のとき）</td></tr></table>\n<div data-tryit=\"t3\"></div>",
  "subs": []
 },
 {
  "title": "次のステップ",
  "label": "",
  "html": "<a class=\"anchor\" id=\"次のステップ\"></a><p>続きは <a href=\"../../08_js_forms/src/index.html\">08_js_forms</a> です。フォームの送信を扱い、入力をチェックします。</p>\n<p>この章で省いたこと（<code>removeEventListener</code>、<code>event.preventDefault()</code>以外のイベントの制御、バブリングの詳細など）は、必要になったときに、MDNなどで調べます。<code>preventDefault</code>は、次の章で扱います。</p>",
  "subs": []
 }
];
