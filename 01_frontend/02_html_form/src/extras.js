/* 02_html_form：セマンティックタグを色分けして見る */
(function () {
  const { put, playground } = WB;
  const body = `<header><strong>サイト名</strong> <nav>ホーム ／ 記事一覧</nav></header>
    <main><article><h1>記事タイトル</h1><section><h2>節の見出し</h2><p>本文です。</p></section></article></main>
    <footer>© 2026 サイト名</footer>`;
  const colors = { header: "#ffd8a8", nav: "#ffc9c9", main: "#d0ebff", article: "#b2f2bb", section: "#e5dbff", footer: "#dee2e6" };
  put(1, playground({
    title: "🎛️ 動かして確かめる：タグごとの範囲を、色で見る",
    controls: [{ id: "mode", label: "表示", type: "select", options: ["ふつうの見た目", "タグの範囲を色で見る"], value: "ふつうの見た目" }],
    render: (v) => {
      const css = v.mode === "ふつうの見た目" ? "" : Object.entries(colors).map(([t, c]) => `${t}{display:block;background:${c};outline:2px solid #868e96;margin:4px;padding:4px}${t}::before{content:"<${t}>";font:11px monospace;color:#495057;display:block}`).join("");
      return {
        html: `<div style="font-family:sans-serif;font-size:14px"><style>${css}</style>${body}</div>`,
        code: `<header> … <nav> … </nav> </header>\n<main>\n  <article>\n    <h1>…</h1>\n    <section> … </section>\n  </article>\n</main>\n<footer> … </footer>`
      };
    }
  }), "top");
})();
