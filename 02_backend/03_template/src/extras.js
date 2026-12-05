/* 03_template：テンプレート＋値＝HTML・for/if・フィルター・エスケープ・継承・url_for を、図で説明する */
(function () {
  const { h, put } = WB;
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

  /* ---------- 1. テンプレート + 値 = 完成したHTML ---------- */
  const tpl = h(`<div class="wb"><div class="wb-title">🧁 テンプレート + 値 = 完成したHTML：右の値を変えると、結果が変わります</div>
    <div class="sq-pair" style="align-items:stretch">
      <div style="flex:1 1 230px"><b>① テンプレート</b><pre class="wb-code" style="margin-top:4px">&lt;h1&gt;<span class="wb-seg c5">{{ name }}</span> さんのページ&lt;/h1&gt;\n&lt;p&gt;<span class="wb-seg c2">{{ age }}</span> 歳です。&lt;/p&gt;</pre></div>
      <div style="align-self:center;font-size:24px">＋</div>
      <div style="flex:1 1 200px"><b>② Pythonから渡す値</b><div class="wb-card blue" style="text-align:left;margin-top:4px"><code>name=</code><input class="t-name" value="山田 太郎" size="10"><br><code>age=</code><input class="t-age" type="number" value="25" style="width:5em"></div></div>
      <div style="align-self:center;font-size:24px">＝</div>
      <div style="flex:1 1 230px"><b>③ 完成したHTML</b><pre class="wb-code t-out" style="margin-top:4px"></pre><div class="sq-note t-view" style="font-size:18px"></div></div></div></div>`);
  const drawT = () => {
    const n = tpl.querySelector(".t-name").value, a = tpl.querySelector(".t-age").value;
    tpl.querySelector(".t-out").innerHTML = `&lt;h1&gt;<span class="wb-seg c5">${esc(n)}</span> さんのページ&lt;/h1&gt;\n&lt;p&gt;<span class="wb-seg c2">${esc(a)}</span> 歳です。&lt;/p&gt;`;
    tpl.querySelector(".t-view").innerHTML = `<b>ブラウザの表示：</b><br><span style="font-size:1.5em;font-weight:bold">${esc(n)} さんのページ</span><br>${esc(a)} 歳です。`;
  };
  tpl.querySelectorAll("input").forEach((i) => (i.oninput = drawT)); drawT();
  put(1, tpl, { after: "テンプレートとは", tag: "table" });

  /* ---------- 2. for と if：件数で、結果が変わる ---------- */
  const works = ["メモ帳アプリ（2026-09）", "ポートフォリオサイト（2026-08）", "カフェのランディングページ（2026-07）", "タイピング練習ゲーム（2026-06）"];
  const lp = h(`<div class="wb"><div class="wb-title">🔁 <code>for</code>と<code>else</code>：作品の件数を変えると、<code>&lt;li&gt;</code>が増減します</div>
    <div class="wb-ctl"><label>作品の件数：<input class="l-n" type="range" min="0" max="4" value="2"> <output class="l-o">2</output>件</label></div>
    <div class="sq-pair"><div style="flex:1 1 260px"><b>テンプレート</b><pre class="wb-code l-code" style="margin-top:4px"></pre></div><div style="flex:1 1 260px"><b>できあがるHTML</b><pre class="wb-code l-out" style="margin-top:4px"></pre></div></div></div>`);
  const drawL = () => {
    const n = +lp.querySelector(".l-n").value; lp.querySelector(".l-o").textContent = n;
    const lines = n ? works.slice(0, n).map((w, i) => `  <li>${i + 1}. ${w}</li>`) : ["  <li>作品はまだありません</li>"];
    lp.querySelector(".l-code").innerHTML = `&lt;ul&gt;\n  <span class="wb-seg c6">{% for work in works %}</span>\n    &lt;li&gt;{{ loop.index }}. {{ work }}&lt;/li&gt;\n  <span class="wb-seg c4">{% else %}</span>\n    &lt;li&gt;作品はまだありません&lt;/li&gt;\n  <span class="wb-seg c6">{% endfor %}</span>\n&lt;/ul&gt;`;
    lp.querySelector(".l-out").innerHTML = esc("<ul>\n" + lines.join("\n") + "\n</ul>");
  };
  lp.querySelector(".l-n").oninput = drawL; drawL();
  put(2, lp, "beforeTable");

  /* ---------- 3. フィルター：表示する前に、値を加工する ---------- */
  const fl = [
    { e: "{{ works|length }}", v: "works = ['メモ帳', 'サイト', 'ゲーム']", o: "3", n: "<b>length</b>：要素の<b>数</b>を返します。" },
    { e: "{{ tags|join(' / ') }}", v: "tags = ['HTML', 'CSS', 'Python']", o: "HTML / CSS / Python", n: "<b>join</b>：リストの要素を、指定した文字で<b>つなげます</b>。" },
    { e: "{{ code|upper }}", v: "code = 'python'", o: "PYTHON", n: "<b>upper</b>：<b>大文字</b>にします（<code>lower</code>は小文字）。" },
    { e: "{{ nickname|default('未設定') }}", v: "nickname は、渡されていない", o: "未設定", n: "<b>default</b>：値が<b>渡されていない</b>ときの、代わりの値。" },
    { e: "{{ nickname|default('未設定', true) }}", v: "nickname = None（または空の文字列）", o: "未設定", n: "<b>default(値, true)</b>：<code>None</code>や<b>空</b>のときも、代わりの値にします。" },
    { e: "{{ text|truncate(8) }}", v: "text = 'ポートフォリオサイトの紹介です'", o: "ポートフォ...", n: "<b>truncate</b>：長すぎる文字を、<code>...</code>を含めて、指定した長さ（ここでは8文字）に<b>切ります</b>。" },
  ];
  const fp = h(`<div class="wb"><div class="wb-title">🔧 フィルター：<code>値|フィルター</code>で、表示する前に加工します</div><div class="sq-chips"></div>
    <div class="sq-pair" style="align-items:center"><div class="wb-card gray"><small>渡された値</small><code class="f-v"></code></div><div style="font-size:22px">⬇ <code class="f-e"></code></div><div class="wb-card green"><small>表示される結果</small><b class="f-o" style="font-size:18px"></b></div></div><div class="sq-note f-n"></div></div>`);
  fp.querySelector(".sq-chips").innerHTML = fl.map((f, i) => `<button data-i="${i}">${esc(f.e.replace(/[{}]/g, "").trim().split("|")[1].split("(")[0])}${i === 4 ? "（true）" : ""}</button>`).join("");
  const drawF = (i) => { fp.querySelectorAll(".sq-chips button").forEach((b, k) => b.classList.toggle("on", k === i)); const f = fl[i]; fp.querySelector(".f-v").textContent = f.v; fp.querySelector(".f-e").textContent = f.e; fp.querySelector(".f-o").textContent = f.o; fp.querySelector(".f-n").innerHTML = f.n; };
  fp.querySelectorAll(".sq-chips button").forEach((b) => (b.onclick = () => drawF(+b.dataset.i))); drawF(0);
  put(3, fp, "beforeTable");

  /* ---------- 4. 自動エスケープ：危険な文字は、ただの文字になる ---------- */
  const ex = h(`<div class="wb"><div class="wb-title">🛡️ 自動エスケープ：利用者が入力した文字に、スクリプトが混ざっていたら？</div>
    <div class="wb-ctl"><label>利用者の入力：<input class="e-in" size="38" value="<b>太字</b><script>alert(1)</script>"></label></div>
    <div class="wb-ctl"><button class="e-esc on">{{ name }}（自動エスケープ）</button><button class="e-safe">{{ name|safe }}（エスケープしない）</button></div>
    <div class="sq-pair"><div style="flex:1 1 260px"><b>ブラウザに届くHTML</b><pre class="wb-code e-html" style="margin-top:4px"></pre></div><div style="flex:1 1 260px"><b>ブラウザでの見え方</b><div class="sq-note e-view" style="font-size:16px;margin-top:4px"></div></div></div></div>`);
  let safe = false;
  const drawE = () => {
    const v = ex.querySelector(".e-in").value;
    ex.querySelector(".e-esc").classList.toggle("on", !safe); ex.querySelector(".e-safe").classList.toggle("on", safe);
    ex.querySelector(".e-html").textContent = "<p>" + (safe ? v : v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")) + "</p>";
    const hasScript = /<script/i.test(v), hasTag = /<[a-z]/i.test(v);
    const view = ex.querySelector(".e-view");
    view.className = "sq-note e-view " + (safe && (hasScript || hasTag) ? "ng" : "ok");
    view.innerHTML = safe ? (hasTag ? `⚠️ タグが、<b>HTMLとして解釈</b>されます。${hasScript ? "<br><b>スクリプトが、実行されてしまいます</b>（XSS）。" : ""}` : "ふつうの文字なので、そのまま表示されます。") : `✅ 入力した文字が、<b>そのまま文字として</b>表示されます：<br><code>${esc(v)}</code>`;
  };
  ex.querySelector(".e-in").oninput = drawE; ex.querySelector(".e-esc").onclick = () => { safe = false; drawE(); }; ex.querySelector(".e-safe").onclick = () => { safe = true; drawE(); }; drawE();
  put(4, ex, "end");

  /* ---------- 5. テンプレートの継承：ひな型 + 子 = 完成したページ ---------- */
  const inh = h(`<div class="wb"><div class="wb-title">🧩 継承：ひな型の「ブロック」に、子テンプレートの中身が入ります（ブロックの名前を選ぶと光ります）</div>
    <div class="sq-chips"><button data-b="" class="on">すべて</button><button data-b="title">block title</button><button data-b="content">block content</button></div>
    <div class="sq-pair" style="align-items:stretch"><div style="flex:1 1 220px"><b>① base.html（ひな型）</b><pre class="wb-code" style="margin-top:4px">&lt;title&gt;<span class="ib" data-b="title">{% block title %}{% endblock %}</span>&lt;/title&gt;\n&lt;header&gt;ヘッダー&lt;/header&gt;\n<span class="ib" data-b="content">{% block content %}{% endblock %}</span>\n&lt;footer&gt;フッター&lt;/footer&gt;</pre></div>
      <div style="align-self:center;font-size:22px">＋</div>
      <div style="flex:1 1 220px"><b>② works.html（子）</b><pre class="wb-code" style="margin-top:4px">{% extends "base.html" %}\n<span class="ib" data-b="title">{% block title %}制作実績{% endblock %}</span>\n<span class="ib" data-b="content">{% block content %}\n  &lt;h1&gt;制作実績&lt;/h1&gt;\n{% endblock %}</span></pre></div>
      <div style="align-self:center;font-size:22px">＝</div>
      <div style="flex:1 1 220px"><b>③ 完成したHTML</b><pre class="wb-code" style="margin-top:4px">&lt;title&gt;<span class="ib" data-b="title">制作実績</span>&lt;/title&gt;\n&lt;header&gt;ヘッダー&lt;/header&gt;\n<span class="ib" data-b="content">&lt;h1&gt;制作実績&lt;/h1&gt;</span>\n&lt;footer&gt;フッター&lt;/footer&gt;</pre></div></div>
    <div class="sq-note">ヘッダーとフッターは、<b>ひな型に1回書くだけ</b>。どのページにも、自動で入ります。</div></div>`);
  inh.querySelectorAll(".ib").forEach((e) => { e.style.cssText = "border-radius:4px;padding:0 2px;transition:background .2s"; });
  const colors = { title: "#7048e8", content: "#e8590c" };
  const drawI = (b) => { inh.querySelectorAll(".sq-chips button").forEach((x) => x.classList.toggle("on", x.dataset.b === b)); inh.querySelectorAll(".ib").forEach((e) => { const on = !b || e.dataset.b === b; e.style.background = on ? colors[e.dataset.b] : "transparent"; e.style.color = on ? "#fff" : ""; e.style.opacity = on ? 1 : 0.5; }); };
  inh.querySelectorAll(".sq-chips button").forEach((x) => (x.onclick = () => drawI(x.dataset.b))); drawI("");
  put(5, inh, "beforeTable");

  /* ---------- 6. url_for：URLを変えても、リンクが壊れない ---------- */
  const uf = h(`<div class="wb"><div class="wb-title">🔗 <code>url_for</code>：ルートのURLを変えたら、リンクはどうなる？</div>
    <div class="wb-ctl"><button class="main u-chg">ルートのURLを <code>/works</code> から <code>/projects</code> に変更する</button><button class="u-rst">↺ 最初から</button></div>
    <pre class="wb-code u-route" style="margin:6px 0"></pre>
    <table class="wb-tbl"><tr><th>テンプレートの書き方</th><th>できるリンク</th><th>結果</th></tr>
      <tr><td><code>&lt;a href="/works"&gt;</code>（直接書く）</td><td class="u-a"></td><td class="u-ar"></td></tr>
      <tr><td><code>&lt;a href="{{ url_for('works') }}"&gt;</code></td><td class="u-b"></td><td class="u-br"></td></tr></table></div>`);
  let moved = false;
  const drawU = () => {
    uf.querySelector(".u-route").textContent = `@app.route('${moved ? "/projects" : "/works"}')\ndef works():\n    ...`;
    uf.querySelector(".u-a").textContent = "/works"; uf.querySelector(".u-b").textContent = moved ? "/projects" : "/works";
    uf.querySelector(".u-ar").innerHTML = moved ? '<span style="color:#c92a2a;font-weight:bold">❌ 404（直し忘れ）</span>' : "✅ 開ける";
    uf.querySelector(".u-br").innerHTML = '<span style="color:#2f9e44;font-weight:bold">✅ 開ける（自動で追従）</span>';
  };
  uf.querySelector(".u-chg").onclick = () => { moved = true; drawU(); }; uf.querySelector(".u-rst").onclick = () => { moved = false; drawU(); }; drawU();
  put(6, uf, "end");
})();
