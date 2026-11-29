import type { Category, CurrencyCode, Transaction, TxType, Wallet } from '../data/types';
import { categoryLabel, translator } from '../i18n';
import { uid } from './id';

/** Everything below is pure: a table of cells in, ready-to-save transactions and a per-row report out. */

export type Cell = string | number;
export type Table = Cell[][];

export const MAX_ROWS = 20_000;
export const MAX_BYTES = 5 * 1024 * 1024;

/** CSV text to a table. Picks the delimiter (comma, semicolon or tab) from the first line; handles quotes, doubled quotes and line breaks inside quotes. */
export function parseCsv(text: string): Table {
  const src = text.replace(/^﻿/, '');
  const firstLine = src.split(/\r\n|\n|\r/, 1)[0] ?? '';
  const count = (ch: string) => { let n = 0, q = false; for (const c of firstLine) { if (c === '"') q = !q; else if (c === ch && !q) n++; } return n; };
  const delim = ([',', ';', '\t'] as const).reduce((best, d) => (count(d) > count(best) ? d : best), ',');
  const rows: string[][] = [];
  let row: string[] = [], cur = '', q = false;
  const end = () => { row.push(cur); cur = ''; };
  for (let i = 0; i < src.length; i++) {
    const c = src[i];
    if (q) {
      if (c === '"') { if (src[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += c;
    } else if (c === '"') q = true;
    else if (c === delim) end();
    else if (c === '\n' || c === '\r') { if (c === '\r' && src[i + 1] === '\n') i++; end(); rows.push(row); row = []; }
    else cur += c;
  }
  if (cur !== '' || row.length) { end(); rows.push(row); }
  return rows;
}

const pad = (n: number, w = 2) => String(n).padStart(w, '0');
const validDate = (y: number, m: number, d: number) => { const t = new Date(Date.UTC(y, m - 1, d)); return t.getUTCFullYear() === y && t.getUTCMonth() === m - 1 && t.getUTCDate() === d; };
const iso = (y: number, m: number, d: number) => (validDate(y, m, d) ? `${y}-${pad(m)}-${pad(d)}` : null);

/** A date as people write it: 2026-11-21, 21/11/2026, 21-11-26, 21.11.2026, an Excel serial number, with or without a time. Day comes before month. */
export function parseDate(v: Cell): { date: string; time?: string } | null {
  if (typeof v === 'number') {
    if (v < 20_000 || v > 80_000) return null; // 1954 to 2119 as an Excel serial
    const ms = Math.round((v - 25569) * 86400_000);
    const dt = new Date(ms);
    const date = iso(dt.getUTCFullYear(), dt.getUTCMonth() + 1, dt.getUTCDate());
    const time = v % 1 ? `${pad(dt.getUTCHours())}:${pad(dt.getUTCMinutes())}` : undefined;
    return date ? { date, time } : null;
  }
  const s = v.trim();
  if (!s) return null;
  if (/^\d{5}(\.\d+)?$/.test(s)) return parseDate(Number(s));
  const tm = s.match(/[ T](\d{1,2})[:.](\d{2})(?::\d{2})?(?:\s*(am|pm))?\s*$/i);
  let time: string | undefined;
  let d = s;
  if (tm) {
    let h = Number(tm[1]);
    if (tm[3]) h = (h % 12) + (tm[3].toLowerCase() === 'pm' ? 12 : 0);
    if (h > 23 || Number(tm[2]) > 59) return null;
    time = `${pad(h)}:${tm[2]}`;
    d = s.slice(0, tm.index).trim();
  }
  let m = d.match(/^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})$/);
  if (m) { const date = iso(+m[1], +m[2], +m[3]); return date ? { date, time } : null; }
  m = d.match(/^(\d{1,2})[-/.](\d{1,2})[-/.](\d{2}|\d{4})$/);
  if (m) {
    let a = +m[1], b = +m[2];
    if (b > 12 && a <= 12) [a, b] = [b, a]; // clearly month/day order
    const y = m[3].length === 2 ? 2000 + +m[3] : +m[3];
    const date = iso(y, b, a);
    return date ? { date, time } : null;
  }
  return null;
}

/** An amount as people write it, into minor units: "1.250.000", "Rp 25.000,50", "$1,234.56", "(500)", "-75". Negative stays negative. */
export function parseAmount(v: Cell): number | null {
  if (typeof v === 'number') return Number.isFinite(v) ? Math.round(v * 100) : null;
  let s = v.trim();
  if (!s) return null;
  let neg = false;
  if (/^\(.*\)$/.test(s)) { neg = true; s = s.slice(1, -1); }
  if (/-\s*$/.test(s)) { neg = true; s = s.replace(/-\s*$/, ''); }
  s = s.replace(/[^\d.,+-]/g, '');
  if (s.startsWith('-')) { neg = !neg; s = s.slice(1); } else if (s.startsWith('+')) s = s.slice(1);
  if (!/^[\d.,]+$/.test(s) || !/\d/.test(s)) return null;
  const lastDot = s.lastIndexOf('.'), lastComma = s.lastIndexOf(','), last = Math.max(lastDot, lastComma);
  let intPart = s, frac = '';
  if (last >= 0) {
    const sep = s[last];
    const after = s.length - last - 1;
    const sepCount = s.split(sep).length - 1;
    const other = sep === '.' ? ',' : '.';
    // Decimal mark: the last separator when the other kind also appears, or when it is single and not followed by exactly three digits.
    const decimal = s.includes(other) ? sepCount === 1 : sepCount === 1 && after !== 3;
    if (decimal) { intPart = s.slice(0, last); frac = s.slice(last + 1); }
    else if (sepCount > 1 && s.includes(other)) return null;
  }
  const whole = intPart.replace(/[.,]/g, '');
  if (!/^\d*$/.test(whole) || !/^\d*$/.test(frac) || (!whole && !frac)) return null;
  const minor = Number(whole || '0') * 100 + Math.round(Number(('0.' + frac) || '0') * 100);
  return neg ? -minor : minor;
}

// ---- columns -----------------------------------------------------------------------------------------------------

type Field = 'date' | 'time' | 'description' | 'notes' | 'type' | 'category' | 'account' | 'amount' | 'debit' | 'credit' | 'currency' | 'id';
const SYNONYMS: Record<Field, string[]> = {
  date: ['tanggal', 'date', 'tgl', 'tanggaltransaksi', 'transactiondate', 'tanggalwaktu', 'datetime', 'timestamp'],
  time: ['waktu', 'time', 'jam'],
  description: ['deskripsi', 'description', 'keterangan', 'uraian', 'memo', 'narasi', 'detail', 'remark', 'remarks'],
  notes: ['catatan', 'notes', 'note'],
  type: ['jenistransaksi', 'jenis', 'tipe', 'type', 'transactiontype'],
  category: ['kategori', 'category'],
  account: ['rekening', 'akun', 'dompet', 'account', 'wallet'],
  amount: ['jumlah', 'amount', 'nominal', 'nilai', 'total'],
  debit: ['debit', 'debet', 'keluar', 'uangkeluar', 'withdrawal'],
  credit: ['kredit', 'credit', 'masuk', 'uangmasuk', 'deposit'],
  currency: ['matauang', 'currency', 'mata uang'.replace(' ', '')],
  id: ['idtransaksi', 'transactionid', 'id'],
};
const norm = (s: Cell) => String(s).toLowerCase().replace(/[^a-z0-9]/g, '');

export type ColumnMap = Partial<Record<Field, number>>;
export function mapColumns(header: Cell[]): ColumnMap {
  const map: ColumnMap = {};
  header.forEach((h, i) => {
    const n = norm(h);
    for (const f of Object.keys(SYNONYMS) as Field[]) if (map[f] === undefined && SYNONYMS[f].includes(n)) { map[f] = i; break; }
  });
  return map;
}

const TYPE_WORDS: Record<TxType, string[]> = {
  income: ['income', 'pemasukan', 'pendapatan', 'masuk', 'in', 'credit', 'kredit', 'cr'],
  expense: ['expense', 'pengeluaran', 'keluar', 'out', 'biaya', 'debit', 'debet', 'db'],
  transfer: ['transfer', 'pindah', 'mutasi', 'transferantarrekening'],
};
const parseType = (v: Cell): TxType | null => {
  const n = norm(v);
  for (const t of Object.keys(TYPE_WORDS) as TxType[]) if (TYPE_WORDS[t].includes(n)) return t;
  return null;
};

// ---- rows --------------------------------------------------------------------------------------------------------

export type ImportReason = 'date' | 'amount' | 'type' | 'wallet' | 'transfer' | 'currency' | 'zero';
export interface ImportRow { line: number; status: 'ready' | 'duplicate' | 'error'; reason?: ImportReason; detail?: string; tx?: Transaction }
export interface ImportContext {
  userId: string;
  wallets: Wallet[];
  categories: Category[];
  transactions: Transaction[];
  /** Used when the file has no account column (or an empty cell). */
  defaultWalletId: string;
  /** Unknown category names become your own categories; when false they land in "Other". */
  createCategories: boolean;
  now?: string;
}
export interface ImportResult {
  /** Columns the file must have and does not (empty when it can be read). */
  missing: ('date' | 'amount')[];
  rows: ImportRow[];
  newCategories: Category[];
  counts: { ready: number; duplicate: number; error: number };
  tooMany: boolean;
}

const CAT_COLORS = ['#0ea5e9', '#f59e0b', '#8b5cf6', '#10b981', '#ef4444', '#ec4899', '#14b8a6', '#6366f1'];
const key = (d: string, type: TxType, wallet: string, amount: number, desc: string) => `${d}|${type}|${wallet}|${amount}|${desc.trim().toLowerCase()}`;

export function buildImport(table: Table, ctx: ImportContext): ImportResult {
  const empty = { counts: { ready: 0, duplicate: 0, error: 0 }, rows: [] as ImportRow[], newCategories: [] as Category[], tooMany: false };
  const [header = [], ...body] = table.filter((r, i) => i === 0 || r.some((c) => String(c).trim() !== ''));
  const col = mapColumns(header);
  const missing: ('date' | 'amount')[] = [];
  if (col.date === undefined) missing.push('date');
  if (col.amount === undefined && col.debit === undefined && col.credit === undefined) missing.push('amount');
  if (missing.length) return { ...empty, missing };
  if (body.length > MAX_ROWS) return { ...empty, missing, tooMany: true };

  const cell = (r: Cell[], f: Field): Cell => (col[f] === undefined ? '' : r[col[f]!] ?? '');
  const text = (r: Cell[], f: Field) => String(cell(r, f)).trim();
  const walletByName = new Map(ctx.wallets.filter((w) => !w.archived).map((w) => [w.name.trim().toLowerCase(), w]));
  const byId = new Map(ctx.wallets.map((w) => [w.id, w]));
  const labels = new Map<string, Category[]>();
  for (const c of ctx.categories) {
    const names = c.key ? (['id', 'en'] as const).map((l) => categoryLabel(c, translator(l))) : [c.name ?? ''];
    for (const n of names) { const k = n.trim().toLowerCase(); if (k) labels.set(k, [...(labels.get(k) ?? []), c]); }
  }
  const other = { income: ctx.categories.find((c) => c.id === 'cat_other_in'), expense: ctx.categories.find((c) => c.id === 'cat_other_out') };
  const created = new Map<string, Category>();
  const findCategory = (name: string, type: 'income' | 'expense'): string | undefined => {
    const k = name.trim().toLowerCase();
    if (!k) return other[type]?.id;
    const hit = labels.get(k)?.find((c) => c.type === type) ?? created.get(`${type}|${k}`);
    if (hit) return hit.id;
    if (!ctx.createCategories) return other[type]?.id;
    const c: Category = { id: uid('cat_c_'), userId: ctx.userId, name: name.trim().slice(0, 40), type, color: CAT_COLORS[created.size % CAT_COLORS.length] };
    created.set(`${type}|${k}`, c);
    return c.id;
  };
  // Existing transactions are matched one for one, so two identical coffees on one day still import when you only have one.
  const seen = new Map<string, number>();
  const ids = new Set(ctx.transactions.map((t) => t.id));
  for (const t of ctx.transactions) { const k = key(t.occurredAt.slice(0, 10), t.type, t.walletId, t.amount, t.description); seen.set(k, (seen.get(k) ?? 0) + 1); }
  const now = ctx.now ?? new Date().toISOString();
  const defaultWallet = byId.get(ctx.defaultWalletId);

  const rows: ImportRow[] = body.map((r, i): ImportRow => {
    const line = i + 2;
    const bad = (reason: ImportReason, detail?: string): ImportRow => ({ line, status: 'error', reason, detail });
    const dt = parseDate(cell(r, 'date'));
    if (!dt) return bad('date', text(r, 'date'));
    const time = dt.time ?? (parseDate(`2000-01-01 ${text(r, 'time')}`)?.time) ?? '12:00';

    // Amount and direction: a signed amount, a type column, or separate debit/credit columns.
    let minor: number | null = null;
    let type: TxType | null = null;
    if (col.amount !== undefined && String(cell(r, 'amount')).trim() !== '') {
      minor = parseAmount(cell(r, 'amount'));
      if (minor === null) return bad('amount', text(r, 'amount'));
    } else {
      const d = parseAmount(cell(r, 'debit')), c = parseAmount(cell(r, 'credit'));
      if (d && Math.abs(d) > 0) { minor = Math.abs(d); type = 'expense'; }
      else if (c && Math.abs(c) > 0) { minor = Math.abs(c); type = 'income'; }
      else return bad(col.debit !== undefined || col.credit !== undefined ? 'zero' : 'amount', '');
    }
    if (!minor) return bad('zero', text(r, 'amount'));
    const typeCell = text(r, 'type');
    if (typeCell) {
      type = parseType(typeCell);
      if (!type) return bad('type', typeCell);
    } else if (!type) type = minor < 0 ? 'expense' : 'income';
    const amount = Math.abs(minor);

    const accountCell = text(r, 'account');
    let wallet: Wallet | undefined, toWallet: Wallet | undefined;
    if (type === 'transfer') {
      const parts = accountCell.split(/\s*(?:->|→|=>|>)\s*/);
      if (parts.length !== 2) return bad('transfer', accountCell);
      wallet = walletByName.get(parts[0].toLowerCase()); toWallet = walletByName.get(parts[1].toLowerCase());
      if (!wallet || !toWallet || wallet.id === toWallet.id) return bad('transfer', accountCell);
      if (wallet.currency !== toWallet.currency) return bad('currency', `${wallet.currency} → ${toWallet.currency}`);
    } else {
      wallet = accountCell ? walletByName.get(accountCell.toLowerCase()) : defaultWallet;
      if (!wallet) return bad('wallet', accountCell);
    }
    const cur = text(r, 'currency').toUpperCase();
    if (cur && /^[A-Z]{3}$/.test(cur) && cur !== wallet.currency) return bad('currency', `${cur} ≠ ${wallet.currency}`);

    const description = text(r, 'description').slice(0, 200);
    const occurredAt = `${dt.date}T${time}`;
    const importedId = text(r, 'id');
    const k = key(dt.date, type, wallet.id, amount, description);
    if ((importedId && ids.has(importedId)) || (seen.get(k) ?? 0) > 0) {
      if (!(importedId && ids.has(importedId))) seen.set(k, seen.get(k)! - 1);
      return { line, status: 'duplicate' };
    }
    const tx: Transaction = {
      id: uid('tx_'), userId: ctx.userId, type, walletId: wallet.id, amount, occurredAt, description,
      notes: text(r, 'notes').slice(0, 500), createdAt: now,
      ...(type === 'transfer' ? { toWalletId: toWallet!.id, toAmount: amount } : { categoryId: findCategory(text(r, 'category'), type) }),
    };
    return { line, status: 'ready', tx };
  });
  const counts = { ready: 0, duplicate: 0, error: 0 };
  for (const r of rows) counts[r.status]++;
  return { missing, rows, newCategories: [...created.values()].filter((c) => rows.some((x) => x.tx?.categoryId === c.id)), counts, tooMany: false };
}

/** Starting file for people who keep their records elsewhere. */
export function templateCsv(lang: 'id' | 'en', currency: CurrencyCode = 'IDR'): string {
  void currency;
  const t = translator(lang);
  const head = [t('xl.date'), t('xl.description'), t('xl.type'), t('xl.category'), t('xl.account'), t('xl.amount')];
  const ex = lang === 'id'
    ? [['2026-11-01', 'Gaji bulanan', 'Pemasukan', 'Gaji', 'BCA', '5000000'], ['2026-11-02', 'Makan siang', 'Pengeluaran', 'Makan & minum', 'Tunai', '35000']]
    : [['2026-11-01', 'Monthly salary', 'Income', 'Salary', 'Main bank', '5000000'], ['2026-11-02', 'Lunch', 'Expense', 'Food & dining', 'Cash', '35000']];
  return '﻿' + [head, ...ex].map((r) => r.join(',')).join('\r\n');
}
