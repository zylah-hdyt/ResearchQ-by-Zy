import type { SupabaseClient } from '@supabase/supabase-js';
import { DEFAULT_CATEGORIES } from './seed';
import { saveErrorFrom, type DataBackend } from './backend';
import type { Budget, Category, CurrencyCode, ExchangeRate, RecurringRule, Transaction, Wallet } from './types';

const PAGE = 1000;
const CHUNK = 500;

type Row = Record<string, unknown>;

const walletFrom = (r: Row): Wallet => ({
  id: r.id as string, userId: r.user_id as string, name: r.name as string, type: r.type as Wallet['type'],
  currency: r.currency as CurrencyCode, initialBalance: Number(r.initial_balance), color: r.color as string,
  archived: r.archived as boolean, createdAt: r.created_at as string,
});
const recurringTo = (r: RecurringRule, uid: string): Row => ({
  user_id: uid, id: r.id, type: r.type, wallet_id: r.walletId, to_wallet_id: r.toWalletId ?? null, category_id: r.categoryId ?? null,
  amount: r.amount, description: r.description, notes: r.notes, frequency: r.frequency, next_date: r.nextDate, anchor_day: r.anchorDay,
  end_date: r.endDate ?? null, active: r.active,
});
const recurringFrom = (r: Row): RecurringRule => ({
  id: r.id as string, userId: r.user_id as string, type: r.type as RecurringRule['type'], walletId: r.wallet_id as string,
  toWalletId: (r.to_wallet_id as string) ?? undefined, categoryId: (r.category_id as string) ?? undefined, amount: Number(r.amount),
  description: (r.description as string) ?? '', notes: (r.notes as string) ?? '', frequency: r.frequency as RecurringRule['frequency'],
  nextDate: r.next_date as string, anchorDay: Number(r.anchor_day), endDate: (r.end_date as string) ?? undefined, active: !!r.active,
  createdAt: r.created_at as string,
});
const categoryTo = (c: Category, uid: string): Row => ({ user_id: uid, id: c.id, key: c.key ?? null, name: c.name ?? null, type: c.type, color: c.color });
const walletTo = (w: Wallet, uid: string): Row => ({
  user_id: uid, id: w.id, name: w.name, type: w.type, currency: w.currency,
  initial_balance: w.initialBalance, color: w.color, archived: w.archived,
});

const categoryFrom = (r: Row): Category => ({
  id: r.id as string, userId: r.user_id as string, key: (r.key as string) ?? undefined, name: (r.name as string) ?? undefined,
  type: r.type as Category['type'], color: r.color as string,
});

const txFrom = (r: Row): Transaction => ({
  id: r.id as string, userId: r.user_id as string, type: r.type as Transaction['type'],
  walletId: r.wallet_id as string, toWalletId: (r.to_wallet_id as string) ?? undefined,
  categoryId: (r.category_id as string) ?? undefined, amount: Number(r.amount),
  toAmount: r.to_amount == null ? undefined : Number(r.to_amount),
  occurredAt: (r.occurred_at as string).slice(0, 16), description: r.description as string,
  notes: r.notes as string, createdAt: r.created_at as string,
});
const txTo = (t: Transaction, uid: string): Row => ({
  user_id: uid, id: t.id, type: t.type, wallet_id: t.walletId, to_wallet_id: t.toWalletId ?? null,
  category_id: t.categoryId ?? null, amount: t.amount, to_amount: t.toAmount ?? null,
  occurred_at: t.occurredAt, description: t.description, notes: t.notes,
});

const budgetFrom = (r: Row): Budget => ({
  id: r.id as string, userId: r.user_id as string, categoryId: r.category_id as string,
  amount: Number(r.amount), period: ((r.period as string) ?? 'monthly') as Budget['period'], currency: r.currency as CurrencyCode, createdAt: r.created_at as string,
});
const budgetTo = (b: Budget, uid: string): Row => ({
  user_id: uid, id: b.id, category_id: b.categoryId, amount: b.amount, period: b.period, currency: b.currency,
});

const chunks = <T,>(xs: T[], n = CHUNK) => Array.from({ length: Math.ceil(xs.length / n) }, (_, i) => xs.slice(i * n, i * n + n));

/** Entities that differ between two lists, keyed by id. Reference equality first, JSON as fallback. */
function diff<T>(prev: T[], next: T[], key: (x: T) => string) {
  const before = new Map(prev.map((x) => [key(x), x]));
  const after = new Set(next.map(key));
  const upserts = next.filter((x) => {
    const old = before.get(key(x));
    return old !== x && JSON.stringify(old) !== JSON.stringify(x);
  });
  const removed = prev.filter((x) => !after.has(key(x))).map(key);
  return { upserts, removed };
}

