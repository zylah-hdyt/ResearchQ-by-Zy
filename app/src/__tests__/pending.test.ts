import { describe, expect, it } from 'vitest';
import { applyChange, changeSet, isEmptyChange, sameData } from '../store/pending';
import type { Category, Transaction, UserData, Wallet } from '../data/types';

const w = (id: string, name = id): Wallet => ({ id, userId: 'u', name, type: 'cash', currency: 'IDR', initialBalance: 0, color: '#000', archived: false, createdAt: '' });
const tx = (id: string, amount = 100): Transaction => ({ id, userId: 'u', type: 'expense', walletId: 'w1', categoryId: 'c', amount, occurredAt: '2026-11-01T10:00', description: id, notes: '', createdAt: '' });
const data = (over: Partial<UserData> = {}): UserData => ({ wallets: [w('w1')], categories: [], transactions: [tx('a'), tx('b')], budgets: [], recurring: [], rates: [], readNotifications: [], ...over });

describe('changeSet / applyChange', () => {
  it('only carries records that changed, matched by id', () => {
    const base = data();
    const target = data({ transactions: [tx('n'), tx('a', 999), tx('b')] }); // added n, edited a
    const c = changeSet(base, target);
    expect(c.next.transactions.map((x) => x.id).sort()).toEqual(['a', 'n']);
    expect(c.prev.transactions.map((x) => x.id)).toEqual(['a']);
    expect(c.next.wallets).toEqual([]);
  });

  it('records deletions as "before" without "after"', () => {
    const c = changeSet(data(), data({ transactions: [tx('a')] }));
    expect(c.prev.transactions.map((x) => x.id)).toEqual(['b']);
    expect(c.next.transactions).toEqual([]);
  });

  it('replays onto freshly loaded data and keeps what someone else changed meanwhile', () => {
    const base = data();
    const mine = changeSet(base, data({ transactions: [tx('n'), tx('a', 999)], wallets: [w('w1'), w('w2')] })); // added n, edited a, deleted b
    const server = data({ transactions: [tx('a'), tx('b'), tx('other')] }); // another device added "other"
    const out = applyChange(server, mine);
    expect(out.transactions.map((x) => x.id).sort()).toEqual(['a', 'n', 'other']); // b deleted, other (from another device) kept
    expect(out.transactions.find((x) => x.id === 'a')!.amount).toBe(999);
    expect(out.wallets.map((x) => x.id).sort()).toEqual(['w1', 'w2']);
  });

  it('replays deletions and is a no-op when nothing changed', () => {
    const base = data();
    const del = changeSet(base, data({ transactions: [tx('a')] }));
    expect(applyChange(base, del).transactions.map((x) => x.id)).toEqual(['a']);
    expect(isEmptyChange(changeSet(base, base))).toBe(true);
  });

  it('notification reads only grow', () => {
    const c = changeSet(data({ readNotifications: ['x'] }), data({ readNotifications: ['x', 'y'] }));
    expect(c.next.readNotifications).toEqual(['y']);
    expect(applyChange(data({ readNotifications: ['z'] }), c).readNotifications.sort()).toEqual(['y', 'z']);
  });
});

const cat = (id: string, name: string): Category => ({ id, userId: 'u', name, type: 'expense', color: '#000' });

describe('categories in the change set', () => {
  it('carries added, renamed and deleted categories of your own', () => {
    const base = data({ categories: [cat('c1', 'Ongkir'), cat('c2', 'Servis')] });
    const target = data({ categories: [cat('c1', 'Ongkos kirim'), cat('c3', 'Baru')] }); // renamed c1, deleted c2, added c3
    const c = changeSet(base, target);
    expect(c.next.categories!.map((x) => x.id).sort()).toEqual(['c1', 'c3']);
    expect(c.prev.categories!.map((x) => x.id).sort()).toEqual(['c1', 'c2']);
    const out = applyChange(data({ categories: [cat('c1', 'Ongkir'), cat('c2', 'Servis'), cat('c9', 'Dari perangkat lain')] }), c);
    expect(out.categories.map((x) => x.id).sort()).toEqual(['c1', 'c3', 'c9']);
    expect(out.categories.find((x) => x.id === 'c1')!.name).toBe('Ongkos kirim');
  });

  it('a stored change from before categories existed still applies', () => {
    const c = changeSet(data(), data({ transactions: [tx('n')] }));
    delete (c.prev as { categories?: unknown }).categories; delete (c.next as { categories?: unknown }).categories;
    expect(applyChange(data({ categories: [cat('c1', 'x')] }), c).categories).toHaveLength(1);
    expect(isEmptyChange(c)).toBe(false);
  });
});

describe('sameData', () => {
  it('ignores order, notices any difference', () => {
    const a = data({ transactions: [tx('a'), tx('b')] });
    expect(sameData(a, data({ transactions: [tx('b'), tx('a')] }))).toBe(true);
    expect(sameData(a, data({ transactions: [tx('a'), tx('b', 5)] }))).toBe(false);
    expect(sameData(a, data({ transactions: [tx('a')] }))).toBe(false);
    expect(sameData(a, data({ transactions: [tx('a'), tx('b')], categories: [cat('c', 'x')] }))).toBe(false);
  });
});
