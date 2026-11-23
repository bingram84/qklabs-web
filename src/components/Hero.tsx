import React from 'react';
import { ArrowRight, Mic, QrCode, ShieldCheck, Compass } from 'lucide-react';

interface HeroProps {
  onExploreApp: () => void;
  onContactDev: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreApp, onContactDev }) => {
  return (
    <section className="relative overflow-hidden pt-12 pb-20 md:pt-20 md:pb-28 border-b border-slate-800/80">
      {/* Background ambient subtle gradient mesh */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 blur-[140px] rounded-full" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl">
          {/* Metadata: Clean unboxed text with typographic separators */}
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-emerald-400 mb-6">
            <span>qklabs.us</span>
            <span aria-hidden="true">·</span>
            <span>Productivity App Designer</span>
            <span aria-hidden="true">·</span>
            <span>Flagship: QK Farm Management</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-6 leading-[1.1] text-balance">
            Precision software engineered for high-stakes productivity.
          </h1>

          <p className="text-lg sm:text-xl text-slate-300 mb-10 max-w-3xl leading-relaxed">
            At <strong className="text-white font-semibold">QK Labs</strong>, we design productivity tools that thrive where conventional software breaks down. Our flagship application, <strong className="text-emerald-400 font-semibold">QK Farm Management</strong>, equips producers with hands-free voice commands, instant QR ear tag dossiers, rotational grazing schedules, and dual crop & wool harvest ledgers.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={onExploreApp}
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-slate-950 bg-gradient-to-r from-emerald-400 to-cyan-400 hover:from-emerald-300 hover:to-cyan-300 rounded-lg transition-all shadow-lg shadow-emerald-500/15 cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Explore QK Farm Management</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={onContactDev}
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-slate-200 bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 hover:border-slate-600 rounded-lg transition-all cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Contact Development Team</span>
            </button>
          </div>
        </div>

        {/* Studio Pillars & Quantitative Proof Strip (§1.H) */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-10 border-t border-slate-800/80">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
              <Mic className="w-4 h-4 text-emerald-400" />
              <span>HANDS-FREE FIELD INPUT</span>
            </div>
            <div className="text-2xl font-bold font-mono text-white tabular-nums">Voice-to-Record</div>
            <p className="text-xs text-slate-400">Log wool shearings, ear tags, and penicillin doses with dirty gloves.</p>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
              <QrCode className="w-4 h-4 text-cyan-400" />
              <span>PEDIGREE DOSSIERS</span>
            </div>
            <div className="text-2xl font-bold font-mono text-white tabular-nums">QR Tag Deep-Links</div>
            <p className="text-xs text-slate-400">Instant chute lookup for dam/sire lineage, weight logs, and withdrawal alerts.</p>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
              <Compass className="w-4 h-4 text-emerald-400" />
              <span>GRAZING & DUAL HARVEST</span>
            </div>
            <div className="text-2xl font-bold font-mono text-white tabular-nums">Crops + Wool</div>
            <p className="text-xs text-slate-400">Paddock rest recovery counters alongside crop bushels and fiber clips.</p>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>TRANSPARENT VALUE</span>
            </div>
            <div className="text-2xl font-bold font-mono text-emerald-400 tabular-nums">From $9.99/mo</div>
            <p className="text-xs text-slate-400">Basic ($9.99), Basic+ ($14.99), and Premium ($19.99) plans.</p>
          </div>
        </div>
      </div>
    </section>
  );
};
