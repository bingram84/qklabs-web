import React, { useState, useEffect } from 'react';
import { ActiveView } from './types';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { QKFarmManagement } from './components/QKFarmManagement';
import { FeathersAndFluff } from './components/FeathersAndFluff';
import { DesignPhilosophy } from './components/DesignPhilosophy';
import { ContactDevTeam } from './components/ContactDevTeam';
import { PrivacyPolicy } from './components/PrivacyPolicy';
import { Footer } from './components/Footer';
import { resolveRoute } from './routes';

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>(() =>
    resolveRoute(window.location.pathname, window.location.hash).view
  );
  const [initialContactCategory, setInitialContactCategory] = useState<string | undefined>(undefined);

  useEffect(() => {
    document.title = activeView === 'farm-management'
      ? 'QK Farm Management | QK Labs'
      : activeView === 'feathers-and-fluff'
        ? 'Feathers and Fluff | QK Labs'
        : 'QK Labs · The Farm & Feathers and Fluff';
  }, [activeView]);

  useEffect(() => {
    let scrollTimer: ReturnType<typeof setTimeout>;
    const syncRoute = () => {
      const route = resolveRoute(window.location.pathname, window.location.hash);
      if (route.redirect) window.history.replaceState(null, '', route.redirect);
      setActiveView(route.view);
      clearTimeout(scrollTimer);
      const section = route.section;
      if (section) {
        scrollTimer = setTimeout(() => document.getElementById(section)?.scrollIntoView(), 100);
      } else {
        window.scrollTo({ top: 0 });
      }
    };

    syncRoute();
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    return () => {
      clearTimeout(scrollTimer);
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, []);

  const handleNav = (view: ActiveView, sectionId?: string) => {
    if (view === 'privacy') {
      window.location.assign('/privacy');
    } else {
      window.history.pushState(null, '', view === 'contact' ? '/#contact' : sectionId ? `/#${sectionId}` : '/');
      setActiveView(view);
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
    window.history.pushState(null, '', '/#contact');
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
        ) : activeView === 'farm-management' ? (
          <QKFarmManagement onContactDev={handleContactDev} />
        ) : activeView === 'feathers-and-fluff' ? (
          <FeathersAndFluff />
        ) : (
          <>
            <Hero
              onContactDev={() => handleContactDev('General Inquiry')}
            />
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
