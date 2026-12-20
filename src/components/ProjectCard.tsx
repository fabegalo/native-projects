import { Link } from 'react-router-dom';
import { latestRelease, repo } from '../data/github';
import { fullConsole, type Project } from '../data/projects';
import { useI18n } from '../i18n/context';
import { Star } from './Icons';
import { Banner, accentStyle } from './ui';

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { t, l, to } = useI18n();
  const data = repo(project.slug);
  const release = latestRelease(project.slug);
  const titleId = `card-${project.slug}`;

  return (
    <article className="pcard" style={accentStyle(project)} aria-labelledby={titleId}>
      <div className="pcard__media">
        <Banner project={project} eager={index < 3} sizes="(min-width: 1100px) 380px, (min-width: 720px) 50vw, 100vw" />
      </div>
      <div className="pcard__body">
        <p className="pcard__console">
          {fullConsole(project)} <span aria-hidden="true">·</span> {project.year}
        </p>
        <h3 className="pcard__title" id={titleId}>
          <Link to={to(`/projects/${project.slug}/`)} className="pcard__link">
            {project.name}
          </Link>
        </h3>
        <p className="pcard__summary">{l(project.tagline)}</p>
        <p className="pcard__reached">
          <span>{t.home.colReached}</span> {l(project.reached)}
        </p>
        <div className="pcard__foot">
          {release ? (
            <span className={`pill ${release.prerelease ? 'pill--pre' : 'pill--stable'}`}>{release.tag}</span>
          ) : (
            <span className="pill pill--none">{t.cards.noRelease}</span>
          )}
          {data && (
            <span className="pcard__stars" aria-label={t.cards.stars(data.stars)}>
              <Star size={13} /> {data.stars}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
