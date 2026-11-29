"""【注意】docs の md は削除済み。このスクリプトは、いまは使わない（残してあるだけ）。
docs/ の md（VSCode の使い方・ドット絵エディタ・Python 文法リファレンス）を、ブラウザ用のページ（docs/src/*.html）にする。
使い方: python3 _shared/docs_pages.py
docs/src/ に、各ページの html と、文章データ（*_sections.js）、一覧のページ（index.html）を作る。"""
import json, sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import readme_to_sections as r2s

ROOT = r2s.ROOT
OUT = ROOT / "docs" / "src"

# (md, ページの名前, 題名, 説明)
DOCS = [
    ("docs/vscode_basics.md", "vscode_basics", "VSCode の使い方", "このカリキュラムで使う VSCode（Visual Studio Code）の基本操作をまとめたリファレンス。"),
    ("docs/pixel_art_tool.md", "pixel_art_tool", "ドット絵エディタ（Pixnote Editor Lite）", "ブラウザだけで使えるドット絵エディタの紹介。"),
    ("docs/python_grammar/README.md", "python_grammar", "Python 文法リファレンス", "基礎・中級・発展の3段階に分けた、Python の文法リファレンス。分からない文法が出てきたときに、辞書のように使う。"),
    ("docs/python_grammar/01_basic.md", "python_grammar_basic", "Python 文法（基礎）", "変数・型・演算子・文字列・制御構文・リスト・タプル・集合・辞書。"),
    ("docs/python_grammar/02_intermediate.md", "python_grammar_intermediate", "Python 文法（中級）", "関数・組み込み関数・クラス・継承・例外処理・モジュール。"),
    ("docs/python_grammar/03_advanced.md", "python_grammar_advanced", "Python 文法（発展）", "ファイルの読み書き・JSON・lambda・zip()・標準ライブラリ・venv。"),
]

# 章（#）ごとに、1つのコーナーにまとめるもの（小見出しが多い資料）
BY_H1 = {"vscode_basics"}

PAGE = """<!DOCTYPE html>
<html lang="ja">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<link rel="stylesheet" href="../../_shared/chapter.css">
</head>
<body>
<main id="app"></main>
<script src="../../_shared/chapter.js"></script>
<script src="../../_shared/highlight.js"></script>
<script src="{name}_sections.js"></script>
<script>
renderChapter({{ title: {title_js}, lead: {lead_js}, sections: README_SECTIONS.map((s) => ({{ type: "text", title: s.title, html: s.html }})) }});
highlightPython();
</script>
</body>
</html>
"""

def main():
    OUT.mkdir(exist_ok=True)
    for md, name, title, lead in DOCS:
        path = ROOT / md
        r2s.CFG["md_dir"] = path.parent.resolve(); r2s.CFG["html_dir"] = OUT.resolve()
        _, sections = r2s.convert(path.read_text(encoding="utf-8"), by_h1=name in BY_H1)
        (OUT / f"{name}_sections.js").write_text(
            f"/* {md} から自動生成（_shared/docs_pages.py）。直接は編集しない */\nconst README_SECTIONS = {json.dumps(sections, ensure_ascii=False, indent=1)};\n", encoding="utf-8")
        (OUT / f"{name}.html").write_text(PAGE.format(title=title, name=name, title_js=json.dumps(title, ensure_ascii=False), lead_js=json.dumps(lead, ensure_ascii=False)), encoding="utf-8")
        print(name, len(sections), "sections")
    # 一覧のページ
    items = [{"href": f"{name}.html", "title": title, "lead": lead} for _, name, title, lead in DOCS]
    (OUT / "index.html").write_text(PAGE.replace('<script src="{name}_sections.js"></script>\n', "").format(title="資料（docs）", name="", title_js=json.dumps("資料（docs）", ensure_ascii=False), lead_js=json.dumps("カリキュラムの補足資料です。必要になったときに、開いて読みます。", ensure_ascii=False)).replace(
        'sections: README_SECTIONS.map((s) => ({ type: "text", title: s.title, html: s.html }))',
        'sections: [{ type: "text", title: "資料の一覧", html: ' + json.dumps("<ul>" + "".join(f'<li><a href="{i["href"]}"><b>{i["title"]}</b></a>　{i["lead"]}</li>' for i in items) + "</ul>", ensure_ascii=False) + ' }]'), encoding="utf-8")
    print("index.html")

main()
