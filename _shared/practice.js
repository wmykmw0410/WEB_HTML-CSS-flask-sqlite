"use strict";
/* 練習ファイル（practice）への案内。データは practices.js（_shared/practice_data.py で自動生成） */
const escP = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/`([^`]+)`/g, "<code>$1</code>");
/* ページは 章/src/ にあるので、練習ファイルへのリンクには ../ を付ける */
const PBASE = "../";
const PRACTICE_TITLE = (n) => "練習" + n + "に挑戦: " + PRACTICES[n].title;
/* p: practices.js の1件 / opt: { dir: 章のフォルダ名, before: 練習の前にやること } */
function practiceHtml(n, opt) {
  const p = PRACTICES[n], li = (a) => a.map((x) => `<li>${escP(x)}</li>`).join("");
  const isMd = p.kind === "md", cmd = isMd ? "" : `python ${opt.dir}/${p.file}`;
  const steps = [];
  if (p.ex) steps.push(`先に、サンプル <a href="${PBASE}${p.ex}">${p.ex}</a> を実行して、動きを見る`);
  steps.push(`練習ファイル <a href="${PBASE}${p.file}"><b>${p.file}</b></a> を VS Code で開く`);
  if (p.prep) steps.push(`準備（ターミナル）<pre class="snippet">${escP(p.prep)}</pre>`);
  steps.push(isMd ? `「# ★」の下のコマンドを、README を見ながら、ターミナルに自分で打ち込む（コピーせず、自分で打つ）<ul>${li(p.stars)}</ul>`
    : `「# ★」の下に、サンプルを見ながらコードを打ち込む（コピーせず、自分で打つ）<ul>${li(p.stars)}</ul>`);
  if (cmd) steps.push(`リポジトリのルートで実行する（ターミナル）<pre class="snippet">${cmd}</pre><button type="button" class="sub pcopy" data-cmd="${cmd}">コマンドをコピー</button>`);
  steps.push(`${isMd ? "打ち込んだら" : "動いたら"}、1つ変えては${isMd ? "試し" : "動かし"}、元に戻してから次へ（どう変わるか、予想してから実行）${p.note ? `<br><span class="psub">${escP(p.note)}</span>` : ""}<ul>${li(p.tasks)}</ul>`);
  return `<div class="pcard"><p>${opt.before || ""}</p>
  <p>次は、<b>自分の手で</b>${isMd ? "コマンド" : "コード"}を打ち込みましょう。見て分かった気になっても、打つとつまずくところが見つかります。</p>
  <ol class="psteps">${steps.map((s) => `<li>${s}</li>`).join("")}</ol>
  <p class="psub">${isMd ? "うまく動かないとき: エラーの文面を読む。打ち間違い（スペース・大文字小文字）がないか確認する。" : "うまく動かないとき: ターミナルのエラーの最後の行と、行番号を読む。「# ★」の下の字下げ（インデント）が、サンプルと同じか確認する。"}</p>
  <label class="pdone"><input type="checkbox" data-practice="${n}"> 練習${n}ができた</label></div>`;
}
/* README の「練習: [practiceNN.py](…)」の段落の直後に、練習の案内を差し込む（学ぶタイミングで、練習できるように）。opt: { dir, before: { 番号: 文 } } */
function placePractices(opt) {
  document.querySelectorAll(".doc p").forEach((p) => {
    if (!/^練習[:：]/.test(p.textContent.trim())) return;
    const a = [...p.querySelectorAll("a")].find((x) => /practice\d+\.(py|md)$/.test(x.getAttribute("href") || ""));
    if (!a) return;
    const n = parseInt(a.getAttribute("href").match(/practice(\d+)/)[1], 10);
    if (!PRACTICES[n]) return;
    const d = document.createElement("details"); d.className = "pdetails";
    d.innerHTML = `<summary>${PRACTICE_TITLE(n)}</summary>` + practiceHtml(n, { dir: opt.dir, before: (opt.before || {})[n] });
    p.after(d);
  });
}
function wirePractice(prefix) {
  document.querySelectorAll(".pcopy").forEach((b) => b.addEventListener("click", () => {
    const t = b.dataset.cmd; (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => { b.textContent = "コピーしました"; }, () => { b.textContent = "コピーできません（手で選んでコピー）"; });
  }));
  const update = () => { const all = [...document.querySelectorAll("input[data-practice]")], el2 = document.getElementById("pprogress");
    if (el2) el2.textContent = `練習 ${all.filter((c) => c.checked).length} / ${all.length} 個 できた`; };
  document.querySelectorAll("input[data-practice]").forEach((c) => {
    const key = prefix + "_practice" + c.dataset.practice; let saved = null; try { saved = localStorage.getItem(key); } catch (e) { /* 保存できない場合は、そのまま */ }
    c.checked = saved === "1"; c.addEventListener("change", () => { try { localStorage.setItem(key, c.checked ? "1" : "0"); } catch (e) { /* 何もしない */ } update(); });
  });
  update();
}
