/*
common.js：全ページ共通の動き

    1. 表示設定（テーマ）       … ポップアップ（11_js_ui）＋ localStorage（12_js_data）
    2. ハンバーガーメニュー     … hidden の付け外し
    3. スクロールに応じた表示   … ヘッダーの影・読んだ量のバー・トップへ戻るボタン
    4. ふわっと表示             … IntersectionObserver

    ツールチップは、CSSだけ（group-hover:block）で作っているので、JavaScriptは書かない。
    ページによっては対象の要素が無いので、if (要素) で存在を確認してから使う。
*/

// ============================================================
// 1. 表示設定（テーマ）：選んだテーマを localStorage に保存し、<html data-theme="..."> に反映する
//    Tailwindの dark: クラスは、data-theme が dark のときだけ効く（各ページの head で設定）
// ============================================================
const THEME_KEY = 'portfolio.theme';
const darkQuery = window.matchMedia('(prefers-color-scheme: dark)');

const applyTheme = (theme) => {
    const dark = theme === 'dark' || (theme === 'auto' && darkQuery.matches);
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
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
// 2. ハンバーガーメニュー（md 未満の幅だけで使う。md 以上は、CSSが常に表示する）
// ============================================================
const navToggle = document.getElementById('nav-toggle');
if (navToggle) {
    const navLinks = document.getElementById('nav-links');

    navToggle.addEventListener('click', () => {
        navLinks.classList.toggle('hidden');
    });
}


// ============================================================
// 3. スクロールに応じた表示
// ============================================================
const header = document.getElementById('site-header');
const progress = document.getElementById('progress');
const toTop = document.getElementById('to-top');

const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle('shadow', y > 10);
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
// 4. ふわっと表示：data-fade の要素が画面に入ったら、透明・ずれのクラスを外す
//    後から作った要素も対象にできるよう、関数にしておく
// ============================================================
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const showFade = (el) => el.classList.remove('opacity-0', 'translate-y-3');

const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            showFade(entry.target);
            fadeObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.15 });

const observeFadeIn = (root = document) => {
    root.querySelectorAll('[data-fade]').forEach((el) => {
        if (reduceMotion) {
            showFade(el);
        } else {
            fadeObserver.observe(el);
        }
    });
};

observeFadeIn();
