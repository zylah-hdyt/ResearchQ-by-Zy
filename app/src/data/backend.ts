import type { UserData } from './types';

/** Persistence for a signed-in user's financial data. */
export interface DataBackend {
  load(userId: string): Promise<UserData>;
  /** Persist the change from `prev` to `next`. Rejects if the change could not be saved. */
  save(userId: string, prev: UserData, next: UserData): Promise<void>;
  /** Set by backends that can serve a device copy: true when the last load came from it (offline). */
  lastFromCache?: boolean;
}

/** A save that failed. `transient` = worth retrying later (no connection, server busy); otherwise the server refused it. */
export class SaveError extends Error {
  constructor(message: string, readonly transient: boolean) {
    super(message);
    this.name = 'SaveError';
  }
}

/** True when retrying the same save later can succeed: lost connection, timeouts, 429/5xx, expired session. */
export function isTransientError(e: unknown): boolean {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return true;
  if (e instanceof SaveError) return e.transient;
  return e instanceof TypeError && /fetch|network|load failed|connection/i.test(e.message);
}

/** Classify a Postgrest/network result: no database error code means the request never got an answer. */
export function saveErrorFrom(res: { error: { message: string; code?: string } | null; status?: number }): SaveError | null {
  const e = res.error;
  if (!e) return null;
  const status = res.status ?? 0;
  const dbCode = typeof e.code === 'string' && /^(?:[0-9A-Z]{5}|PGRST\d+)$/.test(e.code) && !/^PGRST30[0-9]$/.test(e.code);
  const transient = status === 0 || status === 401 || status === 408 || status === 429 || status >= 500 || !dbCode;
  return new SaveError(e.message, transient);
}
