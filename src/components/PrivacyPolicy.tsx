import React, { useState } from 'react';
import { ShieldCheck, ArrowLeft, Printer, Search, Lock, FileText, CheckCircle2 } from 'lucide-react';

interface PrivacyPolicyProps {
  onBack: () => void;
  onContactDev: () => void;
}

export const PrivacyPolicy: React.FC<PrivacyPolicyProps> = ({ onBack, onContactDev }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const sections = [
    {
      id: 'introduction',
      title: '1. Introduction & Corporate Scope',
      content: `Welcome to QK Labs ("QK Labs", "we", "us", or "our"), hosted at qklabs.us. QK Labs is an independent productivity software design studio based in the United States. We create focused, high-reliability productivity software, including our flagship livestock and agricultural operations platform, QK Farm Management.

This Privacy Policy governs your use of qklabs.us, QK Farm Management (web, mobile iOS, and Android applications), and associated cloud synchronization modules.

By accessing our services or deploying QK Farm Management on your farm or ranch, you acknowledge the transparent data practices described herein.`
    },
    {
      id: 'data-sovereignty',
      title: '2. Farm Data Sovereignty & Anti-Brokering Pledge',
      content: `Agricultural records, pedigree bloodlines, livestock health histories, pasture rotations, and crop yields are the confidential, proprietary property of your farm.

Our non-negotiable data pledge:
• QK Labs NEVER sells, leases, or trades your livestock records, crop yields, or farm telemetry to chemical manufacturers, equipment conglomerates, commodities traders, hedge funds, or advertising brokers.
• Your operational metrics are never aggregated or mined to predict agricultural market pricing or commodities futures.
• You maintain 100% ownership and control over your records at all times.`
    },
    {
      id: 'information-collected',
      title: '3. Categories of Information Handled',
      content: `In operating QK Farm Management and qklabs.us, we handle the following categories of data:

A. Account & Operational Metadata:
Your name, email address, farm name, and billing preferences (e.g., Basic $9.99/mo, Basic+ $14.99/mo, or Premium $19.99/mo subscription records handled securely via encrypted payment gateways; we never store raw credit card numbers).

B. Livestock & Pedigree Dossiers (User-Entered):
Animal ear-tag numbers (visual tags and RFID/EID), animal names, breeds, birth dates, dam (mother) and sire (father) pedigree relationships, progeny offspring records, weights over time, and pasture assignments.

C. Veterinary & Medical Records:
Treatment dates, administered medications (e.g. penicillin, dewormers, vaccines), dosage amounts, administration routes, and active antibiotic/chemical slaughter or milk withdrawal intervals.

D. Harvest Data (Crops & Fiber/Wool):
Field crop yields (bushel counts, acreage, grain types, storage bins) alongside animal fiber harvests (wool fleece weights, staple length, fiber quality grades) tied directly to individual animals.

E. Rotational Grazing Schedules:
Pasture names, paddock acreages, livestock move dates, and forage rest duration counters.

F. Voice Command Audio Inputs:
When you activate the Hands-Free Voice Command Assistant, your audio utterance is processed locally or via secure speech-to-text processing strictly to transcribe and parse your command (e.g. "log 15 lbs wool for MER-814"). Voice recordings are NEVER retained for advertising profiling or commercial model training.`
    },
    {
      id: 'offline-architecture',
      title: '4. Offline-First Architecture & Local Device Encryption',
      content: `Farms often operate miles away from reliable cellular connectivity. QK Farm Management is built on an offline-first storage model:

• All records (animals, medical treatments, wool shearings, grazing rotations, field notes) are written directly to your device's local database (IndexedDB/SQLite) first.
• You can create, edit, search, and manage your entire farm offline without an active internet connection.
• When internet connectivity is detected, changes sync securely via TLS 1.3 encryption.`
    },
    {
      id: 'google-workspace',
      title: '5. Google Workspace Integrations (Docs, Drive, Calendar)',
      content: `QK Farm Management provides optional integrations with Google Workspace to enhance your operational productivity:

• Google Docs: Used to generate formatted, printable herd rosters, veterinary treatment logs, and animal dossiers directly in your Google Docs account upon your explicit request.
• Google Drive: Used solely to store encrypted farm backup archives in your private Drive storage.
• Google Calendar: Used to schedule pasture move dates, vaccine boosters, and medical withdrawal expirations.

We access Google Workspace APIs strictly under user-granted OAuth permissions with client-side token authorization. QK Labs never reads, alters, or stores unrelated files from your Google Drive or Google Docs.`
    },
    {
      id: 'data-security',
      title: '6. Security Safeguards',
      content: `We implement modern administrative, technical, and physical safeguards:

• In Transit: All network communications use Transport Layer Security (TLS 1.3).
• At Rest: Backups and database volumes on our infrastructure are encrypted using industry-standard AES-256 encryption.
• QR Code Deep-Links: Animal QR codes (?animalTag=TAG) simply identify the record within your authenticated session and do not expose your private herd data to public search engines.`
    },
    {
      id: 'export-and-deletion',
      title: '7. Your Rights: 1-Click Export, Clear Data & Permanent Erasure',
      content: `We reject vendor lock-in:

• 1-Click CSV Export: You can export your full database of animals, pedigree lineages, medical treatments, grazing moves, and harvest yields to open CSV format at any time.
• Clear Data / Fresh Start: The application provides a built-in "Clear Data" feature allowing you to wipe local demo records or reset your database on demand.
• Account Deletion: You may request the immediate deletion of your cloud account and all associated synchronized backups by emailing qklabs@qklabs.us or using the Dev Contact form. Data is permanently purged within 30 days.`
    },
    {
      id: 'children',
      title: '8. Children’s Privacy',
      content: `QK Labs applications are designed for farm operators, agricultural workers, and 4-H / FFA student livestock producers under parental or advisor supervision. We do not knowingly collect personal information from children under 13 without appropriate guardian consent in compliance with COPPA.`
    },
    {
      id: 'contact',
      title: '9. Contact the QK Labs Privacy & Engineering Desk',
      content: `If you have questions regarding this policy, need to exercise your data export rights, or wish to audit your farm data storage:

QK Labs
Website: https://qklabs.us
Official Contact: qklabs@qklabs.us`
    }
  ];

  const filteredSections = searchQuery.trim()
    ? sections.filter(
        s =>
          s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          s.content.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : sections;

  return (
    <div className="py-12 bg-[#0B0F17] min-h-screen text-slate-100">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Navigation & Header Actions */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-800 mb-8">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs font-mono text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-emerald-400" />
            <span>RETURN TO OVERVIEW</span>
          </button>

          <div className="flex items-center gap-3">
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-300 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-lg cursor-pointer transition-colors"
            >
              <Printer className="w-3.5 h-3.5 text-slate-400" />
              <span>Print Policy</span>
            </button>
            <button
              onClick={onContactDev}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-950 bg-emerald-400 hover:bg-emerald-300 rounded-lg cursor-pointer transition-colors"
            >
              <span>Contact Privacy Officer</span>
            </button>
          </div>
        </div>

        {/* Title Block */}
        <div className="mb-10">
          <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 mb-3">
            <Lock className="w-4 h-4" />
            <span>QK LABS LEGAL & DATA GOVERNANCE</span>
            <span>·</span>
            <span>qklabs.us</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Privacy Policy & Data Sovereignty
          </h1>
          <p className="mt-3 text-sm text-slate-400">
            Effective Date: November 2026 · Governing QK Labs & QK Farm Management
          </p>
        </div>

        {/* Policy Summary Callout */}
        <div className="p-6 rounded-xl bg-slate-900/80 border border-emerald-500/30 mb-8">
          <h3 className="text-sm font-bold text-white mb-2 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Our Core Farm Data Guarantee</span>
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Your pedigree bloodlines, ear tags, veterinary withdrawal logs, wool clip yields, and pasture rotations belong entirely to you. QK Labs never monetizes farm records, never mines data for commodities speculation, and ensures 100% offline data availability and 1-click CSV export.
          </p>
        </div>

        {/* Search within policy */}
        <div className="relative mb-8">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search policy terms (e.g. voice, withdrawal, wool, Google Docs, CSV export)..."
            className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-900/60 border border-slate-800 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-colors"
          />
        </div>

        {/* Table of contents */}
        {!searchQuery && (
          <div className="p-5 rounded-xl bg-slate-900/40 border border-slate-800/80 mb-10">
            <div className="text-xs font-mono text-slate-400 mb-3 uppercase tracking-wider">
              Sections in this Document
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
              {sections.map(s => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className="text-slate-300 hover:text-emerald-400 transition-colors truncate"
                >
                  {s.title}
                </a>
              ))}
            </div>
          </div>
        )}

        {/* Policy Sections */}
        <div className="space-y-10">
          {filteredSections.map(s => (
            <article
              key={s.id}
              id={s.id}
              className="p-6 sm:p-8 rounded-xl bg-slate-900/50 border border-slate-800 scroll-mt-24"
            >
              <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <FileText className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{s.title}</span>
              </h2>
              <div className="text-sm text-slate-300 leading-relaxed whitespace-pre-line space-y-3">
                {s.content}
              </div>
            </article>
          ))}

          {filteredSections.length === 0 && (
            <div className="p-8 text-center bg-slate-900/30 rounded-xl border border-slate-800 text-slate-400 text-sm">
              No matching sections found for "{searchQuery}". Try searching for "voice", "export", or "medical".
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="mt-14 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="text-xs text-slate-400">
            Have questions regarding your agricultural records or privacy rights? Contact our desk at{' '}
            <a href="mailto:qklabs@qklabs.us" className="text-emerald-400 hover:underline font-mono">
              qklabs@qklabs.us
            </a>
          </div>
          <button
            onClick={onContactDev}
            className="px-4 py-2 text-xs font-semibold text-slate-950 bg-emerald-400 hover:bg-emerald-300 rounded-lg cursor-pointer transition-colors whitespace-nowrap shrink-0"
          >
            Submit Privacy Request
          </button>
        </div>

      </div>
    </div>
  );
};
