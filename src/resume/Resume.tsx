import type { ReactNode } from 'react';
import { content, EMAIL, LINKEDIN, type Lang } from '../app/content';

/*
 * One-page A4 resume, printed to PDF by scripts/build-resume.mjs.
 * It reads the same content and light-theme tokens as the site, so the
 * PDF and the site stay in step.
 */

const SITE = 'otardavitashvili.com';
const LOCATION: Record<Lang, string> = { ka: 'თბილისი, საქართველო', en: 'Tbilisi, Georgia' };
const LABELS: Record<Lang, { work: string; services: string }> = {
  ka: { work: 'რჩეული პროექტები', services: 'რას ვაკეთებ' },
  en: { work: 'Selected work', services: 'What I do' },
};

// The resume uses no em or en dashes.
const clean = (s: string) => s.replace(/\s*[\u2014\u2013]\s*/g, ': ');
// Date ranges and levels keep a plain hyphen, as the Georgian content does.
const range = (s: string) => s.replace(/\s*[\u2014\u2013]\s*/g, ' - ');

function Logo() {
  return (
    <svg width="44" height="22" viewBox="0 0 56 28" fill="none" aria-hidden>
      <path
        d="M42 0H28V28H42C49.7311 28 56 21.7311 56 14C56 6.26889 49.7311 0 42 0ZM42 16.625V14.875H35L42 11.375V13.125H49L42 16.625Z"
        fill="#A68BE8"
      />
      <path
        d="M14 2.38419e-07C6.26889 2.38419e-07 0 6.26889 0 14C0 21.7311 6.26889 28 14 28C21.7311 28 28 21.7311 28 14C28 6.26889 21.7311 2.38419e-07 14 2.38419e-07ZM14.875 14V21L11.375 14H13.125V7L16.625 14H14.875Z"
        fill="#50C878"
      />
    </svg>
  );
}

function Section({ title, children, className = '' }: { title: string; children: ReactNode; className?: string }) {
  return (
    <section className={`flex flex-col gap-3 ${className}`}>
      <h2 className="flex items-center gap-2 text-[14px] leading-[20px] font-bold text-fg">
        <span className="h-3.5 w-1 rounded-full bg-brand" aria-hidden />
        {title}
      </h2>
      {children}
    </section>
  );
}

function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full border border-line bg-secondary px-2 py-[2px] text-[9px] leading-[14px] font-medium text-fg-muted">
      {children}
    </span>
  );
}

function Group({ title, tags }: { title: string; tags: string[] }) {
  return (
    <div className="flex flex-col gap-1.5">
      <p className="text-[9px] leading-[13px] font-medium text-fg">{title}</p>
      <div className="flex flex-wrap gap-1">
        {tags.map((tag) => (
          <Chip key={tag}>{tag}</Chip>
        ))}
      </div>
    </div>
  );
}

