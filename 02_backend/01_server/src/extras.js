/* 01_server：リクエストとレスポンス・HTTPメッセージ・URL・住所とポート・ステータスコード・Flask の動きを、図とアニメーションで説明する */
(function () {
  const { h, put, makeFlow, explorer } = WB;
  const mount = (key, where, build) => { const ph = document.createElement("div"); put(key, ph, where); return build(ph); };

  /* ---------- 1. リクエストとレスポンス（アニメーション） ---------- */
  mount(1, "beforeTable", (ph) => makeFlow(ph, {
    title: "🎬 リクエストとレスポンス：ページが表示されるまで",
    nodes: [{ id: "b", emoji: "💻", name: "ブラウザ", sub: "クライアント（お願いする側）" }, { id: "s", emoji: "🖥️", name: "サーバー", sub: "お願いを受けて、答える側" }],
    steps: [
      { text: "ブラウザが、<b>リクエスト</b>を送ります。「<code>/works</code>のページをください」", run: async (a) => { a.mark("b"); await a.send("b", "s", "✉️", "GET /works"); } },
      { text: "サーバーは、リクエストの<b>内容を読んで</b>、答えを用意します（ここがPythonで書く部分です）。", run: async (a) => { a.mark("s"); a.say("s", "works を探して、HTMLを作ろう"); await WB.sleep(1100); } },
      { text: "サーバーが、<b>レスポンス</b>を返します。ステータスコード<code>200</code>（成功）と、ページのHTMLです。", run: async (a) => { a.mark("s"); await a.send("s", "b", "📄", "200 OK + HTML"); } },
      { text: "ブラウザが、HTMLを読んで、画面に<b>表示</b>します。", run: async (a) => { a.mark("b"); a.say("b", "表示できた！"); await WB.sleep(900); } },
    ],
  }));

  /* ---------- 1. HTTPメッセージの読み解き ---------- */
  const req = explorer("📨 リクエストの中身：色のついた部分を、クリックしてみましょう", [
    [{ t: "GET", k: "m" }, " ", { t: "/works", k: "p" }, " ", { t: "HTTP/1.1", k: "v" }],
    [{ t: "Host: 127.0.0.1:5000", k: "h" }],
    [{ t: "Accept: text/html", k: "h" }],
    [{ t: "（空行）", k: "e" }],
  ], {
    m: [1, "メソッド", "「何をしたいか」。<code>GET</code>は、ページやデータを<b>取得</b>したい、という意味です。"],
    p: [2, "パス", "サーバーの中の、<b>どのページ</b>か。URLの、ホストとポートより後ろの部分です。"],
    v: [3, "HTTPのバージョン", "どの版のHTTPで話すか。ふだんは、気にしなくて構いません。"],
    h: [4, "ヘッダー", "<b>付け足しの情報</b>（名前: 値）。<code>Host</code>は「どのサーバー宛てか」、<code>Accept</code>は「HTMLなら受け取れます」。"],
    e: [5, "空行", "<b>ヘッダーの終わり</b>の目印。このあとに、ボディ（本体）が続くことがあります（GETには、ふつう、ありません）。"],
  });
  const res = explorer("📩 レスポンスの中身：こちらも、クリックしてみましょう", [
    [{ t: "HTTP/1.1", k: "v" }, " ", { t: "200", k: "s" }, " ", { t: "OK", k: "r" }],
    [{ t: "Content-Type: text/html; charset=utf-8", k: "h" }],
    [{ t: "Content-Length: 1234", k: "h" }],
    [{ t: "（空行）", k: "e" }],
    [{ t: "<!doctype html><title>制作実績</title>…", k: "b" }],
  ], {
    v: [3, "HTTPのバージョン", "どの版のHTTPで答えるか。"],
    s: [1, "ステータスコード", "<b>結果を表す3桁の数字</b>。<code>200</code>は成功、<code>404</code>は見つからない、など（3節）。"],
    r: [2, "ステータスの説明", "ステータスコードを、文字で書いたもの。人が読むためのものです。"],
    h: [4, "ヘッダー", "<code>Content-Type</code>は、ボディが<b>何の種類のデータか</b>。<code>Content-Length</code>は、ボディの<b>大きさ</b>です。"],
    e: [5, "空行", "ヘッダーの終わり。ここから下が、ボディです。"],
    b: [6, "ボディ（本体）", "<b>送りたいデータ本体</b>。ここでは、HTMLです。ブラウザは、これを読んで、画面を作ります。"],
  });
  const msgs = h('<div class="wb-two"></div>'); msgs.append(req, res);
  put(1, msgs, { after: "リクエストとレスポンスの中身", tag: "table" });

  /* ---------- 2. URLの読み解き ---------- */
  put(2, explorer("🔗 URLの部分の名前：クリックして、説明を見ましょう", [
    [{ t: "http", k: "s" }, "://", { t: "127.0.0.1", k: "h" }, ":", { t: "5000", k: "p" }, { t: "/works", k: "a" }, "?", { t: "tag=Python", k: "q" }],
  ], {
    s: [1, "スキーム", "<b>通信の方式</b>。<code>http</code>は暗号化なし、<code>https</code>は暗号化あり。"],
    h: [2, "ホスト", "<b>どのコンピュータか</b>。名前（<code>example.com</code>）か、IPアドレス（<code>127.0.0.1</code>）で書きます。"],
    p: [3, "ポート", "そのコンピュータの、<b>どの入り口か</b>。省略すると、httpは80、httpsは443になります。"],
    a: [4, "パス", "サーバーの中の、<b>どのページか</b>。"],
    q: [5, "クエリ", "<b>追加の条件</b>。<code>名前=値</code>の形で、<code>&amp;</code>でつなぎます。ここでは「タグがPythonのもの」。"],
  }), "beforeTable");

  /* ---------- 2. 住所と部屋番号：URLを選ぶと、届く先が分かる ---------- */
  const urls = [
    { u: "http://127.0.0.1:5000/", host: "127.0.0.1", ip: "127.0.0.1（自分自身）", dns: false, port: 5000, note: "自分のパソコンの<b>5000番の部屋</b>にいるFlaskに届きます。" },
    { u: "http://127.0.0.1/", host: "127.0.0.1", ip: "127.0.0.1（自分自身）", dns: false, port: 80, note: "ポートを省略したので<b>80番の部屋</b>に届きます。ここでは、誰もいないので、「接続できません」になります。" },
    { u: "https://example.com/", host: "example.com", ip: "203.0.113.10（例）", dns: true, port: 443, note: "<b>DNS</b>で名前から番号を調べ、その<b>443番の部屋</b>（https用のWebサーバー）に届きます。" },
  ];
  const rooms = [[80, "Webサーバー（http）"], [443, "Webサーバー（https）"], [5000, "Flask（開発中）"], [5432, "データベース"]];
  const addr = h(`<div class="wb"><div class="wb-title">🏢 IPアドレスは「住所」、ポートは「部屋番号」：URLを選ぶと、届く先が光ります</div>
    <div class="sq-chips"></div><div class="sq-pair"><div class="ad-dns" style="min-width:230px"></div><div class="ad-building"></div></div><div class="sq-note ad-note"></div></div>`);
  addr.querySelector(".sq-chips").innerHTML = urls.map((x, i) => `<button data-i="${i}">${x.u}</button>`).join("");
  const drawAddr = (i) => {
    const x = urls[i];
    addr.querySelectorAll(".sq-chips button").forEach((b, k) => b.classList.toggle("on", k === i));
    addr.querySelector(".ad-dns").innerHTML = `<div class="wb-card blue"><b>① ホスト名 → 住所</b><br><code>${x.host}</code><br>${x.dns ? "📖 DNS（電話帳）で調べる<br>⬇" : "（すでに番号なので、調べない）<br>⬇"}<br><b>${x.ip}</b></div>`;
    addr.querySelector(".ad-building").innerHTML = `<div class="wb-card orange"><b>② 部屋番号（ポート）で、届ける先を決める</b><div style="display:grid;grid-template-columns:repeat(2,1fr);gap:6px;margin-top:6px">${rooms.map(([p, n]) => `<div class="wb-card ${p === x.port ? "s3" : ""}" style="padding:4px 8px;${p === x.port ? "outline:3px solid #f08c00;font-weight:bold" : "opacity:.55"}">🚪 ${p}<br><small>${n}</small></div>`).join("")}</div></div>`;
    addr.querySelector(".ad-note").innerHTML = x.note + (x.dns ? "<br><small>（IPアドレスは、説明用の例です）</small>" : "");
  };
  addr.querySelectorAll(".sq-chips button").forEach((b) => (b.onclick = () => drawAddr(+b.dataset.i)));
  drawAddr(0);
  put(2, addr, { after: "IPアドレス・ホスト名・ポート", tag: "table" });

  /* ---------- 3. ステータスコード：頭の数字で分かる ---------- */
  const groups = [
    { c: "s2", ico: "✅", t: "2xx 成功", ex: "200 OK ／ 201 Created", like: "「ご注文の料理です」。お願いが、そのまま通りました。" },
    { c: "s3", ico: "➡️", t: "3xx 別の場所へ", ex: "302 Found（リダイレクト）", like: "「そのメニューは、隣の窓口です」。別のURLへ、案内されます。" },
    { c: "s4", ico: "🙅", t: "4xx お願いが変", ex: "400 ／ 401 ／ 404", like: "「そのメニューは、ありません」。お願いの側に、問題があります。" },
    { c: "s5", ico: "💥", t: "5xx サーバーの失敗", ex: "500 Internal Server Error", like: "「厨房でトラブルが起きました」。サーバーの側に、問題があります。" },
  ];
  const st = h(`<div class="wb"><div class="wb-title">🚦 ステータスコードは、頭の数字で意味が分かります（カードをクリック）</div><div class="wb-grid4"></div><div class="sq-note st-note">👆 カードを選んでください</div></div>`);
  st.querySelector(".wb-grid4").innerHTML = groups.map((g, i) => `<div class="wb-card ${g.c}" data-i="${i}" style="cursor:pointer"><div class="wb-big">${g.ico}</div><b>${g.t}</b></div>`).join("");
  st.querySelectorAll(".wb-card").forEach((c) => (c.onclick = () => { const g = groups[+c.dataset.i]; st.querySelectorAll(".wb-card").forEach((x) => (x.style.outline = x === c ? "3px solid #1c7ed6" : "")); st.querySelector(".st-note").innerHTML = `<b>${g.t}</b>（例：<code>${g.ex}</code>）<br>${g.like}`; }));
  put(3, st, "end");

  /* ---------- 5. Flaskの中で、何が起きているか ---------- */
  const fph = document.createElement("div"); put(5, fph, { after: "Flaskの中で何が起きるか", tag: "p" });
  makeFlow(fph, {
    title: "🧪 ブラウザでアクセスすると、Flaskの中で何が起きる？",
    nodes: [{ id: "b", emoji: "💻", name: "ブラウザ", sub: "http://127.0.0.1:5000/" }, { id: "f", emoji: "🧪", name: "Flask", sub: "ルートの一覧を持っている" }, { id: "fn", emoji: "🧩", name: "index()関数", sub: "@app.route('/') の担当" }],
    steps: [
      { text: "ブラウザが、<code>GET /</code>というリクエストを送ります。", run: async (a) => { a.mark("b"); await a.send("b", "f", "✉️", "GET /"); } },
      { text: "Flaskは、<b>ルートの一覧</b>から、<code>/</code>の担当を探します。<code>@app.route('/')</code>を付けた関数が、見つかります。", run: async (a) => { a.mark("f"); a.say("f", "'/' は index() の担当だ"); await WB.sleep(1200); } },
      { text: "Flaskが、担当の<code>index()</code>関数を<b>呼び出します</b>。", run: async (a) => { a.mark("f"); await a.send("f", "fn", "📞", "呼び出し"); } },
      { text: "関数が、<code>return</code>で、<code>'Hello, Flask!'</code>を返します。", run: async (a) => { a.mark("fn"); await a.send("fn", "f", "💬", "'Hello, Flask!'"); } },
      { text: "Flaskが、返された文字を、<b>レスポンス</b>（ステータスコード200つき）にして、ブラウザに返します。", run: async (a) => { a.mark("f"); await a.send("f", "b", "📄", "200 OK"); a.say("b", "Hello, Flask!"); } },
    ],
  });
})();
