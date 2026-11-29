"use strict";
/* 各章の「動かして学ぶ」ページの共通の仕組み。章ごとのページは、renderChapter({...}) に内容（データ）を渡すだけ */
const $ = (id) => document.getElementById(id);
const N = (v) => ({ v, t: "num" }), S = (v) => ({ v, t: "str" }), O = (v) => ({ v, t: "obj" }), B = (v) => ({ v, t: "bool" });
const Z = () => ({ v: "None", t: "none" });
const L = (v, hi) => ({ v, t: "list", hi }), T = (v, hi) => ({ v, t: "tuple", hi }), D = (v, hi) => ({ v, t: "dict", hi });
const G = (v, hi) => ({ v, t: "grid", hi }), I = (cls, attrs) => ({ v: attrs, cls, t: "inst" });

function el(tag, cls, text) { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; }
const fmt = (x) => (Array.isArray(x) ? "[" + x.map(fmt).join(", ") + "]" : typeof x === "string" ? `"${x}"` : x === true ? "True" : x === false ? "False" : x === null ? "None" : String(x));

/* 値を、箱の中に描く */
function renderVal(box, v) {
  box.className = "val"; box.innerHTML = "";
  if (!v) { box.classList.add("empty"); return; }
  if (["num", "str", "obj", "bool", "none"].includes(v.t)) {
    if (v.t !== "num") box.classList.add(v.t);
    box.textContent = v.t === "str" ? `"${v.v}"` : v.t === "bool" ? (v.v ? "True" : "False") : String(v.v); return;
  }
  box.classList.add("cmp");
  if (v.t === "list" || v.t === "tuple") {
    box.appendChild(el("div", "ctitle", v.t === "list" ? "リスト" : "タプル（変更できない）"));
    const row = el("div", "cells");
    v.v.forEach((x, i) => {
      const c = el("div", "cell"), b = el("div", "c" + (typeof x === "string" ? " s" : "") + (v.hi === i || (Array.isArray(v.hi) && v.hi.includes(i)) ? " hi" : ""), fmt(x));
      c.appendChild(b); c.appendChild(el("div", "i", String(i))); row.appendChild(c);
    });
    if (!v.v.length) row.appendChild(el("div", "i", "（空っぽ）"));
    box.appendChild(row);
  } else if (v.t === "dict") {
    box.appendChild(el("div", "ctitle", "辞書（キー : 値）"));
    const t = el("table", "kv");
    v.v.forEach(([k, x]) => { const r = t.insertRow(); r.insertCell().className = "k"; r.cells[0].textContent = fmt(k);
      const c = r.insertCell(); c.textContent = fmt(x); if (v.hi === k) { r.cells[0].classList.add("hi"); c.classList.add("hi"); } });
    if (!v.v.length) { const r = t.insertRow(); r.insertCell().textContent = "（空っぽ）"; }
    box.appendChild(t);
  } else if (v.t === "grid") {
    box.appendChild(el("div", "ctitle", "二次元リスト（行 → 列）"));
    const t = el("table", "grid");
    v.v.forEach((row, ri) => { const r = t.insertRow(); const h = r.insertCell(); h.className = "rowi"; h.textContent = ri;
      row.forEach((x, ci) => { const c = r.insertCell(); c.textContent = typeof x === "string" ? x : fmt(x);
        if (x === "■" || x === "#") c.classList.add("on");
        if (Array.isArray(v.hi) && v.hi[0] === ri && (v.hi[1] === ci || v.hi[1] === undefined)) c.classList.add("hi"); }); });
    const head = t.insertRow(); head.insertCell().className = "rowi";
    (v.v[0] || []).forEach((_, ci) => { const c = head.insertCell(); c.className = "rowi"; c.textContent = ci; });
    box.appendChild(t);
  } else if (v.t === "inst") {
    box.appendChild(el("div", "ctitle", `${v.cls} のオブジェクト`));
    const t = el("table", "kv");
    Object.entries(v.v).forEach(([k, x]) => { const r = t.insertRow(); r.insertCell().className = "k"; r.cells[0].textContent = "." + k; r.insertCell().textContent = fmt(x); });
    box.appendChild(t);
  }
}
const TYPE_LABEL = { num: "数字", str: "文字", obj: "オブジェクト", bool: "True / False", none: "None（なし）", list: "リスト", tuple: "タプル", dict: "辞書", grid: "二次元リスト", inst: "クラスから作ったもの" };

/* 箱（メモリ）に、変数を並べて描く。pairs: [[名前, 値]...]（値は N(…)・S(…) などで作ったもの） */
function drawMemory(boxesEl, pairs) {
  boxesEl.innerHTML = "";
  pairs.forEach(([name, v]) => {
    const d = el("div", "vbox" + (["list", "tuple", "dict", "grid", "inst"].includes(v.t) ? " wide" : ""));
    d.innerHTML = '<div class="crate"><div class="val"></div></div><div class="vname"></div><div class="vtype"></div>';
    renderVal(d.querySelector(".val"), v); d.querySelector(".vname").textContent = name; d.querySelector(".vtype").textContent = TYPE_LABEL[v.t];
    boxesEl.appendChild(d);
  });
  if (!pairs.length) boxesEl.appendChild(el("div", "vtype", "（変数は、まだありません）"));
}

/* シェルでの入力（input）のイラスト用: 質問の文字のあとに、キーボードで入力した文字が、打たれる */
const KEYBOARD_SVG = '<svg class="kbd" viewBox="0 0 48 22" width="40" height="18" aria-hidden="true"><rect x="1" y="1" width="46" height="20" rx="3" fill="#fff" stroke="#868e96" stroke-width="2"/>' +
  [6, 14, 22, 30, 38].map((x) => `<rect x="${x}" y="5" width="5" height="4" rx="1" fill="#adb5bd"/>`).join("") + [6, 14, 22, 30, 38].map((x) => `<rect x="${x}" y="12" width="5" height="4" rx="1" fill="#adb5bd"/>`).join("") + "</svg> ";
function shellLine(x) {
  const d = el("div", "shline"); d.appendChild(el("span", "shp", x.p)); d.appendChild(el("span", "shi", x.i)); d.appendChild(el("span", "shenter", "↵ Enter")); return d;
}

