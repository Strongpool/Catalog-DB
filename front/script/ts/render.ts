import { API } from './api.js';
import type { Item } from './api.js';
import { viewsStateLocal } from './stateLocal.js';

export const cardList = document.querySelector<HTMLUListElement>('#card-list')!;

export function render(list: Item[]) {
    cardList.innerHTML = '';
    list.forEach((item) => {
        const idStr = String(item.id);

        const card = document.createElement('li');
        card.className = 'card';
        card.dataset.id = idStr;

        const image = document.createElement('img');
        const title = document.createElement('h2');
        const price = document.createElement('p');
        price.className = 'card-price';
        const viewsEl = document.createElement('p');
        viewsEl.className = 'card-views';

        image.src = API + '/images/' + item.image;
        image.alt = item.title;
        title.textContent = item.title;
        price.textContent = Number(item.price).toFixed(2) + '$';
        viewsEl.textContent = `Просмотры: ${viewsStateLocal[idStr] ?? 0}`;

        card.append(image, title, price, viewsEl);
        cardList.append(card);
    });
}
