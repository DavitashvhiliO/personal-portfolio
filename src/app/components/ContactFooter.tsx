import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'motion/react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { usePrefs } from '../preferences';
import { EMAIL, LINKEDIN } from '../content';
import { EASE_OUT, Reveal, SplitText } from '../motion';
import { Badge, Button, LinkButton } from './ui';

function CopyButton({ label, done }: { label: string; done: string }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const id = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(id);
  }, [copied]);

  const copy = async () => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(EMAIL);
      ok = true;
    } catch {
      const ta = document.createElement('textarea');
      ta.value = EMAIL;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        ok = document.execCommand('copy');
      } catch {
        ok = false;
      }
      ta.remove();
    }
    if (ok) setCopied(true);
    else location.href = `mailto:${EMAIL}`;
  };

  return (
    <Button size="lg" onClick={copy} aria-live="polite" className="w-full overflow-hidden sm:w-auto">
      <motion.span layout className="flex items-center gap-2">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={copied ? 'done' : 'idle'}
            initial={{ y: 20, opacity: 0, filter: 'blur(4px)' }}
            animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
            exit={{ y: -20, opacity: 0, filter: 'blur(4px)' }}
            transition={{ duration: 0.35, ease: EASE_OUT }}
            className="flex items-center gap-2"
          >
            {copied ? done : label}
            {copied ? (
              <Check size={16} strokeWidth={1.33} aria-hidden className="text-fg-brand" />
            ) : (
              <Copy size={16} strokeWidth={1.33} aria-hidden />
            )}
          </motion.span>
        </AnimatePresence>
      </motion.span>
    </Button>
  );
}

export function Contact() {
  const { t } = usePrefs();
  return (
    <section id="contact" className="border-t border-line px-page py-[var(--section-y)]">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-[var(--section-gap)]">
        <div className="flex min-w-0 flex-1 flex-col items-start gap-6">
          <h2 className="t-h2 text-fg">
            <SplitText text={t.contact.title} />
          </h2>
          <Reveal delay={0.15}>
            <Badge>{t.contact.availability}</Badge>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="w-full lg:w-[596px] lg:shrink-0">
          <div className="relative flex flex-col gap-6 overflow-hidden rounded-xl border border-line bg-surface p-8">
            <motion.div
              aria-hidden
              className="pointer-events-none absolute -right-24 -top-24 size-64 rounded-full [background:radial-gradient(closest-side,var(--color-brand),transparent)]"
              style={{ opacity: 'var(--contact-glow-opacity)' }}
              animate={{ scale: [1, 1.25, 1], x: [0, -20, 0], y: [0, 16, 0] }}
              transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
            />
            <p className="relative t-lead text-fg-muted">{t.contact.message}</p>
            <div className="relative flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <LinkButton variant="primary" size="lg" href={`mailto:${EMAIL}`} icon={Mail} nudge="x" className="w-full sm:w-auto">
                {EMAIL}
              </LinkButton>
              <CopyButton label={t.contact.copy} done={t.contact.copied} />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Wordmark({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' });
  const words = text.split(' ');
  let n = 0;
  return (
    <p ref={ref} role="img" className="w-full text-center t-display-xl text-fg" aria-label={text}>
      {words.map((word, wi) => (
        <span key={wi} className="inline-block whitespace-nowrap" aria-hidden>
          {Array.from(word).map((ch) => {
            const i = n++;
            return (
              <span key={i} className="inline-block overflow-hidden pb-[0.1em] -mb-[0.1em] align-top">
                <motion.span
                  className="inline-block cursor-default"
                  initial={{ y: '105%' }}
                  animate={inView ? { y: '0%' } : { y: '105%' }}
                  transition={{ duration: 1, ease: EASE_OUT, delay: i * 0.035 }}
                  whileHover={{ y: '-12%', color: 'var(--text-brand)', transition: { type: 'spring', stiffness: 500, damping: 12 } }}
                >
                  {ch}
                </motion.span>
              </span>
            );
          })}
          {wi < words.length - 1 && <span className="inline-block w-[0.28em]" />}
        </span>
      ))}
    </p>
  );
}

export function Footer() {
  const { t } = usePrefs();
  return (
    <footer className="flex flex-col gap-8 border-t border-line px-page pb-28 pt-16 md:gap-12 md:pb-12">
      <Wordmark text={t.footer.wordmark} />
      <div className="flex flex-wrap items-center justify-between gap-4">
        <LinkButton
          variant="ghost"
          href={LINKEDIN}
          target="_blank"
          rel="noopener noreferrer"
          icon={ArrowUpRight}
          nudge="xy"
        >
          LinkedIn
        </LinkButton>
        <p className="t-small text-fg-muted">{t.footer.copyright}</p>
      </div>
    </footer>
  );
}
