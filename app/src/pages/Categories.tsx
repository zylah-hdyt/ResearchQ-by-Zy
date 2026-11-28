import { useMemo, useState } from 'react';
import { Plus } from 'lucide-react';
import { useData } from '../store/DataProvider';
import { categoryLabel, useI18n } from '../i18n';
import type { Category } from '../data/types';
import { CategoryForm } from '../components/CategoryForm';
import { EmptyState } from '../components/EmptyState';
import { Modal } from '../components/Modal';
import { useToast } from '../components/Toast';
import { categoryIcon, fillTile } from '../lib/categoryIcons';
import { Tag } from 'lucide-react';

type Kind = 'expense' | 'income';

/** Manage categories: built-in ones are listed (read-only), your own can be added, renamed, recoloured and removed. */
export function Categories() {
  const { t } = useI18n();
  const toast = useToast();
  const data = useData();
  const [kind, setKind] = useState<Kind>('expense');
  const [form, setForm] = useState<Category | 'new' | null>(null);
  const [removing, setRemoving] = useState<Category | null>(null);
  const usage = useMemo(() => {
    const m = new Map<string, number>();
    for (const x of data.transactions) if (x.categoryId) m.set(x.categoryId, (m.get(x.categoryId) ?? 0) + 1);
    return m;
  }, [data.transactions]);
  const list = data.categories.filter((c) => c.type === kind);
  const mine = list.filter((c) => !c.key), builtIn = list.filter((c) => c.key);

  const row = (c: Category) => {
    const Icon = c.key ? categoryIcon(c) : Tag;
    const n = usage.get(c.id) ?? 0;
    const Tagname = c.key ? 'div' : 'button';
    return (
      <Tagname key={c.id} className="list-item cat-row" {...(c.key ? {} : { type: 'button' as const, onClick: () => setForm(c), 'aria-label': `${t('cat.edit')}: ${categoryLabel(c, t)}` })}>
        <span className="tile" style={fillTile(c.color)}><Icon size={19} strokeWidth={2.2} aria-hidden /></span>
        <span className="grow"><span className="title" style={{ display: 'block' }}>{categoryLabel(c, t)}</span><span className="sub" style={{ display: 'block' }}>{n > 0 ? t('cat.usedBy', { n }) : t('cat.unused')}</span></span>
        {c.key && <span className="chip">{t('cat.builtin')}</span>}
      </Tagname>
    );
  };

  return (
    <>
      <div className="page-head">
        <div><h1>{t('cat.title')}</h1><div className="sub">{t('cat.sub')}</div></div>
        <div className="page-actions"><button className="btn primary" onClick={() => setForm('new')}><Plus size={16} aria-hidden />{t('cat.addShort')}</button></div>
      </div>
      <div className="segmented fill" role="group" aria-label={t('tx.type')}>
        {(['expense', 'income'] as const).map((k) => <button key={k} className={kind === k ? 'on' : ''} aria-pressed={kind === k} onClick={() => setKind(k)}>{t(`tx.type.${k}`)}</button>)}
      </div>

      <section aria-label={t('cat.mine')}>
        <div className="section-head"><h2>{t('cat.mine')}</h2></div>
        {mine.length === 0
          ? <EmptyState icon={Tag} text={t('cat.noneMine')}><button className="btn primary" onClick={() => setForm('new')}><Plus size={16} aria-hidden />{kind === 'income' ? t('cat.addIncome') : t('cat.addExpense')}</button></EmptyState>
          : <div className="card flush list-pad-sm">{mine.map(row)}</div>}
      </section>
      <section aria-label={t('cat.builtin')}>
        <div className="section-head"><h2>{t('cat.builtinTitle')}</h2></div>
        <div className="card flush list-pad-sm">{builtIn.map(row)}</div>
      </section>

      {form && (
        <CategoryForm initial={form === 'new' ? undefined : form} type={kind} onClose={() => setForm(null)}
          footerExtra={form !== 'new' && <button className="btn danger" style={{ marginRight: 'auto' }} onClick={() => { setRemoving(form); setForm(null); }}>{t('common.delete')}</button>} />
      )}
      {removing && <RemoveCategory category={removing} count={usage.get(removing.id) ?? 0} onClose={() => setRemoving(null)} onDone={() => { toast(t('cat.deleted')); setRemoving(null); }} />}
    </>
  );
}

function RemoveCategory({ category, count, onClose, onDone }: { category: Category; count: number; onClose: () => void; onDone: () => void }) {
  const { t } = useI18n();
  const data = useData();
  const others = data.categories.filter((c) => c.type === category.type && c.id !== category.id);
  const budgets = data.budgets.filter((b) => b.categoryId === category.id).length;
  const [dest, setDest] = useState(others.find((c) => c.key === (category.type === 'income' ? 'otherIncome' : 'otherExpense'))?.id ?? others[0]?.id ?? '');
  const go = () => { if (data.deleteCategory(category.id, count > 0 ? dest : undefined)) onDone(); };
  return (
    <Modal title={`${t('cat.deleteTitle')} · ${categoryLabel(category, t)}`} onClose={onClose}
      footer={<><button className="btn" onClick={onClose}>{t('common.cancel')}</button><button className="btn danger" onClick={go} disabled={count > 0 && !dest}>{t('common.delete')}</button></>}>
      <div className="stack">
        <p style={{ margin: 0 }}>{count > 0 ? t('cat.deleteUsed', { n: count }) : t('cat.deleteUnused')}</p>
        {count > 0 && (
          <label className="field">{t('cat.moveTo')}
            <select className="input" value={dest} onChange={(e) => setDest(e.target.value)}>{others.map((c) => <option key={c.id} value={c.id}>{categoryLabel(c, t)}</option>)}</select>
          </label>
        )}
        {budgets > 0 && <div className="banner">{t('cat.deleteBudgets', { n: budgets })}</div>}
      </div>
    </Modal>
  );
}
