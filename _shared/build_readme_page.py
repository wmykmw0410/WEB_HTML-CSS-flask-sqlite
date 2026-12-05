"""ルートのページ（readme/index.html）を作る。進捗のチェック・次回メモも付く。
【注意】ルートの README.md は削除済み（退避：bk/02_backend_readmes/README_root.md）。readme/readme_sections.js が文章の原本なので、直接編集する。
        ルートに README.md を置いたときだけ、そこから readme_sections.js を作り直す（置いてなければ、いまの readme_sections.js を使う）。
作るもの: readme/progress.js（各章のフォルダから）・readme/index.html（・README.md があるときは、readme/readme_sections.js も）
使い方: python3 _shared/build_readme_page.py
章・サンプル・問題のフォルダを増やしたときに、実行する（進捗のチェック項目が、作り直される）。"""
import html, json, re, sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from build_chapter_page import Converter, ROOT   # noqa: E402
import progress_data   # noqa: E402

OUT = ROOT / "readme"

PAGE = """<!DOCTYPE html>
<html lang="ja">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>__TITLE__</title>
<link rel="stylesheet" href="../_shared/chapter.css?v=__V__">
</head>
<body>
<main id="app"></main>
<script src="../_shared/chapter.js?v=__V__"></script>
<script src="../_shared/highlight.js?v=__V__"></script>
<script src="readme_sections.js"></script>
<script src="progress.js"></script>
<script>
renderChapter({ title: README_TITLE, docTitle: README_TITLE, leadHtml: README_LEAD, sections: README_SECTIONS.map((s) => ({ type: "text", title: s.title, html: s.html })) });
highlightCode();
/* 進捗のツリー（章 → サンプル・確認問題・演習 → 各ファイル）。データは progress.js（_shared/progress_data.py が、フォルダから自動生成）。
   - 子を全部チェックすると、親もチェックされる。親をチェックすると、子が全部チェックされる。
   - チェックと、開いている・閉じているは、このブラウザに残す。 */
const LS = "web_root_v1/";
const lsGet = (k) => { try { return localStorage.getItem(LS + k); } catch (e) { return null; } };
const lsSet = (k, v) => { try { localStorage.setItem(LS + k, v); } catch (e) { /* 保存できない場合は、そのまま */ } };
function buildTree() {
  const sec = [...document.querySelectorAll(".q")].find((q) => q.querySelector("h2").textContent.includes("進捗")), doc = sec.querySelector(".doc");
  doc.innerHTML = "";
  const bar = el("div", "ptbar");
  const mkBtn = (t, fn) => { const b = el("button", "sub", t); b.type = "button"; b.addEventListener("click", fn); bar.appendChild(b); };
  doc.appendChild(bar);
  const nodes = [];   // { box, kids, parent, key }
  const mkNode = (key, parent) => { const box = document.createElement("input"); box.type = "checkbox"; const n = { box, kids: [], parent, key }; if (parent) parent.kids.push(n); nodes.push(n); if (lsGet(key) === "1") box.checked = true; return n; };
  PROGRESS.forEach((grp) => {
    doc.appendChild(el("h4", "", grp.name));
    grp.chapters.forEach((c) => {
      const chNode = mkNode(c.dir, null);
      const det = el("details", "ptch"), sum = el("summary"), cnt = el("span", "ptcnt", ""); chNode.cnt = cnt;
      sum.appendChild(chNode.box); const t = c.page ? Object.assign(el("a", "", c.id), { href: "../" + c.dir + "/src/index.html" }) : el("span", "", c.id);
      sum.appendChild(t); sum.appendChild(document.createTextNode(" — " + c.title + " ")); sum.appendChild(cnt); det.appendChild(sum);
      det.open = lsGet("open/" + c.dir) === "1"; det.addEventListener("toggle", () => lsSet("open/" + c.dir, det.open ? "1" : "0")); det.dataset.id = c.id;
      c.groups.forEach((g) => {
        const gNode = mkNode(c.dir + "/" + g.kind, chNode), gd = el("details", "ptg"), gs = el("summary"), gc = el("span", "ptcnt", ""); gNode.cnt = gc;
        gs.appendChild(gNode.box); gs.appendChild(document.createTextNode(g.label + " ")); gs.appendChild(gc); gd.appendChild(gs);
        gd.open = lsGet("open/" + c.dir + "/" + g.kind) !== "0"; gd.addEventListener("toggle", () => lsSet("open/" + c.dir + "/" + g.kind, gd.open ? "1" : "0"));
        const ul = el("ul", "ptitems");
        g.items.forEach((it) => { const n = mkNode(c.dir + "/" + g.kind + "/" + it.name, gNode), li = el("li"), lab = el("label");
          lab.appendChild(n.box); const a = el("a", "", it.name); a.href = "../" + c.dir + "/" + it.path; lab.appendChild(a); li.appendChild(lab); ul.appendChild(li); });
        gd.appendChild(ul); det.appendChild(gd);
      });
      doc.appendChild(det);
    });
  });
  const refresh = () => {
    const leavesOf = (n) => (n.kids.length ? n.kids.flatMap(leavesOf) : [n]);
    nodes.slice().reverse().forEach((n) => { if (!n.kids.length) return; const L = leavesOf(n), d = L.filter((k) => k.box.checked).length; n.box.checked = d === L.length; n.box.indeterminate = d > 0 && d < L.length; n.cnt.textContent = `${d} / ${L.length}`; });
    nodes.forEach((n) => { if (!n.kids.length && n.cnt) n.cnt.textContent = ""; });
  };
  const setAll = (n, v) => { n.box.checked = v; n.box.indeterminate = false; lsSet(n.key, v ? "1" : "0"); n.kids.forEach((k) => setAll(k, v)); };
  nodes.forEach((n) => {
    n.box.addEventListener("click", (e) => e.stopPropagation());   // サマリーの開閉を、させない
    n.box.addEventListener("change", () => { setAll(n, n.box.checked); let p = n.parent; while (p) { lsSet(p.key, p.kids.every((k) => k.box.checked) ? "1" : "0"); p = p.parent; } refresh(); });
  });
  // 保存された親のチェックは使わず、ファイルのチェックから決める（中身の無い章は、そのまま）
  nodes.filter((n) => n.kids.length).forEach((n) => { n.box.checked = false; });
  mkBtn("すべて開く", () => doc.querySelectorAll("details").forEach((d) => { d.open = true; }));
  mkBtn("すべて閉じる", () => doc.querySelectorAll("details").forEach((d) => { d.open = false; }));
  mkBtn("章だけ見る", () => doc.querySelectorAll("details.ptch").forEach((d) => { d.open = false; }));
  refresh();
}
buildTree();

/* 冒頭の、自由記入欄（次回やること・メモ）。入力すると、このブラウザに自動で保存する */
(function () {
  const box = el("section", "notes"); box.appendChild(el("h3", "", "✏️ 次回・メモ（自由に書けます）"));
  const status = el("span", "notestatus", "");
  [["next", "次回やること", "例: 05_js_basics の確認問題から"], ["memo", "メモ", "つまずいたところ、わかったことなど"]].forEach(([id, label, ph]) => {
    const wrap = el("label", "noteitem"); wrap.appendChild(el("span", "", label));
    const ta = document.createElement("textarea"); ta.rows = 3; ta.placeholder = ph; ta.value = lsGet("note_" + id) || "";
    const fit = () => { ta.style.height = "auto"; ta.style.height = Math.max(70, ta.scrollHeight + 4) + "px"; };
    ta.addEventListener("input", () => { lsSet("note_" + id, ta.value); fit(); status.textContent = "保存しました"; });
    wrap.appendChild(ta); box.appendChild(wrap); setTimeout(fit, 0);
  });
  box.appendChild(status);
  document.getElementById("app").insertBefore(box, document.querySelector(".q"));
})();
</script>
</body>
</html>
"""


