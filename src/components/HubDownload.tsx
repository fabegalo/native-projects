import { useRef } from 'react';
import { assetLabel } from '../data/github';
import hub from '../data/hub.json';
import { useI18n } from '../i18n/context';
import { Close, Download } from './Icons';

const root = 'https://github.com/fabegalo/native-hub/releases';
const release = `${root}/tag/${hub.tag}`;
const downloads = hub.platforms.map((id) => {
  const ext = id.startsWith('linux-') ? 'tar.gz' : 'zip';
  const file = `native-hub-${hub.tag.slice(1)}-${id}.${ext}`;
  return { ...assetLabel(file)!, href: `${root}/download/${hub.tag}/${file}` };
});

export function HubDownload() {
  const dialog = useRef<HTMLDialogElement>(null);
  const { t } = useI18n();
  return (
    <>
      <a href={release} className="btn btn--primary" aria-haspopup="dialog" onClick={(event) => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || !dialog.current?.showModal) return;
        event.preventDefault();
        dialog.current.showModal();
      }}>
        <Download size={18} /> {t.home.hubDownload}
      </a>
      <dialog className="hub" ref={dialog} aria-labelledby="hub-title" onClick={(e) => {
        if (e.target === dialog.current) dialog.current.close();
      }}>
        <div className="hub__content">
          <button className="hub__close" type="button" onClick={() => dialog.current?.close()} aria-label={t.home.hubClose}>
            <Close size={20} />
          </button>
          <h2 id="hub-title">{t.home.hubDownload}</h2>
          <p>{t.home.hubInstall}</p>
          {Array.from(new Set(downloads.map((d) => d.os))).map((os) => (
            <div className="hub__os" key={os}>
              <strong>{os}</strong>
              {downloads.filter((d) => d.os === os).map(({ arch, href }) => (
                <a key={href} className="btn btn--ghost" href={href} aria-label={`${os} ${arch}`}>
                  <Download size={15} /> {arch}
                </a>
              ))}
            </div>
          ))}
          <a className="hub__notes" href={release}>{t.home.hubNotes} · {hub.tag}</a>
        </div>
      </dialog>
    </>
  );
}
