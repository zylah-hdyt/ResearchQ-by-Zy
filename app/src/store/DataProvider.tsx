import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import type { Budget, Category, ExchangeRate, RecurringRule, Transaction, UserData, Wallet } from '../data/types';
import { dataBackend } from '../data';
import { isTransientError } from '../data/backend';
import { useAuth } from '../auth/AuthProvider';
import { useToast } from '../components/Toast';
import { translator, useI18n } from '../i18n';
import { uid } from '../lib/id';
import { dedupe } from '../lib/finance';
import { generateDue } from '../lib/recurring';
import { buildSampleData, sampleIds } from './sample';
import { supabase } from '../lib/supabase';
import { chatEnabled } from '../lib/chatLink';
import { CloudOff } from 'lucide-react';
import { isEmptyChange, sameData, type Change } from './pending';
import { SyncEngine, type Journal, type SyncState } from './sync';

interface DataValue extends UserData {
  saveWallet: (w: Omit<Wallet, 'id' | 'userId' | 'createdAt'> & { id?: string }) => void;
  deleteWallet: (id: string) => boolean;
  saveTransaction: (t: Omit<Transaction, 'id' | 'userId' | 'createdAt'> & { id?: string }) => void;
  deleteTransaction: (id: string) => void;
  /** Put a deleted transaction back exactly as it was (same id), used by Undo. */
  restoreTransaction: (t: Transaction) => void;
  saveBudget: (b: Omit<Budget, 'id' | 'userId' | 'createdAt'> & { id?: string }) => void;
  deleteBudget: (id: string) => void;
  /** Create (no id) or change (id; name and colour only) a category of your own. */
  saveCategory: (c: { id?: string; name: string; type: 'income' | 'expense'; color: string }) => string;
  /** Remove a category of your own. Its transactions move to `moveTo` (required when it is in use); its budgets are removed. */
  deleteCategory: (id: string, moveTo?: string) => boolean;
  /** Add many transactions (and the new categories they use) in one step; returns how many were added. One Undo removes them all. */
  importBatch: (txs: Transaction[], categories: Category[]) => number;
  /** Create (no id) or change a repeating transaction. */
  saveRecurring: (r: Omit<RecurringRule, 'id' | 'userId' | 'createdAt'> & { id?: string }) => void;
  deleteRecurring: (id: string) => void;
  setRates: (r: ExchangeRate[]) => void;
  markNotificationsRead: (ids: string[]) => void;
  loadSample: () => void;
  /** True while any sample record is present. */
  hasSample: boolean;
  /** Remove only the sample records; everything the user entered stays. */
  removeSample: () => void;
  clearAll: () => void;
}

const Ctx = createContext<DataValue | null>(null);

/** Unsaved changes are also kept on this device (per user), so closing the tab or reloading while offline loses nothing. */
function journalFor(userId: string): Journal {
  const key = `myfi.pending.v1:${userId}`;
  return {
    read: () => { try { const s = localStorage.getItem(key); return s ? (JSON.parse(s) as Change) : null; } catch { return null; } },
    write: (c) => { try { if (c && !isEmptyChange(c)) localStorage.setItem(key, JSON.stringify(c)); else localStorage.removeItem(key); } catch { /* storage full or blocked */ } },
  };
}
const EMPTY: UserData = { wallets: [], categories: [], transactions: [], budgets: [], recurring: [], rates: [], readNotifications: [] };

