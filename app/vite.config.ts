import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { readdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';

/** After the build: list the app's own files in the service worker and stamp a build id, so every deploy refreshes the offline copy. */
function serviceWorker() {
  let outDir = 'dist';
  return {
    name: 'myfi-service-worker',
    apply: 'build' as const,
    configResolved(c: { build: { outDir: string } }) { outDir = c.build.outDir; },
    closeBundle() {
      const sw = join(outDir, 'sw.js');
      if (!existsSync(sw)) return;
      const assets = existsSync(join(outDir, 'assets')) ? readdirSync(join(outDir, 'assets')) : [];
      // The spreadsheet library is large and rarely needed: it is saved the first time an export uses it.
      const files = assets.filter((f) => !/^exceljs|\.map$/.test(f)).map((f) => '/assets/' + f);
      const shell = ['/', '/index.html', '/manifest.webmanifest', '/favicon.svg', '/icon-192.png', '/icon-512.png', '/apple-touch-icon.png'];
      const hash = createHash('sha1').update(readFileSync(join(outDir, 'index.html'))).update(files.join()).digest('hex').slice(0, 10);
      writeFileSync(sw, readFileSync(sw, 'utf8').replace('__BUILD__', hash).replace('__PRECACHE__', JSON.stringify([...shell, ...files])));
    },
  };
}

export default defineConfig({
  plugins: [react(), serviceWorker()],
  build: {
    chunkSizeWarningLimit: 1200,
    rollupOptions: {
      output: { manualChunks: { exceljs: ['exceljs'] } },
    },
  },
  // Module workers so the export worker can lazy-load ExcelJS.
  worker: { format: 'es' },
  test: { environment: 'node' },
} as never);
