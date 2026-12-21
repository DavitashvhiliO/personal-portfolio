import { Fragment, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import portrait from '@/assets/img/portrait-color.webp';
import { usePrefs } from '../preferences';
import { EASE_OUT, SplitText, useScroll2 } from '../motion';
import { Button } from './ui';

function ProfilePic() {
  const [hover, setHover] = useState(false);
  const tilt = { duration: 0.6, ease: EASE_OUT };
  return (
    <motion.button
      type="button"
      aria-label="Portrait"
      aria-hidden="true"
      tabIndex={-1}
      onHoverStart={() => setHover(true)}
      onHoverEnd={() => setHover(false)}
      onTap={() => setHover((h) => !h)}
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.7, ease: EASE_OUT, delay: 0.55 }}
      className="relative flex h-16 w-[77px] shrink-0 cursor-default items-center justify-center md:h-32 md:w-[154px]"
    >
      <motion.span
        className="relative block size-16 overflow-hidden rounded-[12px] shadow-lg md:size-32"
        initial={false}
        animate={{ rotate: hover ? -5 : 10 }}
        transition={tilt}
      >
        <motion.img
          src={portrait}
          alt=""
          draggable={false}
          className="absolute inset-0 size-full object-cover object-top"
          initial={false}
          animate={{ filter: hover ? 'saturate(1)' : 'saturate(0)' }}
          transition={tilt}
          width={128}
          height={128}
        />
      </motion.span>
    </motion.button>
  );
}

function Marquee({ items }: { items: string[] }) {
  const row = (
    <div className="flex shrink-0 items-center gap-6 pr-6" aria-hidden>
      {items.map((item, i) => (
        <Fragment key={i}>
          <span className="text-fg/80">{item}</span>
          <span className="text-fg/40">/</span>
        </Fragment>
      ))}
    </div>
  );
  return (
    <div className="marquee relative w-full overflow-hidden border-y border-line py-4 t-label [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
      <p className="sr-only">{items.join(', ')}</p>
      <div className="marquee-track flex w-max whitespace-nowrap">
        {row}
        {row}
        {row}
        {row}
      </div>
    </div>
  );
}

function ScrollIndicator({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex flex-col items-center gap-3 rounded-md p-2 text-fg-muted transition-colors hover:text-fg"
    >
      <span className="flex h-9 w-6 justify-center rounded-full border border-[var(--icon-muted)] pt-2 transition-colors group-hover:border-fg">
        <span className="wheel h-2 w-1 rounded-full bg-brand" />
      </span>
      <span className="t-caption">{label}</span>
    </button>
  );
}

export function Hero() {
  const { t } = usePrefs();
  const scroll = useScroll2();
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const y = useTransform(progress, [0, 1], [0, reduce ? 0 : -120]);
  const opacity = useTransform(progress, [0, 0.7], [1, 0]);
  const scale = useTransform(progress, [0, 1], [1, reduce ? 1 : 0.94]);
  const indicatorOpacity = useTransform(scrollYProgress, [0, 0.12], [1, 0]);

  const fade = (delay: number) => ({
    initial: reduce ? { opacity: 0 } : { opacity: 0, y: 16, filter: 'blur(8px)' },
    animate: reduce ? { opacity: 1 } : { opacity: 1, y: 0, filter: 'blur(0px)' },
    transition: { duration: 0.9, ease: EASE_OUT, delay },
  });

  return (
    <section
      ref={ref}
      aria-label={t.hero.firstName + ' ' + t.hero.lastName}
      className="relative flex min-h-[780px] flex-col pt-[var(--header-h)] md:h-[100svh] md:min-h-[760px] md:max-h-[1000px]"
    >
      <motion.div
        style={{ y, opacity, scale }}
        className="flex flex-1 flex-col items-center justify-center gap-8 px-page py-6 text-center"
      >
        <div className="flex w-full flex-col items-center gap-4">
          <motion.p {...fade(0.15)} className="t-label text-fg-brand">
            {t.hero.role}
          </motion.p>

          <h1 className="flex w-full flex-wrap items-center justify-center gap-x-4 t-display text-fg">
            <SplitText text={t.hero.firstName} trigger="mount" delay={0.3} />
            <span className="sr-only"> </span>
            <ProfilePic />
            <SplitText text={t.hero.lastName} trigger="mount" delay={0.45} className="basis-full md:basis-auto" />
          </h1>

          <motion.p {...fade(0.75)} className="max-w-[720px] t-lead text-fg-muted">
            {t.hero.intro}
          </motion.p>
        </div>

        <motion.div {...fade(0.9)} className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Button
            variant="primary"
            size="lg"
            icon={ArrowRight}
            nudge="x"
            onClick={() => scroll.scrollTo('#contact')}
          >
            {t.hero.primary}
          </Button>
          <Button size="lg" icon={ChevronDown} nudge="y" onClick={() => scroll.scrollTo('#work')}>
            {t.hero.secondary}
          </Button>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 1.1 }}
        className="flex flex-col items-center gap-4 pb-[var(--hero-footer-bottom)]"
      >
        <Marquee items={t.hero.marquee} />
        <motion.div style={{ opacity: indicatorOpacity }} className="hidden md:block">
          <ScrollIndicator label={t.hero.scroll} onClick={() => scroll.scrollTo('#work')} />
        </motion.div>
      </motion.div>
    </section>
  );
}
