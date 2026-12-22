import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { ArrowUpRight, Mail } from 'lucide-react';
import { usePrefs } from '../preferences';
import type { Project } from '../content';
import { EASE_OUT, Reveal, SplitText, useScroll2 } from '../motion';
import { Badge, LinkButton, cx } from './ui';

// Smaller and AVIF copies of each project screenshot, picked by the browser
const variants = import.meta.glob<string>('../../assets/img/project-*.{avif,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
});
const variant = (id: string, suffix: string) => variants[`../../assets/img/project-${id}${suffix}`];
const IMG_SIZES = '(min-width: 1024px) 566px, calc(100vw - 56px)';

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { t } = usePrefs();
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  // Image drifts inside its frame as the card travels through the viewport.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['-3%', '3%']);

  // Soft spotlight that follows the pointer.
  const mx = useMotionValue(-400);
  const my = useMotionValue(-400);
  const sx = useSpring(mx, { stiffness: 300, damping: 40 });
  const sy = useSpring(my, { stiffness: 300, damping: 40 });
  const spotlight = useMotionTemplate`radial-gradient(420px circle at ${sx}px ${sy}px, var(--bg-brand-subtle), transparent 70%)`;
  const onMove = (e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(e.clientX - r.left);
    my.set(e.clientY - r.top);
  };

  const external = project.action.kind === 'external';

  return (
    <motion.article
      ref={ref}
      id={`project-${project.id}`}
      data-project-index={index}
      onMouseMove={onMove}
      initial={{ opacity: 0, y: 48, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 1, ease: EASE_OUT }}
      className="group/card relative flex w-full scroll-mt-28 flex-col overflow-hidden rounded-xl border border-line bg-surface p-2 shadow-sm transition-[border-color,box-shadow] duration-500 hover:border-line-strong hover:shadow-lg"
    >
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/card:opacity-100"
        style={{ background: spotlight }}
      />

      <div className="relative aspect-[566/320] w-full overflow-hidden rounded-lg bg-muted-bg">
        <picture>
          <source
            type="image/avif"
            sizes={IMG_SIZES}
            srcSet={`${variant(project.id, '-640.avif')} 640w, ${variant(project.id, '.avif')} 1280w`}
          />
          <motion.img
            src={project.image}
            srcSet={`${variant(project.id, '-640.webp')} 640w, ${project.image} 1280w`}
            sizes={IMG_SIZES}
            alt=""
            loading="lazy"
            decoding="async"
            width={1280}
            height={720}
            style={{ y: imgY }}
            className="absolute inset-x-0 top-[-3%] h-[106%] w-full object-cover transition-transform duration-[1.2s] ease-[var(--ease-out)] group-hover/card:scale-[1.04]"
          />
        </picture>
        <div className="absolute left-3 top-3">
          <Badge tone={project.status === 'live' ? 'live' : 'neutral'}>
            {project.status === 'live' ? t.work.live : t.work.private}
          </Badge>
        </div>
      </div>

      <div className="relative flex flex-col gap-2 px-4 py-6">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <p className="t-small text-fg-brand">{project.category}</p>
          <p className="t-caption text-fg">{project.period}</p>
        </div>
        <h3 className="t-h3 text-fg">{project.title}</h3>
        <p className="t-body text-fg-muted">{project.description}</p>
      </div>

      <div className="relative h-px w-full bg-[var(--border-default)]" />

      <div className="relative flex items-center gap-4 px-2 pb-2 pt-4">
        <LinkButton
          variant="secondary"
          href={project.action.href}
          icon={external ? ArrowUpRight : Mail}
          nudge={external ? 'xy' : 'x'}
          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          {project.action.label}
        </LinkButton>
      </div>
    </motion.article>
  );
}

function useActiveProject(count: number) {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const line = innerHeight * 0.6;
      let current = 0;
      for (let i = 0; i < count; i++) {
        const el = document.querySelector<HTMLElement>(`[data-project-index="${i}"]`);
        if (el && el.getBoundingClientRect().top < line) current = i;
      }
      setActive((prev) => (prev === current ? prev : current));
    };
    let frame = 0;
    const schedule = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        onScroll();
      });
    };
    onScroll();
    addEventListener('scroll', schedule, { passive: true });
    addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener('scroll', schedule);
      removeEventListener('resize', schedule);
    };
  }, [count]);
  return active;
}

export function SelectedWork() {
  const { t } = usePrefs();
  const scroll = useScroll2();
  const projects = t.work.projects;
  const active = useActiveProject(projects.length);

  return (
    <section id="work" className="relative scroll-mt-0 px-page pb-[var(--section-y)] pt-16">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-start">
        <div className="flex flex-col gap-8 lg:sticky lg:top-[var(--header-h)] lg:w-[48.5%] lg:shrink-0 lg:pt-16">
          <div className="border-b border-line pb-6">
            <h2 className="t-h2 text-fg">
              <SplitText text={t.work.title} />
            </h2>
          </div>
          <Reveal delay={0.1}>
            <p className="t-body text-fg-muted">{t.work.description}</p>
          </Reveal>

          <ol className="hidden flex-col lg:flex">
            {projects.map((p, i) => {
              const isActive = i === active;
              return (
                <Reveal as="li" key={p.id} delay={0.15 + i * 0.06}>
                  <a
                    href={`#project-${p.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scroll.scrollTo(`#project-${p.id}`, { offset: -112 });
                    }}
                    aria-current={isActive ? 'true' : undefined}
                    className={cx(
                      'group/index relative flex items-baseline gap-4 overflow-hidden border-b border-line py-4 transition-colors duration-500',
                      isActive ? 'text-fg' : 'text-fg-muted hover:text-fg',
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="index-bar"
                        className="absolute bottom-[-1px] left-0 h-px w-full bg-brand"
                        transition={{ type: 'spring', stiffness: 260, damping: 30 }}
                      />
                    )}
                    <span
                      className={cx(
                        'w-6 shrink-0 t-label tabular-nums transition-colors duration-500',
                        isActive && 'text-fg-brand',
                      )}
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="t-body transition-transform duration-500 ease-[var(--ease-out)] group-hover/index:translate-x-1.5">
                      {p.title}
                    </span>
                  </a>
                </Reveal>
              );
            })}
          </ol>
        </div>

        <div className="flex min-w-0 flex-1 flex-col items-center gap-8 lg:py-16">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
