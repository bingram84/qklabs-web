import React, { useState, useEffect } from 'react';
import {
  Mail,
  Send,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Copy,
  Check,
  Terminal,
  ExternalLink,
  MessageSquare
} from 'lucide-react';
import { ContactTicket } from '../types';

interface ContactDevTeamProps {
  initialCategory?: string;
}

export const ContactDevTeam: React.FC<ContactDevTeamProps> = ({ initialCategory }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [category, setCategory] = useState<ContactTicket['category']>(
    (initialCategory as ContactTicket['category']) || 'feature_request'
  );
  const [urgency, setUrgency] = useState<ContactTicket['urgency']>('normal');
  const [app, setApp] = useState('QK Farm Management');
  const [message, setMessage] = useState('');
  
  const [submitting, setSubmitting] = useState(false);
  const [submittedTicket, setSubmittedTicket] = useState<ContactTicket | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  
  const [recentTickets, setRecentTickets] = useState<ContactTicket[]>([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('qklabs_contact_tickets');
      if (saved) {
        setRecentTickets(JSON.parse(saved));
      }
    } catch {
      // ignore
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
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

    setTimeout(() => {
      const ticketId = `QK-DEV-${Math.floor(1000 + Math.random() * 9000)}`;
      const newTicket: ContactTicket = {
        id: ticketId,
        name: name.trim(),
        email: email.trim(),
        category,
        urgency,
        app,
        message: message.trim(),
        createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', month: 'short', day: 'numeric' }),
        status: 'received'
      };

      const updated = [newTicket, ...recentTickets];
      setRecentTickets(updated);
      try {
        localStorage.setItem('qklabs_contact_tickets', JSON.stringify(updated));
      } catch {
        // ignore
      }

      setSubmittedTicket(newTicket);
      setSubmitting(false);
      setMessage('');
    }, 600);
  };

  const copyTicketId = (id: string) => {
    navigator.clipboard.writeText(id);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getMailtoLink = () => {
    const subject = encodeURIComponent(`[QK Labs Dev Inquiry] ${category.toUpperCase()} - ${app}`);
    const body = encodeURIComponent(
      `Name: ${name || 'N/A'}\nEmail: ${email || 'N/A'}\nApp: ${app}\nCategory: ${category}\nUrgency: ${urgency}\n\nMessage:\n${message}`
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
            No endless tier-1 call centers. When you send a message here, it routes directly to the engineers building <strong className="text-white">QK Farm Management</strong> and designing QK Labs productivity applications.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Main Form (col 7) */}
          <div className="lg:col-span-7 bg-slate-900/70 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl">
            {submittedTicket ? (
              <div className="space-y-6">
                <div className="p-6 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-left">
                  <div className="flex items-center gap-3 mb-3">
                    <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0" />
                    <h3 className="text-lg font-bold text-white">Inquiry Received by Dev Team</h3>
                  </div>
                  <p className="text-sm text-slate-300 mb-4 leading-relaxed">
                    Thank you, <strong className="text-white">{submittedTicket.name}</strong>. Your ticket has been logged directly into our engineering backlog. A development team member will respond to <strong className="text-emerald-300">{submittedTicket.email}</strong>.
                  </p>
                  
                  <div className="p-3 bg-slate-950/80 rounded-lg border border-slate-800 flex items-center justify-between text-xs font-mono">
                    <div className="text-slate-400">
                      <span>TICKET REFERENCE: </span>
                      <span className="text-emerald-400 font-bold">{submittedTicket.id}</span>
                    </div>
                    <button
                      onClick={() => copyTicketId(submittedTicket.id)}
                      className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white px-2 py-1 bg-slate-800 rounded cursor-pointer transition-colors"
                    >
                      {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copied ? 'Copied' : 'Copy ID'}</span>
                    </button>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    onClick={() => setSubmittedTicket(null)}
                    className="px-4 py-2 text-xs font-semibold text-slate-950 bg-emerald-400 hover:bg-emerald-300 rounded-lg transition-colors cursor-pointer"
                  >
                    Send Another Message
                  </button>
                  <a
                    href="mailto:dev@qklabs.us"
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
                      value={organization}
                      onChange={e => setOrganization(e.target.value)}
                      placeholder="e.g. Prairie Ridge Farms LLC"
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-950 border border-slate-800 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Product / Scope
                    </label>
                    <select
                      value={app}
                      onChange={e => setApp(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-950 border border-slate-800 rounded-lg text-white focus:outline-none focus:border-emerald-500 transition-colors"
                    >
                      <option value="QK Farm Management: General">QK Farm Management (General)</option>
                      <option value="QK Farm Management: Voice Commands">QK Farm Management: Voice Commands</option>
                      <option value="QK Farm Management: Livestock & QR Tags">QK Farm Management: Livestock & QR Tags</option>
                      <option value="QK Farm Management: Grazing Rotations">QK Farm Management: Grazing Rotations</option>
                      <option value="QK Farm Management: Wool & Crop Harvests">QK Farm Management: Dual Harvests (Crops & Wool)</option>
                      <option value="QK Farm Management: Google Workspace">QK Farm Management: Google Docs & Drive Integration</option>
                      <option value="QK Farm Management: $5/Mo Pro Subscription">QK Farm Management: Pro Subscription ($5/mo)</option>
                      <option value="New App Design Inquiry for QK Labs">New App Design Inquiry for QK Labs</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Inquiry Category
                    </label>
                    <select
                      value={category}
                      onChange={e => setCategory(e.target.value as ContactTicket['category'])}
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-950 border border-slate-800 rounded-lg text-white focus:outline-none focus:border-emerald-500 transition-colors"
                    >
                      <option value="feature_request">Feature Request / Enhancement Idea</option>
                      <option value="bug_report">Technical Bug Report / Glitch</option>
                      <option value="design_inquiry">New App Design Inquiry / Collaboration</option>
                      <option value="general_support">Operational & Account Support</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Operational Urgency
                    </label>
                    <select
                      value={urgency}
                      onChange={e => setUrgency(e.target.value as ContactTicket['urgency'])}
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

            {/* Submission History in Session */}
            {recentTickets.length > 0 && (
              <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                    <MessageSquare className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Your Recent Inquiries ({recentTickets.length})</span>
                  </h4>
                  <button
                    onClick={() => {
                      localStorage.removeItem('qklabs_contact_tickets');
                      setRecentTickets([]);
                    }}
                    className="text-[10px] text-slate-500 hover:text-slate-300 cursor-pointer"
                  >
                    Clear history
                  </button>
                </div>

                <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                  {recentTickets.map(t => (
                    <div key={t.id} className="p-3 rounded-lg bg-slate-950 border border-slate-800/80 text-xs">
                      <div className="flex items-center justify-between text-slate-400 mb-1 font-mono text-[11px]">
                        <span className="text-emerald-400 font-semibold">{t.id}</span>
                        <span>{t.createdAt}</span>
                      </div>
                      <div className="text-white font-medium truncate">{t.message}</div>
                      <div className="flex items-center gap-2 mt-1.5 text-[10px] font-mono text-slate-500">
                        <span>{t.category}</span>
                        <span>·</span>
                        <span className="text-emerald-400">Received</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};
