import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { FileText, Moon, Sun } from 'lucide-react';
import { usePrefs } from '../preferences';
import { useScroll2, EASE_OUT } from '../motion';
import type { SectionId } from '../content';
import { Button, IconButton, cx } from './ui';

export const SECTIONS: readonly SectionId[] = ['work', 'services', 'contact'];

/** OD monogram. The two halves play off each other on hover. */
export function Logo({ onClick }: { onClick?: () => void }) {
  const { lang } = usePrefs();
  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label={lang === 'ka' ? 'ოთარ დავითაშვილი, გვერდის თავში' : 'Otar Davitashvili, back to top'}
      className="group/logo relative -m-1 rounded-md p-1"
      initial="rest"
      whileHover="hover"
      whileTap={{ scale: 0.94 }}
    >
      <svg width="56" height="28" viewBox="0 0 56 28" fill="none" aria-hidden className="block overflow-visible">
        <motion.path
          d="M42 0H28V28H42C49.7311 28 56 21.7311 56 14C56 6.26889 49.7311 0 42 0ZM42 16.625V14.875H35L42 11.375V13.125H49L42 16.625Z"
          fill="#A68BE8"
          variants={{ rest: { x: 0 }, hover: { x: 3 } }}
          transition={{ type: 'spring', stiffness: 400, damping: 18 }}
        />
        <motion.path
          d="M14 2.38419e-07C6.26889 2.38419e-07 0 6.26889 0 14C0 21.7311 6.26889 28 14 28C21.7311 28 28 21.7311 28 14C28 6.26889 21.7311 2.38419e-07 14 2.38419e-07ZM14.875 14V21L11.375 14H13.125V7L16.625 14H14.875Z"
          fill="#50C878"
          style={{ originX: '14px', originY: '14px' }}
          variants={{ rest: { rotate: 0, x: 0 }, hover: { rotate: 180, x: -3 } }}
          transition={{ type: 'spring', stiffness: 260, damping: 18 }}
        />
      </svg>
    </motion.button>
  );
}

export function NavLinks({
  active,
  onNavigate,
  layoutGroup,
  pill = false,
  className,
  itemClassName,
}: {
  active: SectionId | null;
  onNavigate: (id: SectionId) => void;
  layoutGroup: string;
  pill?: boolean;
  className?: string;
  itemClassName?: string;
}) {
  const { t, lang } = usePrefs();
  const [hovered, setHovered] = useState<SectionId | null>(null);
  const highlight = hovered ?? active;
  return (
    <nav aria-label={lang === 'ka' ? 'მთავარი ნავიგაცია' : 'Primary'} className={cx('flex items-center gap-1', className)} onMouseLeave={() => setHovered(null)}>
      {SECTIONS.map((id) => {
        const isActive = active === id;
        return (
          <a
            key={id}
            href={`#${id}`}
            aria-current={isActive ? 'true' : undefined}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(id);
            }}
            onMouseEnter={pill ? () => setHovered(id) : undefined}
            onFocus={pill ? () => setHovered(id) : undefined}
            onBlur={pill ? () => setHovered(null) : undefined}
            className={cx(
              'relative flex items-center t-label transition-colors duration-300',
              pill ? 'rounded-full py-2.5' : 'rounded-md py-2',
              isActive
                ? 'text-fg-brand'
                : pill
                  ? highlight === id
                    ? 'text-fg'
                    : 'text-fg-muted'
                  : 'text-fg-muted hover:text-fg focus-visible:text-fg',
              itemClassName,
            )}
          >
            {pill && highlight === id && (
              <motion.span
                layoutId={`${layoutGroup}-pill`}
                className="absolute inset-0 rounded-full bg-hover"
                transition={{ type: 'spring', stiffness: 420, damping: 34 }}
              />
            )}
            <span className="relative">{t.nav[id]}</span>
          </a>
        );
      })}
    </nav>
  );
}

export function Header({ active }: { active: SectionId | null }) {
  const { t, lang, toggleLang, theme, toggleTheme, setSheetOpen } = usePrefs();
  const scroll = useScroll2();
  const themeBtn = useRef<HTMLButtonElement>(null);
  // Clear over the hero glow, solid once the page moves
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(scrollY > 8);
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
    <a
      href="#main"
      className="fixed left-4 top-3 z-50 -translate-y-24 rounded-md bg-surface px-4 py-2 t-label text-fg shadow-lg focus-visible:translate-y-0"
    >
      {t.header.skip}
    </a>
    <motion.header
      initial={{ y: -64, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, ease: EASE_OUT, delay: 0.1 }}
      className={cx(
        'fixed inset-x-0 top-0 z-40 h-[var(--header-h)] border-b transition-[background-color,border-color] duration-300',
        scrolled ? 'border-line bg-canvas/95 backdrop-blur-xl' : 'border-transparent bg-transparent',
      )}
    >
      <div className="relative flex h-full items-center justify-between px-page">
        <Logo onClick={() => scroll.scrollTo(0)} />

        <NavLinks
          active={active}
          onNavigate={(id) => scroll.scrollTo(`#${id}`)}
          layoutGroup="header"
          itemClassName="px-4"
          className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 lg:flex"
        />

        <div className="flex items-center gap-2">
          <Button icon={FileText} onClick={() => setSheetOpen(true)} aria-haspopup="dialog">
            {t.header.cv}
          </Button>
          <Button onClick={toggleLang} aria-label={lang === 'ka' ? 'Switch to English' : 'ქართულზე გადართვა'} lang={lang === 'ka' ? 'en' : 'ka'} className="min-w-12 overflow-hidden">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={t.header.switchLang}
                initial={{ y: 18, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -18, opacity: 0 }}
                transition={{ duration: 0.35, ease: EASE_OUT }}
                className="inline-block"
              >
                {t.header.switchLang}
              </motion.span>
            </AnimatePresence>
          </Button>
          <IconButton
            ref={themeBtn}
            icon={Sun}
            label={theme === 'dark' ? t.header.themeToLight : t.header.themeToDark}
            className="overflow-hidden"
            onClick={() => {
              const r = themeBtn.current?.getBoundingClientRect();
              toggleTheme(r ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : undefined);
            }}
          >
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={theme}
                initial={{ rotate: -90, scale: 0.4, opacity: 0 }}
                animate={{ rotate: 0, scale: 1, opacity: 1 }}
                exit={{ rotate: 90, scale: 0.4, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="flex"
              >
                {theme === 'dark' ? <Sun size={16} strokeWidth={1.33} aria-hidden /> : <Moon size={16} strokeWidth={1.33} aria-hidden />}
              </motion.span>
            </AnimatePresence>
          </IconButton>
        </div>
      </div>
    </motion.header>
    </>
  );
}

/** Mobile navigation: floating pill fixed 24px above the bottom edge. */
export function FloatingNav({ active, visible }: { active: SectionId | null; visible: boolean }) {
  const scroll = useScroll2();
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 80, opacity: 0, scale: 0.9 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 80, opacity: 0, scale: 0.9 }}
          transition={{ type: 'spring', stiffness: 320, damping: 28 }}
          className="fixed inset-x-0 bottom-6 z-40 flex justify-center px-5 lg:hidden"
        >
          <div className="rounded-full border border-line bg-surface/95 p-1 shadow-lg backdrop-blur-xl">
            <NavLinks
              active={active}
              onNavigate={(id) => scroll.scrollTo(`#${id}`)}
              layoutGroup="floating"
              pill
              itemClassName="px-4 max-[399px]:px-3 max-[359px]:px-2 max-[359px]:text-[13px]"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
