/* このページの文章データ。以前は md から自動生成していたが、md は削除したので、このファイルを直接編集する（_shared/build_docs_pages.py の注意を参照） */
const README_TITLE = "Python 文法リファレンス";
const README_NAV = "";
const README_LEAD = "<p>このリポジトリのレッスンを進めるうえで必要になる Python の文法を、<b>基礎・中級・発展</b>の3段階に分けたリファレンス集。レッスンのように順番にやる必要はなく、分からない文法が出てきたときに辞書的に参照する使い方を想定している。</p>\n<table><tr><th>レベル</th><th>ファイル</th><th>内容</th></tr><tr><td>基礎</td><td><a href=\"01_basic.html\">01_basic</a></td><td>変数・型・演算子・文字列・制御構文・リスト・タプル・集合・辞書</td></tr><tr><td>中級</td><td><a href=\"02_intermediate.html\">02_intermediate</a></td><td>関数（<code>*args</code>/<code>**kwargs</code> を含む）・組み込み関数・クラス・継承・例外処理・モジュール</td></tr><tr><td>発展</td><td><a href=\"03_advanced.html\">03_advanced</a></td><td>ファイルの読み書き（<code>with</code>/<code>open()</code>）・JSON・lambda・<code>zip()</code>・標準ライブラリ・venv</td></tr></table>";
const README_SECTIONS = [
 {
  "title": "到達目標との対応",
  "label": "",
  "html": "<a class=\"anchor\" id=\"到達目標との対応\"></a><p>このリポジトリの学習到達目標は「Python 3 エンジニア認定基礎試験に合格できるレベル」。3ファイルの内容は、公式チュートリアルの章立てにおおよそ次のように対応する。</p>\n<ul>\n<li><b>基礎</b>: 公式チュートリアル 3章（形式ばらない紹介）・4章（制御構文）・5章（データ構造）相当\n</li>\n<li><b>中級</b>: 6章（モジュール）・9章（クラス）・8章（エラーと例外）相当\n</li>\n<li><b>発展</b>: 7章（入出力）・13章（仮想環境とパッケージ）相当\n</li></ul>",
  "subs": []
 },
 {
  "title": "使い方",
  "label": "",
  "html": "<a class=\"anchor\" id=\"使い方\"></a><ul>\n<li>コード中に知らない書き方が出てきたら、目次から探して該当セクションを読む。\n</li>\n<li>発展編の内容（<code>with</code> など）は、実際にこのリポジトリのコード（例: <code>02_backend/08_sample_site/app/seed.py</code> の <code>with open(...)</code>）ですでに使われている。「動いているコードで見た書き方を、ここで概念として理解し直す」という読み方もできる。\n</li></ul>",
  "subs": []
 }
];
