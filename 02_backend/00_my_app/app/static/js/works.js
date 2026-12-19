/*
works.js：制作実績（works.html）の動き

    1. 一覧の表示   … data/works.json を fetch して、カードを作る
    2. 絞り込み     … hidden 属性の付け外し
    3. 詳細の表示   … dialog 要素を、showModal() で開く
*/

const worksList = document.getElementById('works-list');
const worksStatus = document.getElementById('works-status');
const filters = document.getElementById('filters');
const dialog = document.getElementById('work-dialog');

let works = [];   // 読み込んだ作品のデータ（モーダルで詳細を表示するときにも使う）

const FILTER_ON = ['bg-blue-600!', 'text-white!'];

// '2026-09' → '2026年9月'
const formatMonth = (date) => {
    const [year, month] = date.split('-');
    return `${year}年${Number(month)}月`;
};

// タグを、小さなラベルにして並べる
const fillTags = (parent, tags) => {
    parent.textContent = '';
    tags.forEach((tag) => {
        const badge = document.createElement('span');
        badge.className = 'rounded bg-gray-600 px-2 py-0.5 text-xs text-white';
        badge.textContent = tag;
        parent.append(badge);
    });
};


// ============================================================
// 1. 一覧の表示
// ============================================================
const createWorkCard = (work, index) => {
    // カード全体をボタンにして、押すとモーダルが開くようにする（キーボードでも開ける）
    const card = document.createElement('button');
    card.type = 'button';
    card.dataset.fade = '';
    card.dataset.tags = work.tags.join(' ');
    card.dataset.index = index;
    card.className = 'work-open translate-y-3 opacity-0 transition duration-700 rounded-lg border border-gray-200 bg-white p-4 text-left shadow-sm hover:shadow dark:border-gray-700 dark:bg-gray-800';

    const title = document.createElement('h2');
    title.className = 'mb-1 text-lg font-bold';
    title.textContent = work.title;

    const date = document.createElement('p');
    date.className = 'mb-2 text-sm text-gray-600 dark:text-gray-400';
    const time = document.createElement('time');
    time.setAttribute('datetime', work.date);
    time.textContent = formatMonth(work.date);
    date.append(time);

    const description = document.createElement('p');
    description.className = 'mb-2';
    description.textContent = work.description;

    const tags = document.createElement('div');
    tags.className = 'flex flex-wrap gap-1';
    fillTags(tags, work.tags);

    card.append(title, date, description, tags);
    return card;
};

const loadWorks = async () => {
    try {
        const response = await fetch('data/works.json');
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }
        works = await response.json();
        works.forEach((work, index) => worksList.append(createWorkCard(work, index)));
        worksStatus.textContent = '';
        observeFadeIn(worksList);   // common.js の関数：後から作ったカードもふわっと表示する
    } catch (error) {
        worksStatus.textContent = '作品の読み込みに失敗しました。時間をおいて再読み込みしてください。';
        worksStatus.classList.add('text-red-600');
        console.error(error);
    }
};


// ============================================================
// 2. 絞り込み
// ============================================================
const applyFilter = (selected) => {
    worksList.querySelectorAll('.work-open').forEach((card) => {
        const match = selected === 'all' || card.dataset.tags.split(' ').includes(selected);
        card.hidden = !match;
    });
};


// ============================================================
// 3. 詳細の表示（モーダル）
// ============================================================
const openDetail = (work) => {
    document.getElementById('dialog-title').textContent = work.title;
    document.getElementById('dialog-date').textContent = formatMonth(work.date);
    document.getElementById('dialog-detail').textContent = work.detail;
    fillTags(document.getElementById('dialog-tags'), work.tags);

    const points = document.getElementById('dialog-points');
    points.textContent = '';
    work.points.forEach((point) => {
        const li = document.createElement('li');
        li.textContent = point;
        points.append(li);
    });

    dialog.showModal();
};


if (worksList) {
    loadWorks();

    filters.addEventListener('click', (event) => {
        const button = event.target.closest('button');
        if (!button) {
            return;
        }
        filters.querySelectorAll('button').forEach((b) => b.classList.remove(...FILTER_ON));
        button.classList.add(...FILTER_ON);
        applyFilter(button.dataset.tag);
    });

    // カードは後から作られるので、親の #works-list に1回だけ登録する
    worksList.addEventListener('click', (event) => {
        const button = event.target.closest('.work-open');
        if (button) {
            openDetail(works[Number(button.dataset.index)]);
        }
    });

    document.getElementById('dialog-close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (event) => {
        if (event.target === dialog) {   // 暗い背景をクリックしたとき
            dialog.close();
        }
    });
}
