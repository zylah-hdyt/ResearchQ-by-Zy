import type { Category, ExchangeRate, RecurringRule, Transaction, UserData, Wallet, Budget } from '../data/types';

/**
 * The records that differ between two states, split into "before" and "after" halves. Stored on the device while a
 * save cannot reach the server, and replayed onto freshly loaded data once it can: wallets, transactions, budgets and
 * rates are matched by id (code for rates); notification reads only ever grow.
 */
export interface Change {
  prev: { wallets: Wallet[]; transactions: Transaction[]; budgets: Budget[]; rates: ExchangeRate[]; readNotifications: string[]; categories?: Category[]; recurring?: RecurringRule[] };
  next: { wallets: Wallet[]; transactions: Transaction[]; budgets: Budget[]; rates: ExchangeRate[]; readNotifications: string[]; categories?: Category[]; recurring?: RecurringRule[] };
}

type Slice<T> = { prev: T[]; next: T[] };

function slice<T>(base: T[], target: T[], key: (x: T) => string): Slice<T> {
  const before = new Map(base.map((x) => [key(x), x]));
  const after = new Map(target.map((x) => [key(x), x]));
  const prev: T[] = [], next: T[] = [];
  for (const [k, x] of after) {
    const old = before.get(k);
    if (old === x) continue;
    if (old !== undefined && JSON.stringify(old) === JSON.stringify(x)) continue;
    next.push(x);
    if (old !== undefined) prev.push(old);
  }
  for (const [k, x] of before) if (!after.has(k)) prev.push(x);
  return { prev, next };
}

export function changeSet(base: UserData, target: UserData): Change {
  const w = slice(base.wallets, target.wallets, (x) => x.id);
  const t = slice(base.transactions, target.transactions, (x) => x.id);
  const b = slice(base.budgets, target.budgets, (x) => x.id);
  const r = slice(base.rates, target.rates, (x) => x.code);
  const c = slice(base.categories, target.categories, (x) => x.id);
  const rr = slice(base.recurring ?? [], target.recurring ?? [], (x) => x.id);
  const seen = new Set(base.readNotifications);
  return {
    prev: { wallets: w.prev, transactions: t.prev, budgets: b.prev, rates: r.prev, readNotifications: [], categories: c.prev, recurring: rr.prev },
    next: { wallets: w.next, transactions: t.next, budgets: b.next, rates: r.next, readNotifications: target.readNotifications.filter((x) => !seen.has(x)), categories: c.next, recurring: rr.next },
  };
}

export const isEmptyChange = (c: Change) =>
  (['wallets', 'transactions', 'budgets', 'rates', 'readNotifications', 'categories', 'recurring'] as const).every((k) => (c.prev[k]?.length ?? 0) === 0 && (c.next[k]?.length ?? 0) === 0);

function merge<T>(current: T[], prev: T[], next: T[], key: (x: T) => string): T[] {
  const gone = new Set(prev.map(key));
  const put = new Map(next.map((x) => [key(x), x]));
  gone.forEach((k) => { if (!put.has(k)) put.set(k, undefined as unknown as T); });
  const out: T[] = [];
  const used = new Set<string>();
  for (const x of current) {
    const k = key(x);
    if (!put.has(k)) { out.push(x); continue; }
    used.add(k);
    const repl = put.get(k);
    if (repl !== undefined) out.push(repl);
  }
  for (const x of next) if (!used.has(key(x))) out.unshift(x); // new records first, like a fresh entry
  return out;
}

const sameKeyed = <T,>(a: T[], b: T[], key: (x: T) => string) => {
  if (a.length !== b.length) return false;
  const m = new Map(b.map((x) => [key(x), x]));
  return a.every((x) => { const y = m.get(key(x)); return y === x || (y !== undefined && JSON.stringify(y) === JSON.stringify(x)); });
};

/** Same content, whatever the order (a reload sorts differently from what was typed in). */
export function sameData(a: UserData, b: UserData): boolean {
  return sameKeyed(a.transactions, b.transactions, (x) => x.id) && sameKeyed(a.wallets, b.wallets, (x) => x.id)
    && sameKeyed(a.budgets, b.budgets, (x) => x.id) && sameKeyed(a.categories, b.categories, (x) => x.id) && sameKeyed(a.recurring ?? [], b.recurring ?? [], (x) => x.id)
    && sameKeyed(a.rates, b.rates, (x) => x.code) && a.readNotifications.length === b.readNotifications.length
    && a.readNotifications.every((x) => b.readNotifications.includes(x));
}

/** Replay a stored change onto `data` (typically just loaded from the server). Anything else in `data` is kept. */
export function applyChange(data: UserData, c: Change): UserData {
  return {
    ...data,
    wallets: merge(data.wallets, c.prev.wallets, c.next.wallets, (x) => x.id),
    transactions: merge(data.transactions, c.prev.transactions, c.next.transactions, (x) => x.id),
    budgets: merge(data.budgets, c.prev.budgets, c.next.budgets, (x) => x.id),
    rates: merge(data.rates, c.prev.rates, c.next.rates, (x) => x.code),
    recurring: merge(data.recurring ?? [], c.prev.recurring ?? [], c.next.recurring ?? [], (x) => x.id),
    categories: merge(data.categories, c.prev.categories ?? [], c.next.categories ?? [], (x) => x.id),
    readNotifications: [...new Set([...data.readNotifications, ...c.next.readNotifications])],
  };
}
