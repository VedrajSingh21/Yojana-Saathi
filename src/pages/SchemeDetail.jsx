import React, { useState } from 'react';
import { ArrowLeft, Landmark, Info, Banknote, ListChecks, FileText, Compass, HelpCircle, Globe, Download, Bookmark, Sparkles } from 'lucide-react';
import { triggerLocalDownload } from '../utils/downloadHelper';
import { findScheme, buildCatalogChecklist } from '../utils/catalog';
import { useLanguage } from '../context/LanguageContext';

export default function SchemeDetail({ schemeId, onBack, onNavigate, onSaveScheme }) {
  const { lang, t } = useLanguage();
  const scheme = findScheme(schemeId);
  const [activeFaq, setActiveFaq] = useState(null);

  if (!scheme) return <div className="view-section"><h2>Catalog entry not found</h2><button className="btn btn-outline" onClick={onBack}>Browse catalog</button></div>;

  const summaryText = scheme.ai_summaries?.[lang] || scheme.ai_summaries?.en || '';
  const handleAskAI = () => {
    onNavigate('planner', { defaultPrompt: `Find catalog notes for ${scheme.name.en}` });
  };
  const handleDownload = () => {
    triggerLocalDownload(`${scheme.id}_catalog_notes.txt`, buildCatalogChecklist(scheme, lang));
  };

  return (
    <div className="view-section animate-fade-in">
      <div className="detail-back-bar">
        <button className="btn btn-text" onClick={onBack}>
          <ArrowLeft size={16} /> {t.backToSchemes || "Back to Schemes"}
        </button>
      </div>

      <div className="scheme-detail-wrapper">
        {/* Top Hero block */}
        <div className="detail-hero">
          <div className="detail-title-block">
            <div className={`pill-badge ${scheme.type === 'Central' ? 'badge-central' : 'badge-state'}`}>
              <span className="badge-dot"></span> {scheme.type === 'Central' ? (t.centralGov || 'Central') : (t[scheme.state] || scheme.state)} {t.stateBadgeSuffix || 'Government'}
            </div>
            <h1>{scheme.name[lang] || scheme.name.en}</h1>
            <div className="detail-meta-row">
              <span className="score-badge">Catalog entry · unverified</span>
              <span className="text-muted"><Landmark size={14} style={{ display: 'inline', marginRight: '4px' }} /> {scheme.category[lang] || scheme.category.en} {t.categoryWord || "Category"}</span>
            </div>
          </div>
          <div className="detail-actions-panel">
            <button className="btn btn-outline" onClick={() => onSaveScheme(scheme)}>
              <Bookmark size={16} /> {t.saveScheme || "Save"}
            </button>
            <button className="btn btn-primary" onClick={() => onNavigate('form-assistant', { schemeId })}>
              Practice form <Sparkles size={16} />
            </button>
            <a className="btn btn-outline" href={scheme.official_url} target="_blank" rel="noopener noreferrer">
              {t.officialWeb || "Official Web"} <Globe size={16} />
            </a>
          </div>
        </div>

        {/* Details Grid */}
        <div className="detail-grid">
          {/* Main Left Content */}
          <div className="detail-main">
            {/* Purpose */}
            <div className="detail-block">
              <h2><Info size={20} className="text-gold" /> {t.programPurpose || "Program Purpose"}</h2>
              <p className="detail-purpose">{scheme.purpose[lang] || scheme.purpose.en}</p>
            </div>

            {/* Benefits */}
            <div className="detail-block">
              <h2><Banknote size={20} className="text-gold" /> {t.financialBenefits || "Financial & Welfare Benefits"}</h2>
              <p className="detail-purpose">{scheme.benefits_detail[lang] || scheme.benefits_detail.en}</p>
            </div>

            {/* Eligibility Checklist */}
            <div className="detail-block">
              <h2><ListChecks size={20} className="text-gold" /> {t.eligibilityTitle || "Eligibility Checklist"}</h2>
              <div className="checklist-grid">
                {(scheme.eligibility[lang] || scheme.eligibility.en).map((el, idx) => (
                  <div key={idx} className="checklist-item">
                    <span className="checkmark-circle-icon">•</span>
                    <span>{el.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Documents */}
            <div className="detail-block">
              <h2><FileText size={20} className="text-gold" /> {t.documentsTitle || "Required Documents"}</h2>
              <div className="doc-cards-row">
                {(scheme.docs[lang] || scheme.docs.en).map((doc, idx) => (
                  <div key={idx} className="doc-detail-card">
                    <div className="doc-detail-icon"><FileText size={24} style={{ margin: '0 auto' }} /></div>
                    <h4>{doc.name}</h4>
                    <p>{doc.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Vertical timeline application tracker */}
            <div className="detail-block">
              <h2><Compass size={20} className="text-gold" /> {t.appTimeline || "Application Timeline Steps"}</h2>
              <div className="detail-timeline">
                {(scheme.timeline[lang] || scheme.timeline.en).map((step, idx) => (
                  <div key={idx} className={`timeline-step ${idx === 0 ? 'active' : ''}`}>
                    <div className="timeline-marker"></div>
                    <h4>{t.step || "Step"} {idx + 1}: {step.split('.')[0]}</h4>
                    <p>{step.split('.').slice(1).join('.') || (t.verifyDetails || 'Verify details and submit proofs.')}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* FAQs Accordion */}
            <div className="detail-block">
              <h2><HelpCircle size={20} className="text-gold" /> {t.faq || "Frequently Asked Questions"}</h2>
              <div className="faq-accordion">
                {(scheme.faqs[lang] || scheme.faqs.en).map((faq, idx) => (
                  <div 
                    key={idx} 
                    className={`accordion-item ${activeFaq === idx ? 'active' : ''}`}
                    onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                  >
                    <div className="accordion-header">
                      <span>{faq.q}</span>
                      <span className="accordion-chevron">▼</span>
                    </div>
                    <div className="accordion-content">
                      <p>{faq.a}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <aside className="detail-sidebar">
            <div className="glass-card summary-widget">
              <h3>⚡ Bundled catalog summary</h3>
              
              <div className="languages-tabs">
                <span className="text-muted text-xs">Historical information; verify independently</span>
              </div>
              
              <p>{summaryText}</p>
              
              <hr className="menu-divider" />
              
              <button className="btn btn-outline w-full" onClick={handleAskAI}>
                Find related catalog notes
              </button>
              <button className="btn btn-primary w-full" onClick={handleDownload}>
                <Download size={16} /> Download catalog notes (.txt)
              </button>
              <a 
                href={`https://www.google.com/search?q=${encodeURIComponent((scheme.name.en || scheme.name) + ' CSC service provider near me')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline w-full" 
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}
              >
                📍 {t.findNearbyCsc || "Find Nearby CSC"}
              </a>
              <div style={{ textAlign: 'center', marginTop: '1rem', marginBottom: '0.5rem' }}>
                <span className="text-xs text-muted" style={{ fontWeight: 'bold', textTransform: 'uppercase' }}>{t.needLegalHelp || "Need Legal Help?"}</span>
              </div>
              <a 
                href={`https://www.google.com/search?q=${encodeURIComponent((scheme.name.en || scheme.name) + ' consultant near me')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline w-full" 
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}
              >
                ⚖️ {t.findServiceProvider || "Find Service Provider"}
              </a>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
