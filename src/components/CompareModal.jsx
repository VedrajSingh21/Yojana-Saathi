import { WELFARE_SOURCES, translated } from '../data/welfareSources';
import { workspaceCopy } from '../data/workspaceCopy';
import React from 'react';
import useDialogFocus from '../utils/useDialogFocus';
import { X, Scale, Sparkles } from 'lucide-react';
import { SCHEMES_DB } from '../data/schemes';

export default function CompareModal({ isOpen, onClose, compareList, onNavigateToPlanner, lang }) {
  const dialog = useDialogFocus(isOpen, onClose);
  if (!isOpen) return null;

  const selectedSchemes = compareList.map(id => SCHEMES_DB.find(s => s.id === id)).filter(Boolean);

  const verificationCopy = {
    en: ['This comparison contains historical catalog notes. It cannot determine eligibility or whether schemes can be claimed together.', 'Confirm overlap rules, dates, amounts and documents with the relevant official portals.'],
    hi: ['यह तुलना पुराने कैटलॉग की है। यह पात्रता या योजनाओं के संयुक्त दावे का निर्णय नहीं करती।', 'संयुक्त लाभों के नियम, तिथियाँ, राशियाँ और दस्तावेज़ आधिकारिक पोर्टलों पर जाँचें।'],
    ta: ['இது பழைய பட்டியல் தகவல்களின் ஒப்பீடு. தகுதியையோ பல திட்டங்களை ஒன்றாகப் பெறுவதையோ தீர்மானிக்காது.', 'விதிகள், தேதிகள், தொகைகள் மற்றும் ஆவணங்களை அரசு தளங்களில் உறுதிப்படுத்தவும்.'],
    te: ['ఇది పాత కేటలాగ్ అంశాల పోలిక. అర్హతను లేదా పథకాలను కలిపి పొందవచ్చో నిర్ణయించదు.', 'నియమాలు, తేదీలు, మొత్తాలు, పత్రాలను అధికారిక పోర్టళ్లలో నిర్ధారించండి.'],
    bn: ['এটি পুরনো ক্যাটালগের তুলনা। যোগ্যতা বা একাধিক সুবিধা একসঙ্গে নেওয়া যাবে কি না তা নির্ধারণ করে না।', 'নিয়ম, তারিখ, অর্থ ও নথি সরকারি পোর্টালে যাচাই করুন।'],
  };
  const [displayAdvice, displayRec] = verificationCopy[lang] || verificationCopy.en;

  const handleOpenInPlanner = () => {
    const names = selectedSchemes.map(s => s.name.en || s.name);
    onNavigateToPlanner(`Find catalog notes for ${names.join(" and ")}`);
    onClose();
  };

  const titleMap = { en: "Scheme Comparison", hi: "योजना तुलना", ta: "திட்ட ஒப்பீடு", te: "పథకాల పోలిక", bn: "স্কিম তুলনা" };
  const assessmentMap = { en: "Catalog comparison notice", hi: "कैटलॉग तुलना सूचना", ta: "பட்டியல் ஒப்பீட்டு அறிவிப்பு", te: "కేటలాగ్ పోలిక సమాచారం", bn: "ক্যাটালগ তুলনার তথ্য" };
  const strategyMap = { en: "Verification step", hi: "सत्यापन चरण", ta: "சரிபார்ப்பு படி", te: "ధృవీకరణ దశ", bn: "যাচাইয়ের ধাপ" };
  
  const headersMap = {
    benefit: { en: "Estimated Benefit", hi: "अनुमानित लाभ", ta: "மதிப்பிடப்பட்ட பலன்", te: "అంచనా ప్రయోజనం", bn: "আনুমানিক সুবিধা" },
    focus: { en: "Target Focus", hi: "लक्षित फोकस", ta: "இலக்கு கவனம்", te: "లక్ష్య విభాగం", bn: "মূল লক্ষ্য" },
    documents: { en: "Required Core Documents", hi: "आवश्यक मुख्य दस्तावेज़", ta: "தேவையான முக்கிய ஆவணங்கள்", te: "కావలసిన పత్రాలు", bn: "প্রয়োজনীয় নথিপত্র" },
    closeBtn: { en: "Close Comparison", hi: "तुलना बंद करें", ta: "ஒப்பீட்டை மூடு", te: "పోలిక మూసివేయి", bn: "তুলনা বন্ধ করুন" },
    plannerBtn: { en: "Open offline planner", hi: "एआई प्लानर में खोलें", ta: "AI திட்டமிடலில் திறக்கவும்", te: "AI ప్లానర్‌లో తెరువు", bn: "AI প্ল্যানারে খুলুন" }
  };

  return (
    <div className="modal-overlay active" onClick={onClose}>
      <div className="modal-dialog modal-xl" role="dialog" aria-modal="true" aria-label="Scheme comparison" ref={dialog} tabIndex={-1} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2><Scale size={20} className="text-gold" style={{ display: 'inline', marginRight: '8px' }} /> {titleMap[lang] || titleMap.en}</h2>
          <button className="close-modal" aria-label="Close comparison" onClick={onClose}><X size={20} /></button>
        </div>
        <div className="modal-body">
          {/* AI Advisor Card */}
          <div className="glass-card mb-4" style={{ borderColor: 'var(--primary)' }}>
            <h3 className="text-gold mb-2" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Sparkles size={18} /> {assessmentMap[lang] || assessmentMap.en}
            </h3>
            <p className="mb-2">{displayAdvice}</p>
            <p className="text-sm"><strong>{strategyMap[lang] || strategyMap.en}:</strong> {displayRec}</p>
          </div>

          {/* Grid Columns */}
          <div className="comparison-grid">
            {selectedSchemes.map(s => (
              <div key={s.id} className={`comparison-column ${s.type === 'Central' ? 'head-column' : ''}`}>
                <div className="comp-scheme-header">
                  <h3>{s.emoji} {s.name[lang] || s.name.en || s.name}</h3>
                  <span className={`badge ${s.type === 'Central' ? 'badge-type-central' : 'badge-type-state'}`}>
                    {s.type} Gov
                  </span>
                </div>

                <div className="comp-row">
                  <span className="comp-label">{workspaceCopy(lang).scope}</span>
                  <strong className="comp-value text-gold">{translated(WELFARE_SOURCES[s.id].scope, lang)}</strong>
                </div>

                <div className="comp-row">
                  <span className="comp-label">{headersMap.focus[lang] || headersMap.focus.en}</span>
                  <span className="comp-value">{s.category[lang] || s.category.en || s.category} Assistance</span>
                </div>





                <div className="comp-row">
                  <span className="comp-label">{workspaceCopy(lang).current}</span>
                  <span className="comp-value">{translated(WELFARE_SOURCES[s.id].question, lang)}</span>
                  <a href={WELFARE_SOURCES[s.id].links[0]} target="_blank" rel="noopener noreferrer">Catalog portal (verify independently)</a>
                </div>


              </div>
            ))}
          </div>
        </div>
        <div className="modal-footer">
          <button className="btn btn-outline" onClick={onClose}>{headersMap.closeBtn[lang] || headersMap.closeBtn.en}</button>
          {lang === 'en' && (
            <button className="btn btn-primary" onClick={handleOpenInPlanner}>
              <Sparkles size={16} /> {headersMap.plannerBtn[lang] || headersMap.plannerBtn.en}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
