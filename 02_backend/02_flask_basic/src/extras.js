/* 02_flask_basic：デコレータ・戻り値とレスポンス・URLの変数・ルートの照合・エラーの流れ・静的ファイルを、図で説明する */
(function () {
  const { h, put, makeFlow, sleep } = WB;
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const holder = () => document.createElement("div");

  /* ---------- 1. デコレータ：呼んだのは greet なのに、動くのは wrapper ---------- */
  const dph = holder(); put(1, dph, "afterPre:2");
  makeFlow(dph, {
    title: "🎁 デコレータの正体：<code>@shout</code>を付けると、<code>greet()</code>を呼んだとき、何が起きる？",
    nodes: [{ id: "c", emoji: "💻", name: "呼ぶ側", sub: "greet() を呼ぶ" }, { id: "w", emoji: "🎁", name: "wrapper", sub: "デコレータが作った関数" }, { id: "g", emoji: "🧩", name: "もとのgreet", sub: "'hello' を返す" }],
    steps: [
      { text: "<code>@shout</code>は、<code>greet = shout(greet)</code>と同じ意味です。<b>名前<code>greet</code>は、wrapperを指す</b>ようになります。", run: async (a) => { a.mark("w"); a.say("w", "greet はこっち！"); await sleep(1100); } },
      { text: "呼ぶ側が<code>greet()</code>を呼びます。実際に動くのは、<b>wrapper</b>です。", run: async (a) => { a.mark("c"); await a.send("c", "w", "📞", "greet()"); } },
      { text: "wrapperが、<b>もとのgreet</b>を呼び出します。", run: async (a) => { a.mark("w"); await a.send("w", "g", "📞", "func()"); } },
      { text: "もとのgreetが、<code>'hello'</code>を返します。", run: async (a) => { a.mark("g"); await a.send("g", "w", "💬", "'hello'"); } },
      { text: "wrapperが、<b>機能を足して</b>（大文字にして、<code>!</code>を付けて）返します。→ <code>HELLO!</code>", run: async (a) => { a.mark("w"); a.say("w", "upper() + '!'"); await sleep(900); await a.send("w", "c", "✨", "'HELLO!'"); } },
    ],
  });

  /* ---------- 2. return したものが、レスポンスになる ---------- */
  const rets = [
    { code: "return 'こんにちは'", status: "200 OK", ct: "text/html; charset=utf-8", body: "こんにちは", note: "ステータスコードを書かないと、<b>200</b>になります。" },
    { code: "return 'こんにちは', 201", status: "201 CREATED", ct: "text/html; charset=utf-8", body: "こんにちは", note: "<b>2つ目の値</b>が、ステータスコードになりました。", hot: "status" },
    { code: "return '<h1>見出し</h1>'", status: "200 OK", ct: "text/html; charset=utf-8", body: "<h1>見出し</h1>", note: "文字列は、HTMLとして返されます。ブラウザは、これを<b>見出し</b>として表示します。", hot: "body" },
  ];
  const rt = h(`<div class="wb"><div class="wb-title">📨 returnした値は、Flaskによって、レスポンスに変わります</div><div class="sq-chips"></div>
    <div class="sq-pair"><div style="flex:1 1 260px"><b>Pythonのコード</b><pre class="wb-code rt-code"></pre></div><div style="flex:1 1 300px"><b>ブラウザに届くレスポンス</b><pre class="wb-code rt-res"></pre></div></div><div class="sq-note rt-note"></div></div>`);
  rt.querySelector(".sq-chips").innerHTML = rets.map((r, i) => `<button data-i="${i}">${esc(r.code)}</button>`).join("");
  const drawRt = (i) => {
    const r = rets[i];
    rt.querySelectorAll(".sq-chips button").forEach((b, k) => b.classList.toggle("on", k === i));
    rt.querySelector(".rt-code").textContent = `@app.route('/')\ndef index():\n    ${r.code}`;
    const hl = (k, t) => (r.hot === k ? `<mark style="background:#ffe066">${t}</mark>` : t);
    rt.querySelector(".rt-res").innerHTML = `HTTP/1.1 ${hl("status", esc(r.status))}\nContent-Type: ${esc(r.ct)}\n\n${hl("body", esc(r.body))}`;
    rt.querySelector(".rt-note").innerHTML = r.note;
  };
  rt.querySelectorAll(".sq-chips button").forEach((b) => (b.onclick = () => drawRt(+b.dataset.i)));
  drawRt(0);
  put(2, rt, { after: "returnした値は、レスポンスになる", tag: "table" });

  /* ---------- 3. URLの変数：どこが変数で、どんな値になる？ ---------- */
  const vr = h(`<div class="wb"><div class="wb-title">🧩 URLの変数：URLを選ぶと、どこが変数になるか分かります</div>
    <div class="wb-ctl"><label>ルートの書き方：<select class="v-rule"><option value="str">/works/&lt;work_id&gt;</option><option value="int" selected>/works/&lt;int:work_id&gt;</option></select></label></div>
    <div class="sq-chips"></div><div class="v-vis" style="margin:6px 0"></div><div class="sq-note v-note"></div></div>`);
  const paths = ["/works/2", "/works/abc", "/works/2/edit", "/about"];
  vr.querySelector(".sq-chips").innerHTML = paths.map((p, i) => `<button data-i="${i}">${p}</button>`).join("");
  let vp = 0;
  const drawV = () => {
    const rule = vr.querySelector(".v-rule").value, path = paths[vp];
    vr.querySelectorAll(".sq-chips button").forEach((b, k) => b.classList.toggle("on", k === vp));
    const m = path.match(/^\/works\/([^/]+)$/);
    const ok = m && (rule === "str" || /^\d+$/.test(m[1]));
    const cell = (t, c) => `<span class="wb-seg ${c}" style="padding:2px 8px;margin-right:2px">${esc(t)}</span>`;
    vr.querySelector(".v-vis").innerHTML = `<div>ルート　　：${cell("/works/", "c3")}${cell(rule === "int" ? "<int:work_id>" : "<work_id>", "c5")}</div><div>リクエスト：${path.startsWith("/works/") ? cell("/works/", ok || m ? "c3" : "c6") + (m ? cell(m[1], ok ? "c5" : "c6") : cell(path.slice(7), "c6")) : cell(path, "c6")}</div>`;
    vr.querySelector(".v-note").className = "sq-note v-note " + (ok ? "ok" : "ng");
    vr.querySelector(".v-note").innerHTML = ok ? `✅ 当てはまります。<code>work_id = ${rule === "int" ? m[1] + "</code>（<b>整数</b>）" : "'" + m[1] + "'</code>（<b>文字列</b>）"}が、関数の引数に渡されます。` : `❌ 当てはまりません → <b>404 Not Found</b>。${m && rule === "int" ? "<br><small><code>int</code>と指定したので、整数でない<code>abc</code>は、変数になれません。</small>" : "<br><small>ルートの形（<code>/works/</code>のあとに、1つの値）と、合っていません。</small>"}`;
  };
  vr.querySelectorAll(".sq-chips button").forEach((b) => (b.onclick = () => { vp = +b.dataset.i; drawV(); }));
  vr.querySelector(".v-rule").onchange = drawV; drawV();
  put(3, vr, "beforeTable");

  /* ---------- 4. ルートの照合：URL→メソッドの順に確かめる ---------- */
  const routes = [
    { rule: "/", re: /^\/$/, methods: ["GET"], fn: "index()", body: "ホーム" },
    { rule: "/works", re: /^\/works$/, methods: ["GET"], fn: "works()", body: "制作実績の一覧" },
    { rule: "/works/<int:work_id>", re: /^\/works\/(\d+)$/, methods: ["GET"], fn: "work_detail(work_id)", body: "作品の詳細", var: "work_id" },
    { rule: "/echo", re: /^\/echo$/, methods: ["GET", "POST"], fn: "echo()", body: "受け取りました" },
    { rule: "/only-post", re: /^\/only-post$/, methods: ["POST"], fn: "only_post()", body: "POSTを受け取りました" },
  ];
  const reqs = [["GET", "/"], ["GET", "/works/2"], ["GET", "/works/abc"], ["GET", "/nothing"], ["POST", "/echo"], ["GET", "/only-post"], ["POST", "/only-post"]];
  const rs = h(`<div class="wb"><div class="wb-title">🧭 どのルートが答える？：リクエストを選ぶと、Flaskの照合を見られます</div><div class="sq-chips"></div>
    <div class="sq-pair"><div class="rs-routes"></div><div style="flex:1 1 260px" class="rs-res"></div></div></div>`);
  rs.querySelector(".sq-chips").innerHTML = reqs.map(([m, p], i) => `<button data-i="${i}">${m} ${p}</button>`).join("");
  const drawRs = (i) => {
    const [method, path] = reqs[i];
    rs.querySelectorAll(".sq-chips button").forEach((b, k) => b.classList.toggle("on", k === i));
    const hit = routes.find((r) => r.re.test(path));
    const state = !hit ? 404 : hit.methods.includes(method) ? 200 : 405;
    rs.querySelector(".rs-routes").innerHTML = `<table class="wb-tbl"><caption>ルートの一覧（上から調べる）</caption><tr><th>URL</th><th>メソッド</th><th>関数</th><th>照合</th></tr>${routes.map((r) => { const urlOk = r.re.test(path), mOk = r.methods.includes(method); return `<tr class="${r === hit ? (state === 200 ? "hit" : "bad") : "dim"}"><td><code>${esc(r.rule)}</code></td><td>${r.methods.join("・")}</td><td><code>${esc(r.fn)}</code></td><td>${urlOk ? "URL ✔" : "URL ✖"}${urlOk ? (mOk ? " ／ メソッド ✔" : " ／ メソッド ✖") : ""}</td></tr>`; }).join("")}</table>`;
    const m = hit && hit.var ? path.match(hit.re)[1] : null;
    rs.querySelector(".rs-res").innerHTML = `<div class="sq-note ${state === 200 ? "ok" : "ng"}" style="font-weight:normal"><div style="font-size:15px"><b>${method} ${path}</b></div>${state === 200 ? `✅ <code>${esc(hit.fn)}</code>が呼ばれます${m ? `（<code>${hit.var} = ${m}</code>）` : ""}。<br>→ <b>200 OK</b>：${esc(hit.body)}` : state === 405 ? `⚠️ URLは<code>${esc(hit.rule)}</code>に合いますが、<b>${method}</b>は受け付けません。<br>→ <b>405 Method Not Allowed</b>` : `❌ URLに合うルートが、ありません。<br>→ <b>404 Not Found</b>`}</div>`;
  };
  rs.querySelectorAll(".sq-chips button").forEach((b) => (b.onclick = () => drawRs(+b.dataset.i)));
  drawRs(0);
  put(4, rs, { after: "どのルートが答えるか", tag: "p" });

  /* ---------- 5. エラーのときの流れ ---------- */
  const eph = holder(); put(5, eph, { after: "エラーのときの流れ", tag: "p" });
  makeFlow(eph, {
    title: "🚨 <code>abort(404)</code>を呼ぶと、何が起きる？",
    nodes: [{ id: "b", emoji: "💻", name: "ブラウザ", sub: "/works/99 を開く" }, { id: "v", emoji: "🧩", name: "ビュー関数", sub: "work_detail(99)" }, { id: "e", emoji: "🛟", name: "エラーハンドラ", sub: "@app.errorhandler(404)" }],
    steps: [
      { text: "ブラウザが、存在しない作品<code>/works/99</code>を開きます。", run: async (a) => { a.mark("b"); await a.send("b", "v", "✉️", "GET /works/99"); } },
      { text: "ビュー関数が、「99番は無い」と気づいて、<code>abort(404)</code>を呼びます。<b>関数は、ここで止まります</b>。", run: async (a) => { a.mark("v"); a.say("v", "99番は無い → abort(404)"); await sleep(1200); } },
      { text: "Flaskが、<b>404用のエラーハンドラ</b>を探して、呼び出します。", run: async (a) => { a.mark("v"); await a.send("v", "e", "🚨", "404"); } },
      { text: "エラーハンドラが、エラーページと、<b>ステータスコード404</b>を返します。", run: async (a) => { a.mark("e"); await a.send("e", "b", "📄", "ページが見つかりません, 404"); a.say("b", "404 Not Found"); } },
    ],
  });

  /* ---------- 6. 静的ファイル：フォルダの場所と、URL ---------- */
  const files = [["static/css/style.css", "/static/css/style.css", "url_for('static', filename='css/style.css')"], ["static/js/common.js", "/static/js/common.js", "url_for('static', filename='js/common.js')"], ["static/img/avatar.png", "/static/img/avatar.png", "url_for('static', filename='img/avatar.png')"]];
  const sf = h(`<div class="wb"><div class="wb-title">📁 staticフォルダのファイルは、<code>/static/…</code>というURLで取り出せます</div><div class="sq-chips"></div><div class="sq-note sf-note" style="font-size:15px"></div></div>`);
  sf.querySelector(".sq-chips").innerHTML = files.map((f, i) => `<button data-i="${i}">${f[0]}</button>`).join("");
  const drawSf = (i) => { sf.querySelectorAll(".sq-chips button").forEach((b, k) => b.classList.toggle("on", k === i)); const f = files[i]; sf.querySelector(".sf-note").innerHTML = `📄 ファイルの場所：<code>${f[0]}</code><br>⬇ ブラウザからのURL：<code>${f[1]}</code><br>🔧 テンプレートの中の書き方：<code>{{ ${esc(f[2])} }}</code>`; };
  sf.querySelectorAll(".sq-chips button").forEach((b) => (b.onclick = () => drawSf(+b.dataset.i)));
  drawSf(0);
  put(6, sf, "end");
})();
