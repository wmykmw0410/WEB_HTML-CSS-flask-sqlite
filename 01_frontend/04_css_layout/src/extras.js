/* 04_css_layout：ボックスモデル・Flexbox・Grid を、数値を動かして確かめる */
(function () {
  const { h, put, playground } = WB;
  const items = (n) => Array.from({ length: n }, (_, i) => `<div class="pg-item">${i + 1}</div>`).join("");

  put(1, playground({
    title: "🎛️ 動かして確かめる：ボックスモデル（margin・border・padding・中身）",
    controls: [
      { id: "m", label: "margin（外側の余白）", type: "range", min: 0, max: 40, value: 16, unit: "px" },
      { id: "b", label: "border（枠線）", type: "range", min: 0, max: 20, value: 4, unit: "px" },
      { id: "p", label: "padding（内側の余白）", type: "range", min: 0, max: 40, value: 16, unit: "px" },
      { id: "w", label: "width（中身の幅）", type: "range", min: 60, max: 240, value: 120, unit: "px" },
      { id: "bs", label: "box-sizing", type: "select", options: ["content-box", "border-box"], value: "content-box" }
    ],
    render: (v) => {
      const total = v.bs === "content-box" ? v.w + 2 * v.p + 2 * v.b : v.w;
      const content = v.bs === "content-box" ? v.w : Math.max(0, v.w - 2 * v.p - 2 * v.b);
      return {
        html: `<div class="bm-m" style="--m:${v.m}px"><div class="bm-b" style="--b:${v.b}px"><div class="bm-p" style="--p:${v.p}px"><div class="bm-c" style="width:${content}px">中身<br>${content}px</div></div></div></div>
          <div class="bm-legend"><i style="background:#ffd8a8"></i>margin<i style="background:#495057"></i>border<i style="background:#b2f2bb"></i>padding<i style="background:#a5d8ff"></i>中身</div>
          <div class="wb-note">🧮 枠線までを含めた箱の見た目の幅は <b>${total}px</b>（<code>${v.bs === "content-box" ? `${v.w} + padding ${v.p * 2} + border ${v.b * 2}` : "width がそのまま全体の幅"}</code>）</div>`,
        code: `.box {\n  box-sizing: ${v.bs};\n  width: ${v.w}px;\n  padding: ${v.p}px;\n  border: ${v.b}px solid;\n  margin: ${v.m}px;\n}`
      };
    }
  }), "top");

  put(2, playground({
    title: "🎛️ 動かして確かめる：Flexbox（並べ方を変えてみよう）",
    controls: [
      { id: "dir", label: "flex-direction", type: "select", options: ["row", "column", "row-reverse"], value: "row" },
      { id: "jc", label: "justify-content（主軸）", type: "select", options: ["flex-start", "center", "flex-end", "space-between", "space-around", "space-evenly"], value: "flex-start" },
      { id: "ai", label: "align-items（交差軸）", type: "select", options: ["stretch", "flex-start", "center", "flex-end"], value: "stretch" },
      { id: "wrap", label: "flex-wrap", type: "select", options: ["nowrap", "wrap"], value: "nowrap" },
      { id: "gap", label: "gap（すき間）", type: "range", min: 0, max: 30, value: 8, unit: "px" },
      { id: "n", label: "アイテムの数", type: "range", min: 1, max: 9, value: 4 }
    ],
    render: (v) => ({
      html: `<div class="pg-box" style="display:flex;flex-direction:${v.dir};justify-content:${v.jc};align-items:${v.ai};flex-wrap:${v.wrap};gap:${v.gap}px;height:210px;padding:6px">${items(v.n)}</div>`,
      code: `.container {\n  display: flex;\n  flex-direction: ${v.dir};\n  justify-content: ${v.jc};\n  align-items: ${v.ai};\n  flex-wrap: ${v.wrap};\n  gap: ${v.gap}px;\n}`
    })
  }), "top");

  put(3, playground({
    title: "🎛️ 動かして確かめる：Grid（列の数と、画面幅）",
    controls: [
      { id: "mode", label: "列の指定", type: "select", options: ["列の数を決める", "auto-fit（幅に合わせて自動）"], value: "列の数を決める" },
      { id: "cols", label: "列の数", type: "range", min: 1, max: 5, value: 3 },
      { id: "gap", label: "gap（すき間）", type: "range", min: 0, max: 30, value: 8, unit: "px" },
      { id: "w", label: "表示する幅", type: "range", min: 30, max: 100, value: 100, unit: "%" },
      { id: "n", label: "アイテムの数", type: "range", min: 1, max: 12, value: 7 }
    ],
    render: (v) => {
      const tpl = v.mode.startsWith("列の数") ? `repeat(${v.cols}, 1fr)` : "repeat(auto-fit, minmax(110px, 1fr))";
      return {
        html: `<div class="pg-box" style="width:${v.w}%;display:grid;grid-template-columns:${tpl};gap:${v.gap}px;padding:6px">${items(v.n)}</div>`,
        code: `.container {\n  display: grid;\n  grid-template-columns: ${tpl};\n  gap: ${v.gap}px;\n}\n/* 「表示する幅」を狭めると、auto-fit は列の数が自動で減る */`
      };
    }
  }), "top");
})();
