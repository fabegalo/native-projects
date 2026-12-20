import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, GitHubIcon } from '../components/Icons';
import { ProjectCard } from '../components/ProjectCard';
import { accentStyle, asset } from '../components/ui';
import { latestRelease, projectsWithReleases, repo, snapshotDate } from '../data/github';
import { mediaFor, projectBySlug, projects, type Slug } from '../data/projects';
import { useI18n } from '../i18n/context';
import { GITHUB_PROFILE } from '../lib/site';

/** Real captures from the project repositories. The first one is shown large. */
const HERO_SHOTS: { slug: Slug; id: string }[] = [
  { slug: 'ps2-native', id: 'shadow-of-the-colossus' },
  { slug: 'x360-native', id: 'forza-horizon-driving' },
  { slug: 'ps3-native', id: 'angry-birds-clear' },
  { slug: 'xone-native', id: 'sonic-mania-title' },
  { slug: 'snes-native', id: 'gothicvania' },
  { slug: 'x360-native', id: 'minecraft-tutorial-world' },
];

function HeroShots() {
  const { l, to, t } = useI18n();
  return (
    <figure className="wall">
      <ul className="wall__grid">
        {HERO_SHOTS.map(({ slug, id }, i) => {
          const p = projectBySlug(slug)!;
          const shot = p.shots.find((s) => s.id === id)!;
          const m = mediaFor(slug).shots[id];
          const big = i === 0;
          return (
            <li key={id} className={big ? 'wall__big' : undefined} style={accentStyle(p)}>
              <Link to={to(`/projects/${slug}/`)} className="wall__item">
                <img
                  src={asset(`media/${slug}/${id}${big ? '' : '-640'}.webp`)}
                  width={m.width}
                  height={m.height}
                  alt={l(shot.title)}
                  loading={i < 3 ? 'eager' : 'lazy'}
                  decoding="async"
                />
                <span className="wall__label">
                  <b>{p.console}</b> {l(shot.title)}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      <figcaption>{t.home.shotsCaption}</figcaption>
    </figure>
  );
}

/** Facts straight from the GitHub snapshot; nothing here is estimated. */
function HeroStats() {
  const { t, lang } = useI18n();
  // Day and month only: both dates are recent, the year would just add width.
  const short = (iso: string) =>
    new Intl.DateTimeFormat(lang === 'pt' ? 'pt-BR' : 'en-US', { day: 'numeric', month: 'short', timeZone: 'UTC' }).format(new Date(iso));
  const latest = projects
    .flatMap((p) => repo(p.slug)?.releases ?? [])
    .map((r) => r.publishedAt)
    .sort()
    .at(-1);
  const commit = projects
    .map((p) => repo(p.slug)?.lastCommitAt)
    .filter((d): d is string => !!d)
    .sort()
    .at(-1);
  const items = [
    { v: String(projects.length), k: t.home.statProjects },
    { v: String(projectsWithReleases), k: t.home.statDownloads },
    ...(latest ? [{ v: short(latest), k: t.home.statLatest }] : []),
    ...(commit ? [{ v: short(commit), k: t.home.statCommit }] : []),
  ];
  return (
    <dl className="hero__stats" aria-label={t.home.statsLabel}>
      {items.map((i) => (
        <div key={i.k}>
          <dt>{i.k}</dt>
          <dd>{i.v}</dd>
        </div>
      ))}
    </dl>
  );
}

type Filter = 'all' | 'download' | (typeof projects)[number]['maker'];

function ProjectGrid() {
  const { t } = useI18n();
  const [filter, setFilter] = useState<Filter>('all');
  const makers = [...new Set(projects.map((p) => p.maker))].sort();
  const options: Filter[] = ['all', 'download', ...makers];
  const shown = projects.filter((p) =>
    filter === 'all' ? true : filter === 'download' ? !!latestRelease(p.slug) : p.maker === filter,
  );
  const count = (f: Filter) =>
    f === 'all' ? projects.length : f === 'download' ? projectsWithReleases : projects.filter((p) => p.maker === f).length;
  return (
    <>
      <div className="pfilter" role="group" aria-label={t.home.filterLabel}>
        {options.map((f) => (
          <button
            key={f}
            type="button"
            className="pfilter__btn"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
          >
            {t.home.filters[f as keyof typeof t.home.filters] ?? f}
            <span className="pfilter__n">{count(f)}</span>
          </button>
        ))}
        <span className="pfilter__shown" aria-live="polite">{t.home.shown(shown.length, projects.length)}</span>
      </div>
      <ul className="pgrid">
        {shown.map((p) => (
          <li key={p.slug}>
            <ProjectCard project={p} index={projects.indexOf(p)} />
          </li>
        ))}
      </ul>
    </>
  );
}

function StatusTable() {
  const { t, l, to, date } = useI18n();
  return (
    <div className="stable-wrap">
      <table className="stable">
        <thead>
          <tr>
            <th scope="col">{t.home.colProject}</th>
            <th scope="col">{t.home.colReached}</th>
            <th scope="col">{t.home.colRelease}</th>
          </tr>
        </thead>
        <tbody>
          {projects.map((p) => {
            const r = latestRelease(p.slug);
            return (
              <tr key={p.slug} style={accentStyle(p)}>
                <th scope="row">
                  <span className="stable__proj">
                    <span className="swatch" aria-hidden="true" />
                    <span>
                      <Link to={to(`/projects/${p.slug}/`)}>{p.name}</Link>
                      <span className="stable__console">{p.console}</span>
                    </span>
                  </span>
                </th>
                <td>{l(p.reached)}</td>
                <td className="stable__rel">
                  {r ? (
                    <>
                      <a href={r.url} target="_blank" rel="noopener" className={`pill ${r.prerelease ? 'pill--pre' : 'pill--stable'}`}>
                        {r.tag}
                      </a>
                      <span className="stable__date">{date(r.publishedAt)}</span>
                    </>
                  ) : (
                    <span className="stable__none">{t.home.none}</span>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function RecentChanges() {
  const { l, to, date } = useI18n();
  const entries = projects
    .flatMap((p) => p.highlights.map((h) => ({ p, ...h })))
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 12);
  const days = [...new Set(entries.map((e) => e.date))];
  return (
    <ol className="log">
      {days.map((d) => (
        <li key={d} className="log__day">
          <time dateTime={d} className="log__date">{date(d)}</time>
          <ul className="log__list">
            {entries
              .filter((e) => e.date === d)
              .map((e, i) => (
                <li key={i} className="log__item" style={accentStyle(e.p)}>
                  <Link to={to(`/projects/${e.p.slug}/`)} className="log__proj">
                    {e.p.name}
                  </Link>
                  <p>{l(e.text)}</p>
                </li>
              ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}

export function Home() {
  const { t, to } = useI18n();
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero__grid">
          <div className="hero__copy">
            <ul className="hero__consoles" aria-label={t.home.projectsTitle}>
              {projects.map((p) => (
                <li key={p.slug} style={accentStyle(p)}>
                  <Link to={to(`/projects/${p.slug}/`)} title={p.name}>{p.console}</Link>
                </li>
              ))}
            </ul>
            <h1 id="hero-title" className="hero__title">{t.home.title}</h1>
            <p className="hero__lead">{t.home.lead}</p>
            <div className="hero__actions">
              <Link to={to('/#projects')} className="btn btn--primary">
                {t.home.seeProjects} <ArrowRight size={16} />
              </Link>
              <a href={GITHUB_PROFILE} className="btn btn--ghost" target="_blank" rel="noopener">
                <GitHubIcon size={16} /> {t.home.github}
              </a>
            </div>
            <HeroStats />
          </div>
          <HeroShots />
        </div>
      </section>

      <section className="section" id="projects" aria-labelledby="projects-title" tabIndex={-1}>
        <div className="container">
          <h2 id="projects-title" className="h2">{t.home.projectsTitle}</h2>
          <ProjectGrid />
        </div>
      </section>

      <section className="section section--band" aria-labelledby="status-title">
        <div className="container">
          <h2 id="status-title" className="h2">{t.home.statusTitle}</h2>
          <p className="section-intro">{t.home.statusIntro(snapshotDate ? snapshotDate.slice(0, 10) : '—')}</p>
          <StatusTable />
        </div>
      </section>

      <section className="section" aria-labelledby="log-title">
        <div className="container log-wrap">
          <div className="log-wrap__head">
            <h2 id="log-title" className="h2">{t.home.logTitle}</h2>
            <p className="section-intro">{t.home.logIntro}</p>
          </div>
          <RecentChanges />
        </div>
      </section>

      <section className="section section--band" id="vision" aria-labelledby="how-title" tabIndex={-1}>
        <div className="container">
          <h2 id="how-title" className="h2">{t.home.howTitle}</h2>
          <ol className="how">
            {t.home.how.map((h, i) => (
              <li key={h.title} className="how__item">
                <span className="how__n" aria-hidden="true">{i + 1}</span>
                <h3>{h.title}</h3>
                <p>{h.body}</p>
              </li>
            ))}
          </ol>
          <div className="help">
            <div>
              <h2 className="h3">{t.home.helpTitle}</h2>
              <p>{t.home.helpBody}</p>
            </div>
            <Link to={to('/contribute/')} className="btn btn--primary">
              {t.home.helpLink} <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
