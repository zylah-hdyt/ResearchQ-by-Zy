// A save that cannot reach the server must not lose data: it is kept, shown as unsaved, survives a reload, and is
// sent when the connection is back. A change the server refuses is rolled back with a message instead.
const { boot, ok, done, BASE } = require('./common.cjs');
// Wallets in storage (0 when nothing was ever saved).
const storedWallets = (p) => p.evaluate(() => { const k = Object.keys(localStorage).find((x) => x.endsWith(':data')); return k ? JSON.parse(localStorage.getItem(k)).wallets.length : 0; });
(async () => {
  const { b, p, errs } = await boot({ seed: false });
  const journal = () => p.evaluate(() => Object.keys(localStorage).filter((k) => k.startsWith('myfi.pending.v1:')).length);
  await p.getByRole('button', { name: 'Muat data contoh' }).waitFor();
  // 1) Connection lost: change is applied on screen, flagged as unsaved, nothing reaches storage, a journal is kept.
  await p.evaluate(() => localStorage.setItem('myfi.failSave', '1'));
  await p.getByRole('button', { name: 'Muat data contoh' }).click();
  await p.getByText('Total saldo').waitFor();
  const bar = p.locator('.sync-bar');
  await bar.waitFor();
  ok(/belum tersimpan/i.test(await bar.innerText()), 'unsaved bar appears: ' + (await bar.innerText()).replace(/\n/g, ' '));
  ok((await storedWallets(p)) === 0, 'nothing reached storage while offline');
  ok((await journal()) === 1, 'the unsaved change is kept on the device');
  // 2) Reload while still offline: the change comes back on top of what is stored, still flagged.
  await p.reload(); await p.getByText('Total saldo').waitFor();
  ok((await p.locator('.dash-wallets .list-item').count()) >= 4, 'after a reload the sample wallets are still there');
  await p.locator('.sync-bar').waitFor();
  ok(true, 'and still flagged as unsaved');
  // 3) Back online: "Try again" saves everything, bar goes, user is told.
  await p.evaluate(() => localStorage.removeItem('myfi.failSave'));
  await p.getByRole('button', { name: 'Coba lagi' }).click();
  await p.locator('.sync-bar').waitFor({ state: 'detached', timeout: 5000 });
  ok((await storedWallets(p)) === 4, 'everything is saved once the connection is back');
  ok((await journal()) === 0, 'the stored copy is cleared');
  // The message is shown a render after the bar goes: wait for it instead of checking at that exact instant.
  await p.locator('.toast', { hasText: 'Semua perubahan sudah tersimpan' }).waitFor({ timeout: 3000 });
  ok(true, 'a short message confirms it');
  // 4) The server refuses the change: rolled back to what is really stored, with a message (no retry loop).
  await p.evaluate(() => localStorage.setItem('myfi.failSave', 'reject'));
  await p.getByRole('button', { name: 'Hapus data contoh' }).click();
  await p.getByRole('dialog').getByRole('button', { name: 'Hapus' }).click();
  await p.locator('.toast', { hasText: 'gagal disimpan' }).waitFor();
  ok(true, 'refused change: user is told');
  await p.waitForTimeout(400);
  ok((await p.locator('.sync-bar').count()) === 0 && (await storedWallets(p)) === 4, 'screen shows the stored data again, no unsaved bar');
  ok((await p.locator('.dash-wallets .list-item').count()) >= 4, 'sample wallets are back on screen after the rollback');
  await b.close(); done(errs);
})();
