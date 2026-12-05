/* 06_flask_sqlalchemy：クラス↔テーブル・db.session（買い物かご）・ORMとSQLの対応・リレーションをたどる、を図で説明する */
(function () {
  const { h, put } = WB;
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const table = (cap, cols, rows, rowCls = () => "") => `<table class="wb-tbl"><caption>${cap}</caption><tr>${cols.map((c) => `<th>${c}</th>`).join("")}</tr>${rows.map((r, i) => `<tr class="${rowCls(r, i)}">${r.map((v) => `<td>${esc(v)}</td>`).join("")}</tr>`).join("")}</table>`;

  /* ---------- 1. クラス ↔ テーブル ---------- */
  const mp = h(`<div class="wb"><div class="wb-title">🪞 ORM：Pythonのクラスと、データベースのテーブルは、対応しています（ボタンで、対応する部分が光ります）</div>
    <div class="sq-chips"><button data-m="class" class="on">クラス ↔ テーブル</button><button data-m="attr">属性 ↔ 列</button><button data-m="pk">主キー</button><button data-m="obj">オブジェクト ↔ 行</button></div>
    <div class="sq-pair" style="align-items:flex-start"><div style="flex:1 1 300px"><b>🐍 Pythonのコード</b><pre class="wb-code" style="margin-top:4px"><span class="mc" data-m="class">class News(db.Model):</span>\n    <span class="mc" data-m="attr pk">id   = db.Column(db.Integer, primary_key=True)</span>\n    <span class="mc" data-m="attr">date = db.Column(db.String(10))</span>\n    <span class="mc" data-m="attr">text = db.Column(db.String(200))</span>\n\n<span class="mc" data-m="obj">news = News(date='2026-10-01', text='更新しました')</span></pre></div>
      <div style="align-self:center;font-size:22px">⇄</div>
      <div style="flex:1 1 280px"><b>🗄️ データベースのテーブル</b><table class="wb-tbl" style="margin-top:4px"><caption class="mc" data-m="class">テーブル：news</caption><tr><th class="mc" data-m="attr pk">id</th><th class="mc" data-m="attr">date</th><th class="mc" data-m="attr">text</th></tr><tr><td class="mc" data-m="obj pk">1</td><td class="mc" data-m="obj">2026-10-01</td><td class="mc" data-m="obj">更新しました</td></tr></table></div></div>
    <div class="sq-note mp-note"></div></div>`);
  const mpNote = { class: "<b>クラス</b>が、<b>テーブル</b>に対応します。<code>News</code>クラス = <code>news</code>テーブル。", attr: "クラスの<b>属性</b>（<code>date</code>・<code>text</code>）が、テーブルの<b>列</b>に対応します。", pk: "<code>primary_key=True</code>を付けた属性が、<b>主キー</b>です。追加すると、番号が自動で振られます。", obj: "クラスから作った<b>オブジェクト</b>1つが、テーブルの<b>1行</b>に対応します。<code>add</code>して<code>commit</code>すると、行として保存されます。" };
  const drawM = (m) => {
    mp.querySelectorAll(".sq-chips button").forEach((b) => b.classList.toggle("on", b.dataset.m === m));
    mp.querySelectorAll(".mc").forEach((e) => { const on = e.dataset.m.split(" ").includes(m); e.style.cssText = `border-radius:4px;padding:0 3px;transition:background .2s;${on ? "background:#ffe066;color:#000" : ""}`; });
    mp.querySelector(".mp-note").innerHTML = mpNote[m];
  };
  mp.querySelectorAll(".sq-chips button").forEach((b) => (b.onclick = () => drawM(b.dataset.m))); drawM("class");
  put(1, mp, "beforeTable");

  /* ---------- 4. db.session：買い物かご ---------- */
  const init = () => [{ id: 1, text: "このサイトを公開しました" }, { id: 2, text: "制作実績に追加しました" }];
  let committed = init(), working = init().map((r) => ({ ...r })), nextId = 3, sqlLog = [], codeLog = [];
  const ss = h(`<div class="wb"><div class="wb-title">🛒 <code>db.session</code>：commit するまで、データベースは変わりません</div>
    <div class="wb-ctl"><button data-a="add"><span style="font-family:monospace">db.session.add(News(...))</span></button><button data-a="upd"><span style="font-family:monospace">news.text = '更新'</span></button><button data-a="del"><span style="font-family:monospace">db.session.delete(news)</span></button><span style="width:10px"></span><button class="main" data-a="commit"><span style="font-family:monospace">db.session.commit()</span></button><button data-a="rollback"><span style="font-family:monospace">db.session.rollback()</span></button></div>
    <div class="sq-pair" style="margin-top:6px"><div class="s-work"></div><div style="align-self:center;font-size:20px">🛒 ➡ 💳 ➡</div><div class="s-db"></div></div>
    <b>実行したコード</b><pre class="wb-code s-code" style="min-height:2.4em"></pre><b>commit のときに、データベースで実行されるSQL</b><pre class="wb-code s-sql" style="min-height:2.4em"></pre><div class="sq-note s-note"></div></div>`);
  const draw = (msg) => {
    ss.querySelector(".s-work").innerHTML = `<table class="wb-tbl"><caption>🛒 session の中（まだ仮）</caption><tr><th>id</th><th>text</th></tr>${working.map((r) => `<tr class="${r.st ? "pend-" + r.st : ""}"><td>${r.id ?? "（未定）"}</td><td>${esc(r.text)}</td></tr>`).join("")}</table>`;
    ss.querySelector(".s-db").innerHTML = table("🗄️ データベース（確定済み）", ["id", "text"], committed.map((r) => [r.id, r.text]));
    ss.querySelector(".s-code").textContent = codeLog.slice(-4).join("\n"); ss.querySelector(".s-sql").textContent = sqlLog.join("\n");
    ss.querySelector(".s-note").className = "sq-note s-note" + (msg && msg.ok ? " ok" : "");
    ss.querySelector(".s-note").innerHTML = msg ? msg.t : working.some((r) => r.st) ? "🛒 いまの変更は、<b>session（かご）の中だけ</b>です。データベースは、まだ、変わっていません。" : "👆 コードを、順に押してみましょう。";
  };
  ss.querySelectorAll("button").forEach((b) => (b.onclick = () => {
    const a = b.dataset.a;
    if (a === "add") { working.push({ id: null, text: "新しいお知らせ", st: "new" }); codeLog.push("db.session.add(News(text='新しいお知らせ'))"); sqlLog = []; }
    else if (a === "upd") { const r = working.find((x) => x.st !== "del" && x.st !== "new"); if (r) { r.text = r.text.replace(/（更新）$/, "") + "（更新）"; r.st = r.st || "chg"; codeLog.push(`news.text = '…（更新）'   # id=${r.id}`); sqlLog = []; } }
    else if (a === "del") { const r = [...working].reverse().find((x) => x.st !== "del" && x.st !== "new"); if (r) { r.st = "del"; codeLog.push(`db.session.delete(news)   # id=${r.id}`); sqlLog = []; } }
    else if (a === "commit") {
      const sql = []; let id = Math.max(0, ...committed.map((r) => r.id));
      // SQLAlchemy は、INSERT → UPDATE → DELETE の順に、まとめて実行する
      working.filter((r) => r.st === "new").forEach((r) => sql.push(`INSERT INTO news (text) VALUES ('${r.text}');`));
      working.filter((r) => r.st === "chg").forEach((r) => sql.push(`UPDATE news SET text = '${r.text}' WHERE id = ${r.id};`));
      working.filter((r) => r.st === "del").forEach((r) => sql.push(`DELETE FROM news WHERE id = ${r.id};`));
      working.forEach((r) => { if (r.st === "new") r.id = ++id; });
      committed = working.filter((r) => r.st !== "del").map((r) => ({ id: r.id, text: r.text })); working = committed.map((r) => ({ ...r }));
      codeLog.push("db.session.commit()"); sqlLog = sql.length ? sql : ["（変更が無いので、何も実行されません）"];
      return draw({ ok: 1, t: "💳 <b>commit</b>：ためておいた変更が、<b>SQLとして実行</b>され、データベースに確定しました。" });
    } else if (a === "rollback") { working = committed.map((r) => ({ ...r })); codeLog.push("db.session.rollback()"); sqlLog = []; return draw({ ok: 1, t: "↩ <b>rollback</b>：かごを空に戻しました（データベースは、変わっていません）。" }); }
    draw();
  }));
  draw();
  put(4, ss, { after: "db.sessionは、買い物かご", tag: "table" });

  /* ---------- 4. ORMとSQLの対応 ---------- */
  const news = [[1, "2026-08-31", "このサイトを公開しました"], [2, "2026-09-20", "制作実績に追加しました"], [3, "2026-10-01", "タブ・モーダルを追加しました"]];
  const tr = [
    { py: "News.query.all()", sql: "SELECT * FROM news;", rows: news, note: "すべての行を、オブジェクトのリストで返します。" },
    { py: "News.query.order_by(News.date.desc()).all()", sql: "SELECT * FROM news\nORDER BY date DESC;", rows: [...news].reverse(), note: "<code>desc()</code>で、新しい順に並べます。" },
    { py: "News.query.filter(News.date >= '2026-09-01').all()", sql: "SELECT * FROM news\nWHERE date >= '2026-09-01';", rows: news.filter((r) => r[1] >= "2026-09-01"), note: "<code>filter</code>には、<code>News.date >= …</code>のような<b>式</b>を書きます。" },
    { py: "News.query.filter_by(id=2).first()", sql: "SELECT * FROM news\nWHERE id = 2 LIMIT 1;", rows: [news[1]], note: "<code>filter_by</code>は、<code>列=値</code>の形。<code>first()</code>は、最初の1件（無ければ<code>None</code>）。" },
    { py: "db.session.get(News, 2)", sql: "SELECT * FROM news\nWHERE id = 2;", rows: [news[1]], note: "<b>主キー</b>で、1件を取り出します（無ければ<code>None</code>）。" },
    { py: "News.query.count()", sql: "SELECT COUNT(*) FROM news;", rows: null, count: 3, note: "件数を返します（整数）。" },
  ];
  const tl = h(`<div class="wb"><div class="wb-title">🔀 ORMのコードは、どんなSQLになる？（選ぶと、対応するSQLと結果が出ます）</div><div class="sq-chips"></div>
    <div class="sq-pair"><div style="flex:1 1 280px"><b>🐍 ORM</b><pre class="wb-code t-py" style="margin-top:4px"></pre></div><div style="align-self:center;font-size:22px">➡</div><div style="flex:1 1 280px"><b>🗄️ 実行されるSQL（ほぼ、このような形）</b><pre class="wb-code t-sql" style="margin-top:4px"></pre></div></div><div class="t-res"></div><div class="sq-note t-note"></div></div>`);
  tl.querySelector(".sq-chips").innerHTML = tr.map((t, i) => `<button data-i="${i}">${esc(t.py.replace(/\(.*$/, "").replace("News.query.", "").replace("db.session.", "session."))}${i === 2 || i === 3 ? "" : ""}</button>`).join("");
  const drawT = (i) => { const t = tr[i]; tl.querySelectorAll(".sq-chips button").forEach((b, k) => b.classList.toggle("on", k === i)); tl.querySelector(".t-py").textContent = t.py; tl.querySelector(".t-sql").textContent = t.sql; tl.querySelector(".t-res").innerHTML = t.rows ? table(`結果（${t.rows.length}行）`, ["id", "date", "text"], t.rows) : `<div class="sq-note">結果：<b style="font-size:20px">${t.count}</b></div>`; tl.querySelector(".t-note").innerHTML = t.note; };
  tl.querySelectorAll(".sq-chips button").forEach((b) => (b.onclick = () => drawT(+b.dataset.i))); drawT(0);
  put(4, tl, { after: "ORMが作るSQL", tag: "table" });

  /* ---------- 6. リレーション：属性をたどる ---------- */
  const cats = [[1, "お仕事のご相談", "work"], [2, "作品へのご感想", "feedback"]];
  const cons = [[1, "佐藤 花子", 1], [2, "鈴木 一郎", 2], [3, "高橋 健", 1]];
  const rl = h(`<div class="wb"><div class="wb-title">🔗 リレーション：行を選ぶと、属性をたどった結果が分かります</div>
    <div class="sq-pair"><div class="r-con"></div><div class="r-cat"></div></div><pre class="wb-code r-code" style="margin:8px 0">（お問い合わせ、または種別の行を、クリックしてください）</pre><div class="sq-note r-note"></div></div>`);
  const clr = (id) => `fk-c-${cats.find((c) => c[0] === id)[2]}`;
  const drawR = (sel) => {
    rl.querySelector(".r-con").innerHTML = `<table class="wb-tbl"><caption>Contact（多）</caption><tr><th>id</th><th>name</th><th>category_id</th></tr>${cons.map((r) => `<tr data-con="${r[0]}" style="cursor:pointer" class="${sel && ((sel.k === "con" && sel.id === r[0]) || (sel.k === "cat" && sel.id === r[2])) ? "fk-on" : ""}"><td>${r[0]}</td><td>${r[1]}</td><td class="${clr(r[2])}">${r[2]}</td></tr>`).join("")}</table>`;
    rl.querySelector(".r-cat").innerHTML = `<table class="wb-tbl"><caption>Category（1）</caption><tr><th>id</th><th>label</th></tr>${cats.map((r) => `<tr data-cat="${r[0]}" style="cursor:pointer" class="${sel && ((sel.k === "cat" && sel.id === r[0]) || (sel.k === "con" && cons.find((c) => c[0] === sel.id)[2] === r[0])) ? "fk-on" : ""}"><td class="${clr(r[0])}">${r[0]}</td><td>${r[1]}</td></tr>`).join("")}</table>`;
    rl.querySelectorAll("[data-con]").forEach((e) => (e.onclick = () => drawR({ k: "con", id: +e.dataset.con }))); rl.querySelectorAll("[data-cat]").forEach((e) => (e.onclick = () => drawR({ k: "cat", id: +e.dataset.cat })));
    if (!sel) return;
    if (sel.k === "con") { const c = cons.find((x) => x[0] === sel.id), g = cats.find((x) => x[0] === c[2]); rl.querySelector(".r-code").textContent = `contact = db.session.get(Contact, ${c[0]})\ncontact.category.label   # → '${g[1]}'`; rl.querySelector(".r-note").innerHTML = `<b>多 → 1</b>：<code>contact.category</code>で、<b>1つの種別</b>（<code>${g[1]}</code>）を取り出せます。JOINは、書いていません。`; }
    else { const g = cats.find((x) => x[0] === sel.id), names = cons.filter((x) => x[2] === g[0]).map((x) => x[1]); rl.querySelector(".r-code").textContent = `category = db.session.get(Category, ${g[0]})\n[c.name for c in category.contacts]   # → ${JSON.stringify(names).replace(/"/g, "'")}`; rl.querySelector(".r-note").innerHTML = `<b>1 → 多</b>：<code>category.contacts</code>で、その種別の<b>お問い合わせのリスト</b>（${names.length}件）を取り出せます。`; }
  };
  drawR(null);
  put(6, rl, { after: "属性をたどって、取り出す", tag: "p" });
})();
