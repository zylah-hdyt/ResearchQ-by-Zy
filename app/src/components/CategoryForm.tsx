import { useState } from 'react';
import type { Category } from '../data/types';
import { useData } from '../store/DataProvider';
import { categoryLabel, useI18n } from '../i18n';
import { useToast } from './Toast';
import { Modal } from './Modal';

export const CATEGORY_COLORS = ['#1d4ed8', '#0891b2', '#0d9488', '#15803d', '#65a30d', '#ca8a04', '#ea580c', '#dc2626', '#be185d', '#7c3aed', '#4f46e5', '#475569'];
export const CATEGORY_NAME_MAX = 40;

/**
 * Create or edit a category of your own. Name and colour can be changed later; the type (income / expense) is fixed
 * once it exists because transactions already depend on it. `onSaved` receives the id (the transaction form uses it
 * to select the new category).
 */
export function CategoryForm({ initial, type: fixedType, onClose, onSaved, footerExtra }: {
  initial?: Category; type?: 'income' | 'expense'; onClose: () => void; onSaved?: (id: string) => void; footerExtra?: React.ReactNode;
}) {
  const { t } = useI18n();
  const toast = useToast();
  const { categories, saveCategory } = useData();
  const type = initial?.type ?? fixedType ?? 'expense';
  const [name, setName] = useState(initial?.name ?? '');
  const [color, setColor] = useState(initial?.color ?? CATEGORY_COLORS[0]);
  const [err, setErr] = useState<string | null>(null);

  const submit = () => {
    const clean = name.trim().replace(/\s+/g, ' ');
    if (!clean) return setErr(t('cat.err.name'));
    const taken = categories.some((c) => c.type === type && c.id !== initial?.id && categoryLabel(c, t).trim().toLowerCase() === clean.toLowerCase());
    if (taken) return setErr(t('cat.err.exists'));
    const id = saveCategory({ id: initial?.id, name: clean, type, color });
    toast(t('common.saved'));
    onSaved?.(id);
    onClose();
  };

  return (
    <Modal title={initial ? t('cat.edit') : type === 'income' ? t('cat.addIncome') : t('cat.addExpense')} onClose={onClose}
      footer={<>
        {footerExtra}
        <button className="btn" onClick={onClose}>{t('common.cancel')}</button>
        <button className="btn primary" onClick={submit}>{t('common.save')}</button>
      </>}>
      <form className="form-grid" onSubmit={(e) => { e.preventDefault(); submit(); }}>
        <label className="field full">{t('cat.name')}
          <input className="input" value={name} onChange={(e) => { setName(e.target.value); setErr(null); }} maxLength={CATEGORY_NAME_MAX} autoFocus placeholder={t('cat.namePh')} aria-invalid={!!err || undefined} />
        </label>
        <div className="field full">{t('cat.color')}
          <div className="row wrap" role="radiogroup" aria-label={t('cat.color')}>
            {CATEGORY_COLORS.map((c) => (
              <button key={c} type="button" role="radio" aria-checked={color === c} aria-label={c} onClick={() => setColor(c)}
                style={{ width: 32, height: 32, borderRadius: 10, background: c, border: color === c ? '3px solid var(--text)' : '2px solid transparent', cursor: 'pointer' }} />
            ))}
          </div>
        </div>
        {err && <span className="field-error full" role="alert">{err}</span>}
        <button type="submit" hidden aria-hidden tabIndex={-1} />
      </form>
    </Modal>
  );
}
