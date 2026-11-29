import { useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle, Download, FileUp, Wallet as WalletIcon } from 'lucide-react';
import { categoryLabel, useI18n } from '../i18n';
import type { MessageKey } from '../i18n/en';
import { useData } from '../store/DataProvider';
import { useAuth } from '../auth/AuthProvider';
import { EmptyState } from '../components/EmptyState';
import { buildImport, MAX_ROWS, templateCsv, type Table } from '../lib/importer';
import { ImportFileError, readTable } from '../lib/importFile';
import { downloadBlob } from '../export/share';
import { formatMoney } from '../lib/format';

/** Bring in records from a CSV or Excel file: read, check every row, show what will happen, then add them in one step. */
export function ImportPage() {
  const { t, lang } = useI18n();
  const { profile } = useAuth();
  const data = useData();
  const nav = useNavigate();
  const input = useRef<HTMLInputElement>(null);
  const [table, setTable] = useState<Table | null>(null);
  const [fileName, setFileName] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const wallets = data.wallets.filter((w) => !w.archived);
  const [walletId, setWalletId] = useState('');
  const [create, setCreate] = useState(true);
  const defaultWalletId = wallets.some((w) => w.id === walletId) ? walletId : wallets[0]?.id ?? '';

  const result = useMemo(
    () => (table ? buildImport(table, { userId: profile!.userId, wallets: data.wallets, categories: data.categories, transactions: data.transactions, defaultWalletId, createCategories: create }) : null),
    [table, data.wallets, data.categories, data.transactions, defaultWalletId, create, profile],
  );

  const pick = async (file: File | undefined) => {
    if (!file) return;
    setError(''); setBusy(true);
    try { setTable(await readTable(file)); setFileName(file.name); }
    catch (e) { setTable(null); setError(t(`import.err.${e instanceof ImportFileError ? e.code : 'format'}` as MessageKey)); }
    finally { setBusy(false); if (input.current) input.current.value = ''; }
  };

  if (wallets.length === 0) {
    return (
      <>
        <div className="page-head"><div><h1>{t('import.title')}</h1></div></div>
        <EmptyState icon={WalletIcon} text={t('import.noWallet')}><Link className="btn primary" to="/accounts">{t('import.toAccounts')}</Link></EmptyState>
      </>
    );
  }

  const fatal = result && (result.missing.length || result.tooMany)
    ? [result.tooMany && t('import.err.many', { max: MAX_ROWS.toLocaleString(lang) }), result.missing.includes('date') && t('import.err.missingDate'), result.missing.includes('amount') && t('import.err.missingAmount')].filter(Boolean).join(' ')
    : '';
  const ready = result?.rows.filter((r) => r.status === 'ready') ?? [];
  const problems = result?.rows.filter((r) => r.status === 'error') ?? [];
  const money = (id: string, minor: number) => { const w = data.wallets.find((x) => x.id === id); return formatMoney(minor, w?.currency ?? 'IDR', lang); };

  const go = () => {
    if (!result) return;
    data.importBatch(ready.map((r) => r.tx!), result.newCategories);
    nav('/transactions');
  };

  return (
    <>
      <div className="page-head">
        <div><h1>{t('import.title')}</h1><div className="sub">{t('import.sub')}</div></div>
        <div className="page-actions">
          <button className="btn" onClick={() => downloadBlob(new Blob([templateCsv(lang)], { type: 'text/csv;charset=utf-8' }), `myfi-import-${lang}.csv`)}><Download size={16} aria-hidden />{t('import.template')}</button>
        </div>
      </div>

      <section className="card" aria-label={t('import.choose')}>
        <input ref={input} type="file" accept=".csv,.txt,.tsv,.xlsx,text/csv" hidden aria-label={t('import.choose')} onChange={(e) => void pick(e.target.files?.[0])} />
        <button className="btn primary" onClick={() => input.current?.click()} disabled={busy}><FileUp size={16} aria-hidden />{table ? t('import.another') : t('import.choose')}</button>
        <p className="muted small" style={{ marginTop: 10 }}>{fileName || t('import.drop', { max: MAX_ROWS.toLocaleString(lang) })}</p>
        {error && <p className="field-error" role="alert"><AlertCircle size={14} aria-hidden /> {error}</p>}
        {fatal && <p className="field-error" role="alert"><AlertCircle size={14} aria-hidden /> {fatal}</p>}
      </section>

      {result && !fatal && (
        <>
          <section className="card stack">
            <label className="field">{t('import.account')}
              <select className="input" value={defaultWalletId} onChange={(e) => setWalletId(e.target.value)}>
                {wallets.map((w) => <option key={w.id} value={w.id}>{w.name} ({w.currency})</option>)}
              </select>
            </label>
            <label className="check"><input type="checkbox" checked={create} onChange={(e) => setCreate(e.target.checked)} /> <span>{t('import.newCats')}<span className="muted small" style={{ display: 'block' }}>{t('import.newCatsHint')}</span></span></label>
          </section>

          <section className="card" aria-live="polite">
            <dl className="import-counts">
              <div><dt>{t('import.ready')}</dt><dd data-testid="n-ready">{result.counts.ready}</dd></div>
              <div><dt>{t('import.dupes')}</dt><dd data-testid="n-dupe">{result.counts.duplicate}</dd></div>
              <div><dt>{t('import.errors')}</dt><dd data-testid="n-error">{result.counts.error}</dd></div>
            </dl>
            {result.newCategories.length > 0 && <p className="muted small">{t('import.newCatCount', { n: result.newCategories.length })}: {result.newCategories.map((c) => categoryLabel(c, t)).join(', ')}</p>}
            {ready.length === 0 && <p className="muted">{t('import.nothing')}</p>}
          </section>

          {ready.length > 0 && (
            <section className="card flush list-pad-sm" aria-label={t('import.preview')}>
              <div className="card-head" style={{ padding: "16px 16px 4px" }}><h2>{t("import.preview")}</h2></div>
              {ready.slice(0, 5).map((r) => (
                <div key={r.line} className="list-item">
                  <span className="grow"><span className="title" style={{ display: 'block' }}>{r.tx!.description || t(`tx.type.${r.tx!.type}`)}</span><span className="sub" style={{ display: 'block' }}>{r.tx!.occurredAt.slice(0, 10)} · {t(`tx.type.${r.tx!.type}`)}</span></span>
                  <span className="num">{money(r.tx!.walletId, r.tx!.amount)}</span>
                </div>
              ))}
            </section>
          )}

          {problems.length > 0 && (
            <section className="card" aria-label={t('import.problems')}>
              <div className="card-head"><h2>{t('import.problems')}</h2></div>
              <ul className="import-problems">
                {problems.slice(0, 20).map((r) => <li key={r.line}><strong>{t('import.line', { n: r.line })}</strong>: {t(`import.reason.${r.reason}` as MessageKey)}{r.detail ? ` (${r.detail})` : ''}</li>)}
                {problems.length > 20 && <li className="muted">+{problems.length - 20}</li>}
              </ul>
            </section>
          )}

          <div className="import-go"><button className="btn primary" disabled={ready.length === 0} onClick={go}>{t('import.go', { n: ready.length })}</button></div>
        </>
      )}
    </>
  );
}
