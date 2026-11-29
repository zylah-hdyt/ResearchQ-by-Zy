import { useState } from 'react';
import type { Frequency, RecurringRule, TxType } from '../data/types';
import { useData } from '../store/DataProvider';
import { categoryLabel, useI18n } from '../i18n';
import type { MessageKey } from '../i18n/en';
import { toLocalDate } from '../lib/format';
import { parseAmount, toInputText } from '../lib/money';
import { AmountInput } from './AmountInput';
import { Modal } from './Modal';
import { useConfirm } from './Confirm';
import { useToast } from './Toast';

const FREQ: Frequency[] = ['weekly', 'monthly', 'yearly'];

/** Create or change a repeating transaction. */
export function RecurringForm({ initial, onClose }: { initial?: RecurringRule; onClose: () => void }) {
  const { t, lang } = useI18n();
  const toast = useToast();
  const confirm = useConfirm();
  const { wallets, categories, saveRecurring, deleteRecurring } = useData();
  const active = wallets.filter((w) => !w.archived || w.id === initial?.walletId || w.id === initial?.toWalletId);
  const [type, setType] = useState<TxType>(initial?.type ?? 'expense');
  const [walletId, setWalletId] = useState(initial?.walletId ?? active[0]?.id ?? '');
  const [toWalletId, setToWalletId] = useState(initial?.toWalletId ?? '');
  const [categoryId, setCategoryId] = useState(initial?.categoryId ?? '');
  const from = wallets.find((w) => w.id === walletId);
  const [amount, setAmount] = useState(toInputText(initial?.amount, from?.currency ?? 'IDR', lang));
  const [description, setDescription] = useState(initial?.description ?? '');
  const [frequency, setFrequency] = useState<Frequency>(initial?.frequency ?? 'monthly');
  const [nextDate, setNextDate] = useState(initial?.nextDate ?? toLocalDate(new Date()));
  const [endDate, setEndDate] = useState(initial?.endDate ?? '');
  const [on, setOn] = useState(initial?.active ?? true);
  const [err, setErr] = useState<MessageKey | null>(null);

  const cats = categories.filter((c) => c.type === (type === 'income' ? 'income' : 'expense'));
  const targets = active.filter((w) => w.id !== walletId && w.currency === from?.currency);
  const past = !initial && nextDate < toLocalDate(new Date());

  const submit = () => {
    if (!from) return setErr('tx.err.wallet');
    const amt = parseAmount(amount, from.currency, lang);
    if (!(amt > 0)) return setErr('tx.err.amount');
    if (type === 'transfer') { if (!targets.some((w) => w.id === toWalletId)) return setErr('rec.err.target'); }
    else if (!cats.some((c) => c.id === categoryId)) return setErr('tx.err.category');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(nextDate)) return setErr('rec.err.date');
    if (endDate && endDate < nextDate) return setErr('rec.err.end');
    const changedDate = !initial || nextDate !== initial.nextDate;
    saveRecurring({
      id: initial?.id, type, walletId, amount: amt, description: description.trim(), notes: initial?.notes ?? '', frequency, nextDate,
      anchorDay: changedDate ? Number(nextDate.slice(8, 10)) : initial!.anchorDay, endDate: endDate || undefined, active: on,
      ...(type === 'transfer' ? { toWalletId } : { categoryId }),
    });
    toast(t('common.saved'));
    onClose();
  };

  return (
    <Modal
      title={initial ? t('rec.edit') : t('rec.add')}
      onClose={onClose}
      footer={<>
        {initial && <button className="btn danger" style={{ marginRight: 'auto' }} onClick={async () => { if (await confirm({ title: t('rec.deleteTitle'), body: t('rec.deleteBody'), confirmLabel: t('common.delete'), danger: true })) { deleteRecurring(initial.id); onClose(); toast(t('rec.deleted')); } }}>{t('common.delete')}</button>}
        <button className="btn" onClick={onClose}>{t('common.cancel')}</button>
        <button className="btn primary" onClick={submit}>{t('common.save')}</button>
      </>}
    >
      <div className="stack lg">
        <div className="segmented fill" role="tablist" aria-label={t('tx.type')}>
          {(['expense', 'income', 'transfer'] as TxType[]).map((x) => (
            <button key={x} role="tab" aria-selected={type === x} className={type === x ? 'on' : ''} onClick={() => { setType(x); setCategoryId(''); setToWalletId(''); setErr(null); }}>{t(`tx.type.${x}` as MessageKey)}</button>
          ))}
        </div>
        <label className="field amount-field">{t('tx.amount')}{from && ` (${from.currency})`}
          <AmountInput autoFocus currency={from?.currency ?? 'IDR'} value={amount} onChange={(v) => { setAmount(v); setErr(null); }} />
        </label>
        <div className="form-grid">
          <label className="field">{type === 'transfer' ? t('tx.fromWallet') : t('tx.wallet')}
            <select className="input" value={walletId} onChange={(e) => { setWalletId(e.target.value); setToWalletId(''); }}>
              {active.map((w) => <option key={w.id} value={w.id}>{w.name} · {w.currency}</option>)}
            </select>
          </label>
          {type === 'transfer' ? (
            <label className="field">{t('tx.toWallet')}
              <select className="input" value={toWalletId} onChange={(e) => { setToWalletId(e.target.value); setErr(null); }}>
                <option value="">—</option>
                {targets.map((w) => <option key={w.id} value={w.id}>{w.name} · {w.currency}</option>)}
              </select>
            </label>
          ) : (
            <label className="field">{t('tx.category')}
              <select className="input" value={categoryId} onChange={(e) => { setCategoryId(e.target.value); setErr(null); }}>
                <option value="">—</option>
                {cats.map((c) => <option key={c.id} value={c.id}>{categoryLabel(c, t)}</option>)}
              </select>
            </label>
          )}
          <label className="field">{t('rec.frequency')}
            <select className="input" value={frequency} onChange={(e) => setFrequency(e.target.value as Frequency)}>
              {FREQ.map((f) => <option key={f} value={f}>{t(`rec.freq.${f}` as MessageKey)}</option>)}
            </select>
          </label>
          <label className="field">{initial ? t('rec.next') : t('rec.start')}
            <input className="input" type="date" value={nextDate} onChange={(e) => { setNextDate(e.target.value); setErr(null); }} />
          </label>
          <label className="field">{t('rec.end')} <span className="hint">({t('common.optional')})</span>
            <input className="input" type="date" value={endDate} onChange={(e) => { setEndDate(e.target.value); setErr(null); }} />
          </label>
          <label className="field full">{t('tx.description')} <span className="hint">({t('common.optional')})</span>
            <input className="input" value={description} onChange={(e) => setDescription(e.target.value)} maxLength={120} />
          </label>
        </div>
        {initial && <label className="check"><input type="checkbox" checked={on} onChange={(e) => setOn(e.target.checked)} /> <span>{t('rec.active')}</span></label>}
        {past && <p className="banner info" role="note">{t('rec.pastNote')}</p>}
        {err && <span className="field-error" role="alert">{t(err)}</span>}
      </div>
    </Modal>
  );
}
