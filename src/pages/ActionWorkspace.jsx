import React from 'react';
import { Bookmark, Download, Trash2, ArrowRight, ExternalLink } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { workspaceCopy } from '../data/workspaceCopy';
import { WELFARE_SOURCES, SOURCE_REVIEW_DATE, MY_SCHEME_URL, translated } from '../data/welfareSources';
import { findScheme } from '../utils/catalog';
import { STEPS, exportWorkspace } from '../utils/workspace';
import { triggerLocalDownload } from '../utils/downloadHelper';

export function SourceReferences({ id, lang }) {
  const source = WELFARE_SOURCES[id];
  const copy = workspaceCopy(lang);
  if (!source) return null;
  return <div className="action-sources">
    <p>{translated(source.scope, lang)}</p>
    <p className="text-muted text-sm">{copy.reviewed}: <time dateTime={SOURCE_REVIEW_DATE}>{SOURCE_REVIEW_DATE}</time></p>
    {source.links.map((url, i) => <a className="action-source-link" key={url} href={url} target="_blank" rel="noopener noreferrer">{copy.source} {i + 1} <ExternalLink size={14} aria-hidden="true" /></a>)}
  </div>;
}

export default function ActionWorkspace({ items, dispatch, storageUnavailable, onNavigate }) {
  const { lang } = useLanguage();
  const copy = workspaceCopy(lang);
  return <section className="view-section animate-fade-in action-workspace">
    <header className="glass-card action-workspace-header">
      <h1><Bookmark aria-hidden="true" /> {copy.title}</h1>
      <p>{copy.notice}</p>
      <p className="text-sm">{copy.privacy}</p>
      <p><a href={MY_SCHEME_URL} target="_blank" rel="noopener noreferrer">{copy.official}</a></p>
      {storageUnavailable && <p role="status">{copy.unavailable}</p>}
      <div className="action-controls">
        <button className="btn btn-primary" onClick={() => onNavigate('schemes')}>{copy.browse} <ArrowRight size={16} /></button>
        <button className="btn btn-outline" disabled={!items.length} onClick={() => triggerLocalDownload('yojana-action-checklist.txt', exportWorkspace(items, lang, copy))}><Download size={16} /> {copy.export}</button>
        <button className="btn btn-outline" disabled={!items.length} onClick={() => { if (window.confirm(copy.confirm)) dispatch({ type: 'clear' }); }}><Trash2 size={16} /> {copy.clear}</button>
      </div>
    </header>
    {!items.length && <div className="glass-card action-empty">{copy.empty}</div>}
    <div className="action-workspace-grid">
      {items.map(item => {
        const scheme = findScheme(item.id);
        const source = WELFARE_SOURCES[item.id];
        const name = translated(scheme.name, lang);
        return <article key={item.id} className="glass-card action-card">
          <h2>{scheme.emoji} {name}</h2>
          <SourceReferences id={item.id} lang={lang} />
          <p>{copy.progress}: {item.checked.length}/{STEPS.length}</p>
          <progress aria-label={copy.progress + ' — ' + name} max={STEPS.length} value={item.checked.length} />
          <fieldset className="action-checklist">
            <legend>{copy.progress}</legend>
            {STEPS.map((step, i) => <label key={step}>
              <input type="checkbox" checked={item.checked.includes(step)} onChange={() => dispatch({ type: 'toggle', id: item.id, step })} />
              <span>{step === 'scope' ? translated(source.question, lang) : copy.steps[i]}</span>
            </label>)}
          </fieldset>
          <div className="action-controls">
            <button className="btn btn-outline btn-sm" onClick={() => dispatch({ type: 'reset', id: item.id })}>{copy.reset}</button>
            <button className="btn btn-outline btn-sm" onClick={() => { if (window.confirm(copy.confirmRemove)) dispatch({ type: 'remove', id: item.id }); }}>{copy.remove}</button>
          </div>
        </article>;
      })}
    </div>
  </section>;
}
