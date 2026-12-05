/* 03_css_basics：キャッシュ（CSSを直したのに反映されない） */
(function () {
  const { h, put, makeFlow } = WB;

  /* ---- キャッシュ ---- */
  put(1, makeFlow(h("<div></div>"), {
    title: "🎬 「CSSを直したのに、変わらない」ときに起きていること：キャッシュ",
    nodes: [{ id: "b", emoji: "💻", name: "ブラウザ", sub: "🗂️ キャッシュ（保存場所）" }, { id: "s", emoji: "🗄️", name: "サーバー", sub: "style.css" }],
    steps: [
      { text: "<b>初めて</b>ページを開く。ブラウザは <code>style.css</code> をリクエストし、サーバーが <b>200</b> で返す", run: async (f) => { await f.send("b", "s", "✉️", "GET /style.css"); f.mark("s"); await f.send("s", "b", "🎨", "200 + style.css"); f.say("b", "🗂️ 保存した"); } },
      { text: "<b>再読み込み</b>。ブラウザは「前回から変わった？」と、保存してある目印（ETag）を付けて聞く", run: async (f) => { f.mark("b"); await f.send("b", "s", "❓", "変わった？（If-None-Match）"); f.mark("s"); } },
      { text: "変わっていなければ、サーバーは中身を送らず <b>304 Not Modified</b>。ブラウザは<b>保存してある古い分</b>を使う（通信が速くなる）", run: async (f) => { f.mark("s"); await f.send("s", "b", "👍", "304（中身なし）"); f.say("b", "🗂️ 保存分を表示"); } },
      { text: "CSS を直したのに変わらない時は、<b>強制再読み込み</b>（Mac：<code>Cmd+Shift+R</code> / Windows：<code>Ctrl+Shift+R</code>）。保存分を使わず、取り直す", run: async (f) => { f.mark("b"); f.say("b", "Cmd+Shift+R"); await sleep(700); await f.send("b", "s", "✉️", "GET /style.css（保存分を使わない）"); f.mark("s"); await f.send("s", "b", "🎨", "200 + 新しい style.css"); f.say("b", "✅ 新しい CSS"); } }
    ]
  }), "end");
})();
