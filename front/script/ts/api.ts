export const API = 'http://127.0.0.1:3000';

export type Item = {
    id: number;
    title: string;
    price: number;
    image: string;
};

/** строка GET /stats — товар + views с JOIN */
export type StatsRow = Item & { views: number };

/** объект: "1" → 3 */
export type ViewsMap = Record<string, number>;

class ApiError extends Error {
    status?: number;
}

async function parse<T>(res: Response): Promise<T> {
    let data: unknown;
    try {
        data = await res.json();
    } catch {
        data = {};
    }

    if (!res.ok) {
        const err = new ApiError((data as any)?.error || 'Ошибка запроса');
        err.status = res.status;
        throw err;
    }

    return data as T;
}

export async function apiItems(): Promise<Item[]> {
    const res = await fetch(API + '/items');
    return parse<Item[]>(res);
}

export async function apiViews(): Promise<ViewsMap> {
    const res = await fetch(API + '/views');
    return parse<ViewsMap>(res);
}

export async function apiIncrementView(id: number): Promise<{ item_id: number; views: number }> {
    const res = await fetch(API + '/views/' + id, { method: 'POST' });
    return parse(res);
}

export async function apiStats(): Promise<StatsRow[]> {
    const res = await fetch(API + '/stats');
    return parse<StatsRow[]>(res);
}
