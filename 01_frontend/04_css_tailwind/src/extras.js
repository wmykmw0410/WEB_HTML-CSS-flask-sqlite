/* 04_css_tailwind：動かして確かめる部品（箱・Flexbox・画面幅とGrid・部品）。ライブラリは Tailwind CSS（iframeの中で読み込む） */
(function () {
  const { put, playground } = WB;
  const TW = "https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4";
  const frame = (body, height, width) => {
    const doc = `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><script src="${TW}"><\/script><style>body{margin:8px;font-family:sans-serif}</style>${body}`;
    const w = width ? `width:${width}px;max-width:none;` : "width:100%;";
    return `<iframe sandbox="allow-scripts" style="${w}height:${height}px;border:1px solid #ced4da;border-radius:6px;background:#fff" srcdoc="${doc.replace(/&/g, "&amp;").replace(/"/g, "&quot;")}"></iframe>`;
  };

  /* 1節：箱の4層 */
  put(1, playground({
    title: "🎛️ 動かして確かめる：箱の4層（margin・border・padding・中身）",
    controls: [
      { id: "m", label: "margin（外側の余白）", type: "range", min: 0, max: 40, value: 16, unit: "px" },
      { id: "b", label: "border（枠線）", type: "range", min: 0, max: 20, value: 4, unit: "px" },
      { id: "p", label: "padding（内側の余白）", type: "range", min: 0, max: 40, value: 16, unit: "px" },
      { id: "w", label: "中身の幅", type: "range", min: 60, max: 200, value: 100, unit: "px" }
    ],
    render: (v) => ({
      html: `<div style="display:inline-block;background:#ffd8a8;padding:${v.m}px"><div style="border:${v.b}px solid #495057;background:#b2f2bb;padding:${v.p}px"><div style="width:${v.w}px;background:#a5d8ff;text-align:center;padding:6px 0">中身</div></div></div>
        <div style="margin-top:6px;font-size:13px"><span style="background:#ffd8a8;padding:0 6px">margin</span> <span style="background:#495057;color:#fff;padding:0 6px">border</span> <span style="background:#b2f2bb;padding:0 6px">padding</span> <span style="background:#a5d8ff;padding:0 6px">中身</span></div>`,
      code: `.box {\n  width: ${v.w}px;\n  padding: ${v.p}px;\n  border: ${v.b}px solid;\n  margin: ${v.m}px;\n}\n\n/* Tailwindなら（数字×0.25rem で段階を選ぶ） */\n/* class="p-4 m-4 border-4" */`
    })
  }), "top");

  /* 3節：Flexbox */
  const items = (n) => Array.from({ length: n }, (_, i) => `<div class="border bg-gray-100 px-3 py-2">${i + 1}</div>`).join("");
  const JC = { "flex-start": "justify-start", center: "justify-center", "flex-end": "justify-end", "space-between": "justify-between", "space-around": "justify-around" };
  const AI = { stretch: "items-stretch", "flex-start": "items-start", center: "items-center", "flex-end": "items-end" };
  const GAP = ["0", "1", "2", "4", "6", "12"];
  put(3, playground({
    title: "🎛️ 動かして確かめる：Flexbox（並べ方を変えてみよう）",
    controls: [
      { id: "dir", label: "並べる向き", type: "select", options: ["row", "column"], value: "row" },
      { id: "jc", label: "主軸の寄せ方", type: "select", options: Object.keys(JC), value: "flex-start" },
      { id: "ai", label: "交差軸の寄せ方", type: "select", options: Object.keys(AI), value: "stretch" },
      { id: "gap", label: "すき間", type: "range", min: 0, max: 5, value: 2 },
      { id: "n", label: "アイテムの数", type: "range", min: 1, max: 6, value: 3 }
    ],
    render: (v) => {
      const cls = ["flex", v.dir === "column" ? "flex-col" : "", JC[v.jc], AI[v.ai], `gap-${GAP[v.gap]}`].filter(Boolean).join(" ");
      return {
        html: frame(`<div class="${cls} border p-2" style="height:200px">${items(v.n)}</div>`, 230),
        code: `<div class="${cls}">\n  …（子要素 ${v.n} 個）\n</div>\n\n/* 元のCSS：display:flex; flex-direction:${v.dir};\n   justify-content:${v.jc}; align-items:${v.ai}; gap:${[0, 0.25, 0.5, 1, 1.5, 3][v.gap]}rem */`
      };
    }
  }), "top");

  /* 4節：画面の幅を変えてGridを確かめる */
  const cards = Array.from({ length: 6 }, (_, i) => `<div class="border bg-gray-100 p-2 text-center">カード ${i + 1}</div>`).join("");
  put(4, playground({
    title: "🎛️ 動かして確かめる：画面の幅を変えると、列の数が変わる",
    controls: [{ id: "w", label: "表示する画面の幅", type: "select", options: ["360（スマホ）", "768（タブレット）", "1100（PC）"], value: "360（スマホ）" }],
    render: (v) => {
      const w = parseInt(v.w);
      const cols = w >= 1024 ? 3 : w >= 768 ? 2 : 1;
      return {
        html: frame(`<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">${cards}</div>`, cols === 1 ? 360 : cols === 2 ? 200 : 130, w),
        code: `<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">\n  <div>…</div>   <!-- ×6 -->\n</div>\n\n/* いまの幅 ${w}px → ${cols}列 */`
      };
    }
  }), "top");

  /* 5節：ボタンの種類と大きさ */
  const COLOR = {
    primary: "bg-blue-600 text-white hover:bg-blue-700", secondary: "bg-gray-600 text-white hover:bg-gray-700",
    success: "bg-green-600 text-white hover:bg-green-700", danger: "bg-red-600 text-white hover:bg-red-700",
    warning: "bg-yellow-400 text-black hover:bg-yellow-500", outline: "border border-blue-600 text-blue-600 hover:bg-blue-50"
  };
  const SIZE = { "小": "px-2 py-1 text-sm", "ふつう": "px-4 py-2", "大": "px-6 py-3 text-lg" };
  put(5, playground({
    title: "🎛️ 動かして確かめる：ボタンの色と大きさ",
    controls: [
      { id: "c", label: "色", type: "select", options: Object.keys(COLOR), value: "primary" },
      { id: "s", label: "大きさ", type: "select", options: Object.keys(SIZE), value: "ふつう" }
    ],
    render: (v) => {
      const cls = ["rounded", SIZE[v.s], COLOR[v.c]].join(" ");
      return { html: frame(`<button class="${cls}">ボタン</button>`, 70), code: `<button class="${cls}">ボタン</button>` };
    }
  }), "afterPre:0");
})();
