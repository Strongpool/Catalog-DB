import { stateLocal, viewsStateLocal } from './stateLocal.js';
import { apply, toggleSortOptions } from './sort.js';
import { apiIncrementView } from './api.js';
import { cardList } from './render.js';
export function bindEvents() {
    const priceFilterButton = document.querySelector('#price-sort');
    const viewsFilterButton = document.querySelector('#views-sort');
    const resetFilterButton = document.querySelector('#reset-sort');
    const selectSortButton = document.querySelector('#select-sort');
    const searchInput = document.querySelector('#search-input');
    const searchButton = document.querySelector('#search-button');
    function handleSearch() {
        stateLocal.query = searchInput.value.trim().toLowerCase();
        apply();
    }
    priceFilterButton.addEventListener('click', () => {
        stateLocal.sort = 'price';
        apply();
    });
    viewsFilterButton.addEventListener('click', () => {
        stateLocal.sort = 'views';
        apply();
    });
    resetFilterButton.addEventListener('click', () => {
        stateLocal.query = '';
        stateLocal.sort = 'none';
        searchInput.value = '';
        apply();
    });
    selectSortButton.addEventListener('click', () => {
        toggleSortOptions();
    });
    searchButton.addEventListener('click', () => {
        handleSearch();
    });
    searchInput.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            handleSearch();
        }
    });
    function paintCardViews(id, count) {
        const viewsEl = cardList.querySelector(`[data-id="${id}"] .card-views`);
        if (viewsEl)
            viewsEl.textContent = `Просмотры: ${count}`;
    }
    cardList.addEventListener('click', async (event) => {
        event.preventDefault();
        const card = event.target.closest('.card');
        if (!card?.dataset.id)
            return;
        const idStr = card.dataset.id;
        const prev = Number(viewsStateLocal[idStr] ?? 0);
        const next = prev + 1;
        const theMostViewed = Math.max(0, ...Object.entries(viewsStateLocal)
            .filter(([id]) => id !== idStr)
            .map(([, count]) => Number(count)));
        viewsStateLocal[idStr] = next;
        const tookTheLead = stateLocal.sort === 'views' && prev <= theMostViewed && next > theMostViewed;
        if (tookTheLead)
            apply();
        else
            paintCardViews(idStr, next);
        try {
            const data = await apiIncrementView(Number(idStr));
            const confirmed = Number(data.views);
            if (confirmed === next)
                return;
            viewsStateLocal[idStr] = confirmed;
            if (stateLocal.sort === 'views')
                apply();
            else
                paintCardViews(idStr, confirmed);
        }
        catch (e) {
            console.error(e);
            viewsStateLocal[idStr] = prev;
            if (tookTheLead)
                apply();
            else
                paintCardViews(idStr, prev);
        }
    });
}
