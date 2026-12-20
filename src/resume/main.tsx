import { createRoot } from 'react-dom/client';
import '../styles/index.css';
import { Resume } from './Resume';
import type { Lang } from '../app/content';

const lang: Lang = new URLSearchParams(location.search).get('lang') === 'ka' ? 'ka' : 'en';
document.documentElement.lang = lang;
document.documentElement.dataset.theme = 'light';

// Render only once Google Sans is in, so the PDF never captures a fallback font.
const weights = ['400', '500', '700'].map((w) => document.fonts.load(`${w} 16px "Google Sans"`, 'Aაბ'));
Promise.all(weights)
  .catch(() => undefined)
  .then(() => {
    createRoot(document.getElementById('root')!).render(<Resume lang={lang} />);
    requestAnimationFrame(() => document.documentElement.classList.add('ready'));
  });
