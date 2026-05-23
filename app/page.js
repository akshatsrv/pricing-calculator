'use client';
import { useState, useEffect } from 'react';
import { AppProvider, useApp } from '../components/AppContext';
import { ToastProvider, showToast } from '../components/Toast';
import BasePricesPage from '../components/pages/BasePricesPage';
import FlowersPage from '../components/pages/FlowersPage';
import CandlesPage from '../components/pages/CandlesPage';
import VasePage from '../components/pages/VasePage';
import CrochetPage from '../components/pages/CrochetPage';
import LetterPage from '../components/pages/LetterPage';
import BouquetPage from '../components/pages/BouquetPage';
import OverheadsPage from '../components/pages/OverheadsPage';
import ProductLibraryPage from '../components/pages/ProductLibraryPage';

function Dashboard() {
  const { save } = useApp();
  // Persist active tab
  const [activeTab, setActiveTab] = useState('base');

  useEffect(() => {
    const saved = localStorage.getItem('cwa_active_tab');
    if (saved) setActiveTab(saved);
  }, []);

  const handleTabChange = (id) => {
    setActiveTab(id);
    localStorage.setItem('cwa_active_tab', id);
  };

  const handleSave = async () => {
    const ok = await save();
    if (ok) showToast('✓ All data synced to cloud');
    else showToast('⚠ Local save successful, cloud sync pending', 'warn');
  };

  const icons = {
    base:     <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>,
    flowers:  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-5-4-5-4-3 2.4-5 4S4 13 4 15a7 7 0 0 0 7 7z"/><path d="M12 18a3 3 0 0 0 3-3c0-1.5-1-2.5-3-3.5S9 10 9 11.5a3 3 0 0 0 3 3.5z"/><path d="M12 18v4"/><path d="M12 2v2"/><path d="M12 6v2"/><path d="M4.2 4.2l1.4 1.4"/><path x1="18.4" y1="5.6" x2="19.8" y2="4.2"/></svg>,
    candles:  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21h6"/><path d="M12 21V9"/><path d="M12 5a2 2 0 0 0 2 2h0a2 2 0 0 0-2 2h0a2 2 0 0 0-2-2h0a2 2 0 0 0 2-2z"/><path d="M12 9a4 4 0 0 0 4 4h0a4 4 0 0 1-4 4h0a4 4 0 0 1-4-4h0a4 4 0 0 0 4-4z"/></svg>,
    vase:     <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 3h12l-2 18H8L6 3z"/><path d="M6 3a3 3 0 0 1 3 3v1h6V6a3 3 0 0 1 3-3"/></svg>,
    crochet:  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 8c-2 0-3 1-3 3s1 3 3 3 3-1 3-3-1-3-3-3z"/><path d="M16 16l4 4"/></svg>,
    letter:   <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>,
    bouquet:  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L4.5 9.5 12 17l7.5-7.5L12 2z"/><path d="M12 17v5"/><path d="M9 22h6"/></svg>,
    overheads: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>,
    library:   <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>,
  };

  const navItems = [
    { id: 'base',      icon: icons.base,      label: 'Base Inventory' },
    { id: 'flowers',   icon: icons.flowers,   label: 'Floral Units' },
    { id: 'candles',   icon: icons.candles,   label: 'Candle Studio' },
    { id: 'vase',      icon: icons.vase,      label: 'Vase Works' },
    { id: 'crochet',   icon: icons.crochet,   label: 'Crochet Arts' },
    { id: 'letter',    icon: icons.letter,    label: 'Scribe Letters' },
    { id: 'bouquet',   icon: icons.bouquet,   label: 'Bouquet Designer' },
    { id: 'overheads', icon: icons.overheads, label: 'Business Rates', section: 'Business' },
    { id: 'library',   icon: icons.library,   label: 'Project Library', section: 'Business' },
  ];

  const renderPage = () => {
    switch (activeTab) {
      case 'base': return <BasePricesPage />;
      case 'flowers': return <FlowersPage />;
      case 'candles': return <CandlesPage />;
      case 'vase': return <VasePage />;
      case 'crochet': return <CrochetPage />;
      case 'letter': return <LetterPage />;
      case 'bouquet': return <BouquetPage />;
      case 'overheads': return <OverheadsPage />;
      case 'library': return <ProductLibraryPage />;
      default: return <BasePricesPage />;
    }
  };

  return (
    <div className="app-shell">
      <header className="header">
        <div className="header-brand">
          <div className="header-logo">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.8"/>
              <path d="M12 7V17M10 15L12 17L14 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M9 10C9 10 10 8 12 8C14 8 15 10 15 10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
            </svg>
          </div>
          <div>
            <div className="header-title">Craftswoman Alley</div>
            <div className="header-sub">Business Intelligence & Pricing</div>
          </div>
        </div>
        <div className="header-actions">
          <button className="btn btn-primary" onClick={handleSave}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: 8 }}><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>
            Save Changes
          </button>
        </div>
      </header>

      <div className="layout-body">
        <nav className="sidebar">
          <div className="sidebar-section-label">Creation Studio</div>
          {navItems.filter(i => !i.section).map(item => (
            <div 
              key={item.id} 
              className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => handleTabChange(item.id)}
            >
              <span className="nav-icon">{item.icon}</span>
              {item.label}
            </div>
          ))}
          
          <div style={{ height: 32 }} />
          <div className="sidebar-section-label">Operations</div>
          {navItems.filter(i => i.section === 'Business').map(item => (
            <div 
              key={item.id} 
              className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => handleTabChange(item.id)}
            >
              <span className="nav-icon">{item.icon}</span>
              {item.label}
            </div>
          ))}
        </nav>

        <main className="main-content">
          <div key={activeTab} className="page-fade-in">
            {renderPage()}
          </div>
        </main>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <ToastProvider>
      <AppProvider>
        <Dashboard />
      </AppProvider>
    </ToastProvider>
  );
}
