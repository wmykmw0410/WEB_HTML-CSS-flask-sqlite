/* GitHubの章：図・アニメーションを、各節に足す（README から作ったページに、あとから差し込む）。ライブラリは使わない */
(function () {
  const { $, h, sleep, put, secOf, makeFlow } = WB;

  /* ---------- 1節：GitとGitHub ---------- */
  put(1, h(`<div class="wb"><div class="wb-title">🧭 図で見る：GitとGitHubの役割</div>
    <div class="gh-cmp">
      <div class="wb-card blue"><div class="wb-big">💻</div><b>Git</b><div class="wb-sub">ツール（自分のパソコンの中）</div><div>変更履歴を<b>記録</b>する</div></div>
      <div class="arrow">push →<br>← pull / clone</div>
      <div class="wb-card green"><div class="wb-big">☁️</div><b>GitHub</b><div class="wb-sub">サービス（インターネット上）</div><div>リポジトリを<b>保管・共有</b>する</div></div>
    </div></div>`), "beforeTable");

  /* ---------- 2節：コマンドごとの、ファイルの流れ ---------- */
  put(2, makeFlow(h("<div></div>"), {
    title: "🎬 動かして確かめる：変更が、GitHubに届くまで",
    nodes: [{ id: "w", emoji: "📝", name: "作業フォルダ", sub: "ふだん編集する場所" }, { id: "s", emoji: "🧺", name: "ステージング", sub: "次のコミットの準備" }, { id: "r", emoji: "🗃️", name: "手元のリポジトリ", sub: "コミット履歴" }, { id: "g", emoji: "☁️", name: "GitHub", sub: "リモート" }],
    steps: [
      { text: "ファイルを<b>編集</b>する。まだ、Gitは何も記録していない", run: async (f) => { f.mark("w"); f.say("w", "index.html を編集"); await sleep(900); } },
      { text: "<code>git add</code>：コミットに含めるファイルを、<b>ステージングに載せる</b>", run: async (f) => { f.mark("w"); await f.send("w", "s", "📄", "git add", { ms: 900 }); f.mark("s"); } },
      { text: "<code>git commit</code>：ステージングの内容を、<b>1つの記録（コミット）として確定</b>する", run: async (f) => { f.mark("s"); await f.send("s", "r", "📸", "git commit", { ms: 900 }); f.mark("r"); f.say("r", "コミットが増えた"); } },
      { text: "<code>git push</code>：手元のコミットを、<b>GitHubに送る</b>", run: async (f) => { f.mark("r"); await f.send("r", "g", "⬆️", "git push", { ms: 1000 }); f.mark("g"); f.say("g", "GitHubにも反映"); } },
      { text: "<code>git pull</code>：GitHubにある新しいコミットを、<b>手元に取り込む</b>（別のパソコンや他の人の変更）", run: async (f) => { f.mark("g"); await f.send("g", "r", "⬇️", "git pull", { ms: 1000 }); f.mark("r"); await f.send("r", "w", "📄", "作業フォルダに反映", { ms: 900 }); f.mark("w"); } }
    ]
  }), "end");

  /* ---------- 4節・7節：文字の図を、図に置き換える ---------- */
  const box = (emoji, name, sub) => `<div class="gh-node"><div class="wb-emoji">${emoji}</div><div class="wb-name">${name}</div><div class="wb-sub">${sub}</div></div>`;
  const arrow = (cmd, note) => `<div class="gh-arrow"><code>${cmd}</code><i></i><small>${note}</small></div>`;
  function replacePre(n, keyword, title, inner) {
    const sec = secOf(n), pre = sec && [...sec.querySelectorAll(".doc pre")].find((p) => p.textContent.includes(keyword));
    if (!pre) { console.warn("置き換える図が見つからない", n, keyword); return; }
    pre.replaceWith(h(`<div class="wb"><div class="wb-title">${title}</div><div class="gh-flow">${inner}</div></div>`));
  }
  replacePre(4, "ステージング", "🧭 図で見る：ファイルの3つの状態",
    box("📝", "作業ディレクトリ", "ふだん編集する場所") + arrow("git add", "選んで載せる") + box("🧺", "ステージング", "次のコミットの準備") + arrow("git commit", "記録する") + box("🗃️", "リポジトリ", "確定した変更履歴"));
  replacePre(7, "origin)", "🧭 図で見る：手元の変更が、GitHubに届くまで",
    box("📝", "作業ディレクトリ", "") + arrow("git add", "載せる") + box("🧺", "ステージング", "") + arrow("git commit", "記録する") + box("🗃️", "手元のリポジトリ", "") + arrow("git push", "送る") + box("☁️", "GitHub", "リモート（origin）"));

  /* ---------- 9節：clone ---------- */
  put(9, makeFlow(h("<div></div>"), {
    title: "🎬 動かして確かめる：git clone は、丸ごとコピー",
    nodes: [{ id: "g", emoji: "☁️", name: "GitHub", sub: "リポジトリ" }, { id: "l", emoji: "💻", name: "あなたのパソコン", sub: "" }],
    steps: [
      { text: "<code>git clone &lt;URL&gt;</code> を実行する", run: async (f) => { f.mark("l"); f.say("l", "git clone …"); await sleep(900); } },
      { text: "ファイルと<b>変更履歴のすべて</b>が、手元にコピーされる。<code>remote</code>（<code>origin</code>）も、自動で設定される", run: async (f) => { await f.send("g", "l", "📦", "ファイル＋履歴", { ms: 1200 }); f.mark("l"); f.say("l", "✅ 手元にリポジトリができた"); } }
    ]
  }), "end");

  /* ---------- 10節：ブランチ（コミットの図） ---------- */
  (function () {
    const caps = [
      "<code>main</code>に、コミットが2つある",
      "<code>git switch -c feature/add-search</code>：2つ目のコミットから、<b>分かれた道（ブランチ）</b>を作る。<code>main</code>は、そのまま",
      "ブランチの上で、コミットする。<b><code>main</code>には、影響しない</b>",
      "もう1つ、コミットする",
      "<code>git push -u origin feature/add-search</code>：ブランチを、GitHubに送る",
      "GitHubで、<b>Pull Request</b>を作る：「この変更を、<code>main</code>に取り込んでほしい」",
      "<b>マージ</b>：ブランチの変更が、<code>main</code>に取り込まれる。手元では、<code>git switch main</code> と <code>git pull</code>"
    ];
    const root = h(`<div class="wb"><div class="wb-title">🎬 動かして確かめる：ブランチを作って、mainに取り込む</div>
      <svg class="gh-graph" viewBox="0 0 640 190" role="img" aria-label="ブランチとマージの図">
        <line data-s="0" x1="60" y1="140" x2="560" y2="140" stroke="#339af0" stroke-width="4"/>
        <text data-s="0" x="14" y="175" class="lbl">main</text>
        <circle data-s="0" class="cm" cx="80" cy="140" r="10" fill="#339af0"/><circle data-s="0" class="cm" cx="180" cy="140" r="10" fill="#339af0"/>
        <path data-s="1" d="M180 140 C 220 140, 220 60, 270 60 L 440 60" fill="none" stroke="#51cf66" stroke-width="4"/>
        <text data-s="1" x="270" y="36" class="lbl">feature/add-search</text>
        <circle data-s="2" class="cm" cx="280" cy="60" r="10" fill="#51cf66"/>
        <circle data-s="3" class="cm" cx="380" cy="60" r="10" fill="#51cf66"/>
        <text data-s="4" x="372" y="96" class="lbl">☁️ push済み</text>
        <rect data-s="5" x="262" y="44" width="136" height="32" rx="16" fill="none" stroke="#f08c00" stroke-width="2" stroke-dasharray="5 4"/>
        <text data-s="5" x="262" y="108" class="lbl" style="fill:#f08c00">🔀 Pull Request</text>
        <path data-s="6" d="M440 60 C 480 60, 470 140, 500 140" fill="none" stroke="#51cf66" stroke-width="4"/>
        <circle data-s="6" class="cm" cx="500" cy="140" r="10" fill="#7048e8"/>
        <text data-s="6" x="468" y="172" class="lbl">マージ</text>
      </svg>
      <div class="wb-caption"></div>
      <div class="wb-ctl"><button class="wb-back">◁ 戻る</button><button class="main wb-fwd">次へ ▷</button><button class="wb-reset">↺ 最初から</button><span class="wb-step"></span></div></div>`);
    put(10, root, "afterPre:0");
    let i = -1;
    const render = () => {
      root.querySelectorAll("[data-s]").forEach((e) => e.classList.toggle("on", +e.dataset.s <= i));
      $(".wb-caption", root).innerHTML = i < 0 ? "▶ 次へ を押すと、1つずつ進みます" : caps[i];
      $(".wb-step", root).textContent = i >= 0 ? `${i + 1} / ${caps.length}` : "";
    };
    const go = (d) => { i = Math.max(-1, Math.min(caps.length - 1, i + d)); render(); };
    $(".wb-fwd", root).onclick = () => go(1); $(".wb-back", root).onclick = () => go(-1); $(".wb-reset", root).onclick = () => { i = -1; render(); };
    render();
  })();

  /* ---------- 11節：Pull Requestの流れ ---------- */
  put(11, makeFlow(h("<div></div>"), {
    title: "🎬 動かして確かめる：Pull Requestの流れ",
    nodes: [{ id: "l", emoji: "💻", name: "手元のパソコン", sub: "feature ブランチ" }, { id: "b", emoji: "☁️", name: "GitHub", sub: "feature ブランチ" }, { id: "r", emoji: "👀", name: "レビュー", sub: "差分を確認" }, { id: "m", emoji: "✅", name: "GitHub の main", sub: "取り込み先" }],
    steps: [
      { text: "<code>git push -u origin feature/add-search</code>：ブランチを、GitHubに送る", run: async (f) => { f.mark("l"); await f.send("l", "b", "⬆️", "git push", { ms: 1000 }); f.mark("b"); } },
      { text: "GitHubで、<b>Pull Request</b>を作る。タイトルと説明（何を・なぜ変えたか）を書く", run: async (f) => { f.mark("b"); await f.send("b", "r", "📝", "Pull Request", { ms: 1000 }); f.mark("r"); } },
      { text: "差分（Files changed）を<b>確認</b>する。問題があれば、手元で直して、もう一度 push する（PRに、自動で反映される）", run: async (f) => { f.mark("r"); f.say("r", "差分を確認 👍"); await sleep(1200); } },
      { text: "<b>Merge pull request</b>：変更が、<code>main</code>に取り込まれる", run: async (f) => { f.mark("r"); await f.send("r", "m", "🔀", "マージ", { ms: 1000 }); f.mark("m"); f.say("m", "main が更新された"); } },
      { text: "手元でも、<code>git switch main</code> と <code>git pull</code> で、<code>main</code>を最新にする", run: async (f) => { f.mark("m"); await f.send("m", "l", "⬇️", "git pull", { ms: 1400 }); f.mark("l"); f.say("l", "✅ 手元の main も最新"); } }
    ]
  }), "end");
})();
