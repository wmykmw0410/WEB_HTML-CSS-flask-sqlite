/* この章のページの文章データ。このファイルを直接編集する */
const README_TITLE = "09 DOM操作：要素を作って、追加・削除する";
const README_NAV = "前の章：<a href=\"../../08_js_forms/src/index.html\">08_js_forms</a> ／ 次の章：<a href=\"../../10_js_render/src/index.html\">10_js_render</a>";
const README_LEAD = "<p>この章のゴールは、<b>JavaScriptで要素を新しく作って、画面に追加・削除する</b>ことです。ToDoリストのように、「項目を足す」「項目を消す」画面の、土台になります。</p><p>流れは、<b>① 要素を作る（<code>createElement</code>）→ ② 中身を入れる → ③ 木に加える（<code>append</code>）</b>です。</p>";
const README_SECTIONS = [
 {
  "title": "要素を作って、追加する",
  "label": "1. ",
  "html": "<a class=\"anchor\" id=\"1-要素を作って追加する\"></a><div class=\"callout\"><a href=\"../example/01_add/index.html\">example/01_add/index.html</a></div>\n<pre class=\"snippet lang-javascript\">const li = document.createElement(\"li\");   // ① 作る\nli.textContent = \"ぶどう\";                      // ② 中身を入れる\ndocument.querySelector(\"#list\").append(li);     // ③ 木に加える</pre>\n<table><tr><th>書き方</th><th>意味</th></tr><tr><td><code>document.createElement(\"li\")</code></td><td>新しい要素を作る（まだ画面には出ない）</td></tr><tr><td><code>親.append(子)</code></td><td>親の<b>最後に</b>、子を加える</td></tr><tr><td><code>親.prepend(子)</code></td><td>親の<b>最初に</b>、子を加える</td></tr></table>\n<p>下の図で、「作る → 入れる → 加える」の流れを、1行ずつ確かめます。</p>\n<div data-tryit=\"t1\"></div>\n<div class=\"callout\"><b>作っただけでは、画面に出ません。</b><code>append</code>で、木に加えてはじめて、表示されます。</div>",
  "subs": []
 },
 {
  "title": "要素を削除する・置き換える",
  "label": "2. ",
  "html": "<a class=\"anchor\" id=\"2-要素を削除する・置き換える\"></a><div class=\"callout\"><a href=\"../example/02_remove/index.html\">example/02_remove/index.html</a></div>\n<table><tr><th>書き方</th><th>意味</th></tr><tr><td><code>要素.remove()</code></td><td>その要素を、木から取り除く</td></tr><tr><td><code>要素.closest(\"li\")</code></td><td>自分から、親をさかのぼって、最初に見つかった<code>li</code>を返す（<b>押された項目を、丸ごと消すとき</b>）</td></tr><tr><td><code>要素.replaceWith(新しい要素)</code></td><td>別の要素に置き換える</td></tr></table>\n<div data-tryit=\"t2\"></div>\n<a class=\"anchor\" id=\"練習問題1項目を追加・削除する\"></a><h3>練習問題1：項目を追加・削除する</h3>\n<div class=\"callout\">問題：<a href=\"../question/01_todo/index.html\">question/01_todo/index.html</a> ｜ 解答：<a href=\"../question/answer/01_todo/index.html\">question/answer/01_todo/index.html</a></div>\n<details>\n<summary>問題の内容を開く</summary>\n<p>ToDoリストを作ります。<code>TODO</code>にJavaScriptを書きます。</p><table><tr><th>#</th><th>やること</th><th>確認したいこと</th></tr><tr><td>1</td><td>「追加」ボタンで、入力欄の文字を、リストの最後に<code>li</code>として追加する</td><td>項目が増える</td></tr><tr><td>2</td><td>追加したら、入力欄を空にする</td><td>入力欄が空になる</td></tr><tr><td>3</td><td>項目を押すと、その項目が消える</td><td>押した項目が、消える</td></tr></table>\n</details>",
  "subs": []
 },
 {
  "title": "まとめて扱う：イベントの委譲",
  "label": "3. ",
  "html": "<a class=\"anchor\" id=\"3-まとめて扱うイベントの委譲\"></a><div class=\"callout\"><a href=\"../example/03_delegation/index.html\">example/03_delegation/index.html</a></div>\n<p>あとから追加した項目には、<b>ハンドラが付いていません</b>。1つ1つに付ける代わりに、<b>親に1つだけ付けて</b>、<code>event.target</code>で「どの項目が押されたか」を調べます。これを、<b>イベントの委譲</b>といいます。</p>\n<pre class=\"snippet lang-javascript\">list.addEventListener(\"click\", (event) =&gt; {\n  const li = event.target.closest(\"li\");   // 押された項目\n  if (li) li.remove();\n});</pre>\n<div data-tryit=\"t3\"></div>\n<div class=\"callout\"><b>覚え方：</b>項目が増える画面では、<b>親にハンドラを付けて、<code>event.target</code>を調べる</b>、と覚えます。</div>",
  "subs": []
 },
 {
  "title": "次のステップ",
  "label": "",
  "html": "<a class=\"anchor\" id=\"次のステップ\"></a><p>続きは <a href=\"../../10_js_render/src/index.html\">10_js_render</a> です。配列のデータから、画面を作ります。</p>",
  "subs": []
 }
];
