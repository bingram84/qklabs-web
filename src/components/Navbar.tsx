import React, { useState } from 'react';
import { ActiveView } from '../types';
import { Menu, X, ArrowRight } from 'lucide-react';
import { FARM_PAGE, FEATHERS_PAGE } from '../routes';

interface NavbarProps {
  activeView: ActiveView;
  setActiveView: (view: ActiveView, sectionId?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeView, setActiveView }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (view: ActiveView, sectionId?: string) => {
    setActiveView(view, sectionId);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#0B0F17]/90 backdrop-blur-md border-b border-slate-800/80 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <button
          onClick={() => handleNav('home')}
          className="flex items-center gap-3 text-left group cursor-pointer shrink-0"
        >
          <img
            src="/assets/aistudio/qklabs-logo-precision-hex-1024px__1__5b1b9ea4.png"
            alt="QK Labs Logo"
            referrerPolicy="no-referrer"
            className="w-9 h-9 rounded-lg object-contain bg-slate-900 border border-emerald-500/30 group-hover:border-emerald-400 transition-colors shadow-sm"
          />
          <div className="flex flex-col">
            <span className="text-lg font-bold tracking-tight text-white group-hover:text-emerald-400 transition-colors whitespace-nowrap">
              QK Labs
            </span>
          </div>
        </button>

        {/* Zone 2: 4-5 Navigation Links (Clean single-line prose, no pills) */}
        <nav className="hidden xl:flex items-center gap-5 text-sm font-medium text-slate-300 shrink-0">
          <a
            href={FARM_PAGE}
            className={`cursor-pointer whitespace-nowrap shrink-0 transition-colors hover:text-white ${
              activeView === 'farm-management' ? 'text-emerald-400 font-semibold' : ''
            }`}
          >
            QK Farm Management
          </a>
          <a
            href={FEATHERS_PAGE}
            className={`cursor-pointer whitespace-nowrap shrink-0 transition-colors hover:text-white ${activeView === 'feathers-and-fluff' ? 'text-emerald-400 font-semibold' : ''}`}
          >
            Feathers and Fluff
          </a>
          <a
            href={`${FARM_PAGE}#pricing`}
            className="cursor-pointer whitespace-nowrap shrink-0 transition-colors hover:text-white"
          >
            Farm Plans & Pricing
          </a>
          <button
            onClick={() => handleNav('home', 'philosophy')}
            className="cursor-pointer whitespace-nowrap shrink-0 transition-colors hover:text-white"
          >
            Design Principles
          </button>
          <button
            onClick={() => handleNav('contact')}
            className={`cursor-pointer whitespace-nowrap shrink-0 transition-colors hover:text-white ${
              activeView === 'contact' ? 'text-emerald-400 font-semibold' : ''
            }`}
          >
            Dev Contact
          </button>
          <button
            onClick={() => handleNav('privacy')}
            className={`cursor-pointer whitespace-nowrap shrink-0 transition-colors hover:text-white ${
              activeView === 'privacy' ? 'text-emerald-400 font-semibold' : ''
            }`}
          >
            Privacy Policy
          </button>
        </nav>

        {/* Zone 3: 1 Primary Action */}
        <div className="hidden xl:flex items-center shrink-0">
          <button
            onClick={() => handleNav('contact')}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-950 bg-gradient-to-r from-emerald-400 to-cyan-400 hover:from-emerald-300 hover:to-cyan-300 rounded-lg transition-all shadow-md shadow-emerald-500/10 cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>Reach Dev Team</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mobile Hamburger toggle */}
        <div className="flex xl:hidden items-center">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-slate-400 hover:text-white focus:outline-none cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-b border-slate-800 bg-[#0B0F17] px-4 pt-3 pb-6 space-y-3">
          <button
            onClick={() => handleNav('home')}
            className="block w-full text-left py-2 text-sm font-medium text-slate-200 hover:text-emerald-400 cursor-pointer"
          >
            Home Overview
          </button>
          <a
            href={FARM_PAGE}
            className="block w-full text-left py-2 text-sm font-medium text-slate-200 hover:text-emerald-400 cursor-pointer"
          >
            QK Farm Management (Flagship)
          </a>
          <a
            href={FEATHERS_PAGE}
            className="block w-full text-left py-2 text-sm font-medium text-slate-200 hover:text-emerald-400 cursor-pointer"
          >
            Feathers and Fluff
          </a>
          <a
            href={`${FARM_PAGE}#pricing`}
            className="block w-full text-left py-2 text-sm font-medium text-slate-200 hover:text-emerald-400 cursor-pointer"
          >
            Farm Plans & Pricing
          </a>
          <button
            onClick={() => handleNav('home', 'philosophy')}
            className="block w-full text-left py-2 text-sm font-medium text-slate-200 hover:text-emerald-400 cursor-pointer"
          >
            Design Principles
          </button>
          <button
            onClick={() => handleNav('contact')}
            className="block w-full text-left py-2 text-sm font-medium text-slate-200 hover:text-emerald-400 cursor-pointer"
          >
            Contact Development Team
          </button>
          <button
            onClick={() => handleNav('privacy')}
            className="block w-full text-left py-2 text-sm font-medium text-slate-200 hover:text-emerald-400 cursor-pointer"
          >
            Privacy Policy
          </button>
          <div className="pt-2">
            <button
              onClick={() => handleNav('contact')}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 text-xs font-semibold text-slate-950 bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-lg cursor-pointer"
            >
              <span>Reach Dev Team</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
