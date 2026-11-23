import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface DesignPhilosophyProps {
  onContactDev: () => void;
}

export const DesignPhilosophy: React.FC<DesignPhilosophyProps> = ({ onContactDev }) => {
  const principles = [
    {
      number: '01',
      title: 'Hands-Free Voice Entry for Dirty Gloves',
      subtitle: 'The field is not an air-conditioned office',
      description:
        'When you are holding a lamb, administering a vaccine at the head chute, or operating a combine header, you cannot tap a 5-step form. QK Labs builds voice-first interaction layers into our apps so operators can speak naturally to create structured medical records, harvest poundage, and rotation moves in seconds.'
    },
    {
      number: '02',
      title: 'Field Notes to Permanent Pedigree Migration',
      subtitle: 'Eliminating the kitchen table notebook backlog',
      description:
        'Farmers jot urgent notes on tractor receipts, napkins, or quick phone notes during 3:00 AM calving checks. QK Farm Management features a dedicated Field Notes intake that converts rough pasture observations into permanent, registered animal dossiers with dam links and tag numbers with a single click.'
    },
    {
      number: '03',
      title: 'Deterministic Offline Storage First',
      subtitle: 'Cellular signals stop long before your acreage ends',
      description:
        'We never make connectivity a prerequisite for daily operations. Every record is committed instantly to your local device database (IndexedDB/SQLite). Backups to Google Drive and multi-device sync run automatically in the background only when Wi-Fi becomes available.'
    },
    {
      number: '04',
      title: 'Transparent Tiered Pricing: $9.99, $14.99 & $19.99',
      subtitle: 'Honest tools without enterprise lock-in or surprise fees',
      description:
        'Large ag-tech conglomerates charge thousands of dollars annually and monetize farmer yield data behind opaque terms. At QK Labs, we provide clear, accessible monthly plans: Basic ($9.99), Basic+ ($14.99 with Voice & Fiber), and Premium ($19.99 with Google Workspace reports) with complete 1-click CSV database export.'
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
            How we design productivity software that actually lasts in the field.
          </h2>
          <p className="mt-4 text-slate-300 text-base leading-relaxed">
            Most software companies build for tech workers sitting at double-monitor desks. At QK Labs, our mandate is building for hands covered in diesel, dirt, and lanolin—shortening input time, preventing errors, and giving operators their hours back.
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
