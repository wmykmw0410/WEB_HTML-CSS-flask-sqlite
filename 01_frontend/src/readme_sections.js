/* この章のページの文章データ。以前は README.md から自動生成していたが、README.md は削除したので、このファイルを直接編集する（_shared/build_chapter_page.py の注意を参照） */
const README_TITLE = "フロントエンド編";
const README_NAV = "";
const README_LEAD = "<p>ブラウザの中で動く<b>HTML</b>（構造）・<b>CSS</b>（見た目）・<b>JavaScript</b>（動き）を学びます。Python・Flaskはまだ使いません。</p>";
const README_SECTIONS = [
 {
  "title": "ゴール",
  "label": "",
  "html": "<a class=\"anchor\" id=\"ゴール\"></a><p><b>自分を紹介するオリジナルHPの完成</b>がフロントエンド編のゴールです。4ページ以上のサイトを、各章の「制作課題」で少しずつ作り、13_homepage で仕上げます（補足として公開方法も紹介）。作る場所は<a href=\"../00_my_homepage/src/index.html\">00_my_homepage/</a>です。</p>\n<p>ここで学ぶHTML・CSS・JavaScriptは、バックエンド編の最初の章 <a href=\"../../02_backend/02_memo_app_frontend/\">02_backend/02_memo_app_frontend</a> で、ブラウザだけで動くメモ帳アプリを作るときにそのまま使います。</p>",
  "subs": []
 },
 {
  "title": "章の構成",
  "label": "",
  "html": "<a class=\"anchor\" id=\"章の構成\"></a><p>Webページが表示されるしくみ（リクエストとレスポンス・URL・ステータスコードなど）は、補足資料の<a href=\"../../00_docs/web_basic/\">00_docs/web_basic</a>にまとめています。章の中でわからない言葉が出てきたときに読んでください。</p>\n<table><tr><th>章</th><th>学ぶこと</th><th>オリジナルHP（制作課題）</th></tr><tr><td><a href=\"../01_html_basics/src/index.html\">01_html_basics</a></td><td>開発環境と開発者ツール・HTML文書の骨組み・テキストと基本タグ・表</td><td>—</td></tr><tr><td><a href=\"../02_html_semantic_form/src/index.html\">02_html_semantic_form</a></td><td>セマンティックHTMLとアクセシビリティ・フォーム</td><td>ステップ1：4ページのHTML</td></tr><tr><td><a href=\"../03_css_basics/src/index.html\">03_css_basics</a></td><td>CSSの書き方・文字と色と単位・基本のセレクタ・classとid・背景と装飾・（補足）カスケードと詳細度</td><td>—</td></tr><tr><td><a href=\"../04_css_layout/src/index.html\">04_css_layout</a></td><td>ボックスモデルとdisplay・Flexbox・Grid・レスポンシブ対応・CSS変数・フォームの装飾</td><td>ステップ2：<code>style.css</code></td></tr><tr><td><a href=\"../05_js_basics/src/index.html\">05_js_basics</a></td><td>JavaScriptの読み込みとデバッグ・最小限の基本文法・関数とコールバック・（発展）nullと真偽の判定</td><td>—</td></tr><tr><td><a href=\"../06_js_dom_basics/src/index.html\">06_js_dom_basics</a></td><td>DOMの最小限（<code>getElementById</code>・<code>getElementsBy…</code>・<code>querySelector</code>で取得し、<code>textContent</code>で書き換える）・書き換わらないときの調べ方</td><td>—</td></tr><tr><td><a href=\"../07_js_events/src/index.html\">07_js_events</a></td><td>イベント（クリック・入力・ホバー・フォーカス）</td><td>—</td></tr><tr><td><a href=\"../08_js_forms/src/index.html\">08_js_forms</a></td><td>フォームの送信（<code>submit</code>・<code>preventDefault()</code>）・入力チェック（<code>trim()</code>・<code>confirm()</code>）</td><td>—</td></tr><tr><td><a href=\"../09_js_dom/src/index.html\">09_js_dom</a></td><td>DOM操作（属性・要素の作成・イベント委譲・XSS）</td><td>—</td></tr><tr><td><a href=\"../10_js_render/src/index.html\">10_js_render</a></td><td>配列メソッド（<code>map</code>・<code>filter</code>・<code>find</code>・<code>includes</code>）・データから画面を作る（<code>render()</code>）・クライアント側での絞り込み</td><td>ステップ3：<code>script.js</code></td></tr><tr><td><a href=\"../11_js_ui/src/index.html\">11_js_ui</a></td><td>タブ切り替え・ポップアップ（<code>popover</code>）・モーダルウィンドウ（<code>&lt;dialog&gt;</code>）・スライドショー・スクロール動作</td><td>（自由課題で使う）</td></tr><tr><td><a href=\"../12_js_data/src/index.html\">12_js_data</a></td><td>JSON・<code>fetch()</code>・<code>async</code>/<code>await</code>・エラー処理・<code>localStorage</code>・データから画面を作る・HTTPメソッドの体験（JSONPlaceholder。発展・任意）</td><td>ステップ4：データの分離</td></tr><tr><td><a href=\"../13_homepage/src/index.html\">13_homepage</a></td><td>ファビコン・OGP・画像の最適化・品質チェック・GitHub Pagesでの公開（補足）・全機能を盛り込んだ完成版の作例（<code>sample/</code>）</td><td>ステップ5：<b>完成</b></td></tr></table>",
  "subs": []
 },
 {
  "title": "各章の構成",
  "label": "",
  "html": "<a class=\"anchor\" id=\"各章の構成\"></a><table><tr><th>フォルダ</th><th>内容</th></tr><tr><td><code>src/index.html</code></td><td>学習内容のページ（各節に「動作確認」の表あり）</td></tr><tr><td><code>example/</code></td><td>各節のサンプル。<b>1つのサンプルが1つのフォルダ</b>（例：<code>example/01_structure/</code>）になっていて、中の<code>index.html</code>をブラウザで開き、書き換えながら動きを確かめる</td></tr><tr><td><code>question/</code></td><td>練習問題。<b>1つの問題が1つのフォルダ</b>（例：<code>question/01_profile_page/</code>）。解答は<code>question/answer/</code>の下の、問題と同じ名前のフォルダにある。問題文はページの各節の最後（「練習問題◯」）にあり、学ぶ順に取り組める。ファイルには、書く場所を示す<code>TODO</code>の目印だけを置いている</td></tr></table>\n<p>サンプル・問題のフォルダの中は、どれも同じ名前のファイルでできています。</p>\n<table><tr><th>ファイル</th><th>内容</th></tr><tr><td><code>index.html</code></td><td>ブラウザで開くページ</td></tr><tr><td><code>script.js</code></td><td>JavaScript（05_js_basics 以降）</td></tr><tr><td><code>css/style.css</code></td><td>外部CSSファイル（03_css_basics の練習問題1・サンプル1など、一部だけ）</td></tr><tr><td><code>img/</code>・<code>data/</code></td><td>そのページで使う画像・JSONデータ</td></tr><tr><td><code>challenge/</code></td><td>制作課題（オリジナルHP）の雛形。架空の人物「山田 太郎」のサイトを題材に、TODOコメントに沿って書く。完成例は<code>answer/</code>。練習のあと、同じことを<a href=\"../00_my_homepage/src/index.html\">00_my_homepage/</a>の自分のHPに反映する</td></tr></table>",
  "subs": []
 },
 {
  "title": "ページの開き方",
  "label": "",
  "html": "<a class=\"anchor\" id=\"ページの開き方\"></a><p>ブラウザ・VS Code・拡張機能（Live Server）・Pythonの用意は、<a href=\"../../00_docs/setup/frontend.md\">00_docs/setup/frontend.md</a>にまとめています。章をまたいで出てくる用語は、<a href=\"../../00_docs/glossary/\">00_docs/glossary</a>（用語集）で引けます。</p>\n<p>01〜11章のページは、HTMLファイルをブラウザで直接開くだけで動きます。12_js_data・13_homepageの<code>fetch()</code>を使うページは、簡易サーバーを起動して開きます（12_js_data の0節を参照）。</p>\n<pre class=\"snippet lang-bash\">cd 01_frontend/12_js_data\npython -m http.server 8000\n# → http://localhost:8000/</pre>",
  "subs": []
 }
];
