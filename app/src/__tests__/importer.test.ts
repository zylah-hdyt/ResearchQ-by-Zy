import { describe, expect, it } from 'vitest';
import { buildImport, mapColumns, parseAmount, parseCsv, parseDate, templateCsv, type ImportContext } from '../lib/importer';
import { buildCsv } from '../export/workbook';
import { buildDataset } from '../export/dataset';
import { DEFAULT_CATEGORIES } from '../data/seed';
import type { Category, Profile, Transaction, Wallet } from '../data/types';

const U = 'u1';
const wallet = (id: string, name: string, currency: Wallet['currency'] = 'IDR'): Wallet => ({ id, userId: U, name, type: 'bank', currency, initialBalance: 0, color: '#000', archived: false, createdAt: '2026-01-01T00:00:00Z' });
const cats: Category[] = DEFAULT_CATEGORIES.map((c) => ({ ...c, userId: U }));
const ctx = (o: Partial<ImportContext> = {}): ImportContext => ({ userId: U, wallets: [wallet('w1', 'BCA'), wallet('w2', 'Tunai'), wallet('w3', 'USD Save', 'USD')], categories: cats, transactions: [], defaultWalletId: 'w1', createCategories: true, ...o });

describe('parseAmount', () => {
  it.each([
    ['1.250.000', 125000000], ['Rp 25.000', 2500000], ['25.000,50', 2500050], ['$1,234.56', 123456], ['1,234,567', 123456700],
    ['(500)', -50000], ['-75', -7500], ['12,5', 1250], ['1.250', 125000], ['0.5', 50], ['35000-', -3500000], ['abc', null], ['', null],
  ])('%s', (s, v) => expect(parseAmount(s)).toBe(v));
  it('keeps numbers exact', () => { expect(parseAmount(1250.5)).toBe(125050); });
});

describe('parseDate', () => {
  it.each([
    ['2026-11-21', '2026-11-21'], ['21/11/2026', '2026-11-21'], ['21-11-26', '2026-11-21'], ['21.11.2026', '2026-11-21'],
    ['11/21/2026', '2026-11-21'], ['5/3/2026', '2026-03-05'], ['2026/1/9', '2026-01-09'],
  ])('%s', (s, d) => expect(parseDate(s)?.date).toBe(d));
  it('reads time, serials and rejects nonsense', () => {
    expect(parseDate('2026-11-21T08:30')).toEqual({ date: '2026-11-21', time: '08:30' });
    expect(parseDate('21/11/2026 5:05 PM')).toEqual({ date: '2026-11-21', time: '17:05' });
    expect(parseDate(46347)?.date).toBe('2026-11-21'); // Excel serial
    expect(parseDate('31/02/2026')).toBeNull();
    expect(parseDate('hello')).toBeNull();
  });
});

describe('parseCsv', () => {
  it('detects ; and handles quotes, BOM and line breaks inside quotes', () => {
    const t = parseCsv('﻿a;b;c\r\n1;"x;y";"he said ""hi"""\r\n"two\nlines";2;3');
    expect(t).toEqual([['a', 'b', 'c'], ['1', 'x;y', 'he said "hi"'], ['two\nlines', '2', '3']]);
  });
});

