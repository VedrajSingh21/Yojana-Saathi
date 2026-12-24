import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AuthModal from './components/AuthModal';
import CompareModal from './components/CompareModal';
import EligibilityPopup from './components/EligibilityPopup';
import { useLanguage } from './context/LanguageContext';
import { LocationProvider } from './context/LocationContext';
// Pages
import Home from './pages/Home';
import Schemes from './pages/Schemes';
import SchemeDetail from './pages/SchemeDetail';
import AIPlanner from './pages/AIPlanner';
import Family from './pages/Family';
import ScamShield from './pages/ScamShield';
import Onboarding from './pages/Onboarding';
import GovFormAssistant from './pages/GovFormAssistant';
import Partners from './pages/Partners';
import OutlierDashboard from './pages/OutlierDashboard';
import VerifyCard from './pages/VerifyCard';
import SplashLoader from './components/SplashLoader';
import Achievements from './pages/Achievements';
import VerifyBadge from './pages/VerifyBadge';

function MainApp() {
  const { lang } = useLanguage();
  const [showSplash, setShowSplash] = useState(true);
  const [activeView, setActiveView] = useState(() => {
    if (typeof window === 'undefined') return 'home';

    const hash = window.location.hash.replace('#', '');
    if (hash.startsWith('verify-badge/')) return 'verify-badge';
    if (hash.startsWith('verify/')) return 'verify';
    if (['home', 'planner', 'schemes', 'family', 'scam-shield', 'onboarding', 'form-assistant', 'partners', 'outlier', 'achievements'].includes(hash)) {
      return hash;
    }
    return 'home';
  });
  const [detailSchemeId, setDetailSchemeId] = useState(null);
  const [plannerPrompt, setPlannerPrompt] = useState('');
  const [catalogCategory, setCatalogCategory] = useState('all');

  // Global App States
  const [compareList, setCompareList] = useState([]);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  
  const [notifications, setNotifications] = useState([
    { id: 1, title: "PM Awas Yojana Update", text: "Your application verification step 2 is complete. Local officer will visit for geotagging.", time: "2 hrs ago", read: false },
    { id: 2, title: "PM Kisan Installment Released", text: "₹2,000 has been successfully credited to SBI ***4912.", time: "1 day ago", read: false },
    { id: 3, title: "Alert: New Scheme Launched", text: "State Government launched 'Mahila Udyami Grants' for self-help groups. Check eligibility.", time: "2 days ago", read: true }
  ]);

  const [user, setUser] = useState(null);

  const [userBadges, setUserBadges] = useState(() => {
    try {
      const stored = localStorage.getItem('yojana_badges');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const handleEarnBadge = (badgeData) => {
    const newBadges = [badgeData, ...userBadges];
    setUserBadges(newBadges);
    localStorage.setItem('yojana_badges', JSON.stringify(newBadges));
  };

  // Auto-route on hash change
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash.startsWith('verify-badge/')) {
        setActiveView('verify-badge');
        return;
      }
      if (hash.startsWith('verify/')) {
        setActiveView('verify');
        return;
      }
      if (['home', 'planner', 'schemes', 'family', 'scam-shield', 'onboarding', 'form-assistant', 'partners', 'outlier', 'achievements'].includes(hash)) {
        setActiveView(hash);
      }
    };
    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [lang]);

  const handleNavigate = (view, params = {}) => {
    setActiveView(view);
    window.location.hash = view;
    window.scrollTo(0, 0);
    
    if (view === 'detail') {
      setDetailSchemeId(params.schemeId);
    }
    if (view === 'planner') {
      setPlannerPrompt(params.defaultPrompt || '');
    }
    if (view === 'schemes' && params.category) {
      setCatalogCategory(params.category);
    } else {
      setCatalogCategory('all');
    }
  };

  const handleToggleCompare = (schemeId) => {
    if (compareList.includes(schemeId)) {
      setCompareList(compareList.filter(id => id !== schemeId));
    } else {
      if (compareList.length >= 3) {
        alert("You can compare a maximum of 3 schemes side-by-side.");
        return;
      }
      setCompareList([...compareList, schemeId]);
    }
  };

  const handleLoginSuccess = () => {
      // Load default Ramesh Kumar demo profile matching standard specs
      setUser({
        name: "Ramesh Kumar",
        relation: "Head",
        age: 42,
        occupation: "Farmer",
        income: 240000,
        saathiId: "DEMO-HOUSEHOLD",
        mobileNumber: "Not collected",
        family: [
          { name: "Ramesh Kumar", relation: "Head", age: 42, occupation: "Farmer", income: 240000, status: "Verified" },
          { name: "Pooja Kumar", relation: "Spouse", age: 38, occupation: "Housewife", income: 0, status: "Verified" },
          { name: "Amit Kumar", relation: "Son", age: 19, occupation: "Student", income: 0, status: "Verified" },
          { name: "Mohan Kumar", relation: "Father", age: 62, occupation: "Retired", income: 0, status: "Verified" }
        ],
        documents: [
          { name: "Aadhaar Card", verified: true },
          { name: "Income Certificate", verified: true },
          { name: "SBI Passbook", verified: true },
          { name: "Land Registry Copy", verified: true }
        ],
        events: [
          { date: new Date().toLocaleDateString('en-GB'), title: "Welfare Passport Created", desc: "Fictional sample event; not a government record." },
          { date: new Date().toLocaleDateString('en-GB'), title: "PM Kisan Installment", desc: "₹2,000 received in registered bank account." },
          { date: "Jun 2026", title: "Amit joined College (Education)", desc: "Triggered recommendations for central post-matric higher education grants." },
          { date: "Mar 2026", title: "Applied for PM Awas (Housing)", desc: "Document checklist completed. Application registered with rural development office." },
          { date: "Jan 2024", title: "Mohan Kumar turned 60 (Senior)", desc: "Triggered Old Age Pension claim and registration for Senior Medical Health Cards." }
        ]
      });
      
      // Send notification
      setNotifications(prev => [
        { id: Date.now(), title: "Welfare Passport Activated", text: "Fictional household opened. No identity verification took place.", time: "Just now", read: false },
        ...prev
      ]);
      setCatalogCategory('recommended');
  };

  const handleLogout = () => {
    setUser(null);
    setCompareList([]);
    alert("Logged out successfully.");
  };

  const handleAddMember = (member) => {
    if (!user) return;
    setUser(prev => ({
      ...prev,
      family: [...prev.family, member]
    }));
    setNotifications(prev => [
      { id: Date.now(), title: "Member Registry Update", text: `${member.name} has been added. Sample only; no verification performed.`, time: "Just now", read: false },
      ...prev
    ]);
  };

  const handleUploadDoc = (docName) => {
    if (!user) return;
    setUser(prev => ({
      ...prev,
      documents: [...prev.documents, { name: docName.split('.')[0], verified: false }]
    }));
    setNotifications(prev => [
      { id: Date.now(), title: "Locker File Uploaded", text: `"${docName}" added as a filename in this sample; no upload or verification.`, time: "Just now", read: false },
      ...prev
    ]);
  };

  const handleSaveScheme = (scheme) => {
    setNotifications(prev => [
      { id: Date.now(), title: "Welfare Saved", text: `"${scheme.name}" saved to your target timelines checklist.`, time: "Just now", read: false },
      ...prev
    ]);
    alert(`"${scheme.name}" saved to your welfare profiles tracker!`);
  };

  const handleNavigateToPlannerFromCompare = (promptText) => {
    handleNavigate('planner', { defaultPrompt: promptText });
  };

  const handleClearNoti = () => {
    setNotifications([]);
  };

  const handleMarkNotiRead = (id) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const isPublicPage = activeView.startsWith('verify');

  // If verify view, render only verify card
  if (activeView === 'verify') {
    const cardId = window.location.hash.split('/')[1] || '';
    return <VerifyCard cardId={cardId} onLogin={() => {
      handleNavigate('home');
      setTimeout(() => setIsAuthOpen(true), 100);
    }} />;
  }

  return (
    <div className="app-shell">
      {showSplash && <SplashLoader onComplete={() => setShowSplash(false)} />}
      
      {/* Background Glowing Ambient Orbs */}
      <div className="glowing-orb orb-primary"></div>
      <div className="glowing-orb orb-secondary"></div>
      <div className="glowing-orb orb-tertiary"></div>

      {/* Floating Navbar */}
      {!isPublicPage && (
        <Navbar 
          activeView={activeView}
          onNavigate={handleNavigate}
          notifications={notifications}
          onClearNoti={handleClearNoti}
          onMarkNotiRead={handleMarkNotiRead}
          user={user}
          onLogout={handleLogout}
          onTriggerAuth={(isRegister) => {
            if (isRegister) {
              handleNavigate('onboarding');
            } else {
              setIsAuthOpen(true);
            }
          }}
        />
      )}

      {/* Main Container */}
      <main className={`main-content ${activeView === 'planner' ? 'main-content-planner' : ''}`}>
        <div role="note" style={{ padding: "0.6rem 1rem", background: "#fff3cd", color: "#573b00", fontSize: "0.85rem", flexShrink: 0 }}>Unofficial offline prototype • Fictional data only • No account, identity or provider verification. Check current rules on official portals.</div>
        {activeView === 'home' && (
          <Home 
            onNavigate={handleNavigate}
            onTriggerAuth={(isRegister) => {
              if (isRegister) handleNavigate('onboarding');
              else setIsAuthOpen(true);
            }}
          />
        )}
        
        {activeView === 'schemes' && (
          <Schemes 
            onNavigate={handleNavigate}
            compareList={compareList}
            onToggleCompare={handleToggleCompare}
            initialCategory={catalogCategory}
            onTriggerCompare={() => setIsCompareOpen(true)}
            user={user}
          />
        )}

        {activeView === 'detail' && (
          <SchemeDetail 
            schemeId={detailSchemeId}
            onBack={() => handleNavigate('schemes')}
            onNavigate={handleNavigate}
            onSaveScheme={handleSaveScheme}
          />
        )}

        {activeView === 'planner' && (
          <AIPlanner 
            initialPrompt={plannerPrompt}
            user={user}
          />
        )}

        {activeView === 'family' && (
          <Family 
            user={user}
            userBadges={userBadges}
            onAddMember={handleAddMember}
            onUploadDoc={handleUploadDoc}
            onTriggerAuth={() => setIsAuthOpen(true)}
          />
        )}

        {activeView === 'scam-shield' && (
          <ScamShield />
        )}

        {activeView === 'onboarding' && (
          <Onboarding 
            onTriggerAuth={() => setIsAuthOpen(true)}
            onComplete={() => {
              handleLoginSuccess();
              handleNavigate('home');
            }} 
          />
        )}

        {activeView === 'form-assistant' && (
          <GovFormAssistant 
            user={user}
            onEarnBadge={handleEarnBadge}
            onBack={() => handleNavigate('schemes')}
          />
        )}

        {activeView === 'achievements' && (
          <Achievements 
            user={user}
            userBadges={userBadges}
          />
        )}

        {activeView === 'partners' && (
          <Partners />
        )}

        {activeView === 'outlier' && (
          <OutlierDashboard />
        )}

        {activeView === 'verify-badge' && <VerifyBadge badgeId={window.location.hash.split('/')[1] || ''} onNavigate={handleNavigate} />}
      </main>

      {/* Bottom Sticky Footer */}
      {activeView !== 'planner' && !isPublicPage && (
        <Footer 
          user={user}
          onNavigate={handleNavigate}
          onTriggerAuth={(isRegister) => {
            if (isRegister) handleNavigate('onboarding');
            else setIsAuthOpen(true);
          }}
          lang={lang}
        />
      )}

      {/* Modals & Overlays */}
      <AuthModal 
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />

      <CompareModal 
        isOpen={isCompareOpen}
        onClose={() => setIsCompareOpen(false)}
        compareList={compareList}
        onNavigateToPlanner={handleNavigateToPlannerFromCompare}
        lang={lang}
      />

      {activeView !== 'planner' && !isPublicPage && (
        <EligibilityPopup 
          onRegisterLead={() => setIsAuthOpen(true)}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <LocationProvider>
      <MainApp />
    </LocationProvider>
  );
}
