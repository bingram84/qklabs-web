import React, { useState } from 'react';
import QRCode from 'qrcode';
import { 
  Download, 
  Smartphone, 
  Apple, 
  Package, 
  CheckCircle2, 
  Copy, 
  ExternalLink, 
  Sparkles, 
  ShieldCheck, 
  FileCode, 
  Layers, 
  HelpCircle,
  X,
  FileText,
  Terminal,
  Check,
  QrCode,
  Globe,
  Key,
  ShieldAlert,
  Server,
  Link as LinkIcon
} from 'lucide-react';

import { FarmBadgeIcon } from './FarmBadgeIcon';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { Monitor, Tablet } from 'lucide-react';

interface AppStorePublishModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GOOGLE_PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.qkfarm.management';

export const AppStorePublishModal: React.FC<AppStorePublishModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'playstore' | 'pc-tablet' | 'domain' | 'apk' | 'quick' | 'capacitor' | 'metadata' | 'pwa'>('playstore');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [qrCodeDataUrl, setQrCodeDataUrl] = useState<string>('');
  const { isInstallable, install } = usePWAInstall();

  const shareUrl = typeof window !== 'undefined' && window.location.origin 
    ? window.location.origin 
    : 'https://ais-pre-bl26wzxmyaojdyzx4ep325-503974056725.us-west1.run.app';

  React.useEffect(() => {
    if (isOpen) {
      // Generate QR code directly to Google Play Store listing
      QRCode.toDataURL(GOOGLE_PLAY_STORE_URL, {
        width: 220,
        margin: 2,
        color: {
          dark: '#090a0d',
          light: '#ffffff'
        }
      })
      .then(url => setQrCodeDataUrl(url))
      .catch(err => console.error('Failed to generate QR code:', err));
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleDownloadPCLauncher = () => {
    const pcGuide = `# Farm Management Platform - PC & Tablet Desktop App Installer

## 1. Quick Install via Browser (Recommended)
This application is fully PWA-certified for Windows, macOS, Linux, iPadOS, and Android Tablets.

### Windows (Chrome / Edge):
1. Open URL: ${window.location.origin}
2. Click the 'Install' icon in your browser address bar (top right) or the 'Install PC App' button in the header.
3. The app will launch in its own standalone desktop window with a taskbar icon!

### macOS (Safari / Chrome / Edge):
1. Open URL in Chrome/Edge or Safari.
2. Select 'File > Add to Dock' or click 'Install App' in browser settings.
3. Launch directly from your Mac Launchpad or Dock!

### iPad / Android Tablet:
1. iPad (Safari): Tap the Share button -> 'Add to Home Screen'.
2. Android Tablet (Chrome): Tap the 3-dots menu -> 'Install App'.

## 2. Desktop Shortcut (.bat / .sh)
You can launch in App Mode using Chrome:
\`chrome.exe --app=${window.location.origin}\`
`;

    const blob = new Blob([pcGuide], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Farm-Management-PC-Tablet-Setup.md';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDownloadCapacitorConfig = () => {
    const config = {
      appId: "com.qkfarm.management",
      appName: "QK Farm Management",
      webDir: "dist",
      bundledWebRuntime: false,
      server: {
        androidScheme: "https"
      },
      plugins: {
        SplashScreen: {
          launchShowDuration: 2000,
          backgroundColor: "#4c1d95",
          showSpinner: false
        },
        StatusBar: {
          style: "DARK",
          backgroundColor: "#4c1d95"
        }
      }
    };
    const blob = new Blob([JSON.stringify(config, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'capacitor.config.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDownloadAppBundleInfo = () => {
    const readmeContent = `# QK Farm Management - App Store Publishing Package

## Package Identifiers
- App Name: QK Farm Management
- Bundle ID: com.qkfarm.management
- Version: 1.0.0
- Theme Colors: Primary Purple (#4c1d95), Accent Yellow (#eab308)

## 1. Google Play Store Publishing (Android)
Option A: PWABuilder (Easiest - No Android Studio Required)
1. Visit https://www.pwabuilder.com
2. Enter your deployed app URL: ${window.location.origin}
3. Click "Package for Android" (.aab file for Play Store)
4. Upload the generated .aab to Google Play Console.

Option B: Capacitor Native Build
1. Run in terminal:
   npm install
   npm run build
   npx cap add android
   npx cap open android
2. In Android Studio, select "Build > Generate Signed Bundle / APK"
3. Upload to Google Play Console (https://play.google.com/console)

## 2. Apple App Store Publishing (iOS)
1. Run in terminal:
   npm install
   npm run build
   npx cap add ios
   npx cap open ios
2. In Xcode, configure your Apple Developer Signing Team.
3. Select "Product > Archive" and click "Distribute App" to App Store Connect.

## Store Listing Info
- Category: Business / Productivity / Agriculture
- Content Rating: Everyone (4+)
- Keywords: farm management, livestock tracker, cattle, harvest log, grazing rotation, veterinary, herd manager
`;

    const blob = new Blob([readmeContent], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'QK-Farm-AppStore-Publishing-Guide.md';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6">
      <div className="bg-[#0e1117] border border-stone-800 rounded-2xl shadow-2xl max-w-4xl w-full max-h-[92vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Modal Header */}
        <div className="bg-[#090b0e] p-5 sm:p-6 text-white relative flex-shrink-0 border-b border-stone-800">
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 text-stone-400 hover:text-white bg-stone-900/80 hover:bg-stone-800 rounded-full p-2 transition-colors border border-stone-800"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3 mb-2">
            <FarmBadgeIcon size="md" />
            <span className="px-3 py-1 bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-bold rounded-full uppercase tracking-wider flex items-center gap-1.5 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" /> QK Labs Official
            </span>
            <span className="text-xs text-stone-400 font-mono">Google Play Store · Android</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight bg-gradient-to-r from-white via-stone-100 to-emerald-200 bg-clip-text text-transparent">
            Google Play Store & Custom Domain
          </h2>
          <p className="text-stone-300 text-sm mt-1 max-w-2xl leading-relaxed">
            Download the official app on Google Play Store for Android, or connect your custom domain (qklabs.us) with automated SSL and cloud synchronization.
          </p>

          {/* Navigation Tabs */}
          <div className="flex gap-2 mt-5 border-b border-stone-800 pb-0 overflow-x-auto no-scrollbar">
            <button
              onClick={() => setActiveTab('playstore')}
              className={`px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-t-lg transition-colors flex items-center gap-2 whitespace-nowrap ${
                activeTab === 'playstore'
                  ? 'bg-gradient-to-r from-emerald-500 to-cyan-500 text-stone-950 shadow-md font-extrabold'
                  : 'text-stone-400 hover:text-white hover:bg-stone-850'
              }`}
            >
              <Smartphone className="w-4 h-4" /> Google Play Store
            </button>

            <button
              onClick={() => setActiveTab('domain')}
              className={`px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-t-lg transition-colors flex items-center gap-2 whitespace-nowrap ${
                activeTab === 'domain'
                  ? 'bg-gradient-to-r from-emerald-500 to-cyan-500 text-stone-950 shadow-md font-extrabold'
                  : 'text-stone-400 hover:text-white hover:bg-stone-850'
              }`}
            >
              <Globe className="w-4 h-4 text-emerald-400" /> Custom Domain (qklabs.us)
            </button>

            <button
              onClick={() => setActiveTab('capacitor')}
              className={`px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-t-lg transition-colors flex items-center gap-2 whitespace-nowrap ${
                activeTab === 'capacitor'
                  ? 'bg-gradient-to-r from-emerald-500 to-cyan-500 text-stone-950 shadow-md font-extrabold'
                  : 'text-stone-400 hover:text-white hover:bg-stone-850'
              }`}
            >
              <Terminal className="w-4 h-4" /> Native Build (.aab / Xcode)
            </button>

            <button
              onClick={() => setActiveTab('metadata')}
              className={`px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-t-lg transition-colors flex items-center gap-2 whitespace-nowrap ${
                activeTab === 'metadata'
                  ? 'bg-gradient-to-r from-emerald-500 to-cyan-500 text-stone-950 shadow-md font-extrabold'
                  : 'text-stone-400 hover:text-white hover:bg-stone-850'
              }`}
            >
              <FileText className="w-4 h-4" /> Store Listing Assets
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-6 flex-1 text-stone-800 dark:text-stone-100 bg-stone-50/50 dark:bg-stone-900">
          
          {/* TAB: DOMAIN SETUP FOR qklabs.us */}
          {activeTab === 'domain' && (
            <div className="space-y-6">
              {/* Domain Banner */}
              <div className="bg-gradient-to-r from-purple-950 via-purple-900 to-indigo-950 text-white p-5 rounded-2xl shadow-md border border-purple-800 flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-emerald-400 text-purple-950 text-xs font-black rounded-full uppercase tracking-wider">
                    <Globe className="w-3.5 h-3.5" /> Domain: qklabs.us
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-amber-300">
                    Connect Your Custom Domain (qklabs.us)
                  </h3>
                  <p className="text-xs sm:text-sm text-purple-200 max-w-xl leading-relaxed">
                    Follow the 3 checklist items below to map <strong>qklabs.us</strong> to your cloud hosting, whitelist it for Google Firebase Authentication, and activate Play Store deep links.
                  </p>
                </div>

                <div className="flex flex-col gap-2 shrink-0 w-full sm:w-auto">
                  <a
                    href="https://qklabs.us"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2.5 bg-yellow-400 hover:bg-yellow-300 text-purple-950 font-bold rounded-xl text-xs flex items-center justify-center gap-2 shadow-sm transition-transform active:scale-95"
                  >
                    <span>Visit https://qklabs.us</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href="/privacy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-purple-900 hover:bg-purple-800 text-purple-200 hover:text-white rounded-xl text-xs flex items-center justify-center gap-1.5 border border-purple-700/60 transition-colors"
                  >
                    <span>View Live Privacy Policy</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              {/* 3 Major Steps */}
              <div className="grid md:grid-cols-3 gap-4">
                
                {/* Step 1: DNS Records at Registrar */}
                <div className="bg-white dark:bg-stone-800 border-2 border-purple-300 dark:border-purple-700 rounded-2xl p-5 space-y-4 shadow-sm flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="w-8 h-8 rounded-xl bg-purple-100 dark:bg-purple-900/60 text-purple-900 dark:text-purple-300 font-bold flex items-center justify-center text-sm">
                        1
                      </span>
                      <span className="text-[10px] bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300 font-bold px-2 py-0.5 rounded-full uppercase">
                        DNS Registrar
                      </span>
                    </div>

                    <h4 className="font-bold text-stone-900 dark:text-stone-100 text-base">
                      Add DNS Records
                    </h4>
                    <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
                      Log into where you purchased <strong>qklabs.us</strong> (e.g., Namecheap, GoDaddy, Squarespace/Google Domains, or Cloudflare) and add these records:
                    </p>

                    <div className="bg-stone-50 dark:bg-stone-900/60 p-3 rounded-xl border border-stone-200 dark:border-stone-700 font-mono text-[11px] space-y-2 text-stone-800 dark:text-stone-200">
                      <div className="border-b border-stone-200 dark:border-stone-700 pb-1 font-sans font-bold text-stone-500 text-[10px]">
                        Cloud Run Custom Domain / CNAME
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <strong className="text-purple-700 dark:text-purple-400">CNAME</strong> host <code className="bg-stone-200 dark:bg-stone-800 px-1 rounded">www</code>
                        </div>
                        <span className="text-[10px] text-stone-500">ghs.googlehosted.com</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <strong className="text-purple-700 dark:text-purple-400">A Record</strong> host <code className="bg-stone-200 dark:bg-stone-800 px-1 rounded">@</code>
                        </div>
                        <span className="text-[10px] text-stone-500">IP from Cloud Run</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      onClick={() => handleCopy('qklabs.us', 'domain-copy')}
                      className="w-full bg-stone-100 dark:bg-stone-700 hover:bg-stone-200 dark:hover:bg-stone-600 text-stone-800 dark:text-stone-100 font-semibold py-2 px-3 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors"
                    >
                      {copiedKey === 'domain-copy' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-stone-500" />}
                      <span>{copiedKey === 'domain-copy' ? 'Copied qklabs.us' : 'Copy Domain (qklabs.us)'}</span>
                    </button>
                  </div>
                </div>

                {/* Step 2: Firebase Auth Authorized Domains (Crucial Gotcha!) */}
                <div className="bg-white dark:bg-stone-800 border-2 border-amber-300 dark:border-amber-700/60 rounded-2xl p-5 space-y-4 shadow-sm flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="w-8 h-8 rounded-xl bg-amber-100 dark:bg-amber-900/60 text-amber-900 dark:text-amber-300 font-bold flex items-center justify-center text-sm">
                        2
                      </span>
                      <span className="text-[10px] bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 font-bold px-2 py-0.5 rounded-full uppercase">
                        CRITICAL STEP
                      </span>
                    </div>

                    <h4 className="font-bold text-stone-900 dark:text-stone-100 text-base">
                      Authorize Domain in Firebase
                    </h4>
                    <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
                      Google Sign-In will show <code className="text-red-500 font-mono text-[10px]">auth/unauthorized-domain</code> unless you whitelist <code className="font-mono text-purple-700 dark:text-purple-300">qklabs.us</code>:
                    </p>

                    <div className="bg-amber-50 dark:bg-amber-950/30 p-2.5 rounded-xl border border-amber-200 dark:border-amber-900/50 text-[11px] text-amber-900 dark:text-amber-200 space-y-1">
                      <ol className="list-decimal pl-4 space-y-1 text-[11px]">
                        <li>Open <strong>Firebase Console</strong></li>
                        <li>Click <strong>Authentication &gt; Settings</strong></li>
                        <li>Click <strong>Authorized Domains</strong></li>
                        <li>Add <strong>qklabs.us</strong> and <strong>www.qklabs.us</strong></li>
                      </ol>
                    </div>
                  </div>

                  <div className="pt-2">
                    <a
                      href="https://console.firebase.google.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full bg-amber-400 hover:bg-amber-300 text-purple-950 font-bold py-2.5 px-3 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors shadow-xs"
                    >
                      <span>Open Firebase Console</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                {/* Step 3: Google Play Digital Asset Links & Privacy Policy */}
                <div className="bg-white dark:bg-stone-800 border-2 border-emerald-300 dark:border-emerald-700/60 rounded-2xl p-5 space-y-4 shadow-sm flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="w-8 h-8 rounded-xl bg-emerald-100 dark:bg-emerald-900/60 text-emerald-900 dark:text-emerald-300 font-bold flex items-center justify-center text-sm">
                        3
                      </span>
                      <span className="text-[10px] bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 font-bold px-2 py-0.5 rounded-full uppercase">
                        Pre-Configured
                      </span>
                    </div>

                    <h4 className="font-bold text-stone-900 dark:text-stone-100 text-base">
                      AssetLinks & Privacy URL
                    </h4>
                    <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
                      Google Play Console requires a working Privacy Policy URL on your domain and a digital asset links verification file:
                    </p>

                    <div className="bg-emerald-50 dark:bg-emerald-950/30 p-2.5 rounded-xl border border-emerald-200 dark:border-emerald-900/50 text-[11px] text-emerald-900 dark:text-emerald-200 space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="font-bold">Privacy Policy:</span>
                        <a href="/privacy" target="_blank" className="text-purple-700 dark:text-purple-300 underline font-mono text-[10px]">
                          qklabs.us/privacy
                        </a>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="font-bold">AssetLinks:</span>
                        <a href="/.well-known/assetlinks.json" target="_blank" className="text-purple-700 dark:text-purple-300 underline font-mono text-[10px]">
                          /.well-known/assetlinks.json
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      onClick={() => handleCopy('https://qklabs.us/privacy', 'privacy-copy')}
                      className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 px-3 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors shadow-xs"
                    >
                      {copiedKey === 'privacy-copy' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedKey === 'privacy-copy' ? 'Privacy URL Copied!' : 'Copy Play Store Privacy URL'}</span>
                    </button>
                  </div>
                </div>

              </div>

              {/* Cloud Run Custom Domain Walkthrough Box */}
              <div className="bg-stone-900 text-stone-100 rounded-2xl p-5 space-y-3 font-mono text-xs border border-stone-800 shadow-md">
                <div className="flex items-center justify-between border-b border-stone-800 pb-2">
                  <span className="flex items-center gap-2 text-amber-400 font-bold text-sm">
                    <Server className="w-4 h-4" /> How to Map Custom Domain in Google Cloud Run
                  </span>
                  <span className="text-[10px] bg-purple-900/80 text-purple-200 px-2 py-0.5 rounded font-sans">
                    Auto-Renews Free SSL Certificate
                  </span>
                </div>

                <div className="space-y-3 pt-1 text-stone-300 font-sans">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-purple-800 text-yellow-300 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                      1
                    </div>
                    <div>
                      <strong className="text-white">Open Cloud Run:</strong> In Google Cloud Console, navigate to <strong>Cloud Run</strong> &gt; click <strong>Manage Custom Domains</strong> (at the top bar).
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-purple-800 text-yellow-300 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                      2
                    </div>
                    <div>
                      <strong className="text-white">Add Mapping:</strong> Click <strong>Add Mapping</strong>, select your Cloud Run service, and type <code className="text-amber-400">qklabs.us</code>. (Also add <code className="text-amber-400">www.qklabs.us</code>).
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-purple-800 text-yellow-300 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                      3
                    </div>
                    <div>
                      <strong className="text-white">Copy DNS Records:</strong> Cloud Run displays the specific DNS A and CNAME records to paste into your registrar (GoDaddy / Namecheap / Google Domains). Once added, Google automatically provisions and manages an SSL certificate (HTTPS) for free!
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB: GOOGLE PLAY STORE PUBLISHING GUIDE */}
          {activeTab === 'playstore' && (
            <div className="space-y-6">
              
              {/* Play Store & Download Banner */}
              <div className="bg-gradient-to-r from-[#090b0e] via-[#10141c] to-[#161c28] text-white p-5 sm:p-6 rounded-2xl shadow-xl border border-stone-800 flex flex-col lg:flex-row items-center justify-between gap-6">
                <div className="space-y-3 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-black rounded-full uppercase tracking-wider">
                      <Smartphone className="w-3.5 h-3.5 text-emerald-400" /> Google Play Store Official
                    </span>
                    <span className="text-xs text-stone-400 font-mono">com.qkfarm.management</span>
                  </div>
                  
                  <h3 className="text-xl sm:text-2xl font-black bg-gradient-to-r from-white via-stone-100 to-emerald-300 bg-clip-text text-transparent">
                    Get QK Farm on Google Play Store
                  </h3>
                  
                  <p className="text-xs sm:text-sm text-stone-300 max-w-xl leading-relaxed">
                    Download directly to your Android device from the official Google Play store with automatic updates and cloud synchronization.
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    {/* Direct Google Play Store Button */}
                    <a
                      href={GOOGLE_PLAY_STORE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-3 bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-stone-950 font-black rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg transition-transform active:scale-95 group"
                    >
                      <Smartphone className="w-4 h-4 text-stone-950" />
                      <span>Download on Google Play Store</span>
                      <ExternalLink className="w-3.5 h-3.5 text-stone-950 group-hover:translate-x-0.5 transition-transform" />
                    </a>

                    <a
                      href="https://play.google.com/console"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-3 bg-[#131720] hover:bg-stone-800 text-stone-300 hover:text-white border border-stone-800 font-medium rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <span>Play Console</span>
                      <ExternalLink className="w-3.5 h-3.5 text-stone-400" />
                    </a>
                  </div>
                </div>

                {/* Scannable QR Code for Phone */}
                {qrCodeDataUrl && (
                  <div className="flex flex-col items-center bg-white p-3 rounded-2xl shadow-xl shrink-0 border border-emerald-500/30">
                    <img 
                      src={qrCodeDataUrl} 
                      alt="Google Play Store QR Code" 
                      className="w-32 h-32 rounded-lg"
                    />
                    <div className="text-[10px] font-black text-stone-900 mt-1 flex items-center gap-1">
                      <QrCode className="w-3 h-3 text-emerald-600" />
                      <span>Scan to Open Google Play</span>
                    </div>
                  </div>
                )}
              </div>

              {/* 4 Pillars of Google Play Launch */}
              <div className="grid md:grid-cols-2 gap-4">
                
                {/* Step 1: Play Console Account & App Creation */}
                <div className="bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-2xl p-5 space-y-3 shadow-sm">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-purple-100 dark:bg-purple-900/60 text-purple-900 dark:text-purple-300 font-bold flex items-center justify-center text-sm">
                      1
                    </div>
                    <div>
                      <h4 className="font-bold text-stone-900 dark:text-stone-100 text-sm">Create App in Play Console</h4>
                      <p className="text-xs text-stone-500">play.google.com/console</p>
                    </div>
                  </div>

                  <ul className="text-xs space-y-2 text-stone-600 dark:text-stone-300 pt-2 border-t border-stone-100 dark:border-stone-700">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>Register Google Play Developer account ($25 one-time registration fee).</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>Click <strong>Create App</strong>: Name: <code>QK Farm Management</code>, Default language: English (US), Type: App, Free.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>Complete App Content questionnaires (Target audience: 18+, Category: Business / Productivity).</span>
                    </li>
                  </ul>
                </div>

                {/* Step 2: Build Signed Android App Bundle (.aab) */}
                <div className="bg-white dark:bg-stone-800 border-2 border-emerald-500/50 rounded-2xl p-5 space-y-3 shadow-md">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-stone-950 font-black flex items-center justify-center text-sm shadow-sm">
                      2
                    </div>
                    <div>
                      <h4 className="font-extrabold text-stone-900 dark:text-stone-100 text-sm">Download .aab File for Play Console</h4>
                      <p className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold">Native Android Studio or PWABuilder</p>
                    </div>
                  </div>

                  <p className="text-xs text-stone-600 dark:text-stone-300 pt-1 leading-relaxed">
                    Google Play requires an <strong>.aab (Android App Bundle)</strong>. You have 2 direct methods:
                  </p>

                  {/* Method A: Android Studio Direct */}
                  <a
                    href="/qk-farm-android-project.zip"
                    download="qk-farm-android-project.zip"
                    className="w-full py-3 bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-stone-950 font-black rounded-xl text-xs flex items-center justify-center gap-2 shadow-md transition-transform active:scale-95 group"
                  >
                    <Download className="w-4 h-4 text-stone-950" />
                    <span>Download Android Studio Project (.zip)</span>
                  </a>

                  <div className="bg-stone-900 p-3 rounded-xl text-stone-300 text-[11px] space-y-1.5 border border-stone-800">
                    <div className="font-bold text-emerald-400 text-xs">To generate .aab from the downloaded .zip:</div>
                    <ol className="list-decimal list-inside space-y-1 text-stone-300">
                      <li>Unzip the file and open the folder in <strong>Android Studio</strong>.</li>
                      <li>In the top menu, click <strong>Build &gt; Generate Signed Bundle / APK</strong>.</li>
                      <li>Select <strong>Android App Bundle (.aab)</strong> and click <strong>Create Keystore</strong>.</li>
                      <li>Click <strong>Finish</strong> — your signed <code>app-release.aab</code> is ready for Play Console!</li>
                    </ol>
                  </div>

                  {/* Method B: PWABuilder info */}
                  <div className="pt-2 border-t border-stone-700/60">
                    <div className="text-[11px] text-stone-400 leading-relaxed mb-2">
                      <strong className="text-stone-200">Why PWABuilder showed "not found":</strong> Development preview URLs are protected by Google internal authentication. Once your domain <code>qklabs.us</code> is pointed to this server, PWABuilder can crawl it publicly:
                    </div>
                    <a
                      href={`https://www.pwabuilder.com/reportcard?site=https://qklabs.us`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2 bg-stone-950 hover:bg-stone-900 text-emerald-400 border border-emerald-500/40 font-bold rounded-xl text-xs flex items-center justify-center gap-2 transition-colors"
                    >
                      <span>Analyze via https://qklabs.us on PWABuilder</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                {/* Step 3: Required Store Listing Assets */}
                <div className="bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-2xl p-5 space-y-3 shadow-sm">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-emerald-100 dark:bg-emerald-900/60 text-emerald-900 dark:text-emerald-300 font-bold flex items-center justify-center text-sm">
                      3
                    </div>
                    <div>
                      <h4 className="font-bold text-stone-900 dark:text-stone-100 text-sm">Upload Listing Graphics</h4>
                      <p className="text-xs text-stone-500">Main store listing tab</p>
                    </div>
                  </div>

                  <ul className="text-xs space-y-2 text-stone-600 dark:text-stone-300 pt-2 border-t border-stone-100 dark:border-stone-700">
                    <li className="flex items-start justify-between">
                      <span><strong>App Icon:</strong> 512 x 512 px PNG</span>
                      <a href="/icon.svg" download="icon.svg" className="text-purple-600 dark:text-purple-400 font-semibold underline text-[11px]">Download Icon</a>
                    </li>
                    <li className="flex items-start justify-between">
                      <span><strong>Feature Graphic:</strong> 1024 x 500 px PNG</span>
                      <span className="text-stone-400 text-[11px]">Farm Banner</span>
                    </li>
                    <li className="flex items-start justify-between">
                      <span><strong>Screenshots:</strong> Phone & 7"/10" Tablet</span>
                      <span className="text-stone-400 text-[11px]">Min 2 screenshots</span>
                    </li>
                    <li className="flex items-start justify-between">
                      <span><strong>Privacy Policy URL:</strong></span>
                      <span className="font-mono text-purple-700 dark:text-purple-300 font-bold text-[11px]">https://qklabs.us/privacy</span>
                    </li>
                  </ul>
                </div>

                {/* Step 4: Closed Testing & Production Release */}
                <div className="bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-2xl p-5 space-y-3 shadow-sm">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-indigo-100 dark:bg-indigo-900/60 text-indigo-900 dark:text-indigo-300 font-bold flex items-center justify-center text-sm">
                      4
                    </div>
                    <div>
                      <h4 className="font-bold text-stone-900 dark:text-stone-100 text-sm">Testing Track & Launch</h4>
                      <p className="text-xs text-stone-500">Google Play policy compliance</p>
                    </div>
                  </div>

                  <ul className="text-xs space-y-2 text-stone-600 dark:text-stone-300 pt-2 border-t border-stone-100 dark:border-stone-700">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>Upload <code className="bg-stone-100 dark:bg-stone-700 px-1 rounded">app-release.aab</code> to <strong>Testing &gt; Closed testing</strong>.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>New personal Play Console accounts require 14 days of closed testing with 12 opted-in testers before production promotion.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>Once approved, click <strong>Promote to Production</strong> to make QK Farm live to farmers worldwide!</span>
                    </li>
                  </ul>
                </div>

              </div>

            </div>
          )}

          {/* TAB 0: PC & TABLET APP DOWNLOAD */}
          {activeTab === 'pc-tablet' && (
            <div className="space-y-6">
              
              {/* Banner */}
              <div className="bg-gradient-to-r from-purple-950 via-purple-900 to-indigo-950 text-white p-5 rounded-2xl shadow-md border border-purple-800 flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-yellow-400 text-purple-950 text-xs font-black rounded-full uppercase tracking-wider">
                    <Monitor className="w-3.5 h-3.5" /> Desktop & Tablet PWA Certified
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-amber-300">
                    Download & Install PC & Tablet App
                  </h3>
                  <p className="text-xs sm:text-sm text-purple-200 max-w-xl leading-relaxed">
                    Install as a standalone desktop app on <strong>Windows, Mac, Linux, iPad, or Android Tablets</strong>. Runs offline, launches in its own window, and includes desktop taskbar shortcuts!
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
                  {isInstallable ? (
                    <button
                      onClick={install}
                      className="px-5 py-3 bg-yellow-400 hover:bg-yellow-300 text-purple-950 font-black rounded-xl text-sm flex items-center gap-2 shadow-lg transition-transform active:scale-95"
                    >
                      <Download className="w-5 h-5 text-purple-950" />
                      <span>Install PC / Tablet App Now</span>
                    </button>
                  ) : (
                    <button
                      onClick={handleDownloadPCLauncher}
                      className="px-5 py-3 bg-yellow-400 hover:bg-yellow-300 text-purple-950 font-black rounded-xl text-sm flex items-center gap-2 shadow-lg transition-transform active:scale-95"
                    >
                      <Download className="w-5 h-5 text-purple-950" />
                      <span>Download PC Setup Guide</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Platform Cards Grid */}
              <div className="grid md:grid-cols-3 gap-4">
                
                {/* Card 1: Windows & Mac Desktop App */}
                <div className="bg-white dark:bg-stone-800 border-2 border-purple-300 dark:border-purple-700 rounded-2xl p-5 space-y-4 shadow-sm flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="w-8 h-8 rounded-xl bg-purple-100 dark:bg-purple-900/60 text-purple-900 dark:text-purple-300 font-bold flex items-center justify-center text-sm">
                        <Monitor className="w-4 h-4" />
                      </div>
                      <span className="text-[10px] bg-purple-100 text-purple-900 dark:bg-purple-950 dark:text-purple-300 font-bold px-2 py-0.5 rounded-full uppercase">
                        Windows / Mac / Linux
                      </span>
                    </div>

                    <h4 className="font-bold text-stone-900 dark:text-stone-100 text-base">
                      PC Desktop App
                    </h4>
                    <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
                      Runs in a clean standalone window without browser tabs. Includes Windows Start Menu & Mac Launchpad integration.
                    </p>

                    <div className="bg-stone-50 dark:bg-stone-900/60 p-2.5 rounded-xl border border-stone-200 dark:border-stone-700 space-y-1 text-[11px] text-stone-700 dark:text-stone-300">
                      <div className="font-bold text-stone-900 dark:text-stone-100">1-Click Install:</div>
                      <div>In Chrome or Edge, click the <strong>Install Icon</strong> in top right address bar or use button below.</div>
                    </div>
                  </div>

                  <div className="space-y-2 pt-2">
                    <button
                      onClick={install}
                      className="w-full bg-purple-900 hover:bg-purple-800 text-yellow-300 font-bold py-2.5 px-3 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors shadow-xs"
                    >
                      <Monitor className="w-3.5 h-3.5 text-yellow-400" />
                      <span>Install Windows / Mac Desktop App</span>
                    </button>
                  </div>
                </div>

                {/* Card 2: iPad & iPadOS Tablet */}
                <div className="bg-white dark:bg-stone-800 border-2 border-amber-300 dark:border-amber-700/60 rounded-2xl p-5 space-y-4 shadow-sm flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="w-8 h-8 rounded-xl bg-amber-100 dark:bg-amber-900/60 text-amber-900 dark:text-amber-300 font-bold flex items-center justify-center text-sm">
                        <Tablet className="w-4 h-4" />
                      </div>
                      <span className="text-[10px] bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-300 font-bold px-2 py-0.5 rounded-full uppercase">
                        iPadOS / iPad
                      </span>
                    </div>

                    <h4 className="font-bold text-stone-900 dark:text-stone-100 text-base">
                      Apple iPad Tablet App
                    </h4>
                    <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
                      Optimized for widescreen iPad display in split-view landscape. Fast touch controls for pasture and herd logs in the barn.
                    </p>

                    <div className="bg-amber-50 dark:bg-amber-950/30 p-2.5 rounded-xl border border-amber-200 dark:border-amber-900/50 text-[11px] text-amber-900 dark:text-amber-200 space-y-1">
                      <div className="font-bold">iPad Safari Steps:</div>
                      <div>1. Open in Safari on iPad<br/>2. Tap Share Icon -&gt; <strong>Add to Home Screen</strong></div>
                    </div>
                  </div>

                  <div className="space-y-2 pt-2">
                    <button
                      onClick={handleDownloadPCLauncher}
                      className="w-full bg-amber-400 hover:bg-amber-300 text-purple-950 font-bold py-2.5 px-3 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors shadow-xs"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>iPad Setup Guide (.md)</span>
                    </button>
                  </div>
                </div>

                {/* Card 3: Android Tablet */}
                <div className="bg-white dark:bg-stone-800 border-2 border-emerald-300 dark:border-emerald-700/60 rounded-2xl p-5 space-y-4 shadow-sm flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="w-8 h-8 rounded-xl bg-emerald-100 dark:bg-emerald-900/60 text-emerald-900 dark:text-emerald-300 font-bold flex items-center justify-center text-sm">
                        <Tablet className="w-4 h-4" />
                      </div>
                      <span className="text-[10px] bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-300 font-bold px-2 py-0.5 rounded-full uppercase">
                        Android Tablet
                      </span>
                    </div>

                    <h4 className="font-bold text-stone-900 dark:text-stone-100 text-base">
                      Android Tablet App
                    </h4>
                    <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
                      Installs directly via Chrome on Android tablets or via APK package file with offline synchronization.
                    </p>

                    <div className="bg-emerald-50 dark:bg-emerald-950/30 p-2.5 rounded-xl border border-emerald-200 dark:border-emerald-900/50 text-[11px] text-emerald-900 dark:text-emerald-200 space-y-1">
                      <div className="font-bold">Android Tablet Steps:</div>
                      <div>In Chrome menu (3 dots) -&gt; select <strong>Install App</strong> or download APK.</div>
                    </div>
                  </div>

                  <div className="space-y-2 pt-2">
                    <button
                      onClick={() => setActiveTab('apk')}
                      className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 px-3 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors shadow-xs"
                    >
                      <Smartphone className="w-3.5 h-3.5" />
                      <span>Download Android APK / Tablet</span>
                    </button>
                  </div>
                </div>

              </div>

            </div>
          )}

          {/* TAB 1: DOWNLOAD APK & TEST ON PHONE */}
          {activeTab === 'apk' && (
            <div className="space-y-6">
              
              {/* Top Banner: 3 Testing Options */}
              <div className="bg-gradient-to-r from-purple-950 via-purple-900 to-indigo-950 text-white p-5 rounded-2xl shadow-md border border-purple-800 flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-yellow-400 text-purple-950 text-xs font-black rounded-full uppercase tracking-wider">
                    <Sparkles className="w-3.5 h-3.5" /> Ready For Your Phone
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-amber-300">
                    Test QK Farm on Your Android Phone
                  </h3>
                  <p className="text-xs sm:text-sm text-purple-200 max-w-xl leading-relaxed">
                    You can test this app on your phone right now using any of the 3 methods below: instant QR scan installation, direct APK build with the pre-configured Android project, or online APK packaging.
                  </p>
                </div>

                {/* QR Code Card */}
                {qrCodeDataUrl && (
                  <div className="bg-white p-3 rounded-2xl shadow-xl border-2 border-yellow-400 shrink-0 flex flex-col items-center text-center">
                    <img 
                      src={qrCodeDataUrl} 
                      alt="Scan to open on phone" 
                      className="w-36 h-36 rounded-lg object-contain"
                    />
                    <span className="text-[11px] font-bold text-purple-950 mt-1.5 flex items-center gap-1">
                      <QrCode className="w-3 h-3 text-purple-900" /> Scan with Phone Camera
                    </span>
                    <span className="text-[10px] text-stone-500">Instant test in 5 seconds</span>
                  </div>
                )}
              </div>

              {/* 3 Action Pillars */}
              <div className="grid md:grid-cols-3 gap-4">
                
                {/* Method 1: Instant PWA WebAPK on Phone (Fastest) */}
                <div className="bg-white dark:bg-stone-800 border-2 border-purple-300 dark:border-purple-700 rounded-2xl p-5 space-y-4 shadow-sm flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="w-8 h-8 rounded-xl bg-purple-100 dark:bg-purple-900/60 text-purple-900 dark:text-purple-300 font-bold flex items-center justify-center text-sm">
                        1
                      </span>
                      <span className="text-[10px] bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 font-bold px-2 py-0.5 rounded-full uppercase">
                        Fastest • No PC
                      </span>
                    </div>

                    <h4 className="font-bold text-stone-900 dark:text-stone-100 text-base">
                      Instant Phone Install
                    </h4>
                    <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
                      Open this URL in Chrome on your Android phone. Chrome compiles a native <strong>WebAPK</strong> that installs with an app drawer icon, offline storage, and full-screen view.
                    </p>

                    <div className="bg-stone-50 dark:bg-stone-900/60 p-2.5 rounded-xl border border-stone-200 dark:border-stone-700">
                      <div className="text-[10px] text-stone-400 font-bold uppercase mb-1">Live Test URL</div>
                      <div className="flex items-center justify-between gap-1 text-xs font-mono text-purple-900 dark:text-purple-300 truncate">
                        <span className="truncate">{shareUrl}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 pt-2">
                    <button
                      onClick={() => handleCopy(shareUrl, 'share-url')}
                      className="w-full bg-purple-900 hover:bg-purple-800 text-yellow-300 font-bold py-2.5 px-3 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors shadow-xs"
                    >
                      {copiedKey === 'share-url' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedKey === 'share-url' ? 'URL Copied!' : 'Copy Phone Test URL'}</span>
                    </button>
                    <a
                      href={shareUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full bg-stone-100 hover:bg-stone-200 dark:bg-stone-700 dark:hover:bg-stone-600 text-stone-800 dark:text-stone-100 font-semibold py-2 px-3 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <span>Open in Browser</span>
                      <ExternalLink className="w-3 h-3 text-stone-500" />
                    </a>
                  </div>
                </div>

                {/* Method 2: Download Ready-to-Build Android Studio Project */}
                <div className="bg-white dark:bg-stone-800 border-2 border-amber-300 dark:border-amber-700/60 rounded-2xl p-5 space-y-4 shadow-sm flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="w-8 h-8 rounded-xl bg-amber-100 dark:bg-amber-900/60 text-amber-900 dark:text-amber-300 font-bold flex items-center justify-center text-sm">
                        2
                      </span>
                      <span className="text-[10px] bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 font-bold px-2 py-0.5 rounded-full uppercase">
                        Android Studio
                      </span>
                    </div>

                    <h4 className="font-bold text-stone-900 dark:text-stone-100 text-base">
                      Download Native Project
                    </h4>
                    <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
                      Complete pre-configured <strong>Android Capacitor Project (.zip)</strong> containing Gradle build files, AndroidManifest, assets, and icons ready to compile into an APK.
                    </p>

                    <div className="bg-amber-50 dark:bg-amber-950/30 p-2.5 rounded-xl border border-amber-200 dark:border-amber-900/50 text-[11px] text-amber-900 dark:text-amber-200 space-y-1">
                      <div className="font-bold flex items-center gap-1">
                        <Terminal className="w-3 h-3" /> Quick Steps:
                      </div>
                      <ol className="list-decimal pl-4 space-y-0.5 text-[11px]">
                        <li>Download & extract ZIP</li>
                        <li>Open in Android Studio</li>
                        <li>Click <strong>Build &gt; Build APK</strong></li>
                      </ol>
                    </div>
                  </div>

                  <div className="space-y-2 pt-2">
                    <a
                      href="/api/download/android-project.zip"
                      download="qk-farm-android-project.zip"
                      className="w-full bg-amber-400 hover:bg-amber-300 text-purple-950 font-bold py-2.5 px-3 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors shadow-xs"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download Android Project (.zip)</span>
                    </a>
                    <button
                      onClick={() => handleCopy('cd android && ./gradlew assembleDebug', 'gradlew-cmd')}
                      className="w-full bg-stone-100 hover:bg-stone-200 dark:bg-stone-700 dark:hover:bg-stone-600 text-stone-800 dark:text-stone-100 font-semibold py-2 px-3 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors"
                    >
                      {copiedKey === 'gradlew-cmd' ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3 text-stone-500" />}
                      <span>{copiedKey === 'gradlew-cmd' ? 'Command Copied!' : 'Copy ./gradlew Command'}</span>
                    </button>
                  </div>
                </div>

                {/* Method 3: Online APK Generation via PWABuilder */}
                <div className="bg-white dark:bg-stone-800 border-2 border-emerald-300 dark:border-emerald-700/60 rounded-2xl p-5 space-y-4 shadow-sm flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="w-8 h-8 rounded-xl bg-emerald-100 dark:bg-emerald-900/60 text-emerald-900 dark:text-emerald-300 font-bold flex items-center justify-center text-sm">
                        3
                      </span>
                      <span className="text-[10px] bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300 font-bold px-2 py-0.5 rounded-full uppercase">
                        Cloud Build
                      </span>
                    </div>

                    <h4 className="font-bold text-stone-900 dark:text-stone-100 text-base">
                      1-Click Online APK
                    </h4>
                    <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
                      Use <strong>PWABuilder</strong> (maintained by Google & Microsoft) to compile an Android APK or Play Store <code className="bg-stone-100 dark:bg-stone-700 px-1 rounded">.aab</code> package online without Android Studio.
                    </p>

                    <div className="bg-emerald-50 dark:bg-emerald-950/30 p-2.5 rounded-xl border border-emerald-200 dark:border-emerald-900/50 text-[11px] text-emerald-900 dark:text-emerald-200 space-y-1">
                      <div className="font-bold flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> Zero Setup Needed:
                      </div>
                      <ol className="list-decimal pl-4 space-y-0.5 text-[11px]">
                        <li>Click the button below</li>
                        <li>Click "Package for Android"</li>
                        <li>Download your signed APK</li>
                      </ol>
                    </div>
                  </div>

                  <div className="space-y-2 pt-2">
                    <a
                      href={`https://www.pwabuilder.com/?url=${encodeURIComponent(shareUrl)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 px-3 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors shadow-xs"
                    >
                      <span>Generate APK on PWABuilder</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <button
                      onClick={() => handleDownloadAppBundleInfo()}
                      className="w-full bg-stone-100 hover:bg-stone-200 dark:bg-stone-700 dark:hover:bg-stone-600 text-stone-800 dark:text-stone-100 font-semibold py-2 px-3 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <FileText className="w-3 h-3 text-stone-500" />
                      <span>Download Android Guide (.md)</span>
                    </button>
                  </div>
                </div>

              </div>

              {/* Step-by-Step Android Studio Tutorial Box */}
              <div className="bg-stone-900 text-stone-100 rounded-2xl p-5 space-y-3 font-mono text-xs border border-stone-800 shadow-md">
                <div className="flex items-center justify-between border-b border-stone-800 pb-2">
                  <span className="flex items-center gap-2 text-amber-400 font-bold text-sm">
                    <Terminal className="w-4 h-4" /> How to Build APK from the Downloaded ZIP
                  </span>
                  <span className="text-[10px] bg-purple-900/80 text-purple-200 px-2 py-0.5 rounded font-sans">
                    Package: com.qkfarm.management
                  </span>
                </div>

                <div className="space-y-3 pt-1 text-stone-300 font-sans">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-purple-800 text-yellow-300 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                      1
                    </div>
                    <div>
                      <strong className="text-white">Download and Extract:</strong> Download the pre-built project zip using the button above and extract it into a folder on your computer.
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-purple-800 text-yellow-300 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                      2
                    </div>
                    <div>
                      <strong className="text-white">Open in Android Studio:</strong> Launch Android Studio &gt; Click <em>Open</em> &gt; Select the extracted <code>android</code> folder. Android Studio will automatically index the project and sync Gradle.
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-purple-800 text-yellow-300 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                      3
                    </div>
                    <div>
                      <strong className="text-white">Build the APK:</strong> In Android Studio's top menu bar, click <strong>Build &gt; Build Bundle(s) / APK(s) &gt; Build APK(s)</strong>.
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-purple-800 text-yellow-300 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                      4
                    </div>
                    <div>
                      <strong className="text-white">Install on Phone:</strong> In the bottom-right notification popup, click <em>locate</em> to find <code>app-debug.apk</code>. Transfer this file to your phone via USB cable, Google Drive, or email, tap the file on your phone, and select <strong>Install</strong>!
                    </div>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* TAB 1: QUICK 1-CLICK PUBLISHING */}
          {activeTab === 'quick' && (
            <div className="space-y-6">
              <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/50 rounded-xl p-4 flex items-start gap-3">
                <Sparkles className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-amber-900 dark:text-amber-200 text-sm">
                    Fastest Method: PWABuilder Store Exporter
                  </h3>
                  <p className="text-xs text-amber-800 dark:text-amber-300/90 mt-1">
                    PWABuilder (backed by Microsoft & Google) wraps your web application into native Google Play Store (<code className="font-mono bg-amber-100 dark:bg-amber-900/50 px-1 rounded">.aab</code>) and Apple App Store packages with zero native code required!
                  </p>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                {/* Play Store Box */}
                <div className="bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl p-5 space-y-3 shadow-sm hover:border-purple-300 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-9 h-9 rounded-lg bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400 flex items-center justify-center font-bold">
                        <Smartphone className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-stone-900 dark:text-stone-100">Google Play Store</h4>
                        <p className="text-xs text-stone-500">Android App Bundle (.aab)</p>
                      </div>
                    </div>
                    <span className="text-xs bg-emerald-100 text-emerald-800 font-medium px-2 py-0.5 rounded-full">
                      Ready
                    </span>
                  </div>

                  <ul className="text-xs space-y-2 text-stone-600 dark:text-stone-300 pt-2 border-t border-stone-100 dark:border-stone-700">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>Web App Manifest with standalone display & splash screen configured</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>Service worker offline caching enabled for field use</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>Full Play Store Trusted Web Activity (TWA) compliance</span>
                    </li>
                  </ul>

                  <div className="pt-2">
                    <a 
                      href="https://www.pwabuilder.com" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2.5 px-4 rounded-lg text-xs flex items-center justify-center gap-2 transition-colors shadow-sm"
                    >
                      Export Play Store Package <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                {/* App Store Box */}
                <div className="bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl p-5 space-y-3 shadow-sm hover:border-purple-300 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-9 h-9 rounded-lg bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300 flex items-center justify-center font-bold">
                        <Apple className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-stone-900 dark:text-stone-100">Apple App Store</h4>
                        <p className="text-xs text-stone-500">iOS / iPadOS Package</p>
                      </div>
                    </div>
                    <span className="text-xs bg-purple-100 text-purple-800 font-medium px-2 py-0.5 rounded-full">
                      Ready
                    </span>
                  </div>

                  <ul className="text-xs space-y-2 text-stone-600 dark:text-stone-300 pt-2 border-t border-stone-100 dark:border-stone-700">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
                      <span>iOS Apple Touch icons & viewport-fit=cover status bar styling</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
                      <span>Capacitor iOS project structure pre-built in repository</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
                      <span>WKWebView hardware accelerated touch performance</span>
                    </li>
                  </ul>

                  <div className="pt-2">
                    <button
                      onClick={() => setActiveTab('capacitor')}
                      className="w-full bg-purple-900 hover:bg-purple-950 text-white font-semibold py-2.5 px-4 rounded-lg text-xs flex items-center justify-center gap-2 transition-colors shadow-sm"
                    >
                      View Xcode / Capacitor Steps <Terminal className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Download README & Config */}
              <div className="bg-purple-50 dark:bg-purple-950/20 border border-purple-200 dark:border-purple-800/40 rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-purple-900 text-amber-300 flex items-center justify-center font-bold shrink-0">
                    <Download className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-purple-950 dark:text-purple-200 text-sm">Download App Store Deployment Guide</h4>
                    <p className="text-xs text-purple-800 dark:text-purple-300">Contains full submission parameters, bundle IDs, and asset specifications.</p>
                  </div>
                </div>

                <div className="flex gap-2 w-full sm:w-auto">
                  <button
                    onClick={handleDownloadAppBundleInfo}
                    className="flex-1 sm:flex-initial bg-amber-400 hover:bg-amber-300 text-purple-950 font-bold px-4 py-2 rounded-lg text-xs flex items-center justify-center gap-1.5 transition-colors shadow-sm"
                  >
                    <Download className="w-3.5 h-3.5" /> Download Guide (.md)
                  </button>
                  <button
                    onClick={handleDownloadCapacitorConfig}
                    className="flex-1 sm:flex-initial bg-purple-900 hover:bg-purple-800 text-white font-semibold px-4 py-2 rounded-lg text-xs flex items-center justify-center gap-1.5 transition-colors shadow-sm"
                  >
                    <FileCode className="w-3.5 h-3.5" /> capacitor.config.json
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: CAPACITOR COMMANDS */}
          {activeTab === 'capacitor' && (
            <div className="space-y-5">
              <div className="bg-stone-900 text-stone-100 rounded-xl p-4 font-mono text-xs space-y-3 relative">
                <div className="flex items-center justify-between text-stone-400 border-b border-stone-800 pb-2">
                  <span className="flex items-center gap-2 text-amber-400 font-bold">
                    <Terminal className="w-4 h-4" /> Native Capacitor Build Commands
                  </span>
                  <span className="text-[10px] bg-purple-900/60 text-purple-200 px-2 py-0.5 rounded">
                    @capacitor/core v7 installed
                  </span>
                </div>

                <div className="space-y-4 pt-1">
                  <div>
                    <div className="text-stone-400 text-[11px] mb-1"># 1. Build web bundle & sync native platforms</div>
                    <div className="flex items-center justify-between bg-stone-950 p-2.5 rounded border border-stone-800">
                      <code className="text-emerald-400">npm run cap:build</code>
                      <button
                        onClick={() => handleCopy('npm run cap:build', 'cap:build')}
                        className="text-stone-400 hover:text-white p-1 rounded"
                      >
                        {copiedKey === 'cap:build' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  </div>

                  <div>
                    <div className="text-stone-400 text-[11px] mb-1"># 2. Add and open Android Studio (Creates .aab for Play Store)</div>
                    <div className="flex items-center justify-between bg-stone-950 p-2.5 rounded border border-stone-800">
                      <code className="text-emerald-400">npm run cap:add:android && npx cap open android</code>
                      <button
                        onClick={() => handleCopy('npm run cap:add:android && npx cap open android', 'cap:android')}
                        className="text-stone-400 hover:text-white p-1 rounded"
                      >
                        {copiedKey === 'cap:android' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  </div>

                  <div>
                    <div className="text-stone-400 text-[11px] mb-1"># 3. Add and open Xcode (Creates iOS App Store archive)</div>
                    <div className="flex items-center justify-between bg-stone-950 p-2.5 rounded border border-stone-800">
                      <code className="text-emerald-400">npm run cap:add:ios && npx cap open ios</code>
                      <button
                        onClick={() => handleCopy('npm run cap:add:ios && npx cap open ios', 'cap:ios')}
                        className="text-stone-400 hover:text-white p-1 rounded"
                      >
                        {copiedKey === 'cap:ios' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Step-by-step Workflow */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="border border-stone-200 dark:border-stone-800 rounded-xl p-4 bg-white dark:bg-stone-800 space-y-2">
                  <h4 className="font-bold text-stone-900 dark:text-stone-100 text-sm flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs flex items-center justify-center">1</span>
                    Google Play Submission Steps
                  </h4>
                  <ol className="text-xs text-stone-600 dark:text-stone-300 space-y-1.5 list-decimal pl-5">
                    <li>Create developer account at <strong>play.google.com/console</strong> ($25 fee)</li>
                    <li>Open project in Android Studio using command above</li>
                    <li>Select <strong>Build &gt; Generate Signed Bundle / APK</strong></li>
                    <li>Create new keystore file and choose <strong>Android App Bundle (.aab)</strong></li>
                    <li>Upload <code className="bg-stone-100 dark:bg-stone-700 px-1 rounded">app-release.aab</code> in Google Play Console under Production / Closed Testing.</li>
                  </ol>
                </div>

                <div className="border border-stone-200 dark:border-stone-800 rounded-xl p-4 bg-white dark:bg-stone-800 space-y-2">
                  <h4 className="font-bold text-stone-900 dark:text-stone-100 text-sm flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-purple-100 text-purple-800 font-bold text-xs flex items-center justify-center">2</span>
                    Apple App Store Submission Steps
                  </h4>
                  <ol className="text-xs text-stone-600 dark:text-stone-300 space-y-1.5 list-decimal pl-5">
                    <li>Enroll in Apple Developer Program at <strong>developer.apple.com</strong> ($99/yr)</li>
                    <li>Open iOS project in Xcode using command above</li>
                    <li>Select target device as <strong>Any iOS Device (arm64)</strong></li>
                    <li>Select <strong>Product &gt; Archive</strong> from Xcode menu</li>
                    <li>Click <strong>Distribute App</strong> to send binary directly to App Store Connect / TestFlight.</li>
                  </ol>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: STORE METADATA */}
          {activeTab === 'metadata' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-stone-200 dark:border-stone-800 pb-2">
                <h3 className="font-bold text-stone-900 dark:text-stone-100 text-sm">
                  Ready-To-Use App Store Listing Copy & Details
                </h3>
                <span className="text-xs text-purple-700 dark:text-purple-400 font-medium">
                  Copy & paste into Play Console & App Store Connect
                </span>
              </div>

              <div className="space-y-3 text-xs">
                {/* App Icon Asset */}
                <div className="bg-purple-50/70 dark:bg-purple-950/30 p-3.5 rounded-xl border border-purple-200 dark:border-purple-800/60 flex items-center justify-between">
                  <div className="flex items-center gap-3.5">
                    <img src="/icon.svg" alt="App Store Icon" className="w-14 h-14 rounded-2xl shadow-md border-2 border-amber-400 object-cover shrink-0" />
                    <div>
                      <span className="text-purple-700 dark:text-purple-300 block text-[10px] uppercase font-bold tracking-wider">App Store Icon Asset</span>
                      <span className="font-bold text-stone-900 dark:text-stone-100 text-sm block">Purple & Yellow QK Icon</span>
                      <span className="text-[11px] text-stone-600 dark:text-stone-400">Vector SVG (512x512) · iOS App Store & Google Play ready</span>
                    </div>
                  </div>
                  <a
                    href="/icon.svg"
                    download="qk-farm-app-icon.svg"
                    className="px-3 py-1.5 bg-purple-900 hover:bg-purple-950 text-amber-300 font-bold rounded-lg text-xs flex items-center gap-1.5 transition-colors shadow-sm shrink-0"
                  >
                    <Download className="w-3.5 h-3.5" /> Download Icon
                  </a>
                </div>

                {/* App Name */}
                <div className="bg-white dark:bg-stone-800 p-3 rounded-lg border border-stone-200 dark:border-stone-700 flex items-center justify-between">
                  <div>
                    <span className="text-stone-400 block text-[10px] uppercase font-bold">App Name (30 char limit)</span>
                    <span className="font-semibold text-stone-900 dark:text-stone-100">QK Farm Management</span>
                  </div>
                  <button
                    onClick={() => handleCopy('QK Farm Management', 'meta:name')}
                    className="px-2.5 py-1 bg-stone-100 dark:bg-stone-700 hover:bg-stone-200 rounded font-medium text-stone-700 dark:text-stone-200 flex items-center gap-1"
                  >
                    {copiedKey === 'meta:name' ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />} Copy
                  </button>
                </div>

                {/* Subtitle */}
                <div className="bg-white dark:bg-stone-800 p-3 rounded-lg border border-stone-200 dark:border-stone-700 flex items-center justify-between">
                  <div>
                    <span className="text-stone-400 block text-[10px] uppercase font-bold">Short Description / Subtitle</span>
                    <span className="font-semibold text-stone-900 dark:text-stone-100">Smart Livestock, Pasture, Feed & Harvest Manager</span>
                  </div>
                  <button
                    onClick={() => handleCopy('Smart Livestock, Pasture, Feed & Harvest Manager', 'meta:sub')}
                    className="px-2.5 py-1 bg-stone-100 dark:bg-stone-700 hover:bg-stone-200 rounded font-medium text-stone-700 dark:text-stone-200 flex items-center gap-1"
                  >
                    {copiedKey === 'meta:sub' ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />} Copy
                  </button>
                </div>

                {/* Bundle ID */}
                <div className="bg-white dark:bg-stone-800 p-3 rounded-lg border border-stone-200 dark:border-stone-700 flex items-center justify-between">
                  <div>
                    <span className="text-stone-400 block text-[10px] uppercase font-bold">App Bundle Identifier</span>
                    <span className="font-mono font-semibold text-purple-700 dark:text-purple-400">com.qkfarm.management</span>
                  </div>
                  <button
                    onClick={() => handleCopy('com.qkfarm.management', 'meta:id')}
                    className="px-2.5 py-1 bg-stone-100 dark:bg-stone-700 hover:bg-stone-200 rounded font-medium text-stone-700 dark:text-stone-200 flex items-center gap-1"
                  >
                    {copiedKey === 'meta:id' ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />} Copy
                  </button>
                </div>

                {/* Description */}
                <div className="bg-white dark:bg-stone-800 p-3.5 rounded-lg border border-stone-200 dark:border-stone-700 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-stone-400 block text-[10px] uppercase font-bold">Full Description</span>
                    <button
                      onClick={() => handleCopy(`QK Farm Management is the all-in-one mobile livestock, pasture rotation, harvest logging, medical records, and feed inventory tracker designed for modern farmers, ranchers, and homesteaders.

Key Features:
• Complete Livestock Records: Track ear tags, breeds, status, sire/dam lineage, vaccinations, weight gain, and health notes.
• Smart Pasture & Rotational Grazing: Interactive map view, resting days calculation, and forage condition indicators.
• Voice Assistant ("Hey Google / Siri"): Enter animal logs hands-free in the field using natural voice dictation.
• Harvest & Meat Yield Logging: Track crop yields, butchering weights, cuts, and cold storage inventory.
• Feed Inventory & Reorder Alerts: Monitor hay bales, grain bags, mineral blocks, and low-stock warnings.
• Offline Capabilities: Fully functional in rural areas with low or zero cell coverage.`, 'meta:desc')}
                      className="px-2.5 py-1 bg-stone-100 dark:bg-stone-700 hover:bg-stone-200 rounded font-medium text-stone-700 dark:text-stone-200 flex items-center gap-1"
                    >
                      {copiedKey === 'meta:desc' ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />} Copy Text
                    </button>
                  </div>
                  <p className="text-stone-600 dark:text-stone-300 leading-relaxed text-[11px] whitespace-pre-line bg-stone-50 dark:bg-stone-900/50 p-2.5 rounded border border-stone-100 dark:border-stone-800">
                    QK Farm Management is the all-in-one mobile livestock, pasture rotation, harvest logging, medical records, and feed inventory tracker designed for modern farmers, ranchers, and homesteaders...
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: DIRECT PWA INSTALL */}
          {activeTab === 'pwa' && (
            <div className="space-y-4">
              <div className="bg-purple-900 text-white rounded-xl p-5 space-y-3">
                <div className="flex items-center gap-3">
                  <img src="/icon.svg" alt="QK Icon" className="w-12 h-12 rounded-xl shadow-md border border-amber-400/60 object-cover" />
                  <div>
                    <h3 className="text-lg font-bold text-amber-300">Install Directly as Phone App Now</h3>
                    <p className="text-xs text-purple-200">You don't need to wait for store review — install QK Farm directly to your phone right now!</p>
                  </div>
                </div>

                <div className="pt-2 grid sm:grid-cols-2 gap-3 text-xs">
                  <div className="bg-purple-950/60 p-3 rounded-lg border border-purple-800/80">
                    <span className="font-bold text-amber-300 block mb-1">iPhone / iPad (Safari):</span>
                    <ol className="list-decimal pl-4 space-y-1 text-purple-200">
                      <li>Tap the <strong>Share</strong> button at bottom of Safari</li>
                      <li>Scroll down and tap <strong>"Add to Home Screen"</strong></li>
                      <li>Tap <strong>Add</strong> in top right corner</li>
                    </ol>
                  </div>

                  <div className="bg-purple-950/60 p-3 rounded-lg border border-purple-800/80">
                    <span className="font-bold text-amber-300 block mb-1">Android Phone (Chrome):</span>
                    <ol className="list-decimal pl-4 space-y-1 text-purple-200">
                      <li>Tap the <strong>3 dots menu</strong> in top right of Chrome</li>
                      <li>Tap <strong>"Install app"</strong> or <strong>"Add to Home Screen"</strong></li>
                      <li>Confirm installation</li>
                    </ol>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="p-4 bg-stone-100 dark:bg-stone-950 border-t border-stone-200 dark:border-stone-800 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-2 text-xs text-stone-500">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Capacitor & Web App Manifest Validated</span>
          </div>

          <button
            onClick={onClose}
            className="px-5 py-2 bg-purple-900 hover:bg-purple-950 text-white font-semibold text-xs rounded-lg transition-colors shadow-sm"
          >
            Close Publishing Center
          </button>
        </div>

      </div>
    </div>
  );
};
