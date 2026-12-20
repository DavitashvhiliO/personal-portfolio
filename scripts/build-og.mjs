// Renders the social share cards (public/og-en.jpg, public/og-ka.jpg) from scripts/og/og.html.
// Needs Playwright with Chromium: `npx playwright install chromium` once, then `node scripts/build-og.mjs`.
// Pass --theme=light to render the light variant.
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const { chromium } = createRequire(import.meta.url)('playwright');
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const theme = process.argv.find((a) => a.startsWith('--theme='))?.split('=')[1] ?? 'dark';
const out = process.argv.find((a) => a.startsWith('--out='))?.split('=')[1] ?? path.join(root, 'public');
const page = await (await chromium.launch()).newPage({ viewport: { width: 1200, height: 630 } });

for (const lang of ['en', 'ka']) {
  const url = pathToFileURL(path.join(root, 'scripts/og/og.html')).href + `?lang=${lang}&theme=${theme}`;
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  const suffix = theme === 'dark' ? '' : `-${theme}`;
  await page.screenshot({ path: path.join(out, `og-${lang}${suffix}.jpg`), type: 'jpeg', quality: 90 });
  console.log(`og-${lang}${suffix}.jpg`);
}
await page.context().browser().close();
