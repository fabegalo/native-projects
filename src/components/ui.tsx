import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import { mediaFor, type Project } from '../data/projects';
import { useI18n } from '../i18n/context';
import { Warn } from './Icons';

export const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;

export const accentStyle = (p: Project) =>
  ({ '--accent': p.accent, '--accent-soft': p.accentSoft }) as CSSProperties;

/** Use a real session when available. Keep concept art out of the gameplay gallery. */
export function ProjectShot({ project, eager = false }: { project: Project; eager?: boolean }) {
  const { l } = useI18n();
  const shot = project.shots.find((s) => s.id === 'shadow-of-the-colossus' || s.id === 'forza-horizon-driving') ?? project.shots[0];
  if (!shot) return <Banner project={project} eager={eager} />;
  const media = mediaFor(project.slug).shots[shot.id];
  const base = asset('media/' + project.slug + '/' + shot.id);
  if (shot.originalPng) return (
    <img className="project-shot" src={base + '.png'} width={media.width} height={media.height}
      alt={l(shot.title)} loading={eager ? 'eager' : 'lazy'} decoding="async" />
  );
  return (
    <img className="project-shot" src={base + '.webp'} srcSet={media.width > 640 ? base + '-640.webp 640w, ' + base + '.webp ' + media.width + 'w' : undefined}
      sizes={eager ? '(max-width: 720px) 100vw, 760px' : '(max-width: 720px) 100vw, 400px'}
      width={media.width} height={media.height} alt={l(shot.title)} loading={eager ? 'eager' : 'lazy'} decoding="async" />
  );
}

/** Official banner at its native aspect ratio; never cropped. */
export function Banner({
  project,
  sizes = '(min-width: 1100px) 560px, 100vw',
  eager = false,
  className = '',
}: {
  project: Project;
  sizes?: string;
  eager?: boolean;
  className?: string;
}) {
  const { l } = useI18n();
  const m = mediaFor(project.slug).banner;
  // No official banner yet: a plain typographic plate, so nothing is invented.
  if (!m) {
    return (
      <span className={`banner-frame banner-frame--plate ${className}`} role="img" aria-label={l(project.bannerAlt)}>
        <span className="plate__isa" aria-hidden="true">{project.isa}</span>
        <span className="plate__name" aria-hidden="true">{project.name}</span>
        <span className="plate__console" aria-hidden="true">{project.console}</span>
      </span>
    );
  }
  // The official banners all share a 3:1 canvas; contain keeps logos intact
  // should one ever differ.
  return (
    <span className={`banner-frame ${className}`}>
      <img
        className="banner"
        src={asset(`media/${project.slug}/banner-960.webp`)}
        srcSet={`${asset(`media/${project.slug}/banner-960.webp`)} 960w, ${asset(`media/${project.slug}/banner.webp`)} ${m.width}w`}
        sizes={sizes}
        width={m.width}
        height={m.height}
        alt={l(project.bannerAlt)}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        {...(eager ? { fetchpriority: 'high' } : {})}
      />
    </span>
  );
}

export function StatusBadge({ project }: { project: Project }) {
  const { l } = useI18n();
  return (
    <span className={`badge badge--${project.status.tone}`}>
      <span className="badge__dot" aria-hidden="true" />
      {l(project.status.label)}
    </span>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  intro,
  id,
  level = 2,
}: {
  eyebrow?: string;
  title: string;
  intro?: ReactNode;
  id?: string;
  level?: 1 | 2;
}) {
  const H = level === 1 ? 'h1' : 'h2';
  return (
    <div className="section-header">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <H id={id} className="section-title">
        {title}
      </H>
      {intro && <p className="section-intro">{intro}</p>}
    </div>
  );
}

export function Notice({ title, children, tone = 'warn' }: { title: string; children: ReactNode; tone?: 'warn' | 'info' }) {
  return (
    <aside className={`notice notice--${tone}`}>
      <span className="notice__icon"><Warn size={20} /></span>
      <div>
        <p className="notice__title">{title}</p>
        <p className="notice__body">{children}</p>
      </div>
    </aside>
  );
}

/**
 * Adds `is-visible` when the element scrolls into view. Content is fully
 * visible without JS or with reduced motion: the hidden start state only
 * applies under `html.motion-ok`, which the inline boot script sets.
 */
export function Reveal({ children, className = '', as: Tag = 'div', delay = 0 }: {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'section' | 'li' | 'article';
  delay?: number;
}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) {
      el.classList.add('is-visible');
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible');
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    <Tag ref={ref as any} className={`reveal ${className}`} style={delay ? ({ '--reveal-delay': `${delay}ms` } as CSSProperties) : undefined}>
      {children}
    </Tag>
  );
}

export function ExternalLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a href={href} className={className} target="_blank" rel="noopener">
      {children}
    </a>
  );
}
