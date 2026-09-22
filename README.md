# Otar Davitashvili - UI/UX Designer Portfolio

This is a modern, bilingual (KA/EN), responsive web portfolio built with React, Vite, and Tailwind CSS.

## Features
- **Bilingual Context**: Switch seamlessly between Georgian and English.
- **Dark/Light Theme**: Syncs with system defaults and allows manual toggling.
- **Responsive Layout**: Works flawlessly on Desktop and Mobile (features a mobile slide-out menu).
- **Interactive UI**: Custom cursors, smooth scrolling (Lenis), and micro-animations.
- **Performance Optimized**: Uses WebP assets and modular React components.

## Development

1. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`

2. Run the development server:
   \`\`\`bash
   npm run dev
   \`\`\`

3. Type-check and build for production:
   \`\`\`bash
   npm run build
   \`\`\`
   `build` runs `tsc --noEmit` first, so a type error or an import that points at
   a missing file fails the build instead of slipping through to deploy.

## Routing

The app is a single-page build served by Vercel. `vercel.json` rewrites every
path to `index.html`, and the language provider owns `/en` and `/ka`, keeping
`<html lang>`, the document title, description, canonical and Open Graph tags
in sync with the active locale.