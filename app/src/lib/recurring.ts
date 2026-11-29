import type { Frequency, RecurringRule, Transaction, UserData } from '../data/types';

const pad = (n: number) => String(n).padStart(2, '0');
const daysIn = (y: number, m: number) => new Date(Date.UTC(y, m, 0)).getUTCDate(); // m is 1-based
const fmt = (y: number, m: number, d: number) => `${y}-${pad(m)}-${pad(d)}`;

/** The date after `date` in the series. Monthly and yearly keep to `anchorDay`, clamped to the length of the month. */
export function addPeriod(date: string, frequency: Frequency, anchorDay: number): string {
  const [y, m, d] = date.split('-').map(Number);
  if (frequency === 'weekly') {
    const t = new Date(Date.UTC(y, m - 1, d + 7));
    return fmt(t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate());
  }
  const ny = frequency === 'yearly' ? y + 1 : m === 12 ? y + 1 : y;
  const nm = frequency === 'yearly' ? m : m === 12 ? 1 : m + 1;
  return fmt(ny, nm, Math.min(anchorDay, daysIn(ny, nm)));
}

export const ruleTxId = (ruleId: string, date: string) => `tx_r_${ruleId}_${date}`;
export const isRecurringTxId = (id: string) => id.startsWith('tx_r_');

/** Most dates handled for one rule in one go (a weekly rule started two years ago is caught up over a few opens). */
export const MAX_CATCH_UP = 120;

/**
 * Record everything that has fallen due up to `today` (YYYY-MM-DD). Returns null when nothing is due.
 * Ids are fixed per rule and date, so two devices doing this at once write the same records, and a transaction you
 * deleted stays deleted (the rule has already moved past its date). A rule whose account or category is gone waits.
 */
export function generateDue(data: UserData, today: string, nowIso = new Date().toISOString()): UserData | null {
  if (!data.recurring.length) return null;
  const wallets = new Set(data.wallets.map((w) => w.id));
  const cats = new Map(data.categories.map((c) => [c.id, c.type]));
  const txs: Transaction[] = [];
  let changed = false;
  const recurring = data.recurring.map((r): RecurringRule => {
    if (!r.active) return r;
    const valid = wallets.has(r.walletId) && (r.type === 'transfer' ? !!r.toWalletId && wallets.has(r.toWalletId) : cats.get(r.categoryId ?? '') === r.type);
    if (!valid) return r;
    let next = r.nextDate, n = 0;
    while (next <= today && (!r.endDate || next <= r.endDate) && n < MAX_CATCH_UP) {
      txs.push({
        id: ruleTxId(r.id, next), userId: r.userId, type: r.type, walletId: r.walletId, amount: r.amount,
        occurredAt: `${next}T08:00`, description: r.description, notes: r.notes, createdAt: nowIso,
        ...(r.type === 'transfer' ? { toWalletId: r.toWalletId, toAmount: r.amount } : { categoryId: r.categoryId }),
      });
      next = addPeriod(next, r.frequency, r.anchorDay);
      n++;
    }
    const finished = !!r.endDate && next > r.endDate;
    if (!n && !(finished && r.active)) return r;
    changed = true;
    return { ...r, nextDate: next, active: !finished };
  });
  if (!changed) return null;
  const have = new Set(data.transactions.map((t) => t.id));
  const fresh = txs.filter((t) => !have.has(t.id));
  return { ...data, recurring, transactions: [...fresh, ...data.transactions].sort((a, b) => b.occurredAt.localeCompare(a.occurredAt)) };
}

/** Occurrences of a rule in the next `days` days, for the "coming up" line. */
export function upcoming(r: RecurringRule, from: string, days: number): string[] {
  if (!r.active) return [];
  const limit = addDays(from, days);
  const out: string[] = [];
  let d = r.nextDate;
  while (d <= limit && (!r.endDate || d <= r.endDate) && out.length < 20) { if (d >= from) out.push(d); d = addPeriod(d, r.frequency, r.anchorDay); }
  return out;
}

export function addDays(date: string, n: number): string {
  const [y, m, d] = date.split('-').map(Number);
  const t = new Date(Date.UTC(y, m - 1, d + n));
  return fmt(t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate());
}
