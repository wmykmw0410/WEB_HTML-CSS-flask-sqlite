/* この章のページの文章データ。このファイルを直接編集する */
const README_TITLE = "CSSだけで作る参考資料（使用例と完成品）";
const README_NAV = "参考資料 ／ 本編：<a href=\"../../../04_css_tailwind/src/index.html\">04_css_tailwind</a>";
const README_LEAD = "<p>この教材は、CSSライブラリに<b>Tailwind CSS</b>を使います。この資料は、<b>ライブラリを使わず、CSSを自分で書いて作る</b>場合の参考として、同じ内容の<b>使用例</b>と<b>完成品</b>をまとめたものです。</p><p>解説文や練習問題はありません。<b>コードを開いて、Tailwind版と見比べる</b>、という使い方をします。</p>";
const README_SECTIONS = [
 {
  "title": "CSSだけで作る、とは",
  "label": "1. ",
  "html": "<a class=\"anchor\" id=\"1-cssだけで作るとは\"></a><p>CSSライブラリを使わず、<b>自分で<code>style.css</code>を書いて</b>作る方法です。クラス名も、見た目の決め方も、全部自分で決めます。</p>\n<table><tr><th></th><th>Tailwind（本編）</th><th>CSSだけ（この資料）</th></tr><tr><td>考え方</td><td>小さなクラスをHTMLに並べる</td><td>HTMLには意味のあるクラス名、見た目はCSSファイルに書く</td></tr><tr><td>ボタン</td><td><code>rounded bg-blue-600 px-4 py-2 text-white</code></td><td><code>.btn</code>を作り、CSSに<code>padding</code>や<code>background</code>を書く</td></tr><tr><td>ダークテーマ・色の統一</td><td><code>dark:</code>の接頭辞</td><td>CSS変数（<code>--color-primary</code>）と<code>[data-theme=dark]</code></td></tr><tr><td>動く部品（モーダルなど）</td><td>自分でJavaScriptを書く</td><td>同じ（<code>&lt;dialog&gt;</code>・<code>popover</code>など標準の機能を使う）</td></tr></table>\n<div class=\"callout\">本編の<a href=\"../../../04_css_tailwind/src/index.html\">04_css_tailwind</a>の考え方（余白・Flex・Grid）は、CSSの<code>padding</code>・<code>display: flex</code>・<code>display: grid</code>と同じです。Tailwindのクラスは、それを短く書いたものです。</div>",
  "subs": []
 },
 {
  "title": "読み込み方",
  "label": "2. ",
  "html": "<a class=\"anchor\" id=\"2-読み込み方\"></a><p>ライブラリの読み込みはありません。自分のCSSファイルを、<code>&lt;head&gt;</code>で読み込むだけです。</p>\n<pre class=\"snippet lang-html\">&lt;link rel=\"stylesheet\" href=\"css/style.css\"&gt;\n…\n&lt;script src=\"js/common.js\" defer&gt;&lt;/script&gt;</pre>",
  "subs": []
 },
 {
  "title": "使用例（example/）",
  "label": "3. ",
  "html": "<a class=\"anchor\" id=\"3-使用例example\"></a><p>1つのHTMLファイルで、1つの使い方を確かめられます。ブラウザで開くだけで動きます。<code>&lt;style&gt;</code>の中に、CSSが書いてあります。</p>\n<table><tr><th>例</th><th>内容</th><th>本編の対応する節</th></tr><tr><td><a href=\"../example/01_box_model/index.html\">example/01_box_model</a></td><td>ボックスモデルと<code>display</code></td><td>04_css_tailwind 1〜2節</td></tr><tr><td><a href=\"../example/02_flexbox/index.html\">example/02_flexbox</a></td><td>Flexbox（<code>display: flex</code>）</td><td>04_css_tailwind 3節</td></tr><tr><td><a href=\"../example/03_grid/index.html\">example/03_grid</a></td><td>Grid（<code>display: grid</code>）</td><td>04_css_tailwind 4節</td></tr><tr><td><a href=\"../example/04_responsive/index.html\">example/04_responsive</a></td><td>レスポンシブ対応（<code>@media</code>）</td><td>04_css_tailwind 2・4節</td></tr><tr><td><a href=\"../example/05_variables/index.html\">example/05_variables</a></td><td>CSS変数（<code>--color-primary</code>）</td><td>04_css_tailwind 5節</td></tr><tr><td><a href=\"../example/06_render_cards/index.html\">example/06_render_cards</a></td><td>データからカードを作る（<code>map</code>）</td><td>10_js_render 2節</td></tr><tr><td><a href=\"../example/07_filter/index.html\">example/07_filter</a></td><td>ボタンでカードを絞り込む</td><td>10_js_render 3節</td></tr><tr><td><a href=\"../example/08_tabs/index.html\">example/08_tabs</a></td><td>タブ切り替え</td><td>11_js_ui 1節</td></tr><tr><td><a href=\"../example/09_dropdown/index.html\">example/09_dropdown</a></td><td>ポップアップ（<code>popover</code>属性）</td><td>11_js_ui 2節</td></tr><tr><td><a href=\"../example/10_modal/index.html\">example/10_modal</a></td><td>モーダル（<code>&lt;dialog&gt;</code>）</td><td>11_js_ui 3節</td></tr></table>",
  "subs": []
 },
 {
  "title": "完成品（answer/・sample/）",
  "label": "4. ",
  "html": "<a class=\"anchor\" id=\"4-完成品answersample\"></a><table><tr><th>場所</th><th>内容</th><th>本編の対応</th></tr><tr><td><a href=\"../answer/01_layout_pages/index.html\">answer/01_layout_pages</a></td><td>4ページ（ホーム・プロフィール・制作実績・お問い合わせ）のレイアウトと、<code>css/style.css</code></td><td>04_css_tailwind 6節の制作課題</td></tr><tr><td><a href=\"../answer/02_portfolio_pages/index.html\">answer/02_portfolio_pages</a></td><td>上に、JavaScript（絞り込み・入力チェック）とデータ（<code>data/works.json</code>）を足したもの</td><td>13_homepage の制作課題</td></tr><tr><td><a href=\"../sample/index.html\">sample/</a></td><td>ポートフォリオサイトの完成版（スライドショー・タブ・ダークテーマ・モーダル・入力チェック）</td><td>13_homepage の完成版の作例</td></tr></table>\n<p><code>sample/</code>は、次の仕組みを、CSSとJavaScriptだけで作っています。</p>\n<table><tr><th>機能</th><th>使っているもの</th></tr><tr><td>色・余白の統一</td><td>CSS変数（<code>:root</code>の<code>--color-*</code>）</td></tr><tr><td>ダークテーマ</td><td><code>[data-theme=dark]</code>で変数を差し替え、選んだ値を<code>localStorage</code>に保存</td></tr><tr><td>スマホ対応</td><td><code>@media</code></td></tr><tr><td>制作実績の詳細</td><td><code>&lt;dialog&gt;</code>（JavaScriptから開く）</td></tr></table>",
  "subs": []
 },
 {
  "title": "完成サンプルの動かし方",
  "label": "5. ",
  "html": "<a class=\"anchor\" id=\"5-完成サンプルの動かし方\"></a><p><code>sample/</code>と<code>answer/02_portfolio_pages/</code>は、作品のデータ（<code>data/works.json</code>）を<code>fetch</code>で読み込みます。ファイルを直接開く方法（<code>file://</code>）では、読み込みが止められるので、<b>ローカルサーバー</b>で開きます。</p>\n<pre class=\"snippet lang-bash\">cd 01_frontend/_reference/css/sample\npython3 -m http.server 8000\n# ブラウザで http://localhost:8000/ を開く</pre>\n<p>止めるときは、ターミナルで<code>Ctrl + C</code>を押します。<code>example/</code>と<code>answer/01_layout_pages/</code>は、ローカルサーバーなしで、そのまま開けます。</p>",
  "subs": []
 },
 {
  "title": "調べ方",
  "label": "",
  "html": "<a class=\"anchor\" id=\"調べ方\"></a><p>プロパティ名は暗記しません。<a href=\"https://developer.mozilla.org/ja/docs/Web/CSS\" target=\"_blank\">MDN</a>の<b>CSSリファレンス</b>で、調べます。</p>",
  "subs": []
 }
];
