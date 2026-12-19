/* この章のページの文章データ。このファイルを直接編集する */
const README_TITLE = "06 DOMの基礎：探して、書き換える";
const README_NAV = "前の章：<a href=\"../../05_js_basics/src/index.html\">05_js_basics</a> ／ 次の章：<a href=\"../../07_js_events/src/index.html\">07_js_events</a>";
const README_LEAD = "<p>この章のゴールは、<b>HTMLの要素をJavaScriptで探して、書き換える</b>ことです。流れは、いつも同じ2ステップです。</p><p><b>① 木から要素を探す</b>（<code>querySelector</code>）→ <b>② その要素を書き換える</b>（<code>textContent</code>・<code>classList</code>など）</p><p>各節の<b>書き換えて、実行してみよう</b>は、コードを書き換えて「▶ 実行」を押すと、<b>その場で画面が変わります</b>。";
const README_SECTIONS = [
 {
  "title": "探して、書き換える",
  "label": "1. ",
  "html": "<a class=\"anchor\" id=\"1-探して書き換える\"></a><div class=\"callout\"><a href=\"../example/01_basics/index.html\">example/01_basics/index.html</a></div>\n<p>ブラウザは、HTMLを<b>木（DOM：Document Object Model）</b>として持っています。JavaScriptは、この木から要素を探して、中身を書き換えられます。</p>\n<pre class=\"snippet lang-html\">&lt;h1 id=\"title\"&gt;もとの見出し&lt;/h1&gt;\n&lt;p class=\"lead\"&gt;もとの文章です。&lt;/p&gt;</pre>\n<pre class=\"snippet lang-javascript\">const title = document.querySelector(\"#title\");   // ① 探す\ntitle.textContent = \"新しい見出し\";                // ② 書き換える</pre>\n<p>下で、コードを書き換えて「▶ 実行」を押すと、上のHTMLの画面が変わります。</p>\n<div data-tryit=\"t1\"></div>\n<table><tr><th>書き方</th><th>意味</th></tr><tr><td><code>document.querySelector(\"セレクタ\")</code></td><td>CSSと<b>同じ書き方</b>で、最初に見つかった要素を1つ返す。<b>idは<code>#</code>、classは<code>.</code></b>（<a href=\"../../03_css_basics/src/index.html\">03_css_basics</a>）</td></tr><tr><td><code>要素.textContent</code></td><td>要素の<b>文字</b>を、読む・書き換える</td></tr></table>\n<div class=\"callout\"><b>探す名前は、HTML側で付けておきます。</b>JavaScriptから探すために、<code>id</code>や<code>class</code>を付けるのは、よくある使い方です。</div>",
  "subs": []
 },
 {
  "title": "要素を探す方法",
  "label": "2. ",
  "html": "<a class=\"anchor\" id=\"2-要素を探す方法\"></a><div class=\"callout\"><a href=\"../example/02_select/index.html\">example/02_select/index.html</a></div>\n<table><tr><th>書き方</th><th>返すもの</th><th>使いどころ</th></tr><tr><td><code>querySelector(\".item\")</code></td><td>最初の1つ（無ければ<code>null</code>）</td><td><b>基本はこれ</b></td></tr><tr><td><code>querySelectorAll(\".item\")</code></td><td>見つかったすべて（並んだもの）</td><td>複数を、まとめて変える</td></tr><tr><td><code>getElementById(\"title\")</code></td><td>idが一致する1つ</td><td>idで探すとき（<code>#</code>は付けない）</td></tr></table>\n<div data-tryit=\"t2\"></div>\n<div class=\"callout\"><b>見つからないと、<code>null</code>になります。</b>その<code>null</code>に<code>.textContent</code>などを使うと、エラーになります（5節）。</div>\n<a class=\"anchor\" id=\"練習問題1探して書き換える\"></a><h3>練習問題1：探して、書き換える</h3>\n<div class=\"callout\">問題：<a href=\"../question/01_text/index.html\">question/01_text/index.html</a> ｜ 解答：<a href=\"../question/answer/01_text/index.html\">question/answer/01_text/index.html</a></div>\n<details>\n<summary>問題の内容を開く</summary>\n<p><code>TODO</code>に、JavaScriptを書きます。HTMLは変更しません。</p><table><tr><th>#</th><th>やること</th><th>確認したいこと</th></tr><tr><td>1</td><td><code>#title</code>の文字を「こんにちは」にする</td><td>見出しが変わる</td></tr><tr><td>2</td><td><code>.lead</code>の文字を「JSで書き換えました」にする</td><td>文章が変わる</td></tr><tr><td>3</td><td><code>.item</code>（3つ）の文字の最後に「 ✔」を足す（<code>querySelectorAll</code>と<code>forEach</code>）</td><td>3つとも、末尾に✔が付く</td></tr></table>\n</details>",
  "subs": []
 },
 {
  "title": "classで見た目を切り替える",
  "label": "3. ",
  "html": "<a class=\"anchor\" id=\"3-classで見た目を切り替える\"></a><div class=\"callout\"><a href=\"../example/03_class/index.html\">example/03_class/index.html</a></div>\n<p>見た目を変えるときは、<b>CSSの値を直接書き換えず、<code>class</code>を付け外し</b>します（<a href=\"../../03_css_basics/src/index.html\">03_css_basics</a>の「状態をclassで表す」）。CSS側に、状態ごとの見た目を用意しておきます。</p>\n<table><tr><th>書き方</th><th>意味</th></tr><tr><td><code>要素.classList.add(\"x\")</code></td><td>classを付ける</td></tr><tr><td><code>要素.classList.remove(\"x\")</code></td><td>classを外す</td></tr><tr><td><code>要素.classList.toggle(\"x\")</code></td><td>付いていれば外し、無ければ付ける</td></tr><tr><td><code>要素.classList.contains(\"x\")</code></td><td>付いているか（<code>true</code> / <code>false</code>）</td></tr></table>\n<div data-tryit=\"t3\"></div>\n<a class=\"anchor\" id=\"練習問題2classを付け外しする\"></a><h3>練習問題2：classを付け外しする</h3>\n<div class=\"callout\">問題：<a href=\"../question/02_class/index.html\">question/02_class/index.html</a> ｜ 解答：<a href=\"../question/answer/02_class/index.html\">question/answer/02_class/index.html</a></div>\n<details>\n<summary>問題の内容を開く</summary>\n<p><code>TODO</code>に、JavaScriptを書きます。</p><table><tr><th>#</th><th>やること</th><th>確認したいこと</th></tr><tr><td>1</td><td><code>#first</code>に、<code>active</code>を付ける</td><td>1つ目の箱が目立つ</td></tr><tr><td>2</td><td><code>#second</code>から、<code>hidden</code>を外す</td><td>2つ目の箱が現れる</td></tr><tr><td>3</td><td><code>#third</code>に<code>active</code>が付いているかを、Consoleに出力する</td><td><code>false</code>と出る</td></tr></table>\n</details>",
  "subs": []
 },
 {
  "title": "文字と属性を書き換える",
  "label": "4. ",
  "html": "<a class=\"anchor\" id=\"4-文字と属性を書き換える\"></a><div class=\"callout\"><a href=\"../example/04_attributes/index.html\">example/04_attributes/index.html</a></div>\n<table><tr><th>やりたいこと</th><th>書き方</th><th>メモ</th></tr><tr><td>文字を書き換える</td><td><code>el.textContent = \"…\"</code></td><td><b>基本はこれ</b>。入れた文字は、そのまま表示される</td></tr><tr><td>HTMLごと書き換える</td><td><code>el.innerHTML = \"&lt;b&gt;…&lt;/b&gt;\"</code></td><td>タグが効く。<b>ユーザーが入力した文字には、使わない</b>（10章）</td></tr><tr><td>画像・リンクを変える</td><td><code>img.src = \"…\" / a.href = \"…\"</code></td><td>属性名と同じ名前で書ける</td></tr><tr><td>属性を読み書きする</td><td><code>el.getAttribute(\"alt\") / el.setAttribute(\"alt\", \"…\")</code></td><td>上で書けない属性にも使える</td></tr></table>\n<div data-tryit=\"t4\"></div>",
  "subs": []
 },
 {
  "title": "動かないときの調べ方",
  "label": "5. ",
  "html": "<a class=\"anchor\" id=\"5-動かないときの調べ方\"></a><p>JavaScriptが動かないときは、<b>Console</b>（F12）を開きます。エラーの種類で、原因が分かります。</p>\n<table><tr><th>Consoleのメッセージ</th><th>よくある原因</th><th>直し方</th></tr><tr><td><code>Cannot set properties of null</code></td><td>要素が見つからず<code>null</code>になった</td><td>セレクタの綴り・<code>#</code>と<code>.</code>の付け忘れを確かめる</td></tr><tr><td><code>x is not defined</code></td><td>変数名の綴り間違い、または宣言前に使った</td><td>綴りを確かめる</td></tr><tr><td>何も起きない・エラーも出ない</td><td><code>&lt;script&gt;</code>が、HTMLの要素より<b>前</b>にあり、要素がまだ無い</td><td><code>&lt;script&gt;</code>を<code>&lt;/body&gt;</code>の直前に移す</td></tr></table>\n<div data-tryit=\"t5\"></div>\n<div class=\"callout\"><b>調べるときの基本：</b>①Consoleのエラーを読む ②<code>console.log(要素)</code>で、<code>null</code>でないかを確かめる、の順です。</div>",
  "subs": []
 },
 {
  "title": "次のステップ",
  "label": "",
  "html": "<a class=\"anchor\" id=\"次のステップ\"></a><p>続きは <a href=\"../../07_js_events/src/index.html\">07_js_events</a> です。クリックや入力に反応して、これらの書き換えを動かします。</p>",
  "subs": []
 }
];
