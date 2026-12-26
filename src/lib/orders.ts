// Guests have no account, so this browser remembers the ids of the orders it placed.
const KEY = 'pgmart-orders';

export function readOrderIds(): string[] {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || '[]');
    return Array.isArray(v) ? v.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function rememberOrder(id: string) {
  try {
    localStorage.setItem(KEY, JSON.stringify([id, ...readOrderIds().filter((x) => x !== id)].slice(0, 20)));
  } catch {}
}
