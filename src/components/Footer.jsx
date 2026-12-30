import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { workspaceCopy } from '../data/workspaceCopy';
import { MY_SCHEME_URL } from '../data/welfareSources';

export default function Footer({ onNavigate }) {
  const { t, lang } = useLanguage();
  const copy = workspaceCopy(lang);
  const links = [['home', t.home || 'Home'], ['planner', t.planner || 'Planner'], ['schemes', t.schemes || 'Schemes'], ['workspace', copy.title], ['family', t.family || 'Family'], ['scam-shield', t.scamShield || 'Scam Shield']];
  return <footer className="glass-footer">
    <div className="footer-container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))', gap: '2rem', padding: '3rem 0' }}>
      <div className="footer-brand">
        <a href="#home" className="logo-container mb-3" onClick={e => { e.preventDefault(); onNavigate('home'); }}>
          <img src="/Logo.png" alt="Yojana Saathi home" style={{ height: 60, width: 'auto', maxWidth: 180, objectFit: 'contain' }} />
        </a>
        <p className="brand-desc text-muted mb-4">{copy.notice}</p>
      </div>
      <nav aria-label="Footer navigation" className="footer-nav-col">
        <h3>{t.product || 'Product'}</h3>
        <ul className="footer-real-links">
          {links.map(([id, label]) => <li key={id}><a href={'#' + id} onClick={e => { e.preventDefault(); onNavigate(id); }}>{label}</a></li>)}
        </ul>
      </nav>
      <div className="footer-nav-col">
        <h3>{t.resources || 'Resources'}</h3>
        <ul className="footer-real-links">
          <li><a href={MY_SCHEME_URL} target="_blank" rel="noopener noreferrer">myScheme</a></li>
          <li><a href="https://github.com/VedrajSingh21/Yojana-Saathi" target="_blank" rel="noopener noreferrer">GitHub</a></li>
          <li><a href="https://github.com/VedrajSingh21/Yojana-Saathi/issues" target="_blank" rel="noopener noreferrer">{t.reportIssue || 'Report Issue'}</a></li>
        </ul>
        <p className="text-sm text-muted">{copy.privacy}</p>
      </div>
    </div>
    <div className="footer-bottom" style={{ borderTop: '1px solid var(--border-color)', padding: '1.5rem 0', color: 'var(--text-muted)' }}>&copy; 2026 Yojana Saathi</div>
  </footer>;
}
