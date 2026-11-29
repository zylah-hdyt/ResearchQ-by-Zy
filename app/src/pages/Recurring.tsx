import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeftRight, ArrowDownToLine, ArrowUpRight, ChevronLeft, Plus, Repeat } from 'lucide-react';
import { categoryLabel, useI18n } from '../i18n';
import type { MessageKey } from '../i18n/en';
import type { RecurringRule } from '../data/types';
import { useData } from '../store/DataProvider';
import { EmptyState } from '../components/EmptyState';
import { RecurringForm } from '../components/RecurringForm';
import { formatDate, formatMoney } from '../lib/format';

const ICON = { income: ArrowDownToLine, expense: ArrowUpRight, transfer: ArrowLeftRight } as const;

/** Repeating transactions: salary, rent, subscriptions. Each becomes an ordinary transaction on its date. */
export function Recurring() {
  const { t, lang } = useI18n();
  const { recurring, wallets, categories } = useData();
  const [form, setForm] = useState<RecurringRule | 'new' | null>(null);
  const list = useMemo(() => [...recurring].sort((a, b) => Number(b.active) - Number(a.active) || a.nextDate.localeCompare(b.nextDate)), [recurring]);

  const row = (r: RecurringRule) => {
    const Icon = ICON[r.type];
    const w = wallets.find((x) => x.id === r.walletId);
    const cat = categories.find((c) => c.id === r.categoryId);
    const title = r.description || (r.type === 'transfer' ? t('tx.type.transfer') : categoryLabel(cat, t));
    const sign = r.type === 'income' ? '+' : r.type === 'expense' ? '-' : '';
    return (
      <button key={r.id} type="button" className="list-item" onClick={() => setForm(r)} style={{ opacity: r.active ? 1 : 0.6 }}>
        <span className={`tile ${r.type}`}><Icon size={19} aria-hidden /></span>
        <span className="grow">
          <span className="title" style={{ display: 'block' }}>{title}</span>
          <span className="sub" style={{ display: 'block' }}>
            {t(`rec.freq.${r.frequency}` as MessageKey)} · {w?.name}{r.active ? ` · ${t('rec.nextOn', { date: formatDate(r.nextDate, lang, { day: 'numeric', month: 'short' }) })}` : ''}
          </span>
        </span>
        <span className="num">{sign}{formatMoney(r.amount, w?.currency ?? 'IDR', lang)}</span>
        {!r.active && <span className="chip">{t('rec.paused')}</span>}
      </button>
    );
  };

  return (
    <>
      <div className="page-head">
        <div>
          <Link to="/transactions" className="link small" style={{ display: 'inline-flex', alignItems: 'center', gap: 2 }}><ChevronLeft size={14} aria-hidden />{t('nav.transactions')}</Link>
          <h1>{t('rec.title')}</h1><div className="sub">{t('rec.sub')}</div>
        </div>
        <div className="page-actions"><button className="btn primary" onClick={() => setForm('new')} disabled={wallets.length === 0}><Plus size={16} aria-hidden />{t('rec.add')}</button></div>
      </div>
      {list.length === 0
        ? <EmptyState icon={Repeat} text={wallets.length === 0 ? t('import.noWallet') : t('rec.empty')}>{wallets.length > 0 && <button className="btn primary" onClick={() => setForm('new')}><Plus size={16} aria-hidden />{t('rec.add')}</button>}</EmptyState>
        : <div className="card flush list-pad-sm">{list.map(row)}</div>}
      {form && <RecurringForm initial={form === 'new' ? undefined : form} onClose={() => setForm(null)} />}
    </>
  );
}
