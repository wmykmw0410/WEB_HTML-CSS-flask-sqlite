"use strict";
/* Python のコードに、色をつける（README から貼り付けた、pre.snippet.lang-python が対象。外部のライブラリは使わない） */
const PY_KEYWORDS = new Set("and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield".split(" "));
const PY_CONST = new Set(["None", "True", "False"]);
const PY_BUILTINS = new Set("print len range int float str list dict tuple set bool input open super isinstance type sum min max abs sorted enumerate zip map filter round".split(" "));
const PY_RE = /(#[^\n]*)|((?:[rRbBfFuU]{0,2})(?:"""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'))|(@[A-Za-z_]\w*)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_]\w*)/g;
function pyHighlightHtml(code) {
  const esc = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  let out = "", last = 0, prevKw = "", m;
  PY_RE.lastIndex = 0;
  while ((m = PY_RE.exec(code))) {
    out += esc(code.slice(last, m.index)); last = m.index + m[0].length;
    const [tok, com, str, dec, num, word] = m; let cls = "";
    if (com) cls = "tk-com"; else if (str) cls = "tk-str"; else if (dec) cls = "tk-dec"; else if (num) cls = "tk-num";
    else if (word) {
      if (PY_KEYWORDS.has(word)) cls = "tk-kw";
      else if (prevKw === "def") cls = "tk-fn"; else if (prevKw === "class") cls = "tk-cls";
      else if (PY_CONST.has(word)) cls = "tk-const"; else if (word === "self" || word === "cls") cls = "tk-self";
      else if (PY_BUILTINS.has(word)) cls = "tk-bi";
      else if (/^[A-Z]\w*$/.test(word) && code[last] === "(") cls = "tk-cls";   // クラスの呼び出し: Player(...)
      else if (code[last] === "(") cls = "tk-call";
      prevKw = word === "def" || word === "class" ? word : "";
    } else prevKw = "";
    out += cls ? `<span class="${cls}">${esc(tok)}</span>` : esc(tok);
  }
  return out + esc(code.slice(last));
}
function highlightPython(root) {
  (root || document).querySelectorAll("pre.snippet.lang-python").forEach((pre) => { if (!pre.dataset.hl) { pre.innerHTML = pyHighlightHtml(pre.textContent); pre.dataset.hl = "1"; } });
}

/* HTML・CSS・JavaScript・シェルのコードに、色をつける（pre.snippet.lang-html など。外部のライブラリは使わない） */
const escHl = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const span = (cls, t) => (cls ? `<span class="${cls}">${escHl(t)}</span>` : escHl(t));

function htmlHighlightHtml(code) {
  const re = /(<!--[\s\S]*?-->)|(<!doctype[^>]*>)|(<\/?[A-Za-z][\w:-]*)|(\/?>)|("[^"]*"|'[^']*')|([A-Za-z_:][\w:.-]*)(?==)|(&[A-Za-z#0-9]+;)/gi;
  let out = "", last = 0, inTag = false, m;
  while ((m = re.exec(code))) {
    out += escHl(code.slice(last, m.index)); last = m.index + m[0].length;
    const [tok, com, dt, open, close, str, attr, ent] = m;
    if (com) out += span("tk-com", tok);
    else if (dt) out += span("tk-com", tok);
    else if (open) { inTag = true; out += span("tk-tag", tok); }
    else if (close) { inTag = false; out += span("tk-tag", tok); }
    else if (str) out += inTag ? span("tk-str", tok) : escHl(tok);
    else if (attr) out += inTag ? span("tk-attr", tok) : escHl(tok);
    else if (ent) out += span("tk-num", tok);
  }
  return out + escHl(code.slice(last));
}

function cssHighlightHtml(code) {
  const re = /(\/\*[\s\S]*?\*\/)|("[^"]*"|'[^']*')|(@[\w-]+)|(#[0-9a-fA-F]{3,8}\b)|(-?\d*\.?\d+(?:px|em|rem|%|vh|vw|vmin|vmax|fr|s|ms|deg|ch)?\b)|([\w-]+)(?=\s*:)|(\.[A-Za-z_][\w-]*)|(\{)|(\})/g;
  let out = "", last = 0, depth = 0, m;
  while ((m = re.exec(code))) {
    out += escHl(code.slice(last, m.index)); last = m.index + m[0].length;
    const [tok, com, str, at, color, num, prop, cls, ob, cb] = m;
    if (ob) { depth++; out += escHl(tok); } else if (cb) { depth = Math.max(0, depth - 1); out += escHl(tok); }
    else if (com) out += span("tk-com", tok); else if (str) out += span("tk-str", tok); else if (at) out += span("tk-kw", tok);
    else if (color || num) out += depth ? span("tk-num", tok) : escHl(tok);
    else if (prop) out += depth ? span("tk-prop", tok) : escHl(tok);   // 波かっこの中の「プロパティ名:」だけ
    else if (cls) out += depth ? escHl(tok) : span("tk-cls", tok);      // 波かっこの外のクラスセレクタ
  }
  return out + escHl(code.slice(last));
}

const JS_KEYWORDS = new Set("const let var function return if else for of in while do new class extends async await try catch finally throw switch case break continue typeof instanceof this super import export from default delete void yield".split(" "));
const JS_CONST = new Set(["null", "undefined", "true", "false", "NaN"]);
const JS_BUILTINS = new Set("console document window Math JSON Number String Boolean Array Object Date Promise localStorage fetch setTimeout setInterval clearTimeout clearInterval alert confirm".split(" "));
const JS_RE = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|(`(?:\\.|[^`\\])*`|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|(\b\d+(?:\.\d+)?\b)|([A-Za-z_$][\w$]*)|(=>)/g;
function jsHighlightHtml(code) {
  let out = "", last = 0, m;
  JS_RE.lastIndex = 0;
  while ((m = JS_RE.exec(code))) {
    out += escHl(code.slice(last, m.index)); last = m.index + m[0].length;
    const [tok, com, str, num, word, arrow] = m; let cls = "";
    if (com) cls = "tk-com"; else if (str) cls = "tk-str"; else if (num) cls = "tk-num"; else if (arrow) cls = "tk-kw";
    else if (word) {
      if (JS_KEYWORDS.has(word)) cls = "tk-kw"; else if (JS_CONST.has(word)) cls = "tk-const"; else if (JS_BUILTINS.has(word)) cls = "tk-bi";
      else if (code[last] === "(") cls = "tk-call";
    }
    out += span(cls, tok);
  }
  return out + escHl(code.slice(last));
}

function shellHighlightHtml(code) {
  return code.split("\n").map((ln) => {
    const m = ln.match(/^(\s*)(#.*)$/); if (m) return escHl(m[1]) + span("tk-com", m[2]);
    const i = ln.indexOf(" #");   // 行の途中のコメント
    const body = i >= 0 ? ln.slice(0, i) : ln, com = i >= 0 ? ln.slice(i) : "";
    return escHl(body).replace(/(\s)(--?[A-Za-z][\w-]*)/g, '$1<span class="tk-attr">$2</span>') + (com ? span("tk-com", com) : "");
  }).join("\n");
}

const HL_BY_LANG = { html: htmlHighlightHtml, css: cssHighlightHtml, javascript: jsHighlightHtml, js: jsHighlightHtml, bash: shellHighlightHtml, sh: shellHighlightHtml, shell: shellHighlightHtml, python: pyHighlightHtml, py: pyHighlightHtml };
/* pre.snippet.lang-○○ を、言語に合わせて色づけする（lang-python も、ここで扱える） */
function highlightCode(root) {
  (root || document).querySelectorAll("pre.snippet").forEach((pre) => {
    if (pre.dataset.hl) return;
    const lang = [...pre.classList].map((c) => c.replace(/^lang-/, "")).find((c, i) => pre.classList[i].startsWith("lang-"));
    const fn = HL_BY_LANG[lang]; if (!fn) return;
    pre.innerHTML = fn(pre.textContent); pre.dataset.hl = "1";
  });
}