describe('buildImport', () => {
  const head = ['Tanggal', 'Deskripsi', 'Jenis Transaksi', 'Kategori', 'Rekening', 'Jumlah'];
  it('needs a date and an amount column', () => {
    expect(buildImport([['Foo', 'Bar']], ctx()).missing).toEqual(['date', 'amount']);
  });
  it('reads rows, maps categories in both languages, creates unknown ones', () => {
    const r = buildImport([head,
      ['2026-11-01', 'Gaji', 'Pemasukan', 'Gaji', 'BCA', '5.000.000'],
      ['2026-11-02', 'Lunch', 'Expense', 'Food & dining', 'Tunai', '35000'],
      ['2026-11-03', 'Kopi', 'Pengeluaran', 'Ngopi', 'bca', '20000'],
    ], ctx());
    expect(r.counts).toEqual({ ready: 3, duplicate: 0, error: 0 });
    const [a, b, c] = r.rows.map((x) => x.tx!);
    expect(a).toMatchObject({ type: 'income', walletId: 'w1', amount: 500000000, categoryId: 'cat_salary', occurredAt: '2026-11-01T12:00' });
    expect(b).toMatchObject({ type: 'expense', walletId: 'w2', categoryId: 'cat_food' });
    expect(r.newCategories).toHaveLength(1);
    expect(r.newCategories[0]).toMatchObject({ name: 'Ngopi', type: 'expense' });
    expect(c.categoryId).toBe(r.newCategories[0].id);
  });
  it('falls back to Other when new categories are not wanted', () => {
    const r = buildImport([head, ['2026-11-03', 'Kopi', 'Pengeluaran', 'Ngopi', '', '20000']], ctx({ createCategories: false }));
    expect(r.rows[0].tx).toMatchObject({ categoryId: 'cat_other_out', walletId: 'w1' });
    expect(r.newCategories).toHaveLength(0);
  });
  it('works without a type column (sign decides) and with debit/credit columns', () => {
    const a = buildImport([['Date', 'Amount'], ['2026-01-02', '-50.000'], ['2026-01-03', '75.000']], ctx());
    expect(a.rows.map((x) => x.tx!.type)).toEqual(['expense', 'income']);
    const b = buildImport([['Tanggal', 'Keterangan', 'Debit', 'Kredit'], ['02/01/2026', 'Listrik', '300.000', ''], ['03/01/2026', 'Gaji', '', '4.000.000']], ctx());
    expect(b.rows.map((x) => [x.tx!.type, x.tx!.amount])).toEqual([['expense', 30000000], ['income', 400000000]]);
  });
  it('reports each bad row with a reason and keeps going', () => {
    const r = buildImport([head,
      ['kemarin', 'x', 'Pemasukan', '', 'BCA', '1000'],
      ['2026-11-01', 'x', 'Pemasukan', '', 'BCA', 'abc'],
      ['2026-11-01', 'x', 'Aneh', '', 'BCA', '1000'],
      ['2026-11-01', 'x', 'Pemasukan', '', 'Tidak ada', '1000'],
      ['2026-11-01', 'x', 'Pemasukan', '', 'BCA', '0'],
      ['2026-11-01', 'ok', 'Pemasukan', '', 'BCA', '1000'],
    ], ctx());
    expect(r.rows.map((x) => x.reason ?? x.status)).toEqual(['date', 'amount', 'type', 'wallet', 'zero', 'ready']);
    expect(r.rows[0].line).toBe(2);
  });
  it('transfers need two known accounts in the same currency', () => {
    const r = buildImport([head,
      ['2026-11-01', 'ATM', 'Transfer', '', 'BCA -> Tunai', '100000'],
      ['2026-11-01', 'x', 'Transfer', '', 'BCA -> USD Save', '100000'],
      ['2026-11-01', 'x', 'Transfer', '', 'BCA', '100000'],
    ], ctx());
    expect(r.rows[0].tx).toMatchObject({ type: 'transfer', walletId: 'w1', toWalletId: 'w2', toAmount: 10000000 });
    expect(r.rows[0].tx!.categoryId).toBeUndefined();
    expect(r.rows.slice(1).map((x) => x.reason)).toEqual(['currency', 'transfer']);
  });
  it('skips what is already there, one for one, and the same file twice adds nothing', () => {
    const rows = [head, ['2026-11-02', 'Kopi', 'Pengeluaran', 'Makan & minum', 'BCA', '20000'], ['2026-11-02', 'Kopi', 'Pengeluaran', 'Makan & minum', 'BCA', '20000']];
    const first = buildImport(rows, ctx());
    expect(first.counts.ready).toBe(2);
    const existing = first.rows.map((x) => x.tx!) as Transaction[];
    expect(buildImport(rows, ctx({ transactions: existing })).counts).toEqual({ ready: 0, duplicate: 2, error: 0 });
    expect(buildImport(rows, ctx({ transactions: existing.slice(0, 1) })).counts).toEqual({ ready: 1, duplicate: 1, error: 0 });
  });
  it('caps the number of rows', () => {
    const big = [head, ...Array.from({ length: 20001 }, () => ['2026-11-01', 'x', 'Pemasukan', '', 'BCA', '1'])];
    expect(buildImport(big, ctx()).tooMany).toBe(true);
  });
  it('knows the app\'s own template and header names', () => {
    expect(Object.keys(mapColumns(['ID Transaksi', 'Tanggal', 'Waktu', 'Deskripsi', 'Jenis Transaksi', 'Kategori', 'Rekening', 'Jumlah', 'Mata Uang', 'Catatan'])).sort())
      .toEqual(['account', 'amount', 'category', 'currency', 'date', 'description', 'id', 'notes', 'time', 'type']);
    const r = buildImport(parseCsv(templateCsv('id')), ctx({ wallets: [wallet('w1', 'BCA'), wallet('w2', 'Tunai')] }));
    expect(r.counts).toEqual({ ready: 2, duplicate: 0, error: 0 });
    expect(r.newCategories).toHaveLength(0);
    const en = buildImport(parseCsv(templateCsv('en')), ctx({ wallets: [wallet('w1', 'Main bank'), wallet('w2', 'Cash')] }));
    expect(en.counts.ready).toBe(2);
  });
});