export function Resume({ lang }: { lang: Lang }) {
  const t = content[lang];
  const s = t.sheet;
  const labels = LABELS[lang];
  const live = t.work.projects.filter((p) => p.status === 'live');

  return (
    <>
      <style>{`
        @page { size: A4; margin: 0; }
        html, body { background: var(--bg-canvas); -webkit-print-color-adjust: exact; print-color-adjust: exact; }
        body { margin: 0; }
      `}</style>

      <article className="relative mx-auto flex h-[1123px] w-[794px] flex-col overflow-hidden bg-canvas px-11 pt-8 pb-5 text-fg">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-[560px] left-1/2 h-[1000px] w-[1100px] -translate-x-1/2 rounded-full [background:radial-gradient(closest-side,rgba(120,80,200,0.16),rgba(120,80,200,0.06)_55%,transparent)]"
        />

        {/* Header */}
        <header className="relative flex items-start justify-between gap-8">
          <div className="flex flex-col gap-3">
            <Logo />
            <div className="flex flex-col gap-1">
              <p className="text-[11px] leading-[16px] font-medium text-fg-brand">{t.hero.role}</p>
              <h1 className="text-[32px] leading-[36px] font-bold tracking-[-0.01em]">{s.name}</h1>
            </div>
          </div>
          <ul className="flex flex-col items-end gap-1 pt-1 text-[10px] leading-[15px] text-fg-muted">
            <li><a href={`mailto:${EMAIL}`} className="font-medium text-fg">{EMAIL}</a></li>
            <li><a href={`https://${SITE}`}>{SITE}</a></li>
            <li><a href={LINKEDIN}>{LINKEDIN.replace(/^https:\/\/www\./, '').replace(/\/$/, '')}</a></li>
            <li>{LOCATION[lang]}</li>
          </ul>
        </header>

        <p className="relative mt-4 max-w-[640px] text-[11px] leading-[18px] text-fg-muted">{clean(t.hero.intro)}</p>

        <div className="relative mt-4 h-px bg-line" />

        {/* Body */}
        <div className="relative mt-4 grid flex-1 grid-cols-[1fr_240px] gap-8">
          <div className="flex flex-col gap-5">
            <Section title={s.tabs.experience}>
              <ol className="flex flex-col gap-3.5">
                {s.jobs.map((job) => (
                  <li key={job.title + job.company} className="flex flex-col gap-1">
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="text-[11.5px] leading-[16px] font-bold">{job.title}</h3>
                      <span className="shrink-0 text-[9px] leading-[14px] font-medium text-fg-brand">{range(job.period)}</span>
                    </div>
                    <p className="text-[9.5px] leading-[14px] font-medium text-fg-muted">{job.company}</p>
                    {job.intro && <p className="text-[9.5px] leading-[15px] text-fg-muted">{clean(job.intro)}</p>}
                    {job.points && (
                      <ul className="flex flex-col gap-1">
                        {job.points.map((point) => (
                          <li key={point} className="flex gap-2 text-[9.5px] leading-[15px] text-fg-muted">
                            <span className="mt-[6px] size-[3px] shrink-0 rounded-full bg-brand" aria-hidden />
                            <span>{clean(point)}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    {job.text && <p className="text-[9.5px] leading-[15px] text-fg-muted">{clean(job.text)}</p>}
                  </li>
                ))}
              </ol>
            </Section>

            <Section title={labels.services}>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5">
                {t.services.items.map((item) => (
                  <li key={item.title} className="flex gap-2 text-[9.5px] leading-[14px] font-medium text-fg">
                    <span className="mt-[5px] size-[3px] shrink-0 rounded-full bg-brand" aria-hidden />
                    {item.title}
                  </li>
                ))}
              </ul>
            </Section>

            <Section title={s.languagesTitle}>
              <ul className="flex flex-col gap-1">
                {s.languages.map((l) => (
                  <li key={l.name} className="flex items-baseline justify-between gap-3 text-[9.5px] leading-[14px]">
                    <span className="font-bold">{l.name}</span>
                    <span className="text-fg-muted">{range(l.level)}</span>
                  </li>
                ))}
              </ul>
            </Section>

            <Section title={labels.work}>
              <ul className="flex flex-wrap gap-1">
                {live.map((p) => (
                  <a key={p.id} href={p.action.href}>
                    <Chip>{new URL(p.action.href).hostname} ↗</Chip>
                  </a>
                ))}
              </ul>
            </Section>
          </div>

          <aside className="flex flex-col gap-5">
            <Section title={s.skillsTitle}>
              <div className="flex flex-col gap-2.5">
                {s.skills.map((g) => (
                  <Group key={g.group} title={g.group} tags={g.tags} />
                ))}
              </div>
            </Section>

            <Section title={s.toolsTitle}>
              <div className="flex flex-wrap gap-1">
                {s.tools.flatMap((g) => g.tags).map((tag) => (
                  <Chip key={tag}>{tag}</Chip>
                ))}
              </div>
            </Section>

            <Section title={s.educationTitle}>
              <ul className="flex flex-col gap-2">
                {s.education.map((e) => (
                  <li key={e.degree} className="flex flex-col">
                    <span className="text-[9.5px] leading-[14px] font-bold">{clean(e.degree)}</span>
                    <span className="text-[9px] leading-[13px] text-fg-muted">{e.school}</span>
                  </li>
                ))}
              </ul>
            </Section>

          </aside>
        </div>

        {/* Footer */}
        <footer className="relative mt-4 flex items-center justify-between border-t border-line pt-3.5 text-[9px] leading-[14px] text-fg-muted">
          <span>
            <span className="font-bold text-fg">{s.name}</span>
            <span className="px-2">·</span>
            {EMAIL}
            <span className="px-2">·</span>
            {SITE}
          </span>
          <span className="flex items-center gap-1.5 rounded-full bg-brand-subtle px-2.5 py-[3px] font-medium text-fg-brand">
            <span className="size-1.5 rounded-full bg-brand" aria-hidden />
            {t.contact.availability}
          </span>
        </footer>
      </article>
    </>
  );
}
