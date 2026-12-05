export let itemsLocal = [];
export let viewsStateLocal = {};
export const stateLocal = {
    query: '',
    sort: 'none',
};
export function setItems(items) {
    itemsLocal = items;
}
export function setViewsState(views) {
    viewsStateLocal = views;
}
