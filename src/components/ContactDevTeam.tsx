import React, { useState } from 'react';
import {
  Mail,
  Send,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Terminal,
  ExternalLink
} from 'lucide-react';
import { ContactCategory, ContactUrgency } from '../types';

interface ContactDevTeamProps {
  initialCategory?: string;
}

export const ContactDevTeam: React.FC<ContactDevTeamProps> = ({ initialCategory }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [category, setCategory] = useState<ContactCategory>(
    initialCategory === 'Design Inquiry' ? 'design_inquiry' : initialCategory ? 'general_support' : 'feature_request'
  );
  const [urgency, setUrgency] = useState<ContactUrgency>('normal');
  const [app, setApp] = useState('The Farm: General');
  const [message, setMessage] = useState('');
  
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    // Validation
    if (!name.trim()) {
      setErrorMsg('Please provide your name.');
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErrorMsg('Please provide a valid email address so our dev team can reply.');
      return;
    }
    if (!message.trim() || message.trim().length < 10) {
      setErrorMsg('Please include a message with at least 10 characters.');
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch('/contact-submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, organization, category, urgency, app, message }),
      });
      if (!response.ok) {
        setErrorMsg(response.status === 429
          ? 'Too many requests. Please wait a moment and try again.'
          : 'Unable to send your message. Please try again or use the direct email link below.');
        return;
      }
      const result: { success?: boolean } = await response.json();
      if (result.success !== true) {
        setErrorMsg('Unable to confirm your message was sent. Please use the direct email link below.');
        return;
      }
      setSubmitted(true);
    } catch {
      setErrorMsg('Unable to send your message. Please check your connection or use the direct email link below.');
    } finally {
      setSubmitting(false);
    }
  };

  const getMailtoLink = () => {
    const subject = encodeURIComponent(`[QK Labs Dev Inquiry] ${category.toUpperCase()} - ${app}`);
    const body = encodeURIComponent(
      `Name: ${name || 'N/A'}\nEmail: ${email || 'N/A'}\nOrganization: ${organization || 'N/A'}\nApp: ${app}\nCategory: ${category}\nUrgency: ${urgency}\n\nMessage:\n${message}`
    );
    return `mailto:qklabs@qklabs.us?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="py-20 bg-[#0B0F17] border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <div className="text-xs font-mono text-emerald-400 mb-2">
            <span>ENGINEERING ACCESS</span>
            <span className="mx-2">·</span>
            <span>DEVELOPMENT TEAM SUPPORT</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight text-balance">
            Direct contact with the QK Labs development team.
          </h2>
          <p className="mt-4 text-slate-300 text-base sm:text-lg leading-relaxed">
            No endless tier-1 call centers. When you send a message here, it routes directly to the team building <strong className="text-white">The Farm</strong>, <strong className="text-white">Feathers and Fluff</strong>, and other QK Labs applications.
          </p>
          <div className="mt-6 p-4 rounded-xl border border-emerald-500/30 bg-emerald-950/30 text-sm text-slate-300 space-y-2">
            <h3 className="font-bold text-white">Request account or data deletion</h3>
            <p>
              Select The Farm or Feathers and Fluff and choose &ldquo;Account or data deletion request&rdquo; below.
              Enter the email address used for your account and describe what you want deleted.
              Do not send passwords or verification codes.
            </p>
            <p>
              Sending this form does not automatically delete your data. We will reply about identity verification,
              the requested deletion, and any data that must be retained.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Main Form (col 7) */}
          <div className="lg:col-span-7 bg-slate-900/70 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl">
            {submitted ? (
              <div className="space-y-6">
                <div className="p-6 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-left">
                  <div className="flex items-center gap-3 mb-3">
                    <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0" />
                    <h3 className="text-lg font-bold text-white">Message Submitted</h3>
                  </div>
                  <p className="text-sm text-slate-300 mb-4 leading-relaxed">
                    Thank you, <strong className="text-white">{name}</strong>. Your message was accepted by our email provider for delivery to the QK Labs team.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    onClick={() => { setSubmitted(false); setMessage(''); }}
                    className="px-4 py-2 text-xs font-semibold text-slate-950 bg-emerald-400 hover:bg-emerald-300 rounded-lg transition-colors cursor-pointer"
                  >
                    Send Another Message
                  </button>
                  <a
                    href="mailto:qklabs@qklabs.us"
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-300 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Open in Direct Email Client</span>
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {errorMsg && (
                  <div className="p-3 bg-rose-950/60 border border-rose-500/40 rounded-lg text-rose-300 text-xs font-medium flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 shrink-0 text-rose-400" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Your Name <span className="text-emerald-400">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={100}
                      value={name}
                      onChange={e => setName(e.target.value)}
                      placeholder="e.g. John Miller"
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-950 border border-slate-800 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Email Address <span className="text-emerald-400">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      maxLength={254}
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      placeholder="e.g. jmiller@farms.com"
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-950 border border-slate-800 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Farm or Organization (Optional)
                    </label>
                    <input
                      type="text"
                      maxLength={150}
                      value={organization}
                      onChange={e => setOrganization(e.target.value)}
                      placeholder="e.g. Prairie Ridge Farms LLC"
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-950 border border-slate-800 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-product" className="block text-xs font-medium text-slate-300 mb-1.5">
                      Product / Scope
                    </label>
                    <select
                      id="contact-product"
                      value={app}
                      onChange={e => setApp(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-950 border border-slate-800 rounded-lg text-white focus:outline-none focus:border-emerald-500 transition-colors"
                    >
                      <option value="The Farm: General">The Farm (General)</option>
                      <option value="The Farm: Livestock">The Farm: Livestock</option>
                      <option value="The Farm: Grazing Rotations">The Farm: Grazing Rotations</option>
                      <option value="The Farm: Wool & Crop Harvests">The Farm: Dual Harvests (Crops & Wool)</option>
                      <option value="The Farm: Google Drive & Exports">The Farm: Google Drive & Exports</option>
                      <option value="The Farm: Subscription">The Farm: Subscription</option>
                      <option value="Feathers and Fluff">Feathers and Fluff</option>
                      <option value="New App Design Inquiry for QK Labs">New App Design Inquiry for QK Labs</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-category" className="block text-xs font-medium text-slate-300 mb-1.5">
                      Inquiry Category
                    </label>
                    <select
                      id="contact-category"
                      value={category}
                      onChange={e => setCategory(e.target.value as ContactCategory)}
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-950 border border-slate-800 rounded-lg text-white focus:outline-none focus:border-emerald-500 transition-colors"
                    >
                      <option value="feature_request">Feature Request / Enhancement Idea</option>
                      <option value="bug_report">Technical Bug Report / Glitch</option>
                      <option value="design_inquiry">New App Design Inquiry / Collaboration</option>
                      <option value="general_support">Operational & Account Support</option>
                      <option value="deletion_request">Account or data deletion request</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Operational Urgency
                    </label>
                    <select
                      value={urgency}
                      onChange={e => setUrgency(e.target.value as ContactUrgency)}
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-950 border border-slate-800 rounded-lg text-white focus:outline-none focus:border-emerald-500 transition-colors"
                    >
                      <option value="normal">Normal (Routine feedback)</option>
                      <option value="low">Low (General suggestion)</option>
                      <option value="high">High (Impacting daily work orders)</option>
                      <option value="critical">Critical (Blocking harvest / field task)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-xs font-medium text-slate-300">
                      Message & Technical Details <span className="text-emerald-400">*</span>
                    </label>
                    <span className="text-[11px] text-slate-500">Min 10 characters</span>
                  </div>
                  <textarea
                    required
                    minLength={10}
                    maxLength={5000}
                    rows={4}
                    value={message}
                    onChange={e => setMessage(e.target.value)}
                    placeholder="Describe your suggestion, steps to reproduce any issue, or specifics of what you need from the development team..."
                    className="w-full px-3.5 py-2.5 text-sm bg-slate-950 border border-slate-800 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-colors"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold text-slate-950 bg-gradient-to-r from-emerald-400 to-cyan-400 hover:from-emerald-300 hover:to-cyan-300 rounded-lg transition-all shadow-md shadow-emerald-500/10 cursor-pointer disabled:opacity-50"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{submitting ? 'Transmitting to Dev...' : 'Send Message to Dev Team'}</span>
                  </button>

                  <a
                    href={getMailtoLink()}
                    className="text-xs text-slate-400 hover:text-emerald-400 transition-colors inline-flex items-center gap-1"
                  >
                    <span>Prefer direct email?</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </form>
            )}
          </div>

          {/* Side Info Cards (col 5) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Direct Contact Card */}
            <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-4">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Terminal className="w-4 h-4 text-emerald-400" />
                <span>Direct Engineering Channels</span>
              </h3>

              <div className="space-y-3 text-xs font-mono">
                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800">
                  <div className="text-slate-500 text-[10px] uppercase">Official QK Labs Inbox</div>
                  <a
                    href="mailto:qklabs@qklabs.us"
                    className="text-emerald-400 hover:underline font-bold text-base block mt-1"
                  >
                    qklabs@qklabs.us
                  </a>
                  <p className="text-slate-300 text-xs mt-2 leading-relaxed">
                    Direct channel for core development, technical bug reports, farm onboarding, feature requests, and data sovereignty inquiries.
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800 text-xs text-slate-400 flex items-center gap-2">
                <Clock className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Response SLA: Within 24 business hours (urgent field alerts expedited).</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
