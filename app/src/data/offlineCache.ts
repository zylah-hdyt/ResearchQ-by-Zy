import type { DataBackend } from './backend';
import { isTransientError } from './backend';
import type { UserData } from './types';

/** Tiny async key-value store. IndexedDB in the browser (a few MB is fine there), memory when it is not available. */
export interface KV {
  get<T>(key: string): Promise<T | undefined>;
  set(key: string, value: unknown): Promise<void>;
  clear(): Promise<void>;
}

export function memoryKV(): KV {
  const m = new Map<string, unknown>();
  return { get: async <T,>(k: string) => m.get(k) as T | undefined, set: async (k, v) => { m.set(k, structuredClone(v)); }, clear: async () => { m.clear(); } };
}

/** IndexedDB; every failure (private mode, storage blocked or full) quietly means "no cache". */
export function idbKV(name = 'myfi-offline'): KV {
  let db: Promise<IDBDatabase | null> | undefined;
  const open = () => (db ??= new Promise<IDBDatabase | null>((resolve) => {
    try {
      const req = indexedDB.open(name, 1);
      req.onupgradeneeded = () => req.result.createObjectStore('kv');
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
      req.onblocked = () => resolve(null);
    } catch { resolve(null); }
  }));
  const run = async <T,>(mode: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest<T>): Promise<T | undefined> => {
    const d = await open();
    if (!d) return undefined;
    return new Promise<T | undefined>((resolve) => {
      try {
        const tx = d.transaction('kv', mode);
        const req = fn(tx.objectStore('kv'));
        tx.oncomplete = () => resolve(req.result);
        tx.onerror = tx.onabort = () => resolve(undefined);
      } catch { resolve(undefined); }
    });
  };
  return {
    get: <T,>(k: string) => run('readonly', (s) => s.get(k)) as Promise<T | undefined>,
    set: async (k, v) => { await run('readwrite', (s) => s.put(v, k)); },
    clear: async () => { await run('readwrite', (s) => s.clear()); },
  };
}

export const defaultKV: KV = typeof indexedDB !== 'undefined' ? idbKV() : memoryKV();

/** Remove everything kept for offline use: on sign-out and account deletion (the device may be shared). */
export const clearOfflineData = () => defaultKV.clear();

/**
 * Keeps the last data seen on this device and serves it when the server cannot be reached (offline, server down),
 * so the app opens with your last known numbers instead of an error. Saves still go to the server (and, when that
 * fails, to the unsaved-changes queue); after a successful save the stored copy is refreshed a moment later.
 * `lastFromCache` tells the app whether what it holds came from the device copy.
 */
export function withOfflineCache(inner: DataBackend, store: KV = defaultKV, delayMs = 1500): DataBackend {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const backend: DataBackend = {
    lastFromCache: false,
    async load(userId) {
      try {
        const d = await inner.load(userId);
        backend.lastFromCache = false;
        void store.set(`data:${userId}`, d);
        return d;
      } catch (e) {
        if (!isTransientError(e)) throw e;
        const cached = await store.get<UserData>(`data:${userId}`);
        if (!cached) throw e;
        backend.lastFromCache = true;
        return { ...cached, recurring: cached.recurring ?? [] }; // copies saved by an older version have no rules
      }
    },
    async save(userId, prev, next) {
      await inner.save(userId, prev, next);
      clearTimeout(timer);
      timer = setTimeout(() => { void store.set(`data:${userId}`, next); }, delayMs);
    },
  };
  return backend;
}
