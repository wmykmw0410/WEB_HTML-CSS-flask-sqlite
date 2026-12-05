/* 07_js_events：クリックしたとき、イベントは「内側 → 外側」へ伝わる（バブリング） */
(function () {
  const { h, sleep, put } = WB;
  const el = h(`<div class="wb"><div class="wb-title">🫧 動かして確かめる：イベントは、親へ伝わっていく（バブリング）</div>
    <div class="wb-pg"><div class="bub" style="padding:10px"></div><div><div class="wb-pg-out bub-log" style="min-height:120px;font-size:14px">👆 左の「ボタン」「中の箱」「外の箱」のどれかをクリックしてください</div>
    <label style="display:block;margin-top:8px"><input type="checkbox" class="bub-stop"> 中の箱のイベントで <code>event.stopPropagation()</code> を呼ぶ</label></div></div></div>`);
  const box = el.querySelector(".bub"); box.style.cssText = "padding:10px";
  box.innerHTML = `<div data-n="外の箱（div#outer）" class="bub-n" style="border:3px solid #868e96;border-radius:10px;padding:14px;background:#f8f9fa">外の箱
    <div data-n="中の箱（div#inner）" class="bub-n" style="border:3px solid #4c6ef5;border-radius:10px;padding:14px;margin-top:6px;background:#edf2ff">中の箱
      <div style="margin-top:6px"><button data-n="ボタン（button#btn）" class="bub-n" style="padding:4px 12px;border:3px solid #e8590c;border-radius:8px;background:#fff4e6;cursor:pointer">ボタン</button></div></div></div>`;
  const log = el.querySelector(".bub-log"), stop = el.querySelector(".bub-stop");
  let busy = false;
  box.addEventListener("click", async (e) => {
    const target = e.target.closest(".bub-n"); if (!target || busy) return; busy = true;
    log.innerHTML = `<b>${target.dataset.n}</b> をクリック！<br>`;
    const path = []; for (let n = target; n; n = n.parentElement && n.parentElement.closest(".bub-n")) path.push(n);
    for (const n of path) {
      const old = n.style.boxShadow; n.style.boxShadow = "0 0 0 6px #ffe066"; log.innerHTML += `➡️ ${n.dataset.n} の <code>click</code> イベントが起きた<br>`;
      await sleep(700); n.style.boxShadow = old;
      if (stop.checked && n.dataset.n.startsWith("中の箱")) { log.innerHTML += `✋ <code>stopPropagation()</code> で、ここで<b>止まった</b>（外の箱には伝わらない）<br>`; break; }
    }
    busy = false;
  });
  put(3, el, { after: "イベントオブジェクト", tag: "pre" });
})();
