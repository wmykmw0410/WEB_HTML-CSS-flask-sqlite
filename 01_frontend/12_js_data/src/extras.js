/* 12_js_data：fetch() とは何か（待たずに進む）／ JSON をやり取りして画面にするまで */
(function () {
  const { h, sleep, put, makeFlow } = WB;

  put(2, makeFlow(h("<div></div>"), {
    title: "🎬 動かして確かめる：fetch() で、データを読み込んで画面に出すまで",
    nodes: [{ id: "j", emoji: "🟨", name: "JavaScript", sub: "script.js" }, { id: "s", emoji: "🗄️", name: "サーバー", sub: "memos.json" }, { id: "d", emoji: "🖼️", name: "画面（DOM）", sub: "ul#list" }],
    steps: [
      { text: "<code>fetch('data/memos.json')</code> … サーバーに<b>データをください</b>とリクエストする", run: async (f) => { f.mark("j"); await f.send("j", "s", "✉️", "GET /data/memos.json"); f.mark("s"); } },
      { text: "待っている間も、JavaScript は<b>止まらず</b>、次の行や他の処理を続けられる（これが<b>非同期</b>）", run: async (f) => { f.mark("j"); f.say("j", "他の処理も進む ⚙️"); await sleep(1300); } },
      { text: "サーバーが、<b>JSON</b>（文字で書かれたデータ）をレスポンスで返す", run: async (f) => { f.mark("s"); await f.send("s", "j", "📃", '[{"title":"牛乳"}, …]'); } },
      { text: "<code>await response.json()</code> で、文字（JSON）を<b>JavaScript の配列・オブジェクトに変換</b>する", run: async (f) => { f.mark("j"); f.say("j", "文字 → 配列"); await sleep(1300); } },
      { text: "配列を使って <code>textContent</code> や <code>createElement</code> で DOM を作り、<b>ページを再読み込みせずに</b>画面を更新する（Ajax）", run: async (f) => { f.mark("j"); await f.send("j", "d", "🧱", "li を追加"); f.mark("d"); f.say("d", "✅ 一覧が表示された"); } }
    ]
  }), "top");

  const lanes = [
    { label: "同期（待つ）", bars: [{ cls: "a", s: 0, d: 15, t: "fetch 開始" }, { cls: "w", s: 15, d: 45, t: "⏳ 待つ間、画面が固まる" }, { cls: "g", s: 60, d: 20, t: "表示" }] },
    { label: "非同期（fetch）", bars: [{ cls: "a", s: 0, d: 15, t: "fetch 開始" }, { cls: "a", s: 15, d: 45, t: "他の処理・クリックにも反応" }, { cls: "g", s: 60, d: 20, t: "表示" }], net: { s: 15, d: 45, t: "🌐 通信中" } }
  ];
  const el = h(`<div class="wb"><div class="wb-title">⏱️ 時間の流れで比べる：同期と非同期</div>${lanes.map((l) => `<div class="tl-row"><div class="tl-lane">${l.label}</div>${l.bars.map((b) => `<div class="tl-bar ${b.cls}" style="left:${b.s}%;width:${b.d}%">${b.t}</div>`).join("")}</div>${l.net ? `<div class="tl-row"><div class="tl-lane">ネットワーク</div><div class="tl-bar n" style="left:${l.net.s}%;width:${l.net.d}%">${l.net.t}</div></div>` : ""}`).join("")}
    <div class="wb-ctl"><button class="main tl-go">▶ 再生</button><button class="tl-reset">↺ もどす</button></div></div>`);
  const bars = [...el.querySelectorAll(".tl-bar")];
  const reset = () => bars.forEach((b) => { b.getAnimations().forEach((a) => a.cancel()); b.style.transform = "scaleX(0)"; });
  el.querySelector(".tl-reset").onclick = reset;
  el.querySelector(".tl-go").onclick = () => { reset(); bars.forEach((b) => { const s = parseFloat(b.style.left); b.animate([{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], { duration: 700, delay: s * 35, fill: "forwards", easing: "linear" }); }); };
  put(2, el, "top");
})();
