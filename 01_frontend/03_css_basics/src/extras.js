/* 03_css_basics：classを切り替えて、見た目の変化を確かめる */
(function () {
  const { put, playground } = WB;
  put(4, playground({
    title: "🎛️ 動かして確かめる：classを切り替える",
    controls: [{ id: "cls", label: "箱に付けるclass", type: "select", options: ["（なし）", "active", "hidden"], value: "（なし）" }],
    render: (v) => {
      const cls = v.cls === "（なし）" ? "box" : "box " + v.cls;
      return {
        html: `<style>.pgbox{padding:12px;border:2px solid #74c0fc;border-radius:8px;margin:6px 0}.pgbox.hidden{display:none}.pgbox.active{background:#ffd8a8;font-weight:bold}</style>
          <div class="pgbox">上の箱</div><div class="pgbox ${v.cls === "（なし）" ? "" : v.cls}">対象の箱</div><div class="pgbox">下の箱</div>`,
        code: `<div class="${cls}">対象の箱</div>\n\n.hidden { display: none; }\n.active { background: #ffd8a8; font-weight: bold; }`
      };
    }
  }), "top");
})();
