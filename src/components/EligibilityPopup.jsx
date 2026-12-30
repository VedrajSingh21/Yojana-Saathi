import { WELFARE_SOURCES } from '../data/welfareSources';
import React, { useState } from 'react';
import { HelpCircle, ChevronUp, ChevronDown } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { CATALOG_STATES, filterCatalog } from '../utils/catalog';

const popupCopy = {
  en: ['Browse catalog', 'Choose a topic and state to explore archived catalog entries. No eligibility check is performed.', 'Browse entries', 'Catalog entries', 'No matching catalog entries', 'Confirm current rules on the listed portals. No personal details are needed.', 'Browse full catalog'],
  hi: ['कैटलॉग देखें', 'पुरानी कैटलॉग प्रविष्टियाँ देखने के लिए विषय और राज्य चुनें। पात्रता की जाँच नहीं होती।', 'प्रविष्टियाँ देखें', 'कैटलॉग प्रविष्टियाँ', 'मेल खाने वाली प्रविष्टि नहीं मिली', 'वर्तमान नियम सूचीबद्ध पोर्टलों पर जाँचें। निजी जानकारी की आवश्यकता नहीं।', 'पूरा कैटलॉग देखें'],
  ta: ['பட்டியலைப் பாருங்கள்', 'பழைய பட்டியல் பதிவுகளைப் பார்க்க தலைப்பையும் மாநிலத்தையும் தேர்ந்தெடுக்கவும். தகுதி சரிபார்க்கப்படாது.', 'பதிவுகளைப் பாருங்கள்', 'பட்டியல் பதிவுகள்', 'பொருந்தும் பதிவு இல்லை', 'தற்போதைய விதிகளை அதிகாரப்பூர்வ தளங்களில் உறுதிப்படுத்தவும். தனிப்பட்ட தகவல் தேவையில்லை.', 'முழுப் பட்டியலைப் பாருங்கள்'],
  te: ['కేటలాగ్ చూడండి', 'పాత కేటలాగ్ అంశాలను చూడటానికి అంశం మరియు రాష్ట్రాన్ని ఎంచుకోండి. అర్హత పరిశీలించబడదు.', 'అంశాలను చూడండి', 'కేటలాగ్ అంశాలు', 'సరిపోలే అంశాలు లేవు', 'ప్రస్తుత నియమాలను అధికారిక పోర్టళ్లలో చూడండి. వ్యక్తిగత వివరాలు అవసరం లేదు.', 'పూర్తి కేటలాగ్ చూడండి'],
  bn: ['ক্যাটালগ দেখুন', 'পুরনো ক্যাটালগের তথ্য দেখতে বিষয় ও রাজ্য বেছে নিন। যোগ্যতা যাচাই করা হয় না।', 'তথ্য দেখুন', 'ক্যাটালগের তথ্য', 'মিলে যায় এমন তথ্য নেই', 'বর্তমান নিয়ম সরকারি পোর্টালে যাচাই করুন। ব্যক্তিগত তথ্যের প্রয়োজন নেই।', 'পুরো ক্যাটালগ দেখুন'],
};

export default function EligibilityPopup({ onBrowseCatalog }) {
  const { t, lang } = useLanguage();
  const copy = popupCopy[lang] || popupCopy.en;
  const [expanded, setExpanded] = useState(false);
  const [state, setState] = useState('All States');
  const [topic, setTopic] = useState('all');
  const [matches, setMatches] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setMatches(filterCatalog({ category: topic, state, lang }));
  };
  const handleReset = () => {
    setState('All States');
    setTopic('all');
    setMatches(null);
  };

  return (
    <div className={`eligibility-popup ${expanded ? 'expanded' : ''}`}>
      <button type="button" className="popup-collapsed-header" aria-expanded={expanded} aria-controls="catalog-popup-content" onClick={() => setExpanded(!expanded)}>
        <span className="popup-title">
          <span className="popup-pulse"></span>
          <HelpCircle size={16} className="text-gold" /> {copy[0]}
        </span>
        {expanded ? <ChevronDown size={14} className="popup-arrow" /> : <ChevronUp size={14} className="popup-arrow" />}
      </button>
      {expanded && (
        <div id="catalog-popup-content" className="popup-expanded-content">
          {!matches ? (
            <>
              <p className="text-sm text-muted mb-3">{copy[1]}</p>
              <form onSubmit={handleSubmit}>
                <div className="form-group-sm">
                  <label htmlFor="catalog-popup-state">{t.stateSelection || 'State selection'}</label>
                  <select id="catalog-popup-state" value={state} onChange={e => setState(e.target.value)}>
                    {CATALOG_STATES.map(option => <option key={option}>{option}</option>)}
                  </select>
                </div>
                <div className="form-group-sm">
                  <label htmlFor="catalog-popup-topic">{t.targetCategories || 'Topic'}</label>
                  <select id="catalog-popup-topic" value={topic} onChange={e => setTopic(e.target.value)}>
                    {['all', 'Farmer', 'Student', 'Business', 'Housing', 'Health', 'Women'].map(option =>
                      <option key={option} value={option}>{option === 'all' ? copy[3] : option}</option>
                    )}
                  </select>
                </div>
                <button type="submit" className="btn btn-primary btn-sm w-full mt-3">{copy[2]}</button>
              </form>
            </>
          ) : (
            <div className="popup-results text-center" aria-live="polite">
              <h3>{matches.length ? `${copy[3]}: ${matches.length}` : copy[4]}</h3>
              <p className="text-sm text-muted mt-2">{copy[5]}</p>
              <div className="mb-3 mt-3 text-left" style={{ background: 'rgba(255,255,255,0.02)', padding: '0.5rem 0.75rem', borderRadius: 'var(--border-radius-sm)' }}>
                {matches.slice(0, 3).map(s => (
                  <div key={s.id} className="text-xs font-semibold mb-1">
                    <a style={{ textDecoration: "underline" }} href={WELFARE_SOURCES[s.id].links[0]} target="_blank" rel="noopener noreferrer">{s.name[lang] || s.name.en}</a>
                  </div>
                ))}
                {matches.length > 3 && <span>+ {matches.length - 3} {t.moreSchemes || 'more'}</span>}
              </div>
              <button className="btn btn-primary btn-sm w-full mb-2" onClick={() => { onBrowseCatalog(); setExpanded(false); }}>{copy[6]}</button>
              <button className="btn btn-text btn-sm w-full" onClick={handleReset}>{t.checkAgain || 'Try another filter'}</button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
