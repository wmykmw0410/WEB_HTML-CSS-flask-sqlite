"""章のフォルダにある practice*.py / practice*.md から、練習への案内に使うデータ（practices.js）を作る。
使い方: python3 _shared/practice_data.py 02_draw_shapes   （02_draw_shapes/src/practices.js を作る）
取り出すもの: 題名・サンプルのパス・「# ★」の行・「試してみよう」の番号つきの課題"""
import json, re, sys
from pathlib import Path

def parse(path, chapter):
    text = path.read_text(encoding="utf-8")
    n = int(re.search(r"practice(\d+)", path.name).group(1))
    kind = "md" if path.suffix == ".md" else "py"
    if kind == "py":
        doc = re.search(r'"""(.*?)"""', text, re.S).group(1)
        head = [l for l in doc.splitlines() if l.strip()][0]
    else:
        doc = text; head = text.splitlines()[0].lstrip("# ").strip()
    title = re.sub(r"\s*[(（]大きさ.*[)）]\s*$", "", re.sub(r"^練習\d+[:：]\s*", "", head))
    ex = None
    m = re.search(r"(\S+\.py)\s*を見ながら", doc)
    if m: ex = m.group(1)
    else:
        cand = sorted(chapter.rglob(f"ex{n:02d}.py"))
        if cand: ex = str(cand[0].relative_to(chapter))
    stars = [re.sub(r"^#\s*★\s*", "", l.strip()) for l in text.splitlines() if re.match(r"\s*#\s*★", l)]
    tasks = [re.sub(r"^\s*\d+\.\s+", "", l) for l in doc.splitlines() if re.match(r"^\s*\d+\.\s+", l)]
    note = next((l.strip() for l in doc.splitlines() if l.strip().startswith("実行する前に")), "")
    prep = ""
    if kind == "md":
        m2 = re.search(r"## 準備\s+```bash\n(.*?)```", text, re.S)
        if m2: prep = m2.group(1).strip()
    return {"n": n, "kind": kind, "file": str(path.relative_to(chapter)), "ex": ex, "title": title, "stars": stars, "tasks": tasks, "note": note, "prep": prep}

if __name__ == "__main__":
    chapter = Path(sys.argv[1])
    files = sorted(f for f in list(chapter.rglob("practice*.py")) + list(chapter.rglob("practice*.md")) if re.fullmatch(r"practice\d+\.(py|md)", f.name) and "__pycache__" not in f.parts)
    data = {p["n"]: p for p in (parse(f, chapter) for f in files)}
    (chapter / "src").mkdir(exist_ok=True)
    (chapter / "src" / "practices.js").write_text(
        "/* practice*.py / practice*.md から自動生成（_shared/practice_data.py）。直接は編集しない */\n"
        f"const PRACTICES = {json.dumps(data, ensure_ascii=False, indent=1)};\n", encoding="utf-8")
    print(len(data), "practices:", ", ".join(f"{k}:{v['title']}" for k, v in data.items()))
