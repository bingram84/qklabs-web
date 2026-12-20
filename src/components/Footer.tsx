import React from 'react';
import { ActiveView } from '../types';
import { FARM_PAGE, FEATHERS_PAGE } from '../routes';

interface FooterProps {
  onNav: (view: ActiveView, sectionId?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNav }) => {
  return (
    <footer className="w-full bg-[#070A0F] border-t border-slate-800 text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          {/* Brand Col */}
          <div className="md:col-span-1 space-y-3">
            <div className="flex items-center gap-2.5">
              <img
                src="/assets/aistudio/qklabs-logo-precision-hex-1024px__1__5b1b9ea4.png"
                alt="QK Labs Logo"
                referrerPolicy="no-referrer"
                className="w-7 h-7 rounded-md object-contain bg-slate-900 border border-emerald-500/30"
              />
              <span className="text-base font-bold text-white tracking-tight">QK Labs</span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed">
              Practical farm recordkeeping tools for the field and the office.
            </p>
            <div className="text-[11px] font-mono text-emerald-400">
              qklabs.us
            </div>
          </div>

          {/* Navigation Col */}
          <div className="space-y-2">
            <div className="text-xs font-mono text-white uppercase tracking-wider">Software</div>
            <ul className="space-y-1.5 text-xs">
              <li>
                <a
                  href={FARM_PAGE}
                  className="hover:text-emerald-400 transition-colors cursor-pointer text-left"
                >
                  QK Farm Management
                </a>
              </li>
              <li>
                <a
                  href={`${FARM_PAGE}#pricing`}
                  className="hover:text-emerald-400 transition-colors cursor-pointer text-left"
                >
                  Farm Plans & Pricing
                </a>
              </li>
              <li>
                <button
                  onClick={() => onNav('home', 'philosophy')}
                  className="hover:text-emerald-400 transition-colors cursor-pointer text-left"
                >
                  Design Principles
                </button>
              </li>
              <li>
                <a
                  href={FEATHERS_PAGE}
                  className="hover:text-emerald-400 transition-colors cursor-pointer text-left"
                >
                  Feathers and Fluff
                </a>
              </li>
              <li>
                <a
                  href={`${FEATHERS_PAGE}#pricing`}
                  className="hover:text-emerald-400 transition-colors cursor-pointer text-left"
                >
                  Feathers and Fluff Plans &amp; Pricing
                </a>
              </li>
            </ul>
          </div>

          {/* Development & Support Col */}
          <div className="space-y-2">
            <div className="text-xs font-mono text-white uppercase tracking-wider">Engineering</div>
            <ul className="space-y-1.5 text-xs">
              <li>
                <button
                  onClick={() => onNav('contact')}
                  className="hover:text-emerald-400 transition-colors cursor-pointer text-left"
                >
                  Reach Dev Team
                </button>
              </li>
              <li>
                <a
                  href="mailto:qklabs@qklabs.us"
                  className="hover:text-emerald-400 transition-colors font-mono"
                >
                  qklabs@qklabs.us
                </a>
              </li>
              <li className="text-slate-500">
                Direct Engineering Desk
              </li>
            </ul>
          </div>

          {/* Legal & Governance */}
          <div className="space-y-2">
            <div className="text-xs font-mono text-white uppercase tracking-wider">Governance</div>
            <ul className="space-y-1.5 text-xs">
              <li>
                <button
                  onClick={() => onNav('privacy')}
                  className="hover:text-emerald-400 transition-colors cursor-pointer text-left"
                >
                  Privacy Policy & Data Sovereignty
                </button>
              </li>
              <li>
                <a
                  href="mailto:qklabs@qklabs.us"
                  className="hover:text-emerald-400 transition-colors font-mono"
                >
                  qklabs@qklabs.us
                </a>
              </li>
              <li className="text-slate-500">
                Data Ownership Guarantee
              </li>
            </ul>
          </div>

        </div>

        {/* Quiet Sub-footer */}
        <div className="pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <div>
            &copy; {new Date().getFullYear()} QK Labs. All rights reserved. Operating at{' '}
            <span className="text-slate-400 font-mono">qklabs.us</span>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => onNav('privacy')}
              className="hover:text-slate-300 transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <span>·</span>
            <button
              onClick={() => onNav('contact')}
              className="hover:text-slate-300 transition-colors cursor-pointer"
            >
              Contact Dev Team
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
