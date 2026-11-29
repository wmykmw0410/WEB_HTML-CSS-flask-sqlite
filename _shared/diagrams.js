"use strict";
/* フローチャートの SVG（章ごとのページで共通）。items: [{ t: "start"|"proc"|"dec", text, step?, side? }], loopBack: { from, to } */
function flowSvg(items, loopBack) {
  const CX = 300, W = 300, GAP = 26, SIDE_X = CX + W / 2 + 40, SIDE_W = 250, TOTAL_W = 760;
  const esc = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const col = { start: ["#d3f9d8", "#2b8a3e"], proc: ["#fff4e6", "#e8590c"], dec: ["#e7f5ff", "#1c7ed6"] };
  const textLines = (lines, cx, cy, size, fill) => lines.map((ln, i) => `<text x="${cx}" y="${cy + (i - (lines.length - 1) / 2) * (size + 7) + size / 3}" text-anchor="middle" font-size="${size}" fill="${fill || "#333"}">${esc(ln)}</text>`).join("");
  const textLinesAt = (lines, x, cy, size, fill) => lines.map((ln, i) => `<text x="${x}" y="${cy + (i - (lines.length - 1) / 2) * (size + 3) + size / 3}" text-anchor="end" font-size="${size}" fill="${fill}">${esc(ln)}</text>`).join("");
  let y = 10, svg = "", prevBottom = null; const pos = [];
  items.forEach((it, i) => {
    const lines = it.text.split("\n"), h = it.t === "dec" ? Math.max(58, 30 + lines.length * 21) : Math.max(38, 18 + lines.length * 22);
    if (prevBottom !== null) svg += `<line x1="${CX}" y1="${prevBottom}" x2="${CX}" y2="${y}" stroke="#868e96" stroke-width="2" marker-end="url(#ah)"/>` + (items[i - 1].t === "dec" ? `<text x="${CX + 6}" y="${(prevBottom + y) / 2 + 4}" font-size="12" fill="#1c7ed6">いいえ</text>` : "");
    const [fill, stroke] = col[it.t], cy = y + h / 2;
    if (it.t === "dec") svg += `<polygon points="${CX},${y} ${CX + W / 2},${cy} ${CX},${y + h} ${CX - W / 2},${cy}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`;
    else svg += `<rect x="${CX - W / 2}" y="${y}" width="${W}" height="${h}" rx="${it.t === "start" ? 19 : 6}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`;
    svg += textLines(lines, CX, cy, 14);
    if (it.step) svg += textLinesAt(it.step.split("\n"), CX - W / 2 - 8, cy, 12, "#868e96");
    if (it.side) {
      const sl = it.side.split("\n"), sh = Math.max(34, 14 + sl.length * 20), sy = cy - sh / 2;
      svg += `<line x1="${CX + W / 2}" y1="${cy}" x2="${SIDE_X}" y2="${cy}" stroke="#868e96" stroke-width="2" marker-end="url(#ah)"/><text x="${CX + W / 2 + 6}" y="${cy - 5}" font-size="12" fill="#1c7ed6">はい</text>`;
      svg += `<rect x="${SIDE_X}" y="${sy}" width="${SIDE_W}" height="${sh}" rx="6" fill="#fff" stroke="#868e96" stroke-width="2"/>` + textLines(sl, SIDE_X + SIDE_W / 2, cy, 13);
    }
    pos.push([y, y + h]); prevBottom = y + h; y += h + GAP;
  });
  if (loopBack) {
    const [a, b] = [pos[loopBack.from], pos[loopBack.to]], ya = (a[0] + a[1]) / 2 + 10, yb = (b[0] + b[1]) / 2 + 10, x = 24;
    svg += `<path d="M ${CX - W / 2} ${ya} H ${x} V ${yb} H ${CX - W / 2 - 1}" fill="none" stroke="#e8590c" stroke-width="2" stroke-dasharray="6 4" marker-end="url(#ah)"/><text x="${x - 6}" y="${(ya + yb) / 2}" font-size="12" fill="#e8590c" transform="rotate(-90 ${x - 6} ${(ya + yb) / 2})" text-anchor="middle">くり返す</text>`;
  }
  const H = y - GAP + 10;
  return `<svg viewBox="0 0 ${TOTAL_W} ${H}" style="width:100%;max-width:${TOTAL_W}px;display:block;background:#fff;border:2px solid #eee;border-radius:10px" role="img"><defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#868e96"/></marker></defs>${svg}</svg>`;
}
