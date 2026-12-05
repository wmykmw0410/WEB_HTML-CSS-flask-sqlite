"""【注意】01_frontend と 02_backend の各章の README.md は、削除済み。各章の src/readme_sections.js が原本なので、直接編集する（ルートの README.md と、00_docs/ の md も削除済み。ルートのページは roadmap/roadmap_sections.js、00_docs のページは各 src/*sections.js が原本）。このスクリプトは、README.md がある章にだけ使える（残してあるだけ）。
削除した 02_backend の README.md（各章と、02_backend/ 自身）は、bk/02_backend_readmes/ に退避してある（ローカルだけ。Git の対象外）。
注意：README の、字下げした（リストの中の）コードブロックは、変換できない。
フロントエンド編の章の README.md を、ブラウザで読むページ（src/index.html）にする。
使い方: python3 _shared/build_chapter_page.py 01_frontend/01_html_basics     （章のフォルダ。複数並べてもよい）
        python3 _shared/build_chapter_page.py all                           （01_frontend の、README.md がある章を、すべて）
作るもの: <章>/src/index.html と <章>/src/readme_sections.js。どちらも README.md から自動生成する。直接は編集しない。
README の「## 見出し」ごとに、1つの節になる（「## 目次」は、ページに目次があるので除く）。
「## 0. ○○」のように番号がある見出しは、番号もそのまま表示する。
他の章へのリンクは、その章のページ（src/index.html）が作ってあれば、そのページに向ける。
"""
import html, json, os, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
FRONTEND = ROOT / "01_frontend"

PAGE = """<!DOCTYPE html>
<html lang="ja">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<link rel="stylesheet" href="{shared}/chapter.css?v={v}">
{extra_css}</head>
<body>
<main id="app"></main>
<script src="{shared}/chapter.js?v={v}"></script>
<script src="{shared}/highlight.js?v={v}"></script>
<script src="readme_sections.js"></script>
<script>
renderChapter({{ title: README_TITLE, docTitle: README_TITLE, nav: README_NAV, leadHtml: README_LEAD, sections: README_SECTIONS.map((s) => ({{ type: "text", ...s }})) }});
highlightCode();
</script>
{extra_js}</body>
</html>
"""

CJK = re.compile(r"[　-ヿ㐀-鿿＀-￯]")


def slug(text):
    """GitHub の見出しのアンカーと、同じ規則（README の中のリンク #… が、そのまま使える）"""
    t = re.sub(r"`", "", text.strip().lower())
    t = re.sub(r"[^\w\- 　]", "", t, flags=re.U)
    return t.replace(" ", "-")


FIT_SCRIPT = "<script>addEventListener('load',()=>{const p=()=>{const h=document.body.getBoundingClientRect().height;if(h>0)parent.postMessage({demoHeight:Math.ceil(h)+12},'*')};new ResizeObserver(p).observe(document.body);p();setTimeout(p,300)})</script>"
RESULT_STYLE = "<style>body{font-family:sans-serif;margin:6px;display:flow-root}table{border-collapse:collapse}th,td{border:1px solid #999;padding:4px 10px}</style>"

