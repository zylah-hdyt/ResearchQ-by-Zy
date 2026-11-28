import { describe, expect, it, vi } from 'vitest';
import { memoryKV, withOfflineCache } from '../data/offlineCache';
import { SaveError, type DataBackend } from '../data/backend';
import type { UserData } from '../data/types';

const d = (n: number) => ({ wallets: Array.from({ length: n }, (_, i) => ({ id: 'w' + i })) }) as unknown as UserData;
const mk = (load: DataBackend['load']): DataBackend => ({ load, save: vi.fn(async () => {}) });

describe('withOfflineCache', () => {
  it('serves the last loaded data when the connection is down', async () => {
    const kv = memoryKV(); let up = true;
    const b = withOfflineCache(mk(async () => { if (!up) throw new SaveError('x', true); return d(2); }), kv, 0);
    expect((await b.load('u')).wallets).toHaveLength(2);
    expect(b.lastFromCache).toBe(false);
    await new Promise((r) => setTimeout(r, 5));
    up = false;
    expect((await b.load('u')).wallets).toHaveLength(2);
    expect(b.lastFromCache).toBe(true);
  });
  it('throws when there is no copy or the failure is a real refusal', async () => {
    const t = withOfflineCache(mk(async () => { throw new SaveError('x', true); }), memoryKV(), 0);
    await expect(t.load('u')).rejects.toThrow();
    const kv = memoryKV(); await kv.set('data:u', d(1));
    const r = withOfflineCache(mk(async () => { throw new SaveError('denied', false); }), kv, 0);
    await expect(r.load('u')).rejects.toThrow('denied');
  });
  it('keeps users apart and refreshes the copy after a save', async () => {
    const kv = memoryKV(); const inner = mk(async () => d(1));
    const b = withOfflineCache(inner, kv, 0);
    await b.save('u', d(1), d(3));
    await new Promise((r) => setTimeout(r, 5));
    expect((await kv.get<UserData>('data:u'))!.wallets).toHaveLength(3);
    expect(await kv.get('data:other')).toBeUndefined();
    await kv.clear();
    expect(await kv.get('data:u')).toBeUndefined();
  });
});
