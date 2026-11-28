// Own categories: create, use (also inline from the transaction form), rename, delete with moving; and other-device
// changes showing up when the tab comes back.
const { boot, ok, done, BASE } = require('./common.cjs');
const data = (p) => p.evaluate(() => { const k = Object.keys(localStorage).find((x) => x.endsWith(':data')); return JSON.parse(localStorage.getItem(k)); });
(async () => {
  const { b, p, errs } = await boot();
  await p.goto(BASE + '/#/categories'); await p.getByRole('heading', { name: 'Kategori', level: 1 }).waitFor();
  ok(await p.getByRole('button', { name: /Ubah kategori: Makan/ }).count() === 0, 'built-in categories are listed but not editable');
  ok(await p.getByText('Bawaan').first().isVisible(), 'built-ins are marked');
  // create
  await p.getByRole('button', { name: 'Kategori pengeluaran baru' }).click();
  await p.getByLabel('Nama kategori').fill('Ongkos kirim');
  await p.getByRole('radio', { name: '#ea580c' }).click();
  await p.getByRole('button', { name: 'Simpan' }).click();
  await p.getByRole('button', { name: 'Ubah kategori: Ongkos kirim' }).waitFor();
  let d = await data(p); const mine = d.categories.find((c) => c.name === 'Ongkos kirim');
  ok(mine && !mine.key && mine.type === 'expense' && mine.color === '#ea580c' && mine.id.startsWith('cat_c_'), 'category stored as the user\'s own (no key, expense, chosen colour)');
  // duplicate (against a built-in label, case-insensitive) and empty name are refused
  await p.locator('.page-actions .btn').click();
  await p.getByLabel('Nama kategori').fill('makan & MINUM'); await p.getByRole('button', { name: 'Simpan' }).click();
  ok(await p.getByText('Sudah ada kategori dengan nama itu.').isVisible(), 'a name that already exists is refused');
  await p.getByLabel('Nama kategori').fill('   '); await p.getByRole('button', { name: 'Simpan' }).click();
  ok(await p.getByText('Isi nama kategori.').isVisible(), 'an empty name is refused');
  await p.getByRole('button', { name: 'Batal' }).click();
  // use it in a transaction
  await p.goto(BASE + '/#/'); await p.getByRole('button', { name: 'Tambah transaksi' }).first().click(); await p.locator('.modal').waitFor();
  await p.getByRole('radio', { name: 'Ongkos kirim' }).click();
  await p.locator('.modal .amount-field input').fill('50000');
  // inline: a new category from inside the form; Escape closes only the top dialog
  await p.getByRole('button', { name: 'Baru' }).click(); await p.getByLabel('Nama kategori').waitFor();
  await p.keyboard.press('Escape'); await p.waitForTimeout(300);
  ok(await p.getByLabel('Nama kategori').count() === 0 && await p.locator('.modal .amount-field input').count() === 1, 'Escape closes only the dialog on top');
  await p.getByRole('button', { name: 'Baru' }).click(); await p.getByLabel('Nama kategori').fill('Servis motor'); await p.getByRole('button', { name: 'Simpan' }).last().click(); // the category dialog is on top of the transaction one
  await p.waitForTimeout(400);
  ok(await p.getByRole('radio', { name: 'Servis motor' }).getAttribute('aria-checked') === 'true', 'the category created inline is selected');
  await p.getByRole('radio', { name: 'Ongkos kirim' }).click();
  await p.getByRole('button', { name: 'Simpan' }).last().click(); await p.waitForTimeout(500);
  d = await data(p); const used = d.transactions.find((t) => t.categoryId === mine.id);
  ok(used && used.amount === 5000000, 'a transaction can use the new category');
  ok(d.categories.some((c) => c.name === 'Servis motor'), 'the inline category exists too');
  // rename shows everywhere
  await p.goto(BASE + '/#/categories');
  await p.getByRole('button', { name: 'Ubah kategori: Ongkos kirim' }).click();
  await p.getByLabel('Nama kategori').fill('Biaya kirim'); await p.getByRole('button', { name: 'Simpan' }).click();
  await p.getByRole('button', { name: 'Ubah kategori: Biaya kirim' }).waitFor();
  await p.goto(BASE + '/#/transactions'); await p.waitForTimeout(400);
  ok(await p.locator('.tx-list').getByText(/Biaya kirim/).first().isVisible(), 'a renamed category is renamed in the transaction list');
  // delete a used category: moves its transactions
  await p.goto(BASE + '/#/categories');
  await p.getByRole('button', { name: 'Ubah kategori: Biaya kirim' }).click(); await p.getByRole('button', { name: 'Hapus' }).click();
  ok(await p.getByText(/dipakai 1 transaksi/).isVisible(), 'deleting a used category asks where to move its transactions');
  await p.locator('.modal select').selectOption({ label: 'Pengeluaran lain' });
  await p.locator('.modal').getByRole('button', { name: 'Hapus' }).click(); await p.waitForTimeout(500);
  d = await data(p);
  ok(!d.categories.some((c) => c.id === mine.id), 'the category is gone');
  const moved = d.transactions.find((t) => t.id === used.id);
  ok(moved && moved.categoryId === 'cat_other_out', 'its transaction moved to "Pengeluaran lain"');
  // unused category deletes straight away; built-ins can never be removed
  await p.getByRole('button', { name: 'Ubah kategori: Servis motor' }).click(); await p.getByRole('button', { name: 'Hapus' }).click();
  ok(await p.locator('.modal').getByText(/belum dipakai/i).isVisible(), 'an unused category just asks to confirm');
  await p.locator('.modal').getByRole('button', { name: 'Hapus' }).click(); await p.waitForTimeout(400);
  d = await data(p); ok(!d.categories.some((c) => c.name === 'Servis motor') && d.categories.some((c) => c.key === 'food'), 'unused category removed; built-ins untouched');
  // other device: a change made elsewhere shows when the tab returns (15 s throttle skipped with the fake clock)
  const c2 = await b.newContext({ viewport: { width: 1280, height: 800 }, locale: 'id-ID', storageState: await p.context().storageState() });
  const q = await c2.newPage(); await q.clock.install(); await q.goto(BASE + '/#/transactions'); await q.getByRole('heading', { name: 'Transaksi', level: 1 }).waitFor();
  const before = await q.locator('.tx-list .list-item').count();
  await q.evaluate(() => { const k = Object.keys(localStorage).find((x) => x.endsWith(':data')); const s = JSON.parse(localStorage.getItem(k)); const t = s.transactions[0];
    const now = new Date(); const pad = (n) => String(n).padStart(2, '0');
    s.transactions.unshift({ ...t, id: 'tx_other_device', description: 'Dari HP lain', occurredAt: `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}T10:00` }); localStorage.setItem(k, JSON.stringify(s)); });
  await q.clock.fastForward(20000);
  await q.evaluate(() => window.dispatchEvent(new Event('focus')));
  await q.getByText('Dari HP lain').first().waitFor({ timeout: 4000 });
  ok((await q.locator('.tx-list .list-item').count()) === before + 1, 'a change made on another device appears when the tab comes back');
  await b.close(); done(errs);
})();
