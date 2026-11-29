import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { SyncEngine, type Journal, type SyncState } from '../store/sync';
import { applyChange, type Change } from '../store/pending';
import { SaveError, isTransientError, saveErrorFrom } from '../data/backend';
import type { Transaction, UserData } from '../data/types';

const tx = (id: string): Transaction => ({ id, userId: 'u', type: 'expense', walletId: 'w1', categoryId: 'c', amount: 100, occurredAt: '2026-11-01T10:00', description: id, notes: '', createdAt: '' });
const state = (ids: string[]): UserData => ({ wallets: [], categories: [], transactions: ids.map(tx), budgets: [], recurring: [], rates: [], readNotifications: [] });
const ids = (d: UserData) => d.transactions.map((x) => x.id);

function setup() {
  let current = state(['a']);
  const saved: [string[], string[]][] = [];
  const states: SyncState[] = [];
  let failWith: unknown = null;
  let stored: Change | null = null;
  const journal: Journal = { read: () => stored, write: (c) => { stored = c; } };
  const rejected: unknown[] = [];
  const engine = new SyncEngine(() => current, {
    save: async (prev, next) => { if (failWith) throw failWith; saved.push([ids(prev), ids(next)]); },
    isTransient: isTransientError,
    onState: (s) => states.push(s),
    onRejected: (e) => rejected.push(e),
    journal,
  }, current);
  return {
    engine, saved, states, rejected,
    set: (next: UserData) => { current = next; engine.notify(); },
    fail: (e: unknown) => { failWith = e; },
    stored: () => stored,
  };
}

describe('SyncEngine', () => {
  beforeEach(() => { vi.useFakeTimers(); Object.defineProperty(globalThis, 'navigator', { value: { onLine: true }, configurable: true }); });
  afterEach(() => vi.useRealTimers());

  it('saves baseline → what is on screen and goes back to idle', async () => {
    const t = setup();
    t.set(state(['a', 'b']));
    await t.engine.idle();
    expect(t.saved).toEqual([[['a'], ['a', 'b']]]);
    expect(t.engine.state).toBe('idle');
    expect(t.engine.hasPending()).toBe(false);
  });

  it('a lost connection keeps the data, goes offline, and retries with backoff until it works', async () => {
    const t = setup();
    t.fail(new SaveError('down', true));
    t.set(state(['a', 'b']));
    await t.engine.idle();
    expect(t.engine.state).toBe('offline');
    expect(t.engine.hasPending()).toBe(true);
    expect(t.stored()?.next.transactions.map((x) => x.id)).toEqual(['b']);
    await vi.advanceTimersByTimeAsync(2000); // first retry fails again
    await vi.advanceTimersByTimeAsync(3999); // backoff doubled to 4 s: not yet
    expect(t.saved).toEqual([]);
    t.fail(null);
    await vi.advanceTimersByTimeAsync(1);
    expect(t.saved).toEqual([[['a'], ['a', 'b']]]);
    expect(t.engine.state).toBe('idle');
    expect(t.stored()).toBeNull();
    expect(t.rejected).toEqual([]);
  });

  it('changes made while offline are all carried by the next successful save', async () => {
    const t = setup();
    t.fail(new SaveError('down', true));
    t.set(state(['a', 'b']));
    await t.engine.idle();
    t.set(state(['a', 'b', 'c'])); // second change while offline
    expect(t.stored()?.next.transactions.map((x) => x.id).sort()).toEqual(['b', 'c']);
    t.fail(null);
    t.engine.retryNow();
    await t.engine.idle();
    expect(t.saved).toEqual([[['a'], ['a', 'b', 'c']]]); // one save with both, relative to the last good state
  });

  it('the Try again button and "back online" retry immediately', async () => {
    const t = setup();
    t.fail(new SaveError('down', true));
    t.set(state(['a', 'x']));
    await t.engine.idle();
    t.fail(null);
    t.engine.retryNow();
    await t.engine.idle();
    expect(t.engine.state).toBe('idle');
    expect(t.saved).toHaveLength(1);
  });

  it('a refusal from the server is not retried; the caller is told to reload the real state', async () => {
    const t = setup();
    t.fail(new SaveError('violates check constraint', false));
    t.set(state(['a', 'bad']));
    await t.engine.idle();
    expect(t.rejected).toHaveLength(1);
    expect(t.engine.state).toBe('idle');
    await vi.advanceTimersByTimeAsync(60_000);
    expect(t.saved).toEqual([]);
    expect(t.stored()).toBeNull();
  });

  it('the stored difference restores unsaved changes on the next visit, on top of what the server has', async () => {
    const t = setup();
    t.fail(new SaveError('down', true));
    t.set(state(['a', 'mine']));
    await t.engine.idle();
    const journal = t.stored()!;
    // "next visit": a fresh engine, server data meanwhile gained "theirs"
    const server = state(['a', 'theirs']);
    const fresh = new SyncEngine(() => server, { save: async () => {}, isTransient: () => false, onState: () => {}, onRejected: () => {}, journal: { read: () => journal, write: () => {} } }, server);
    const recovered = fresh.recover(server)!;
    expect(ids(recovered).sort()).toEqual(['a', 'mine', 'theirs']);
    expect(ids(applyChange(server, journal)).sort()).toEqual(['a', 'mine', 'theirs']);
  });

  it('backoff is capped at 30 s', async () => {
    const t = setup();
    t.fail(new SaveError('down', true));
    t.set(state(['a', 'b']));
    await t.engine.idle();
    for (let i = 0; i < 8; i++) await vi.advanceTimersByTimeAsync(30_000);
    t.fail(null);
    await vi.advanceTimersByTimeAsync(30_000);
    expect(t.engine.state).toBe('idle'); // recovered within one capped interval
  });
});

describe('error classification', () => {
  it('network trouble and busy servers are transient; database refusals are not', () => {
    expect(saveErrorFrom({ error: { message: 'TypeError: Failed to fetch' }, status: 0 })!.transient).toBe(true);
    expect(saveErrorFrom({ error: { message: 'x', code: '' }, status: 503 })!.transient).toBe(true);
    expect(saveErrorFrom({ error: { message: 'x', code: '' }, status: 429 })!.transient).toBe(true);
    expect(saveErrorFrom({ error: { message: 'dup', code: '23505' }, status: 409 })!.transient).toBe(false);
    expect(saveErrorFrom({ error: { message: 'rls', code: '42501' }, status: 403 })!.transient).toBe(false);
    expect(saveErrorFrom({ error: null, status: 200 })).toBeNull();
  });

  it('isTransientError understands the error types and being offline', () => {
    Object.defineProperty(globalThis, 'navigator', { value: { onLine: true }, configurable: true });
    expect(isTransientError(new SaveError('x', true))).toBe(true);
    expect(isTransientError(new SaveError('x', false))).toBe(false);
    expect(isTransientError(new TypeError('Failed to fetch'))).toBe(true);
    expect(isTransientError(new Error('boom'))).toBe(false);
    Object.defineProperty(globalThis, 'navigator', { value: { onLine: false }, configurable: true });
    expect(isTransientError(new Error('anything'))).toBe(true);
  });
});
