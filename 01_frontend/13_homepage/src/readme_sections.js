/* この章のページの文章データ。このファイルを直接編集する */
const README_TITLE = "13 オリジナルHPの仕上げ";
const README_NAV = "前の章：<a href=\"../../12_js_data/src/index.html\">12_js_data</a>";
const README_LEAD = "<p>この章のゴールは、フロントエンド編の<b>総仕上げ</b>として、オリジナルのHPを、<b>人に見せられる品質</b>に整えて、公開することです。</p><p>新しい文法は出てきません。<b>ページの見え方（ファビコン・OGP）・画像・品質チェック・公開</b>を学び、最後に、これまでの内容を組み合わせた制作課題に取り組みます。</p>";
const README_SECTIONS = [
 {
  "title": "ファビコンとOGP",
  "label": "1. ",
  "html": "<a class=\"anchor\" id=\"1-ファビコンとogp\"></a><p><code>&lt;head&gt;</code>に、ページの<b>顔</b>になる情報を書きます。</p>\n<table><tr><th>名前</th><th>書き方</th><th>役割</th></tr><tr><td>ファビコン</td><td><code>&lt;link rel=\"icon\" href=\"favicon.png\"&gt;</code></td><td>ブラウザのタブに出る、小さなアイコン</td></tr><tr><td>ページの説明</td><td><code>&lt;meta name=\"description\" content=\"…\"&gt;</code></td><td>検索結果に出る、ページの説明文</td></tr><tr><td>OGP（タイトル）</td><td><code>&lt;meta property=\"og:title\" content=\"…\"&gt;</code></td><td>SNSで共有したときの、タイトル</td></tr><tr><td>OGP（説明）</td><td><code>&lt;meta property=\"og:description\" content=\"…\"&gt;</code></td><td>SNSで共有したときの、説明</td></tr><tr><td>OGP（画像）</td><td><code>&lt;meta property=\"og:image\" content=\"https://…/ogp.png\"&gt;</code></td><td>SNSで共有したときの、画像（<b>URLは、公開後のものを、フルで</b>）</td></tr></table>\n<p>下の「動かして確かめる」で、OGPの文字を変えると、共有したときのカードの見え方が分かります。</p>",
  "subs": []
 },
 {
  "title": "画像の扱い",
  "label": "2. ",
  "html": "<a class=\"anchor\" id=\"2-画像の扱い\"></a><table><tr><th>ポイント</th><th>書き方・考え方</th></tr><tr><td>説明を付ける</td><td><code>&lt;img src=\"…\" alt=\"画像の内容の説明\"&gt;</code>（読み上げ・画像が出ないときのため）</td></tr><tr><td>大きさを書く</td><td><code>width=\"600\" height=\"400\"</code>（読み込み中に、レイアウトが動かない）</td></tr><tr><td>画面に合わせて縮める</td><td><code>class=\"max-w-full h-auto\"</code>（Tailwind。<code>max-width: 100%</code>と同じ）</td></tr><tr><td>遅れて読み込む</td><td><code>loading=\"lazy\"</code>（画面の外の画像は、あとで読み込む）</td></tr><tr><td>ファイルを軽くする</td><td>写真は<b>JPEG</b>か<b>WebP</b>、図は<b>PNG</b>か<b>SVG</b>。<b>表示する大きさに合わせて</b>、縮小してから使う</td></tr></table>\n<div class=\"codedemo\"><pre class=\"snippet lang-html\">&lt;img class=\"max-w-full h-auto rounded\" alt=\"青い四角\" width=\"300\" height=\"120\" loading=\"lazy\"\n     src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='120'%3E%3Crect width='300' height='120' fill='%2374c0fc'/%3E%3C/svg%3E\"&gt;</pre><div class=\"demo\"><div class=\"demo-label\">実行結果</div><iframe sandbox=\"allow-scripts allow-popups\" style=\"height:60px\" srcdoc=\"&lt;!doctype html&gt;&lt;meta charset=&quot;utf-8&quot;&gt;&lt;meta name=&quot;viewport&quot; content=&quot;width=device-width, initial-scale=1&quot;&gt;&lt;script src=&quot;https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4&quot;&gt;&lt;/script&gt;&lt;style&gt;body{margin:8px;font-family:sans-serif}&lt;/style&gt;&lt;img class=&quot;max-w-full h-auto rounded&quot; alt=&quot;青い四角&quot; width=&quot;300&quot; height=&quot;120&quot; loading=&quot;lazy&quot;\n     src=&quot;data:image/svg+xml,%3Csvg xmlns=&#x27;http://www.w3.org/2000/svg&#x27; width=&#x27;300&#x27; height=&#x27;120&#x27;%3E%3Crect width=&#x27;300&#x27; height=&#x27;120&#x27; fill=&#x27;%2374c0fc&#x27;/%3E%3C/svg%3E&quot;&gt;&lt;script&gt;addEventListener(&#x27;load&#x27;,()=&gt;{const p=()=&gt;{const h=document.body.getBoundingClientRect().height;if(h&gt;0)parent.postMessage({demoHeight:Math.ceil(h)+12},&#x27;*&#x27;)};new ResizeObserver(p).observe(document.body);p();setTimeout(p,300)})&lt;/script&gt;\"></iframe></div></div>\n<div class=\"callout\"><b>個人情報に注意：</b>写真には、位置情報が入っていることがあります。顔や名前、住所が写っていないかを、公開前に確かめます。</div>",
  "subs": []
 },
 {
  "title": "品質チェックと、公開",
  "label": "3. ",
  "html": "<a class=\"anchor\" id=\"3-品質チェックと公開\"></a><a class=\"anchor\" id=\"品質チェック\"></a><h3>品質チェック</h3>\n<table><tr><th>確認すること</th><th>どうやる？</th></tr><tr><td>Consoleにエラーが出ていないか</td><td>F12 → Console。<b>赤い文字が、0件</b></td></tr><tr><td>スマホの幅で崩れないか</td><td>F12 → デバイスツールバー（Cmd + Shift + M）で、幅を変える</td></tr><tr><td>HTMLの書き方に誤りがないか</td><td><a href=\"https://validator.w3.org/\" target=\"_blank\" rel=\"noopener noreferrer\">W3C Markup Validation Service</a></td></tr><tr><td>表示速度・アクセシビリティ</td><td>F12 → <b>Lighthouse</b>で、点数と改善点を見る</td></tr><tr><td>リンク切れがないか</td><td>すべてのリンクを、実際にクリックして確かめる</td></tr></table>\n<a class=\"anchor\" id=\"github-pagesで公開する\"></a><h3>GitHub Pagesで公開する</h3>\n<p>作ったHPは、<b>GitHub Pages</b>で、無料で公開できます。手順は、<a href=\"../../../00_docs/github/src/index.html\">00_docs/github</a>の、Git・GitHubの使い方を参照します。</p>\n<table><tr><th>手順</th><th>やること</th></tr><tr><td>1</td><td>HPのフォルダを、GitHubのリポジトリに、アップロード（push）する</td></tr><tr><td>2</td><td>リポジトリの <b>Settings → Pages</b> で、公開するブランチ（<code>main</code>）とフォルダを選ぶ</td></tr><tr><td>3</td><td>数分後に出る、公開用のURLを開いて、確かめる</td></tr></table>",
  "subs": []
 },
 {
  "title": "最終チェックリスト",
  "label": "4. ",
  "html": "<a class=\"anchor\" id=\"4-最終チェックリスト\"></a><table><tr><th>分類</th><th>確認すること</th></tr><tr><td>HTML</td><td>各ページに<code>title</code>がある。<code>h1</code>は1ページに1つ。画像に<code>alt</code>がある。フォームに<code>label</code>がある</td></tr><tr><td>CSS・Tailwind</td><td>スマホの幅でも、崩れない。色や余白が、ページ全体でそろっている</td></tr><tr><td>JavaScript</td><td>Consoleに、エラーが出ていない。ボタンや入力が、思いどおり動く</td></tr><tr><td>公開</td><td>ファビコンとOGPが付いている。個人情報が載っていない。公開したURLで、動く</td></tr></table>",
  "subs": []
 },
 {
  "title": "制作課題：作品紹介ページ（総仕上げ）",
  "label": "5. ",
  "html": "<a class=\"anchor\" id=\"5-制作課題作品紹介ページ総仕上げ\"></a><div class=\"callout\"><a href=\"../challenge/index.html\">challenge/index.html</a> — 雛形 ｜ <a href=\"../challenge/answer/index.html\">challenge/answer/index.html</a> — 解答例</div>\n<p>これまでの章の内容を組み合わせて、<b>作品紹介ページ</b>を作ります。雛形の<code>TODO</code>を埋めます。</p>\n<table><tr><th>#</th><th>やること</th><th>使った章</th></tr><tr><td>1</td><td><code>head</code>に、ファビコン・説明文・OGPを書く</td><td>この章</td></tr><tr><td>2</td><td>ヘッダー（<code>header</code>・<code>nav</code>）を、Tailwindで整える</td><td>01・02・04（Tailwind版）</td></tr><tr><td>3</td><td>作品のデータ（配列）から、カードの一覧を作る（スマホ1列・タブレット2列・PC3列）</td><td>04・10</td></tr><tr><td>4</td><td>ボタンで、タグごとに絞り込む</td><td>10</td></tr><tr><td>5</td><td>お問い合わせフォームに、入力チェック（名前が空・メッセージが10文字未満）を付ける</td><td>02・08</td></tr></table>\n<div class=\"callout\"><b>完成版の作例：</b><a href=\"../sample/index.html\">sample/index.html</a>。ホーム・プロフィール・制作実績・お問い合わせの4ページ構成で、スライドショー・タブ・モーダル・絞り込み・入力チェック・ダークテーマ・ふわっと表示などの、フロントエンド編の機能を、すべて盛り込んでいます。JSONを読み込むため、<b>ローカルサーバー</b>（<code>python3 -m http.server</code>）で開きます。制作課題の答えを、ここまで広げる使い方ができます。同じサイトを、Bootstrapで作った例は<code>_reference/bootstrap/sample</code>、ライブラリを使わずCSSだけで作った例は<code>_reference/css/sample</code>にあります。</div><div class=\"callout\"><b>自分のHPに反映する：</b>同じことを、自分のHPで行います。文章・配色・作品は、自分で考えます。公開前に、<b>個人情報</b>が載っていないかを、必ず確かめます。</div>",
  "subs": []
 },
 {
  "title": "次のステップ",
  "label": "",
  "html": "<a class=\"anchor\" id=\"次のステップ\"></a><p>フロントエンド編は、ここまでです。続きは<a href=\"../../../02_backend/src/index.html\">バックエンド編</a>です。Python（Flask）で、サーバーとデータベースを作ります。</p>",
  "subs": []
 }
];