/* ブロックの世界の絵（SVG）。w: { origin:[x0,y0,z0], size:[横, 高さ, 奥行き] } / blocks: [[x, y, z, ブロックID, データ値]] */
const WOOL = ["#f5f5f5", "#f9a03c", "#c74ebd", "#6fb7f0", "#f9d62e", "#80c71f", "#f38baa", "#474f52", "#9d9d97", "#169c9c", "#8932b8", "#3c44aa", "#835432", "#5e7c16", "#b02e26", "#1d1d21"];
const BLOCK_COLOR = { 12: "#ecd9a0", 14: "#e8d26b", 15: "#d9a07d", 16: "#4a4a4a", 21: "#3b5bdb", 56: "#4dd0e1", 73: "#c92a2a", 26: "#d6336c", 64: "#a1763c", 96: "#8d6e4a", 78: "#f8f9fa", 102: "#d0ebff", 24: "#ecd9a0", 1: "#9e9e9e", 2: "#5cb85c", 3: "#8b6b4a", 4: "#8d8d8d", 5: "#c8a165", 9: "#3f7fe0", 17: "#7a5a37", 20: "#bfe9f5", 41: "#ffd54f", 46: "#e53935", 57: "#4dd0e1", 79: "#a5d8ff", 38: "#e64980" };
const BLOCK_NAME = { 12: "砂", 14: "金鉱石", 15: "鉄鉱石", 16: "石炭鉱石", 21: "ラピス鉱石", 56: "ダイヤ鉱石", 73: "レッドストーン鉱石", 26: "ベッド", 64: "扉", 96: "トラップドア", 78: "雪", 102: "ガラス板", 1: "石", 2: "草", 3: "土", 4: "丸石", 5: "木材", 9: "水", 17: "原木", 20: "ガラス", 35: "羊毛", 38: "花", 41: "金", 46: "TNT", 57: "ダイヤ", 79: "氷" };
function blockColor(id, data) { return id === 35 ? WOOL[data || 0] : BLOCK_COLOR[id] || "#adb5bd"; }
function shade(hex, f) { const n = parseInt(hex.slice(1), 16); const c = [n >> 16, (n >> 8) & 255, n & 255].map((v) => Math.max(0, Math.min(255, Math.round(v * f)))); return "#" + c.map((v) => v.toString(16).padStart(2, "0")).join(""); }
function personSvg(cx, cy, r) { return `<g><circle cx="${cx}" cy="${cy - r * 0.9}" r="${r * 0.4}" fill="#ffd8a8" stroke="#e8590c" stroke-width="2"/><rect x="${cx - r * 0.35}" y="${cy - r * 0.45}" width="${r * 0.7}" height="${r * 0.9}" rx="3" fill="#4dabf7" stroke="#1c7ed6" stroke-width="2"/></g>`; }
function textWidth(t) { let n = 0; for (const ch of String(t)) n += ch.charCodeAt(0) < 256 ? 7.6 : 13.5; return Math.ceil(n); }
function drawWorld(w, view, blocks, newest, player, mark, animate, showPos) {
  // 図の範囲の外（遠くへ瞬間移動したとき）は、プレイヤーを描かない
  if (player && (player[0] < w.origin[0] || player[0] >= w.origin[0] + w.size[0] || player[1] < w.origin[1] || player[1] >= w.origin[1] + w.size[1] || player[2] < w.origin[2] || player[2] >= w.origin[2] + w.size[2])) player = null;
  const [x0, y0, z0] = w.origin, [W, H, D] = w.size, C = 40, L = 34, B = 26;
  const markW = mark ? textWidth(mark.mark) + 24 : 0;
  const anim = (b) => (animate && newest.has(b) ? ' class="newb"' : "");
  const label = (id) => (BLOCK_NAME[id] ? ` ${BLOCK_NAME[id]}` : "");
  if (view === "side" || view === "top") {
    const rows = view === "side" ? H : D, cols = W;
    const px = (x) => L + (x - x0) * C;
    const py = (v) => (view === "side" ? (rows - 1 - (v - y0)) * C : (v - z0) * C);
    let svg = `<svg viewBox="0 0 ${Math.max(L + cols * C + 30, markW + 4)} ${rows * C + B + 6}" width="100%" role="img" aria-label="ブロックの世界（${view === "side" ? "真横" : "真上"}から見た図）">`;
    // 地面（草）と、目盛り
    for (let c = 0; c < cols; c++) for (let r = 0; r < rows; r++) {
      const ground = view === "side" ? r === rows - 1 && w.ground : w.ground;
      svg += `<rect x="${L + c * C}" y="${r * C}" width="${C}" height="${C}" fill="${ground ? "#d3f9d8" : "#f8f9fa"}" stroke="#dee2e6"/>`;
    }
    for (let c = 0; c < cols; c++) svg += `<text x="${L + c * C + C / 2}" y="${rows * C + 16}" font-size="13" text-anchor="middle" fill="#868e96">${x0 + c}</text>`;
    for (let r = 0; r < rows; r++) svg += `<text x="${L - 6}" y="${r * C + C / 2 + 4}" font-size="13" text-anchor="end" fill="#868e96">${view === "side" ? y0 + (rows - 1 - r) : z0 + r}</text>`;
    svg += `<text x="${L + cols * C + 4}" y="${rows * C + 16}" font-size="12" fill="#e8590c">x →</text>`;
    svg += `<text x="2" y="12" font-size="12" fill="#e8590c">${view === "side" ? "↑ y" : "↓ z"}</text>`;
    // ブロック（真上からは、高い方を表に）
    const draw = blocks.slice().sort((a, b) => (view === "top" ? a[1] - b[1] : 0));
    draw.forEach((b) => { const [x, y, z, id, data] = b; const v = view === "side" ? y : z;
      svg += `<g${anim(b)} style="transform-box:fill-box;transform-origin:center"><rect x="${px(x) + 1}" y="${py(v) + 1}" width="${C - 2}" height="${C - 2}" fill="${blockColor(id, data)}" stroke="${shade(blockColor(id, data), 0.7)}" stroke-width="2"/></g>`; });
    if (player) { const v = view === "side" ? player[1] : player[2]; svg += personSvg(px(player[0]) + C / 2, py(v) + C - 4, C * 0.9);
      if (showPos) svg += `<text x="${px(player[0]) + C / 2}" y="${py(v) + C + 14}" font-size="12" text-anchor="middle" fill="#1c7ed6" font-weight="bold">pos (${player[0]}, ${player[1]}, ${player[2]})</text>`; }
    if (mark) {
      const b = (mark.blocks || [])[0]; if (b) { const v = view === "side" ? b[1] : b[2];
        const bx = px(b[0]) + C / 2, by = py(v) + C / 2;
        if (player) { const v0 = view === "side" ? player[1] : player[2]; const ax = px(player[0]) + C / 2, ay = py(v0) + C / 2;
          svg += `<line x1="${ax}" y1="${ay}" x2="${bx}" y2="${by}" stroke="#e8590c" stroke-width="3" stroke-dasharray="6 4"/>`; }
        const vbW = Math.max(L + cols * C + 30, markW + 4), lw = textWidth(mark.mark) + 14, lx = Math.max(2, Math.min(bx + 8, vbW - lw - 2));
        svg += `<rect x="${lx}" y="${Math.max(by - 34, 2)}" width="${lw}" height="24" rx="6" fill="#fff3bf" stroke="#e8590c"/><text x="${lx + 7}" y="${Math.max(by - 17, 19)}" font-size="13" fill="#333" font-weight="bold">${mark.mark}</text>`; }
    }
    return svg + "</svg>";
  }
  // 立体（アイソメ）
  const a = 24, ox = 24 + D * a, oy = 14 + (H + 1) * a;
  const sx = (x, z) => ox + (x - z) * a, sy = (x, y, z) => oy + (x + z) * a / 2 - y * a;
  const poly = (pts, fill, stroke) => `<polygon points="${pts.map((q) => q.join(",")).join(" ")}" fill="${fill}" stroke="${stroke}" stroke-width="1.5" stroke-linejoin="round"/>`;
  const cube = (x, y, z, col) => {
    const X = x - x0, Y = y - y0, Z = z - z0;
    const top = [[sx(X, Z), sy(X, Y + 1, Z)], [sx(X + 1, Z), sy(X + 1, Y + 1, Z)], [sx(X + 1, Z + 1), sy(X + 1, Y + 1, Z + 1)], [sx(X, Z + 1), sy(X, Y + 1, Z + 1)]];
    const left = [[sx(X, Z + 1), sy(X, Y + 1, Z + 1)], [sx(X + 1, Z + 1), sy(X + 1, Y + 1, Z + 1)], [sx(X + 1, Z + 1), sy(X + 1, Y, Z + 1)], [sx(X, Z + 1), sy(X, Y, Z + 1)]];
    const right = [[sx(X + 1, Z), sy(X + 1, Y + 1, Z)], [sx(X + 1, Z + 1), sy(X + 1, Y + 1, Z + 1)], [sx(X + 1, Z + 1), sy(X + 1, Y, Z + 1)], [sx(X + 1, Z), sy(X + 1, Y, Z)]];
    const st = shade(col, 0.6); return poly(left, shade(col, 0.85), st) + poly(right, shade(col, 0.7), st) + poly(top, shade(col, 1.12), st);
  };
  const isoW = Math.max(ox + (W + 1) * a + 10, markW + 8);
  let svg = `<svg viewBox="0 0 ${isoW} ${oy + (W + D) * a / 2 + 24}" width="100%" role="img" aria-label="ブロックの世界（立体の図）">`;
  if (w.ground) for (let X = 0; X < W; X++) for (let Z = 0; Z < D; Z++) svg += poly([[sx(X, Z), sy(X, 0, Z)], [sx(X + 1, Z), sy(X + 1, 0, Z)], [sx(X + 1, Z + 1), sy(X + 1, 0, Z + 1)], [sx(X, Z + 1), sy(X, 0, Z + 1)]], "#d3f9d8", "#b2dfb9");
  blocks.slice().sort((p, q) => (p[0] - x0 + (p[2] - z0)) - (q[0] - x0 + (q[2] - z0)) || p[1] - q[1]).forEach((b) => {
    svg += `<g${anim(b)} style="transform-box:fill-box;transform-origin:center">${cube(b[0], b[1], b[2], blockColor(b[3], b[4]))}</g>`; });
  if (player) { const X = player[0] - x0, Y = player[1] - y0, Z = player[2] - z0; svg += personSvg(sx(X + 0.5, Z + 0.5), sy(X + 0.5, Y, Z + 0.5), a * 1.6);
    if (showPos) svg += `<text x="${sx(X + 0.5, Z + 0.5)}" y="${sy(X + 0.5, Y, Z + 0.5) + 16}" font-size="12" text-anchor="middle" fill="#1c7ed6" font-weight="bold" stroke="#fff" stroke-width="3" paint-order="stroke">pos (${player[0]}, ${player[1]}, ${player[2]})</text>`; }
  if (mark) {
    const b = (mark.blocks || [])[0];
    if (b) { const bx = b[0] - x0, by = b[1] - y0, bz = b[2] - z0;
      const tx = sx(bx + 0.5, bz + 0.5), ty = sy(bx + 0.5, by + 0.5, bz + 0.5);
      if (player) { const X = player[0] - x0, Y = player[1] - y0, Z = player[2] - z0; const ax = sx(X + 0.5, Z + 0.5), ay = sy(X + 0.5, Y + 0.5, Z + 0.5);
        svg += `<line x1="${ax}" y1="${ay}" x2="${tx}" y2="${ty}" stroke="#e8590c" stroke-width="3" stroke-dasharray="6 4"/>`; }
      svg += `<circle cx="${tx}" cy="${ty}" r="5" fill="#e8590c"/>`;
      const lw = textWidth(mark.mark) + 14, lx = Math.max(4, Math.min(tx + 10, isoW - lw - 4)), ly = Math.max(20, ty - 30);
      svg += `<rect x="${lx}" y="${ly - 16}" width="${lw}" height="24" rx="6" fill="#fff3bf" stroke="#e8590c"/><text x="${lx + 7}" y="${ly}" font-size="13" fill="#333" font-weight="bold">${mark.mark}</text>`; } }
  svg += `<text x="6" y="14" font-size="12" fill="#e8590c">x ↘　z ↙　y ↑</text>`;
  return svg + "</svg>";
}