def main():
    readme = ROOT / "README.md"
    OUT.mkdir(exist_ok=True)
    if readme.exists():
        md = readme.read_text(encoding="utf-8")
        # 最初の「## 」より前の文章が、導入文。「次回:／メモ:」のコードブロックは、ページの記入欄に置き換わるので除く
        head, _, _ = md.partition("\n## ")
        head = re.sub(r"```[^\n]*\n次回:.*?```\n?", "", head, flags=re.S)
        kept = [ln for ln in head.splitlines() if not ln.startswith("# ") and "readme/index.html" not in ln]   # 「ブラウザで見る」の案内は、このページ自身なので除く
        _, _, _, lead_secs = Converter(ROOT, OUT).convert("# T\n\n## 先頭\n" + "\n".join(kept) + "\n")
        lead_html = re.sub(r'^<a class="anchor"[^>]*></a>', "", lead_secs[0]["html"]) if lead_secs else ""
        title, _, _, sections = Converter(ROOT, OUT).convert(md)
        (OUT / "readme_sections.js").write_text(
            "/* ルートの README.md から自動生成（_shared/build_readme_page.py）。直接は編集しない */\n"
            f"const README_TITLE = {json.dumps(title, ensure_ascii=False)};\n"
            f"const README_LEAD = {json.dumps(lead_html, ensure_ascii=False)};\n"
            f"const README_SECTIONS = {json.dumps(sections, ensure_ascii=False, indent=1)};\n", encoding="utf-8")
        n = len(sections)
    else:
        text = (OUT / "readme_sections.js").read_text(encoding="utf-8")   # README.md が無い：いまの readme_sections.js が原本
        title = json.loads(re.search(r"const README_TITLE = (\".*?\");", text).group(1))
        n = text.count('"title":')
    v = int(max((Path(__file__).parent / f).stat().st_mtime for f in ("chapter.css", "chapter.js", "highlight.js")))
    (OUT / "index.html").write_text(PAGE.replace("__TITLE__", html.escape(title)).replace("__V__", str(v)), encoding="utf-8")
    progress_data.main()
    print(f"readme/: {n} sections →", (OUT / "index.html").relative_to(ROOT))


if __name__ == "__main__":
    main()
