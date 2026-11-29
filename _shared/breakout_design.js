"use strict";
/* ブロック崩しの設計図（画面遷移図・座標図）。13・17 章で使う。BK（breakout.js）が必要 */
function transitionSvg() {
  const box = (x, y, t1, t2, fill, stroke) => `<rect x="${x}" y="${y}" width="190" height="70" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="3"/><text x="${x + 95}" y="${y + 30}" text-anchor="middle" font-size="16" font-weight="bold">${t1}</text><text x="${x + 95}" y="${y + 53}" text-anchor="middle" font-size="14" font-family="monospace">${t2}</text>`;
  const arrow = (d, label, lx, ly) => `<path d="${d}" fill="none" stroke="#868e96" stroke-width="2.5" marker-end="url(#ah2)"/><text x="${lx}" y="${ly}" font-size="12" fill="#c92a2a" text-anchor="middle">${label}</text>`;
  return `<svg viewBox="0 0 720 330" style="width:100%;max-width:720px;display:block;background:#fff;border:2px solid #eee;border-radius:10px" role="img"><defs><marker id="ah2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#868e96"/></marker></defs>
  ${box(265, 20, "ゲーム中", "page = 1 / gamestage()", "#e7f5ff", "#1c7ed6")}
  ${box(40, 230, "ゲームオーバー", "page = 2 / gameover()", "#ffe3e3", "#c92a2a")}
  ${box(490, 230, "ゲームクリア", "page = 3 / gameclear()", "#fff3bf", "#e8590c")}
  ${arrow("M 290 90 L 150 228", "ボールが画面の下に出た", 105, 150)}
  ${arrow("M 430 90 L 570 228", "ブロックを全部壊した", 615, 150)}
  ${arrow("M 230 245 Q 300 225 335 92", "", 0, 0).replace("#868e96", "#1c7ed6")}
  ${arrow("M 490 245 Q 420 225 385 92", "", 0, 0).replace("#868e96", "#1c7ed6")}
  <text x="360" y="285" font-size="13" fill="#1c7ed6" text-anchor="middle">リプレイボタンを押すと、ゲーム中にもどる</text>
  </svg>`;
}

function layoutSvg() {
  const { BLOCK_ROWS, BLOCK_COLS, BLOCK_START, BLOCK_SPACING, BLOCK_SIZE } = BK;
  let s = `<svg viewBox="-60 -40 920 700" style="width:100%;max-width:720px;display:block;background:#fff;border:2px solid #eee;border-radius:10px" role="img"><defs><marker id="ah3" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#e8590c"/></marker></defs>
  <rect x="0" y="0" width="800" height="600" fill="#000080" stroke="#333" stroke-width="3"/>`;
  for (let yy = 0; yy < BLOCK_ROWS; yy++) for (let xx = 0; xx < BLOCK_COLS; xx++) s += `<rect x="${BLOCK_START[0] + xx * BLOCK_SPACING[0]}" y="${BLOCK_START[1] + yy * BLOCK_SPACING[1]}" width="${BLOCK_SIZE[0]}" height="${BLOCK_SIZE[1]}" fill="#ffd700"/>`;
  const t = (x, y, txt, c, anchor) => `<text x="${x}" y="${y}" font-size="20" fill="${c || "#fff"}" text-anchor="${anchor || "start"}" font-family="monospace">${txt}</text>`;
  s += `<rect x="400" y="500" width="100" height="20" fill="#00ffff"/><rect x="400" y="450" width="30" height="30" fill="#51cf66" rx="6"/>
  <rect x="320" y="540" width="160" height="42" fill="#e03131" rx="6"/><text x="400" y="568" font-size="18" fill="#fff" text-anchor="middle">リプレイ</text>`;
  s += t(510, 518, "バー (400, 500) 100×20", "#00ffff") + t(440, 470, "ボール (400, 450) 30×30", "#8ce99a");
  s += t(310, 568, "REPLAY_BTN_POS (320, 480)", "#fff", "end");
  s += t(50, 24, "BLOCK_START (50, 40)", "#fff");
  s += t(400, 260, "ブロック 4行 × 7列 = 28個（80×30）", "#fff", "middle") + t(400, 292, "横の間隔 100・縦の間隔 50", "#ffe066", "middle");
  s += `<line x1="0" y1="-18" x2="800" y2="-18" stroke="#e8590c" stroke-width="2" marker-start="url(#ah3)" marker-end="url(#ah3)"/>` + t(400, -24, "WIDTH = 800", "#e8590c", "middle");
  s += `<line x1="830" y1="0" x2="830" y2="600" stroke="#e8590c" stroke-width="2" marker-start="url(#ah3)" marker-end="url(#ah3)"/><text x="846" y="300" font-size="20" fill="#e8590c" font-family="monospace" transform="rotate(90 846 300)" text-anchor="middle">HEIGHT = 600</text>`;
  s += t(2, 618, "(0, 0) ← 左上が原点。右へ x、下へ y が増える", "#868e96");
  return s + "</svg>";
}