/* 文法のまとめ。g: { rows: [[書き方, 意味]...], notes: [文...] } */
function makeGrammar(g) {
  const d = el("details", "gram"); d.open = true; d.appendChild(el("summary", "", "文法（Python のきまり）"));
  if (g.rows) {
    const t = el("table"), h = t.insertRow();
    ["書き方", "意味"].forEach((x) => h.appendChild(el("th", "", x)));
    g.rows.forEach(([a, b]) => { const r = t.insertRow(); const c = r.insertCell(); c.className = "c"; c.textContent = a; r.insertCell().textContent = b; });
    d.appendChild(t);
  }
  if (g.notes) { const ul = el("ul"); g.notes.forEach((n) => ul.appendChild(el("li", "", n))); d.appendChild(ul); }
  return d;
}

/* pygame のウィンドウの絵。ops: 画面に対する操作の列。
   { open:[幅,高さ,タイトル] } { caption } { fill:色 } { update:true } { close:true }
   描くもの: rect:[色,x,y,幅,高さ,太さ] line:[色,x1,y1,x2,y2,太さ] ellipse:[色,x,y,幅,高さ,太さ] circle:[色,cx,cy,半径,太さ]
            polygon:[色,[[x,y]...],太さ] lines:[色,閉じる,[[x,y]...],太さ] arc:[色,x,y,幅,高さ,開始,終了,太さ]（角度はラジアン）
            text:{ str,size,color,x,y } / 目印: grid:[間隔] dot:[色,x,y,半径] label:[文字,x,y,色] */
const CSS_COLOR = { WHITE: "#fff", BLACK: "#000", RED: "#e03131", BLUE: "#1c7ed6", GREEN: "#2f9e44", YELLOW: "#fcc419", ORANGE: "#f76707", LIGHTBLUE: "#a5d8ff",
  PURPLE: "#7048e8", PINK: "#f783ac", CYAN: "#15aabf", NAVY: "#000080", GOLD: "#ffd700", GRAY: "#868e96", BROWN: "#a52a2a" };
