/* 13_homepage：OGPのカードの見え方 */
(function () {
  const { put, playground, stepper, explorer } = WB;
  const { h } = WB;
  put(1, playground({
    title: "🎛️ 動かして確かめる：SNSで共有したときの、カードの見え方",
    controls: [
      { id: "t", label: "og:title", type: "select", options: ["山田 太郎のポートフォリオ", "My Works"], value: "山田 太郎のポートフォリオ" },
      { id: "d", label: "og:description", type: "select", options: ["Webの勉強で作った作品を、まとめています。", "（説明なし）"], value: "Webの勉強で作った作品を、まとめています。" },
      { id: "i", label: "og:image", type: "select", options: ["あり", "なし"], value: "あり" }
    ],
    render: (v) => ({
      html: `<div style="border:1px solid #ced4da;border-radius:8px;overflow:hidden;max-width:360px;background:#fff;font-family:sans-serif">
        ${v.i === "あり" ? '<div style="height:120px;background:linear-gradient(135deg,#74c0fc,#b197fc);display:flex;align-items:center;justify-content:center;color:#fff;font-weight:bold">ogp.png</div>' : '<div style="height:50px;background:#f1f3f5;display:flex;align-items:center;justify-content:center;color:#868e96;font-size:13px">画像なし</div>'}
        <div style="padding:8px 12px"><div style="font-size:12px;color:#868e96">example.github.io</div><div style="font-weight:bold">${v.t}</div><div style="font-size:13px;color:#495057">${v.d === "（説明なし）" ? "" : v.d}</div></div></div>`,
      code: `<meta property="og:title" content="${v.t}">\n${v.d === "（説明なし）" ? "<!-- og:description がない -->" : `<meta property="og:description" content="${v.d}">`}\n${v.i === "あり" ? '<meta property="og:image" content="https://example.github.io/ogp.png">' : "<!-- og:image がない -->"}`
    })
  }), "top");
})();
