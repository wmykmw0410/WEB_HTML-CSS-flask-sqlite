/* この章のページの文章データ。以前は README.md から自動生成していたが、README.md は削除したので、このファイルを直接編集する（_shared/build_chapter_page.py の注意を参照） */
const README_TITLE = "00 自分だけのオリジナルHP";
const README_NAV = "";
const README_LEAD = "<p>フロントエンド編のゴールは、<b>自分のことを紹介するオリジナルのホームページ（HP）を完成させる</b>ことです。このフォルダは、そのHPを作っていく自分専用の作業場所です（バックエンド編の<a href=\"../../../02_backend/00_my_app/\">02_backend/00_my_app</a>と同じ考え方です）。</p>\n<p>各章の最後にある「制作課題：オリジナルHP」では、まずその章の<code>challenge/</code>で、架空の人物「山田 太郎」のサイトを題材にTODOを埋めて練習します。そのあと、同じことをこのフォルダの自分のサイトに反映して、少しずつ育てていきます（バックエンド編で、各章の<code>challenge/</code>のあとに<code>00_my_app</code>へ反映するのと同じ流れです）。<code>challenge/answer/</code>の完成例は参考にして構いませんが、文章・配色・レイアウトは<b>自分で考えて</b>作りましょう。</p>";
const README_SECTIONS = [
 {
  "title": "進め方",
  "label": "",
  "html": "<a class=\"anchor\" id=\"進め方\"></a><table><tr><th>ステップ</th><th>章</th><th>このフォルダに加えること</th><th>練習（雛形 ／ 完成例）</th></tr><tr><td>1</td><td><a href=\"../../02_html_semantic_form/src/index.html#制作課題オリジナルhpステップ1\">02_html_semantic_form</a></td><td>4ページのHTML（ホーム・プロフィール・制作実績・お問い合わせ）</td><td><a href=\"../../02_html_semantic_form/challenge/\">02_html_semantic_form/challenge</a> ／ <a href=\"../../02_html_semantic_form/challenge/answer/\">answer</a></td></tr><tr><td>2</td><td><a href=\"../../04_css_layout/src/index.html#制作課題オリジナルhpステップ2\">04_css_layout</a></td><td><code>css/style.css</code>（全ページ共通の見た目・レスポンシブ対応）</td><td><a href=\"../../04_css_layout/challenge/\">04_css_layout/challenge</a> ／ <a href=\"../../04_css_layout/challenge/answer/\">answer</a></td></tr><tr><td>3</td><td><a href=\"../../10_js_render/src/index.html#制作課題オリジナルhpステップ3\">10_js_render</a></td><td><code>js/script.js</code>（ハンバーガーメニュー・絞り込み・フォームの入力チェック）</td><td><a href=\"../../10_js_render/challenge/\">10_js_render/challenge</a> ／ <a href=\"../../10_js_render/challenge/answer/\">answer</a></td></tr><tr><td>4</td><td><a href=\"../../12_js_data/src/index.html#制作課題オリジナルhpステップ4\">12_js_data</a></td><td><code>data/works.json</code>（制作実績をデータとして分離し、<code>fetch()</code>で表示）</td><td><a href=\"../../12_js_data/challenge/\">12_js_data/challenge</a> ／ <a href=\"../../12_js_data/challenge/answer/\">answer</a></td></tr><tr><td>5</td><td><a href=\"../../13_homepage/src/index.html\">13_homepage</a></td><td>仕上げ（ファビコン・OGP・品質チェック）と、補足として公開</td><td><a href=\"../../13_homepage/challenge/\">13_homepage/challenge</a> ／ <a href=\"../../13_homepage/challenge/answer/\">answer</a></td></tr></table>\n<p>タブ・モーダルウィンドウ・スライドショー・ダークテーマなど、さらに機能を足したくなったら、フロントエンド編の機能をすべて盛り込んだ完成版の作例 <a href=\"../../13_homepage/sample/\">13_homepage/sample</a> を参考にしてください。</p>",
  "subs": []
 },
 {
  "title": "フォルダ構成（完成時）",
  "label": "",
  "html": "<a class=\"anchor\" id=\"フォルダ構成完成時\"></a><pre class=\"snippet\">00_my_homepage/\n├── index.html        ホーム\n├── about.html        プロフィール\n├── works.html        制作実績（作品がまだ無ければ「好きなもの紹介」などでもよい）\n├── contact.html      お問い合わせ\n├── css/style.css     ステップ2\n├── js/script.js      ステップ3\n├── data/works.json   ステップ4\n└── img/              画像（アイコン・ファビコンなど）</pre>\n<p>ページの構成は自由に変えて構いません。ただし、各ステップの「必須要件」は満たすようにしてください。各章で学んだ内容を、漏れなく使う練習になっています。</p>",
  "subs": []
 },
 {
  "title": "個人情報についての注意",
  "label": "",
  "html": "<a class=\"anchor\" id=\"個人情報についての注意\"></a><p>このHPは、13_homepage の補足でインターネットに公開できます。公開を考えて、最初から次の点に気をつけましょう。</p>\n<ul>\n<li>本名・住所・電話番号・学校名や勤務先・顔写真など、<b>知らない人に知られて困る情報は載せない</b>（ニックネームやイラストのアイコンで十分）\n</li>\n<li>メールアドレスをページに直接書かない（お問い合わせフォームを使う）\n</li>\n<li>他の人が作った画像や文章を、許可なく使わない\n</li></ul>",
  "subs": []
 },
 {
  "title": "進捗チェック",
  "label": "",
  "html": "<a class=\"anchor\" id=\"進捗チェック\"></a><ul>\n<li class=\"task\"><label><input type=\"checkbox\"> ステップ1：HTML（02_html_semantic_form）</label>\n</li>\n<li class=\"task\"><label><input type=\"checkbox\"> ステップ2：CSS（04_css_layout）</label>\n</li>\n<li class=\"task\"><label><input type=\"checkbox\"> ステップ3：JavaScript（10_js_render）</label>\n</li>\n<li class=\"task\"><label><input type=\"checkbox\"> ステップ4：データの分離（12_js_data）</label>\n</li>\n<li class=\"task\"><label><input type=\"checkbox\"> ステップ5：仕上げ（13_homepage）</label>\n</li></ul>",
  "subs": []
 }
];