const DRAW_KEYS = ["image", "grid", "rect", "line", "ellipse", "circle", "polygon", "arc", "lines", "text", "dot", "label"];
function windowState(ops) {
  const st = { open: null, back: [], front: [], closed: false, backDirty: false };
  ops.forEach((o) => {
    if (o.open) st.open = { w: o.open[0], h: o.open[1], title: o.open[2] || "" };
    if (o.caption !== undefined && st.open) st.open.title = o.caption;
    if (o.fill) { st.back = [{ fill: o.fill }]; st.backDirty = true; }
    if (DRAW_KEYS.some((k) => o[k] !== undefined)) { const c = Object.assign({}, o); delete c.fill; st.back = st.back.concat([c]); st.backDirty = true; }
    if (o.update) { st.front = st.back.slice(); st.backDirty = false; }
    if (o.close) st.closed = true;
  });
  return st;
}
const escXml = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;");
function opSvg(o, open) {
  const c = (n) => CSS_COLOR[n] || n;
  const paint = (col, w) => (w > 0 ? `fill="none" stroke="${c(col)}" stroke-width="${w}"` : `fill="${c(col)}"`);
  const pts = (a) => a.map((q) => q.join(",")).join(" ");
  let s = "";
  if (o.fill) s += `<rect width="${open.w}" height="${open.h}" fill="${c(o.fill)}"/>`;
  if (o.grid) { const g = o.grid[0]; for (let x = 0; x <= open.w; x += g) { s += `<line x1="${x}" y1="0" x2="${x}" y2="${open.h}" stroke="#adb5bd" stroke-width="${x % 100 ? 0.5 : 1.5}" opacity=".6"/>`; if (x % 100 === 0 && x > 0 && x < open.w - 20) s += `<text x="${x + 3}" y="17" font-size="14" fill="#868e96">${x}</text>`; }
    for (let y = 0; y <= open.h; y += g) { s += `<line x1="0" y1="${y}" x2="${open.w}" y2="${y}" stroke="#adb5bd" stroke-width="${y % 100 ? 0.5 : 1.5}" opacity=".6"/>`; if (y % 100 === 0 && y > 0) s += `<text x="3" y="${y - 3}" font-size="14" fill="#868e96">${y}</text>`; } }
  if (o.rect) { const [col, x, y, w, h, t = 0] = o.rect; s += t > 0 ? `<rect x="${x + t / 2}" y="${y + t / 2}" width="${Math.max(0, w - t)}" height="${Math.max(0, h - t)}" ${paint(col, t)}/>` : `<rect x="${x}" y="${y}" width="${w}" height="${h}" ${paint(col, 0)}/>`; }
  if (o.line) { const [col, x1, y1, x2, y2, t = 1] = o.line; s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c(col)}" stroke-width="${t}"/>`; }
  if (o.ellipse) { const [col, x, y, w, h, t = 0] = o.ellipse; s += `<ellipse cx="${x + w / 2}" cy="${y + h / 2}" rx="${Math.max(0, w / 2 - t / 2)}" ry="${Math.max(0, h / 2 - t / 2)}" ${paint(col, t)}/>`; }
  if (o.circle) { const [col, cx, cy, r, t = 0] = o.circle; s += `<circle cx="${cx}" cy="${cy}" r="${Math.max(0, r - t / 2)}" ${paint(col, t)}/>`; }
  if (o.polygon) { const [col, p, t = 0] = o.polygon; s += `<polygon points="${pts(p)}" stroke-linejoin="miter" ${paint(col, t)}/>`; }
  if (o.lines) { const [col, closed, p, t = 1] = o.lines; s += `<${closed ? "polygon" : "polyline"} points="${pts(p)}" fill="none" stroke="${c(col)}" stroke-width="${t}"/>`; }
  if (o.arc) { const [col, x, y, w, h, a0, a1, t = 1] = o.arc, cx = x + w / 2, cy = y + h / 2, rx = w / 2, ry = h / 2;
    const X = (a) => cx + rx * Math.cos(a), Y = (a) => cy - ry * Math.sin(a), span = a1 - a0, big = Math.abs(span) % (2 * Math.PI) > Math.PI ? 1 : 0;
    s += `<path d="M ${X(a0)} ${Y(a0)} A ${rx} ${ry} 0 ${big} 0 ${X(a1)} ${Y(a1)}" fill="none" stroke="${c(col)}" stroke-width="${t}"/>`; }
  if (o.text) { const T = o.text, fs = T.size * 0.7, str = /^[\x00-\x7f]*$/.test(T.str) ? T.str : [...T.str].map((ch) => (ch.charCodeAt(0) < 128 ? ch : "□")).join("");
    s += `<text x="${T.x}" y="${T.y}" font-size="${fs}" font-weight="bold" fill="${c(T.color)}" dominant-baseline="hanging" font-family="Helvetica,Arial,sans-serif">${escXml(str)}</text>`; }
  if (o.image) { const [src, x, y, w, h, flip] = o.image; s += flip ? `<image href="${src}" width="${w}" height="${h}" transform="translate(${x + w},${y}) scale(-1,1)"/>` : `<image href="${src}" x="${x}" y="${y}" width="${w}" height="${h}"/>`; }
  if (o.dot) { const [col, x, y, r = 5] = o.dot; s += `<circle cx="${x}" cy="${y}" r="${r}" fill="${c(col)}"/>`; }
  if (o.label) { const [t, x, y, col = "#fff"] = o.label, light = /^(#fff|#ffffff|white)$/i.test(c(col)); s += `<text x="${x}" y="${y}" font-size="18" fill="${c(col)}" font-family="monospace" stroke="${light ? "#000" : "#fff"}" stroke-width="4" paint-order="stroke" stroke-linejoin="round">${escXml(t)}</text>`; }
  return s;
}
function windowView(title, ops, open, note, dim) {
  const wrap = el("div", "winbox"); wrap.appendChild(el("div", "winlabel", title));
  if (!open) { wrap.appendChild(el("div", "winnone", "（ウィンドウは、まだありません）")); return wrap; }
  const bar = el("div", "wintitle"); bar.appendChild(el("span", "dots3", "● ● ●")); bar.appendChild(el("span", "", open.title));
  const f = el("div", "winframe" + (dim ? " dim" : "")); f.appendChild(bar);
  let svg = `<svg viewBox="0 0 ${open.w} ${open.h}" width="100%" style="display:block;background:#000" role="img" aria-label="${title}">`;
  ops.forEach((o) => { svg += opSvg(o, open); });
  f.insertAdjacentHTML("beforeend", svg + "</svg>"); wrap.appendChild(f);
  if (note) wrap.appendChild(el("div", "winnote", note));
  return wrap;
}

/* プログラム・箱・出力を、1 歩ずつ動かす。
   cfg: { lines?: [表示する行], program: [{ line?, code?, set?, out?, hint }], grammar?, outTitles? }
   set: [名前, 値] または その配列 / out: [出力先, 文字] または その配列（出力先は "screen" か "chat"。ほかの名前も使える） */
function makeStepper(root, cfg) {
  const asList = (x) => (!x ? [] : Array.isArray(x[0]) ? x : [x]);
  const lines = cfg.lines || cfg.program.map((s) => s.code);
  const prog = cfg.program.map((s, i) => ({ ...s, line: s.line !== undefined ? s.line : i, sets: asList(s.set), outs: asList(s.out), dels: s.del || [] }));
  const names = []; const targets = [];
  prog.forEach((s) => { s.sets.forEach(([n]) => { if (!names.includes(n)) names.push(n); }); s.outs.forEach(([t]) => { if (!targets.includes(t)) targets.push(t); }); });
  (cfg.vars || []).forEach((n) => { if (!names.includes(n)) names.push(n); });
  prog.forEach((s) => s.dels.forEach((n) => { if (!names.includes(n)) names.push(n); }));
  const outTitle = Object.assign({ screen: "画面（print の結果）", chat: "Minecraft のチャット" }, cfg.outTitles || {});

  const hasV = !!(cfg.toolboxes || cfg.world);
  root.innerHTML = `<div class="stage code-hidden${hasV ? " three" : ""}"><div class="col1"><div class="panel"><h3>プログラム</h3><pre class="code"></pre><p class="hidden-note">プログラムは、かくれています。<br>「プログラムを見る」をおすと、表示されます。</p></div><div class="outs"></div></div>
    ${hasV ? `<div class="panel vpanel">${cfg.toolboxes ? '<h3>道具箱（import）</h3><div class="visual"></div>' : ""}${cfg.world ? '<h3>ブロックの世界（Minecraft）</h3><div class="wtabs"></div><div class="world"></div>' : ""}</div>` : ""}
    <div class="panel mpanel"><h3>${cfg.boxTitle || "箱（メモリ）"}</h3><div class="boxes"></div><div class="winarea"></div></div></div>
    <div class="ctrl"><p class="hint" aria-live="polite"></p><div class="buttons"><button type="button" class="back">← もどる</button><button type="button" class="next main">次へ →</button><button type="button" class="reset">最初から</button>
    <button type="button" class="toggle sub" aria-pressed="false">プログラムを見る</button></div></div><div class="gramslot"></div>`;
  const stage = root.querySelector(".stage"), toggle = root.querySelector(".toggle");
  toggle.addEventListener("click", () => {
    const shown = stage.classList.toggle("code-shown"); stage.classList.toggle("code-hidden", !shown);
    toggle.setAttribute("aria-pressed", String(shown)); toggle.textContent = shown ? "プログラムをかくす" : "プログラムを見る";
  });
  if (cfg.grammar) root.querySelector(".gramslot").appendChild(makeGrammar(cfg.grammar));
  const codeEl = root.querySelector(".code"), hintEl = root.querySelector(".hint"), boxesEl = root.querySelector(".boxes"), outsEl = root.querySelector(".outs");
  const winEl = root.querySelector(".winarea");
  if (cfg.window) { boxesEl.style.display = "none"; root.querySelector(".mpanel h3").textContent = cfg.boxTitle || "ウィンドウ（pygame の画面）"; }
  else winEl.style.display = "none";
  const outEls = {};
  targets.forEach((t) => {
    // 出力に { p: 質問の文字, i: 入力した文字 } があるときは、シェル（キーボードで入力する画面）のイラストにする
    const isShell = prog.some((st) => st.outs.some(([tt, x]) => tt === t && typeof x === "object"));
    const panel = el("div", "panel"); panel.style.marginTop = "12px";
    const h = el("h3", "", isShell ? "シェル（ここに、キーボードで入力する）" : outTitle[t] || t);
    if (isShell) { h.insertAdjacentHTML("afterbegin", KEYBOARD_SVG); }
    panel.appendChild(h);
    if (isShell) panel.appendChild(el("div", "shellbar", "● ● ●   シェル"));
    const o = el("div", "out"); o.setAttribute("aria-live", "polite"); if (t === "chat") o.classList.add("chat"); if (isShell) o.classList.add("shell");
    panel.appendChild(o); outEls[t] = o; outsEl.appendChild(panel);
  });
  const boxEls = {};
  if (!names.length) boxesEl.appendChild(el("div", "vtype", cfg.emptyNote || "（このコーナーでは、変数は使いません。式の答えを、そのまま表示します）"));
  names.forEach((n) => {
    const d = el("div", "vbox"); d.innerHTML = '<div class="crate"><div class="val empty"></div></div><div class="vname"></div><div class="vtype"></div>';
    d.querySelector(".vname").textContent = n; boxesEl.appendChild(d); boxEls[n] = d;
  });

  const visualEl = root.querySelector(".visual");
  const worldEl = root.querySelector(".world"), wtabsEl = root.querySelector(".wtabs");
  let worldView = cfg.world ? cfg.world.view : null;
  let showMark = !!(cfg.world && cfg.world.marks === "on");       // 座標の説明（矢印と式の札）を出すか
  if (cfg.world && (cfg.world.views || []).length > 1) {
    const names = { side: "真横から", top: "真上から", iso: "立体で" };
    cfg.world.views.forEach((v) => { const b = el("button", "wtab sub", names[v]); b.type = "button";
      b.addEventListener("click", () => { worldView = v; render(false); }); wtabsEl.appendChild(b); b.dataset.v = v; });
  }
  if (cfg.world && cfg.world.marks) {
    const mb = el("button", "wtab sub mtab", "座標の説明"); mb.type = "button"; mb.setAttribute("aria-pressed", String(showMark));
    mb.addEventListener("click", () => { showMark = !showMark; render(false); }); wtabsEl.appendChild(mb);
  }
  function drawWorldPanel(cur, animate) {
    if (!worldEl) return;
    const map = new Map(), newest = new Set(); let player = cfg.world.player || null;
    const key = (b) => b[0] + "," + b[1] + "," + b[2];
    (cfg.world.initial || []).forEach((b) => map.set(key(b), b));
    for (let i = 0; i < step; i++) {
      (prog[i].blocks || []).forEach((b) => { if (b[3] === 0) map.delete(key(b)); else { map.set(key(b), b); if (i === step - 1) newest.add(b); } });
      if (prog[i].player) player = prog[i].player;
    }
    const blocks = [...map.values()];
    worldEl.innerHTML = drawWorld(cfg.world, worldView, blocks, newest, player, showMark && cur && cur.mark ? cur : null, animate, showMark);
    [...wtabsEl.children].forEach((b) => { if (b.dataset.v) b.classList.toggle("on", b.dataset.v === worldView); else { b.classList.toggle("on", showMark); b.setAttribute("aria-pressed", String(showMark)); } });
  }
  // import のイラスト: 道具箱（モジュール）から、道具が、プログラムに入ってくる
  function drawVisual(cur, animate) {
    if (!visualEl) return;
    const have = []; // [モジュール名, 道具名]
    for (let i = 0; i < step; i++) (prog[i].imp ? [prog[i].imp] : []).forEach((x) => have.push(x));
    visualEl.innerHTML = "";
    const boxes = el("div", "tbs");
    cfg.toolboxes.forEach((tb) => {
      const card = el("div", "tb"); card.appendChild(el("div", "tbname", tb.name + "（モジュール）"));
      const chips = el("div", "chips");
      tb.tools.forEach((t) => { const taken = have.some(([m, n]) => m === tb.name && (n === t || n === "*"));
        chips.appendChild(el("span", "chip" + (taken ? " taken" : ""), t)); });
      card.appendChild(chips); boxes.appendChild(card);
    });
    const tray = el("div", "tray"); tray.appendChild(el("div", "tbname", "あなたのプログラム"));
    const mine = el("div", "chips");
    if (!have.length) mine.appendChild(el("span", "ctitle", "（まだ、何も取り出していません）"));
    have.forEach(([m, n], i) => {
      const label = n === "*" ? `${m}（道具箱ごと）` : n;
      const c = el("span", "chip have" + (animate && cur && cur.imp && i === have.length - 1 ? " fly" : ""), label); mine.appendChild(c);
    });
    tray.appendChild(mine);
    visualEl.appendChild(boxes); visualEl.appendChild(el("div", "arrow", "→")); visualEl.appendChild(tray);
  }

  let step = 0;
  function render(animate) {
    codeEl.innerHTML = "";
    const cur = step > 0 ? prog[step - 1] : null;
    const visited = new Set(prog.slice(0, Math.max(step - 1, 0)).map((s) => s.line));
    lines.forEach((text, i) => codeEl.appendChild(el("span", "line" + (cur && cur.line === i ? " now" : visited.has(i) ? " done" : ""), text || " ")));
    // 行が多いときは、プログラムの枠の中だけを、スクロールして、実行中の行を見せる
    const nowEl = codeEl.querySelector(".line.now");
    if (nowEl && codeEl.scrollHeight > codeEl.clientHeight) codeEl.scrollTop = Math.max(0, nowEl.offsetTop - codeEl.clientHeight / 2 + nowEl.offsetHeight / 2);
    const vars = {}; const outs = {}; targets.forEach((t) => (outs[t] = []));
    for (let i = 0; i < step; i++) { prog[i].sets.forEach(([n, v]) => (vars[n] = v)); prog[i].dels.forEach((n) => delete vars[n]); prog[i].outs.forEach(([t, x]) => outs[t].push(x)); }
    names.forEach((n) => {
      const val = boxEls[n].querySelector(".val"), type = boxEls[n].querySelector(".vtype"), v = vars[n];
      renderVal(val, v);
      boxEls[n].classList.toggle("wide", !!v && ["list", "tuple", "dict", "grid", "inst"].includes(v.t));
      type.textContent = v ? TYPE_LABEL[v.t] : "（空っぽ）";
      boxEls[n].style.display = cfg.hideEmpty && !v ? "none" : "";
    });
    if (animate && cur) cur.sets.forEach(([n]) => { const val = boxEls[n].querySelector(".val"); void val.offsetWidth; val.classList.add("fly"); });
    targets.forEach((t) => { outEls[t].innerHTML = ""; outs[t].forEach((x) => outEls[t].appendChild(typeof x === "object" ? shellLine(x) : el("div", "", x))); });
    if (cfg.window) {
      const ws = windowState(prog.slice(0, step).map((x) => x.win || {})); winEl.innerHTML = "";
      const row = el("div", "winrow");
      row.appendChild(windowView("① 裏側（screen に描いた絵）", ws.back, ws.open, ws.backDirty ? "まだ見えていない" : "", true));
      row.appendChild(windowView("② 実際に見える画面", ws.front, ws.open, ws.closed ? "ウィンドウは閉じた" : ""));
      winEl.appendChild(row);
    }
    drawVisual(cur, animate);
    drawWorldPanel(cur, animate);
    hintEl.textContent = step === 0 ? (cfg.start || "まだ何も実行していません。") : cur.hint + (step === prog.length ? "（おわり）" : "");
    root.querySelector(".back").disabled = step === 0;
    root.querySelector(".next").disabled = step === prog.length;
  }
  root.querySelector(".next").addEventListener("click", () => { if (step < prog.length) { step++; render(true); } });
  root.querySelector(".back").addEventListener("click", () => { if (step > 0) { step--; render(false); } });
  root.querySelector(".reset").addEventListener("click", () => { step = 0; render(false); });
  render(false);
}

/* 入力を変えて試す。cfg: { inputs: [{ id, label, type: "number"|"text"|"select", value, min, max, options }], compute(vals) → { lines: [出力], note }, grammar?, code?: [表示する行] } */
function makeTry(root, cfg) {
  root.innerHTML = '<div class="calc-inputs"></div><div class="stage code-hidden" style="margin-top:12px"><div class="panel code-panel"><h3>プログラム</h3><pre class="code"></pre><p class="hidden-note">プログラムは、かくれています。<br>「プログラムを見る」をおすと、表示されます。</p></div><div><div class="panel"><h3>箱（メモリ）</h3><div class="boxes try-boxes"></div><div class="winarea"></div></div><div class="panel" style="margin-top:12px"><h3>実行の結果</h3><div class="out" aria-live="polite" style="max-height:none;overflow:visible"></div><p class="hint"></p></div></div></div><div class="buttons"><button type="button" class="again main" style="display:none"></button><button type="button" class="toggle sub" aria-pressed="false">プログラムを見る</button></div><div class="gramslot"></div>';
  const tstage = root.querySelector(".stage"), ttoggle = root.querySelector(".toggle");
  ttoggle.addEventListener("click", () => {
    const shown = tstage.classList.toggle("code-shown"); tstage.classList.toggle("code-hidden", !shown);
    ttoggle.setAttribute("aria-pressed", String(shown)); ttoggle.textContent = shown ? "プログラムをかくす" : "プログラムを見る";
  });
  const inputs = root.querySelector(".calc-inputs"), out = root.querySelector(".out"), hint = root.querySelector(".hint"), code = root.querySelector(".code"), memEl = root.querySelector(".try-boxes");
  // 入力した値を、変数として、箱に入れる（変数名は、name、なければラベルの英字、なければ id）
  const varName = (f) => f.name || (String(f.label).split(/[\s=]+/).find((t) => /^[A-Za-z_][A-Za-z0-9_]*$/.test(t)) || f.id);
  const twin = root.querySelector(".winarea");
  if (cfg.window) { memEl.style.display = "none"; memEl.parentElement.querySelector("h3").textContent = "ウィンドウ（pygame の画面）"; } else twin.style.display = "none";
  const els = {};
  cfg.inputs.forEach((f) => {
    const lab = el("label", "", f.label + " "); let inp;
    if (f.type === "select") { inp = el("select"); f.options.forEach((o) => { const op = el("option", "", o); op.value = o; inp.appendChild(op); }); inp.value = f.value; }
    else { inp = el("input"); inp.type = f.type; inp.value = f.value; if (f.type === "text") inp.style.width = f.width || "12em"; if (f.min !== undefined) inp.min = f.min; if (f.max !== undefined) inp.max = f.max; }
    inp.id = "try_" + Math.random().toString(36).slice(2); els[f.id] = inp; lab.appendChild(inp); inputs.appendChild(lab);
    inp.addEventListener("input", run);
  });
  function vals() { const v = {}; cfg.inputs.forEach((f) => { v[f.id] = f.type === "number" ? (parseFloat(els[f.id].value) || 0) : els[f.id].value; }); return v; }
  function run() {
    const v = vals(); const r = cfg.compute(v);
    const pairs = cfg.noInputVars ? [] : cfg.inputs.map((f) => [varName(f), f.type === "number" ? N(v[f.id]) : S(v[f.id])]);
    (r.vars || []).forEach((x) => pairs.push(x));
    if (cfg.window) { const w = cfg.window(v); twin.innerHTML = ""; twin.appendChild(windowView("実際に見える画面", w.ops, w.open, w.note)); } else drawMemory(memEl, pairs);
    out.innerHTML = ""; r.lines.forEach((t) => out.appendChild(el("div", r.error ? "err" : "", t)));
    hint.textContent = r.note || "";
    code.innerHTML = ""; (typeof cfg.code === "function" ? cfg.code(v) : cfg.code || []).forEach((t) => code.appendChild(el("span", "line", t || " ")));
  }
  if (cfg.button) { const ab = root.querySelector(".again"); ab.style.display = ""; ab.textContent = cfg.button; ab.addEventListener("click", run); }
  if (cfg.grammar) root.querySelector(".gramslot").appendChild(makeGrammar(cfg.grammar));
  run();
}

const ARITH_GRAMMAR = { rows: [
    ["+  -  *  /  %", "足し算・引き算・かけ算（×の代わり）・割り算（÷の代わり）・割り算のあまり"],
    ["a + b", "変数どうしも計算できる（a と b の中身を使う）"],
    ["10 / 4", "割り算の答えは、小数になる（割り切れても 10 / 5 は 2.0）"],
    ["10 % 3", "10 ÷ 3 のあまり（1）を求める"],
  ], notes: ["0 で割ると、エラー（ZeroDivisionError）になります（a / 0、a % 0）。",
    "かけ算は「×」ではなく「*（アスタリスク）」、割り算は「÷」ではなく「/（スラッシュ）」を使います。"] };

/* 1章の「計算をためそう」（足し算・引き算・かけ算・割り算・あまり） */
function makeArith(root) {
  root.innerHTML = `<div class="calc-inputs"><label>a = <input type="number" class="ia" value="10" min="0" max="99"></label>
    <label>b = <input type="number" class="ib" value="3" min="0" max="99"></label></div><div class="opbtns" role="group" aria-label="計算のしかた"></div>
    <div class="stage code-hidden" style="margin-top:12px"><div><div class="panel"><h3>プログラム（行をおすと実行）</h3><pre class="code"></pre>
    <p class="hidden-note">プログラムは、かくれています。<br>上の ＋ − × ÷ % のボタンで、計算を選べます。</p></div>
    <div class="panel" style="margin-top:12px"><h3>画面（print の結果）</h3><div class="out" aria-live="polite"></div></div></div>
    <div><div class="panel"><h3>箱（メモリ）</h3><div class="boxes try-boxes" style="min-height:0"></div></div><div class="panel" style="margin-top:12px"><h3>図</h3><div class="dots" aria-label="計算のようすの図"></div><p class="hint"></p></div></div></div>
    <div class="buttons"><button type="button" class="toggle sub" aria-pressed="false">プログラムを見る</button></div><div class="gramslot"></div>`;
  const ops = [{ code: "print(a + b)", kind: "add", label: "＋ 足し算" }, { code: "print(a - b)", kind: "sub", label: "− 引き算" },
    { code: "print(a * b)", kind: "mul", label: "× かけ算" }, { code: "print(a / b)", kind: "div", label: "÷ 割り算" }, { code: "print(a % b)", kind: "mod", label: "% あまり" }];
  let sel = 4;
  const ccode = root.querySelector(".code"), cout = root.querySelector(".out"), dots = root.querySelector(".dots"), dotnote = root.querySelector(".hint"), opbtns = root.querySelector(".opbtns");
  const stage = root.querySelector(".stage"), toggle = root.querySelector(".toggle");
  ops.forEach((o, i) => { const b = el("button", "", o.label); b.type = "button"; b.addEventListener("click", () => { sel = i; calc(); }); opbtns.appendChild(b); });
  toggle.addEventListener("click", () => {
    const shown = stage.classList.toggle("code-shown"); stage.classList.toggle("code-hidden", !shown);
    toggle.setAttribute("aria-pressed", String(shown)); toggle.textContent = shown ? "プログラムをかくす" : "プログラムを見る";
  });
  root.querySelector(".gramslot").appendChild(makeGrammar(ARITH_GRAMMAR));
  const pyDiv = (a, b) => { const q = a / b; return Number.isInteger(q) ? q.toFixed(1) : String(q); };
  const readNum = (c) => Math.max(0, Math.min(99, parseInt(root.querySelector(c).value, 10) || 0));
  const mk = (cls, i) => { const d = el("div", "dot" + (cls ? " " + cls : "")); d.style.setProperty("--i", i); return d; };
  const group = (n, cls, i, dcls) => { const g = el("div", "grp" + (cls ? " " + cls : "")); g.style.setProperty("--i", i); for (let k = 0; k < n; k++) g.appendChild(mk(dcls, 0)); return g; };
  function draw(kind, a, b, err) {
    dots.innerHTML = ""; dotnote.textContent = "";
    if (err) { dotnote.textContent = "b が 0 のときは、割り算もあまりも、エラーになります。"; return; }
    if (kind === "add") {
      if (a + b > 80) { dotnote.textContent = "図は、a と b の合計が 80 までのときに表示します。"; return; }
      for (let i = 0; i < a; i++) dots.appendChild(mk("", i));
      if (a > 0 && b > 0) dots.appendChild(el("div", "sign", "+"));
      for (let i = 0; i < b; i++) dots.appendChild(mk("b", a + i));
      dotnote.textContent = `${a} 個に ${b} 個を足して、${a + b} 個になります。`;
    } else if (kind === "sub") {
      if (a > 80) { dotnote.textContent = "図は、a が 80 までのときに表示します。"; return; }
      const gone = Math.min(a, b);
      for (let i = 0; i < a - gone; i++) dots.appendChild(mk("", i));
      for (let i = 0; i < gone; i++) dots.appendChild(mk("gone", a - gone + i));
      dotnote.textContent = b > a ? `${a} 個から ${b} 個は取れないので、答えは ${a - b}（マイナス）になります。` : `${a} 個から ${b} 個（×）を取ると、${a - b} 個のこります。`;
    } else if (kind === "mul") {
      if (a > 12 || b > 12) { dotnote.textContent = "図は、a と b が 12 までのときに表示します。"; return; }
      for (let g = 0; g < a; g++) dots.appendChild(group(b, "", g, ""));
      dotnote.textContent = `${b} 個の組が ${a} つで、ぜんぶで ${a * b} 個です。`;
    } else {
      if (a > 40) { dotnote.textContent = "図は、a が 40 までのときに表示します。"; return; }
      const groups = Math.floor(a / b), rest = a % b;
      for (let g = 0; g < groups; g++) dots.appendChild(group(b, "", g, ""));
      if (rest > 0) dots.appendChild(group(rest, "restgrp", groups, "rest"));
      dotnote.textContent = kind === "mod" ? `${a} 個を ${b} 個ずつ分けると、${groups} 組できて、${rest} 個あまります。この「あまり」が ${a} % ${b} の答えです。`
        : `${a} 個を ${b} 個ずつ分けると ${groups} 組と、${rest} 個のあまり。割り算（/）の答えは、小数の ${pyDiv(a, b)} です。`;
    }
  }
  function calc() {
    const a = readNum(".ia"), b = readNum(".ib");
    drawMemory(root.querySelector(".try-boxes"), [["a", N(a)], ["b", N(b)]]);
    ccode.innerHTML = "";
    [`a = ${a}`, `b = ${b}`].forEach((t) => ccode.appendChild(el("span", "line", t)));
    ops.forEach((o, i) => {
      const btn = el("button", "line" + (i === sel ? " now" : ""), o.code + "  "); btn.type = "button";
      btn.appendChild(el("span", "run", "◀ 実行")); btn.addEventListener("click", () => { sel = i; calc(); }); ccode.appendChild(btn);
    });
    [...opbtns.children].forEach((x, i) => x.classList.toggle("on", i === sel));
    const kind = ops[sel].kind, err = (kind === "div" || kind === "mod") && b === 0;
    const vals = { add: () => a + b, sub: () => a - b, mul: () => a * b, div: () => pyDiv(a, b), mod: () => a % b };
    cout.innerHTML = ""; cout.appendChild(el("div", err ? "err" : "", err ? "ZeroDivisionError（0 では割れません）" : String(vals[kind]())));
    draw(kind, a, b, err);
  }
  root.querySelector(".ia").addEventListener("input", calc); root.querySelector(".ib").addEventListener("input", calc);
  calc();
}

/* ページの横幅を、切りかえるボタン（標準・広い・全幅）。選んだ幅は、このブラウザに、おぼえておく */
const PAGE_WIDTHS = [["標準", "900px"], ["広い", "1200px"], ["全幅", "100%"]];
function makeWidthBar() {
  const bar = el("div", "widthbar"); bar.appendChild(el("span", "", "ページの幅: "));
  let saved = null; try { saved = localStorage.getItem("ch_page_width"); } catch (e) { /* おぼえられない場合は、既定の幅 */ }
  const apply = (w) => { document.documentElement.style.setProperty("--page-w", w); [...bar.querySelectorAll("button")].forEach((b) => b.classList.toggle("on", b.dataset.w === w)); };
  PAGE_WIDTHS.forEach(([name, w]) => { const b = el("button", "wtab sub", name); b.type = "button"; b.dataset.w = w;
    b.addEventListener("click", () => { apply(w); try { localStorage.setItem("ch_page_width", w); } catch (e) { /* 何もしない */ } }); bar.appendChild(b); });
  apply(PAGE_WIDTHS.some(([, w]) => w === saved) ? saved : "1200px");
  return bar;
}

/* ページ全体を作る。cfg: { title, lead, sections: [{ type: "stepper"|"try"|"arith", title, intro, ... }] } */
function renderChapter(cfg) {
  document.title = cfg.docTitle || (cfg.title + "（動かして学ぶ）");
  const main = document.getElementById("app");
  main.appendChild(makeWidthBar());
  main.appendChild(el("h1", "", cfg.title));
  if (cfg.nav) { const nav = el("p", "crumbs"); nav.innerHTML = cfg.nav; main.appendChild(nav); }   // 前の章・次の章へのリンク
  if (cfg.leadHtml) { const box = el("div", "leadbox doc"); box.innerHTML = cfg.leadHtml; main.appendChild(box); } else
  main.appendChild(el("p", "lead", cfg.lead || "ボタンをおして、プログラムが 1 行ずつ動くようすを見てみましょう。プログラムは、はじめはかくれています。先に、何が起きるか、予想してみましょう。"));
  const toc = []; // 目次: [id, 見出し, 入れ子の深さ]
  cfg.sections.forEach((s, i) => {
    const q = el("div", "q"); q.id = "sec-" + (i + 1); const label = s.label !== undefined ? s.label : `${i + 1}. `; toc.push([q.id, `${label}${s.title}`, 0]);
    const h2 = el("h2", "", `${label}${s.title}`); const up = el("a", "totoc", "↑ 目次"); up.href = "#toc"; h2.appendChild(up); q.appendChild(h2);
    const sec = el("section"); if (s.intro) sec.appendChild(el("p", "lead", s.intro));
    if (s.figure) sec.insertAdjacentHTML("beforeend", s.figure);
    const body = el("div"); sec.appendChild(body); q.appendChild(sec); main.appendChild(q);
    mountInto(body, s);
    // 小見出し（h3）に、目次用の id をつけ、直後にデモを置く
    const subHeads = [...body.querySelectorAll("h3, h4")].filter((h) => (s.subs || []).includes(h.textContent.trim().replace(/`/g, "")));
    // 説明の節の中に、デモ（動かして試すもの）を、文章より先に置く
    (s.embed || []).forEach((d, j) => {
      const box = el("div", "embed"); box.id = `sec-${i + 1}-${j + 1}`; toc.push([box.id, d.title, 2]); box.appendChild(el("h3", "embedh", "▶ " + d.title));
      if (d.intro) box.appendChild(el("p", "lead", d.intro));
      if (d.figure) box.insertAdjacentHTML("beforeend", d.figure);
      const b = el("div"); box.appendChild(b); sec.insertBefore(box, body); mountInto(b, d);
    });
    subHeads.forEach((h, k) => {
      h.id = `sec-${i + 1}-h${k + 1}`; toc.push([h.id, h.textContent.trim().replace(/`/g, ""), 1]);
      let ref = h;
      ((s.inline || {})[h.textContent.trim().replace(/`/g, "")] || []).forEach((d, j) => {
        const box = el("div", "embed"); box.id = `sec-${i + 1}-h${k + 1}-${j + 1}`; toc.push([box.id, d.title, 2]); box.appendChild(el("h4", "embedh", "▶ " + d.title));
        if (d.intro) box.appendChild(el("p", "lead", d.intro)); if (d.figure) box.insertAdjacentHTML("beforeend", d.figure);
        const b = el("div"); box.appendChild(b); ref.after(box); ref = box; mountInto(b, d);
      });
    });
  });
  if (flatSections(cfg).some((x) => x.grammar || x.type === "arith")) { const sm = makeSummary(cfg); sm.id = "sec-summary"; toc.push(["sec-summary", "文法のまとめ", 0]); main.appendChild(sm); }
  document.body.appendChild(makeToc(toc));
}
/* ページ内の目次（各節へのリンク）。左端に、はじめは隠れていて、ボタンでひらく */
function makeToc(items) {
  const nav = el("nav", "toc"); nav.id = "toc"; nav.setAttribute("aria-label", "目次");
  const head = el("div", "tochead"); head.appendChild(el("b", "", "目次")); const close = el("button", "tocclose sub", "とじる ×"); close.type = "button"; head.appendChild(close); nav.appendChild(head);
  const ul = el("ul"), links = new Map();
  items.forEach(([id, text, depth]) => { const li = el("li", depth ? "sub" + depth : ""), a = el("a", "", (depth === 2 ? "▶ " : depth === 1 ? "・" : "") + text); a.href = "#" + id; a.addEventListener("click", () => setOpen(false)); li.appendChild(a); ul.appendChild(li); links.set(id, a); });
  nav.appendChild(ul);
  const tab = el("button", "toctab", "☰ 目次"); tab.type = "button"; tab.setAttribute("aria-expanded", "false"); tab.setAttribute("aria-controls", "toc");
  const setOpen = (on) => { nav.classList.toggle("open", on); tab.setAttribute("aria-expanded", String(on)); tab.classList.toggle("hide", on); };
  tab.addEventListener("click", () => setOpen(true)); close.addEventListener("click", () => setOpen(false));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
  document.addEventListener("click", (e) => { if (nav.classList.contains("open") && !nav.contains(e.target) && e.target !== tab && !e.target.closest(".totoc")) setOpen(false); });
  document.querySelectorAll("a.totoc").forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); setOpen(true); }));
  // いま読んでいる節を、目次で強調する
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { links.forEach((a) => a.classList.remove("now")); const a = links.get(en.target.id); if (a) a.classList.add("now"); } }), { rootMargin: "0px 0px -70% 0px" });
    items.forEach(([id]) => { const t = document.getElementById(id); if (t) io.observe(t); });
  }
  document.body.appendChild(tab); return nav;
}
const flatSections = (cfg) => cfg.sections.flatMap((s) => [s].concat(s.embed || [], ...Object.values(s.inline || {})));
function mountInto(body, s) {
  if (s.type === "custom") s.mount(body); else if (s.type === "text") { body.className = "doc"; body.innerHTML = s.html; } else if (s.type === "try") makeTry(body, s); else if (s.type === "arith") makeArith(body); else makeStepper(body, s);
}

/* 章の最後の「文法のまとめ」。各コーナーの文法の表を、まとめて並べる */
function makeSummary(cfg) {
  const wrap = el("div"); wrap.appendChild(el("h2", "", "文法のまとめ"));
  const sec = el("section"); sec.appendChild(el("p", "lead", "この章で出てきた、Python のきまりを、まとめて見られます。分からなくなったときに、読み返してください。"));
  const seen = new Set();
  flatSections(cfg).forEach((s) => {
    const g = s.type === "arith" ? ARITH_GRAMMAR : s.grammar;
    if (!g) return;
    const box = el("details", "gram"); box.open = true; box.appendChild(el("summary", "", s.title));
    if (g.rows) {
      const t = el("table"), h = t.insertRow(); ["書き方", "意味"].forEach((x) => h.appendChild(el("th", "", x)));
      g.rows.forEach(([a, b]) => { const key = a + "|" + b; if (seen.has(key)) return; seen.add(key);
        const r = t.insertRow(); const c = r.insertCell(); c.className = "c"; c.textContent = a; r.insertCell().textContent = b; });
      box.appendChild(t);
    }
    if (g.notes) { const ul = el("ul"); g.notes.forEach((n) => ul.appendChild(el("li", "", n))); box.appendChild(ul); }
    sec.appendChild(box);
  });
  wrap.appendChild(sec); return wrap;
}

/* makeTry の入力欄を作る小さな関数 */
const inNum = (id, label, value, min, max) => ({ id, label, type: "number", value, min, max, name: id });
const inSel = (id, label, value, options) => ({ id, label, type: "select", value, options, name: id });

/* README の節の順番に、デモの節をはさむ。after: { README の節の題名: [デモの題名...] }。はさまれなかったデモは、最後に置く */
function weave(readme, demos, after) {
  const used = new Set(), find = (t) => { const d = demos.find((x) => x.title === t); if (!d) throw new Error("デモが見つかりません: " + t); used.add(d); return d; };
  const out = readme.map((s) => {
    const inline = {}; (s.subs || []).forEach((h) => { if (after[h]) inline[h] = after[h].map(find); });   // 小見出しの直後に置くデモ
    return { type: "text", title: s.title, html: s.html, subs: s.subs || [], inline, embed: (after[s.title] || []).map(find) };
  });
  return out.concat(demos.filter((d) => !used.has(d)));
}

// コードの実行結果（iframe）の高さを、中身にぴったり合わせる（iframe 側が、高さを postMessage で知らせてくる）
window.addEventListener("message", (e) => {
  if (!e.data || typeof e.data.demoHeight !== "number") return;
  document.querySelectorAll(".codedemo iframe").forEach((f) => {
    if (f.contentWindow === e.source) f.style.height = Math.ceil(e.data.demoHeight) + "px";
  });
});
