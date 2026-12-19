/*
about.js：プロフィール（about.html）の動き

    タブ切り替え … 選ばれたタブに色の線を付け、対応するパネルだけを表示する（hidden）
*/

const tabList = document.querySelector('#profile-tabs [role="tablist"]');
const TAB_ON = ['border-b-2', 'border-blue-600', 'text-blue-600', 'dark:text-blue-400'];

if (tabList) {
    const tabs = Array.from(tabList.querySelectorAll('[role="tab"]'));

    const selectTab = (selected) => {
        tabs.forEach((tab) => {
            const isSelected = tab === selected;
            tab.classList.toggle('border-b-2', isSelected);
            tab.classList.toggle('border-blue-600', isSelected);
            tab.classList.toggle('text-blue-600', isSelected);
            tab.classList.toggle('dark:text-blue-400', isSelected);
            tab.tabIndex = isSelected ? 0 : -1;
            document.getElementById(tab.dataset.panel).hidden = !isSelected;
        });
    };

    tabList.addEventListener('click', (event) => {
        const tab = event.target.closest('[role="tab"]');
        if (tab) {
            selectTab(tab);
        }
    });

    // ← → キーで隣のタブへ
    tabList.addEventListener('keydown', (event) => {
        if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') {
            return;
        }
        const step = event.key === 'ArrowRight' ? 1 : -1;
        const index = tabs.indexOf(document.activeElement);
        const next = tabs[(index + step + tabs.length) % tabs.length];
        selectTab(next);
        next.focus();
    });
}
