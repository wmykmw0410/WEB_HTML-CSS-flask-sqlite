/* api：ページとAPIの違い・PythonとJSON・APIのシミュレーター・ステータスコードの選択・fetchの流れ・ログインとAPI を、図で説明する */
(function () {
  const { h, put, makeFlow, sleep } = WB;
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");

  /* ---------- 1. 同じデータを、HTMLで返す / JSONで返す ---------- */
  const data = [{ id: 1, title: "メモ帳アプリ", tags: ["JavaScript", "Python"] }, { id: 2, title: "ポートフォリオサイト", tags: ["HTML/CSS"] }];
  const pa = h(`<div class="wb"><div class="wb-title">📄 同じデータを、「ページ（HTML）」と「API（JSON）」で返すと？</div>
    <div class="sq-chips"><button data-m="html" class="on">ページ（HTML）を返す</button><button data-m="json">API（JSON）を返す</button></div>
    <div class="sq-pair"><div style="flex:1 1 300px"><b>ブラウザに届くレスポンスのボディ</b><pre class="wb-code a-body" style="margin-top:4px"></pre></div><div style="flex:1 1 280px"><b>受け取った側は？</b><div class="sq-note a-who" style="margin-top:4px"></div></div></div></div>`);
  const drawA = (m) => {
    pa.querySelectorAll(".sq-chips button").forEach((b) => b.classList.toggle("on", b.dataset.m === m));
    pa.querySelector(".a-body").textContent = m === "html" ? "<ul>\n" + data.map((d) => `  <li>${d.title}（${d.tags.join("・")}）</li>`).join("\n") + "\n</ul>" : JSON.stringify(data, null, 2).replace(/\[\n\s+"JavaScript",\n\s+"Python"\n\s+\]/, '["JavaScript", "Python"]').replace(/\[\n\s+"HTML\/CSS"\n\s+\]/, '["HTML/CSS"]');
    pa.querySelector(".a-who").className = "sq-note a-who ok";
    pa.querySelector(".a-who").innerHTML = m === "html" ? "👀 <b>ブラウザが、そのまま表示</b>します。見た目まで決まっているので、<b>タグごとにデータを取り出したり、別の画面で使い回したり</b>するのは、大変です。" : "🧮 <b>JavaScriptが、データとして使います</b>：並べ替える・絞り込む・好きな見た目で表示する。<b>スマホのアプリ</b>や<b>ほかのサービス</b>も、同じデータを使えます。";
  };
  pa.querySelectorAll(".sq-chips button").forEach((b) => (b.onclick = () => drawA(b.dataset.m))); drawA("html");
  put(1, pa, "end");

  /* ---------- 2. PythonとJSONの対応 ---------- */
  const map = [["辞書 {'id': 1}", '{"id": 1}', "オブジェクト：<code>{}</code>。キーは、必ず<b>ダブルクォート</b>。"], ["リスト ['a', 'b']", '["a", "b"]', "配列：<code>[]</code>。"], ["文字列 'こんにちは'", '"こんにちは"', "文字列は、<b>ダブルクォート</b>で囲みます（シングルは使えません）。"], ["True / False", "true / false", "<b>小文字</b>で書きます。"], ["None", "null", "「値が無い」を表します。"], ["数値 3 / 3.14", "3 / 3.14", "そのまま同じです。"]];
  const jp = h(`<div class="wb"><div class="wb-title">🔄 <code>jsonify</code>：PythonのデータがJSONになると、書き方が変わります</div><table class="wb-tbl"><tr><th>🐍 Python</th><th>➡</th><th>JSON</th><th>ポイント</th></tr>${map.map((r) => `<tr><td><code>${esc(r[0])}</code></td><td>➡</td><td><code>${esc(r[1])}</code></td><td>${r[2]}</td></tr>`).join("")}</table>
    <div class="sq-note">例：<code>{'id': 1, 'done': True, 'note': None}</code> ➡ <code>{"id": 1, "done": true, "note": null}</code></div></div>`);
  put(2, jp, { after: "jsonify", tag: "table" });

  /* ---------- 3. APIシミュレーター ---------- */
  const initW = () => [{ id: 1, title: "メモ帳アプリ" }, { id: 2, title: "ポートフォリオサイト" }];
  let W = initW();
  const reqs = [["GET", "/api/works", ""], ["GET", "/api/works/1", ""], ["POST", "/api/works", '{"title": "新しい作品"}'], ["PUT", "/api/works/1", '{"title": "更新後"}'], ["DELETE", "/api/works/2", ""], ["GET", "/api/works/99", ""], ["POST", "/api/works", "{}"]];
  const sim = h(`<div class="wb"><div class="wb-title">🧪 APIを呼んでみる：リクエストを選んで、レスポンスと、データの変化を確かめましょう</div>
    <div class="sq-chips"></div><div class="wb-ctl"><select class="m-m"><option>GET</option><option>POST</option><option>PUT</option><option>DELETE</option></select><input class="m-u" value="/api/works" size="18"><input class="m-b" placeholder='ボディ（JSON）' size="26"><button class="main m-send">▶ 送信</button><button class="m-rst">↺ データを、最初に戻す</button></div>
    <div class="sq-pair"><div style="flex:1 1 280px"><b>📨 リクエスト</b><pre class="wb-code m-req" style="margin-top:4px;min-height:3em"></pre><b>📩 レスポンス</b><pre class="wb-code m-res" style="margin-top:4px;min-height:5em"></pre></div><div class="m-data" style="flex:1 1 220px"></div></div></div>`);
  sim.querySelector(".sq-chips").innerHTML = reqs.map(([m, u, b], i) => `<button data-i="${i}">${m} ${u.replace("/api/works", "…")}${b ? " " + b.slice(0, 9) : ""}</button>`).join("");
  const respond = (m, u, b) => {
    const mm = u.match(/^\/api\/works(?:\/(\d+))?$/); if (!mm) return [404, { error: "見つかりません" }];
    const id = mm[1] ? +mm[1] : null, find = () => W.find((w) => w.id === id);
    let body; try { body = b ? JSON.parse(b) : null; } catch (e) { body = undefined; }
    if (id === null) {
      if (m === "GET") return [200, W];
      if (m === "POST") { if (!body || typeof body.title !== "string" || !body.title.trim()) return [400, { error: "title は必須です" }]; const w = { id: Math.max(0, ...W.map((x) => x.id)) + 1, title: body.title.trim() }; W.push(w); return [201, w]; }
    } else {
      if (m === "GET") return find() ? [200, find()] : [404, { error: "作品が見つかりません" }];
      if (m === "PUT") { if (!find()) return [404, { error: "作品が見つかりません" }]; if (!body || typeof body.title !== "string" || !body.title.trim()) return [400, { error: "title は必須です" }]; find().title = body.title.trim(); return [200, find()]; }
      if (m === "DELETE") { if (!find()) return [404, { error: "作品が見つかりません" }]; W = W.filter((w) => w.id !== id); return [204, null]; }
    }
    return [405, { error: "このメソッドは使えません" }];
  };
  const names = { 200: "OK", 201: "CREATED", 204: "NO CONTENT", 400: "BAD REQUEST", 404: "NOT FOUND", 405: "METHOD NOT ALLOWED" };
  const drawD = () => { sim.querySelector(".m-data").innerHTML = `<table class="wb-tbl"><caption>サーバーが持っているデータ</caption><tr><th>id</th><th>title</th></tr>${W.map((w) => `<tr><td>${w.id}</td><td>${esc(w.title)}</td></tr>`).join("") || '<tr><td colspan="2">（空）</td></tr>'}</table>`; };
  const send = () => {
    const m = sim.querySelector(".m-m").value, u = sim.querySelector(".m-u").value, b = sim.querySelector(".m-b").value;
    sim.querySelector(".m-req").textContent = `${m} ${u}` + (b ? `\nContent-Type: application/json\n\n${b}` : "");
    const [code, json] = respond(m, u, b);
    sim.querySelector(".m-res").textContent = `HTTP/1.1 ${code} ${names[code]}` + (json === null ? "" : `\nContent-Type: application/json\n\n${JSON.stringify(json)}`);
    sim.querySelector(".m-res").style.color = code >= 400 ? "#ffa8a8" : ""; drawD();
  };
  sim.querySelectorAll(".sq-chips button").forEach((b) => (b.onclick = () => { const [m, u, bd] = reqs[+b.dataset.i]; sim.querySelector(".m-m").value = m; sim.querySelector(".m-u").value = u; sim.querySelector(".m-b").value = bd; send(); }));
  sim.querySelector(".m-send").onclick = send; sim.querySelector(".m-rst").onclick = () => { W = initW(); drawD(); sim.querySelector(".m-res").textContent = ""; sim.querySelector(".m-req").textContent = ""; };
  drawD();
  put(3, sim, { after: "試してみる", tag: "p" });

  /* ---------- 4. どのステータスコードを返す？（選択クイズ） ---------- */
  const quiz = [
    { q: "作品の追加に、<b>成功した</b>（新しく作った）", a: 201, why: "新しいものを<b>作ったとき</b>は、<b>201 Created</b>。作ったものを、ボディで返します。" },
    { q: "作品の削除に成功した（返す中身は、無い）", a: 204, why: "成功したが、<b>返す中身が無い</b>ときは、<b>204 No Content</b>。" },
    { q: "<code>/api/works/99</code>を取得しようとしたが、99番は<b>無い</b>", a: 404, why: "存在しないものは、<b>404 Not Found</b>。" },
    { q: "追加のリクエストで、<code>title</code>が<b>空</b>だった", a: 400, why: "<b>お願いの内容が正しくない</b>ときは、<b>400 Bad Request</b>。" },
    { q: "<b>ログインしていない</b>人が、作品を削除しようとした", a: 401, why: "ログインが必要なのに、していないときは、<b>401 Unauthorized</b>。" },
    { q: "作品の一覧を、<b>正しく取得できた</b>", a: 200, why: "ふつうの成功は、<b>200 OK</b>。" },
  ];
  const qz = h(`<div class="wb"><div class="wb-title">🎯 どのステータスコードを返す？：場面を選んで、答えてみましょう</div><div class="sq-chips q-s"></div><div class="wb-card gray q-q" style="text-align:left;font-size:16px"></div>
    <div class="sq-chips q-a"></div><div class="sq-note q-n"></div></div>`);
  qz.querySelector(".q-s").innerHTML = quiz.map((_, i) => `<button data-i="${i}">場面${i + 1}</button>`).join("");
  qz.querySelector(".q-a").innerHTML = [200, 201, 204, 400, 401, 404].map((c) => `<button data-c="${c}">${c}</button>`).join("");
  let qi = 0;
  const drawQ = () => { qz.querySelectorAll(".q-s button").forEach((b, k) => b.classList.toggle("on", k === qi)); qz.querySelector(".q-q").innerHTML = "📝 " + quiz[qi].q; qz.querySelectorAll(".q-a button").forEach((b) => b.classList.remove("on")); const n = qz.querySelector(".q-n"); n.className = "sq-note q-n"; n.innerHTML = "👆 下から、ステータスコードを選んでください"; };
  qz.querySelectorAll(".q-s button").forEach((b) => (b.onclick = () => { qi = +b.dataset.i; drawQ(); }));
  qz.querySelectorAll(".q-a button").forEach((b) => (b.onclick = () => { qz.querySelectorAll(".q-a button").forEach((x) => x.classList.toggle("on", x === b)); const ok = +b.dataset.c === quiz[qi].a, n = qz.querySelector(".q-n"); n.className = "sq-note q-n " + (ok ? "ok" : "ng"); n.innerHTML = (ok ? "✅ 正解！" : `❌ ちがいます（${b.dataset.c}）。正解は<b>${quiz[qi].a}</b>です。`) + "<br>" + quiz[qi].why; }));
  drawQ();
  put(4, qz, { after: "どのステータスコードを返す？", tag: "p" });

  /* ---------- 7. fetchで、画面が書き換わるまで ---------- */
  const ph = document.createElement("div"); put(7, ph, { after: "画面が書き換わるまで", tag: "p" });
  makeFlow(ph, {
    title: "🔄 <code>fetch</code>で、ページを再読み込みせずに、画面を書き換えます",
    nodes: [{ id: "js", emoji: "📜", name: "JavaScript", sub: "ページの中で動く" }, { id: "s", emoji: "🐍", name: "Flask（API）", sub: "/api/works" }, { id: "dom", emoji: "🖼️", name: "画面（DOM）", sub: "表示されている部分" }],
    steps: [
      { text: "JavaScriptが、<code>fetch('/api/works')</code>で、APIに<b>リクエスト</b>を送ります。ページは、そのまま表示されたままです。", run: async (a) => { a.mark("js"); await a.send("js", "s", "✉️", "GET /api/works"); } },
      { text: "Flaskが、データを<b>JSON</b>にして、返します。", run: async (a) => { a.mark("s"); a.say("s", "jsonify(works)"); await sleep(900); await a.send("s", "js", "📦", "200 + JSON"); } },
      { text: "JavaScriptが、<code>await response.json()</code>で、JSONを、<b>JavaScriptのデータ</b>に変えます。", run: async (a) => { a.mark("js"); a.say("js", "works = [{…}, {…}]"); await sleep(1100); } },
      { text: "JavaScriptが、データから<b>要素を作って</b>、画面（DOM）に差し込みます。<b>必要な部分だけ</b>が、書き換わります。", run: async (a) => { a.mark("js"); await a.send("js", "dom", "🧩", "要素を差し込む"); a.mark("dom"); a.say("dom", "一覧が更新された！"); await sleep(800); } },
    ],
  });

  /* ---------- 8. ログインとAPI：読むだけは誰でも、書き込みはログインが必要 ---------- */
  let lg = false;
  const au = h(`<div class="wb"><div class="wb-title">🔑 APIの書き込みは、ログインが必要：状態とリクエストを選ぶと？</div>
    <div><b>① ログイン状態</b></div><div class="sq-chips u-s"><button data-v="0" class="on">未ログイン</button><button data-v="1">ログイン中</button></div>
    <div><b>② リクエスト</b></div><div class="sq-chips u-r">${["GET /api/works", "POST /api/works", "PUT /api/works/1", "DELETE /api/works/1"].map((t, i) => `<button data-i="${i}" class="${i === 1 ? "on" : ""}">${t}</button>`).join("")}</div>
    <div class="u-steps" style="margin:8px 0"></div><div class="sq-note u-res"></div></div>`);
  let ui = 1;
  const drawU = () => {
    au.querySelectorAll(".u-s button").forEach((b) => b.classList.toggle("on", (b.dataset.v === "1") === lg)); au.querySelectorAll(".u-r button").forEach((b, k) => b.classList.toggle("on", k === ui));
    const m = ["GET", "POST", "PUT", "DELETE"][ui], write = m !== "GET";
    au.querySelector(".u-steps").innerHTML = `<div>${write ? "✔" : "✖"} メソッドが、<code>GET</code>以外（書き込み）？ → <code>before_request</code>が、ログインを確かめる</div>` + (write ? `<div>${lg ? "✔" : "✖"} ログインしている？</div>` : "");
    const r = au.querySelector(".u-res");
    if (!write) { r.className = "sq-note u-res ok"; r.innerHTML = "✅ 読み取りは、誰でもできます：<b>200 OK</b> と JSON。"; }
    else if (lg) { r.className = "sq-note u-res ok"; r.innerHTML = `✅ ログイン中なので、処理が実行されます：<b>${{ POST: "201 Created", PUT: "200 OK", DELETE: "204 No Content" }[m]}</b>。`; }
    else { r.className = "sq-note u-res ng"; r.innerHTML = "🚫 <b>401 Unauthorized</b> と、<code>{\"error\": \"ログインが必要です\"}</code>。<br><small>APIは、ログイン画面（HTML）へは移動させず、<b>JSONでエラー</b>を返します。</small>"; }
  };
  au.querySelectorAll(".u-s button").forEach((b) => (b.onclick = () => { lg = b.dataset.v === "1"; drawU(); })); au.querySelectorAll(".u-r button").forEach((b) => (b.onclick = () => { ui = +b.dataset.i; drawU(); })); drawU();
  put(8, au, { after: "ログインしていないと、どうなるか", tag: "p" });
})();
