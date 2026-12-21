import { useEffect, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion, type PanInfo } from 'motion/react';
import { Download, X } from 'lucide-react';
import cvEn from '@/assets/Resume/Otar-Davitashvili-Resume-EN.pdf';
import cvKa from '@/assets/Resume/Otar-Davitashvili-Resume-KA.pdf';
import { usePrefs } from '../preferences';
import { EASE_OUT, useScroll2 } from '../motion';
import { IconButton, LinkButton, Tag, cx } from './ui';

type TabId = 'experience' | 'skills' | 'education';
const TABS: TabId[] = ['experience', 'skills', 'education'];

const item = {
  hidden: { opacity: 0, y: 14 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE_OUT, delay: 0.04 * i } }),
};

function Stagger({ i, children, className }: { i: number; children: ReactNode; className?: string }) {
  return (
    <motion.div custom={i} variants={item} initial="hidden" animate="show" className={className}>
      {children}
    </motion.div>
  );
}

function Experience() {
  const { t } = usePrefs();
  return (
    <div className="flex flex-col">
      {t.sheet.jobs.map((job, i) => (
        <Stagger key={job.title + job.company} i={i} className="flex flex-col gap-2 border-t border-line py-6">
          <h3 className="t-title text-fg">{job.title}</h3>
          <p className="t-small text-fg">{job.company}</p>
          <p className="t-caption text-fg-brand">{job.period}</p>
          <div className="t-body text-fg-muted">
            {job.intro && <p>{job.intro}</p>}
            {job.points && (
              <ul className="list-disc ps-6 marker:text-fg-muted">
                {job.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            )}
            {job.text && <p>{job.text}</p>}
          </div>
        </Stagger>
      ))}
    </div>
  );
}

function TagGroups({ title, groups, offset }: { title: string; groups: { group: string; tags: string[] }[]; offset: number }) {
  return (
    <div className="flex flex-col gap-4 py-6">
      <Stagger i={offset}>
        <h3 className="t-title text-fg">{title}</h3>
      </Stagger>
      {groups.map((g, i) => (
        <Stagger key={g.group} i={offset + i + 1} className="flex flex-col gap-3">
          <p className="t-label text-fg-muted">{g.group}</p>
          <div className="flex flex-wrap gap-2">
            {g.tags.map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </div>
        </Stagger>
      ))}
    </div>
  );
}

function Skills() {
  const { t } = usePrefs();
  return (
    <div className="flex flex-col">
      <TagGroups title={t.sheet.skillsTitle} groups={t.sheet.skills} offset={0} />
      <div className="h-px w-full bg-[var(--border-default)]" />
      <TagGroups title={t.sheet.toolsTitle} groups={t.sheet.tools} offset={4} />
    </div>
  );
}

function Education() {
  const { t } = usePrefs();
  const edu = t.sheet.education;
  return (
    <div className="flex flex-col">
      <div className="flex flex-col gap-4 py-6">
        <Stagger i={0}>
          <h3 className="t-title text-fg">{t.sheet.educationTitle}</h3>
        </Stagger>
        {edu.map((e, i) => (
          <Stagger
            key={e.degree}
            i={i + 1}
            className={cx('flex flex-col gap-1', i < edu.length - 1 && 'border-b border-line pb-4')}
          >
            <p className="t-body text-fg">{e.degree}</p>
            <p className="t-small text-fg-muted">{e.school}</p>
          </Stagger>
        ))}
      </div>
      <div className="flex flex-col gap-4 py-6">
        <Stagger i={edu.length + 1}>
          <h3 className="t-title text-fg">{t.sheet.languagesTitle}</h3>
        </Stagger>
        {t.sheet.languages.map((l, i) => (
          <Stagger key={l.name} i={edu.length + 2 + i} className="flex items-center justify-between gap-4 py-2">
            <p className="t-body text-fg">{l.name}</p>
            <p className="t-small text-fg-muted">{l.level}</p>
          </Stagger>
        ))}
      </div>
    </div>
  );
}

export function SideSheet() {
  const { t, sheetOpen, setSheetOpen } = usePrefs();
  const scroll = useScroll2();
  const [tab, setTab] = useState<TabId>('experience');
  const [dir, setDir] = useState(1);
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(pointer: coarse)');
    setIsTouch(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setIsTouch(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const close = () => setSheetOpen(false);

  useEffect(() => {
    if (!sheetOpen) return;
    returnFocus.current = document.activeElement as HTMLElement | null;
    scroll.stop();
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    const id = setTimeout(() => closeRef.current?.focus(), 50);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setSheetOpen(false);
      }
      if (e.key === 'Tab' && panelRef.current) {
        // Keep focus inside the sheet. Only elements reachable by Tab count:
        // inactive tabs (tabindex -1) are skipped, the scrollable panel is included.
        const nodes = Array.from(
          panelRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        ).filter((el) => el.tabIndex >= 0 && el.getClientRects().length > 0);
        if (!nodes.length) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        const current = document.activeElement as HTMLElement | null;
        const inside = !!current && panelRef.current.contains(current);
        if (e.shiftKey && (!inside || current === first)) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && (!inside || current === last)) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    addEventListener('keydown', onKey);
    return () => {
      clearTimeout(id);
      removeEventListener('keydown', onKey);
      document.documentElement.style.overflow = prevOverflow;
      scroll.start();
      returnFocus.current?.focus?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sheetOpen]);

  const selectTab = (next: TabId) => {
    if (next === tab) return;
    setDir(TABS.indexOf(next) > TABS.indexOf(tab) ? 1 : -1);
    setTab(next);
    contentRef.current?.scrollTo({ top: 0 });
  };

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x > 120 || info.velocity.x > 600) close();
  };

  const cv = { en: cvEn, ka: cvKa };

  return (
    <AnimatePresence>
      {sheetOpen && (
        <div className="fixed inset-0 z-50">
          <motion.div
            className="absolute inset-0 bg-overlay backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            onClick={close}
          />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="sheet-title"
            className="absolute inset-0 flex flex-col overflow-hidden bg-elevated md:inset-y-4 md:left-auto md:right-4 md:w-[560px] md:rounded-xl md:border md:border-line md:shadow-sheet"
            initial={{ x: '105%' }}
            animate={{ x: 0 }}
            exit={{ x: '105%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 36, mass: 0.9 }}
            drag={isTouch ? 'x' : false}
            dragDirectionLock
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={{ left: 0, right: 0.6 }}
            onDragEnd={onDragEnd}
          >
            {/* Header */}
            <div className="flex flex-col gap-4 border-b border-line px-[var(--sheet-pad)] pb-4 pt-6">
              <div className="flex items-start gap-4">
                <div className="flex flex-1 flex-col gap-1">
                  <h2 id="sheet-title" className="t-title text-fg">
                    {t.sheet.title}
                  </h2>
                  <p className="t-small text-fg-muted">{t.sheet.name}</p>
                </div>
                <IconButton ref={closeRef} icon={X} label={t.sheet.close} onClick={close} className="hover:rotate-90" />
              </div>
              <div className="flex gap-2">
                <LinkButton size="lg" href={cv.en} download icon={Download} nudge="y" className="min-w-0 flex-1 px-3">
                  {t.sheet.downloadEn}
                </LinkButton>
                <LinkButton size="lg" href={cv.ka} download icon={Download} nudge="y" className="min-w-0 flex-1 px-3">
                  {t.sheet.downloadKa}
                </LinkButton>
              </div>
            </div>

            {/* Tabs */}
            <div className="px-[var(--sheet-pad)] py-2">
              <div role="tablist" aria-label={t.sheet.title} className="flex items-center rounded-lg bg-muted-bg p-1">
                {TABS.map((id) => {
                  const active = tab === id;
                  return (
                    <button
                      key={id}
                      role="tab"
                      type="button"
                      id={`tab-${id}`}
                      aria-selected={active}
                      aria-controls="sheet-panel"
                      tabIndex={active ? 0 : -1}
                      onClick={() => selectTab(id)}
                      onKeyDown={(e) => {
                        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
                        const next = TABS[(TABS.indexOf(tab) + (e.key === 'ArrowRight' ? 1 : TABS.length - 1)) % TABS.length];
                        selectTab(next);
                        document.getElementById(`tab-${next}`)?.focus();
                      }}
                      className={cx(
                        'relative flex min-h-11 min-w-0 flex-auto items-center justify-center rounded-md px-2 py-2 t-label transition-colors duration-300 sm:min-h-0 sm:flex-1 sm:px-3',
                        active ? 'text-fg' : 'text-fg-muted hover:text-fg',
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId="sheet-tab"
                          className="absolute inset-0 rounded-md border border-line-strong bg-canvas shadow-xs"
                          transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        />
                      )}
                      <span className="relative whitespace-nowrap">{t.sheet.tabs[id]}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Content */}
            <div
              ref={contentRef}
              id="sheet-panel"
              role="tabpanel"
              tabIndex={0}
              aria-labelledby={`tab-${tab}`}
              data-lenis-prevent
              className="thin-scroll relative flex-1 overflow-y-auto overflow-x-hidden overscroll-contain px-[var(--sheet-pad)] pb-12 pt-2"
            >
              <AnimatePresence mode="wait" custom={dir} initial={false}>
                <motion.div
                  key={tab}
                  custom={dir}
                  variants={{
                    enter: (d: number) => ({ x: 28 * d, opacity: 0, filter: 'blur(4px)' }),
                    center: { x: 0, opacity: 1, filter: 'blur(0px)' },
                    exit: (d: number) => ({ x: -28 * d, opacity: 0, filter: 'blur(4px)' }),
                  }}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.32, ease: EASE_OUT }}
                >
                  {tab === 'experience' && <Experience />}
                  {tab === 'skills' && <Skills />}
                  {tab === 'education' && <Education />}
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
