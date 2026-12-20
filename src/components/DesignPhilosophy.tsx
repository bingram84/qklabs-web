import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface DesignPhilosophyProps {
  onContactDev: () => void;
}

export const DesignPhilosophy: React.FC<DesignPhilosophyProps> = ({ onContactDev }) => {
  const principles = [
    {
      number: '01',
      title: 'Useful Records in the Field',
      subtitle: 'Capture details while they are fresh',
      description:
        'Use field notes to record observations and supported voice dictation to help fill in forms. Review the details before saving, especially medication doses and withdrawal periods.'
    },
    {
      number: '02',
      title: 'Field Notes to Permanent Pedigree Migration',
      subtitle: 'Eliminating the kitchen table notebook backlog',
      description:
        'Capture birth and intake observations in Field Notes, then use a note to start an animal record. Review and complete the animal details before saving it to the registry.'
    },
    {
      number: '03',
      title: 'Work with Unreliable Connectivity',
      subtitle: 'Sync and backups still matter',
      description:
        'The app keeps local records and can queue supported changes while offline. Sign in to sync across devices and check that pending changes finish; adding animals can require an online plan check. Export a backup before switching devices or clearing data.'
    },
    {
      number: '04',
      title: 'Plans That Grow with Your Farm',
      subtitle: 'Start free and upgrade when you need more',
      description:
        'The free plan supports up to 20 animals. Basic and Basic + QR support up to 100, while Pro Unlimited removes the animal limit. Paid subscriptions are managed through the Android app and Google Play.'
    }
  ];

  return (
    <section id="philosophy" className="py-20 bg-[#0B0F17] border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-14">
          <div className="text-xs font-mono text-emerald-400 mb-2">
            <span>THE QK LABS DISCIPLINE</span>
            <span className="mx-2">·</span>
            <span>DESIGN PHILOSOPHY</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight text-balance">
            Designing practical tools for real work.
          </h2>
          <p className="mt-4 text-slate-300 text-base leading-relaxed">
            QK Labs builds software around the work people actually do. With QK Farm Management, that means making farm records easier to organize in the field and the office.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {principles.map(p => (
            <div
              key={p.number}
              className="p-8 rounded-xl bg-slate-900/50 border border-slate-800/90 hover:border-slate-700 transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl font-bold font-mono text-emerald-400">{p.number}</span>
                  <span className="text-xs font-mono text-slate-500">QK LABS PRINCIPLE</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-1.5">{p.title}</h3>
                <div className="text-xs font-medium text-cyan-400 mb-4">{p.subtitle}</div>
                <p className="text-sm text-slate-300 leading-relaxed">{p.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Studio Colophon & Engagement */}
        <div className="p-8 rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900 to-slate-950 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <h4 className="text-lg font-bold text-white mb-1">Have a feature suggestion or custom ag module?</h4>
            <p className="text-sm text-slate-400 max-w-xl">
              We collaborate closely with farm managers, breed associations, and agricultural cooperatives to expand QK Farm Management.
            </p>
          </div>
          <button
            onClick={onContactDev}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-slate-950 bg-emerald-400 hover:bg-emerald-300 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>Talk with Dev Team</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
