/* 04_form：GETとPOST・クライアント/サーバーのチェック・リダイレクトの意味・CSRF を、図で説明する */
(function () {
  const { h, put, makeFlow, explorer, sleep } = WB;
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const holder = () => document.createElement("div");

  /* ---------- 1. GET と POST：値は、どこを通る？ ---------- */
  const gp = h(`<div class="wb"><div class="wb-title">✉️ GETとPOST：入力した値は、リクエストの<b>どこ</b>に入る？</div>
    <div class="wb-ctl"><label>入力欄（<code>name="q"</code>）：<input class="g-in" value="Python" size="14"></label></div>
    <div class="sq-chips"><button data-m="get" class="on">method="get"</button><button data-m="post">method="post"</button></div>
    <div class="sq-pair"><div style="flex:1 1 260px"><b>ブラウザのアドレス欄</b><div class="wb-card gray g-url" style="text-align:left;margin-top:4px"></div></div><div style="flex:1 1 260px"><b>送られるリクエスト</b><pre class="wb-code g-req" style="margin-top:4px"></pre></div></div><div class="sq-note g-note"></div></div>`);
  let gm = "get";
  const drawG = () => {
    const v = gp.querySelector(".g-in").value, enc = encodeURIComponent(v).replace(/%20/g, "+");   // フォームの送信では、空白は + になる
    gp.querySelectorAll(".sq-chips button").forEach((b) => b.classList.toggle("on", b.dataset.m === gm));
    const hot = (t) => `<mark style="background:#ffe066;color:#000">${esc(t)}</mark>`;
    if (gm === "get") {
      gp.querySelector(".g-url").innerHTML = `http://127.0.0.1:5000/search${hot("?q=" + enc)}`;
      gp.querySelector(".g-req").innerHTML = `GET /search${hot("?q=" + enc)} HTTP/1.1\nHost: 127.0.0.1:5000\n\n（ボディなし）`;
      gp.querySelector(".g-note").innerHTML = "値は、<b>URL</b>（クエリ文字列）に入ります。アドレス欄に<b>見えるので</b>、URLを共有すれば、同じ結果を見られます。<br>受け取るのは：<code>request.args.get('q')</code>";
    } else {
      gp.querySelector(".g-url").innerHTML = "http://127.0.0.1:5000/search";
      gp.querySelector(".g-req").innerHTML = `POST /search HTTP/1.1\nHost: 127.0.0.1:5000\nContent-Type: application/x-www-form-urlencoded\n\n${hot("q=" + enc)}`;
      gp.querySelector(".g-note").innerHTML = "値は、<b>リクエストのボディ</b>に入ります。<b>URLには出ない</b>ので、パスワードなど、見せたくない値に向きます（ただし、暗号化はされません。守るには、HTTPSが要ります）。<br>受け取るのは：<code>request.form.get('q')</code>";
    }
  };
  gp.querySelector(".g-in").oninput = drawG; gp.querySelectorAll(".sq-chips button").forEach((b) => (b.onclick = () => { gm = b.dataset.m; drawG(); })); drawG();
  put(1, gp, "beforeTable");

  /* ---------- 2. クライアントのチェックは、すり抜けられる ---------- */
  const senders = [{ k: "browser", t: "ブラウザのフォーム", js: true }, { k: "nojs", t: "JavaScriptを無効にしたブラウザ", js: false }, { k: "curl", t: "curlで、直接送る", js: false }];
  const vc = h(`<div class="wb"><div class="wb-title">🛡️ 「お名前が空」のデータを、送ってみると？（どこから送るか、サーバーでチェックするかを選びます）</div>
    <div><b>① どこから送る？</b></div><div class="sq-chips v-s"></div><div><b>② サーバーのチェック</b></div><div class="sq-chips v-c"><button data-c="1" class="on">ある</button><button data-c="0">ない</button></div>
    <div class="vc-flow" style="margin:8px 0"></div><div class="sq-note vc-note"></div></div>`);
  vc.querySelector(".v-s").innerHTML = senders.map((s, i) => `<button data-i="${i}" class="${i === 0 ? "on" : ""}">${s.t}</button>`).join("");
  let vs = 0, vsv = 1;
  const drawV = () => {
    const s = senders[vs];
    vc.querySelectorAll(".v-s button").forEach((b, k) => b.classList.toggle("on", k === vs)); vc.querySelectorAll(".v-c button").forEach((b) => b.classList.toggle("on", +b.dataset.c === vsv));
    const step = (t, c) => `<span class="wb-seg ${c}" style="padding:3px 10px;margin:2px">${t}</span>`;
    const jsStop = s.js, serverStop = vsv === 1;
    let flow = step("📝 名前が空のまま送信", "c3") + " ➡ " + (s.js ? step("🔰 JavaScriptのチェック → <b>止める</b>", "c5") : step(s.k === "curl" ? "（JavaScriptを通らない）" : "（JavaScriptが動かない）", "c1"));
    if (!jsStop) flow += " ➡ " + (serverStop ? step("🛡️ サーバーのチェック → <b>400で拒否</b>", "c4") : step("💾 <b>そのまま保存</b>", "c6"));
    vc.querySelector(".vc-flow").innerHTML = flow;
    const note = vc.querySelector(".vc-note");
    if (jsStop) { note.className = "sq-note vc-note ok"; note.innerHTML = "✅ ブラウザのJavaScriptが止めました。ただし、これは<b>ふつうに使う人への、親切</b>です。"; }
    else if (serverStop) { note.className = "sq-note vc-note ok"; note.innerHTML = "✅ JavaScriptをすり抜けても、<b>サーバーのチェック</b>が拒否します。だから、サーバー側のチェックが必須です。"; }
    else { note.className = "sq-note vc-note ng"; note.innerHTML = "❌ <b>不正なデータが、保存されてしまいました。</b>JavaScriptのチェックは、無効にしたり、避けたりできるので、頼れません。"; }
  };
  vc.querySelectorAll(".v-s button").forEach((b) => (b.onclick = () => { vs = +b.dataset.i; drawV(); })); vc.querySelectorAll(".v-c button").forEach((b) => (b.onclick = () => { vsv = +b.dataset.c; drawV(); })); drawV();
  put(2, vc, { after: "JavaScriptのチェックと、サーバーのチェック", tag: "p" });

  /* ---------- 3. リダイレクトの意味：再読み込みで、二重送信？ ---------- */
  const pg = h(`<div class="wb"><div class="wb-title">🔄 「送信」のあとに「再読み込み」：リダイレクトが、ないと？ あると？</div>
    <div class="sq-pair" style="align-items:stretch"><div class="wb-card blue" style="flex:1 1 280px;text-align:left"><b>❌ リダイレクトしない</b><div class="wb-ctl"><button data-w="a-send">送信（POST）</button><button data-w="a-reload">再読み込み</button></div><div class="sq-note pa-page"></div><pre class="wb-code pa-log" style="min-height:3.4em"></pre></div>
      <div class="wb-card green" style="flex:1 1 280px;text-align:left"><b>✅ リダイレクトする</b><div class="wb-ctl"><button data-w="b-send">送信（POST）</button><button data-w="b-reload">再読み込み</button></div><div class="sq-note pb-page"></div><pre class="wb-code pb-log" style="min-height:3.4em"></pre></div></div>
    <div class="sq-pair"><div class="sq-count pa-count"></div><div class="sq-count pb-count"></div></div><button class="pg-rst" style="margin-top:6px">↺ 最初から</button></div>`);
  let A, B;
  const initP = () => { A = { n: 0, log: [], page: "（まだ何も送っていません）" }; B = { n: 0, log: [], page: "（まだ何も送っていません）" }; };
  const drawP = () => {
    for (const [k, X] of [["a", A], ["b", B]]) { pg.querySelector(`.p${k}-page`).innerHTML = X.page; pg.querySelector(`.p${k}-log`).textContent = X.log.slice(-4).join("\n") || "（リクエストの記録）"; pg.querySelector(`.p${k}-count`).innerHTML = `${k === "a" ? "左" : "右"}のサーバーに届いた問い合わせ：<span style="font-size:26px">${X.n}</span>件`; }
    pg.querySelector(".pa-count").style.color = A.n > 1 ? "#c92a2a" : "";
  };
  pg.querySelectorAll("button[data-w]").forEach((b) => (b.onclick = () => {
    const w = b.dataset.w;
    if (w === "a-send") { A.n++; A.log.push("POST /contact → 200 OK（ページを直接返す）"); A.page = "「ありがとうございました」（ここは、POSTの結果のページ）"; A.last = "post"; }
    else if (w === "a-reload") { if (A.last === "post") { A.n++; A.log.push("POST /contact ← ブラウザが、もう一度、POSTを送る！"); A.page = "「ありがとうございました」<br><b style=\"color:#c92a2a\">⚠️ 二重に、送信されました</b>"; } else A.log.push("（送信していないので、何も起きない）"); }
    else if (w === "b-send") { B.n++; B.log.push("POST /contact → 302（/contact へ移動して）", "GET /contact → 200 OK"); B.page = "「ありがとうございました」（flash：1回だけ表示）<br><small>いまのページは、<b>GET</b>で表示したもの</small>"; B.last = "get"; }
    else if (w === "b-reload") { B.log.push("GET /contact → 200 OK（GETを、もう一度送るだけ）"); if (B.last) B.page = "（flashは、もう消えました）<br>✅ <b>二重には、送信されません</b>"; }
    drawP();
  }));
  pg.querySelector(".pg-rst").onclick = () => { initP(); drawP(); }; initP(); drawP();
  put(3, pg, { after: "リダイレクトしないと、どうなるか", tag: "p" });

  /* ---------- 4. CSRF：別のサイトから、勝手にPOSTされる ---------- */
  const cph = holder(), box = h(`<div><div class="wb-ctl" style="margin:0 0 4px"><label style="font-weight:bold"><input type="checkbox" class="csrf-on" checked> CSRFトークンで、守る</label><small style="color:#868e96">（外すと、攻撃が成功する様子が見えます）</small></div></div>`);
  box.append(cph); put(4, box, { after: "CSRFは、どんな攻撃か", tag: "p" });
  const tokenOn = () => box.querySelector(".csrf-on").checked;
  makeFlow(cph, {
    title: "😈 CSRF：ログイン中に、悪意のあるサイトを開いてしまうと？",
    nodes: [{ id: "u", emoji: "👤", name: "あなたのブラウザ", sub: "サイトに、ログイン済み" }, { id: "s", emoji: "🏢", name: "あなたのサイト", sub: "Cookieで、本人と判断する" }, { id: "e", emoji: "😈", name: "悪意のあるサイト", sub: "罠のページを用意している" }],
    steps: [
      { text: "あなたは、自分のサイトに<b>ログイン</b>しています。ブラウザは、サイトの<b>Cookie</b>を持っています。", run: async (a) => { a.mark("u"); a.mark("s"); a.say("u", "🍪 ログイン済み"); await sleep(1000); } },
      { text: "あなたは、うっかり、<b>悪意のあるサイト</b>を開いてしまいます。", run: async (a) => { a.mark("e"); await a.send("u", "e", "✉️", "罠のページを開く"); } },
      { text: "罠のページは、<b>あなたのブラウザに</b>、あなたのサイトへの<b>POST</b>を、勝手に送らせます。ブラウザは、サイトの<b>Cookieを、自動で付けて</b>送ってしまいます。", run: async (a) => { a.mark("e"); await a.send("e", "u", "📜", "「POSTを送れ」"); await a.send("u", "s", "📮🍪", "POST /delete + Cookie"); } },
      { get text() { return tokenOn() ? "サイトが、リクエストの<b>CSRFトークン</b>を確かめます。罠のページは、トークンを知らないので<b>無い</b>。" : "サイトが、Cookieだけを見て<b>本人からのリクエスト</b>だと判断します。"; }, run: async (a) => { a.mark("s"); if (tokenOn()) { a.say("s", "トークンが無い → 拒否"); await sleep(1200); await a.send("s", "u", "🚫", "400 Bad Request"); } else { a.say("s", "本人だ → 実行"); await sleep(1200); await a.send("s", "u", "💥", "削除してしまった！"); } } },
      { get text() { return tokenOn() ? "✅ <b>攻撃は、防がれました</b>。トークンは、サイトが発行したフォームにしか入っていないからです。" : "❌ <b>攻撃が、成功してしまいました</b>。Cookieは、ブラウザが自動で付けるので、それだけでは、本人の意思か分かりません。"; }, run: async (a) => { a.mark(tokenOn() ? "s" : "e"); await sleep(900); } },
    ],
  });

  /* ---------- 4. フォームのクラス：Pythonのコード ↔ HTMLの入力欄 ---------- */
  const fx = explorer("🧱 フォームのクラスの読み方：色のついた部分を、クリックしてみましょう", [
    [{ t: "class ContactForm", k: "c" }, "(FlaskForm):"],
    ["    ", { t: "name", k: "n" }, "    = ", { t: "StringField", k: "t" }, "(", { t: "'お名前'", k: "l" }, ", validators=[", { t: "DataRequired()", k: "v" }, "])"],
    ["    ", { t: "message", k: "n" }, " = ", { t: "TextAreaField", k: "t" }, "('メッセージ', validators=[", { t: "Length(min=10)", k: "v" }, "])"],
  ], {
    c: [1, "フォームのクラス", "<b>1つのフォーム</b>を表すクラス。<code>FlaskForm</code>を引き継ぎます。"],
    n: [2, "項目の名前", "HTMLの<code>name</code>属性になります。<code>form.name.data</code>で、入力された値を取り出せます。"],
    t: [3, "項目の種類", "<code>StringField</code>は1行の入力欄、<code>TextAreaField</code>は複数行、<code>PasswordField</code>はパスワード欄になります。"],
    l: [4, "ラベル", "入力欄の<b>見出し</b>（<code>&lt;label&gt;</code>）に使う文字。"],
    v: [5, "バリデーター", "<b>入力チェックの決まり</b>。<code>DataRequired()</code>は必須、<code>Length(min=10)</code>は10文字以上。守れないと、<code>validate_on_submit()</code>が<code>False</code>になります。"],
  });
  put(4, fx, "afterPre:0");
})();
