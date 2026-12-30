import React, { useRef, useState } from 'react';
import { ArrowRight, Sparkles, ChevronRight, Landmark, Brain, IdCard } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

import { useLanguage } from '../context/LanguageContext';
import { workspaceCopy } from '../data/workspaceCopy';
import { SCHEMES_DB } from '../data/schemes';

export default function Home({ onNavigate }) {
  const { lang, t } = useLanguage();
  const reduceMotion = useReducedMotion();
  const video = useRef(null);
  const [playing, setPlaying] = useState(false);

  const milestones = [
    { id: 'child', icon: '👶', title: t.milestoneChild || 'Child Born', desc: t.milestoneChildDesc || 'Maternity relief, baby supplies, nutritional support.', cat: 'Women', color: 'bg-soft-blue' },
    { id: 'education', icon: '🎓', title: t.milestoneEducation || 'Education', desc: t.milestoneEducationDesc || 'Scholarships, study loans, books, laptop grants.', cat: 'Student', color: 'bg-soft-purple' },
    { id: 'housing', icon: '🏠', title: t.milestoneHousing || 'House Building', desc: t.milestoneHousingDesc || 'Urban/rural housing subsidies, repair funds.', cat: 'Housing', color: 'bg-soft-gold' },
    { id: 'marriage', icon: '💍', title: t.milestoneMarriage || 'Marriage', desc: t.milestoneMarriageDesc || 'Social support for daughters\' marriages, community funds.', cat: 'Women', color: 'bg-soft-red' },
    { id: 'women', icon: '👩', title: t.milestoneWomen || 'Women', desc: t.milestoneWomenDesc || 'Livelihood support, cooking gas subsidies, self-help groups.', cat: 'Women', color: 'bg-soft-rose' },
    { id: 'senior', icon: '👴', title: t.milestoneSenior || 'Senior Citizen', desc: t.milestoneSeniorDesc || 'Old age pensions, health insurance, free transport cards.', cat: 'Senior Citizen', color: 'bg-soft-green' },
    { id: 'farmer', icon: '🚜', title: t.milestoneFarmer || 'Farmer Support', desc: t.milestoneFarmerDesc || 'Direct cash transfers, crop insurance, solar pump subsidies.', cat: 'Farmer', color: 'bg-soft-amber' },
    { id: 'business', icon: '💼', title: t.milestoneBusiness || 'Start a Business', desc: t.milestoneBusinessDesc || 'Collateral-free loans, seed funds, vendor startup kits.', cat: 'Business', color: 'bg-soft-cyan' },
  ];

  const handleMilestoneClick = (category) => {
    onNavigate('schemes', { category });
  };

  const badgeTextMap = {
    en: 'UNOFFICIAL • OFFLINE DEMO',
    hi: 'अनौपचारिक • ऑफ़लाइन डेमो',
    ta: 'அதிகாரப்பூர்வமற்ற • உள்ளூர் மாதிரி',
    te: 'అనధికారిక • ఆఫ్‌లైన్ డెమో',
    bn: 'অনানুষ্ঠানিক • অফলাইন ডেমো',
  };
  const heroDescriptions = {
    en: 'Browse a small welfare catalog, compare historical entries and practice offline workflows. Verify current government rules independently.',
    hi: 'छोटा कल्याण कैटलॉग देखें, पुरानी प्रविष्टियों की तुलना करें और ऑफ़लाइन अभ्यास करें। वर्तमान सरकारी नियम स्वतंत्र रूप से जाँचें।',
    ta: 'சிறிய நலத்திட்டப் பட்டியலைப் பார்க்கவும், பழைய பதிவுகளை ஒப்பிடவும், உள்ளூர் பயிற்சியை முயற்சிக்கவும். அரசு விதிகளை தனியாகச் சரிபார்க்கவும்.',
    te: 'చిన్న సంక్షేమ కేటలాగ్‌ను చూడండి, పాత అంశాలను పోల్చండి, ఆఫ్‌లైన్‌లో అభ్యాసం చేయండి. ప్రభుత్వ నియమాలను స్వతంత్రంగా నిర్ధారించండి.',
    bn: 'ছোট কল্যাণ ক্যাটালগ দেখুন, পুরনো তথ্য তুলনা করুন ও অফলাইনে অনুশীলন করুন। বর্তমান সরকারি নিয়ম আলাদাভাবে যাচাই করুন।',
  };

  const findSchemesLinkText = {
    en: "Find Schemes",
    hi: "योजनाएं खोजें",
    ta: "திட்டங்களைக் கண்டறியவும்",
    te: "పథకాలను కనుగొనండి",
    bn: "স্কিম খুঁজুন"
  };

  return (
    <div className="view-section animate-fade-in" style={{ padding: 0, maxWidth: '100%' }}>
      {/* Hero Section */}
      <section className="hero-section hero-carousel">
        <video 
          ref={video} autoPlay={!reduceMotion} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} aria-hidden="true"
          loop 
          muted 
          playsInline 
          className="hero-carousel-bg"
          style={{ objectFit: 'cover' }}
        >
          <source src="/Background Video.mp4" type="video/mp4" />
        </video>
        
        <div className="hero-carousel-overlay"></div>
        <button className="hero-motion-toggle btn btn-outline" type="button" onClick={() => { if (playing) video.current?.pause(); else video.current?.play().catch(() => setPlaying(false)); }}>{playing ? "Pause background motion" : "Play background motion"}</button>
 
        <div className="hero-content hero-carousel-content">
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="pill-badge pill-badge-light"
          >
            <span className="badge-dot"></span> {badgeTextMap[lang] || badgeTextMap.en}
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="hero-title text-white"
          >
            {t.heroTitlePrefix || "Every Family Deserves "}<br />
            <span className="text-gradient">{t.heroTitleGradient || "Every Benefit."}</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hero-subtitle text-white-alpha"
          >
            {heroDescriptions[lang] || heroDescriptions.en}
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="hero-ctas"
          >
            <button className="btn btn-primary btn-lg" onClick={() => onNavigate('workspace')}>
              {workspaceCopy(lang).title} <ArrowRight size={18} />
            </button>
            <button className="btn btn-outline btn-outline-light btn-lg" onClick={() => onNavigate('planner')}>
              <Sparkles size={18} className="text-gold" /> Offline planner
            </button>
            <button className="btn btn-text btn-text-light btn-lg" onClick={() => onNavigate('schemes')}>
              {t.exploreSchemes || "Explore Schemes"} <ChevronRight size={18} />
            </button>
          </motion.div>

          <p className="hero-footer-text text-white-alpha">
            {t.madeForIndia || "🇮🇳 Made for India. Built for Every Family."}
          </p>
        </div>
      </section>

      {/* Life Events Milestones Section */}
      <section className="section-container">
        <div className="section-header text-center">
          <span className="section-tagline">{t.discoverMilestones || "DISCOVER BY LIFE MILESTONES"}</span>
          <h2 className="section-title">{t.findSchemesMilestone || "Find Schemes by Life Events"}</h2>
          <p className="section-desc">{t.chooseMilestone || "Choose a milestone below to instantly see helpful government programs."}</p>
        </div>
        
        <div className="life-events-grid">
          {milestones.map((m, idx) => (
            <motion.div 
              key={m.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="life-event-card"
              onClick={() => handleMilestoneClick(m.cat)}
            >
              <div className={`event-icon ${m.color}`}>{m.icon}</div>
              <h3>{m.title}</h3>
              <p>{m.desc}</p>
              <span className="event-link">{findSchemesLinkText[lang] || findSchemesLinkText.en} <ArrowRight size={14} /></span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Interactive Process Section */}
      <section className="section-container bg-dark-gradient">
        <div className="section-header text-center">
          <span className="section-tagline">{t.howItWorks || "HOW YOJANA SAATHI WORKS"}</span>
          <h2 className="section-title">Explore the offline demo</h2>
        </div>
        
        <div className="steps-grid">
          {[
            { num: 1, icon: 'users', title: 'Try a fictional profile', desc: 'No real account or identity is needed.' },
            { num: 2, icon: 'brain', title: 'Explore a topic', desc: 'The offline planner searches bundled keywords.' },
            { num: 3, icon: 'search', title: 'Browse catalog entries', desc: 'Filter and compare historical entries, not eligibility decisions.' },
            { num: 4, icon: 'file-signature', title: 'Check official sources', desc: 'Confirm current documents, amounts and rules independently.' },
            { num: 5, icon: 'circle-check', title: 'Practice safely', desc: 'Use fictional forms and sample records. Nothing is submitted.' }
          ].map((st, idx) => (
            <motion.div 
              key={st.num}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="step-card"
            >
              <div className="step-num">{st.num}</div>
              <div className="step-icon text-gold">
                {st.icon === 'users' && <IdCard size={28} />}
                {st.icon === 'brain' && <Brain size={28} />}
                {st.icon === 'search' && <Landmark size={28} />}
                {st.icon === 'file-signature' && <ChevronRight size={28} />}
                {st.icon === 'circle-check' && <Sparkles size={28} />}
              </div>
              <h3>{st.title}</h3>
              <p>{st.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Trust Row and Partners */}
      <section className="section-container text-center">
        <div className="metrics-row">
          <div className="metric-item"><h2>{SCHEMES_DB.length}</h2><p>Catalog entries</p></div>
          <div className="metric-item"><h2>5</h2><p>Catalog languages</p></div>
          <div className="metric-item"><h2>0</h2><p>Required provider keys</p></div>
          <div className="metric-item"><h2>Local</h2><p>Fictional practice</p></div>
          <div className="metric-item"><h2>Demo</h2><p>No official verification</p></div>
        </div>
      </section>
    </div>
  );
}
