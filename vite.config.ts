import { defineConfig } from 'vite'
import path from 'path'
import { fileURLToPath } from 'url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import fs from 'fs'
import type { Plugin } from 'vite'
import { META, SITE } from './src/meta'

const rootDir = path.dirname(fileURLToPath(import.meta.url))

const escapeAttr = (v: string) => v.replace(/&/g, '&amp;').replace(/"/g, '&quot;')

/**
 * Writes dist/ka/index.html and dist/en/index.html: copies of the built page with
 * that locale's title, description, Open Graph and Twitter tags baked in. Link
 * preview crawlers don't run JS, so without this every share would show English.
 */
function localizedPages(): Plugin {
  let outDir = 'dist'
  return {
    name: 'localized-pages',
    apply: 'build',
    configResolved(c) {
      outDir = path.resolve(c.root, c.build.outDir)
    },
    closeBundle() {
      const base = fs.readFileSync(path.join(outDir, 'index.html'), 'utf8')
      for (const lang of ['ka', 'en'] as const) {
        const m = META[lang]
        const other = META[lang === 'ka' ? 'en' : 'ka']
        const url = `${SITE}/${lang}`
        const values: Record<string, string> = {
          'name="title"': m.title,
          'name="description"': m.description,
          'property="og:url"': url,
          'property="og:title"': m.title,
          'property="og:description"': m.description,
          'property="og:image"': m.image,
          'property="og:image:alt"': m.imageAlt,
          'property="og:locale"': m.locale,
          'property="og:locale:alternate"': other.locale,
          'property="twitter:url"': url,
          'property="twitter:title"': m.title,
          'property="twitter:description"': m.description,
          'property="twitter:image"': m.image,
        }
        let html = base
          .replace(/<html lang="[^"]*"/, `<html lang="${lang}"`)
          .replace(/<title>[^<]*<\/title>/, `<title>${escapeAttr(m.title)}</title>`)
          .replace(/(<link rel="canonical" href=")[^"]*"/, `$1${url}"`)
        for (const [key, value] of Object.entries(values)) {
          const re = new RegExp(`(<meta ${key} content=")[^"]*"`)
          if (!re.test(html)) throw new Error(`localized-pages: <meta ${key}> not found in index.html`)
          html = html.replace(re, `$1${escapeAttr(value)}"`)
        }
        fs.mkdirSync(path.join(outDir, lang), { recursive: true })
        fs.writeFileSync(path.join(outDir, lang, 'index.html'), html)
      }
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), localizedPages()],
  resolve: {
    alias: {
      // Alias @ to the src directory
      '@': path.resolve(rootDir, './src'),
    },
  },
  build: {
    // Surface anything the bundler cannot resolve instead of silently
    // treating it as an external dependency.
    rollupOptions: {
      onwarn(warning, warn) {
        if (warning.code === 'UNRESOLVED_IMPORT') {
          throw new Error(`Unresolved import: ${warning.message}`)
        }
        warn(warning)
      },
    },
  },
})
