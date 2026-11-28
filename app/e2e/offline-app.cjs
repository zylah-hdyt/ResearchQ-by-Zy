// The installed app opens and works with no connection at all: the service worker serves the app's own files.
const { boot, ok, done } = require('./common.cjs');
(async () => {
  const { b, ctx, p, errs } = await boot({ seed: true });
  await p.evaluate(() => localStorage.setItem('myfi.sw', '1'));
  await p.reload(); await p.getByText('Total saldo').waitFor();
  const ready = await p.evaluate(async () => { const r = await navigator.serviceWorker.ready; return !!r.active; });
  ok(ready, 'service worker is active');
  await p.waitForFunction(async () => (await caches.keys()).length > 0 && (await (await caches.open((await caches.keys())[0])).keys()).length > 5);
  ok(true, 'app files are saved on the device');
  await p.evaluate(() => navigator.serviceWorker.controller || new Promise((r) => navigator.serviceWorker.addEventListener('controllerchange', r)));
  await p.reload(); // now controlled by the worker
  await ctx.setOffline(true);
  await p.reload();
  await p.getByText('Total saldo').waitFor({ timeout: 8000 });
  ok(true, 'offline: reload still opens the app with its data');
  await p.getByRole('link', { name: 'Transaksi' }).first().click();
  await p.waitForTimeout(500);
  ok((await p.locator('main').innerText()).length > 20, 'offline: other pages open (their code was saved)');
  await ctx.setOffline(false);
  await b.close();
  done(errs.filter((e) => !/Failed to load resource|net::ERR/.test(e)));
})();
