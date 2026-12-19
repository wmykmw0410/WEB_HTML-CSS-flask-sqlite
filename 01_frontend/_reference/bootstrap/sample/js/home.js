/*
home.js：ホーム（index.html）の動き

    作品のスライドショー … data/works.json を fetch して、スライドを作る
    動かす部分（自動再生・前へ・次へ・点）は、Bootstrapの carousel に任せる
*/

const slideshow = document.getElementById('slideshow');
const slidesArea = document.getElementById('slides');
const dotsArea = document.getElementById('dots');
const slidesStatus = document.getElementById('slides-status');

// 作品1件分のスライドを作る
const createSlide = (work, index) => {
    const item = document.createElement('div');
    item.className = 'carousel-item';
    item.dataset.bsInterval = '5000';

    const link = document.createElement('a');
    link.href = 'works.html';
    link.className = 'd-block text-white text-decoration-none px-5 py-5';
    link.style.background = `hsl(${(index * 70 + 160) % 360} 55% 35%)`;   // 作品ごとに色を変える

    const title = document.createElement('strong');
    title.className = 'd-block fs-4 mb-2';
    title.textContent = work.title;

    const description = document.createElement('span');
    description.textContent = work.description;

    link.append(title, description);
    item.append(link);
    return item;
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
            dot.dataset.bsTarget = '#slideshow';
            dot.dataset.bsSlideTo = index;
            dot.setAttribute('aria-label', `${index + 1}枚目`);
            dotsArea.append(dot);
        });

        // 最初の1枚を表示中にして、carousel を有効にする
        slidesArea.firstElementChild.classList.add('active');
        dotsArea.firstElementChild.classList.add('active');
        slidesStatus.textContent = '';
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        new bootstrap.Carousel(slideshow, { interval: reduce ? false : 5000, ride: reduce ? false : 'carousel' });
    } catch (error) {
        slidesStatus.textContent = '作品の読み込みに失敗しました。';
        slidesStatus.classList.add('text-danger');
        console.error(error);
    }
};

if (slideshow) {
    loadSlides();
}
