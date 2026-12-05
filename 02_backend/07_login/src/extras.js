/* 07_login：Cookieとセッション・署名・ハッシュと塩・ログインが必要なページ・移動先の安全確認 を、図で説明する */
(function () {
  const { h, put, makeFlow, sleep } = WB;
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");

  /* SHA-256（説明用の図のために、ブラウザの中で計算する。UTF-8に変換してから、ハッシュにする） */
  function sha256(str) {
    const ascii = unescape(encodeURIComponent(str)); const rr = (v, a) => (v >>> a) | (v << (32 - a)); const maxWord = Math.pow(2, 32);
    let result = "", words = [], len = ascii.length * 8, hash = [], k = [], pc = 0, comp = {}, a = ascii;
    for (let c = 2; pc < 64; c++) if (!comp[c]) { for (let i = 0; i < 313; i += c) comp[i] = c; hash[pc] = (Math.pow(c, 0.5) * maxWord) | 0; k[pc++] = (Math.pow(c, 1 / 3) * maxWord) | 0; }
    a += "\x80"; while (a.length % 64 - 56) a += "\x00";
    for (let i = 0; i < a.length; i++) words[i >> 2] |= a.charCodeAt(i) << (((3 - i) % 4) * 8);
    words[words.length] = (len / maxWord) | 0; words[words.length] = len;
    for (let j = 0; j < words.length;) {
      const w = words.slice(j, (j += 16)), old = hash; hash = hash.slice(0, 8);
      for (let i = 0; i < 64; i++) {
        const w15 = w[i - 15], w2 = w[i - 2], A = hash[0], E = hash[4];
        const t1 = hash[7] + (rr(E, 6) ^ rr(E, 11) ^ rr(E, 25)) + ((E & hash[5]) ^ (~E & hash[6])) + k[i] + (w[i] = i < 16 ? w[i] : (w[i - 16] + (rr(w15, 7) ^ rr(w15, 18) ^ (w15 >>> 3)) + w[i - 7] + (rr(w2, 17) ^ rr(w2, 19) ^ (w2 >>> 10))) | 0);
        const t2 = (rr(A, 2) ^ rr(A, 13) ^ rr(A, 22)) + ((A & hash[1]) ^ (A & hash[2]) ^ (hash[1] & hash[2]));
        hash = [(t1 + t2) | 0].concat(hash); hash[4] = (hash[4] + t1) | 0;
      }
      for (let i = 0; i < 8; i++) hash[i] = (hash[i] + old[i]) | 0;
    }
    for (let i = 0; i < 8; i++) for (let j = 3; j + 1; j--) { const b = (hash[i] >> (j * 8)) & 255; result += (b < 16 ? 0 : "") + b.toString(16); }
    return result;
  }
  window.__sha256 = sha256;   // テスト用

  /* ---------- 1. ログインの流れ（Cookieとセッション） ---------- */
  const ph1 = document.createElement("div"); put(1, ph1, "beforeTable");
  makeFlow(ph1, {
    title: "🎬 サーバーは、どうやって「ログイン済みの人」だと知る？",
    nodes: [{ id: "b", emoji: "💻", name: "ブラウザ", sub: "Cookieを保存できる" }, { id: "s", emoji: "🐍", name: "Flask", sub: "Flask-Login" }],
    steps: [
      { text: "HTTPは<b>前のリクエストを覚えていません</b>。ログイン前に<code>/admin/</code>を開いても、サーバーは「だれ？」", run: async (f) => { await f.send("b", "s", "✉️", "GET /admin/"); f.mark("s"); f.say("s", "だれ？ 🤔"); await sleep(900); await f.send("s", "b", "↩️", "302 ログインへ"); } },
      { text: "ログイン画面で、ユーザー名とパスワードを<b>POST</b>します。", run: async (f) => { await f.send("b", "s", "📦", "POST /auth/login"); f.mark("s"); } },
      { text: "正しければ、Flaskは<b>セッション</b>（「adminさんが、ログイン中」というメモ）を作り、<b>Cookie</b>に、署名つきの印を入れて返します。", run: async (f) => { f.mark("s"); f.say("s", "session: user_id=1"); await sleep(800); await f.send("s", "b", "🍪", "Set-Cookie: session=…"); f.say("b", "🍪 を保存"); } },
      { text: "このあと、ブラウザは、<b>リクエストのたびにCookieを自動で付けて</b>送ります。", run: async (f) => { f.mark("b"); await f.send("b", "s", "✉️🍪", "GET /admin/ + Cookie"); f.mark("s"); } },
      { text: "Flaskは、Cookieの署名を確かめて<b>「ログイン済みのadminさん」</b>と分かり（<code>current_user</code>）、ページを返します。", run: async (f) => { f.mark("s"); f.say("s", "current_user = admin"); await sleep(900); await f.send("s", "b", "📄", "管理画面"); } },
    ],
  });

  /* ---------- 1. 署名：書き換えると、見破られる ---------- */
  const SECRET = "dev-secret-key";
  const sg = h(`<div class="wb"><div class="wb-title">🖋️ 署名：Cookieを書き換えて、なりすまそうとすると？（説明用の簡易な署名です）</div>
    <div class="sq-pair"><div class="wb-card blue" style="flex:1 1 280px;text-align:left"><b>🍪 ブラウザのCookie</b><div style="margin-top:4px">内容：<code class="g-c"></code></div><div>署名：<code class="g-s"></code></div></div>
    <div class="wb-card green" style="flex:1 1 280px;text-align:left"><b>🐍 サーバーの確認</b><div class="g-v" style="margin-top:4px">（まだ確認していません）</div><small>署名 = ハッシュ（内容 + SECRET_KEY）</small></div></div>
    <div class="wb-ctl"><button class="g-edit">✏️ 内容を書き換える（user_id=1 → 2）</button><button class="g-fake">🕵️ 署名も作り直そうとする（SECRET_KEYは知らない）</button><button class="main g-ver">🔍 サーバーで確認する</button><button class="g-rst">↺ 最初から</button></div></div>`);
  let ck;
  const initSg = () => { ck = { c: "user_id=1", s: sha256("user_id=1|" + SECRET).slice(0, 16) }; };
  const drawSg = (v) => { sg.querySelector(".g-c").textContent = ck.c; sg.querySelector(".g-s").textContent = ck.s; sg.querySelector(".g-v").innerHTML = v || "（まだ確認していません）"; };
  sg.querySelector(".g-edit").onclick = () => { ck.c = "user_id=2"; drawSg(); };
  sg.querySelector(".g-fake").onclick = () => { ck.c = "user_id=2"; ck.s = sha256("user_id=2|" + "推測した鍵").slice(0, 16); drawSg(); };
  sg.querySelector(".g-ver").onclick = () => { const ok = sha256(ck.c + "|" + SECRET).slice(0, 16) === ck.s; drawSg(ok ? `✅ <b>署名が一致</b>：改ざんされていません。<code>${esc(ck.c)}</code>として扱います。` : `❌ <b>署名が一致しません</b>：偽物のCookieです。<b>無視します</b>（ログインしていない扱い）。`); };
  sg.querySelector(".g-rst").onclick = () => { initSg(); drawSg(); }; initSg(); drawSg();
  put(1, sg, { after: "署名で、改ざんを見破る", tag: "p" });

  /* ---------- 2. ハッシュと塩 ---------- */
  const rnd = () => Math.random().toString(36).slice(2, 8);
  const hs = h(`<div class="wb"><div class="wb-title">🔐 ハッシュ化：パスワードを変えると？ 塩を変えると？（説明用の図：実際のFlaskは、より強い方式です）</div>
    <div class="wb-ctl"><label>登録するパスワード：<input class="h-pw" value="admin1234" size="14"></label><button class="h-salt">🧂 塩を変える</button></div>
    <table class="wb-tbl"><tr><th>保存のしかた</th><th>データベースに保存される値</th></tr>
      <tr><td>❌ 平文（そのまま）</td><td><code class="h-a"></code></td></tr>
      <tr><td>△ ハッシュ（塩なし）</td><td><code class="h-b"></code></td></tr>
      <tr><td>✅ 塩つきのハッシュ</td><td><code class="h-c"></code></td></tr></table>
    <div class="wb-ctl" style="margin-top:8px"><label>ログインで入力するパスワード：<input class="h-in" value="admin1234" size="14"></label></div><div class="sq-note h-v"></div></div>`);
  let salt = rnd();
  const drawH = () => {
    const pw = hs.querySelector(".h-pw").value, inp = hs.querySelector(".h-in").value;
    hs.querySelector(".h-a").textContent = pw; hs.querySelector(".h-b").textContent = sha256(pw).slice(0, 40) + "…"; hs.querySelector(".h-c").textContent = salt + "$" + sha256(salt + pw).slice(0, 40) + "…";
    const ok = sha256(salt + inp) === sha256(salt + pw);
    hs.querySelector(".h-v").className = "sq-note h-v " + (ok ? "ok" : "ng");
    hs.querySelector(".h-v").innerHTML = ok ? "✅ <b>照合：一致</b>。入力したパスワードを、保存された塩で、同じようにハッシュ化したら、保存された値と同じになりました。ログイン成功です。" : "❌ <b>照合：不一致</b>。ハッシュ値が違うので、ログインできません。<br><small>1文字違うだけで、ハッシュ値は、まったく別のものになります。</small>";
  };
  hs.querySelector(".h-pw").oninput = drawH; hs.querySelector(".h-in").oninput = drawH; hs.querySelector(".h-salt").onclick = () => { salt = rnd(); drawH(); }; drawH();
  put(2, hs, { after: "ハッシュを、試してみる", tag: "p" });

  /* ---------- 4. ログインが必要なページを、開くと？ ---------- */
  const pages = [["GET", "/"], ["GET", "/works"], ["GET", "/admin/"], ["GET", "/admin/works"]];
  let logged = false, pi = 2;
  const lg = h(`<div class="wb"><div class="wb-title">🚪 ログイン状態と、開くURLで、サイトの動きが変わります</div>
    <div><b>① ログイン状態</b></div><div class="sq-chips l-st"><button data-v="0" class="on">未ログイン</button><button data-v="1">ログイン中</button></div>
    <div><b>② 開くURL</b></div><div class="sq-chips l-u"></div><div class="l-steps" style="margin:8px 0"></div><div class="sq-note l-res"></div></div>`);
  lg.querySelector(".l-u").innerHTML = pages.map(([m, p], i) => `<button data-i="${i}">${m} ${p}</button>`).join("");
  const drawL = () => {
    lg.querySelectorAll(".l-st button").forEach((b) => b.classList.toggle("on", (+b.dataset.v === 1) === logged)); lg.querySelectorAll(".l-u button").forEach((b, k) => b.classList.toggle("on", k === pi));
    const path = pages[pi][1], admin = path.startsWith("/admin");
    const row = (ok, t) => `<div>${ok === null ? "➖" : ok ? "✔" : "✖"} ${t}</div>`;
    let steps = row(admin, `URLが、<code>/admin</code>（Blueprintの<code>url_prefix</code>）で始まる？`);
    if (admin) steps += row(logged, `<code>before_request</code>の<code>@login_required</code>：ログインしている？`);
    lg.querySelector(".l-steps").innerHTML = steps;
    const res = lg.querySelector(".l-res");
    if (!admin) { res.className = "sq-note l-res ok"; res.innerHTML = `✅ 保護されていないページなので、<b>200 OK</b>：誰でも見られます。`; }
    else if (logged) { res.className = "sq-note l-res ok"; res.innerHTML = `✅ ログイン中なので、<b>200 OK</b>：管理画面が表示されます。`; }
    else { res.className = "sq-note l-res ng"; res.innerHTML = `🚫 未ログインなので、<b>302</b>：<code>/auth/login?next=${esc(path)}</code>へ移動します。<br><small>ログインに成功すると、<code>next</code>の<code>${esc(path)}</code>へ戻ります。</small>`; }
  };
  lg.querySelectorAll(".l-st button").forEach((b) => (b.onclick = () => { logged = b.dataset.v === "1"; drawL(); })); lg.querySelectorAll(".l-u button").forEach((b) => (b.onclick = () => { pi = +b.dataset.i; drawL(); })); drawL();
  put(4, lg, { after: "ページを開くと、どうなるか", tag: "p" });

  /* ---------- 5. 移動先は、安全か？ ---------- */
  const presets = ["/admin/works", "/works?tag=Python", "http://evil.example/", "//evil.example/", "/\\evil.example", ""];
  const nx = h(`<div class="wb"><div class="wb-title">🧭 ログイン後の移動先（<code>?next=…</code>）：安全か、調べてみましょう</div>
    <div class="sq-chips n-p"></div><div class="wb-ctl"><label><code>next</code>：<input class="n-in" size="34"></label></div><div class="n-chk" style="margin:6px 0"></div><div class="sq-note n-res"></div></div>`);
  nx.querySelector(".n-p").innerHTML = presets.map((p, i) => `<button data-i="${i}">${p === "" ? "（空）" : esc(p)}</button>`).join("");
  const drawN = () => {
    const t = nx.querySelector(".n-in").value;
    const checks = [["空でない", !!t], ["<code>/</code>で始まる（このサイトの中のパス）", t.startsWith("/")], ["<code>//</code>で始まらない（ほかのサイトを指さない）", t !== "" && !t.startsWith("//")], ["<code>\\</code>を含まない（ブラウザは、<code>\\</code>を<code>/</code>として扱う）", !t.includes("\\")]];
    let ok = true; nx.querySelector(".n-chk").innerHTML = checks.map(([n, v]) => { const mark = ok ? (v ? "✔" : "✖") : "…"; if (!v) ok = false; return `<div>${mark} ${n}</div>`; }).join("");
    const res = nx.querySelector(".n-res"); res.className = "sq-note n-res " + (ok ? "ok" : "ng");
    res.innerHTML = ok ? `✅ <b>安全</b>：ログイン後、<code>${esc(t)}</code>へ移動します。` : `🚫 <b>安全でない</b>：移動先を無視して、ホーム（<code>/admin/</code>）へ移動します。ほかのサイトへは、行かせません。`;
  };
  nx.querySelector(".n-in").oninput = drawN;
  nx.querySelectorAll(".n-p button").forEach((b) => (b.onclick = () => { nx.querySelector(".n-in").value = presets[+b.dataset.i]; drawN(); }));
  nx.querySelector(".n-in").value = presets[0]; drawN();
  put(5, nx, { after: "移動先を、確かめてみる", tag: "p" });
})();
