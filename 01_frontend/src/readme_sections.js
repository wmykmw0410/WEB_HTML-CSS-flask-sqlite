/* この章のページの文章データ。以前は README.md から自動生成していたが、README.md は削除したので、このファイルを直接編集する（_shared/build_chapter_page.py の注意を参照） */
const README_TITLE = "フロントエンド編";
const README_NAV = "";
const README_LEAD = "<p>ブラウザの中で動く<b>HTML</b>（構造）・<b>CSS</b>（見た目）・<b>JavaScript</b>（動き）を学びます。Python・Flaskはまだ使いません。</p>";
const README_SECTIONS = [
 {
  "title": "ゴール",
  "label": "",
  "html": "<a class=\"anchor\" id=\"ゴール\"></a><p><b>自分を紹介するオリジナルHPの完成</b>がフロントエンド編のゴールです。自己紹介ページ（02）・カード一覧（04）・完成版（13）を、各章の「制作課題」で少しずつ作り、13_homepage で仕上げます（補足として公開方法も紹介）。作る場所は<a href=\"../00_my_homepage/src/index.html\">00_my_homepage/</a>です。</p>\n<p>ここで学ぶHTML・CSS・JavaScriptは、バックエンド編の最初の章 <a href=\"../../02_backend/01_server/\">01_server</a> で、ブラウザだけで動くメモ帳アプリを作るときにそのまま使います。</p>",
  "subs": []
 },
 {
  "title": "章の構成",
  "label": "",
  "html": "<a class=\"anchor\" id=\"章の構成\"></a><p>Webページが表示されるしくみ（リクエストとレスポンス・URL・ステータスコードなど）は、補足資料の<a href=\"../../00_docs/web_basic/src/index.html\">00_docs/web_basic</a>にまとめています。章の中でわからない言葉が出てきたときに読んでください。</p>\n<table><tr><th>章</th><th>学ぶこと</th><th>オリジナルHP（制作課題）</th></tr><tr><td><a href=\"../01_html_basics/src/index.html\">01_html_basics</a></td><td>学習環境と開発者ツール・HTMLの骨組み・入れ子（木）・よく使うタグ・表</td><td>—</td></tr><tr><td><a href=\"../02_html_form/src/index.html\">02_html_form</a></td><td>セマンティックHTML・フォームと、送られるデータ</td><td>ステップ1：自己紹介ページ（HTML）</td></tr><tr><td><a href=\"../03_css_basics/src/index.html\">03_css_basics</a></td><td>CSSの書き方・セレクタ（要素・class・id）・見た目の最小セット・状態をclassで表す</td><td>—</td></tr><tr><td><a href=\"../04_css_tailwind/src/index.html\">04_css_tailwind</a></td><td>箱のモデル・display・Flexbox・Grid・画面幅への対応・Tailwind CSSの使い方（Bootstrapとの対応表つき）</td><td>ステップ2：作品カードの一覧ページ</td></tr><tr><td><a href=\"../05_js_basics/src/index.html\">05_js_basics</a></td><td>JavaScriptの動かし方・変数・関数・条件分岐と繰り返し・配列とオブジェクト・コールバック</td><td>—</td></tr><tr><td><a href=\"../06_js_dom_basics/src/index.html\">06_js_dom_basics</a></td><td>DOMの最小限（要素を探して、文字・属性・classを書き換える）・動かないときの調べ方</td><td>—</td></tr><tr><td><a href=\"../07_js_events/src/index.html\">07_js_events</a></td><td>イベント（クリック・入力・ホバー・フォーカスなど）</td><td>—</td></tr><tr><td><a href=\"../08_js_forms/src/index.html\">08_js_forms</a></td><td>フォームの送信（<code>submit</code>・<code>preventDefault()</code>）・入力チェック</td><td>—</td></tr><tr><td><a href=\"../09_js_dom/src/index.html\">09_js_dom</a></td><td>DOM操作（要素の作成・追加・削除・イベントの委譲）</td><td>—</td></tr><tr><td><a href=\"../10_js_render/src/index.html\">10_js_render</a></td><td>配列メソッド（<code>map</code>・<code>filter</code>・<code>find</code>）・データから画面を作る・絞り込みボタン</td><td>—</td></tr><tr><td><a href=\"../11_js_ui/src/index.html\">11_js_ui</a></td><td>タブ・ドロップダウン・モーダル（classの付け外しで自分で作る）</td><td>—</td></tr><tr><td><a href=\"../12_js_data/src/index.html\">12_js_data</a></td><td>JSON・<code>fetch()</code>・エラー処理・<code>localStorage</code></td><td>—</td></tr><tr><td><a href=\"../13_homepage/src/index.html\">13_homepage</a></td><td>ファビコン・OGP・画像・品質チェック・公開・完成版の作例（<code>sample/</code>）</td><td>ステップ3：<b>完成</b>（カード・絞り込み・入力チェック）</td></tr></table>\n<p>CSSライブラリは<b>Tailwind CSS</b>を使います。Bootstrapで書いた使用例と完成品は、<a href=\"../_reference/bootstrap/src/index.html\">_reference/bootstrap</a>にまとめてあります。</p>",
  "subs": []
 },
 {
  "title": "各章の構成",
  "label": "",
  "html": "<a class=\"anchor\" id=\"各章の構成\"></a><table><tr><th>フォルダ</th><th>内容</th></tr><tr><td><code>src/index.html</code></td><td>学習内容のページ（各節に「動作確認」の表あり）</td></tr><tr><td><code>example/</code></td><td>各節のサンプル。<b>1つのサンプルが1つのフォルダ</b>（例：<code>example/01_structure/</code>）になっていて、中の<code>index.html</code>をブラウザで開き、書き換えながら動きを確かめる</td></tr><tr><td><code>question/</code></td><td>練習問題。<b>1つの問題が1つのフォルダ</b>（例：<code>question/01_profile/</code>）。解答は<code>question/answer/</code>の下の、問題と同じ名前のフォルダにある。問題文はページの各節の最後（「練習問題◯」）にあり、学ぶ順に取り組める。ファイルには、書く場所を示す<code>TODO</code>の目印だけを置いている</td></tr></table>\n<p>サンプル・問題のフォルダの中は、どれも同じ名前のファイルでできています。</p>\n<table><tr><th>ファイル</th><th>内容</th></tr><tr><td><code>index.html</code></td><td>ブラウザで開くページ</td></tr><tr><td><code>script.js</code></td><td>JavaScript（05_js_basics 以降）</td></tr><tr><td><code>css/style.css</code></td><td>外部CSSファイル（03_css_basics の練習問題1・サンプル1など、一部だけ）</td></tr><tr><td><code>img/</code>・<code>data/</code></td><td>そのページで使う画像・JSONデータ</td></tr><tr><td><code>challenge/</code></td><td>制作課題（オリジナルHP）の雛形。架空の人物「山田 太郎」のサイトを題材に、TODOコメントに沿って書く。完成例は<code>answer/</code>。練習のあと、同じことを<a href=\"../00_my_homepage/src/index.html\">00_my_homepage/</a>の自分のHPに反映する</td></tr></table>",
  "subs": []
 },
 {
  "title": "ページの開き方",
  "label": "",
  "html": "<a class=\"anchor\" id=\"ページの開き方\"></a><p>ブラウザ・VS Code・拡張機能（Live Server）・Pythonの用意は、<a href=\"../../00_docs/setup/src/frontend.html\">00_docs/setup/frontend</a>にまとめています。章をまたいで出てくる用語は、<a href=\"../../00_docs/glossary/src/index.html\">00_docs/glossary</a>（用語集）で引けます。</p>\n<p>各章のページは、HTMLファイルをブラウザで直接開くだけで動きます（インターネットにつながっていれば、Tailwind CSSをCDNから読み込みます）。12_js_data・13_homepageの<code>fetch()</code>を使うページは、簡易サーバーを起動して開きます（12_js_data の0節を参照）。</p>\n<pre class=\"snippet lang-bash\">cd 01_frontend/12_js_data\npython -m http.server 8000\n# → http://localhost:8000/</pre>",
  "subs": []
 }
];
