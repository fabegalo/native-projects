import { Link } from 'react-router-dom';
import { ArrowRight, GitHubIcon } from '../components/Icons';
import { ProjectCard } from '../components/ProjectCard';
import { accentStyle, asset } from '../components/ui';
import { latestRelease, snapshotDate } from '../data/github';
import { mediaFor, projectBySlug, projects, type Slug } from '../data/projects';
import { useI18n } from '../i18n/context';
import { GITHUB_PROFILE } from '../lib/site';

/** Real captures shown on the home page, one per project that has a good one. */
const HERO_SHOTS: { slug: Slug; id: string }[] = [
  { slug: 'ps2-native', id: 'shadow-of-the-colossus' },
  { slug: 'x360-native', id: 'forza-horizon-driving' },
  { slug: 'ps3-native', id: 'angry-birds-clear' },
  { slug: 'xone-native', id: 'sonic-mania-title' },
];

function HeroShots() {
  const { l, to, t } = useI18n();
  return (
    <figure className="hshots">
      <ul className="hshots__grid">
        {HERO_SHOTS.map(({ slug, id }, i) => {
          const p = projectBySlug(slug)!;
          const shot = p.shots.find((s) => s.id === id)!;
          const m = mediaFor(slug).shots[id];
          return (
            <li key={id}>
              <Link to={to(`/projects/${slug}/`)} className="hshots__item">
                <img
                  src={asset(`media/${slug}/${id}-640.webp`)}
                  width={m.width}
                  height={m.height}
                  alt={l(shot.title)}
                  loading={i < 2 ? 'eager' : 'lazy'}
                  decoding="async"
                />
                <span className="hshots__label">
                  {p.name} <span>· {l(shot.title)}</span>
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
                  <Link to={to(`/projects/${p.slug}/`)}>{p.name}</Link>
                  <span className="stable__console">{p.console}</span>
                </th>
                <td>{l(p.reached)}</td>
                <td className="stable__rel">
                  {r ? (
                    <a href={r.url} target="_blank" rel="noopener">
                      {r.tag}
                    </a>
                  ) : (
                    <span className="stable__none">{t.home.none}</span>
                  )}
                  {r && <span className="stable__date">{date(r.publishedAt)}</span>}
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
    .slice(0, 10);
  return (
    <ol className="log">
      {entries.map((e, i) => (
        <li key={i} className="log__item" style={accentStyle(e.p)}>
          <time dateTime={e.date}>{date(e.date)}</time>
          <Link to={to(`/projects/${e.p.slug}/`)} className="log__proj">
            {e.p.name}
          </Link>
          <p>{l(e.text)}</p>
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
          </div>
          <HeroShots />
        </div>
      </section>

      <section className="section section--tight" aria-labelledby="status-title">
        <div className="container">
          <h2 id="status-title" className="h2">{t.home.statusTitle}</h2>
          <p className="section-intro">{t.home.statusIntro(snapshotDate ? snapshotDate.slice(0, 10) : '—')}</p>
          <StatusTable />
        </div>
      </section>

      <section className="section section--tight" id="projects" aria-labelledby="projects-title" tabIndex={-1}>
        <div className="container">
          <h2 id="projects-title" className="h2">{t.home.projectsTitle}</h2>
          <ul className="pgrid">
            {projects.map((p, i) => (
              <li key={p.slug}>
                <ProjectCard project={p} index={i} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--tight" aria-labelledby="log-title">
        <div className="container container--narrow">
          <h2 id="log-title" className="h2">{t.home.logTitle}</h2>
          <p className="section-intro">{t.home.logIntro}</p>
          <RecentChanges />
        </div>
      </section>

      <section className="section section--tight" id="vision" aria-labelledby="how-title" tabIndex={-1}>
        <div className="container container--narrow">
          <h2 id="how-title" className="h2">{t.home.howTitle}</h2>
          <div className="how">
            {t.home.how.map((h) => (
              <div key={h.title} className="how__item">
                <h3>{h.title}</h3>
                <p>{h.body}</p>
              </div>
            ))}
          </div>
          <div className="help">
            <h2 className="h3">{t.home.helpTitle}</h2>
            <p>
              {t.home.helpBody}{' '}
              <Link to={to('/contribute/')}>{t.home.helpLink} →</Link>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
