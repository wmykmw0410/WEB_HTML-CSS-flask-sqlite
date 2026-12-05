/* 05_sql：用語を、図と動きで説明する（DBMS・表の部分の名前・DDL/DML・NULL・制約・SELECT・正規化・外部キー/JOIN・commit） */
(function () {
  const { h, put, makeFlow } = WB;
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const cell = (v, extra = "") => (v === null ? `<td class="nul ${extra}">NULL</td>` : v === "" ? `<td class="nul ${extra}">（空の文字列）</td>` : `<td class="${extra}">${esc(v)}</td>`);
  const table = (cap, cols, rows, rowCls = () => "") => `<table class="wb-tbl"><caption>${cap}</caption><tr>${cols.map((c) => `<th>${c}</th>`).join("")}</tr>${rows.map((r, i) => `<tr class="${rowCls(r, i)}">${r.map((v) => cell(v)).join("")}</tr>`).join("")}</table>`;

  /* ---------- 1. データベースとDBMS：アプリ → DBMS → データ（ファイル） ---------- */
  const ph = document.createElement("div");
  put(1, ph, { after: "データベースとDBMS", tag: "table" });
  makeFlow(ph, {
    title: "🗄️ データベースとDBMS：SQLを送ると、何が起きる？",
    nodes: [
      { id: "app", emoji: "🐍", name: "アプリ", sub: "Flask のプログラム" },
      { id: "dbms", emoji: "🧰", name: "DBMS", sub: "SQLite（操作・管理するソフト）" },
      { id: "db", emoji: "🗄️", name: "データベース", sub: "site.db（データそのもの）" },
    ],
    steps: [
      { text: "アプリは、データを<b>直接は触りません</b>。<b>SQL</b>で、DBMSにお願いします。", run: async (a) => { a.mark("app"); await a.send("app", "dbms", "📝", "SELECT title FROM works;"); } },
      { text: "<b>DBMS</b>が、SQLを読んで、ファイル（データベース）の中から、必要なデータを探します。", run: async (a) => { a.mark("dbms"); await a.send("dbms", "db", "🔍", "探す"); } },
      { text: "データベース（<b>データそのもの</b>）から、該当する行が取り出されます。", run: async (a) => { a.mark("db"); await a.send("db", "dbms", "📄", "行", { keep: false }); } },
      { text: "DBMSが、結果を<b>表</b>の形にして、アプリに返します。", run: async (a) => { a.mark("dbms"); await a.send("dbms", "app", "▦", "結果の表"); a.say("app", "受け取った！"); } },
    ],
  });

  /* ---------- 1. 用語：表の部分の名前 ---------- */
  const anatInfo = {
    table: "<b>テーブル</b>：データを入れる<b>表全体</b>のこと。ここでは<code>works</code>（制作実績の表）です。",
    row: "<b>行（レコード）</b>：<b>1件のデータ</b>。いま光っているのは、「ポートフォリオサイト」の1件分です。",
    col: "<b>列（カラム・フィールド）</b>：データの<b>1つの項目</b>。いま光っているのは、すべての作品の<code>title</code>です。",
    cell: "<b>値</b>：行と列が交わる、<b>1つのマス</b>。1行の中の、1つの項目の中身です。",
    pk: "<b>主キー</b>：1行を、ほかの行と<b>見分けるための値</b>。重ならないので、<code>id = 2</code>と言えば、必ず1件が決まります。",
    schema: "<b>スキーマ</b>：テーブルの<b>設計</b>（どんな列があり、どんな型か）。データそのものではなく、「表の枠」の決まりです。",
  };
  const anat = h(`<div class="wb anat-wrap" data-mode="table"><div class="wb-title">🔍 表の部分の名前：ボタンを押すと、その部分が光ります</div>
    <div class="sq-chips">${[["table", "テーブル"], ["row", "行（レコード）"], ["col", "列（カラム）"], ["cell", "値"], ["pk", "主キー"], ["schema", "スキーマ"]].map(([k, t]) => `<button data-k="${k}">${t}</button>`).join("")}</div>
    <table class="wb-tbl anat"><caption>works テーブル</caption>
      <tr class="types"><td data-c="id">INTEGER</td><td data-c="title">TEXT</td><td data-c="date">TEXT</td><td data-c="tags">TEXT</td></tr>
      <tr><th data-c="id">id</th><th data-c="title">title</th><th data-c="date">date</th><th data-c="tags">tags</th></tr>
      <tr data-r="1"><td data-c="id">1</td><td data-c="title">メモ帳アプリ</td><td data-c="date">2026-09</td><td data-c="tags">JavaScript,Python</td></tr>
      <tr data-r="2"><td data-c="id">2</td><td data-c="title">ポートフォリオサイト</td><td data-c="date">2026-08</td><td data-c="tags">HTML/CSS,JavaScript</td></tr>
      <tr data-r="3"><td data-c="id">3</td><td data-c="title">カフェのランディングページ</td><td data-c="date">2026-07</td><td data-c="tags">HTML/CSS</td></tr>
    </table><div class="wb-caption"></div></div>`);
  const setAnat = (k) => { anat.dataset.mode = k; anat.querySelectorAll(".sq-chips button").forEach((b) => b.classList.toggle("on", b.dataset.k === k)); anat.querySelector(".wb-caption").innerHTML = anatInfo[k]; };
  anat.querySelectorAll(".sq-chips button").forEach((b) => (b.onclick = () => setAnat(b.dataset.k)));
  setAnat("table");
  put(1, anat, { after: "用語", tag: "table" });
  if (anat.previousElementSibling && anat.previousElementSibling.tagName === "TABLE") anat.previousElementSibling.remove();   // 図と同じ内容の、静的な表は、ページでは外す（README には残る）

  /* ---------- 2. DDL と DML：構造を変える / 中身を変える ---------- */
  const ddlSteps = [
    { k: "", sql: "-- まだ、テーブルがありません", cols: null, rows: [], note: "▶ 次へ を押すと、SQLを1つずつ実行します。表が、どう変わるかを見ます。" },
    { k: "ddl", sql: "CREATE TABLE works (id INTEGER, title TEXT);", cols: ["id", "title"], rows: [], note: "<b>DDL</b>：表の<b>構造</b>ができました。中身（データ）は、まだ空です。" },
    { k: "dml", sql: "INSERT INTO works VALUES (1, 'メモ帳アプリ');", cols: ["id", "title"], rows: [[1, "メモ帳アプリ"]], hit: 0, note: "<b>DML</b>：<b>中身</b>（1行）が増えました。表の構造は、そのままです。" },
    { k: "dml", sql: "INSERT INTO works VALUES (2, 'ポートフォリオ');", cols: ["id", "title"], rows: [[1, "メモ帳アプリ"], [2, "ポートフォリオ"]], hit: 1, note: "<b>DML</b>：もう1行、増えました。" },
    { k: "dml", sql: "UPDATE works SET title = 'ポートフォリオサイト'\nWHERE id = 2;", cols: ["id", "title"], rows: [[1, "メモ帳アプリ"], [2, "ポートフォリオサイト"]], hit: 1, note: "<b>DML</b>：既存の行の<b>値</b>が、書き換わりました。" },
    { k: "dml", sql: "DELETE FROM works WHERE id = 1;", cols: ["id", "title"], rows: [[2, "ポートフォリオサイト"]], note: "<b>DML</b>：1行が、<b>削除</b>されました。" },
    { k: "ddl", sql: "ALTER TABLE works ADD COLUMN date TEXT;", cols: ["id", "title", "date"], rows: [[2, "ポートフォリオサイト", null]], note: "<b>DDL</b>：表の<b>構造</b>が変わり、列（date）が増えました。既存の行の値は、NULLです。" },
    { k: "ddl", sql: "DROP TABLE works;", cols: null, rows: [], note: "<b>DDL</b>：<b>テーブルごと</b>、なくなりました（データも、いっしょに消えます）。" },
  ];
  let di = 0;
  const ddl = h(`<div class="wb"><div class="wb-title">🧱 DDL と DML：「表の枠」を変えるのか、「中身」を変えるのか</div>
    <div><span class="sq-badge ddl">DDL</span>表の構造を作る・変える・消す　<span class="sq-badge dml">DML</span>表の中身（データ）を扱う</div>
    <pre class="wb-code" style="margin:8px 0"></pre><div class="sq-ddl-tbl" style="min-height:110px"></div><div class="wb-caption"></div>
    <div class="wb-ctl"><button class="back">◁ 戻る</button><button class="main fwd">次へ ▷</button><button class="rst">↺ 最初から</button><span class="wb-step"></span></div></div>`);
  const drawDdl = () => {
    const s = ddlSteps[di];
    ddl.querySelector("pre").innerHTML = (s.k ? `<span class="sq-badge ${s.k}">${s.k.toUpperCase()}</span>` : "") + esc(s.sql);
    ddl.querySelector(".sq-ddl-tbl").innerHTML = s.cols ? table("works", s.cols, s.rows, (r, i) => (i === s.hit ? "used" : "")) : '<div class="wb-sub" style="padding:30px 0;text-align:center">（テーブルが、ありません）</div>';
    ddl.querySelector(".wb-caption").innerHTML = s.note;
    ddl.querySelector(".wb-step").textContent = di ? `${di} / ${ddlSteps.length - 1}` : "";
  };
  ddl.querySelector(".fwd").onclick = () => { di = Math.min(ddlSteps.length - 1, di + 1); drawDdl(); };
  ddl.querySelector(".back").onclick = () => { di = Math.max(0, di - 1); drawDdl(); };
  ddl.querySelector(".rst").onclick = () => { di = 0; drawDdl(); };
  drawDdl();
  put(2, ddl, { after: "SQLの文の種類", tag: "table" });

  /* ---------- 3. NULL：0・空の文字列・NULL は、別のもの ---------- */
  const nullRows = [[1, "a"], [2, null], [3, ""]];
  const nullConds = [
    { sql: "note = 'a'", hit: [1], why: "<code>'a'</code>と等しいのは、1行目だけです。" },
    { sql: "note <> 'a'", hit: [3], why: "「<code>'a'</code>でない」のは、3行目（空の文字列）だけ。<b>NULLの行は、出てきません</b>（NULLとは、比べられないため）。" },
    { sql: "note = NULL", hit: [], why: "<b>どの行も、当てはまりません</b>。NULLは、<code>=</code>では比べられないからです。" },
    { sql: "note IS NULL", hit: [2], why: "NULLかどうかは、<code>IS NULL</code>で調べます。2行目だけが、当てはまります。" },
    { sql: "note IS NOT NULL", hit: [1, 3], why: "NULLでない行は、1行目と3行目。<b>空の文字列は、NULLではありません</b>。" },
  ];
  const nul = h(`<div class="wb"><div class="wb-title">🕳️ NULL：「0」「空の文字列」「NULL」は、別のもの</div>
    <div class="sq-cards"><div class="wb-card blue"><div class="wb-big">0</div><small>数字の<b>ゼロ</b>という値</small></div>
      <div class="wb-card green"><div class="wb-big">''</div><small><b>空の文字列</b>という値（文字が0個）</small></div>
      <div class="wb-card gray"><div class="wb-big">NULL</div><small><b>値が無い</b>・わからない</small></div></div>
    <div>👇 <code>WHERE</code>の条件を選ぶと、当てはまる行が光ります</div><div class="sq-chips"></div>
    <div class="sq-pair"><div class="sq-nt"></div><div class="sq-note" style="flex:1 1 240px"></div></div></div>`);
  nul.querySelector(".sq-chips").innerHTML = nullConds.map((c, i) => `<button data-i="${i}">WHERE ${esc(c.sql)}</button>`).join("");
  const drawNull = (i) => {
    const c = nullConds[i];
    nul.querySelectorAll(".sq-chips button").forEach((b, k) => b.classList.toggle("on", k === i));
    nul.querySelector(".sq-nt").innerHTML = table("memos（note列は、NULLを許す）", ["id", "note"], nullRows, (r) => (c.hit.includes(r[0]) ? "hit" : "dim"));
    nul.querySelector(".sq-note").innerHTML = `<b>${c.hit.length}行</b>が当てはまります。${c.why}`;
  };
  nul.querySelectorAll(".sq-chips button").forEach((b) => (b.onclick = () => drawNull(+b.dataset.i)));
  drawNull(0);
  put(3, nul, { after: "NULLとは", tag: "pre" });

  /* ---------- 3. 制約：守れない値は、拒否される ---------- */
  const consInit = () => [["work", "お仕事のご相談"], ["feedback", "作品へのご感想"], ["other", "その他"]];
  let consRows = consInit();
  const cons = h(`<div class="wb"><div class="wb-title">🚧 制約：おかしなデータを入れようとすると？（<code>code</code>は<code>PRIMARY KEY</code>、<code>label</code>は<code>NOT NULL</code>）</div>
    <div class="wb-sub">ボタンを押すと、そのINSERTを実行します。</div>
    <div class="sq-chips">
      <button data-a="news">INSERT ('news', 'ニュース')</button>
      <button data-a="dup">INSERT ('work', 'お仕事')</button>
      <button data-a="nul">INSERT ('memo', NULL)</button>
      <button data-a="rst">↺ 最初から</button></div>
    <div class="sq-pair"><div class="sq-ct"></div><div class="sq-note" style="flex:1 1 240px">👆 ボタンを押してください</div></div></div>`);
  const drawCons = () => (cons.querySelector(".sq-ct").innerHTML = table("categories", ["code 🔑", "label（NOT NULL）"], consRows));
  cons.querySelectorAll(".sq-chips button").forEach((b) => (b.onclick = () => {
    const note = cons.querySelector(".sq-note"), a = b.dataset.a;
    if (a === "rst") { consRows = consInit(); note.className = "sq-note"; note.textContent = "👆 ボタンを押してください"; return drawCons(); }
    const row = a === "nul" ? ["memo", null] : a === "dup" ? ["work", "お仕事"] : ["news", "ニュース"];
    if (row[1] === null) { note.className = "sq-note ng"; note.innerHTML = "❌ エラー：<code>NOT NULL constraint failed: categories.label</code><br><small>NULLは許されないので、<b>拒否</b>されました。表は、変わっていません。</small>"; }
    else if (consRows.some((r) => r[0] === row[0])) { note.className = "sq-note ng"; note.innerHTML = "❌ エラー：<code>UNIQUE constraint failed: categories.code</code><br><small>主キーは<b>重なってはいけない</b>ので、拒否されました。表は、変わっていません。</small>"; }
    else { consRows.push(row); note.className = "sq-note ok"; note.innerHTML = "✅ 追加できました（制約を、すべて守っています）。"; }
    drawCons();
  }));
  drawCons();
  put(3, cons, { after: "制約", tag: "table" });

  /* ---------- 5. SELECT：WHERE で絞り、ORDER BY で並べる ---------- */
  const works = [[1, "メモ帳アプリ", "2026-09", "JavaScript,Python"], [2, "ポートフォリオサイト", "2026-08", "HTML/CSS,JavaScript"], [3, "カフェのランディングページ", "2026-07", "HTML/CSS"], [4, "タイピング練習ゲーム", "2026-06", "JavaScript"], [5, "蔵書管理ツール", "2026-05", "Python"]];
  const sel = h(`<div class="wb"><div class="wb-title">🔎 SELECT：条件で絞って、並べ替える。選ぶと、SQLと結果が変わります</div>
    <div class="wb-ctl"><label>WHERE（タグ）：<select class="s-tag"><option value="">指定しない</option><option>Python</option><option>JavaScript</option><option>HTML/CSS</option></select></label>
      <label>ORDER BY：<select class="s-ord"><option value="">指定しない</option><option value="DESC">date の新しい順（DESC）</option><option value="ASC">date の古い順（ASC）</option></select></label></div>
    <pre class="wb-code s-sql" style="margin:8px 0"></pre>
    <div class="sq-pair"><div class="s-src"></div><div><div style="font-weight:bold;color:#1864ab">⬇ 結果</div><div class="s-res"></div></div></div><div class="sq-note s-note"></div></div>`);
  const drawSel = () => {
    const tag = sel.querySelector(".s-tag").value, ord = sel.querySelector(".s-ord").value;
    const ok = (r) => !tag || r[3].split(",").includes(tag);
    let res = works.filter(ok); if (ord) res = [...res].sort((a, b) => (ord === "DESC" ? b[2].localeCompare(a[2]) : a[2].localeCompare(b[2])));
    sel.querySelector(".s-sql").textContent = "SELECT title, date\nFROM works" + (tag ? `\nWHERE tags LIKE '%${tag}%'` : "") + (ord ? `\nORDER BY date ${ord}` : "") + ";";
    sel.querySelector(".s-src").innerHTML = `<table class="wb-tbl"><caption>works（元の表）</caption><tr><th>id</th><th>title</th><th>date</th><th>tags</th><th>WHERE</th></tr>${works.map((r) => `<tr class="${ok(r) ? "" : "dim"}">${r.map((v) => cell(v)).join("")}<td class="${ok(r) ? "mark-ok" : "mark-ng"}">${ok(r) ? "✔" : "✖"}</td></tr>`).join("")}</table>`;
    sel.querySelector(".s-res").innerHTML = table(`結果（${res.length}行）`, ["title", "date"], res.map((r) => [r[1], r[2]]));
    sel.querySelector(".s-note").innerHTML = "<b>WHERE</b>は「どの行を使うか」、<b>SELECT</b>は「どの列を出すか」、<b>ORDER BY</b>は「どの順に並べるか」を決めます。" + (ord ? "" : " <b>ORDER BY</b>を書かないと、順番は決まっていません（たまたま、id順に見えているだけです）。");
  };
  sel.querySelectorAll("select").forEach((s) => (s.onchange = drawSel));
  drawSel();
  put(5, sel, { after: "条件の書き方", tag: "table" });

  /* ---------- 7. なぜテーブルを分けるのか（正規化） ---------- */
  const normA = () => [["佐藤 花子", "お仕事のご相談"], ["鈴木 一郎", "作品へのご感想"], ["高橋 健", "お仕事のご相談"], ["田中 美咲", "その他"]];
  let nA = normA(), nB = [["work", "お仕事のご相談"], ["feedback", "作品へのご感想"], ["other", "その他"]], changedA = new Set(), changedB = new Set();
  const norm = h(`<div class="wb"><div class="wb-title">✂️ テーブルを分けると、何が楽になる？</div>
    <div class="wb-ctl"><button class="main n-go">「お仕事のご相談」を「お仕事のご依頼」に変更する</button><button class="n-rst">↺ 最初から</button></div>
    <div class="sq-pair" style="margin-top:8px"><div><b>① 分けない</b>（名前を、毎回書く）<div class="n-a"></div><div class="sq-note n-na"></div></div>
    <div><b>② 分ける</b>（名前は1か所、行はコードで指す）<div class="sq-pair"><div class="n-b1"></div><div class="n-b2"></div></div><div class="sq-note n-nb"></div></div></div></div>`);
  const drawNorm = () => {
    norm.querySelector(".n-a").innerHTML = table("contacts", ["name", "label"], nA, (r, i) => (changedA.has(i) ? "pend-chg" : ""));
    const codes = { 0: "work", 1: "feedback", 2: "work", 3: "other" };
    norm.querySelector(".n-b1").innerHTML = table("contacts", ["name", "category"], nA.map((r, i) => [r[0], codes[i]]));
    norm.querySelector(".n-b2").innerHTML = table("categories", ["code", "label"], nB, (r, i) => (changedB.has(i) ? "pend-chg" : ""));
    norm.querySelector(".n-na").innerHTML = changedA.size ? `書き換えた箇所：<span class="sq-count">${changedA.size}か所</span><br><small>お問い合わせが1,000件あって、半分が同じ種別なら、<b>500か所</b>。書き忘れや、書き間違いも起きます。</small>` : "";
    norm.querySelector(".n-nb").innerHTML = changedB.size ? `書き換えた箇所：<span class="sq-count">${changedB.size}か所</span><br><small>お問い合わせが何件あっても、<b>1か所</b>で済みます。</small>` : "";
  };
  norm.querySelector(".n-go").onclick = () => { nA = nA.map((r, i) => { if (r[1] === "お仕事のご相談") { changedA.add(i); return [r[0], "お仕事のご依頼"]; } return r; }); nB = nB.map((r, i) => { if (r[0] === "work") { changedB.add(i); return [r[0], "お仕事のご依頼"]; } return r; }); drawNorm(); };
  norm.querySelector(".n-rst").onclick = () => { nA = normA(); nB = [["work", "お仕事のご相談"], ["feedback", "作品へのご感想"], ["other", "その他"]]; changedA = new Set(); changedB = new Set(); drawNorm(); };
  drawNorm();
  put(7, norm, { after: "なぜ、テーブルを分けるのか", tag: "ul" });

  /* ---------- 7. 外部キーと JOIN ---------- */
  const fkCats = [["work", "お仕事のご相談"], ["feedback", "作品へのご感想"], ["other", "その他"]];
  const fkBase = [[1, "佐藤 花子", "work"], [2, "鈴木 一郎", "feedback"], [3, "高橋 健", "work"], [4, "田中 美咲", "other"]];
  let fkRows = [...fkBase], joined = false;
  const fk = h(`<div class="wb"><div class="wb-title">🔗 外部キーとJOIN：行にカーソルを合わせると、つながる相手が光ります</div>
    <div class="wb-ctl"><button class="main f-join">JOIN を実行する</button><label><input type="checkbox" class="f-bad"> <code>category</code>が<code>'nothing'</code>の行も入れてみる</label><button class="f-rst">↺ 最初から</button></div>
    <div class="sq-pair" style="margin-top:8px"><div class="f-con"></div><div style="align-self:center;font-weight:bold;color:#e8590c">category ──▶ code<br><small style="color:#495057;font-weight:normal">外部キー</small></div><div class="f-cat"></div></div>
    <pre class="wb-code" style="margin:8px 0">SELECT contacts.name, categories.label\nFROM contacts\nJOIN categories ON contacts.category = categories.code;</pre>
    <div class="f-res"></div><div class="sq-note f-note"></div></div>`);
  const tblFk = (cap, cols, rows, codeIdx, attr) => `<table class="wb-tbl"><caption>${cap}</caption><tr>${cols.map((c) => `<th>${c}</th>`).join("")}</tr>${rows.map((r) => `<tr ${attr}="${r[codeIdx]}">${r.map((v, i) => `<td class="${i === codeIdx ? "fk-c-" + r[codeIdx] : ""}">${esc(v)}</td>`).join("")}</tr>`).join("")}</table>`;
  const drawFk = () => {
    fk.querySelector(".f-con").innerHTML = tblFk("contacts", ["id", "name", "category"], fkRows, 2, "data-con");
    fk.querySelector(".f-cat").innerHTML = tblFk("categories", ["code", "label"], fkCats, 0, "data-code");
    const res = joined ? fkRows.filter((r) => fkCats.some((c) => c[0] === r[2])).map((r) => [r[1], fkCats.find((c) => c[0] === r[2])[1], r[2]]) : [];
    fk.querySelector(".f-res").innerHTML = joined ? `<table class="wb-tbl"><caption>JOINの結果（${res.length}行）</caption><tr><th>name</th><th>label</th></tr>${res.map((r) => `<tr><td class="fk-c-${r[2]}">${esc(r[0])}</td><td class="fk-c-${r[2]}">${esc(r[1])}</td></tr>`).join("")}</table>` : "";
    const lost = joined ? fkRows.length - res.length : 0;
    fk.querySelector(".f-note").className = "sq-note f-note" + (lost ? " ng" : "");
    fk.querySelector(".f-note").innerHTML = joined ? (lost ? `⚠️ 相手（<code>categories</code>）がいない行は、<b>結果に出ません</b>（${lost}行が、消えました）。SQLiteは、初期状態では、外部キーの確認が働かないので、このような行も入ってしまいます。<code>PRAGMA foreign_keys = ON;</code>にすると、入れる時点で、拒否されます。` : "<code>contacts.category</code>と<code>categories.code</code>が<b>同じ行どうし</b>が、つながって、1つの表になりました。") : "👆 「JOIN を実行する」を押してください";
    fk.querySelectorAll("[data-con]").forEach((tr) => { tr.onmouseenter = () => fk.querySelectorAll(`[data-code="${tr.dataset.con}"]`).forEach((x) => x.classList.add("fk-on")); tr.onmouseleave = () => fk.querySelectorAll(".fk-on").forEach((x) => x.classList.remove("fk-on")); });
    fk.querySelectorAll("[data-code]").forEach((tr) => { tr.onmouseenter = () => fk.querySelectorAll(`[data-con="${tr.dataset.code}"]`).forEach((x) => x.classList.add("fk-on")); tr.onmouseleave = () => fk.querySelectorAll(".fk-on").forEach((x) => x.classList.remove("fk-on")); });
  };
  fk.querySelector(".f-join").onclick = () => { joined = true; drawFk(); };
  fk.querySelector(".f-bad").onchange = (e) => { fkRows = e.target.checked ? [...fkBase, [5, "山本 次郎", "nothing"]] : [...fkBase]; drawFk(); };
  fk.querySelector(".f-rst").onclick = () => { fk.querySelector(".f-bad").checked = false; fkRows = [...fkBase]; joined = false; drawFk(); };
  drawFk();
  put(7, fk, { after: "JOIN", tag: "table" });

  /* ---------- 8. commit と rollback ---------- */
  const txInit = () => [{ id: 1, text: "サイトを公開しました" }, { id: 2, text: "作品を追加しました" }];
  let committed = txInit(), working = txInit().map((r) => ({ ...r })), nextId = 3;
  const tx = h(`<div class="wb"><div class="wb-title">💾 commit と rollback：変更は、確定するまで「仮」</div>
    <div class="wb-ctl"><button data-a="ins">INSERT（追加）</button><button data-a="upd">UPDATE（更新）</button><button data-a="del">DELETE（削除）</button><span style="width:14px"></span><button class="main" data-a="commit">✅ commit（確定）</button><button data-a="rollback">↩ rollback（取り消し）</button></div>
    <div class="sq-pair" style="margin-top:8px"><div><div class="tx-db"></div><div class="wb-sub">データベースに、<b>保存されている</b>内容</div></div>
    <div style="align-self:center;font-size:22px">🔄</div><div><div class="tx-work"></div><div class="wb-sub">いま、<b>作業中</b>の内容（まだ仮）</div></div></div><div class="sq-note tx-note"></div></div>`);
  const drawTx = (msg) => {
    tx.querySelector(".tx-db").innerHTML = table("📦 データベース（確定済み）", ["id", "text"], committed.map((r) => [r.id, r.text]));
    tx.querySelector(".tx-work").innerHTML = `<table class="wb-tbl"><caption>✏️ 作業中（仮）</caption><tr><th>id</th><th>text</th></tr>${working.map((r) => `<tr class="${r.st ? "pend-" + r.st : ""}"><td>${r.id}</td><td>${esc(r.text)}</td></tr>`).join("")}</table>`;
    const pending = working.some((r) => r.st);
    tx.querySelector(".tx-note").className = "sq-note tx-note" + (msg && msg.ok ? " ok" : "");
    tx.querySelector(".tx-note").innerHTML = msg ? msg.t : pending ? "いまの変更は、まだ<b>仮</b>です。<b>commit</b>で確定するか、<b>rollback</b>で取り消します。" : "👆 INSERT・UPDATE・DELETEを押して、変更してみましょう。";
  };
  tx.querySelectorAll("button").forEach((b) => (b.onclick = () => {
    const a = b.dataset.a;
    if (a === "ins") working.push({ id: nextId++, text: "新しいお知らせ", st: "new" });
    else if (a === "upd") { const r = working.find((x) => x.st !== "del"); if (r) { r.text = r.text.replace(/（更新）$/, "") + "（更新）"; if (!r.st) r.st = "chg"; } }
    else if (a === "del") { const r = [...working].reverse().find((x) => x.st !== "del" && x.st !== "new"); if (r) r.st = "del"; }   // 確定済みの行の、いちばん後ろを削除（仮）にする
    else if (a === "commit") { committed = working.filter((r) => r.st !== "del").map((r) => ({ id: r.id, text: r.text })); working = committed.map((r) => ({ ...r })); return drawTx({ ok: 1, t: "✅ <b>commit</b>：変更が確定して、データベースに<b>保存</b>されました。" }); }
    else if (a === "rollback") { working = committed.map((r) => ({ ...r })); return drawTx({ ok: 1, t: "↩ <b>rollback</b>：確定していない変更を、<b>すべて取り消しました</b>（データベースは、変わっていません）。" }); }
    drawTx();
  }));
  drawTx();
  put(8, tx, { after: "変更の「確定」", tag: "table" });
})();
