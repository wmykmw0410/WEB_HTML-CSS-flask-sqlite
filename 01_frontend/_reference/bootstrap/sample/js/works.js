/*
works.js：制作実績（works.html）の動き

    1. 一覧の表示   … data/works.json を fetch して、カードを作る
    2. 絞り込み     … filter の代わりに、hidden 属性の付け外しで切り替える
    3. 詳細の表示   … Bootstrapのモーダルを、JavaScriptから開く
*/

const worksList = document.getElementById('works-list');
const worksStatus = document.getElementById('works-status');
const filters = document.getElementById('filters');
const dialogEl = document.getElementById('work-dialog');

let works = [];   // 読み込んだ作品のデータ（モーダルで詳細を表示するときにも使う）

// '2026-09' → '2026年9月'
const formatMonth = (date) => {
    const [year, month] = date.split('-');
    return `${year}年${Number(month)}月`;
};

// タグを、バッジにして並べる
const fillTags = (parent, tags) => {
    parent.textContent = '';
    tags.forEach((tag) => {
        const badge = document.createElement('span');
        badge.className = 'badge text-bg-secondary me-1';
        badge.textContent = tag;
        parent.append(badge);
    });
};


// ============================================================
// 1. 一覧の表示
// ============================================================
const createWorkCard = (work, index) => {
    const col = document.createElement('div');
    col.className = 'col fade-in';
    col.dataset.tags = work.tags.join(' ');

    // カード全体をボタンにして、押すとモーダルが開くようにする（キーボードでも開ける）
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'card h-100 w-100 text-start work-open';
    card.dataset.index = index;

    const body = document.createElement('div');
    body.className = 'card-body';

    const title = document.createElement('h2');
    title.className = 'h5 card-title';
    title.textContent = work.title;

    const date = document.createElement('p');
    date.className = 'text-body-secondary small mb-2';
    const time = document.createElement('time');
    time.setAttribute('datetime', work.date);
    time.textContent = formatMonth(work.date);
    date.append(time);

    const description = document.createElement('p');
    description.className = 'card-text';
    description.textContent = work.description;

    const tags = document.createElement('div');
    fillTags(tags, work.tags);

    body.append(title, date, description, tags);
    card.append(body);
    col.append(card);
    return col;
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
        worksStatus.classList.add('text-danger');
        console.error(error);
    }
};


// ============================================================
// 2. 絞り込み
// ============================================================
const applyFilter = (selected) => {
    worksList.querySelectorAll('.col').forEach((col) => {
        const match = selected === 'all' || col.dataset.tags.split(' ').includes(selected);
        col.hidden = !match;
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

    bootstrap.Modal.getOrCreateInstance(dialogEl).show();
};


if (worksList) {
    loadWorks();

    filters.addEventListener('click', (event) => {
        const button = event.target.closest('button');
        if (!button) {
            return;
        }
        filters.querySelectorAll('button').forEach((b) => b.classList.remove('active'));
        button.classList.add('active');
        applyFilter(button.dataset.tag);
    });

    // カードは後から作られるので、親の #works-list に1回だけ登録する
    worksList.addEventListener('click', (event) => {
        const button = event.target.closest('.work-open');
        if (button) {
            openDetail(works[Number(button.dataset.index)]);
        }
    });
}
