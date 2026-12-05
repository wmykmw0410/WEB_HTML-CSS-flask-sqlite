/* deploy：debugの危険・アクセスの取り次ぎ・秘密の値の置き場所・SQLiteが消える・DBのURL・公開の流れ・マイグレーション を、図で説明する */
(function () {
  const { h, put, makeFlow, explorer, sleep } = WB;
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const holder = () => document.createElement("div");

  /* ---------- 1. debug=True の危険 ---------- */
  const dg = h(`<div class="wb"><div class="wb-title">🧯 エラーが起きたとき、ブラウザに何が見える？（<code>debug</code>の設定を選びます）</div>
    <div class="sq-chips"><button data-d="1" class="on">debug=True（開発用）</button><button data-d="0">debug=False（本番用）</button></div>
    <div class="wb-card gray" style="text-align:left;background:#fff"><div class="d-view"></div></div><div class="sq-note d-note"></div></div>`);
  const drawD = (d) => {
    dg.querySelectorAll(".sq-chips button").forEach((b) => b.classList.toggle("on", (b.dataset.d === "1") === !!d));
    dg.querySelector(".d-view").innerHTML = d ? `<div style="color:#c92a2a;font-weight:bold">KeyError: 99</div><pre class="wb-code" style="margin:4px 0">File "app.py", line 14, in work_detail\n    return WORKS[work_id]            ← あなたのコード\nFile "config.py", line 3\n    SECRET_KEY = 'dev-secret-key'    ← 秘密の値まで、見えてしまう</pre><div style="background:#fff3bf;padding:2px 8px;border-radius:6px">🖥️ 画面の中で、<b>Pythonのコードを、実行できる</b>デバッガが、使える状態です</div>` : `<div style="font-size:20px;font-weight:bold">Internal Server Error</div><div>The server encountered an internal error and was unable to complete your request.</div>`;
    const n = dg.querySelector(".d-note"); n.className = "sq-note d-note " + (d ? "ng" : "ok");
    n.innerHTML = d ? "❌ <b>プログラムの中身（コード・変数・秘密の値）が、見えます</b>。悪意のある人に、攻撃の手がかりを与え、<b>外部からコードを実行される</b>危険もあります。<b>公開では、使いません</b>。" : "✅ 利用者には、<b>簡単なエラーだけ</b>が見えます。詳しい原因は、サービスの<b>ログ</b>で確かめます。";
  };
  dg.querySelectorAll(".sq-chips button").forEach((b) => (b.onclick = () => drawD(b.dataset.d === "1"))); drawD(true);
  put(1, dg, "end");

  /* ---------- 2. アクセスの取り次ぎ ---------- */
  const fph = holder(); put(2, fph, "afterPre:2");
  makeFlow(fph, {
    title: "🔁 1回のアクセスは、どう取り次がれる？",
    nodes: [{ id: "b", emoji: "💻", name: "ブラウザ", sub: "https://example.com/works" }, { id: "w", emoji: "🛡️", name: "Webサーバー", sub: "HTTPSの処理・取り次ぎ" }, { id: "g", emoji: "🐍", name: "Gunicorn + Flask", sub: "Pythonのアプリ" }, { id: "d", emoji: "🗄️", name: "データベース", sub: "PostgreSQLなど" }],
    steps: [
      { text: "ブラウザが、<b>HTTPS</b>（暗号化された通信）で、リクエストを送ります。", run: async (a) => { a.mark("b"); await a.send("b", "w", "🔒✉️", "GET /works"); } },
      { text: "<b>Webサーバー</b>が、暗号を解いて、リクエストを<b>Gunicorn</b>に取り次ぎます。", run: async (a) => { a.mark("w"); a.say("w", "暗号を解く"); await sleep(900); await a.send("w", "g", "✉️", "GET /works"); } },
      { text: "Gunicornが、<b>Flaskのアプリ</b>を呼び出し、ビュー関数が動きます。必要なら、<b>データベース</b>に問い合わせます。", run: async (a) => { a.mark("g"); await a.send("g", "d", "📝", "SELECT …"); a.mark("d"); await a.send("d", "g", "▦", "行"); } },
      { text: "Flaskが、レスポンスを作ります。Gunicorn → Webサーバー → ブラウザの順に、<b>来た道を戻って</b>、届きます。", run: async (a) => { a.mark("g"); await a.send("g", "w", "📄", "200 OK + HTML"); a.mark("w"); await a.send("w", "b", "🔒📄", "暗号化して返す"); a.say("b", "表示できた！"); } },
    ],
  });

  /* ---------- 3. 秘密の値は、どこに置く？ ---------- */
  const sc = h(`<div class="wb"><div class="wb-title">🔑 秘密の値（<code>SECRET_KEY</code>）を、コードに書くと、環境変数で渡すと？</div>
    <div class="sq-chips"><button data-m="code" class="on">コードに、書く</button><button data-m="env">環境変数で、渡す</button></div>
    <div class="sq-pair"><div style="flex:1 1 280px"><b>📄 GitHubに置いたコード（誰でも読める）</b><pre class="wb-code s-code" style="margin-top:4px"></pre></div><div style="flex:1 1 260px"><b>🖥️ 本番のサーバーの設定画面（自分だけが見られる）</b><pre class="wb-code s-env" style="margin-top:4px"></pre></div></div><div class="sq-note s-note"></div></div>`);
  const drawS = (m) => {
    sc.querySelectorAll(".sq-chips button").forEach((b) => b.classList.toggle("on", b.dataset.m === m));
    sc.querySelector(".s-code").textContent = m === "code" ? "app.config['SECRET_KEY'] = 'k8s9-x7a2-real-secret'" : "app.config['SECRET_KEY'] = os.environ['SECRET_KEY']";
    sc.querySelector(".s-env").textContent = m === "code" ? "（設定する必要が、ありません）" : "SECRET_KEY = k8s9-x7a2-real-secret\nDATABASE_URL = postgresql://…";
    const n = sc.querySelector(".s-note"); n.className = "sq-note s-note " + (m === "code" ? "ng" : "ok");
    n.innerHTML = m === "code" ? "❌ コードをGitHubに置くと、<b>秘密の値も、誰にでも読めてしまいます</b>。見つかると、<b>Cookieの署名を偽造される</b>など、なりすましに使われます。" : "✅ コードには、<b>名前だけ</b>が書かれています。値は、<b>サーバーの設定</b>にだけあるので、コードが見られても、漏れません。開発と本番で、値を<b>変えられる</b>のも利点です。";
  };
  sc.querySelectorAll(".sq-chips button").forEach((b) => (b.onclick = () => drawS(b.dataset.m))); drawS("code");
  put(3, sc, { after: "コードに書くと、どうなるか", tag: "p" });

  /* ---------- 5. SQLiteのファイルは、消えることがある ---------- */
  const rows0 = () => ["お知らせA", "お知らせB"];
  const st = { a: rows0(), b: rows0() };
  const sq = h(`<div class="wb"><div class="wb-title">♻️ サービスを再デプロイ（作り直し）したとき、データはどうなる？</div>
    <div class="wb-ctl"><button class="q-add">➕ お知らせを、1件追加する</button><button class="main q-deploy">🚀 再デプロイする</button><button class="q-rst">↺ 最初から</button></div>
    <div class="sq-pair" style="align-items:stretch"><div class="wb-card blue" style="flex:1 1 260px;text-align:left"><b>① SQLite（アプリと同じ場所のファイル）</b><div class="q-a"></div></div>
    <div class="wb-card green" style="flex:1 1 260px;text-align:left"><b>② 外部のデータベース（PostgreSQLなど）</b><div class="q-b"></div></div></div><div class="sq-note q-note"></div></div>`);
  const drawQ = (msg, cls) => {
    const lst = (rows) => `<ul style="margin:6px 0">${rows.map((r) => `<li>${esc(r)}</li>`).join("") || "<li style='color:#868e96'>（データが、ありません）</li>"}</ul>`;
    sq.querySelector(".q-a").innerHTML = lst(st.a); sq.querySelector(".q-b").innerHTML = lst(st.b);
    const n = sq.querySelector(".q-note"); n.className = "sq-note q-note " + (cls || ""); n.innerHTML = msg || "👆 追加してから、再デプロイしてみましょう。";
  };
  sq.querySelector(".q-add").onclick = () => { const t = `お知らせ${String.fromCharCode(65 + st.b.length)}（追加）`; st.a.push(t); st.b.push(t); drawQ(); };
  sq.querySelector(".q-deploy").onclick = () => { st.a = []; drawQ("🚀 再デプロイしました。<b>①のSQLiteのデータは、消えました</b>（ファイルごと、作り直されたため）。<b>②の外部データベースは、アプリとは別の場所にあるので、残っています</b>。", "ng"); };
  sq.querySelector(".q-rst").onclick = () => { st.a = rows0(); st.b = rows0(); drawQ(); }; drawQ();
  put(5, sq, { after: "SQLiteのファイルは、消えることがある", tag: "p" });

  /* ---------- 5. データベースのURLの読み方 ---------- */
  put(5, explorer("🔗 接続URLの部分の名前：クリックして、説明を見ましょう", [
    [{ t: "postgresql", k: "d" }, "://", { t: "appuser", k: "u" }, ":", { t: "s3cret", k: "p" }, "@", { t: "db.example.com", k: "h" }, ":", { t: "5432", k: "o" }, "/", { t: "mysite", k: "n" }],
  ], {
    d: [1, "DBMSの種類", "どのデータベースか。<code>postgresql</code>・<code>sqlite</code>・<code>mysql</code>など。古いサービスは<code>postgres://</code>と書くので、SQLAlchemy用に<code>postgresql://</code>へ直します。"],
    u: [2, "ユーザー名", "データベースに、<b>誰として</b>接続するか。"],
    p: [3, "パスワード", "<b>秘密の値</b>です。コードには書かず、<b>環境変数</b>で渡します。ログに出すときは、<code>***</code>に隠します。"],
    h: [4, "ホスト", "データベースの<b>あるコンピュータ</b>の名前。"],
    o: [5, "ポート", "データベースの<b>入り口の番号</b>（PostgreSQLは、ふつう5432）。"],
    n: [6, "データベース名", "そのサーバーの中の、<b>どのデータベースか</b>。"],
  }), { after: "接続のURLの読み方", tag: "p" });

  /* ---------- 6. 公開の流れ ---------- */
  const dph = holder(); put(6, dph, "end");
  makeFlow(dph, {
    title: "🚀 公開までの流れ：コードを送ると、サービスが、動かしてくれます",
    nodes: [{ id: "pc", emoji: "💻", name: "自分のパソコン", sub: "コードを書く" }, { id: "gh", emoji: "🐙", name: "GitHub", sub: "コードの置き場所" }, { id: "pa", emoji: "☁️", name: "公開サービス", sub: "PaaSなど" }, { id: "us", emoji: "🌐", name: "利用者", sub: "URLを開く" }],
    steps: [
      { text: "コードを、<b>GitHubに送り</b>（push）ます。<code>.env</code>や<code>instance/</code>は、<code>.gitignore</code>で除きます。", run: async (a) => { a.mark("pc"); await a.send("pc", "gh", "📦", "git push"); } },
      { text: "サービスが、GitHubの<b>変更を受け取り</b>ます。", run: async (a) => { a.mark("gh"); await a.send("gh", "pa", "📦", "新しいコード"); } },
      { text: "サービスが、<code>requirements.txt</code>を読んで<b>ライブラリを入れ</b>（<code>pip install</code>）、<b>起動コマンド</b>（<code>gunicorn wsgi:app</code>）で動かします。<b>環境変数</b>は、サービスの設定から、渡されます。", run: async (a) => { a.mark("pa"); a.say("pa", "pip install → gunicorn wsgi:app"); await sleep(1500); } },
      { text: "<b>公開用のURL</b>（HTTPS）が発行されて、利用者が、ブラウザで開けるようになります。", run: async (a) => { a.mark("pa"); await a.send("us", "pa", "✉️", "https://…/works"); await a.send("pa", "us", "📄", "200 OK"); a.say("us", "見られた！"); } },
    ],
  });

  /* ---------- 8. 列を足したいとき：3つのやり方 ---------- */
  const mg = h(`<div class="wb"><div class="wb-title">🧱 すでにデータが入っているテーブルに、列（<code>is_featured</code>）を足したいとき</div>
    <div class="sq-chips"><button data-m="drop">① データベースを消して、作り直す</button><button data-m="create">② <code>db.create_all()</code>だけ</button><button data-m="migrate" class="on">③ マイグレーション（<code>migrate</code> → <code>upgrade</code>）</button></div>
    <div class="sq-pair"><div class="g-before"></div><div style="align-self:center;font-size:22px">➡</div><div class="g-after"></div></div><div class="sq-note g-note"></div></div>`);
  const before = [[1, "メモ帳アプリ"], [2, "ポートフォリオサイト"]];
  const tbl = (cap, cols, rows, cls) => `<table class="wb-tbl"><caption>${cap}</caption><tr>${cols.map((c) => `<th>${c}</th>`).join("")}</tr>${rows.map((r) => `<tr class="${cls || ""}">${r.map((v) => `<td>${esc(v)}</td>`).join("")}</tr>`).join("") || `<tr><td colspan="${cols.length}" style="color:#868e96">（行が、ありません）</td></tr>`}</table>`;
  const drawM = (m) => {
    mg.querySelectorAll(".sq-chips button").forEach((b) => b.classList.toggle("on", b.dataset.m === m));
    mg.querySelector(".g-before").innerHTML = tbl("works（変更前）", ["id", "title"], before);
    const a = mg.querySelector(".g-after"), n = mg.querySelector(".g-note");
    if (m === "drop") { a.innerHTML = tbl("works（作り直した後）", ["id", "title", "is_featured"], []); n.className = "sq-note g-note ng"; n.innerHTML = "❌ 列は増えましたが、<b>データが、すべて消えました</b>。学習中なら、許されますが、<b>公開したサイトでは、できません</b>。"; }
    else if (m === "create") { a.innerHTML = tbl("works（変更なし）", ["id", "title"], before); n.className = "sq-note g-note ng"; n.innerHTML = "❌ <code>create_all()</code>は、<b>すでにあるテーブルを、変更しません</b>。列は増えず、モデルに<code>is_featured</code>があるので、<b>「そんな列は無い」というエラー</b>になります。"; }
    else { a.innerHTML = tbl("works（upgrade後）", ["id", "title", "is_featured"], before.map((r) => [...r, "0（False）"]), "pend-new"); n.className = "sq-note g-note ok"; n.innerHTML = "✅ <b>データを残したまま</b>、列だけが増えました。既存の行には、<code>server_default</code>の値が入ります。<br><small>手順は、<code>flask db migrate</code>で、<b>手順書（マイグレーションファイル）</b>を作り、<code>flask db upgrade</code>で、適用します。</small>"; }
  };
  mg.querySelectorAll(".sq-chips button").forEach((b) => (b.onclick = () => drawM(b.dataset.m))); drawM("migrate");
  put(8, mg, { after: "列を足したいとき、どうなるか", tag: "p" });
})();
