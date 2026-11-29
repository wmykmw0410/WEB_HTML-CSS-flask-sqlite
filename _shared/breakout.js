"use strict";
/* ブラウザ上で動く、ブロック崩し（example/ex01〜ex03.py と同じ動き）。
   makeGame(host, step) は、README の「ステップ step まで書いたとき」の動きを再現する。 */
const BK = {
  WIDTH: 800, HEIGHT: 600, BAR_SIZE: [100, 20], BALL_SIZE: 30, INITIAL_VX_RANGE: [-10, 10], INITIAL_VY: -5, BOUNCE_VY_RANGE: [-10, -5],
  REPLAY_BTN_POS: [320, 480], RESULT_FONT_SIZE: 150, BLOCK_ROWS: 4, BLOCK_COLS: 7, BLOCK_START: [50, 40], BLOCK_SPACING: [100, 50], BLOCK_SIZE: [80, 30],
};
/* ステップごとに、何ができているか */
function flagsFor(n) {
  return {
    window: n >= 3, loop: n >= 6, simLoop: n >= 6 && n <= 10,   // 6〜10 は、ステップ11のループを足したつもりで動かす
    bar: n >= 7, wall: n >= 8, barHit: n >= 9, move: n >= 8, fall: n >= 14, branch: n >= 17,
    blocks: n >= 20, resetBlocks: n >= 21, clearBranch: n >= 23,
    outline: n === 4 ? "bar" : n === 5 ? "ball" : n === 12 ? "btn" : n === 18 || n === 19 ? "blocks" : "",
    vars: { vxy: n >= 5, page: n >= 12, score: n >= 19, mouse: n >= 6 },
  };
}
const STEP_NOTE = {
  1: "ライブラリを読み込んで、pygame を初期化しただけ。ウィンドウはまだ出ない。",
  2: "フォルダを変数にしただけ。画面には何も出ない。",
  3: "ウィンドウができた！ でもループがないので、すぐに閉じてしまう（ここでは、出たままにしている）。中身は、まだ真っ黒。",
  4: "バーの位置と大きさ（barrect）を決めただけ。点線がその場所。まだ描いていないので、画面には出ない。",
  5: "ボールの位置・大きさ・速さを決めただけ。点線の場所と、矢印の向き（vx, vy）。まだ描いていない。",
  6: "ここからは、ステップ11のループを足したつもりで動かす。背景が紺色になり、マウスの座標が取れる（白い点）。",
  7: "バーがマウスについてくる。バーの中心がマウスの位置。",
  8: "ボールが壁で跳ね返る。…と言いたいが、ボールを動かすのはステップ10。ここでは、動かしたつもりで見ている。バーはまだ素通り。",
  9: "ボールがバーで跳ね返る。当たった場所で、跳ねる向きが変わる。（ボールを動かすのはステップ10）",
  10: "ボールが動く。ここまでで、バーと壁で跳ね返る動きは完成。ただし、ループがないので、実際には動かない（ステップ11で動く）。",
  11: "メインループができて、ex01.py と同じ動きになった。下に落ちたボールは、そのまま消えていく。",
  12: "リプレイボタンの位置（点線）と、page の変数を作っただけ。まだ使っていないので、動きは変わらない。",
  13: "button_to_jump() を作っただけ。まだ呼んでいないので、動きは変わらない。",
  14: "ボールが落ちると page が 2 になる（右の表）。でもメインループがまだ page を見ていないので、画面は変わらない。",
  15: "gamereset() を作っただけ。まだ呼んでいないので、動きは変わらない。",
  16: "gameover() を作っただけ。まだ呼んでいないので、page が 2 になっても、画面は変わらない。",
  17: "メインループが page で分岐する。ボールを落とすと GAMEOVER。リプレイボタンで最初から。（ex02.py と同じ）",
  18: "ブロックの位置（点線）を決めただけ。まだ描いていない。",
  19: "score の変数を作っただけ。まだ使っていないので、動きは変わらない。",
  20: "ブロックが描かれて、当たると消えて、score が増える。全部壊すと page が 3 になるが、ループは page 3 を見ていないので、画面は止まる。ゲームオーバー後のリプレイでは、ブロックも score もリセットされない。",
  21: "gamereset() がブロックと score もリセットするようになった。リプレイすると、ブロックが元にもどる。",
  22: "gameclear() を作っただけ。まだ呼んでいないので、全部壊しても、画面は止まったまま。",
  23: "メインループに page 3 の分岐が入って、全部壊すと GAMECLEAR。完成！（ex03.py と同じ）",
};

