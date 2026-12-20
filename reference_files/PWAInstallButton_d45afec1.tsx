import React, { useState } from 'react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { Monitor, Smartphone, Download, X, Share, PlusSquare, CheckCircle2, Tablet } from 'lucide-react';

interface PWAInstallButtonProps {
  onOpenModal?: () => void;
  label?: string;
  variant?: 'compact' | 'full';
}

const GOOGLE_PLAY_URL = 'https://play.google.com/store/apps/details?id=com.qkfarm.management';

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ 
  onOpenModal,
  label = 'Install PC / Mobile',
  variant = 'compact'
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  const handleClick = () => {
    // Check if on Android or mobile browser
    const isAndroid = typeof navigator !== 'undefined' && /android/i.test(navigator.userAgent);
    if (isAndroid) {
      window.open(GOOGLE_PLAY_URL, '_blank', 'noopener,noreferrer');
      return;
    }

    if (isIOS) {
      setShowIOSGuide(true);
      return;
    }

    // On PC / Desktop: open modal to choose Google Play or 1-Click Desktop PWA install
    if (onOpenModal) {
      onOpenModal();
    } else if (isInstallable) {
      install();
    } else {
      window.open(GOOGLE_PLAY_URL, '_blank', 'noopener,noreferrer');
    }
  };

  // If already installed in standalone mode, show subtle badge
  if (isInstalled) {
    return (
      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-bold text-emerald-400 bg-emerald-950/60 rounded-full border border-emerald-500/40">
        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
        <span>Installed (Standalone)</span>
      </div>
    );
  }

  return (
    <>
      <button
        onClick={handleClick}
        title="Download on Google Play Store or Install Standalone on PC / Mac"
        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-black text-white bg-gradient-to-r from-[#0d1117] to-[#151b23] hover:from-[#151b23] hover:to-[#1c2430] rounded-lg shadow-sm transition-all border border-emerald-500/50 hover:border-cyan-400 hover:shadow-[0_0_12px_rgba(34,197,94,0.25)] active:scale-95 shrink-0 group"
      >
        {/* Google Play / Hex neon accent dot */}
        <span className="w-2 h-2 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 animate-pulse shrink-0" />
        <Smartphone className="w-3.5 h-3.5 text-emerald-400 group-hover:text-cyan-300 transition-colors" />
        <span className="bg-gradient-to-r from-emerald-300 via-teal-200 to-cyan-300 bg-clip-text text-transparent font-extrabold">
          {label}
        </span>
      </button>

      {/* iOS Safari Guide Modal */}
      {showIOSGuide && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-xs p-4">
          <div className="w-full max-w-sm rounded-2xl bg-[#0d0f12] p-6 shadow-2xl border border-emerald-500/30 text-white space-y-4 animate-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between border-b border-stone-800 pb-3">
              <div className="flex items-center gap-2 font-bold text-emerald-400 text-base">
                <Tablet className="w-5 h-5 text-emerald-400" />
                <span>Install on iPad / iPhone</span>
              </div>
              <button
                onClick={() => setShowIOSGuide(false)}
                className="p-1 text-stone-400 hover:text-white rounded-md"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs text-stone-300">
              <div className="flex items-start gap-3 p-3 bg-stone-900/90 rounded-xl border border-stone-800">
                <div className="p-2 bg-emerald-500/20 text-emerald-400 rounded-lg shrink-0 border border-emerald-500/30">
                  <Share className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-bold text-white">Step 1:</span> Tap the <strong>Share</strong> button in Safari toolbar at top or bottom.
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-stone-900/90 rounded-xl border border-stone-800">
                <div className="p-2 bg-emerald-500/20 text-emerald-400 rounded-lg shrink-0 border border-emerald-500/30">
                  <PlusSquare className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-bold text-white">Step 2:</span> Scroll down and select <strong>Add to Home Screen</strong>.
                </div>
              </div>

              <div className="p-3 bg-emerald-950/40 rounded-xl border border-emerald-500/30 text-[11px] text-emerald-300">
                For Android phones and tablets, the official app is available directly on <strong>Google Play Store</strong>.
              </div>
            </div>

            <div className="flex gap-2">
              <a
                href={GOOGLE_PLAY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2.5 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-stone-950 font-black rounded-xl text-xs text-center transition-all shadow-sm"
              >
                Open Google Play
              </a>
              <button
                onClick={() => setShowIOSGuide(false)}
                className="py-2.5 px-4 bg-stone-800 hover:bg-stone-700 text-stone-200 font-bold rounded-xl text-xs transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
