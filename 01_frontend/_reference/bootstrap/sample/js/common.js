/*
common.js：全ページ共通の動き

    1. 表示設定（テーマ）       … ポップアップ（11_js_ui）＋ localStorage（12_js_data）
    2. ツールチップ             … Bootstrapの部品を、JavaScriptで1行で有効にする
    3. スクロールに応じた表示   … ヘッダーの影・読んだ量のバー・トップへ戻るボタン
    4. ふわっと表示             … IntersectionObserver

    ハンバーガーメニューは、Bootstrapの data-bs-toggle="collapse" で動くので、JavaScriptは書かない。
    ページによっては対象の要素が無いので、if (要素) で存在を確認してから使う。
*/

// ============================================================
// 1. 表示設定（テーマ）：選んだテーマを localStorage に保存し、<html data-bs-theme="..."> に反映する
//    Bootstrap 5.3 は、data-bs-theme が dark のとき、全体の色を自動で切り替える
// ============================================================
const THEME_KEY = 'portfolio.theme';
const darkQuery = window.matchMedia('(prefers-color-scheme: dark)');

const applyTheme = (theme) => {
    const dark = theme === 'dark' || (theme === 'auto' && darkQuery.matches);
    document.documentElement.setAttribute('data-bs-theme', dark ? 'dark' : 'light');
};

const savedTheme = localStorage.getItem(THEME_KEY) ?? 'auto';
applyTheme(savedTheme);
darkQuery.addEventListener('change', () => applyTheme(localStorage.getItem(THEME_KEY) ?? 'auto'));

const settings = document.getElementById('settings');
if (settings) {
    const current = settings.querySelector(`input[value="${savedTheme}"]`);
    if (current) {
        current.checked = true;
    }
    // ラジオボタンが変わったら、保存して反映する（親の settings に1回だけ登録）
    settings.addEventListener('change', (event) => {
        localStorage.setItem(THEME_KEY, event.target.value);
        applyTheme(event.target.value);
    });
}


// ============================================================
// 2. ツールチップ：data-bs-toggle="tooltip" の要素を、有効にする
// ============================================================
document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach((el) => new bootstrap.Tooltip(el));


// ============================================================
// 3. スクロールに応じた表示
// ============================================================
const header = document.getElementById('site-header');
const progress = document.getElementById('progress');
const toTop = document.getElementById('to-top');

const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle('shadow-sm', y > 10);
    toTop.hidden = y < 300;

    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = `${max > 0 ? (y / max) * 100 : 0}%`;
};

window.addEventListener('scroll', onScroll);
onScroll();

toTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});


// ============================================================
// 4. ふわっと表示：.fade-in の要素が画面に入ったら visible クラスを付ける
//    後から作った要素も対象にできるよう、関数にしておく
// ============================================================
const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            fadeObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.15 });

const observeFadeIn = (root = document) => {
    root.querySelectorAll('.fade-in:not(.visible)').forEach((el) => fadeObserver.observe(el));
};

observeFadeIn();
