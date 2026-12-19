/* この章のページの文章データ。このファイルを直接編集する */
const README_TITLE = "08 フォーム：送信を止めて、入力をチェックする";
const README_NAV = "前の章：<a href=\"../../07_js_events/src/index.html\">07_js_events</a> ／ 次の章：<a href=\"../../09_js_dom/src/index.html\">09_js_dom</a>";
const README_LEAD = "<p>この章のゴールは、<b>フォームの値をJavaScriptで読み、入力をチェックする</b>ことです。<a href=\"../../02_html_form/src/index.html\">02_html_form</a>で書いたフォームに、動きを付けます。</p><p>フォームは、そのまま送信すると、ページが切り替わります。JavaScriptで<b>送信を止めて</b>、入力を確かめてから、画面に結果を出します。</p>";
const README_SECTIONS = [
 {
  "title": "フォームの値を読む",
  "label": "1. ",
  "html": "<a class=\"anchor\" id=\"1-フォームの値を読む\"></a><div class=\"callout\"><a href=\"../example/01_values/index.html\">example/01_values/index.html</a></div>\n<table><tr><th>入力欄</th><th>読み方</th><th>メモ</th></tr><tr><td>text・email・textarea・select</td><td><code>input.value</code></td><td>文字列。前後の空白は、<code>.trim()</code>で取る</td></tr><tr><td>checkbox</td><td><code>input.checked</code></td><td><code>true</code> / <code>false</code></td></tr><tr><td>radio</td><td><code>form.querySelector(\"input[name=size]:checked\").value</code></td><td>選ばれているものの<code>value</code></td></tr><tr><td>フォーム全体</td><td><code>new FormData(form)</code></td><td><code>name</code>を付けた入力欄の値を、まとめて取り出す。<code>formData.get(\"name\")</code></td></tr></table>\n<div data-tryit=\"t1\"></div>\n<div class=\"callout\"><b>name</b>を付けた入力欄だけが、<code>FormData</code>に入ります（<a href=\"../../02_html_form/src/index.html\">02_html_form</a>）。</div>",
  "subs": []
 },
 {
  "title": "送信を止める",
  "label": "2. ",
  "html": "<a class=\"anchor\" id=\"2-送信を止める\"></a><div class=\"callout\"><a href=\"../example/02_submit/index.html\">example/02_submit/index.html</a></div>\n<p>フォームは、「送信」ボタンを押すと、ブラウザがページを切り替えます。<code>submit</code>イベントで、<code>event.preventDefault()</code>を呼ぶと、<b>この動きを止められます</b>。</p>\n<pre class=\"snippet lang-javascript\">const form = document.querySelector(\"#f\");\nform.addEventListener(\"submit\", (event) =&gt; {\n  event.preventDefault();      // ページの切り替えを止める\n  const name = form.name.value;\n  console.log(name);\n});</pre>\n<table><tr><th>書き方</th><th>意味</th></tr><tr><td><code>form.addEventListener(\"submit\", …)</code></td><td>送信されたときに動く（ボタンの<code>click</code>ではなく、<b>formの<code>submit</code></b>）</td></tr><tr><td><code>event.preventDefault()</code></td><td>ブラウザの、標準の動き（ページの切り替え）を止める</td></tr></table>\n<div data-tryit=\"t2\"></div>\n<a class=\"anchor\" id=\"練習問題1送信を止めて結果を表示する\"></a><h3>練習問題1：送信を止めて、結果を表示する</h3>\n<div class=\"callout\">問題：<a href=\"../question/01_submit/index.html\">question/01_submit/index.html</a> ｜ 解答：<a href=\"../question/answer/01_submit/index.html\">question/answer/01_submit/index.html</a></div>\n<details>\n<summary>問題の内容を開く</summary>\n<p><code>TODO</code>に書きます。</p><table><tr><th>#</th><th>やること</th><th>確認したいこと</th></tr><tr><td>1</td><td>送信されたら、ページが切り替わらないようにする</td><td>送信しても、ページが変わらない</td></tr><tr><td>2</td><td>入力された名前を読み、<code>#result</code>に「こんにちは、○○さん」と表示する</td><td>結果が、画面に出る</td></tr></table>\n</details>",
  "subs": []
 },
 {
  "title": "入力をチェックする",
  "label": "3. ",
  "html": "<a class=\"anchor\" id=\"3-入力をチェックする\"></a><div class=\"callout\"><a href=\"../example/03_validation/index.html\">example/03_validation/index.html</a></div>\n<p>送信されたら、値を確かめて、<b>問題があれば、エラーを表示</b>します。問題がなければ、結果を表示します。</p>\n<pre class=\"snippet lang-javascript\">if (name.trim() === \"\") {\n  error.textContent = \"お名前を入力してください\";\n  return;               // ここで、処理を終える\n}\nerror.textContent = \"\";   // エラーを消す</pre>\n<table><tr><th>チェック</th><th>書き方</th></tr><tr><td>空でないか</td><td><code>value.trim() === \"\"</code></td></tr><tr><td>文字数</td><td><code>value.length &lt; 10</code></td></tr><tr><td>数字か</td><td><code>Number.isNaN(Number(value))</code></td></tr><tr><td>メールらしい形か</td><td><code>value.includes(\"@\")</code></td></tr></table>\n<div data-tryit=\"t3\"></div>\n<div class=\"callout\"><b>ブラウザの検証属性</b>（<code>required</code>など）と、JavaScriptの検証は、<b>両方使います</b>。JavaScriptなら、エラーの文言や見た目を、自由に決められます。</div>\n<a class=\"anchor\" id=\"練習問題2入力チェックを付ける\"></a><h3>練習問題2：入力チェックを付ける</h3>\n<div class=\"callout\">問題：<a href=\"../question/02_validation/index.html\">question/02_validation/index.html</a> ｜ 解答：<a href=\"../question/answer/02_validation/index.html\">question/answer/02_validation/index.html</a></div>\n<details>\n<summary>問題の内容を開く</summary>\n<p><code>TODO</code>に書きます。</p><table><tr><th>#</th><th>やること</th><th>確認したいこと</th></tr><tr><td>1</td><td>名前が空なら、<code>#error</code>に「お名前を入力してください」を表示して、終える</td><td>空で送信すると、エラーが出る</td></tr><tr><td>2</td><td>メッセージが10文字未満なら、「メッセージは10文字以上で入力してください」を表示して、終える</td><td>短いとエラーが出る</td></tr><tr><td>3</td><td>問題がなければ、エラーを消して、<code>#result</code>に「送信しました」と表示する</td><td>正しく入力すると、結果が出る</td></tr></table>\n</details>",
  "subs": []
 },
 {
  "title": "次のステップ",
  "label": "",
  "html": "<a class=\"anchor\" id=\"次のステップ\"></a><p>続きは <a href=\"../../09_js_dom/src/index.html\">09_js_dom</a> です。要素を、JavaScriptで作って、追加・削除します。</p>",
  "subs": []
 }
];
