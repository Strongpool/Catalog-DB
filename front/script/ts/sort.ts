import { itemsLocal, stateLocal, viewsStateLocal } from './stateLocal.js';
import type { Item } from './api.js';
import { render } from './render.js';

const sortOptions = document.querySelector<HTMLDivElement>('.sort-options')!;

export function toggleSortOptions() {
    sortOptions.classList.toggle('active');
}

export function searchItems(list: Item[], query: string) {
    const q = query.trim().toLowerCase();
    if (!q) return list;
    return list.filter((item) => item.title.toLowerCase().includes(q));
}

export function apply() {
    const list = searchItems(itemsLocal, stateLocal.query).slice().sort((a, b) => {
        if (stateLocal.sort === 'price') return Number(a.price) - Number(b.price);
        if (stateLocal.sort === 'views') return (viewsStateLocal[String(b.id)] ?? 0) - (viewsStateLocal[String(a.id)] ?? 0);
        return 0;
    });
    render(list);
}
