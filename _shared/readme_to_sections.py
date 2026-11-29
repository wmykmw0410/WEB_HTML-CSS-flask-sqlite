"""【注意】README.md は削除済み。このスクリプトは、いまは使わない（残してあるだけ）。
ステップ形式のレッスンの README.md を、章ページ用の文章データ（readme_sections.js）に変換する。
使い方: python3 _shared/readme_to_sections.py 13_BreakoutClone   （13_BreakoutClone/src/readme_sections.js を作る。ルートは python3 _shared/readme_to_sections.py . で readme/ に作る）
README の「# 見出し」ごとに1コーナーになる（「# 目次」は除く）。"""
import html, json, os, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
# 別のページ（html）になっている md の一覧（リンクを、html に向ける）。docs_pages.py のページと、同じ並び
DOC_PAGES = {
    "docs/vscode_basics.md": "docs/src/vscode_basics.html",
    "docs/pixel_art_tool.md": "docs/src/pixel_art_tool.html",
    "docs/python_grammar/README.md": "docs/src/python_grammar.html",
    "docs/python_grammar/01_basic.md": "docs/src/python_grammar_basic.html",
    "docs/python_grammar/02_intermediate.md": "docs/src/python_grammar_intermediate.html",
    "docs/python_grammar/03_advanced.md": "docs/src/python_grammar_advanced.html",
}
ABS_MAP = {(ROOT / k).resolve(): (ROOT / v).resolve() for k, v in DOC_PAGES.items()}

# リンクの直し方: md のあるフォルダ（md_dir）から見た相対リンクを、ページのあるフォルダ（html_dir）から見た相対リンクにする
CFG = {"md_dir": Path("."), "html_dir": Path("src")}

def fix(url):
    if re.match(r"^(#|https?:|mailto:)", url): return url
    path, _, frag = url.partition("#")
    target = (CFG["md_dir"] / path).resolve()
    tail = ("#" + frag) if frag else ""
    if target in ABS_MAP and not frag: target = ABS_MAP[target]
    return os.path.relpath(target, CFG["html_dir"].resolve()) + tail

def inline(t):
    t = html.escape(t, quote=False)
    t = re.sub(r"`([^`]+)`", r"<code>\1</code>", t)
    t = re.sub(r"\*\*([^*]+)\*\*", r"<b>\1</b>", t)
    t = re.sub(r"!\[([^\]]*)\]\(([^)]+)\)", lambda m: f'<img src="{fix(m.group(2))}" alt="{m.group(1)}" style="max-width:100%">', t)
    t = re.sub(r"(?<!\")\[([^\]]+)\]\(([^)]+)\)", lambda m: f'<a href="{fix(m.group(2))}">{m.group(1)}</a>', t)
    return t

