export const API = 'http://127.0.0.1:3000';
class ApiError extends Error {
}
async function parse(res) {
    let data;
    try {
        data = await res.json();
    }
    catch {
        data = {};
    }
    if (!res.ok) {
        const err = new ApiError(data?.error || 'Ошибка запроса');
        err.status = res.status;
        throw err;
    }
    return data;
}
export async function apiItems() {
    const res = await fetch(API + '/items');
    return parse(res);
}
export async function apiViews() {
    const res = await fetch(API + '/views');
    return parse(res);
}
export async function apiIncrementView(id) {
    const res = await fetch(API + '/views/' + id, { method: 'POST' });
    return parse(res);
}
export async function apiStats() {
    const res = await fetch(API + '/stats');
    return parse(res);
}
