import React from 'react';
import { ArrowRight, Beef, Bird } from 'lucide-react';
import { FARM_PAGE, FEATHERS_PAGE } from '../routes';

interface HeroProps {
  onContactDev: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onContactDev }) => {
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
            At <strong className="text-white font-semibold">QK Labs</strong>, we build practical tools for everyday work. <strong className="text-emerald-400 font-semibold">QK Farm Management</strong> organizes livestock and farm operations, while <strong className="text-emerald-400 font-semibold">Feathers and Fluff</strong> brings poultry and rabbit records together.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href={FARM_PAGE}
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-slate-950 bg-gradient-to-r from-emerald-400 to-cyan-400 hover:from-emerald-300 hover:to-cyan-300 rounded-lg transition-all shadow-lg shadow-emerald-500/15 cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Explore QK Farm Management</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="/farm/"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-slate-200 bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 rounded-lg transition-all whitespace-nowrap"
            >
              Open QK Farm
            </a>
            <a
              href={FEATHERS_PAGE}
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-slate-200 bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 rounded-lg transition-all cursor-pointer"
            >
              Explore Feathers and Fluff
            </a>
            <button
              onClick={onContactDev}
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-slate-200 bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 hover:border-slate-600 rounded-lg transition-all cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Contact Development Team</span>
            </button>
          </div>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 pt-10 border-t border-slate-800/80">
          <a href={FARM_PAGE} className="group rounded-xl border border-slate-800 bg-slate-900/60 p-6 hover:border-emerald-500/60 transition-colors">
            <Beef className="h-6 w-6 text-emerald-400 mb-4" aria-hidden="true" />
            <h2 className="text-xl font-bold text-white">QK Farm Management</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">Livestock, treatments, grazing, breeding, and harvest records for the whole farm.</p>
            <span className="mt-4 inline-flex items-center gap-2 text-sm text-emerald-400">Explore The Farm <ArrowRight className="h-4 w-4" aria-hidden="true" /></span>
          </a>
          <a href={FEATHERS_PAGE} className="group rounded-xl border border-slate-800 bg-slate-900/60 p-6 hover:border-emerald-500/60 transition-colors">
            <Bird className="h-6 w-6 text-emerald-400 mb-4" aria-hidden="true" />
            <h2 className="text-xl font-bold text-white">Feathers and Fluff</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">Organize poultry and rabbits, from coops and egg logs to hutches and litters.</p>
            <span className="mt-4 inline-flex items-center gap-2 text-sm text-emerald-400">Explore Feathers and Fluff <ArrowRight className="h-4 w-4" aria-hidden="true" /></span>
          </a>
        </div>
      </div>
    </section>
  );
};