describe('round trip with the app\'s own CSV export', () => {
  it('re-importing an export into an empty account restores every transaction', () => {
    const wallets = [wallet('w1', 'BCA'), wallet('w2', 'Tunai')];
    const mk = (id: string, o: Partial<Transaction>): Transaction => ({ id, userId: U, type: 'expense', walletId: 'w1', amount: 12345600, occurredAt: '2026-11-05T09:30', description: 'Makan, "enak"', notes: 'n', createdAt: 'x', categoryId: 'cat_food', ...o });
    const txs = [mk('a', {}), mk('b', { type: 'income', categoryId: 'cat_salary', amount: 500000000, description: 'Gaji' }), mk('c', { type: 'transfer', toWalletId: 'w2', toAmount: 100000, amount: 100000, categoryId: undefined, description: 'ATM' })];
    const profile = { userId: U, preferredCurrency: 'IDR', language: 'id', weekStartsOn: 1 } as unknown as Profile;
    const ds = buildDataset({ wallets, transactions: txs, categories: cats, budgets: [], rates: [], readNotifications: [] } as never, profile, { range: { from: '2026-11-01', to: '2026-11-30' }, type: 'all', categoryId: 'all', walletId: 'all', currency: 'original', format: 'csv' } as never);
    const csv = buildCsv(ds);
    const r = buildImport(parseCsv(csv), ctx({ wallets, defaultWalletId: 'w1' }));
    expect(r.counts).toEqual({ ready: 3, duplicate: 0, error: 0 });
    const got = r.rows.map((x) => x.tx!).sort((x, y) => x.amount - y.amount);
    expect(got.map((x) => [x.type, x.amount, x.description, x.occurredAt])).toEqual([
      ['transfer', 100000, 'ATM', '2026-11-05T09:30'], ['expense', 12345600, 'Makan, "enak"', '2026-11-05T09:30'], ['income', 500000000, 'Gaji', '2026-11-05T09:30'],
    ]);
    // ...and importing the same export again onto the restored data adds nothing.
    expect(buildImport(parseCsv(csv), ctx({ wallets, transactions: got })).counts.duplicate).toBe(3);
  });
});