export function DataProvider({ children }: { children: ReactNode }) {
  const { profile } = useAuth();
  const { t } = useI18n();
  const toast = useToast();
  const userId = profile!.userId;
  const [data, setData] = useState<UserData>(EMPTY);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const dataRef = useRef<UserData>(EMPTY);
  const lang = profile!.language;
  const langRef = useRef(lang);
  langRef.current = lang;
  const toastRef = useRef(toast);
  toastRef.current = toast;
  const [sync, setSync] = useState<SyncState>('idle');
  const prevSync = useRef<SyncState>('idle');

  // Saving: every save is "last state on the server → what is on screen", so nothing that failed to save is forgotten.
  const engine = useMemo(() => {
    const e: SyncEngine = new SyncEngine(() => dataRef.current, {
      save: (prev, next) => dataBackend.save(userId, prev, next),
      isTransient: isTransientError,
      journal: journalFor(userId),
      onState: setSync,
      // The server refused it: tell the user and show what is really stored.
      onRejected: (err) => {
        console.error(err);
        toastRef.current(translator(langRef.current)('sync.error'));
        void dataBackend.load(userId).then((d) => { dataRef.current = d; e.setBaseline(d); setData(d); }).catch(() => { /* keep what is shown; the user can reload */ });
      },
    }, EMPTY);
    return e;
  }, [userId]);
  useEffect(() => () => engine.dispose(), [engine]);

  useEffect(() => {
    if (prevSync.current === 'offline' && sync === 'idle') toastRef.current(translator(langRef.current)('sync.saved'));
    prevSync.current = sync;
  }, [sync]);

  // Back online / tab back in front: try the unsaved changes again. Warn before leaving with unsaved changes.
  useEffect(() => {
    const retry = () => engine.retryNow();
    const onVisible = () => { if (document.visibilityState === 'visible') retry(); };
    const warn = (e: BeforeUnloadEvent) => { if (engine.state === 'offline') { e.preventDefault(); e.returnValue = ''; } };
    window.addEventListener('online', retry);
    document.addEventListener('visibilitychange', onVisible);
    window.addEventListener('beforeunload', warn);
    return () => { window.removeEventListener('online', retry); document.removeEventListener('visibilitychange', onVisible); window.removeEventListener('beforeunload', warn); };
  }, [engine]);

  const lastLoad = useRef(Date.now());
  /** True while what is shown is the copy kept on this device because the server could not be reached. */
  const [fromCache, setFromCache] = useState(false);

  const reload = useCallback(async () => {
    setStatus('loading');
    try {
      const d = await dataBackend.load(userId);
      lastLoad.current = Date.now();
      setFromCache(!!dataBackend.lastFromCache);
      // Changes that never reached the server in an earlier visit are put back on top of what was just loaded.
      const recovered = engine.recover(d);
      if (!recovered) engine.setBaseline(d);
      dataRef.current = recovered ?? d;
      setData(recovered ?? d);
      setStatus('ready');
      if (recovered) void engine.flush();
    } catch (e) {
      console.error(e);
      setStatus('error');
    }
  }, [userId, engine]);

  useEffect(() => { void reload(); }, [reload]);

  /** Fetch again without the loading screen. Waits for our own saves first, and never replaces unsaved changes. */
  const refresh = useCallback(async () => {
    await engine.idle();
    if (engine.hasPending()) return;
    try {
      const d = await dataBackend.load(userId);
      lastLoad.current = Date.now();
      setFromCache(!!dataBackend.lastFromCache);
      if (engine.hasPending()) return; // something was changed while loading: keep it
      if (sameData(dataRef.current, d)) { engine.setBaseline(dataRef.current); return; } // nothing new: no re-render
      dataRef.current = d;
      engine.setBaseline(d);
      setData(d);
    } catch (e) { console.error(e); }
  }, [userId, engine]);

  // Changes made on another device (or by chat) show up when you come back to this tab or the connection returns,
  // at most every 15 s so switching tabs back and forth does not reload everything each time.
  useEffect(() => {
    if (status !== 'ready') return;
    const soft = () => { if (document.visibilityState === 'visible' && (fromCache || Date.now() - lastLoad.current > 15_000)) void refresh(); };
    document.addEventListener('visibilitychange', soft);
    window.addEventListener('focus', soft);
    window.addEventListener('online', soft);
    return () => { document.removeEventListener('visibilitychange', soft); window.removeEventListener('focus', soft); window.removeEventListener('online', soft); };
  }, [status, refresh, fromCache]);

  // Messages recorded through chat arrive in the database, not through this app: pick them up live (Realtime on the
  // user's own chat_inbox rows).
  useEffect(() => {
    if (!chatEnabled || !supabase || status !== 'ready') return;
    const channel = supabase.channel(`chat-inbox-${userId}`)
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'chat_inbox' }, (p) => {
        const row = p.new as { status?: string; intent?: string; reply?: string };
        if (row.status !== 'done' || !['transaction', 'transfer', 'undo'].includes(row.intent ?? '')) return;
        const first = (row.reply ?? '').split('\n')[0].replace(/[*_]/g, '');
        void refresh().then(() => toast(first));
      })
      .subscribe();
    return () => { void supabase!.removeChannel(channel); };
  }, [userId, status, refresh, toast]);

  /** Apply a change immediately (optimistic); the sync engine persists it, retrying if the connection is down. */
  const commit = useCallback(
    (fn: (d: UserData) => UserData) => {
      const next = fn(dataRef.current);
      next.transactions = dedupe(next.transactions);
      dataRef.current = next;
      setData(next);
      engine.notify();
    },
    [engine],
  );

  const now = () => new Date().toISOString();

  // Repeating transactions that have fallen due are recorded when the app opens, when it comes back to the front,
  // and when a rule is added or changed. Nothing is written when nothing is due.
  const dueSig = useMemo(() => data.recurring.map((r) => `${r.id}${r.nextDate}${r.active}${r.endDate ?? ''}`).join('|'), [data.recurring]);
  useEffect(() => {
    if (status !== 'ready') return;
    const run = () => {
      const t = new Date();
      const today = `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`;
      const next = generateDue(dataRef.current, today);
      if (next) commit(() => next);
    };
    run();
    const onVisible = () => { if (document.visibilityState === 'visible') run(); };
    document.addEventListener('visibilitychange', onVisible);
    return () => document.removeEventListener('visibilitychange', onVisible);
  }, [status, dueSig, commit]);


  const value = useMemo<DataValue>(
    () => ({
      ...data,
      saveWallet: (w) =>
        commit((d) => {
          if (w.id) return { ...d, wallets: d.wallets.map((x) => (x.id === w.id ? { ...x, ...w, id: x.id } : x)) };
          return { ...d, wallets: [...d.wallets, { ...w, id: uid('w_'), userId, createdAt: now() }] };
        }),
      deleteWallet: (id) => {
        if (dataRef.current.transactions.some((x) => x.walletId === id || x.toWalletId === id)) return false;
        commit((d) => ({ ...d, wallets: d.wallets.filter((w) => w.id !== id), recurring: d.recurring.filter((x) => x.walletId !== id && x.toWalletId !== id) }));
        return true;
      },
      saveTransaction: (tx) =>
        commit((d) => {
          const clean = { ...tx };
          if (clean.type === 'transfer') delete clean.categoryId;
          else {
            delete clean.toWalletId;
            delete clean.toAmount;
          }
          if (tx.id) return { ...d, transactions: d.transactions.map((x) => (x.id === tx.id ? ({ ...x, ...clean, id: x.id } as Transaction) : x)) };
          return { ...d, transactions: [{ ...clean, id: uid('tx_'), userId, createdAt: now() } as Transaction, ...d.transactions] };
        }),
      deleteTransaction: (id) => commit((d) => ({ ...d, transactions: d.transactions.filter((x) => x.id !== id) })),
      restoreTransaction: (tx) => commit((d) => ({ ...d, transactions: [tx, ...d.transactions.filter((x) => x.id !== tx.id)] })),
      saveBudget: (b) =>
        commit((d) => {
          if (b.id) return { ...d, budgets: d.budgets.map((x) => (x.id === b.id ? { ...x, ...b, id: x.id } : x)) };
          return { ...d, budgets: [...d.budgets, { ...b, id: uid('b_'), userId, createdAt: now() }] };
        }),
      deleteBudget: (id) => commit((d) => ({ ...d, budgets: d.budgets.filter((b) => b.id !== id) })),
      saveCategory: (c) => {
        const id = c.id ?? uid('cat_c_');
        commit((d) => {
          if (c.id) return { ...d, categories: d.categories.map((x) => (x.id === c.id && !x.key ? { ...x, name: c.name.trim(), color: c.color } : x)) };
          return { ...d, categories: [...d.categories, { id, userId, name: c.name.trim(), type: c.type, color: c.color }] };
        });
        return id;
      },
      deleteCategory: (id, moveTo) => {
        const cur = dataRef.current;
        const target = cur.categories.find((x) => x.id === id);
        if (!target || target.key) return false; // built-in categories stay
        const used = cur.transactions.some((x) => x.categoryId === id);
        const dest = moveTo ? cur.categories.find((x) => x.id === moveTo && x.type === target.type && x.id !== id) : undefined;
        if (used && !dest) return false;
        commit((d) => ({
          ...d,
          categories: d.categories.filter((x) => x.id !== id),
          transactions: dest ? d.transactions.map((x) => (x.categoryId === id ? { ...x, categoryId: dest.id } : x)) : d.transactions,
          budgets: d.budgets.filter((b) => b.categoryId !== id),
          recurring: d.recurring.map((x) => (x.categoryId === id ? { ...x, categoryId: dest ? dest.id : x.categoryId } : x)),
        }));
        return true;
      },
      importBatch: (txs, cats) => {
        if (!txs.length) return 0;
        const before = dataRef.current;
        commit((d) => ({ ...d, categories: [...d.categories, ...cats], transactions: [...txs, ...d.transactions] }));
        toast(translator(lang)('import.done', { n: txs.length }), { label: translator(lang)('tx.undo'), onClick: () => commit(() => before) });
        return txs.length;
      },
      saveRecurring: (r) =>
        commit((d) => {
          const clean = { ...r, ...(r.type === 'transfer' ? { categoryId: undefined } : { toWalletId: undefined }) };
          if (r.id) return { ...d, recurring: d.recurring.map((x) => (x.id === r.id ? { ...x, ...clean, id: x.id } : x)) };
          return { ...d, recurring: [...d.recurring, { ...clean, id: uid('rr_'), userId, createdAt: now() }] };
        }),
      deleteRecurring: (id) => commit((d) => ({ ...d, recurring: d.recurring.filter((x) => x.id !== id) })),
      setRates: (rates) => commit((d) => ({ ...d, rates })),
      markNotificationsRead: (ids) =>
        commit((d) => ({ ...d, readNotifications: [...new Set([...d.readNotifications, ...ids])] })),
      hasSample: sampleIds(data).size > 0,
      loadSample: () => {
        const before = dataRef.current;
        commit((d) => buildSampleData(userId, profile!.preferredCurrency, d, profile!.language));
        toast(translator(lang)('dash.sampleLoaded'), { label: translator(lang)('tx.undo'), onClick: () => commit(() => before) });
      },
      removeSample: () => {
        commit((d) => {
          const ids = sampleIds(d);
          const keep = (id?: string) => !id || !ids.has(id);
          return {
            ...d,
            wallets: d.wallets.filter((w) => keep(w.id)),
            transactions: d.transactions.filter((x) => keep(x.id) && keep(x.walletId) && keep(x.toWalletId)),
            budgets: d.budgets.filter((b) => keep(b.id)),
          };
        });
        toast(translator(lang)('dash.sampleRemoved'));
      },
      clearAll: () => commit((d) => ({ ...d, wallets: [], transactions: [], budgets: [], recurring: [], readNotifications: [] })),
    }),
    [data, commit, userId, profile],
  );

  if (status !== 'ready') {
    return (
      <div className={status === 'loading' ? '' : 'state'} style={status === 'loading' ? { minHeight: '100%' } : { minHeight: '100%', justifyContent: 'center' }} role={status === 'error' ? 'alert' : 'status'}>
        {status === 'loading' && <span className="sr-only">{t('common.loading')}</span>}
        {status === 'loading' ? (
          <div className="skeleton-page" aria-hidden>
            <div className="sk-row"><div className="sk" style={{ width: 52, height: 52, borderRadius: '50%' }} /><div style={{ flex: 1 }} className="stack"><div className="sk sk-line" style={{ width: '55%' }} /><div className="sk sk-line" style={{ width: '35%' }} /></div></div>
            <div className="sk sk-hero" />
            <div className="sk sk-strip" />
            <div className="sk sk-card" />
          </div>
        ) : (
          <><strong>{t('sync.loadError')}</strong><button className="btn primary" onClick={reload}>{t('export.retry')}</button></>
        )}
      </div>
    );
  }
  return (
    <Ctx.Provider value={value}>
      {children}
      {fromCache && sync !== 'offline' && (
        <div className="sync-bar" role="status">
          <CloudOff size={16} aria-hidden />
          <span>{t('sync.cached')}</span>
          <button onClick={() => void refresh()}>{t('sync.retry')}</button>
        </div>
      )}
      {sync === 'offline' && (
        <div className="sync-bar" role="status">
          <CloudOff size={16} aria-hidden />
          <span>{t('sync.offline')}</span>
          <button onClick={() => engine.retryNow()}>{t('sync.retry')}</button>
        </div>
      )}
    </Ctx.Provider>
  );
}

export function useData() {
  const v = useContext(Ctx);
  if (!v) throw new Error('useData outside DataProvider');
  return v;
}
