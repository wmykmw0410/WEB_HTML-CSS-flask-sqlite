"""00_docs/ の md を、ブラウザで読むページ（<フォルダ>/src/*.html）にする。
【注意】00_docs/ の md は削除済み（退避：bk/00_docs_md/）。各ページの <フォルダ>/src/*sections.js が文章の原本なので、直接編集する。00_docs の目次は、ルートのページ（roadmap/）の「補足資料」に統合した。
        このスクリプトは、md が残っているページだけを作り直す（md を置き直したときのため）。setup/ の一覧ページだけは、このスクリプトの中の SETUP_INDEX から作る。
使い方: python3 _shared/build_docs_pages.py     （00_docs/ の、残っている md。2回、変換して、md どうしのリンクを、ページに向ける）
作るもの（README.md は <フォルダ>/src/index.html、そのほかの md は <フォルダ>/src/<名前>.html）と、その文章データ（readme_sections.js / <名前>_sections.js）。
どちらも md から自動生成する（md がある間は、直接は編集しない）。
web_basic は、図（extras.js）つきなので、_shared/build_chapter_page.py 00_docs/web_basic で作る。api・deploy は、md が無く、各章の src/readme_sections.js が原本。"""
import html, json, re, sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from build_chapter_page import Converter, ROOT   # noqa: E402

D = ROOT / "00_docs"
# (md, 出力するフォルダ（src の親）, ページの名前。index は、README.md の分)
DOCS = [
    ("glossary/README.md", "glossary", "index"),
    ("js_grammar/README.md", "js_grammar", "index"),
    ("github/README.md", "github", "index"),
    ("python_grammar/README.md", "python_grammar", "index"),
    ("python_grammar/01_basic.md", "python_grammar", "01_basic"),
    ("python_grammar/02_intermediate.md", "python_grammar", "02_intermediate"),
    ("python_grammar/03_advanced.md", "python_grammar", "03_advanced"),
    ("setup/frontend.md", "setup", "frontend"),
    ("setup/backend.md", "setup", "backend"),
    ("setup/vscode.md", "setup", "vscode"),
]
# 環境構築の一覧（setup/ には README.md が無いので、ここで作る）
SETUP_INDEX = """# 環境構築

> 資料 ／ [00_docs](../README.md)

フロントエンド編・バックエンド編を始める前に、1回だけ行う準備です。

## 一覧

| ページ | 内容 |
|---|---|
| [frontend](frontend.md) | フロントエンド編の環境構築（ブラウザ・VS Code・Live Server） |
| [backend](backend.md) | バックエンド編の環境構築（Python・仮想環境・ライブラリ） |
| [vscode](vscode.md) | VS Codeのおすすめ拡張機能と使い方 |
| [requirements.txt](requirements.txt) | バックエンド編で使うライブラリの一覧（`pip install -r`で、まとめてインストールする） |
"""

PAGE = """<!DOCTYPE html>
<html lang="ja">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>__TITLE__</title>
<link rel="stylesheet" href="__SHARED__/chapter.css?v=__V__">
</head>
<body>
<main id="app"></main>
<script src="__SHARED__/chapter.js?v=__V__"></script>
<script src="__SHARED__/highlight.js?v=__V__"></script>
<script src="__DATA__"></script>
<script>
renderChapter({ title: README_TITLE, docTitle: README_TITLE, nav: README_NAV, leadHtml: README_LEAD, sections: README_SECTIONS.map((s) => ({ type: "text", ...s })) });
highlightCode();
</script>
</body>
</html>
"""


def page_path(folder, name):
    return D / folder / "src" / ("index.html" if name == "index" else f"{name}.html")


def build_one(md_text, md_dir, folder, name, source_note):
    src = (D / folder / "src").resolve()
    src.mkdir(parents=True, exist_ok=True)
    head, _, _ = md_text.partition("\n## ")
    nav_done, kept = False, []
    for ln in head.splitlines():
        if ln.startswith("# "):
            continue
        if not nav_done and ln.startswith(">"):
            nav_done = True            # 最初の「> 」の行は、ナビ（前後のページ）として、別に出す
            continue
        kept.append(ln)
    _, _, _, lead_secs = Converter(md_dir, src).convert("# T\n\n## 先頭\n" + "\n".join(kept) + "\n")
    lead_html = re.sub(r'^<a class="anchor"[^>]*></a>', "", lead_secs[0]["html"]) if lead_secs else ""
    title, nav, _, sections = Converter(md_dir, src).convert(md_text)
    data = "readme_sections.js" if name == "index" else f"{name}_sections.js"
    (src / data).write_text(
        f"/* {source_note} から自動生成（_shared/build_docs_pages.py）。直接は編集しない */\n"
        f"const README_TITLE = {json.dumps(title, ensure_ascii=False)};\n"
        f"const README_NAV = {json.dumps(nav, ensure_ascii=False)};\n"
        f"const README_LEAD = {json.dumps(lead_html, ensure_ascii=False)};\n"
        f"const README_SECTIONS = {json.dumps(sections, ensure_ascii=False, indent=1)};\n", encoding="utf-8")
    depth = len(src.relative_to(ROOT).parts)
    shared = "/".join([".."] * depth) + "/_shared"
    v = int(max((Path(__file__).parent / f).stat().st_mtime for f in ("chapter.css", "chapter.js", "highlight.js")))
    page_path(folder, name).write_text(PAGE.replace("__TITLE__", html.escape(title)).replace("__SHARED__", shared).replace("__V__", str(v)).replace("__DATA__", data), encoding="utf-8")
    return len(sections)


def main():
    items = [(D / md, folder, name) for md, folder, name in DOCS]
    # md → ページ の対応（md どうしのリンクを、ページに向けるため）
    Converter.page_map = {md.resolve(): page_path(folder, name).resolve() for md, folder, name in items}
    Converter.page_map[(D / "setup/requirements.txt").resolve()] = (D / "setup/requirements.txt").resolve()
    setup_md = D / "setup" / "README.md"   # 実在しない（一覧のページだけを作る）
    Converter.page_map[setup_md.resolve()] = page_path("setup", "index").resolve()
    Converter.page_map[(D / "README.md").resolve()] = (ROOT / "roadmap" / "index.html").resolve()   # 00_docs の目次は、ルートのページ（roadmap/）に統合した
    for round_ in (1, 2):   # 1回目は、ページが無いフォルダへのリンクが、まだ向かない。2回目で、すべて向ける
        for md, folder, name in items:
            if not md.exists():
                continue   # md が無いページは、いまのページ（*sections.js）を、そのまま使う
            n = build_one(md.read_text(encoding="utf-8"), md.parent, folder, name, f"00_docs/{md.relative_to(D)}")
            if round_ == 2:
                print(f"00_docs/{md.relative_to(D)}: {n} sections → {page_path(folder, name).relative_to(ROOT)}")
        n = build_one(SETUP_INDEX, D / "setup", "setup", "index", "_shared/build_docs_pages.py の SETUP_INDEX")
        if round_ == 2:
            print(f"setup 一覧: {n} sections → {page_path('setup', 'index').relative_to(ROOT)}")


if __name__ == "__main__":
    main()
