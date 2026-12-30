import React from 'react';
import { ArrowLeft, Landmark, Globe, Download, Bookmark, Sparkles } from 'lucide-react';
import { triggerLocalDownload } from '../utils/downloadHelper';
import { findScheme, buildCatalogChecklist } from '../utils/catalog';
import { useLanguage } from '../context/LanguageContext';
import { workspaceCopy } from '../data/workspaceCopy';
import { WELFARE_SOURCES, translated } from '../data/welfareSources';
import { STEPS } from '../utils/workspace';
import { SourceReferences } from './ActionWorkspace';

export default function SchemeDetail({ schemeId, onBack, onNavigate, onSaveScheme, savedIds }) {
  const { lang, t } = useLanguage();
  const copy = workspaceCopy(lang);
  const scheme = findScheme(schemeId);
  if (!scheme) return <div className="view-section"><h2>Catalog entry not found</h2><button className="btn btn-outline" onClick={onBack}>{copy.browse}</button></div>;
  const source = WELFARE_SOURCES[scheme.id];
  const saved = savedIds.includes(schemeId);
  return <div className="view-section animate-fade-in">
    <div className="detail-back-bar"><button className="btn btn-text" onClick={onBack}><ArrowLeft size={16} /> {t.backToSchemes || copy.browse}</button></div>
    <div className="scheme-detail-wrapper">
      <div className="detail-hero">
        <div className="detail-title-block">
          <div className={`pill-badge ${scheme.type === 'Central' ? 'badge-central' : 'badge-state'}`}>{scheme.type === 'Central' ? t.centralGov : scheme.state}</div>
          <h1>{translated(scheme.name, lang)}</h1>
          <div className="detail-meta-row"><span className="score-badge">{source.historical ? copy.historical : copy.current}</span><span className="text-muted"><Landmark size={14} /> {translated(scheme.category, lang)}</span></div>
        </div>
        <div className="detail-actions-panel">
          <button className="btn btn-primary" onClick={() => { onSaveScheme(schemeId); onNavigate('workspace'); }}><Bookmark size={16} /> {saved ? copy.title : copy.save}</button>
          <a className="btn btn-outline" href={source.links[0]} target="_blank" rel="noopener noreferrer">{copy.source} <Globe size={16} /></a>
        </div>
      </div>
      <div className="detail-grid">
        <div className="detail-main">
          <div className="detail-block"><h2>{copy.scope}</h2><SourceReferences id={schemeId} lang={lang} /></div>
          <div className="detail-block"><h2>{copy.progress}</h2><p>{copy.notice}</p><ol className="action-preview-list">{STEPS.map((step, i) => <li key={step}>{step === 'scope' ? translated(source.question, lang) : copy.steps[i]}</li>)}</ol></div>
        </div>
        <aside className="detail-sidebar"><div className="glass-card summary-widget">
          <h3>{copy.title}</h3><p>{copy.privacy}</p>
          <button className="btn btn-primary w-full" onClick={() => { onSaveScheme(schemeId); onNavigate('workspace'); }}><Bookmark size={16} /> {saved ? copy.title : copy.save}</button>
          <button className="btn btn-outline w-full" onClick={() => triggerLocalDownload(scheme.id + '_catalog_notes.txt', buildCatalogChecklist(scheme, lang))}><Download size={16} /> {copy.export}</button>
          <button className="btn btn-outline w-full" onClick={() => onNavigate('form-assistant', { schemeId })}><Sparkles size={16} /> Practice form</button>
        </div></aside>
      </div>
    </div>
  </div>;
}
