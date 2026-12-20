import React from 'react';
import { ArrowRight, Calendar, Beef, ShieldCheck, Compass } from 'lucide-react';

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
            Practical software for work that matters.
          </h1>

          <p className="text-lg sm:text-xl text-slate-300 mb-10 max-w-3xl leading-relaxed">
            At <strong className="text-white font-semibold">QK Labs</strong>, we build practical tools for everyday work. Our flagship app, <strong className="text-emerald-400 font-semibold">QK Farm Management</strong>, helps you track livestock, treatments, breeding, pasture moves, and harvests across your signed-in devices.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={onExploreApp}
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-slate-950 bg-gradient-to-r from-emerald-400 to-cyan-400 hover:from-emerald-300 hover:to-cyan-300 rounded-lg transition-all shadow-lg shadow-emerald-500/15 cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Explore QK Farm Management</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href="/farm/"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-slate-200 bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 rounded-lg transition-all whitespace-nowrap"
            >
              Open QK Farm
            </a>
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
              <Calendar className="w-4 h-4 text-emerald-400" />
              <span>DAILY OVERVIEW</span>
            </div>
            <div className="text-2xl font-bold font-mono text-white tabular-nums">Your Day, At a Glance</div>
            <p className="text-xs text-slate-400">Review treatments, upcoming births, grazing, and scheduled tasks.</p>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
              <Beef className="w-4 h-4 text-cyan-400" />
              <span>LIVESTOCK RECORDS</span>
            </div>
            <div className="text-2xl font-bold font-mono text-white tabular-nums">Herd & Lineage</div>
            <p className="text-xs text-slate-400">Keep animal details, parentage, weights, and health records together.</p>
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
            <div className="text-2xl font-bold font-mono text-emerald-400 tabular-nums">Start Free</div>
            <p className="text-xs text-slate-400">Up to 20 animals on the free plan; paid plans offer higher limits.</p>
          </div>
        </div>
      </div>
    </section>
  );
};
