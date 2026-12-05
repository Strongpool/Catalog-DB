import { apiStats } from './api.js';
import { setItems, setViewsState } from './stateLocal.js';
import { apply } from './sort.js';
import { bindEvents } from './events.js';
import { cardList } from './render.js';

async function init() {
    try {
        const rows = await apiStats();
        setItems(rows.map(({ views: _v, ...item }) => item));
        setViewsState(
            Object.fromEntries(rows.map((r) => [String(r.id), r.views]))
        );
        apply();
    } catch (e) {
        console.error('Ошибка загрузки данных:', e);
        cardList.innerHTML = '<li style="color:red">Не удалось загрузить данные</li>';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    bindEvents();
    init();
});
