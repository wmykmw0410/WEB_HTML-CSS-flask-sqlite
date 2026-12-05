/* Webのしくみ：アイコン・図・アニメーションを、各節に足す（README から作ったページに、あとから差し込む）。ライブラリは使わない */
(function () {
  const { $, h, sleep, put, makeFlow, explorer } = WB;

  /* ---------- アイコン（節の見出し） ---------- */
  const ICONS = { 1: "🌐", 2: "🧩", 3: "🔗", 4: "✉️", 5: "🚦", 6: "🔒", 7: "📄", 8: "📖", 9: "📍", 10: "🔍" };
  document.querySelectorAll(".q > h2").forEach((h2) => {
    const m = h2.textContent.match(/^(\d+)\./);
    if (m && ICONS[m[1]]) h2.insertAdjacentHTML("afterbegin", `<span class="wb-icon">${ICONS[m[1]]}</span>`);
  });

  /* ---------- 1節：ページが表示されるまで ---------- */
  put(1, makeFlow(h("<div></div>"), {
    title: "🎬 動かして確かめる：URLを入力してから、ページが表示されるまで",
    nodes: [{ id: "b", emoji: "💻", name: "ブラウザ", sub: "あなたのパソコン" }, { id: "d", emoji: "📖", name: "DNSサーバー", sub: "住所の電話帳" }, { id: "s", emoji: "🗄️", name: "Webサーバー", sub: "example.com" }],
    steps: [
      { text: "ユーザーがURL（<code>https://example.com/</code>）を入力する", run: async (f) => { f.mark("b"); f.say("b", "https://example.com/"); await sleep(900); } },
      { text: "ブラウザが、DNSサーバーに「example.com の住所（IPアドレス）は？」と聞く", run: async (f) => { await f.send("b", "d", "❓", "example.com の住所は？"); f.mark("d"); await f.send("d", "b", "📍", "93.184.215.14 です"); } },
      { text: "ブラウザが、その住所のサーバーに<b>リクエスト</b>を送る", run: async (f) => { await f.send("b", "s", "✉️", "GET /index.html"); f.mark("s"); } },
      { text: "サーバーが、HTMLを<b>レスポンス</b>として返す", run: async (f) => { f.mark("s"); await f.send("s", "b", "📄", "HTML"); f.say("b", "HTMLを受け取った"); } },
      { text: "ブラウザがHTMLを読み、必要なCSS・JavaScript・画像を<b>さらにリクエスト</b>する", run: async (f) => { await Promise.all([f.send("b", "s", "✉️", "style.css", { lane: -16, ms: 900 }), f.send("b", "s", "✉️", "logo.png", { lane: 16, ms: 1100 })]); await Promise.all([f.send("s", "b", "🎨", "CSS", { lane: -16, ms: 900 }), f.send("s", "b", "🖼️", "画像", { lane: 16, ms: 1100 })]); } },
      { text: "ブラウザが、受け取ったものから画面を組み立てて<b>表示</b>する 🎉", run: async (f) => { f.mark("b"); f.say("b", "✅ ページが表示された！"); await sleep(900); } }
    ]
  }), "afterPre:0");

  /* ---------- 2節：フロントエンドとバックエンド ---------- */
  put(2, h(`<div class="wb"><div class="wb-title">🧭 図で見る：どこで動くか</div>
    <div class="wb-two">
      <div class="wb-card blue"><div class="wb-big">💻</div><b>フロントエンド</b><div class="wb-sub">ブラウザの中（あなたの手元）</div>
        <div class="wb-tags"><span>HTML</span><span>CSS</span><span>JavaScript</span></div><div>画面の表示・操作への反応</div></div>
      <div class="wb-arrows"><span>✉️ リクエスト →</span><span>← 📄 レスポンス</span></div>
      <div class="wb-card green"><div class="wb-big">🗄️</div><b>バックエンド</b><div class="wb-sub">サーバーの中（インターネットの向こう）</div>
        <div class="wb-tags"><span>Python（Flask）</span><span>データベース</span></div><div>保存・ログイン・計算などの処理</div></div>
    </div></div>`), "beforeTable");

  /* ---------- 2節：サーバー側の三層構造 ---------- */
  put(2, makeFlow(h("<div></div>"), {
    title: "🎬 動かして確かめる：リクエストは、どの層まで届く？",
    nodes: [{ id: "b", emoji: "💻", name: "ブラウザ" }, { id: "w", emoji: "🚪", name: "Webサーバー", sub: "受付・静的ファイル" }, { id: "a", emoji: "⚙️", name: "APサーバー", sub: "プログラムの実行" }, { id: "d", emoji: "🗃️", name: "DB", sub: "データの保存" }],
    steps: [
      { text: "【静的】<code>style.css</code> がほしい → Webサーバーが、<b>ファイルをそのまま返す</b>（奥までは行かない）", run: async (f) => { await f.send("b", "w", "✉️", "GET /style.css", { ms: 800 }); f.mark("w"); await f.send("w", "b", "🎨", "CSS", { ms: 800 }); } },
      { text: "【動的】<code>/memos</code> がほしい → Webサーバーは、<b>APサーバーに渡す</b>", run: async (f) => { await f.send("b", "w", "✉️", "GET /memos", { ms: 700 }); f.mark("w"); await f.send("w", "a", "✉️", "渡す", { ms: 700 }); f.mark("a"); } },
      { text: "APサーバーが、DBに<b>問い合わせる</b>。DBが、保存してあるデータを返す", run: async (f) => { f.mark("a"); await f.send("a", "d", "❓", "メモをください", { ms: 700 }); f.mark("d"); await f.send("d", "a", "🗒️", "メモ3件", { ms: 700 }); } },
      { text: "APサーバーが、そのデータでページを<b>作り</b>、Webサーバー経由でブラウザに返す", run: async (f) => { f.mark("a"); await f.send("a", "w", "📄", "HTML", { ms: 700 }); await f.send("w", "b", "📄", "HTML", { ms: 700 }); f.say("b", "✅ メモ一覧が表示された"); } }
    ]
  }), "end");

  /* ---------- 3節：URLの構造 ---------- */
  put(3, explorer("🔍 URLを分解して見る", [[
    { t: "https", k: "scheme" }, "://", { t: "example.com", k: "host" }, ":", { t: "443", k: "port" }, { t: "/blog/index.html", k: "path" }, { t: "?page=2", k: "query" }, { t: "#comments", k: "frag" }]], {
    scheme: [1, "🔐 スキーム", "通信の方法。https は暗号化あり、http は暗号化なし、file は自分のパソコンのファイル。"],
    host: [2, "🏠 ドメイン（ホスト名）", "接続先のサーバーの名前。<code>localhost</code> は自分のパソコン。"],
    port: [3, "🚪 ポート", "サーバーの中のどの窓口につなぐか。https は443、http は80が省略されている。"],
    path: [4, "📁 パス", "サーバーの中の、どのファイル（ページ）か。"],
    query: [5, "❓ クエリ", "サーバーやページに渡す追加の情報。<code>?キー=値&キー=値</code> の形。"],
    frag: [6, "📌 フラグメント", "ページ内の場所（id）。<b>サーバーには送られず</b>、ブラウザがその位置へスクロールする。"]
  }), "afterPre:0");

  /* ---------- 4節：リクエストとレスポンス ---------- */
  put(4, explorer("🔍 HTTPメッセージを分解して見る", [
    [{ t: "GET", k: "method" }, " ", { t: "/index.html", k: "path" }, " ", { t: "HTTP/1.1", k: "ver" }],
    [{ t: "Host: example.com", k: "reqh" }], [""], [""],
    [{ t: "HTTP/1.1 200 OK", k: "status" }],
    [{ t: "Content-Type: text/html; charset=UTF-8", k: "resh" }], [""],
    [{ t: "<!doctype html>\n<html>...</html>", k: "body" }]], {
    method: [1, "✋ メソッド", "「何をしたいか」。GET は「取得したい」。データを送るなら POST、消すなら DELETE。"],
    path: [4, "📁 パス", "ほしいファイル（ページ）の場所。"],
    ver: [6, "🔖 HTTPのバージョン", "どの版のHTTPで話すか。"],
    reqh: [3, "📎 リクエストのヘッダー", "付け足しの情報（名前: 値）。<code>Host</code> は、どのサイトに聞いているか。"],
    status: [2, "🚦 ステータスコード", "結果を表す3桁の数字。200 は成功。404 は見つからない。（5節）"],
    resh: [3, "📎 レスポンスのヘッダー", "<code>Content-Type</code> は、中身の種類（ここではHTML）。"],
    body: [5, "📦 ボディ", "中身そのもの。HTML・CSS・画像・JSONなど。"]
  }), "afterPre:1");
  // 表示の都合：空行の目印（""）は文字として出さない
  document.querySelectorAll(".wb-code").forEach((c) => { c.innerHTML = c.innerHTML.replace(/\n\n\n/g, "\n\n"); });

  /* ---------- 5節：ステータスコード ---------- */
  put(5, h(`<div class="wb"><div class="wb-title">🚦 ステータスコードは、信号のように覚える</div>
    <div class="wb-grid4">
      <div class="wb-card s2"><div class="wb-big">✅</div><b>2xx</b><div>成功</div><small>200 OK</small></div>
      <div class="wb-card s3"><div class="wb-big">↪️</div><b>3xx</b><div>別の場所へ移動</div><small>304 Not Modified</small></div>
      <div class="wb-card s4"><div class="wb-big">🙅</div><b>4xx</b><div>こちら側の問題</div><small>404 Not Found</small></div>
      <div class="wb-card s5"><div class="wb-big">💥</div><b>5xx</b><div>サーバー側の問題</div><small>500 Internal Server Error</small></div>
    </div></div>`), "beforeTable");

  /* ---------- 6節：HTTP と HTTPS ---------- */
  (function () {
    const root = h(`<div class="wb"><div class="wb-title">🕵️ もし、途中で盗み見られたら？</div>
      <div class="wb-ctl"><button class="wb-mode on" data-m="http">🔓 HTTP</button><button class="wb-mode" data-m="https">🔒 HTTPS</button></div>
      <div class="wb-stage"><div class="wb-node" data-id="b"><div class="wb-emoji">💻</div><div class="wb-name">あなた</div></div>
        <div class="wb-node" data-id="x"><div class="wb-emoji">🕵️</div><div class="wb-name">盗み見る人</div><div class="wb-view">…</div></div>
        <div class="wb-node" data-id="s"><div class="wb-emoji">🗄️</div><div class="wb-name">サーバー</div></div></div>
      <div class="wb-caption"></div><div class="wb-ctl"><button class="main wb-go">✉️ パスワードを送る</button></div></div>`);
    put(6, root, "beforeTable");
    let mode = "http"; const stage = $(".wb-stage", root), view = $(".wb-view", root), cap = $(".wb-caption", root);
    const texts = { http: ["パスワード: 1234", "そのまま読める！ 😱", "盗み見る人には <b>パスワード: 1234</b> と、そのまま見えてしまいます。"], https: ["x9#Kq!2…", "読めない 🙈", "暗号化されているので、盗み見る人には <b>意味のない文字</b>にしか見えません。"] };
    const set = (m) => { mode = m; root.querySelectorAll(".wb-mode").forEach((b) => b.classList.toggle("on", b.dataset.m === m)); view.textContent = "…"; cap.textContent = ""; };
    root.querySelectorAll(".wb-mode").forEach((b) => (b.onclick = () => set(b.dataset.m)));
    set("http");
    $(".wb-go", root).onclick = async () => {
      const pos = (id) => { const n = $(`[data-id="${id}"] .wb-emoji`, stage).getBoundingClientRect(), s = stage.getBoundingClientRect(); return { x: n.left - s.left + n.width / 2, y: n.top - s.top + n.height / 2 }; };
      const a = pos("b"), m = pos("x"), b = pos("s"), [txt, , note] = texts[mode];
      const p = h(`<div class="wb-packet"><span>${mode === "http" ? "📨" : "🔐"}</span><small>${txt}</small></div>`); stage.append(p);
      await p.animate([{ transform: `translate(${a.x}px,${a.y}px)` }, { transform: `translate(${m.x}px,${m.y + 40}px)` }], { duration: 900, fill: "forwards", easing: "ease-in-out" }).finished;
      view.innerHTML = texts[mode][0] + "<br>" + texts[mode][1]; cap.innerHTML = note;
      await p.animate([{ transform: `translate(${m.x}px,${m.y + 40}px)` }, { transform: `translate(${b.x}px,${b.y}px)` }], { duration: 900, fill: "forwards", easing: "ease-in-out" }).finished;
      await sleep(300); p.remove();
    };
  })();

  /* ---------- 7節：静的サイトと動的サイト ---------- */
  (function () {
    const root = h(`<div class="wb"><div class="wb-title">📄 同じURLに、AさんとBさんがアクセスしたら？</div>
      <div class="wb-two">
        <div class="wb-card blue"><b>📄 静的サイト</b><div class="wb-sub">ファイルを、そのまま返す</div>
          <div class="wb-who">👩 Aさん → <span class="r" data-r="s-a">（まだ）</span></div><div class="wb-who">👨 Bさん → <span class="r" data-r="s-b">（まだ）</span></div></div>
        <div class="wb-card green"><b>⚙️ 動的サイト</b><div class="wb-sub">プログラムが、その場でページを作る</div>
          <div class="wb-who">👩 Aさん → <span class="r" data-r="d-a">（まだ）</span></div><div class="wb-who">👨 Bさん → <span class="r" data-r="d-b">（まだ）</span></div></div>
      </div><div class="wb-ctl"><button class="main wb-go">▶ アクセスしてみる</button><button class="wb-reset">↺ もどす</button></div></div>`);
    put(7, root, "beforeTable");
    const set = (k, t) => { const e = $(`[data-r="${k}"]`, root); e.textContent = t; e.classList.add("pop"); };
    $(".wb-reset", root).onclick = () => root.querySelectorAll(".r").forEach((e) => { e.textContent = "（まだ）"; e.classList.remove("pop"); });
    $(".wb-go", root).onclick = async () => {
      root.querySelectorAll(".r").forEach((e) => { e.textContent = "…"; e.classList.remove("pop"); }); await sleep(600);
      set("s-a", "📄 会社案内ページ"); set("s-b", "📄 会社案内ページ（同じ）"); await sleep(700);
      set("d-a", "🛒 Aさんのカート（3点）"); set("d-b", "🛒 Bさんのカート（1点）");
    };
  })();

  /* ---------- 8節：DNS ---------- */
  put(8, makeFlow(h("<div></div>"), {
    title: "🎬 動かして確かめる：ドメイン名から、住所を調べる",
    nodes: [{ id: "b", emoji: "💻", name: "ブラウザ" }, { id: "d", emoji: "📖", name: "DNSサーバー", sub: "名前 → 住所の電話帳" }, { id: "s", emoji: "🗄️", name: "サーバー", sub: "93.184.215.14" }],
    steps: [
      { text: "ブラウザ「<code>example.com</code> の住所は？」", run: async (f) => { await f.send("b", "d", "❓", "example.com は？"); f.mark("d"); } },
      { text: "DNSサーバー「<code>93.184.215.14</code> です」", run: async (f) => { f.mark("d"); await f.send("d", "b", "📍", "93.184.215.14"); f.say("b", "住所がわかった"); } },
      { text: "ブラウザは、その住所（IPアドレス）のサーバーに、リクエストを送る", run: async (f) => { await f.send("b", "s", "✉️", "リクエスト"); f.mark("s"); } }
    ]
  }), "afterPre:0");

  /* ---------- 9節：IPアドレス ---------- */
  put(9, h(`<div class="wb"><div class="wb-title">🏠 家のネットワークの図</div>
    <div class="wb-net">
      <div class="wb-card gray"><div class="wb-big">🌍</div><b>インターネット</b><small>グローバルIP（世界で1つ）</small></div>
      <div class="wb-link">⇅</div>
      <div class="wb-card orange"><div class="wb-big">📡</div><b>ルーター</b><small>グローバルIP：203.0.113.5<br>プライベートIP：192.168.0.1</small></div>
      <div class="wb-link">⇅</div>
      <div class="wb-row"><div class="wb-card blue"><div class="wb-big">💻</div><b>パソコン</b><small>192.168.0.10</small><span class="wb-loop">🔁 127.0.0.1（localhost）＝自分自身</span></div>
        <div class="wb-card blue"><div class="wb-big">📱</div><b>スマホ</b><small>192.168.0.11</small></div></div>
    </div><div class="wb-note">🏠 家の中の機器は「プライベートIP」。ルーターが、1つのグローバルIPを、みんなで共有して外に出ます（NAT）。</div></div>`), "top");

  /* ---------- 10節：Networkタブの見本 ---------- */
  put(10, h(`<div class="wb"><div class="wb-title">🖥️ Networkタブは、こんな見た目（見本）</div>
    <table class="wb-net-tab"><thead><tr><th>Name</th><th>Status</th><th>Type</th><th>Size</th></tr></thead><tbody>
      <tr><td>example.com</td><td><span class="st s2">200</span></td><td>document</td><td>1.2 kB</td></tr>
      <tr><td>style.css</td><td><span class="st s2">200</span></td><td>stylesheet</td><td>3.4 kB</td></tr>
      <tr><td>logo.png</td><td><span class="st s3">304</span></td><td>png</td><td>(disk cache)</td></tr>
      <tr><td>app.js</td><td><span class="st s2">200</span></td><td>script</td><td>5.6 kB</td></tr>
      <tr><td>favicon.ico</td><td><span class="st s4">404</span></td><td>x-icon</td><td>0.3 kB</td></tr>
    </tbody></table><div class="wb-note">1回の表示で、たくさんのリクエストが並びます。<span class="st s4">404</span> の行は「見つからなかったファイル」です。</div></div>`), "top");
})();
