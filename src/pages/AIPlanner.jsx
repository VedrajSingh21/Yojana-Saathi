import React, { useEffect, useRef, useState } from 'react';
import { Download, Send, Sparkles, Trash2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { buildDemoRoadmap } from '../utils/demoPlanner.js';
import { triggerLocalDownload } from '../utils/downloadHelper';
import { useLanguage } from '../context/LanguageContext';
import { useLocationContext } from '../context/LocationContext';

const copy = {
  en: ['Offline planner', 'Explore a general topic only. Do not enter names, IDs, bank details or documents. Suggestions are catalog leads, not an eligibility decision.', 'General topic (no personal details)', 'Find catalog leads', 'Clear conversation', 'Download responses (.txt)', 'Clear this conversation and its draft?', 'Enter a topic of 1–2000 characters.', ['Housing', 'Scholarship', 'Business', 'Pension']],
  hi: ['ऑफ़लाइन योजनाकार', 'केवल सामान्य विषय लिखें। नाम, पहचान संख्या, बैंक विवरण या दस्तावेज़ न दें। सुझाव कैटलॉग के विकल्प हैं, पात्रता का निर्णय नहीं।', 'सामान्य विषय (निजी जानकारी नहीं)', 'कैटलॉग विकल्प खोजें', 'बातचीत साफ करें', 'उत्तर डाउनलोड करें (.txt)', 'बातचीत और मसौदा हटाएँ?', '1–2000 अक्षरों का विषय लिखें।', ['आवास', 'छात्रवृत्ति', 'व्यवसाय', 'पेंशन']],
  ta: ['உள்ளூர் திட்டமிடல்', 'பொதுவான தலைப்பைப் பயன்படுத்தவும். பெயர், அடையாள எண், வங்கி விவரம் அல்லது ஆவணம் வேண்டாம். இவை பட்டியல் வழிகள், தகுதி முடிவு அல்ல.', 'பொதுவான தலைப்பு', 'பட்டியலில் தேடு', 'உரையாடலை அழி', 'பதில்களைப் பதிவிறக்கு (.txt)', 'உரையாடல் மற்றும் வரைவை அழிக்கவா?', '1–2000 எழுத்துகளில் தலைப்பிடவும்.', ['வீடு', 'கல்வி', 'வணிகம்', 'ஓய்வூதியம்']],
  te: ['స్థానిక ప్రణాళిక', 'సాధారణ అంశాన్ని మాత్రమే నమోదు చేయండి. పేరు, ID, బ్యాంక్ వివరాలు లేదా పత్రాలు వద్దు. సూచనలు కేటలాగ్ మార్గాలు మాత్రమే, అర్హత నిర్ణయం కాదు.', 'సాధారణ అంశం', 'కేటలాగ్‌లో వెతకండి', 'సంభాషణ తొలగించు', 'సమాధానాలు డౌన్‌లోడ్ (.txt)', 'సంభాషణ మరియు డ్రాఫ్ట్ తొలగించాలా?', '1–2000 అక్షరాల అంశాన్ని నమోదు చేయండి.', ['గృహ', 'విద్యార్థి', 'వ్యాపార', 'పెన్షన్']],
  bn: ['স্থানীয় পরিকল্পনা', 'শুধু সাধারণ বিষয় লিখুন। নাম, আইডি, ব্যাংক তথ্য বা নথি নয়। পরামর্শগুলি ক্যাটালগের পথ, যোগ্যতার সিদ্ধান্ত নয়।', 'সাধারণ বিষয়', 'ক্যাটালগে খুঁজুন', 'কথোপকথন মুছুন', 'উত্তর ডাউনলোড (.txt)', 'কথোপকথন ও খসড়া মুছবেন?', '১–২০০০ অক্ষরে বিষয় লিখুন।', ['আবাসন', 'বৃত্তি', 'ব্যবসা', 'পেনশন']],
};

export default function AIPlanner({ initialPrompt }) {
  const { lang } = useLanguage();
  const { stateLocation } = useLocationContext();
  const [title, notice, inputLabel, sendLabel, clearLabel, exportLabel, confirm, invalid, topics] = copy[lang] || copy.en;
  const [chat, setChat] = useState([]);
  const [input, setInput] = useState('');
  const [error, setError] = useState('');
  const field = useRef(null);
  const end = useRef(null);
  const lastPrompt = useRef('');
  const sequence = useRef(0);
  const submit = prompt => {
    try {
      const reply = buildDemoRoadmap(prompt, lang, stateLocation || 'All States');
      setChat(prev => [...prev, { id: ++sequence.current, prompt, response: reply.text }]);
      setInput('');
      setError('');
    } catch { setError(invalid); }
  };
  useEffect(() => {
    if (initialPrompt && initialPrompt !== lastPrompt.current) {
      lastPrompt.current = initialPrompt;
      submit(initialPrompt);
    }
    // Only new explicit route-supplied prompts trigger a search.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialPrompt]);
  useEffect(() => { if (chat.length) end.current?.scrollIntoView({ block: 'nearest' }); }, [chat]);
  return <section className="view-section planner-view-section">
    <div className="gpt-layout-container">
      <div className="gpt-main-chat glass-card planner-accessible-panel">
        <header className="planner-accessible-header">
          <h1>{title}</h1>
          <p id="planner-privacy">{notice}</p>
          <div className="action-controls">
            <button type="button" className="btn btn-outline" disabled={!chat.length && !input} onClick={() => {
              if (window.confirm(confirm)) { setChat([]); setInput(''); setError(''); field.current?.focus(); }
            }}><Trash2 size={16} aria-hidden="true" /> {clearLabel}</button>
            <button type="button" className="btn btn-outline" disabled={!chat.length} onClick={() =>
              triggerLocalDownload('yojana-planner-responses.txt', notice + '\n\n' + chat.map(item => item.response).join('\n\n'))}><Download size={16} aria-hidden="true" /> {exportLabel}</button>
          </div>
        </header>
        <div className="chat-messages planner-scroll" role="log" aria-live="polite" aria-label={title}>
          {!chat.length && <div className="planner-hero">
            <div className="planner-starters">
              {topics.map((topic, i) => <button key={topic} type="button" className="starter-card-inline" onClick={() => submit(topic)}>
                <span className="starter-card-icon" aria-hidden="true">{['🏠','🎓','💼','👴'][i]}</span><span>{topic}</span>
              </button>)}
            </div>
          </div>}
          {chat.map(item => <React.Fragment key={item.id}>
            <div className="message user-message"><p className="message-bubble user">{item.prompt}</p></div>
            <div className="message system-message"><span className="bot-avatar" aria-hidden="true"><Sparkles size={16} /></span>
              <div className="message-bubble system markdown-body"><ReactMarkdown remarkPlugins={[remarkGfm]} components={{ a: ({ node: _node, ...props }) => <a {...props} target="_blank" rel="noopener noreferrer" /> }}>{item.response}</ReactMarkdown></div>
            </div>
          </React.Fragment>)}
          <div ref={end} />
        </div>
        <form className="chat-input-bar planner-accessible-form" onSubmit={e => { e.preventDefault(); submit(input); }}>
          <label htmlFor="planner-topic">{inputLabel}</label>
          <div className="chat-input-bar-inner">
            <input id="planner-topic" ref={field} type="text" value={input} onChange={e => setInput(e.target.value)} maxLength={2000} aria-describedby="planner-privacy" required />
            <button type="submit" className="btn btn-primary" disabled={!input.trim()} aria-label={sendLabel}><Send size={20} aria-hidden="true" /></button>
          </div>
          {error && <p role="alert">{error}</p>}
        </form>
      </div>
    </div>
  </section>;
}
