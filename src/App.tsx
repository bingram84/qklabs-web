import React, { useState, useEffect } from 'react';
import { ActiveView } from './types';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { QKFarmManagement } from './components/QKFarmManagement';
import { DesignPhilosophy } from './components/DesignPhilosophy';
import { ContactDevTeam } from './components/ContactDevTeam';
import { PrivacyPolicy } from './components/PrivacyPolicy';
import { Footer } from './components/Footer';

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>('home');
  const [initialContactCategory, setInitialContactCategory] = useState<string | undefined>(undefined);

  // Sync hash routing
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.toLowerCase();
      if (hash === '#privacy') {
        setActiveView('privacy');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (hash === '#contact') {
        setActiveView('contact');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (hash === '#farm-management' || hash === '#flagship') {
        setActiveView('home');
        setTimeout(() => {
          document.getElementById('flagship')?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      } else if (hash === '#pricing') {
        setActiveView('home');
        setTimeout(() => {
          document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      } else {
        setActiveView('home');
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNav = (view: ActiveView, sectionId?: string) => {
    setActiveView(view);
    if (view === 'privacy') {
      window.location.assign('/privacy');
    } else if (view === 'contact') {
      window.location.hash = 'contact';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      window.location.hash = sectionId || '';
      if (sectionId) {
        setTimeout(() => {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        }, 50);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  const handleContactDev = (category?: string) => {
    setInitialContactCategory(category);
    setActiveView('contact');
    window.location.hash = 'contact';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0B0F17] text-slate-100 font-sans selection:bg-emerald-500/30 selection:text-emerald-200">
      {/* Top Bar Navigation */}
      <Navbar activeView={activeView} setActiveView={handleNav} />

      {/* Main Content Area */}
      <main className="flex-1">
        {activeView === 'privacy' ? (
          <PrivacyPolicy
            onBack={() => handleNav('home')}
            onContactDev={() => handleContactDev('Privacy Inquiry')}
          />
        ) : activeView === 'contact' ? (
          <div>
            <ContactDevTeam initialCategory={initialContactCategory} />
          </div>
        ) : (
          <>
            <Hero
              onExploreApp={() => handleNav('home', 'flagship')}
              onContactDev={() => handleContactDev('General Inquiry')}
            />
            <QKFarmManagement onContactDev={handleContactDev} />
            <DesignPhilosophy onContactDev={() => handleContactDev('Design Inquiry')} />
            <ContactDevTeam initialCategory={initialContactCategory} />
          </>
        )}
      </main>

      {/* Footer */}
      <Footer onNav={handleNav} />
    </div>
  );
}