class Converter:
    page_map = {}   # md ファイル（絶対パス）→ そのページ（絶対パス）。00_docs の md どうしのリンクに使う（_shared/build_docs_pages.py）

    def __init__(self, md_dir, html_dir):
        self.md_dir = md_dir.resolve()
        self.html_dir = html_dir.resolve()
        self.base = ""
        self.seen = {}   # 見出しのアンカーの重複を避ける

    # ---------- リンク ----------
    def fix(self, url):
        if re.match(r"^(#|https?:|mailto:|tel:)", url):
            return url
        path, _, frag = url.partition("#")
        tail = ("#" + frag) if frag else ""
        target = (self.md_dir / path).resolve()
        if target in self.page_map:                          # ページになっている md は、そのページへ
            return os.path.relpath(self.page_map[target], self.html_dir) + tail
        if target.suffix == ".md" and target.name != "README.md":   # README 以外の md は、同じフォルダの src/<名前>.html が作ってあれば、そこへ（00_docs の資料）
            page = target.parent / "src" / (target.stem + ".html")
            if page.exists():
                return os.path.relpath(page, self.html_dir) + tail
        chapter = target if target.is_dir() else (target.parent if target.name == "README.md" else None)
        if chapter is not None and (chapter / "src" / "index.html").exists():
            target = chapter / "src" / "index.html"          # ページがある章は、そのページへ
        rel = os.path.relpath(target, self.html_dir)
        if target.is_dir():
            rel += "/"
        return rel + tail

    # ---------- 行の中 ----------
    def inline(self, t):
        codes = []

        # コード: `…`（バッククォートが 2 個以上のものは、中にバッククォートを含められる。前後の空白は 1 つ取る）
        def code_span(m):
            body = m.group(2)
            if len(body) > 2 and body.startswith(" ") and body.endswith(" ") and body.strip():
                body = body[1:-1]
            codes.append(body)
            return f"\0{len(codes) - 1}\0"

        t = re.sub(r"(?<!`)(`+)(?!`)(.+?)(?<!`)\1(?!`)", code_span, t)
        t = html.escape(t, quote=False).replace("&lt;br&gt;", "<br>")
        t = re.sub(r"!\[([^\]]*)\]\(([^)\s]+)\)", lambda m: f'<img src="{html.escape(self.fix(m.group(2)))}" alt="{m.group(1)}" style="max-width:100%">', t)
        t = re.sub(r"\[([^\]]+)\]\(([^)\s]+)\)", lambda m: f'<a href="{html.escape(self.fix(m.group(2)))}">{m.group(1)}</a>', t)
        t = re.sub(r"\*\*([^*]+)\*\*", r"<b>\1</b>", t)
        return re.sub(r"\0(\d+)\0", lambda m: "<code>" + html.escape(codes[int(m.group(1))], quote=False) + "</code>", t)

    def plain(self, t):
        """見出しの文字（タグを除いた、画面に出るとおりの文字）"""
        return html.unescape(re.sub(r"<[^>]+>", "", self.inline(t)))

    def anchor(self, text):
        s = slug(text)
        n = self.seen.get(s, 0)
        self.seen[s] = n + 1
        return f'<a class="anchor" id="{s if n == 0 else f"{s}-{n}"}"></a>'

    # ---------- 表 ----------
    @staticmethod
    def split_row(line):
        s = line.strip()
        if s.startswith("|"):
            s = s[1:]
        if s.endswith("|") and not s.endswith("\\|"):
            s = s[:-1]
        return [c.strip().replace("\\|", "|") for c in re.split(r"(?<!\\)\|", s)]

    RESULT_HEADS = ("タグ", "タグ・属性", "部品", "属性")   # この見出しの表からは、「書き方」の列をはぶく

    def sample_code(self, cell):
        """「書き方」のセルから、コードの行だけを取り出す（`<br>`で区切った1行が、`...` だけ（後ろに（…）の補足は可）のもの）"""
        lines = []
        for seg in re.split(r"<br>", cell):
            m = re.fullmatch(r"\s*`([^`]+)`(?:（[^`]*）)?\s*", seg)
            if m:
                lines.append(m.group(1))
        code = "\n".join(lines).strip("\n")
        if not code or "…" in code or "..." in code:
            return ""
        first = re.match(r"\s*<(\w+)", code)
        if first and "<table" not in code:
            tag = first.group(1).lower()
            if tag in ("thead", "tbody", "tfoot", "caption", "tr"):
                code = f"<table>{code}</table>"
            elif tag in ("th", "td"):
                code = f"<table><tr>{code}</tr></table>"
        return code

    def result_cell(self, code):
        if not code:
            return "<td></td>"
        head = (f'<base href="{html.escape(self.base)}">' if self.base else "") + RESULT_STYLE
        doc = f'<!doctype html><meta charset="utf-8">{head}{code}'
        h = max(70, 26 * (code.count("\n") + 1) + 40 + (170 if "<img" in code else 0))
        return (f'<td class="result"><iframe sandbox="allow-scripts allow-popups" style="height:{h}px" '
                f'srcdoc="{html.escape(doc, quote=True)}"></iframe></td>')

    def split_howto(self, cell):
        """「書き方」のセルを、コードの行と、説明の文に分ける"""
        code, prose = [], []
        for seg in re.split(r"<br>", cell):
            (code if re.fullmatch(r"\s*`[^`]+`(?:（[^`]*）)?\s*", seg) else prose).append(seg.strip())
        return code, [x for x in prose if x]

    def table(self, rows):
        head, body = rows[0], rows[1:]
        col = next((i for i, c in enumerate(head) if c.startswith("書き方")), None)
        add = head[0] in self.RESULT_HEADS and col is not None
        if not add:
            h = "".join(f"<th>{self.inline(c)}</th>" for c in head)
            return f"<table><tr>{h}</tr>" + "".join("<tr>" + "".join(f"<td>{self.inline(c)}</td>" for c in r) + "</tr>" for r in body) + "</table>"
        # 「書き方」の列は無くす（コードを抜いた説明文だけ残す）。コードのまわりの説明文は、「役割」などの列（書き方の1つ前）に足す
        h = "".join(f"<th>{self.inline(c)}</th>" for i, c in enumerate(head) if i != col)
        def tr(r):
            r = r + [""] * (len(head) - len(r))
            _, prose = self.split_howto(r[col])
            cells = []
            for i, c in enumerate(r):
                if i == col:
                    continue
                if prose and i == col - 1:
                    c = c + "<br>" + "<br>".join(prose)
                cells.append(f"<td>{self.inline(c)}</td>")
            return "<tr>" + "".join(cells) + "</tr>"
        return f"<table><tr>{h}</tr>" + "".join(tr(r) for r in body) + "</table>"

    # ---------- コードと実行結果 ----------
    def demo(self, lang, code, pre, state):
        """html は、そのまま実行結果を横に出す。css / js は、直前の html と組み合わせて出す（html が無ければコードだけ）"""
        if lang == "html" and ("{{" in code or "{%" in code):
            state["html"] = ""   # Jinja2 のテンプレートは、そのままでは表示できないので、実行結果は付けない
            return pre
        if lang == "html":
            state["html"], state["css"], state["js"] = code, [], []
        elif lang == "css" and state.get("html"):
            state["css"].append(code)
        elif lang in ("js", "javascript") and state.get("html") and re.search(r"getElementById|querySelector|getElementsBy", code):
            state["js"].append(code)   # 要素を自分で取得しているコードだけ動かす（console.log だけのもの・別のコードで作った変数を使うものは、実行結果を付けない）
        else:
            return pre
        base = state.get("base")
        head = f'<base href="{html.escape(base)}">' if base else ""
        head += "" + RESULT_STYLE + ""
        head += "".join(f"<style>{c}</style>" for c in state["css"])
        body = state["html"] + "".join(f"<script>{c}</script>" for c in state["js"])
        body += FIT_SCRIPT   # 中身の高さを、親のページに知らせる（枠の高さを、ぴったりにする）
        if re.search(r"<head[^>]*>", body, re.I):   # 完全な文書のときは、<head> の中に差し込む（先頭に置くと、doctype が効かなくなる）
            doc = re.sub(r"(<head[^>]*>)", lambda m: m.group(1) + head, body, count=1, flags=re.I)
        else:
            doc = f'<!doctype html><meta charset="utf-8">{head}{body}'
        return ('<div class="codedemo">' + pre + '<div class="demo"><div class="demo-label">実行結果</div>'
                f'<iframe sandbox="allow-scripts allow-popups" style="height:40px" srcdoc="{html.escape(doc, quote=True)}"></iframe></div></div>')

    # ---------- 全体 ----------
    def convert(self, md):
        lines = md.splitlines()
        title, nav, lead_parts, sections = "", "", [], []
        out, para, stack = [], [], []   # stack: [字下げ, タグ, li が開いているか]
        cur = None                      # いまの節: {"title","label","subs"}
        state = {"skip": False}
        i = 0

        def join_lines(parts):
            s = ""
            for p in parts:
                s = p if not s else (s + p if CJK.search(s[-1]) and CJK.search(p[:1]) else s + " " + p)
            return s

        def flush_para():
            if para:
                out.append("<p>" + self.inline(join_lines(para)) + "</p>")
                para.clear()

        def close_lists(to=-1):
            while stack and stack[-1][0] > to:
                _, tag, li_open = stack.pop()
                out.append(("</li>" if li_open else "") + f"</{tag}>")

        def finish():
            nonlocal cur
            flush_para()
            close_lists()
            if cur is None:
                out.clear()   # 最初の「## 」より前の文章は、導入文として別に作る
                return
            body = "\n".join(out)
            if body.strip():
                sections.append({"title": cur["title"], "label": cur["label"], "html": cur["anchor"] + body, "subs": cur["subs"]})
            out.clear()

        while i < len(lines):
            ln = lines[i]
            m = re.search(r"\]\((example/[^)#]+)\)", ln)
            if m and not ln.startswith("`"):   # 「サンプルへのリンク」の次のコードは、そのフォルダを基準に実行する
                state["base"] = self.base = os.path.dirname(self.fix(m.group(1))).rstrip("/") + "/"
            if re.match(r"^#{2,4} ", ln):
                state["html"] = ""   # 見出しをまたいで、前の html とは組み合わせない
            if re.match(r"^`{3,}", ln):
                flush_para()
                close_lists()
                fence = re.match(r"^`+", ln).group(0)      # 開きと同じ数以上のバッククォートの行で閉じる（4個のフェンスは、中に3個のフェンスを書ける）
                lang = ln[len(fence):].strip().lower()
                body = []
                i += 1
                while i < len(lines) and not re.match(rf"^`{{{len(fence)},}}\s*$", lines[i]):
                    body.append(lines[i])
                    i += 1
                if not state["skip"]:
                    cls = "snippet" + (f" lang-{lang}" if lang and lang != "text" else "")
                    code = "\n".join(body).strip("\n")
                    pre = f'<pre class="{cls}">' + html.escape(code, quote=False) + "</pre>"
                    out.append(self.demo(lang, code, pre, state))
            elif ln.startswith("# ") and not ln.startswith("## "):
                title = ln[2:].strip()
            elif ln.startswith("## "):
                finish()
                text = ln[3:].strip()
                if text in ("目次", "フォルダ構成"):
                    state["skip"] = True
                    cur = None
                else:
                    state["skip"] = False
                    m = re.match(r"^(\d+)\.\s*(.*)$", text)
                    label, name = (f"{m.group(1)}. ", m.group(2)) if m else ("", text)
                    cur = {"title": self.plain(name), "label": label, "subs": [], "anchor": self.anchor(text.replace("`", ""))}
            elif state["skip"] or ln.strip() == "---":
                pass
            elif ln.startswith("### ") or ln.startswith("#### "):
                flush_para()
                close_lists()
                level = 3 if ln.startswith("### ") else 4
                text = ln[level + 1:].strip()
                out.append(self.anchor(text) + f"<h{level}>" + self.inline(text) + f"</h{level}>")
                if level == 3 and cur is not None:
                    cur["subs"].append(self.plain(text))
            elif ln.strip() in ("<details>", "</details>") or ln.startswith("<summary>"):
                flush_para()
                close_lists()
                out.append(ln.strip())
            elif ln.startswith("|"):
                flush_para()
                close_lists()
                rows = []
                while i < len(lines) and lines[i].startswith("|"):
                    cells = self.split_row(lines[i])
                    if not all(re.fullmatch(r":?-+:?", c) for c in cells):
                        rows.append(cells)
                    i += 1
                i -= 1
                out.append(self.table(rows))
            elif ln.startswith(">"):
                flush_para()
                close_lists()
                quote = []
                while i < len(lines) and lines[i].startswith(">"):
                    quote.append(lines[i][1:].strip())
                    i += 1
                i -= 1
                text = "<br>".join(self.inline(q) for q in quote if q)
                if cur is None and not sections and title and not nav:
                    nav = text            # 章の先頭の「前の章・次の章」の行
                else:
                    (out if cur is not None else lead_parts).append(f'<div class="callout">{text}</div>')
            elif re.match(r"^\s*(-|\d+\.) ", ln):
                flush_para()
                indent = len(ln) - len(ln.lstrip())
                mm = re.match(r"^\s*(-|\d+\.) (.*)$", ln)
                tag = "ul" if mm.group(1) == "-" else "ol"
                if not stack or indent > stack[-1][0]:
                    start = "" if tag == "ul" or mm.group(1) == "1." else f' start="{mm.group(1)[:-1]}"'
                    if stack and stack[-1][2]:
                        pass   # 親の li の中に入れ子にする
                    out.append(f"<{tag}{start}>")
                    stack.append([indent, tag, False])
                else:
                    while len(stack) > 1 and stack[-1][0] > indent:
                        _, t, li_open = stack.pop()
                        out.append(("</li>" if li_open else "") + f"</{t}>")
                    if stack[-1][1] != tag:
                        _, t, li_open = stack.pop()
                        out.append(("</li>" if li_open else "") + f"</{t}>")
                        out.append(f"<{tag}>")
                        stack.append([indent, tag, False])
                    elif stack[-1][2]:
                        out.append("</li>")
                task = re.match(r"^\[( |x)\] (.*)$", mm.group(2))
                body = self.inline(task.group(2)) if task else self.inline(mm.group(2))
                if task:
                    out.append(f'<li class="task"><label><input type="checkbox"{" checked" if task.group(1) == "x" else ""}> {body}</label>')
                else:
                    out.append("<li>" + body)
                stack[-1][2] = True
            elif not ln.strip():
                flush_para()
                close_lists()
            elif stack and ln.startswith(" "):
                out.append(" " + self.inline(ln.strip()))   # 前の項目の続き
            else:
                close_lists()
                para.append(ln.strip())
            i += 1
        finish()
        # 最初の「## 」より前の文章（導入）は、節ではなく、導入文にする
        return title, nav, "".join(lead_parts), sections


