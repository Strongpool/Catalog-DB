import type { Item, ViewsMap } from './api.js';

export let itemsLocal: Item[] = [];
export let viewsStateLocal: ViewsMap = {};
export const stateLocal: { query: string; sort: 'none' | 'price' | 'views' } = {
    query: '',
    sort: 'none',
};

export function setItems(items: Item[]) {
    itemsLocal = items;
}

export function setViewsState(views: ViewsMap) {
    viewsStateLocal = views;
}
