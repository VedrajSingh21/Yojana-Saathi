import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Send, Sparkles, Mic, Plus, MessageSquare, Download, History, Users, Paperclip, Copy } from 'lucide-react';
import { motion } from 'framer-motion';
import { buildDemoRoadmap } from '../utils/demoPlanner.js';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import { useLanguage } from '../context/LanguageContext';
import { useLocationContext } from '../context/LocationContext';

function TypewriterMarkdown({ content, speed = 10, ...props }) {
  const [displayed, setDisplayed] = useState('');
  useEffect(() => {
    let i = 0;
    setDisplayed('');
    if (!content) return;
    const timer = setInterval(() => {
      i++;
      setDisplayed(content.slice(0, i));
      if (i >= content.length) clearInterval(timer);
    }, speed);
    return () => clearInterval(timer);
  }, [content, speed]);
  
  return <ReactMarkdown {...props}>{displayed}</ReactMarkdown>;
}

export default function AIPlanner({ initialPrompt }) {
  const { lang, t } = useLanguage();
  const { stateLocation } = useLocationContext();
  const welcome = lang === 'hi'
    ? 'स्थानीय कैटलॉग डेमो में आपका स्वागत है। केवल सामान्य या काल्पनिक लक्ष्य लिखें। कोई निजी जानकारी साझा न करें।'
    : 'Explore the offline catalog with a general or fictional goal. Do not enter personal details. Results are leads, not eligibility decisions.';
  const [chat, setChat] = useState([{ id: 1, sender: 'system', text: welcome }]);
  const [input, setInput] = useState('');
  const [typing] = useState(false);
  const [sessionId, setSessionId] = useState(Date.now);
  const [history, setHistory] = useState([]);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    setChat(prev => prev.length === 1 ? [{ id: 1, sender: 'system', text: welcome }] : prev);
  }, [welcome]);

  useEffect(() => {
    if (initialPrompt) {
      handleSendPrompt(initialPrompt);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialPrompt]);

  const isInitialMount = useRef(true);
  const prevSessionId = useRef(sessionId);
  const prevChatLength = useRef(chat.length);

  const scrollToBottom = useCallback((force = false) => {
    if (!messagesEndRef.current) return;

    const container = messagesEndRef.current.parentElement;
    if (!container) return;

    const isNearBottom = container.scrollTop + container.clientHeight >= container.scrollHeight - 60;
    
    if (force || isNearBottom || typing) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [typing]);

  useEffect(() => {
    if (chat.length > 1) {
      setHistory(prev => {
        const existingIdx = prev.findIndex(h => h.id === sessionId);
        const newHistory = [...prev];
        const title = chat[1]?.text.slice(0, 30) + '...' || 'New Session';
        if (existingIdx >= 0) {
          newHistory[existingIdx] = { id: sessionId, title, chat, timestamp: Date.now() };
        } else {
          newHistory.unshift({ id: sessionId, title, chat, timestamp: Date.now() });
        }
        return newHistory;
      });
    }
  }, [chat, sessionId]);

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      prevSessionId.current = sessionId;
      prevChatLength.current = chat.length;
      return;
    }

    if (sessionId !== prevSessionId.current) {
      prevSessionId.current = sessionId;
      prevChatLength.current = chat.length;
      return;
    }

    if (chat.length > prevChatLength.current) {
      scrollToBottom(true);
    } else {
      scrollToBottom();
    }

    prevChatLength.current = chat.length;
  }, [chat, typing, sessionId, scrollToBottom]);

  const starters = [
    { text: t.starter1 || 'I want to build my first house', icon: '🏠', desc: 'Explore matching housing entries in the bundled catalog.' },
    { text: t.starter2 || 'My daughter needs a scholarship to study engineering', icon: '🎓', desc: 'Explore matching scholarship entries.' },
    { text: t.starter3 || 'I want to start a dairy business in my village', icon: '🚜', desc: 'Explore matching business entries.' },
    { text: t.starter4 || 'My father is turning 60 this month and has no pension', icon: '👴', desc: 'Check whether the bundled catalog has a pension entry.' }
  ];

  const handleStarterClick = (starterText) => {
    handleSendPrompt(starterText);
  };

  const handleDownloadPDF = async () => {
    const input = document.querySelector('.chat-messages');
    if (!input) return;
    try {
      const canvas = await html2canvas(input, { scale: 2, useCORS: true });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      
      pdf.addImage(imgData, 'PNG', 0, 10, pdfWidth, pdfHeight);
      pdf.text(t.roadmapTitle || 'Welfare Roadmap', 20, 20);
      pdf.setFontSize(12);
      pdf.setTextColor('#666666');
      pdf.text('Offline catalog demo - verify with official sources', 20, 28);
      pdf.save(`Welfare_Roadmap_${sessionId}.pdf`);
    } catch (err) {
      console.error('Failed to generate PDF', err);
      alert('Error generating PDF.');
    }
  };

  const handleSendPrompt = (promptText) => {
    if (!promptText.trim()) return;
    try {
      const reply = buildDemoRoadmap(promptText, lang, stateLocation || 'All States');
      const id = Date.now();
      setChat(prev => [...prev, { id: id + '-user', sender: 'user', text: promptText }, {
        id: id + '-reply', sender: 'system', text: reply.text
      }]);
      setInput('');
    } catch {
      alert('Use a general goal of 1–2000 characters, without personal information.');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSendPrompt(input);
    }
  };



  return (
    <div className="view-section planner-view-section animate-fade-in" style={{ padding: 0, margin: 0, maxWidth: '100%', minHeight: 0 }}>
      <div className="gpt-layout-container">
        {/* Left Sidebar */}
        <div className="gpt-sidebar glass-card" style={{ padding: '1.25rem' }}>
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="btn btn-primary" style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', padding: '0.85rem', borderRadius: '12px' }} onClick={() => {
            const nextSessionId = Date.now();
            setSessionId(nextSessionId);
            setChat([{ id: 1, sender: 'system', text: welcome }]);
          }}>
            <Plus size={18} /> {t.newSession || "New Planning Session"}
          </motion.button>
          
          <div style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', paddingLeft: '0.5rem', marginBottom: '0.25rem' }}>{t.history || "History"}</span>
            {history.length === 0 ? (
              <div style={{ padding: '1.5rem 1rem', textAlign: 'center', background: 'rgba(0,0,0,0.02)', borderRadius: '12px', border: '1px dashed var(--border-color)', margin: '0.5rem 0' }}>
                <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>📂</div>
                <div style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.25rem' }}>{t.noConversations || "No conversations yet"}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{t.startFirstSession || "Start your first AI planning session."}</div>
              </div>
            ) : (
              history.map(h => (
                <button 
                  key={h.id} 
                  className={`gpt-sidebar-btn ${h.id === sessionId ? 'active' : ''}`}
                  onClick={() => {
                    setSessionId(h.id);
                    setChat(h.chat);
                  }}
                >
                  <MessageSquare size={16} /> {h.title}
                </button>
              ))
            )}
          </div>

          <div style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', paddingLeft: '0.5rem', marginBottom: '0.25rem' }}>{t.assets || "Assets"}</span>
            <button className="action-btn-vertical" onClick={handleDownloadPDF}>
              <Download size={24} /> 
              <span>{t.downloadPdf || "Download Roadmap PDF"}</span>
            </button>
            <button className="gpt-sidebar-btn" onClick={() => window.location.hash = 'family'}><History size={16} /> {t.welfareHistory || "Welfare History"}</button>
            <button className="gpt-sidebar-btn" onClick={() => window.location.hash = 'family'}><Users size={16} /> {t.familyProfiles || "Family Profiles"}</button>
          </div>
        </div>

        {/* Main Chat Area */}
        <div className="gpt-main-chat glass-card" style={{ padding: 0, display: 'flex', flexDirection: 'column' }}>
          <div className="chat-messages" role="log" aria-live="polite" style={{ flex: 1, overflowY: 'auto' }}>
              {chat.map((msg, index) => (
                <React.Fragment key={msg.id}>
                  <motion.div 
                    initial={index > 0 ? { opacity: 0, y: 15 } : false}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    className={`message ${msg.sender === 'user' ? 'user-message' : 'system-message'}`} 
                  >
                  {msg.sender === 'system' && <div className="bot-avatar"><Sparkles size={16} /></div>}
                  
                  <div className={`message-bubble ${msg.sender} animate-slide-up`}>
                    {msg.sender === 'system' ? (
                      <div className="markdown-body">
                        <TypewriterMarkdown
                          content={msg.text.replace(/\n/g, '  \n')}
                          speed={5}
                          remarkPlugins={[remarkGfm]}
                          components={{
                            a: ({node: _node, ...props}) => {
                              const isApply = props.children && String(props.children).toLowerCase().includes('apply');
                              const isLearn = props.children && String(props.children).toLowerCase().includes('learn');
                              
                              if (isApply) {
                                return (
                                  <a 
                                    {...props} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="btn btn-primary btn-sm"
                                    style={{ display: 'inline-flex', margin: '8px 8px 8px 0', textDecoration: 'none', color: '#ffffff' }}
                                  >
                                    {props.children}
                                  </a>
                                );
                              }
                              if (isLearn) {
                                return (
                                  <a 
                                    {...props} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="btn btn-outline btn-sm"
                                    style={{ display: 'inline-flex', margin: '8px 8px 8px 0', textDecoration: 'none' }}
                                  >
                                    {props.children}
                                  </a>
                                );
                              }
                              return <a {...props} target="_blank" rel="noopener noreferrer" />;
                            }
                          }}
                        />
                      </div>
                    ) : (
                      <p style={{ margin: 0, whiteSpace: 'pre-wrap', lineHeight: '1.6' }}>{msg.text}</p>
                    )}

                    {msg.sender === 'system' && index > 0 && (
                      <div className="message-actions" style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', marginTop: '12px', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '8px' }}>
                        <button 
                          className="btn-action-small" 
                          onClick={() => {
                            navigator.clipboard.writeText(msg.text);
                            alert("Copied response text to clipboard!");
                          }}
                          style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer', transition: 'color 0.2s' }}
                          onMouseEnter={(e) => e.target.style.color = 'var(--text-primary)'}
                          onMouseLeave={(e) => e.target.style.color = 'var(--text-muted)'}
                        >
                          <Copy size={12} /> {t.copy || "Copy"}
                        </button>
                        <button 
                          className="btn-action-small" 
                          onClick={() => {
                            import('jspdf').then(({ jsPDF }) => {
                              const pdf = new jsPDF();
                              pdf.setFontSize(14);
                              pdf.text('Offline Welfare Catalog Roadmap', 10, 10);
                              pdf.setFontSize(10);
                              
                              const splitText = pdf.splitTextToSize(msg.text.replace(/[*#]/g, ''), 190);
                              let y = 20;
                              splitText.forEach(line => {
                                if (y > 280) {
                                  pdf.addPage();
                                  y = 10;
                                }
                                pdf.text(line, 10, y);
                                y += 6;
                              });
                              
                              pdf.save(`ai_roadmap_step_${index}.pdf`);
                            });
                          }}
                          style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer', transition: 'color 0.2s' }}
                          onMouseEnter={(e) => e.target.style.color = 'var(--text-primary)'}
                          onMouseLeave={(e) => e.target.style.color = 'var(--text-muted)'}
                        >
                          <Download size={12} /> {t.downloadPdf || "Download PDF"}
                        </button>
                      </div>
                    )}
                  </div>
                    {msg.sender === 'user' && <div className="user-avatar">👤</div>}
                  </motion.div>
                  {index === 0 && chat.length <= 1 && (
                    <div className="planner-hero" style={{ marginTop: '2rem' }}>
                      <div className="planner-hero-badge">Offline catalog</div>
                      <h2>{t.plannerTitle || "Plan your next welfare step with confidence"}</h2>
                      <p>Pick a sample goal; no account, microphone, or provider calls are used.</p>
                      <div className="planner-starters">
                        {starters.map((starter) => (
                          <button key={starter.text} type="button" className="starter-card-inline" onClick={() => handleStarterClick(starter.text)}>
                            <div className="starter-card-icon">{starter.icon}</div>
                            <div className="starter-card-content">
                              <h4>{starter.text}</h4>
                              <p>{starter.desc}</p>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </React.Fragment>
              ))}
            {typing && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="typing-indicator" style={{ margin: 0 }}>
                <span className="dot"></span>
                <span className="dot"></span>
                <span className="dot"></span>
              </motion.div>
            )}
            <div ref={messagesEndRef} style={{ height: '1px' }} />
          </div>

          <div className="chat-input-bar">
            <div className="chat-input-bar-inner">
              <button 
                className={`btn btn-outline`} 
                onClick={() => alert("Attachment functionality coming soon")}
                style={{ width: '50px', height: '50px', padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%', flexShrink: 0 }}
              >
                <Paperclip size={20} />
              </button>
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder="Example: a small shop (no personal details)"
                maxLength={2000}
                style={{ flex: 1, padding: '0 1.5rem', borderRadius: '28px', border: '1px solid var(--border-color)', background: 'var(--bg-darkest)', fontSize: '1.05rem', outline: 'none', color: 'var(--text-primary)' }}
              />
              <button 
                className="btn btn-outline" disabled title="Voice service disabled in the offline demo"
                style={{ width: '50px', height: '50px', padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%', flexShrink: 0 }}
              >
                <Mic size={22} />
              </button>
              <button className="btn btn-primary" onClick={() => handleSendPrompt(input)} style={{ width: '50px', height: '50px', padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%', flexShrink: 0 }}>
                <Send size={20} style={{ marginLeft: '2px' }} />
              </button>
            </div>
          </div>
          
          <style>{`
            @keyframes pulse {
              0% { box-shadow: 0 0 0 0 rgba(212, 175, 55, 0.7); }
              70% { box-shadow: 0 0 0 12px rgba(212, 175, 55, 0); }
              100% { box-shadow: 0 0 0 0 rgba(212, 175, 55, 0); }
            }
            @keyframes spin {
              from { transform: rotate(0deg); }
              to { transform: rotate(360deg); }
            }
            .animate-pulse-slow {
              animation: pulse-glow 4s ease-in-out infinite;
            }
            @keyframes pulse-glow {
              0%, 100% { transform: scale(1); filter: drop-shadow(0 0 15px rgba(212,175,55,0.2)); }
              50% { transform: scale(1.03); filter: drop-shadow(0 0 25px rgba(212,175,55,0.4)); }
            }
            .animate-slide-up {
              animation: slide-up 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
            }
            @keyframes slide-up {
              from { opacity: 0; transform: translateY(10px); }
              to { opacity: 1; transform: translateY(0); }
            }
          `}</style>
        </div>
      </div>
    </div>
  );
}