function makeGame(host, startStep, opts) {
  opts = opts || {};
  const { WIDTH, HEIGHT, BAR_SIZE, BALL_SIZE, INITIAL_VX_RANGE, INITIAL_VY, BOUNCE_VY_RANGE, REPLAY_BTN_POS, RESULT_FONT_SIZE, BLOCK_ROWS, BLOCK_COLS, BLOCK_START, BLOCK_SPACING, BLOCK_SIZE } = BK;
  const randint = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const R = (x, y, w, h) => ({ x, y, w, h });
  const collide = (a, b) => a.w > 0 && a.h > 0 && b.w > 0 && b.h > 0 && a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;

  host.innerHTML = `<div class="stage"><div class="panel"><h3>ゲーム画面（マウスでバーを動かす）</h3><div class="winframe"><div class="wintitle"><span class="dots3">● ● ●</span><span class="bk-cap"></span></div>
    <canvas class="bk-canvas" width="800" height="600" style="width:100%;display:block;background:#000;cursor:none"></canvas></div>
    <div class="buttons"><button type="button" class="pause sub">一時停止</button><button type="button" class="restart sub">最初から</button><label style="align-self:center;font-size:15px"><input type="checkbox" class="snd"> 音を出す</label></div></div>
    <div class="panel"><h3>今の変数（コードの変数と同じ値）</h3><table class="kv bk-vars"></table><p class="hint bk-note"></p></div></div>`;
  const cv = host.querySelector("canvas"), ctx = cv.getContext("2d"), varsEl = host.querySelector(".bk-vars"), noteEl = host.querySelector(".bk-note"), capEl = host.querySelector(".bk-cap");
  const ballimg = new Image(); ballimg.src = "../images/kaeru.png";
  const replayimg = new Image(); replayimg.src = "../images/replaybtn.png";
  const sndOn = host.querySelector(".snd");
  const play = (f) => { if (sndOn.checked) { try { new Audio("../sounds/" + f).play().catch(() => {}); } catch (e) { /* 音が出せない場合は何もしない */ } } };

  let step, fl, vx, vy, page, score, pushFlag, blocks, mx = 400, my = 0, mouseDown = false, paused = false, dead = false, raf = 0;
  const ball = R(400, 450, BALL_SIZE, BALL_SIZE), bar = R(400, 500, BAR_SIZE[0], BAR_SIZE[1]);
  const makeBlocks = () => { const b = []; for (let yy = 0; yy < BLOCK_ROWS; yy++) for (let xx = 0; xx < BLOCK_COLS; xx++) b.push(R(BLOCK_START[0] + xx * BLOCK_SPACING[0], BLOCK_START[1] + yy * BLOCK_SPACING[1], BLOCK_SIZE[0], BLOCK_SIZE[1])); return b; };
  const pickSpeed = () => { vx = randint(...INITIAL_VX_RANGE); vy = INITIAL_VY; };
  function gamereset() { pickSpeed(); ball.x = 400; ball.y = 450; if (fl.resetBlocks) { score = 0; blocks = makeBlocks(); } }
  function start() { pickSpeed(); ball.x = 400; ball.y = 450; score = 0; blocks = makeBlocks(); page = 1; pushFlag = false; bar.x = 400; }

  function gamestage() {
    ctx.fillStyle = "#000080"; ctx.fillRect(0, 0, WIDTH, HEIGHT);
    if (fl.bar) { bar.x = mx - BAR_SIZE[0] / 2; ctx.fillStyle = "#00ffff"; ctx.fillRect(bar.x, bar.y, bar.w, bar.h); }
    if (fl.wall) { if (ball.y < 0) vy = -vy; if (ball.x < 0 || ball.x > WIDTH - BALL_SIZE) vx = -vx; }
    if (fl.barHit && collide(bar, ball)) { vx = Math.trunc(((ball.x + BALL_SIZE / 2) - (bar.x + BAR_SIZE[0] / 2)) / 4); vy = randint(...BOUNCE_VY_RANGE); play("pi.wav"); }
    if (fl.fall && ball.y > HEIGHT) { page = 2; play("down.wav"); }
    if (fl.move) { ball.x += vx; ball.y += vy; ctx.drawImage(ballimg, ball.x, ball.y, BALL_SIZE, BALL_SIZE); }
    if (fl.blocks) blocks.forEach((b, n) => {
      ctx.fillStyle = "#ffd700"; ctx.fillRect(b.x, b.y, b.w, b.h);
      if (collide(b, ball)) { play("piko.wav"); vy = -vy; blocks[n] = R(0, 0, 0, 0); score++;
        if (score === BLOCK_ROWS * BLOCK_COLS) { play("up.wav"); page = 3; } }
    });
  }
  function result(bg, word, x) {
    gamereset();
    ctx.fillStyle = bg; ctx.fillRect(0, 0, WIDTH, HEIGHT);
    ctx.fillStyle = "#ff0000"; ctx.font = `bold ${RESULT_FONT_SIZE}px sans-serif`; ctx.textBaseline = "top";
    // pygame の標準フォントより横に広いので、画面に収まるように横だけ縮める
    const sx = Math.min(1, (WIDTH - 2 * x) / ctx.measureText(word).width);
    ctx.save(); ctx.translate(x, 200); ctx.scale(sx, 1); ctx.fillText(word, 0, 0); ctx.restore();
    const w = replayimg.naturalWidth || 160, h = replayimg.naturalHeight || 42;
    ctx.drawImage(replayimg, REPLAY_BTN_POS[0], REPLAY_BTN_POS[1]);
    if (mouseDown) { if (mx >= REPLAY_BTN_POS[0] && mx < REPLAY_BTN_POS[0] + w && my >= REPLAY_BTN_POS[1] && my < REPLAY_BTN_POS[1] + h && !pushFlag) { play("pi.wav"); page = 1; pushFlag = true; } }
    else pushFlag = false;
  }
  function outline(x, y, w, h, label, color) {
    ctx.save(); ctx.setLineDash([6, 4]); ctx.lineWidth = 2; ctx.strokeStyle = color; ctx.strokeRect(x, y, w, h); ctx.restore();
    if (label) { ctx.fillStyle = color; ctx.font = "16px monospace"; ctx.textBaseline = "alphabetic"; ctx.fillText(label, x, y - 6); }
  }
  function drawOutlines() {
    if (fl.outline === "bar") outline(400, 500, 100, 20, "barrect = Rect(400, 500, 100, 20)", "#00ffff");
    if (fl.outline === "ball") {
      ctx.globalAlpha = .35; ctx.drawImage(ballimg, 400, 450, BALL_SIZE, BALL_SIZE); ctx.globalAlpha = 1;
      outline(400, 450, 30, 30, "ballrect = Rect(400, 450, 30, 30)", "#7cd992");
      const cx = 415, cy = 465; ctx.strokeStyle = "#ffd43b"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + vx * 8, cy + vy * 8); ctx.stroke();
      ctx.fillStyle = "#ffd43b"; ctx.font = "16px monospace"; ctx.fillText(`vx=${vx}, vy=${vy}`, cx + 20, cy + 40);
    }
    if (fl.outline === "btn") outline(REPLAY_BTN_POS[0], REPLAY_BTN_POS[1], replayimg.naturalWidth || 160, replayimg.naturalHeight || 42, "REPLAY_BTN_POS = (320, 480)", "#ff8787");
    if (fl.outline === "blocks") blocks.forEach((b) => outline(b.x, b.y, b.w, b.h, "", "#ffd700"));
  }
  function frame() {
    if (!fl.window) { ctx.fillStyle = "#212529"; ctx.fillRect(0, 0, WIDTH, HEIGHT); ctx.fillStyle = "#adb5bd"; ctx.font = "32px sans-serif"; ctx.textBaseline = "middle"; ctx.textAlign = "center"; ctx.fillText("（ウィンドウは、まだありません）", WIDTH / 2, HEIGHT / 2); ctx.textAlign = "left"; }
    else if (!fl.loop) { ctx.fillStyle = "#000"; ctx.fillRect(0, 0, WIDTH, HEIGHT); drawOutlines(); }
    else {
      if (!fl.branch || page === 1) gamestage();
      else if (page === 2) result("#000080", "GAMEOVER", 100);
      else if (page === 3 && fl.clearBranch) result("#ffd700", "GAMECLEAR", 60);
      // 画面が変わらない場合の、データの点線
      if (fl.outline && (!fl.branch || page === 1)) drawOutlines();
      if (fl.vars.mouse) { ctx.fillStyle = "rgba(255,255,255,.7)"; ctx.beginPath(); ctx.arc(mx, my, 4, 0, 7); ctx.fill(); }
    }
    showVars();
  }
  function showVars() {
    const rows = [], v = fl.vars;
    if (v.mouse) rows.push(["mx, my", mx + ", " + my]);
    if (v.vxy) rows.push(["vx", vx], ["vy", vy]);
    if (v.page) rows.push(["page", page + (page === 1 ? "（ゲーム中）" : page === 2 ? "（ゲームオーバー）" : "（ゲームクリア）")]);
    if (v.score) rows.push(["score", score + " / " + BLOCK_ROWS * BLOCK_COLS]);
    varsEl.innerHTML = "";
    if (!rows.length) { varsEl.insertRow().insertCell().textContent = "（このステップでは、まだ変数がありません）"; return; }
    rows.forEach(([k, x]) => { const r = varsEl.insertRow(); r.insertCell().className = "k"; r.cells[0].textContent = k; r.insertCell().textContent = x; });
  }
  function setStep(n) {
    step = n; fl = flagsFor(n); start();
    capEl.textContent = fl.window ? "BreakoutClone" : "";
    noteEl.textContent = (fl.simLoop ? "【ステップ11のループを足したつもり】" : "") + STEP_NOTE[n];
    if (opts.onStep) opts.onStep(n);
    frame();
  }
  function pos(e) { const r = cv.getBoundingClientRect(); mx = Math.round((e.clientX - r.left) * WIDTH / r.width); my = Math.round((e.clientY - r.top) * HEIGHT / r.height); }
  cv.addEventListener("mousemove", pos);
  cv.addEventListener("mousedown", (e) => { pos(e); mouseDown = true; });
  const up = () => { mouseDown = false; }; addEventListener("mouseup", up);
  cv.addEventListener("touchmove", (e) => { e.preventDefault(); pos(e.touches[0]); }, { passive: false });
  const pb = host.querySelector(".pause");
  pb.addEventListener("click", () => { paused = !paused; pb.textContent = paused ? "再開" : "一時停止"; });
  host.querySelector(".restart").addEventListener("click", () => { start(); });

  let last = 0, acc = 0;
  function loop(t) {
    if (dead) return;
    acc += Math.min(t - last, 100); last = t;
    while (acc >= 1000 / 60) { acc -= 1000 / 60; if (!paused) frame(); }
    raf = requestAnimationFrame(loop);
  }
  setStep(startStep);
  raf = requestAnimationFrame((t) => { last = t; loop(t); });
  return { setStep, destroy() { dead = true; cancelAnimationFrame(raf); removeEventListener("mouseup", up); host.innerHTML = ""; } };
}

/* 「完成形を動かしてみよう」のコーナー */
function mountBreakout(body) {
  body.innerHTML = '<div class="opbtns bk-tabs" role="group" aria-label="どこまで作るか"></div><div class="bk-host" style="margin-top:12px"></div>';
  const tabs = body.querySelector(".bk-tabs");
  const T = [[11, "ex01 バーとボール"], [17, "ex02 ゲームオーバー"], [23, "ex03 ブロック"]];
  let g;
  const mark = (n) => [...tabs.children].forEach((b, i) => b.classList.toggle("on", T[i][0] === n));
  T.forEach(([n, label]) => { const b = el("button", "", label); b.type = "button"; b.addEventListener("click", () => { g.setStep(n); mark(n); }); tabs.appendChild(b); });
  g = makeGame(body.querySelector(".bk-host"), 23); mark(23);
}
