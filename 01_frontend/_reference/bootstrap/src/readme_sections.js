/* この章のページの文章データ。このファイルを直接編集する */
const README_TITLE = "Bootstrap 参考資料（使用例と完成品）";
const README_NAV = "参考資料 ／ 本編：<a href=\"../../../04_css_tailwind/src/index.html\">04_css_tailwind</a>";
const README_LEAD = "<p>この教材は、CSSライブラリに<b>Tailwind CSS</b>を使います。この資料は、<b>Bootstrapで書くときの参考</b>として、同じ内容を、Bootstrapで書いた<b>使用例</b>と<b>完成品</b>をまとめたものです。</p><p>解説文や練習問題はありません。<b>コードを開いて、Tailwind版と見比べる</b>、という使い方をします。</p>";
const README_SECTIONS = [
 {
  "title": "Bootstrapとは",
  "label": "1. ",
  "html": "<a class=\"anchor\" id=\"1-bootstrapとは\"></a><p>Bootstrapは、ボタン・カード・タブ・モーダルなどの<b>完成した部品</b>を用意しているCSSライブラリです。<code>class</code>に決まった名前を書くと、見た目が整います。タブやモーダルのような<b>動きのある部品</b>も、<code>data-bs-</code>で始まる属性を書くだけで動きます。</p>\n<table><tr><th></th><th>Tailwind（本編）</th><th>Bootstrap（この資料）</th></tr><tr><td>考え方</td><td>小さなクラスを組み合わせて作る</td><td>完成した部品を使う</td></tr><tr><td>ボタン</td><td><code>rounded bg-blue-600 px-4 py-2 text-white</code></td><td><code>btn btn-primary</code></td></tr><tr><td>格子</td><td>親に<code>grid grid-cols-3</code></td><td><code>row</code>の中に<code>col-4</code>（子に書く）</td></tr><tr><td>動く部品（タブ・モーダルなど）</td><td>自分でJavaScriptを書く（<code>dialog</code>など）</td><td>属性を書くだけ（JavaScriptも使える）</td></tr></table>\n<div class=\"callout\">クラス名の細かい対応は、本編の<a href=\"../../../04_css_tailwind/src/index.html\">04_css_tailwind</a>の「参考：Bootstrapと比べると」にまとめてあります。</div>",
  "subs": []
 },
 {
  "title": "読み込み方",
  "label": "2. ",
  "html": "<a class=\"anchor\" id=\"2-読み込み方\"></a><p>HTMLに、CSSを1行足します。タブ・モーダルなど動きのある部品を使うときは、<code>&lt;body&gt;</code>の最後に、JavaScriptも1行足します。</p>\n<pre class=\"snippet lang-html\">&lt;link href=\"https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css\" rel=\"stylesheet\"&gt;\n…\n&lt;script src=\"https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js\"&gt;&lt;/script&gt;</pre>\n<table><tr><th>書くもの</th><th>役割</th><th>必要なとき</th></tr><tr><td><code>link（CSS）</code></td><td>見た目のクラスを使えるようにする</td><td>いつも</td></tr><tr><td><code>script（bootstrap.bundle.min.js）</code></td><td>タブ・モーダル・ドロップダウンなどを動かす</td><td>動く部品を使うとき</td></tr></table>",
  "subs": []
 },
 {
  "title": "使用例（example/）",
  "label": "3. ",
  "html": "<a class=\"anchor\" id=\"3-使用例example\"></a><p>1つのHTMLファイルで、1つの使い方を確かめられます。ブラウザで開くだけで動きます（インターネットにつながっていれば、CDNから読み込みます）。</p>\n<table><tr><th>例</th><th>内容</th><th>本編の対応する節</th></tr><tr><td><a href=\"../example/01_box_spacing/index.html\">example/01_box_spacing</a></td><td>余白のクラス（<code>p-3</code>・<code>mt-4</code>）</td><td>04_css_tailwind 1節</td></tr><tr><td><a href=\"../example/02_display/index.html\">example/02_display</a></td><td>表示と非表示（<code>d-none d-md-block</code>）</td><td>04_css_tailwind 2節</td></tr><tr><td><a href=\"../example/03_flex/index.html\">example/03_flex</a></td><td>Flexbox（<code>d-flex justify-content-between</code>）</td><td>04_css_tailwind 3節</td></tr><tr><td><a href=\"../example/04_grid/index.html\">example/04_grid</a></td><td>Grid・画面幅に合わせた列（<code>row</code>・<code>col-md-6</code>）</td><td>04_css_tailwind 4節</td></tr><tr><td><a href=\"../example/05_components/index.html\">example/05_components</a></td><td>ボタン・カード・アラート・フォーム・開閉パネル</td><td>04_css_tailwind 5節</td></tr><tr><td><a href=\"../example/06_render_cards/index.html\">example/06_render_cards</a></td><td>データからカードを作る（<code>map</code>と<code>card</code>）</td><td>10_js_render 2節</td></tr><tr><td><a href=\"../example/07_filter/index.html\">example/07_filter</a></td><td>ボタンでカードを絞り込む</td><td>10_js_render 3節</td></tr><tr><td><a href=\"../example/08_tabs/index.html\">example/08_tabs</a></td><td>タブ切り替え（<code>data-bs-toggle=\"tab\"</code>）</td><td>11_js_ui 1節</td></tr><tr><td><a href=\"../example/09_dropdown/index.html\">example/09_dropdown</a></td><td>ドロップダウン（<code>data-bs-toggle=\"dropdown\"</code>）</td><td>11_js_ui 2節</td></tr><tr><td><a href=\"../example/10_modal/index.html\">example/10_modal</a></td><td>モーダル（<code>data-bs-toggle=\"modal\"</code>）</td><td>11_js_ui 3節</td></tr></table>",
  "subs": []
 },
 {
  "title": "完成品（answer/・sample/）",
  "label": "4. ",
  "html": "<a class=\"anchor\" id=\"4-完成品answer・sample\"></a><table><tr><th>場所</th><th>内容</th><th>本編の対応</th></tr><tr><td><a href=\"../answer/01_card_list/index.html\">answer/01_card_list</a></td><td>作品のカード一覧ページ（ヘッダー・3列のカード）</td><td>04_css_tailwind 6節の制作課題</td></tr><tr><td><a href=\"../answer/02_portfolio_page/index.html\">answer/02_portfolio_page</a></td><td>カード一覧・絞り込み・お問い合わせフォームの入力チェックを備えた1ページ</td><td>13_homepage 5節の制作課題</td></tr><tr><td><a href=\"../sample/index.html\">sample/</a></td><td>ポートフォリオサイトの完成版（ホーム・プロフィール・制作実績・お問い合わせの4ページ）</td><td>13_homepage の完成版の作例</td></tr></table>\n<p><code>sample/</code>は、Bootstrapの部品を、次のように使っています。</p>\n<table><tr><th>機能</th><th>Bootstrapの部品</th></tr><tr><td>ヘッダー・ハンバーガーメニュー</td><td><code>navbar</code>・<code>data-bs-toggle=\"collapse\"</code></td></tr><tr><td>スライドショー</td><td><code>carousel</code>（スライドの中身だけ、JavaScriptで作る）</td></tr><tr><td>プロフィールのタブ</td><td><code>nav-tabs</code>・<code>data-bs-toggle=\"tab\"</code></td></tr><tr><td>技術名の説明</td><td><code>tooltip</code></td></tr><tr><td>制作実績の詳細</td><td><code>modal</code>（JavaScriptから開く）</td></tr><tr><td>入力チェックの表示</td><td><code>is-invalid</code>・<code>invalid-feedback</code></td></tr><tr><td>送信後の通知</td><td><code>toast</code></td></tr><tr><td>ダークテーマ</td><td><code>data-bs-theme=\"dark\"</code>（<code>html</code>に付けるだけ）</td></tr></table>",
  "subs": []
 },
 {
  "title": "完成サンプルの動かし方",
  "label": "5. ",
  "html": "<a class=\"anchor\" id=\"5-完成サンプルの動かし方\"></a><p><code>sample/</code>は、作品のデータ（<code>data/works.json</code>）を<code>fetch</code>で読み込みます。ファイルを直接開く方法（<code>file://</code>）では、読み込みが止められるので、<b>ローカルサーバー</b>で開きます。</p>\n<pre class=\"snippet lang-bash\">cd 01_frontend/_reference/bootstrap/sample\npython3 -m http.server 8000\n# ブラウザで http://localhost:8000/ を開く</pre>\n<p>止めるときは、ターミナルで<code>Ctrl + C</code>を押します。<code>example/</code>と<code>answer/</code>は、ローカルサーバーなしで、そのまま開けます。</p>",
  "subs": []
 },
 {
  "title": "調べ方",
  "label": "",
  "html": "<a class=\"anchor\" id=\"調べ方\"></a><p>クラス名は暗記しません。Bootstrap公式の<b>ドキュメント</b>（<a href=\"https://getbootstrap.jp/docs/5.3/\" target=\"_blank\">getbootstrap.jp</a>）の例をコピーして、<b>文章と色だけを直す</b>、という使い方が基本です。</p>",
  "subs": []
 }
];