def build(chapter_dir):
    chapter_dir = Path(chapter_dir).resolve()
    readme = chapter_dir / "README.md"
    if not readme.exists():
        print("skip (README.md なし):", chapter_dir.name)
        return
    src = chapter_dir / "src"
    src.mkdir(exist_ok=True)
    conv = Converter(chapter_dir, src)
    md = readme.read_text(encoding="utf-8")
    # 最初の「## 」より前の文章を、導入文にする（変換は、まとめて行い、導入文だけ取り出す）
    head, _, _ = md.partition("\n## ")
    # 導入文は、本文と同じ変換にする（コードブロック・表・注記もそのまま出す）。ナビの行（> ...）は除く
    head_body = [ln for ln in head.splitlines() if not ln.startswith("# ")]
    nav_done = False
    kept = []
    for ln in head_body:
        if not nav_done and ln.startswith(">"):
            nav_done = True          # 最初の「> 」の行は、ナビ（前後の章）として別に出す
            continue
        kept.append(ln)
    lead_conv = Converter(chapter_dir, src)
    _, _, _, lead_secs = lead_conv.convert("# T\n\n## 先頭\n" + "\n".join(kept) + "\n")
    lead_html = re.sub(r'^<a class="anchor"[^>]*></a>', "", lead_secs[0]["html"]) if lead_secs else ""
    title, nav, _, sections = conv.convert(md)
    (src / "readme_sections.js").write_text(
        "/* README.md から自動生成（_shared/build_chapter_page.py）。直接は編集しない */\n"
        f"const README_TITLE = {json.dumps(title, ensure_ascii=False)};\n"
        f"const README_NAV = {json.dumps(nav, ensure_ascii=False)};\n"
        f"const README_LEAD = {json.dumps(lead_html, ensure_ascii=False)};\n"
        f"const README_SECTIONS = {json.dumps(sections, ensure_ascii=False, indent=1)};\n", encoding="utf-8")
    depth = len(src.relative_to(ROOT).parts)
    shared_rel = "/".join([".."] * depth) + "/_shared"
    ver = int(max((Path(__file__).parent / f).stat().st_mtime for f in ("chapter.css", "chapter.js", "highlight.js", "widgets.js", "widgets.css")))
    (src / "index.html").write_text(PAGE.format(extra_css=((f'<link rel="stylesheet" href="{shared_rel}/widgets.css?v={ver}">\n' + ('<link rel="stylesheet" href="extras.css">\n' if (src / "extras.css").exists() else "")) if (src / "extras.js").exists() else ""), extra_js=((f'<script src="{shared_rel}/widgets.js?v={ver}"></script>\n<script src="extras.js"></script>\n') if (src / "extras.js").exists() else ""), title=html.escape(title), shared="/".join([".."] * depth) + "/_shared", v=int(max((Path(__file__).parent / f).stat().st_mtime for f in ("chapter.css", "chapter.js", "highlight.js")))), encoding="utf-8")
    print(f"{chapter_dir.name}: {len(sections)} sections →", (src / "index.html").relative_to(ROOT))


if __name__ == "__main__":
    args = sys.argv[1:] or ["all"]
    if args == ["all"]:
        BACKEND = ROOT / "02_backend"
        args = [str(p) for p in sorted(FRONTEND.iterdir()) if p.is_dir() and re.match(r"\d\d_", p.name)] + [str(FRONTEND)]   # 01_frontend 自身の README も
        args += [str(p) for p in sorted(BACKEND.iterdir()) if p.is_dir() and (p / "README.md").exists()] + [str(BACKEND)]
        args += [str(p.parent) for p in sorted(BACKEND.glob("*/*/README.md")) if p.parent.name in ("basic", "advanced")]   # 10_sql/basic など、章の中の章
    for a in args:
        build(a)