def convert(md, by_h1=False):
    lines = md.splitlines()
    lead, sections, cur = "", [], None
    out, i, para, lists = [], 0, [], []   # lists: 開いているリストの字下げ
    subs = []   # by_h1 のとき、いまのコーナーの小見出し（##）の一覧

    def flush_para():
        if para: out.append("<p>" + inline(" ".join(para)) + "</p>"); para.clear()
    def close_lists(to=-1):
        while lists and lists[-1] > to: out.append("</ul>"); lists.pop()
    def finish():
        flush_para(); close_lists()
        body = [x for x in out if not x.startswith("<span data-parent")]
        if cur is not None and body: sections.append({"title": cur, "html": "\n".join(out), "subs": list(subs)})
        out.clear(); subs.clear()

    skipping = False
    while i < len(lines):
        ln = lines[i]
        if skipping and ln.startswith("## "): skipping = False   # 「## 目次」は、つぎの「##」までとばす
        if ln.startswith("```"):
            flush_para(); close_lists()
            lang = ln[3:].strip(); body = []; i += 1
            while not lines[i].startswith("```"): body.append(lines[i]); i += 1
            code = "\n".join(body).strip("\n")
            if cur is None and lang == "text" and not lead: lead = " ".join(b for b in body if b.strip())
            elif not skipping: out.append('<pre class="snippet' + (" lang-python" if lang in ("python", "py") else "") + '">' + html.escape(code, quote=False) + "</pre>")
        elif ln.startswith("# "):
            title = ln[2:].strip()
            if title == "目次": skipping = True
            else:
                skipping = False; finish(); cur = re.sub(r"^\d+\.\s*", "", title)
        elif skipping or ln.strip() == "---" or cur is None: pass
        elif ln.startswith("## "):
            flush_para(); close_lists(); t = ln[3:].strip()
            if t == "目次": skipping = True
            elif re.match(r"^(ステップ|step)\d+[.．]", t, re.I): out.append("<h3>" + inline(t) + "</h3>")
            elif by_h1:  # 章（#）ごとに、1つのコーナーにまとめる。小見出しは、コーナーの中の見出しにする
                out.append("<h3>" + inline(t) + "</h3>"); subs.append(t.replace("`", ""))
            else:  # ステップ以外の「##」は、1つのコーナーにする（README と同じ順番で、デモをはさめるように）
                finish(); cur = t.replace("`", ""); out.append(f'<span data-parent="{html.escape(t)}" hidden></span>')
        elif ln.startswith("### "):
            flush_para(); close_lists(); t3 = ln[4:].strip(); out.append("<h4>" + inline(t3) + "</h4>")
            if by_h1 and not re.match(r"^(ステップ|step)\d+[.．]", t3, re.I): subs.append(t3.replace("`", ""))
        elif ln.strip() in ("<details>", "</details>") or ln.startswith("<summary>"):
            flush_para(); close_lists(); out.append(ln.strip())
        elif ln.startswith("|"):
            flush_para(); close_lists(); rows = []
            while i < len(lines) and lines[i].startswith("|"):
                cells = [x.strip() for x in lines[i].strip().strip("|").split("|")]
                if not all(re.fullmatch(r":?-+:?", x) for x in cells): rows.append(cells)
                i += 1
            i -= 1
            out.append("<table><tr>" + "".join(f"<th>{inline(x)}</th>" for x in rows[0]) + "</tr>" + "".join("<tr>" + "".join(f"<td>{inline(x)}</td>" for x in r) + "</tr>" for r in rows[1:]) + "</table>")
        elif ln.startswith("> "):
            flush_para(); close_lists(); out.append('<div class="callout">' + inline(ln[2:].strip()) + "</div>")
        elif re.match(r"^\s*- ", ln):
            flush_para(); ind = len(ln) - len(ln.lstrip())
            if not lists or ind > lists[-1]: out.append("<ul>"); lists.append(ind)
            else: close_lists(ind)
            item = ln.strip()[2:]; task = re.match(r"^\[( |x)\] (.*)$", item)
            if task: out.append(f'<li class="task"><label><input type="checkbox" data-task="{html.escape(task.group(2), quote=True)}"{" checked" if task.group(1) == "x" else ""}> {inline(task.group(2))}</label></li>')
            else: out.append("<li>" + inline(item) + "</li>")
        elif not ln.strip(): flush_para(); close_lists()
        else: para.append(ln.strip())
        i += 1
    finish()
    return lead, sections

if __name__ == "__main__":
    d = Path(sys.argv[1])
    CFG["md_dir"] = d.resolve(); CFG["html_dir"] = (d / ("readme" if (d / "_shared").is_dir() else "src")).resolve()
    split = d / "src" / "split.txt"   # 中身が h1 なら、章（#）ごとにまとめる
    lead, sections = convert((d / "README.md").read_text(encoding="utf-8"), by_h1=split.exists() and split.read_text().strip() == "h1")
    out = d / ("readme" if (d / "_shared").is_dir() else "src")  # リポジトリのルートだけは readme/ に置く
    out.mkdir(exist_ok=True)
    (out / "readme_sections.js").write_text(
        "/* README.md から自動生成（_shared/readme_to_sections.py）。直接は編集しない */\n"
        f"const README_LEAD = {json.dumps(lead, ensure_ascii=False)};\n"
        f"const README_SECTIONS = {json.dumps(sections, ensure_ascii=False, indent=1)};\n", encoding="utf-8")
    print(len(sections), "sections")
