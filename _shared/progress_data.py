"""各章のフォルダから、サンプル（example）・確認問題（question）・演習（challenge）の一覧を調べて、roadmap/progress.js を作る。
roadmap/index.html の「進捗」のツリー（チェックボックス）に使う。
使い方: python3 _shared/progress_data.py   （roadmap/ 全体を作り直すときは、python3 _shared/build_roadmap_page.py）"""
import json, re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
HIDDEN = {"templates", "__pycache__", "instance", "answer", "src"}
ENTRY_FILES = ["index.html", "app.py", "solution.py", "query.sql", "wsgi.py", "challenge.py", "challenge.sql"]


def chapter_dirs(parent, pattern):
    """番号つきの章（00_ で始まる、自分用のフォルダは除く）"""
    return sorted(p for p in (ROOT / parent).glob(pattern) if p.is_dir() and not p.name.startswith("00_"))


# 並びは、roadmap/ のページの「進捗」と同じ（完成例を先に、自分用のフォルダは最後に）
SECTIONS = [
    ("準備・資料", [ROOT / "00_docs/web_basic"]),
    ("フロントエンド編", chapter_dirs("01_frontend", "[01][0-9]_*") + [ROOT / "01_frontend/00_my_homepage"]),
    # api・deploy は、00_docs/ に移動した（バックエンド編の続きとして、ここに並べる）
    ("バックエンド編", [ROOT / "02_backend/08_sample_site"] + chapter_dirs("02_backend", "0[1-7]_*") + [ROOT / "00_docs/api", ROOT / "00_docs/deploy", ROOT / "02_backend/00_my_app"]),
    ("データ分析編", chapter_dirs("03_data_analysis", "0[1-7]_*")),
]


def title_of(d):
    """章の題名。README.md の最初の「# 」、無ければ src/readme_sections.js の README_TITLE。先頭の番号や「名前：」は除く"""
    t = ""
    readme = d / "README.md"
    if readme.exists():
        m = re.search(r"^# (.+)$", readme.read_text(encoding="utf-8"), re.M)
        t = m.group(1) if m else ""
    if not t and (d / "src/readme_sections.js").exists():
        m = re.search(r"const README_TITLE = (\".*?\");", (d / "src/readme_sections.js").read_text(encoding="utf-8"))
        t = json.loads(m.group(1)) if m else ""
    t = re.sub(r"^[\w]+：", "", t)          # 「08_sample_site：…」の、名前の部分
    return re.sub(r"^\d+\s+", "", t).strip() or d.name   # 「13 オリジナルHP…」の、番号の部分


def entry(p):
    """ファイルならそのファイル、フォルダなら、開くべきファイル（index.html・app.py など）を、章のフォルダからの相対パスで返す"""
    if p.is_file():
        return p
    for name in ENTRY_FILES:
        if (p / name).exists():
            return p / name
    tpl = sorted((p / "templates").glob("*.html")) if (p / "templates").is_dir() else []
    if tpl:
        return tpl[0]
    files = sorted(f for f in p.iterdir() if f.is_file() and not f.name.startswith("."))
    return files[0] if files else p


def items_of(base, d):
    if not base.is_dir():
        return []
    out = []
    for p in sorted(base.iterdir()):
        if p.name.startswith(".") or p.name in HIDDEN:
            continue
        if p.is_file() and p.suffix not in {".py", ".sql", ".html", ".js", ".md"}:
            continue
        out.append({"name": p.stem if p.is_file() else p.name, "path": str(entry(p).relative_to(d))})
    return out


def groups_of(d):
    groups = []
    ex = items_of(d / "example", d)
    if ex:
        groups.append({"kind": "example", "label": "サンプル（example）", "items": ex})
    if (d / "sample").is_dir():
        groups.append({"kind": "sample", "label": "完成例（sample）", "items": [{"name": "sample", "path": str(entry(d / "sample").relative_to(d))}]})
    q = items_of(d / "question", d)
    if q:
        groups.append({"kind": "question", "label": "確認問題（question）", "items": q})
    if (d / "challenge").is_dir():
        groups.append({"kind": "challenge", "label": "演習（challenge）", "items": [{"name": "challenge", "path": str(entry(d / "challenge").relative_to(d))}]})
    if not groups and (d / "src/index.html").exists():   # サンプルも問題も無い章は、「読んだ」をチェックできるようにする
        groups.append({"kind": "read", "label": "読む", "items": [{"name": "ページ", "path": "src/index.html"}]})
    return groups


def main():
    data = []
    for name, dirs in SECTIONS:
        chapters = [{"id": d.name, "dir": str(d.relative_to(ROOT)), "title": title_of(d), "page": (d / "src/index.html").exists(), "groups": groups_of(d)} for d in dirs if d.is_dir()]
        data.append({"name": name, "chapters": chapters})
    (ROOT / "roadmap/progress.js").write_text("/* 各章のフォルダから自動生成（_shared/progress_data.py）。直接は編集しない */\nconst PROGRESS = " + json.dumps(data, ensure_ascii=False, indent=1) + ";\n", encoding="utf-8")
    n = sum(len(g["items"]) for s in data for c in s["chapters"] for g in c["groups"])
    print("roadmap/progress.js:", sum(len(s["chapters"]) for s in data), "章,", n, "項目")


if __name__ == "__main__":
    main()
