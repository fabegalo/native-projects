import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Copy, Download, External } from '../components/Icons';
import { ProjectShot, SectionHeader, accentStyle } from '../components/ui';
import { latestRelease } from '../data/github';
import { fullConsole, projectBySlug, repoLink, type Project } from '../data/projects';
import { tutorials, type Code, type Tutorial } from '../data/tutorials';
import { useI18n } from '../i18n/context';

function CodeBlock({ code }: { code: Code }) {
  const { t } = useI18n();
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code.text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard unavailable: the text stays selectable */
    }
  };
  return (
    <figure className="code">
      <figcaption className="code__bar">
        <span>{code.label}</span>
        <button type="button" className="code__copy" onClick={copy} aria-label={t.tutorials.copyLabel(code.label)}>
          {copied ? <Check size={14} /> : <Copy size={14} />}
          <span aria-live="polite">{copied ? t.tutorials.copied : t.tutorials.copy}</span>
        </button>
      </figcaption>
      <pre tabIndex={0}><code>{code.text}</code></pre>
    </figure>
  );
}

function Guide({ tutorial, project }: { tutorial: Tutorial; project: Project }) {
  const { t, l, to } = useI18n();
  const release = latestRelease(project.slug);
  const headId = `${project.slug}-title`;
  return (
    <section id={project.slug} tabIndex={-1} className="guide" style={accentStyle(project)} aria-labelledby={headId}>
      <Link className="guide-back" to={to('/tutorials/')}><ArrowLeft size={16} /> {t.tutorials.all}</Link>
      <header className="guide__head">
        <p className="eyebrow">
          {fullConsole(project)} · {tutorial.audience === 'users' ? t.tutorials.users : t.tutorials.developers}
        </p>
        <h1 id={headId} className="guide__title">{project.name}</h1>
        <p className="guide__platform">{l(tutorial.platform)}</p>
        <div className="guide__actions">
          {tutorial.audience === 'users' && release ? (
            <a href={release.url} className="btn btn--accent" target="_blank" rel="noopener">
              <Download size={16} /> {t.tutorials.downloadLatest(release.tag)}
            </a>
          ) : null}
          <Link to={to(`/projects/${project.slug}/`)} className="btn btn--ghost">
            {t.tutorials.project}
          </Link>
        </div>
        <p className="guide-files">{t.tutorials.legalBody}</p>
      </header>

      <div className="guide__body">
        <details className="guide__req guide-extra">
          <summary>{t.tutorials.requirements}</summary>
          <ul className="checklist">
            {tutorial.requirements.map((r, i) => (
              <li key={i}>{l(r)}</li>
            ))}
          </ul>
        </details>

        <div className="guide__steps">
          <h2 className="h4">{t.tutorials.steps}</h2>
          <ol className="steps">
            {tutorial.steps.map((s, i) => (
              <li key={i} className="step">
                <span className="step__n" aria-hidden="true">{i + 1}</span>
                <details className="step__content" open={i === 0}>
                  <summary className="step__title">{l(s.title)}</summary>
                  <p>{l(s.body)}</p>
                  {s.code?.map((c) => <CodeBlock key={c.label} code={c} />)}
                  {s.links && (
                    <ul className="step__links">
                      {s.links.map((lk) => (
                        <li key={lk.href}>
                          <a href={lk.href} className="step__link" target="_blank" rel="noopener noreferrer">
                            <span className="step__link-text">
                              <strong>{l(lk.label)}</strong>
                              <small>{l(lk.meta)}</small>
                            </span>
                            <External size={14} />
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                  {s.note && <p className="step__note">{l(s.note)}</p>}
                </details>
              </li>
            ))}
          </ol>

          {tutorial.extra && (
            <details className="guide-extra">
              <summary>{l(tutorial.extra.title)}</summary>
              <dl className="keys">
                {tutorial.extra.rows.map((r) => (
                  <div key={r.key}>
                    <dt><kbd>{r.key}</kbd></dt>
                    <dd>{l(r.value)}</dd>
                  </div>
                ))}
              </dl>
            </details>
          )}
        </div>

        <div className="guide__side">
          <details className="guide-extra">
          <summary>{t.tutorials.expect}</summary>
          <ul className="guide__expect">
            {tutorial.expect.map((e, i) => (
              <li key={i}>{l(e)}</li>
            ))}
          </ul>
          </details>
          <h2 className="h4">{t.tutorials.docs}</h2>
          <ul className="linklist">
            {tutorial.docs.map((d) => (
              <li key={d.path}>
                <a href={repoLink(project.slug, d.path)} target="_blank" rel="noopener">
                  {l(d.label)} <External size={14} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Tutorials() {
  const { t, to } = useI18n();
  // pushState changes the router hash without changing CSS :target.
  // Keep the static links useful until the prerendered page has hydrated.
  const { hash } = useLocation();
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const items = tutorials.map((tu) => ({ tu, project: projectBySlug(tu.slug)! }));
  const active = ready && items.find(({ tu }) => '#' + tu.slug === hash);
  if (active) {
    return (
      <div className="page tutorial-open">
        <div className="container guides">
          <Guide key={active.tu.slug} tutorial={active.tu} project={active.project} />
        </div>
      </div>
    );
  }
  return (
    <div className="page tutorials">
      <section className="container page__head">
        <SectionHeader level={1} eyebrow={t.tutorials.eyebrow} title={t.tutorials.title} intro={t.tutorials.intro} />
        <nav aria-label={t.tutorials.jump} className="guide-jump">
          {items.map(({ tu, project }) => (
            <Link key={project.slug} to={to('/tutorials/#' + project.slug)} className="guide-choice" style={accentStyle(project)}>
              <span className="guide-thumb" aria-hidden="true"><ProjectShot project={project} /></span>
              <span>
                <strong>{project.console}</strong>
                <small>{tu.audience === 'users' ? t.tutorials.users : t.tutorials.developers}</small>
              </span>
              <ArrowRight size={16} />
            </Link>
          ))}
        </nav>
      </section>
      {!ready && <div className="container guides">
        {items.map(({ tu, project }) => (
          <Guide key={tu.slug} tutorial={tu} project={project} />
        ))}
      </div>}
    </div>
  );
}
