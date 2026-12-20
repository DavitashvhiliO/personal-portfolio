// Prints the resume page (resume/index.html) to the two PDFs the site serves.
// Usage: npm run resume   (needs Microsoft Edge or Google Chrome installed)
import { createServer } from 'vite';
import { execFile } from 'node:child_process';
import { existsSync, mkdtempSync, rmSync, statSync } from 'node:fs';
import { promisify } from 'node:util';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const run = promisify(execFile);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'src/assets/Resume');

const browsers = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].filter(Boolean);
const browser = browsers.find((p) => existsSync(p));
if (!browser) throw new Error('No Edge or Chrome found. Set CHROME_PATH.');

const server = await createServer({ root, server: { port: 5199, strictPort: true }, logLevel: 'error' });
await server.listen();

// A throwaway profile, so an already-open browser window cannot block the print.
const profile = mkdtempSync(path.join(os.tmpdir(), 'resume-pdf-'));

try {
  for (const lang of ['ka', 'en']) {
    const out = path.join(outDir, `Otar-Davitashvili-Resume-${lang.toUpperCase()}.pdf`);
    // Async on purpose: a sync spawn would block this process, and with it the dev server the browser loads from.
    await run(browser, [
      '--headless=new',
      `--user-data-dir=${profile}`,
      '--disable-gpu',
      '--no-pdf-header-footer',
      '--run-all-compositor-stages-before-draw',
      '--virtual-time-budget=20000',
      `--print-to-pdf=${out}`,
      `http://localhost:5199/resume/?lang=${lang}`,
    ], { timeout: 60000 });
    console.log(`${path.relative(root, out)}  ${(statSync(out).size / 1024).toFixed(0)} KB`);
  }
} finally {
  await server.close();
  rmSync(profile, { recursive: true, force: true });
}
