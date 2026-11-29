// Repeating transactions: a rule dated in the past catches up at once, is not duplicated by a reload, can be paused and deleted.
const { boot, ok, done, readData } = require('./common.cjs');
(async () => {
  const { b, p, errs } = await boot({ seed: true });
  const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const t = new Date(); const start = new Date(t.getFullYear(), t.getMonth() - 2, 5);
  const before = (await readData(p)).transactions.length;
  await p.goto(p.url().split('#')[0] + '#/recurring');
  await p.getByRole('heading', { name: 'Transaksi berulang' }).waitFor();
  ok(await p.getByText('Belum ada yang berulang').isVisible(), 'empty state shown');
  await p.getByRole('button', { name: 'Tambah transaksi berulang' }).first().click();
  const dlg = p.getByRole('dialog');
  await dlg.getByRole('textbox').first().fill('1500000');
  await dlg.getByLabel('Kategori').selectOption({ label: 'Sewa & rumah' }).catch(async () => { await dlg.getByLabel('Kategori').selectOption({ index: 1 }); });
  await dlg.getByLabel('Tanggal pertama').fill(iso(start));
  await dlg.getByLabel('Deskripsi').fill('Sewa kos');
  await dlg.getByText('mencatat semua tanggal yang terlewat').waitFor();
  ok(true, 'past start date explains the catch-up');
  await dlg.getByRole('button', { name: 'Simpan' }).click();
  await p.locator('.list-item', { hasText: 'Sewa kos' }).waitFor();
  let d = await readData(p);
  const gen = d.transactions.filter((x) => x.id.startsWith('tx_r_'));
  ok(gen.length === 3 && d.transactions.length === before + 3, 'three missed months were recorded: ' + gen.length);
  ok(gen.every((x) => x.amount === 150000000 && x.type === 'expense' && x.description === 'Sewa kos'), 'with the right amount, type and description');
  ok(d.recurring.length === 1 && d.recurring[0].frequency === 'monthly' && d.recurring[0].anchorDay === 5, 'rule stored with its day');
  const nextMonth = new Date(start.getFullYear(), start.getMonth() + 3, 5);
  ok(d.recurring[0].nextDate === iso(nextMonth), 'next date moved on: ' + d.recurring[0].nextDate);

  await p.reload(); await p.getByRole('heading', { name: 'Transaksi berulang' }).waitFor(); await p.waitForTimeout(500);
  d = await readData(p);
  ok(d.transactions.filter((x) => x.id.startsWith('tx_r_')).length === 3, 'a reload does not record them again');

  // Delete one generated transaction: it stays deleted.
  await p.goto(p.url().split('#')[0] + '#/transactions');
  await p.locator('.list-item', { hasText: 'Sewa kos' }).first().click();
  await p.locator('aside .tx-detail').getByRole('button', { name: 'Hapus' }).click();
  await p.locator('.modal').getByRole('button', { name: 'Hapus' }).click();
  await p.waitForTimeout(600);
  await p.reload(); await p.waitForTimeout(600);
  d = await readData(p);
  ok(d.transactions.filter((x) => x.id.startsWith('tx_r_')).length === 2, 'a deleted occurrence stays deleted after a reload');

  // Pause, then delete the rule.
  await p.goto(p.url().split('#')[0] + '#/recurring');
  await p.locator('.list-item', { hasText: 'Sewa kos' }).click();
  await p.getByRole('dialog').getByLabel('Aktif').uncheck();
  await p.getByRole('dialog').getByRole('button', { name: 'Simpan' }).click();
  await p.locator('.chip', { hasText: 'Dijeda' }).waitFor();
  ok(true, 'paused rule is marked');
  await p.locator('.list-item', { hasText: 'Sewa kos' }).click();
  await p.getByRole('dialog').getByRole('button', { name: 'Hapus' }).click();
  await p.getByRole('dialog').last().getByRole('button', { name: 'Hapus' }).last().click();
  await p.getByText('Belum ada yang berulang').waitFor();
  d = await readData(p);
  ok(d.recurring.length === 0 && d.transactions.filter((x) => x.id.startsWith('tx_r_')).length === 2, 'deleting the rule keeps what was already recorded');
  await b.close();
  done(errs);
})();
