import { useId, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { usePrefs } from '../preferences';
import { CountUp, EASE_OUT, Reveal, SplitText } from '../motion';

function PlusMinus({ open }: { open: boolean }) {
  return (
    <span className="relative flex size-8 shrink-0 items-center justify-center rounded-full transition-colors duration-300 group-hover/acc:bg-hover">
      <svg width="20" height="20" viewBox="0 0 16 16" fill="none" aria-hidden className="text-fg">
        <path d="M3.333 8h9.334" stroke="currentColor" strokeWidth="1.33" strokeLinecap="round" />
        <motion.path
          d="M8 3.333v9.334"
          stroke="currentColor"
          strokeWidth="1.33"
          strokeLinecap="round"
          initial={false}
          animate={{ rotate: open ? 90 : 0, opacity: open ? 0 : 1 }}
          style={{ originX: '8px', originY: '8px' }}
          transition={{ duration: 0.4, ease: EASE_OUT }}
        />
      </svg>
    </span>
  );
}

function AccordionItem({
  title,
  body,
  open,
  onToggle,
}: {
  title: string;
  body: string;
  open: boolean;
  onToggle: () => void;
}) {
  const id = useId();
  return (
    <div className="relative border-b border-line">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={onToggle}
          className="group/acc flex w-full items-center gap-4 py-6 text-left"
        >
          <span className="flex-1 t-h3 text-fg transition-transform duration-500 ease-[var(--ease-out)] group-hover/acc:translate-x-1.5">
            {title}
          </span>
          <PlusMinus open={open} />
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={id}
            role="region"
            key="body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ height: { duration: 0.55, ease: EASE_OUT }, opacity: { duration: 0.35 } }}
            className="overflow-hidden"
          >
            <motion.p
              initial={{ y: -8 }}
              animate={{ y: 0 }}
              exit={{ y: -8 }}
              transition={{ duration: 0.5, ease: EASE_OUT }}
              className="pb-6 t-body text-fg-muted"
            >
              {body}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.span
        aria-hidden
        className="absolute bottom-[-1px] left-0 h-px w-full origin-left bg-brand"
        initial={false}
        animate={{ scaleX: open ? 1 : 0 }}
        transition={{ duration: 0.7, ease: EASE_OUT }}
      />
    </div>
  );
}

export function Services() {
  const { t } = usePrefs();
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="services" className="border-t border-line px-page py-[var(--section-y)]">
      <div className="flex flex-col gap-[var(--section-gap)] lg:flex-row lg:items-start">
        <div className="flex flex-col gap-4 lg:w-[38%] lg:max-w-[456px] lg:shrink-0">
          <h2 className="t-h2 text-fg">
            <SplitText text={t.services.title} />
          </h2>
          <Reveal delay={0.1}>
            <p className="t-body text-fg-muted">{t.services.description}</p>
          </Reveal>
          <div className="flex flex-col gap-4 pt-6">
            {t.services.stats.map((s, i) => (
              <Reveal key={s.label} delay={0.15 + i * 0.1}>
                <div className="flex flex-col gap-6 rounded-xl border border-line bg-surface p-6 shadow-xs transition-[transform,border-color] duration-500 ease-[var(--ease-out)] hover:-translate-y-1 hover:border-line-strong">
                  <p className="t-label text-fg-muted">{s.label}</p>
                  <p className="t-stat text-fg tabular-nums">
                    <CountUp value={s.value} />
                    {s.suffix}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="min-w-0 flex-1">
          {t.services.items.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.05} y={16}>
              <AccordionItem
                title={item.title}
                body={item.body}
                open={open === i}
                onToggle={() => setOpen((o) => (o === i ? null : i))}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

