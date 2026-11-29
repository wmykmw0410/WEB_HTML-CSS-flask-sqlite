"use strict";
/* シューティングゲーム（14・19 章）の、ブラウザ版。
   shootingStepSpec(画像のフォルダ, { flags(n), notes, tabs }) は、「ステップ n まで書いたとき」の動きを再現する（makeCanvasGame に渡す）。
   flags(n) が、そのステップで何ができているかを返す。 */
function shootingStepSpec(IM, o) {
  const W = 800, H = 600, SHIP = 50, BUL = 16, BSPD = 15, OFF = -100, UFO = 50, COUNT = 10, REPLAY = { x: 320, y: 480, w: 160, h: 42 };
  const LEVELS = [{ min: 300, name: "CHASE", speed: 10, move: "chase", bg: "rgb(60,0,0)" }, { min: 200, name: "ZIGZAG", speed: 7, move: "zigzag", bg: "rgb(0,50,0)" }, { min: 100, name: "FAST", speed: 7, move: "fast", bg: "rgb(50,0,80)" }, { min: 0, name: "NORMAL", speed: 4, move: "normal", bg: "rgb(0,0,128)" }];
  const level = (sc) => LEVELS.find((l) => sc >= l.min);
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const mkUfos = (fl) => Array.from({ length: COUNT }, (_, i) => ({ x: rnd(0, W), y: OFF * i, w: UFO, h: UFO, sp: fl.rndSpeed ? rnd(5, 15) : 10, ph: rnd(0, 360) }));
  const fresh = (fl) => ({ ship: { x: 400, y: 500, w: SHIP, h: SHIP }, b: { x: 400, y: OFF, w: BUL, h: BUL }, ufos: fl.ufoData ? mkUfos(fl) : [], score: 0, page: 1, push: false, mx: 400 });
  const stages = Object.entries(o.notes).map(([n, note]) => ({ n: +n, label: "", note }));
  const dash = (c, x, y, w, h, label, color) => {
    c.save(); c.setLineDash([6, 4]); c.lineWidth = 2; c.strokeStyle = color; c.strokeRect(x, y, w, h); c.restore();
    if (label) { c.fillStyle = color; c.font = "16px monospace"; c.textBaseline = "alphabetic"; c.fillText(label, x, y - 6); }
  };
  const text = (c, s, x, y, size) => { c.fillStyle = "#fff"; c.font = (size || 28) + "px sans-serif"; c.textBaseline = "top"; c.fillText(s, x, y); };
  const gameover = (c, s, fl, io) => {
    c.fillStyle = "#000080"; c.fillRect(0, 0, W, H); bigText(c, "GAMEOVER", 100, 200, 150, "#ff0000", W); c.drawImage(io.img.replay, REPLAY.x, REPLAY.y);
    if (fl.overScore) text(c, "SCORE:" + s.score, 20, 20);
  };
  return {
    w: W, h: H, title: "シューティングゲーム", stages, tabs: o.tabs || [],
    img: { ship: IM + "myship.png", bullet: IM + "bullet.png", ufo: IM + "UFO.png", replay: IM + "replaybtn.png" },
    reset: (n) => fresh(o.flags(n)),
    update(s, io, n) {
      const fl = o.flags(n); if (!fl.loop || !fl.ship) { s.mx = io.mouse.x; return; }
      s.mx = io.mouse.x;
      if (fl.branch && s.page === 2) {
        const m = io.mouse;
        if (!fl.overFix) { const keep = s.score, page = s.page, push = s.push; Object.assign(s, fresh(fl), { page, push, score: fl.scoreReset ? 0 : keep }); }
        if (m.down) {
          if (m.x >= REPLAY.x && m.x < REPLAY.x + REPLAY.w && m.y >= REPLAY.y && m.y < REPLAY.y + REPLAY.h && !s.push) { const keep = s.score; Object.assign(s, fresh(fl), { score: fl.scoreReset ? 0 : keep, push: true }); }
        } else s.push = false;
        return;
      }
      s.ship.x = io.mouse.x - SHIP / 2;
      if (fl.fire && io.mouse.down && s.b.y < 0) { s.b.x = s.ship.x + SHIP / 2 - BUL / 2; s.b.y = s.ship.y; }
      if (fl.bmove && s.b.y >= 0) s.b.y -= BSPD;
      if (!fl.ufoMove) return;
      s.ufos.forEach((u) => {
        let speed = u.sp;
        if (fl.levelMove) {
          const lv = level(s.score); speed = lv.speed;
          if (lv.move === "zigzag") { u.ph += 3; u.x = Math.min(750, Math.max(0, u.x + Math.trunc(Math.sin(u.ph * Math.PI / 180) * 6))); }
          if (lv.move === "chase") { const tx = s.mx - SHIP / 2; if (u.x < tx) u.x += 3; else if (u.x > tx) u.x -= 3; }
        }
        u.y += speed;
        if (fl.wrap && u.y > H) { u.x = rnd(0, W); u.y = OFF; }
        if (fl.hitShip && rectHit(u, s.ship)) s.page = 2;
        if (fl.hitBul && rectHit(u, s.b)) { if (fl.scoreAdd) s.score += 10; u.y = OFF; u.x = rnd(0, W); s.b.y = OFF; }
      });
    },
    draw(c, s, n, io) {
      const fl = o.flags(n);
      if (!fl.window) { c.fillStyle = "#212529"; c.fillRect(0, 0, W, H); c.fillStyle = "#adb5bd"; c.font = "32px sans-serif"; c.textBaseline = "middle"; c.textAlign = "center"; c.fillText("（ウィンドウは、まだありません）", W / 2, H / 2); return; }
      if (!fl.loop) {
        c.fillStyle = "#000"; c.fillRect(0, 0, W, H);
        if (fl.outline === "ship") { c.globalAlpha = .35; c.drawImage(io.img.ship, 400, 500, SHIP, SHIP); c.globalAlpha = 1; dash(c, 400, 500, SHIP, SHIP, "myrect = Rect(400, 500, 50, 50)", "#00ffff"); }
        if (fl.outline === "bullet") { c.fillStyle = "#ffd43b"; c.font = "20px monospace"; c.textBaseline = "top"; c.fillText("▲ bulletrect = Rect(400, -100, 16, 16)　画面の外（上）で待機", 40, 10); }
        return;
      }
      if (fl.branch && s.page === 2) { gameover(c, s, fl, io); return; }
      c.fillStyle = fl.bgLevel ? level(s.score).bg : "#000080"; c.fillRect(0, 0, W, H);
      c.drawImage(io.img.ship, s.ship.x, s.ship.y, SHIP, SHIP);
      if (fl.bmove && s.b.y >= 0) c.drawImage(io.img.bullet, s.b.x, s.b.y, BUL, BUL);
      if (fl.ufoDraw) s.ufos.forEach((u) => c.drawImage(io.img.ufo, u.x, u.y, UFO, UFO));
      if (fl.scoreDraw) { text(c, "SCORE:" + s.score, 20, 20); if (fl.showLevel) text(c, "LEVEL: " + level(s.score).name, 600, 20); }
      if (fl.outline === "ufo" && s.ufos[0]) { dash(c, s.ufos[0].x, s.ufos[0].y, UFO, UFO, "ufos[0]（あと9体は、画面の外）", "#ffa94d"); }
      if (fl.outline === "btn") dash(c, REPLAY.x, REPLAY.y, REPLAY.w, REPLAY.h, "REPLAY_BTN_POS = (320, 480)", "#ff8787");
      c.fillStyle = "rgba(255,255,255,.7)"; c.beginPath(); c.arc(s.mx, io.mouse.y, 4, 0, 7); c.fill();
    },
    vars(s, n) {
      const fl = o.flags(n), v = fl.vars || {}, rows = [];
      if (v.mouse) rows.push(["マウスの x", s.mx]);
      const nm = fl.names || {};
      if (v.ship) rows.push([nm.ship || "myrect.x", Math.round(s.ship.x)]);
      if (v.bullet) rows.push([nm.bullet || "bulletrect.y", s.b.y]);
      if (v.ufoSpeed && s.ufos[0]) rows.push(["ufos[0].speed", fl.levelMove ? level(s.score).speed : s.ufos[0].sp]);
      if (v.page) rows.push(["page", s.page + (s.page === 1 ? "（ゲーム中）" : "（ゲームオーバー）")]);
      if (v.score) rows.push(["score", s.score]);
      if (v.level) rows.push(["get_level(score)[\"name\"]", level(s.score).name]);
      if (!rows.length) rows.push(["（変数は、まだありません）", ""]);
      return rows;
    },
  };
}
