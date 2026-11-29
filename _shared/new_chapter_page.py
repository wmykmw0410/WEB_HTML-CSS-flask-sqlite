"""章のページ（src/index.html）の、ひな型を作る。README・practice からの自動生成（readme_sections.js・practices.js）も、いっしょに作る。
使い方: python3 _shared/new_chapter_page.py 06_function
章ごとの内容は、src/demos.js に書く（TITLE・DEMOS・AFTER が必要。BEFORE・STEP_DEMOS は、あれば使われる）。"""
import subprocess, sys
from pathlib import Path

# 章ごとに、追加で読み込む共通のスクリプト
# Python のコードの色づけ（highlight.js）は、すべての章で使う
EXTRAS = {
    "14_shooting_game": ["shooting.js"],
    "19_shooting_game_class_ver": ["shooting.js"],
    "17_BreakoutClone_class_ver": ["breakout.js"],
}

TEMPLATE = """<!DOCTYPE html>
<html lang="ja">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{name}（動かして学ぶ）</title>
<link rel="stylesheet" href="../../_shared/chapter.css">
</head>
<body>
<main id="app"></main>
<script src="../../_shared/chapter.js"></script>
<script src="../../_shared/diagrams.js"></script>
<script src="../../_shared/steps.js"></script>
<script src="../../_shared/anim.js"></script>
<script src="../../_shared/interactive.js"></script>
<script src="../../_shared/canvasgame.js"></script>
<script src="../../_shared/highlight.js"></script>
{extras}{practice}<script src="readme_sections.js"></script>
<script src="demos.js"></script>
<script>
renderChapter({{ title: TITLE, lead: README_LEAD, sections: weave(README_SECTIONS, DEMOS, AFTER) }});
{place}{hl}addStepSections(document, (key, n) => (typeof STEP_DEMOS !== "undefined" && STEP_DEMOS[key] ? (host) => STEP_DEMOS[key](host, n) : null));
</script>
</body>
</html>
"""

if __name__ == "__main__":
    chapter = Path(sys.argv[1]).name
    root = Path(__file__).resolve().parent.parent
    d = root / chapter
    src = d / "src"; src.mkdir(exist_ok=True)
    if (d / "README.md").exists(): subprocess.run([sys.executable, str(root / "_shared/readme_to_sections.py"), str(d)], check=True)   # README.md が無い章は、src/readme_sections.js を、直接書く
    has_practice = any(__import__("re").fullmatch(r"practice\d+\.(py|md)", f.name) for f in list(d.rglob("practice*.py")) + list(d.rglob("practice*.md")))
    if has_practice: subprocess.run([sys.executable, str(root / "_shared/practice_data.py"), str(d)], check=True)
    practice = '<script src="../../_shared/practice.js"></script>\n<script src="practices.js"></script>\n' if has_practice else ""
    place = f'placePractices({{ dir: "{chapter}", before: typeof BEFORE !== "undefined" ? BEFORE : {{}} }});\nwirePractice("pygame{chapter[:2]}");\n' if has_practice else ""
    (src / "index.html").write_text(TEMPLATE.format(name=chapter.split("_", 1)[1], practice=practice, place=place, hl="highlightPython();\n", extras="".join(f'<script src="../../_shared/{x}"></script>\n' for x in EXTRAS.get(chapter, []))), encoding="utf-8")
    print("created", src / "index.html")