export function createSupabaseBackend(db: SupabaseClient): DataBackend {
  async function fetchAll(table: string, order: string): Promise<Row[]> {
    const out: Row[] = [];
    for (let from = 0; ; from += PAGE) {
      const res = await db.from(table).select('*').order(order, { ascending: true }).range(from, from + PAGE - 1);
      const { data } = res;
      const failed = saveErrorFrom(res);
      if (failed) throw failed; // says whether it was the connection (the device copy can stand in) or a refusal
      out.push(...((data ?? []) as Row[]));
      if (!data || data.length < PAGE) break;
    }
    return out;
  }

  // Writes throw a SaveError that says whether retrying later can help (no connection, server busy) or not.
  const written = (res: { error: { message: string; code?: string } | null; status?: number }) => { const e = saveErrorFrom(res); if (e) throw e; };
  const upsert = async (table: string, rows: Row[], onConflict: string) => {
    for (const c of chunks(rows)) written(await db.from(table).upsert(c, { onConflict }));
  };
  const removeIds = async (table: string, uid: string, col: string, ids: string[]) => {
    for (const c of chunks(ids, 200)) written(await db.from(table).delete().eq('user_id', uid).in(col, c));
  };

  return {
    async load(uid) {
      const [w, c, t, b, r, n, rr] = await Promise.all([
        fetchAll('wallets', 'created_at'), fetchAll('categories', 'id'), fetchAll('transactions', 'occurred_at'),
        fetchAll('budgets', 'created_at'), fetchAll('exchange_rates', 'code'), fetchAll('notification_reads', 'notification_key'), fetchAll('recurring_rules', 'created_at'),
      ]);
      // Built-in categories added after an account was created (e.g. business and debts) are created on first load.
      const have = new Set(c.map((x) => x.id as string));
      const missing = DEFAULT_CATEGORIES.filter((x) => !have.has(x.id));
      if (missing.length) {
        const rows = missing.map((x) => ({ user_id: uid, id: x.id, key: x.key, type: x.type, color: x.color }));
        const { error } = await db.from('categories').upsert(rows, { onConflict: 'user_id,id', ignoreDuplicates: true });
        if (!error) c.push(...rows);
        else console.error(error.message);
      }
      return {
        wallets: w.map(walletFrom),
        categories: c.map(categoryFrom),
        transactions: t.map(txFrom).sort((a, b2) => b2.occurredAt.localeCompare(a.occurredAt)),
        budgets: b.map(budgetFrom),
        recurring: rr.map(recurringFrom),
        rates: r.map((x): ExchangeRate => ({ code: x.code as CurrencyCode, rate: Number(x.rate) })),
        readNotifications: n.map((x) => x.notification_key as string),
      };
    },

    async save(uid, prev, next) {
      const cat = diff(prev.categories, next.categories, (x) => x.id);
      const tx = diff(prev.transactions, next.transactions, (x) => x.id);
      const wal = diff(prev.wallets, next.wallets, (x) => x.id);
      const bud = diff(prev.budgets, next.budgets, (x) => x.id);
      const rec = diff(prev.recurring, next.recurring, (x) => x.id);
      const rate = diff(prev.rates, next.rates, (x) => x.code);
      const read = next.readNotifications.filter((x) => !prev.readNotifications.includes(x));

      // Order matters for foreign keys: parents first when adding, children first when removing.
      // Categories: added/renamed before anything uses them; removed last, after their transactions were moved or removed.
      await upsert('categories', cat.upserts.map((x) => categoryTo(x, uid)), 'user_id,id');
      await removeIds('recurring_rules', uid, 'id', rec.removed);
      await removeIds('transactions', uid, 'id', tx.removed);
      await removeIds('budgets', uid, 'id', bud.removed);
      await removeIds('wallets', uid, 'id', wal.removed);
      await upsert('wallets', wal.upserts.map((x) => walletTo(x, uid)), 'user_id,id');
      await upsert('transactions', tx.upserts.map((x) => txTo(x, uid)), 'user_id,id');
      await upsert('budgets', bud.upserts.map((x) => budgetTo(x, uid)), 'user_id,id');
      await upsert('recurring_rules', rec.upserts.map((x) => recurringTo(x, uid)), 'user_id,id');
      await removeIds('categories', uid, 'id', cat.removed);
      await removeIds('exchange_rates', uid, 'code', rate.removed);
      await upsert('exchange_rates', rate.upserts.map((x) => ({ user_id: uid, code: x.code, rate: x.rate })), 'user_id,code');
      await upsert('notification_reads', read.map((k) => ({ user_id: uid, notification_key: k })), 'user_id,notification_key');
    },
  };
}
