import { describe, expect, it } from 'vitest';
import { addPeriod, generateDue, upcoming } from '../lib/recurring';
import { DEFAULT_CATEGORIES } from '../data/seed';
import { changeSet, applyChange, isEmptyChange } from '../store/pending';
import type { RecurringRule, UserData, Wallet } from '../data/types';

const w = (id: string, cur: Wallet['currency'] = 'IDR'): Wallet => ({ id, userId: 'u', name: id, type: 'bank', currency: cur, initialBalance: 0, color: '#000', archived: false, createdAt: '' });
const rule = (o: Partial<RecurringRule> = {}): RecurringRule => ({ id: 'r1', userId: 'u', type: 'expense', walletId: 'w1', categoryId: 'cat_housing', amount: 1_000_000_00, description: 'Sewa', notes: '', frequency: 'monthly', nextDate: '2026-09-31'.replace('31', '30'), anchorDay: 30, active: true, createdAt: '', ...o });
const data = (rules: RecurringRule[]): UserData => ({ wallets: [w('w1'), w('w2')], categories: DEFAULT_CATEGORIES.map((c) => ({ ...c, userId: 'u' })), transactions: [], budgets: [], recurring: rules, rates: [], readNotifications: [] });

describe('addPeriod', () => {
  it('weekly crosses month and year ends', () => {
    expect(addPeriod('2026-12-28', 'weekly', 28)).toBe('2027-01-04');
  });
  it('monthly keeps the day, clamps to short months and comes back', () => {
    expect(addPeriod('2026-01-31', 'monthly', 31)).toBe('2026-02-28');
    expect(addPeriod('2026-02-28', 'monthly', 31)).toBe('2026-03-31');
    expect(addPeriod('2026-12-15', 'monthly', 15)).toBe('2027-01-15');
  });
  it('yearly handles 29 February', () => {
    expect(addPeriod('2028-02-29', 'yearly', 29)).toBe('2029-02-28');
    expect(addPeriod('2031-02-28', 'yearly', 29)).toBe('2032-02-29');
  });
});

describe('generateDue', () => {
  it('records nothing before the date and everything missed after it', () => {
    expect(generateDue(data([rule({ nextDate: '2026-12-25', anchorDay: 25 })]), '2026-11-29')).toBeNull();
    const out = generateDue(data([rule({ nextDate: '2026-09-25', anchorDay: 25 })]), '2026-11-29')!;
    expect(out.transactions.map((t) => t.occurredAt.slice(0, 10)).sort()).toEqual(['2026-09-25', '2026-10-25', '2026-11-25']);
    expect(out.recurring[0].nextDate).toBe('2026-12-25');
    expect(out.transactions[0]).toMatchObject({ type: 'expense', walletId: 'w1', categoryId: 'cat_housing', amount: 1_000_000_00, description: 'Sewa' });
  });
  it('is idempotent: running again adds nothing, and ids are fixed per rule and date', () => {
    const once = generateDue(data([rule({ nextDate: '2026-11-25', anchorDay: 25 })]), '2026-11-29')!;
    expect(generateDue(once, '2026-11-29')).toBeNull();
    expect(once.transactions[0].id).toBe('tx_r_r1_2026-11-25');
    // another device that had not synced yet writes the very same record
    const twin = generateDue(data([rule({ nextDate: '2026-11-25', anchorDay: 25 })]), '2026-11-29')!;
    expect(twin.transactions[0].id).toBe(once.transactions[0].id);
  });
  it('a deleted occurrence stays deleted', () => {
    const once = generateDue(data([rule({ nextDate: '2026-11-25', anchorDay: 25 })]), '2026-11-29')!;
    const deleted = { ...once, transactions: [] };
    expect(generateDue(deleted, '2026-11-30')).toBeNull();
  });
  it('stops at the end date and switches the rule off', () => {
    const out = generateDue(data([rule({ nextDate: '2026-09-25', anchorDay: 25, endDate: '2026-10-25' })]), '2026-11-29')!;
    expect(out.transactions).toHaveLength(2);
    expect(out.recurring[0].active).toBe(false);
  });
  it('transfers carry both accounts; paused rules and rules with a missing account wait', () => {
    const t = generateDue(data([rule({ type: 'transfer', categoryId: undefined, toWalletId: 'w2', nextDate: '2026-11-01', anchorDay: 1, frequency: 'weekly' })]), '2026-11-08')!;
    expect(t.transactions).toHaveLength(2);
    expect(t.transactions[0]).toMatchObject({ type: 'transfer', toWalletId: 'w2', toAmount: 1_000_000_00 });
    expect(generateDue(data([rule({ active: false, nextDate: '2026-11-01' })]), '2026-11-29')).toBeNull();
    expect(generateDue(data([rule({ walletId: 'gone', nextDate: '2026-11-01' })]), '2026-11-29')).toBeNull();
    expect(generateDue(data([rule({ categoryId: 'cat_salary', nextDate: '2026-11-01' })]), '2026-11-29')).toBeNull(); // income category on an expense rule
  });
  it('catches up in bounded steps', () => {
    const out = generateDue(data([rule({ frequency: 'weekly', nextDate: '2020-01-01', anchorDay: 1 })]), '2026-11-29')!;
    expect(out.transactions).toHaveLength(120);
    expect(generateDue(out, '2026-11-29')).not.toBeNull(); // the rest follows on the next run
  });
});

describe('upcoming and the unsaved-changes queue', () => {
  it('lists the dates coming up', () => {
    expect(upcoming(rule({ nextDate: '2026-12-01', anchorDay: 1, frequency: 'weekly' }), '2026-11-29', 16)).toEqual(['2026-12-01', '2026-12-08', '2026-12-15']);
  });
  it('rules survive offline: they are part of the change set and replay onto fresh data', () => {
    const base = data([]);
    const next = data([rule()]);
    const c = changeSet(base, next);
    expect(isEmptyChange(c)).toBe(false);
    expect(applyChange(base, c).recurring).toHaveLength(1);
    expect(applyChange(next, changeSet(next, base)).recurring).toHaveLength(0);
  });
});
