// Import from CSV and Excel: preview with counts, errors with reasons, duplicates skipped on a second import, new categories, Undo.
const { boot, ok, done, readData } = require('./common.cjs');
const fs = require('fs'); const path = require('path');
(async () => {
  const out = process.argv[2] || '/tmp';
  const { b, p, errs } = await boot({ seed: false });
  await p.getByRole('button', { name: 'Muat data contoh' }).click();
  await p.getByText('Total saldo').waitFor();
  const before = (await readData(p)).transactions.length;
  const wallet = (await readData(p)).wallets[0].name;

  const csv = ['Tanggal;Deskripsi;Jenis;Kategori;Rekening;Jumlah',
    `21/11/2026;Kopi pagi;Pengeluaran;Ngopi hits;${wallet};Rp 25.000`,
    `22/11/2026;Bonus proyek;Pemasukan;Gaji;${wallet};1.500.000,50`,
    `besok;Salah tanggal;Pengeluaran;;${wallet};1000`,
    `23/11/2026;Rekening aneh;Pengeluaran;;Tidak ada;1000`].join('\n');
  const f1 = path.join(out, 'import.csv'); fs.writeFileSync(f1, csv);

  await p.goto(p.url().split('#')[0] + '#/import');
  await p.getByRole('heading', { name: 'Impor data' }).waitFor();
  await p.locator('input[type=file]').setInputFiles(f1);
  await p.getByTestId('n-ready').waitFor();
  ok((await p.getByTestId('n-ready').innerText()) === '2', 'two rows ready');
  ok((await p.getByTestId('n-error').innerText()) === '2', 'two rows with problems');
  ok(await p.getByText('Tanggal tidak dikenali').isVisible() && await p.getByText('Rekening tidak ditemukan').isVisible(), 'reasons are shown');
  ok(await p.getByText('1 kategori baru akan dibuat').isVisible().catch(() => false) || /1 kategori baru/.test(await p.locator('main').innerText()), 'new category announced');
  await p.getByRole('button', { name: 'Impor 2 transaksi' }).click();
  await p.locator('.toast', { hasText: '2 transaksi diimpor' }).waitFor();
  let d = await readData(p);
  ok(d.transactions.length === before + 2, 'two transactions added');
  const kopi = d.transactions.find((x) => x.description === 'Kopi pagi');
  ok(kopi && kopi.amount === 2500000 && kopi.occurredAt.startsWith('2026-11-21'), 'amount and date read correctly');
  ok(d.categories.some((c) => c.name === 'Ngopi hits'), 'new category created');
  const bonus = d.transactions.find((x) => x.description === 'Bonus proyek');
  ok(bonus.amount === 150000050 && bonus.categoryId === 'cat_salary', 'decimal amount and existing category matched');

  // Undo removes the whole batch, including the new category.
  await p.locator('.toast button', { hasText: 'Urungkan' }).click();
  await p.waitForTimeout(300);
  d = await readData(p);
  ok(d.transactions.length === before && !d.categories.some((c) => c.name === 'Ngopi hits'), 'undo removes the batch and its new category');

  // Same file again after a real import: everything already there is skipped.
  await p.goto(p.url().split('#')[0] + '#/import');
  await p.locator('input[type=file]').setInputFiles(f1);
  await p.getByRole('button', { name: 'Impor 2 transaksi' }).click();
  await p.locator('.toast', { hasText: 'diimpor' }).waitFor();
  await p.goto(p.url().split('#')[0] + '#/import');
  await p.locator('input[type=file]').setInputFiles(f1);
  await p.getByTestId('n-dupe').waitFor();
  ok((await p.getByTestId('n-dupe').innerText()) === '2' && (await p.getByTestId('n-ready').innerText()) === '0', 'second import of the same file adds nothing');
  ok(await p.getByRole('button', { name: /^Impor 0 transaksi$/ }).isDisabled(), 'import button is off when nothing is new');

  // Excel file.
  const ExcelJS = require('exceljs');
  const wb = new ExcelJS.Workbook(); const ws = wb.addWorksheet('Data');
  ws.addRow(['Date', 'Description', 'Type', 'Category', 'Account', 'Amount']);
  ws.addRow([new Date(Date.UTC(2026, 10, 24)), 'Dari excel', 'Expense', 'Food & dining', wallet, 12345.5]);
  ws.addRow(['2026-11-25', 'Teks tanggal', 'Income', '', wallet, '2.000.000']);
  const f2 = path.join(out, 'import.xlsx'); await wb.xlsx.writeFile(f2);
  await p.goto(p.url().split('#')[0] + '#/import');
  await p.locator('input[type=file]').setInputFiles(f2);
  await p.getByText('import.xlsx').waitFor(); // the new file replaced the previous one
  await p.waitForFunction(() => document.querySelector('[data-testid=n-ready]')?.textContent === '2');
  ok((await p.getByTestId('n-ready').innerText()) === '2', 'Excel file: two rows ready');
  await p.getByRole('button', { name: 'Impor 2 transaksi' }).click();
  await p.locator('.toast', { hasText: 'diimpor' }).waitFor();
  d = await readData(p);
  const x = d.transactions.find((t) => t.description === 'Dari excel');
  ok(x && x.amount === 1234550 && x.occurredAt.startsWith('2026-11-24') && x.categoryId === 'cat_food', 'Excel date, decimal amount and English category read correctly');

  // Wrong files are explained, not crashed on.
  const bad = path.join(out, 'x.pdf'); fs.writeFileSync(bad, '%PDF');
  await p.goto(p.url().split('#')[0] + '#/import');
  await p.locator('input[type=file]').setInputFiles(bad);
  await p.getByText('Jenis file ini tidak didukung').waitFor();
  ok(true, 'unsupported file type is explained');
  const noCols = path.join(out, 'nocols.csv'); fs.writeFileSync(noCols, 'foo,bar\n1,2');
  await p.locator('input[type=file]').setInputFiles(noCols);
  await p.getByText('Kolom tanggal tidak ditemukan').waitFor();
  ok(true, 'missing columns are explained');
  await b.close();
  done(errs);
})();
