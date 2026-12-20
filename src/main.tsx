import { createRoot } from 'react-dom/client';
import App from './app/App';
import './styles/index.css';

const root = document.getElementById('root')!;

// Google Sans is the only typeface: hold the first paint until it is ready (max 2.5s)
// so no other font ever flashes in, then let the intro play.
const fontsReady = Promise.race([
  Promise.all([
    document.fonts.load('400 16px "Google Sans"', 'აბAb'),
    document.fonts.load('500 16px "Google Sans"', 'აბAb'),
    document.fonts.load('700 16px "Google Sans"', 'აბAb'),
  ]),
  new Promise((resolve) => setTimeout(resolve, 2500)),
]);

fontsReady.finally(() => {
  createRoot(root).render(<App />);
  document.documentElement.classList.add('ready');
});
