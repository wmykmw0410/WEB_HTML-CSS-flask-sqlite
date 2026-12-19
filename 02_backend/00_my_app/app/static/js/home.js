/*
home.js：ホーム（index.html）の動き

    作品のスライドショー … data/works.json を fetch して、スライドを作る。
    表示するスライド以外は、hidden で隠す。
*/

const slideshow = document.getElementById('slideshow');
const slidesArea = document.getElementById('slides');
const dotsArea = document.getElementById('dots');
const slidesStatus = document.getElementById('slides-status');

let slides = [];
let dots = [];
let current = 0;
let timerId = null;

const DOT_ON = 'bg-blue-600';
const DOT_OFF = 'bg-gray-300';

// n 枚目を表示する（範囲外の番号は回り込ませる）
const show = (n) => {
    current = (n + slides.length) % slides.length;
    slides.forEach((slide, index) => { slide.hidden = index !== current; });
    dots.forEach((dot, index) => {
        dot.classList.toggle(DOT_ON, index === current);
        dot.classList.toggle(DOT_OFF, index !== current);
    });
};

// 自動再生（5秒ごと）
const startAuto = () => {
    if (timerId !== null || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
    }
    timerId = setInterval(() => show(current + 1), 5000);
};

const stopAuto = () => {
    clearInterval(timerId);
    timerId = null;
};

// 作品1件分のスライドを作る
const createSlide = (work, index) => {
    const slide = document.createElement('a');
    slide.className = 'block rounded-lg px-12 py-10 text-white';
    slide.href = 'works.html';
    slide.style.background = `hsl(${(index * 70 + 160) % 360} 55% 35%)`;   // 作品ごとに色を変える
    slide.hidden = true;

    const title = document.createElement('strong');
    title.className = 'mb-2 block text-xl';
    title.textContent = work.title;

    const description = document.createElement('span');
    description.textContent = work.description;

    slide.append(title, description);
    return slide;
};

const loadSlides = async () => {
    try {
        const response = await fetch('data/works.json');
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }
        const works = await response.json();

        // 新しい順に3件だけをスライドにする
        works.slice(0, 3).forEach((work, index) => {
            slidesArea.append(createSlide(work, index));

            const dot = document.createElement('button');
            dot.type = 'button';
            dot.className = 'h-3 w-3 rounded-full';
            dot.setAttribute('aria-label', `${index + 1}枚目`);
            dot.addEventListener('click', () => show(index));
            dotsArea.append(dot);
        });

        slides = Array.from(slidesArea.children);
        dots = Array.from(dotsArea.children);
        slidesStatus.textContent = '';
        show(0);
        startAuto();
    } catch (error) {
        slidesStatus.textContent = '作品の読み込みに失敗しました。';
        slidesStatus.classList.add('text-red-600');
        console.error(error);
    }
};

if (slideshow) {
    document.getElementById('prev').addEventListener('click', () => show(current - 1));
    document.getElementById('next').addEventListener('click', () => show(current + 1));

    // マウスを乗せている間・フォーカスがある間は止める
    slideshow.addEventListener('mouseenter', stopAuto);
    slideshow.addEventListener('mouseleave', startAuto);
    slideshow.addEventListener('focusin', stopAuto);
    slideshow.addEventListener('focusout', startAuto);

    loadSlides();
}
