import type { UserData } from '../data/types';
import { applyChange, changeSet, isEmptyChange, type Change } from './pending';

/** idle = everything is saved · saving = a save is running · offline = a save could not reach the server and will be retried */
export type SyncState = 'idle' | 'saving' | 'offline';

export interface Journal { read(): Change | null; write(c: Change | null): void }

export interface SyncHooks {
  save(prev: UserData, next: UserData): Promise<void>;
  isTransient(e: unknown): boolean;
  onState(s: SyncState): void;
  /** The server refused the change: the caller reloads the real state (and calls setBaseline with it). */
  onRejected(e: unknown): void;
  journal: Journal;
}

const BACKOFF_START = 2000;
const BACKOFF_MAX = 30000;

/**
 * Saves the difference between the last state known to be on the server (the baseline) and what is on screen.
 * Because every save is "baseline → now", a change that could not be saved is never forgotten: the next successful
 * save carries it along with everything that came after. Network failures keep the data and retry with backoff
 * (and on demand); only a refusal from the server rolls the screen back. While unsaved, the difference is also kept
 * on the device so a reload does not lose it.
 */
export class SyncEngine {
  private baseline: UserData;
  private chain: Promise<void> = Promise.resolve();
  private timer: ReturnType<typeof setTimeout> | undefined;
  private attempt = 0;
  private current: SyncState = 'idle';

  constructor(private getCurrent: () => UserData, private hooks: SyncHooks, baseline: UserData) {
    this.baseline = baseline;
  }

  get state(): SyncState { return this.current; }
  /** True while something on screen has not reached the server (saving or waiting to retry). */
  hasPending(): boolean { return this.current !== 'idle' || this.getCurrent() !== this.baseline; }
  setBaseline(d: UserData) { this.baseline = d; }

  /** The journal left by an earlier visit, replayed onto freshly loaded server data; null when there is none. */
  recover(loaded: UserData): UserData | null {
    const c = this.hooks.journal.read();
    if (!c || isEmptyChange(c)) return null;
    this.baseline = loaded;
    return applyChange(loaded, c);
  }

  private set(s: SyncState) { if (s !== this.current) { this.current = s; this.hooks.onState(s); } }

  /** Something changed on screen. While offline this only refreshes the stored difference (the retry timer is running). */
  notify() {
    if (this.current === 'offline') { this.hooks.journal.write(changeSet(this.baseline, this.getCurrent())); return; }
    void this.flush();
  }

  /** Try now (the "Try again" button, the browser coming back online, the tab coming back to the front). */
  retryNow() { if (this.current === 'offline') void this.flush(); }

  flush(): Promise<void> {
    clearTimeout(this.timer);
    this.chain = this.chain.then(() => this.once());
    return this.chain;
  }

  dispose() { clearTimeout(this.timer); }

  /** Resolves when the saves queued so far have finished. */
  idle(): Promise<void> { return this.chain; }

  private async once(): Promise<void> {
    const target = this.getCurrent();
    if (target === this.baseline) { this.hooks.journal.write(null); this.set('idle'); return; }
    this.set(this.current === 'offline' ? 'offline' : 'saving');
    try {
      await this.hooks.save(this.baseline, target);
    } catch (e) {
      if (this.hooks.isTransient(e)) {
        this.hooks.journal.write(changeSet(this.baseline, this.getCurrent()));
        this.set('offline');
        this.attempt++;
        const ms = Math.min(BACKOFF_MAX, BACKOFF_START * 2 ** (this.attempt - 1));
        this.timer = setTimeout(() => { void this.flush(); }, ms);
      } else {
        this.hooks.journal.write(null);
        this.attempt = 0;
        this.set('idle');
        this.hooks.onRejected(e);
      }
      return;
    }
    this.baseline = target;
    this.attempt = 0;
    if (this.getCurrent() !== target) return this.once(); // more changes arrived while saving
    this.hooks.journal.write(null);
    this.set('idle');
  }
}
