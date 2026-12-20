import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import Lenis from 'lenis';
import { motion, useInView, useReducedMotion, type Variants } from 'motion/react';
import { cx } from './components/ui';

export const EASE_OUT = [0.22, 1, 0.36, 1] as const;
export const SPRING = { type: 'spring', stiffness: 380, damping: 32, mass: 0.8 } as const;
export const SOFT_SPRING = { type: 'spring', stiffness: 200, damping: 28 } as const;

/* ── Smooth scrolling ─────────────────────────────────────────── */

interface ScrollApi {
  scrollTo: (target: string | number | HTMLElement, opts?: { offset?: number; immediate?: boolean }) => void;
  stop: () => void;
  start: () => void;
}

const ScrollCtx = createContext<ScrollApi | null>(null);

export function SmoothScroll({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const lenis = new Lenis({ duration: 1.15, easing: (t) => 1 - Math.pow(1 - t, 4), wheelMultiplier: 0.95 });
    lenisRef.current = lenis;
    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reduce]);

  const api: ScrollApi = {
    scrollTo: (target, opts) => {
      const offset = opts?.offset ?? 0;
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, { offset, immediate: opts?.immediate, duration: 1.4 });
        return;
      }
      const el = typeof target === 'string' ? document.querySelector(target) : target;
      if (typeof el === 'number') window.scrollTo({ top: el + offset });
      else if (el instanceof HTMLElement) window.scrollTo({ top: el.getBoundingClientRect().top + scrollY + offset });
    },
    stop: () => lenisRef.current?.stop(),
    start: () => lenisRef.current?.start(),
  };

  return <ScrollCtx.Provider value={api}>{children}</ScrollCtx.Provider>;
}

export function useScroll2() {
  const ctx = useContext(ScrollCtx);
  if (!ctx) throw new Error('useScroll2 must be used inside SmoothScroll');
  return ctx;
}

/* ── Reveal on scroll ─────────────────────────────────────────── */

export function Reveal({
  children,
  className,
  delay = 0,
  y = 24,
  as = 'div',
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: 'div' | 'li' | 'p' | 'span';
}) {
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.9, ease: EASE_OUT, delay }}
    >
      {children}
    </Comp>
  );
}

/** Splits text into words that rise out of a mask, one after another. */
export function SplitText({
  text,
  className,
  delay = 0,
  stagger = 0.06,
  trigger = 'view',
}: {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  trigger?: 'view' | 'mount';
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' });
  const show = trigger === 'mount' || inView;
  const words = text.split(' ');
  const container: Variants = { show: { transition: { staggerChildren: stagger, delayChildren: delay } } };
  const word: Variants = {
    hidden: { y: '110%', rotate: 4 },
    show: { y: '0%', rotate: 0, transition: { duration: 0.9, ease: EASE_OUT } },
  };
  return (
    <motion.span
      ref={ref}
      className={cx('inline', className)}
      variants={container}
      initial="hidden"
      animate={show ? 'show' : 'hidden'}
    >
      <span className="sr-only">{text}</span>
      {words.map((w, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-top">
          <motion.span variants={word} className="inline-block origin-bottom-left">
            {w}
          </motion.span>
          {i < words.length - 1 && '\u00A0'}
        </span>
      ))}
    </motion.span>
  );
}

/** Counts up to `value` once it scrolls into view. */
export function CountUp({ value, duration = 1.4 }: { value: number; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -15% 0px' });
  const [n, setN] = useState(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setN(value);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / (duration * 1000));
      setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, duration, reduce]);
  return <span ref={ref}>{n}</span>;
}

/* ── Active section tracking ──────────────────────────────────── */

export function useActiveSection<T extends string>(ids: readonly T[]) {
  const [active, setActive] = useState<T | null>(null);
  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const line = innerHeight * 0.4;
      let current: T | null = null;
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(current);
    };
    // At most one measurement per frame, however many scroll events fire.
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener('scroll', onScroll);
      removeEventListener('resize', onScroll);
    };
  }, [ids]);
  return active;
}
