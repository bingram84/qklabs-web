import React, { useState } from 'react';
import { useSubscription } from '../context/SubscriptionContext';
import { useFarm } from '../context/FarmContext';
import { FarmBadgeIcon } from './FarmBadgeIcon';
import { SubscriptionPlan } from '../types/subscription';
import { 
  CheckCircle2, 
  X, 
  Sparkles, 
  ShieldCheck, 
  Crown, 
  Smartphone, 
  QrCode, 
  Check, 
  ExternalLink,
  Layers,
  Tag
} from 'lucide-react';

export const SubscriptionModal: React.FC = () => {
  const { 
    isModalOpen, 
    closeSubscriptionModal, 
    subscription, 
    trialDaysLeft, 
    upgradeToPlan, 
    cancelSubscription,
    googlePlayConfig,
    hasQRCodeAccess,
    maxAnimals
  } = useSubscription();

  const { farmName, animals } = useFarm();
  const currentCount = animals.length;

  const [selectedPlan, setSelectedPlan] = useState<SubscriptionPlan>('basic_qr');
  const [isProcessing, setIsProcessing] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  if (!isModalOpen) return null;

  const handleGooglePlayPurchase = (planToBuy: SubscriptionPlan) => {
    setIsProcessing(true);
    setSuccessMsg(null);

    // Simulate Google Play Billing SDK subscription purchase flow
    setTimeout(() => {
      upgradeToPlan(planToBuy);
      setIsProcessing(false);
      setSuccessMsg(`Success! Google Play Subscription activated for ${farmName}!`);
      setTimeout(() => {
        setSuccessMsg(null);
        closeSubscriptionModal();
      }, 2000);
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-[110] overflow-y-auto bg-stone-900/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6">
      <div className="relative my-auto bg-[#0d0f12] text-white rounded-3xl shadow-2xl border border-stone-800 w-full max-w-3xl max-h-[92vh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-200">
        
        {/* Header Banner */}
        <div className="bg-gradient-to-br from-[#090b0e] via-[#0f141d] to-[#151c27] p-6 text-white relative flex-shrink-0 border-b border-stone-800">
          <button
            onClick={closeSubscriptionModal}
            className="absolute top-5 right-5 text-stone-400 hover:text-white bg-stone-900/80 hover:bg-stone-800 rounded-full p-2 transition-colors border border-stone-800"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3 mb-2">
            <FarmBadgeIcon size="md" />
            <span className="px-3 py-1 bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-black rounded-full uppercase tracking-wider flex items-center gap-1.5 shadow-md">
              <Smartphone className="w-3.5 h-3.5 text-emerald-400" /> Google Play Billing
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-white via-stone-100 to-emerald-300 bg-clip-text text-transparent">
            {farmName} Subscriptions
          </h2>
          <p className="text-stone-300 text-xs sm:text-sm mt-1 max-w-xl">
            Choose your Google Play subscription tier. Includes livestock management, rotational grazing, harvest logging, and optional QR ear tag tracking.
          </p>

          {subscription.status === 'trialing' && (
            <div className="mt-4 bg-emerald-950/40 border border-emerald-500/30 rounded-xl p-3 flex items-center justify-between text-xs text-emerald-300">
              <span className="flex items-center gap-1.5 font-bold">
                <Sparkles className="w-4 h-4 text-emerald-400" />
                14-Day Free Trial Active ({trialDaysLeft} days remaining)
              </span>
              <span className="text-[11px] text-cyan-300 font-mono">Full Access Included</span>
            </div>
          )}
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 bg-stone-50/50 dark:bg-stone-900/60">
          
          {successMsg && (
            <div className="p-4 bg-emerald-500 text-white rounded-2xl shadow-lg flex items-center justify-between text-sm font-bold animate-in fade-in">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5" />
                <span>{successMsg}</span>
              </div>
            </div>
          )}

          {/* Current Usage Banner */}
          <div className="bg-white dark:bg-stone-800 p-4 rounded-2xl border border-stone-200 dark:border-stone-700 flex items-center justify-between text-xs">
            <div>
              <span className="text-stone-400 uppercase font-bold text-[10px] block">Current Herd Size</span>
              <span className="text-base font-black text-purple-900 dark:text-purple-300">
                {currentCount} Animals {maxAnimals !== Infinity && ` / ${maxAnimals} max limit`}
              </span>
            </div>
            <div className="text-right">
              <span className="text-stone-400 uppercase font-bold text-[10px] block">QR Code Tags Access</span>
              <span className={`font-bold flex items-center gap-1 justify-end ${hasQRCodeAccess ? 'text-emerald-600 dark:text-emerald-400' : 'text-stone-400'}`}>
                {hasQRCodeAccess ? <Check className="w-4 h-4" /> : <X className="w-4 h-4" />}
                {hasQRCodeAccess ? 'Enabled' : 'Locked (Requires Basic+QR or Pro)'}
              </span>
            </div>
          </div>

          {/* 3 Tier Pricing Cards */}
          <div className="grid md:grid-cols-3 gap-4">
            
            {/* TIER 1: Basic Plan ($9.99/mo) */}
            <div className={`bg-white dark:bg-stone-800 border-2 rounded-2xl p-5 space-y-4 flex flex-col justify-between shadow-sm relative ${
              subscription.plan === 'basic' ? 'border-purple-600 bg-purple-50/20 dark:bg-purple-950/20' : 'border-stone-200 dark:border-stone-700'
            }`}>
              <div className="space-y-3">
                <span className="text-[10px] font-bold bg-stone-100 dark:bg-stone-700 text-stone-700 dark:text-stone-300 px-2.5 py-0.5 rounded-full uppercase">
                  Up to 100 Animals
                </span>
                
                <div>
                  <h3 className="font-bold text-stone-900 dark:text-stone-100 text-lg">Basic Tier</h3>
                  <div className="flex items-baseline gap-1 mt-1">
                    <span className="text-2xl font-extrabold text-stone-900 dark:text-stone-100">$9.99</span>
                    <span className="text-xs text-stone-500">/ month</span>
                  </div>
                </div>

                <ul className="text-xs space-y-2 text-stone-600 dark:text-stone-300 pt-2 border-t border-stone-100 dark:border-stone-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Up to <strong>100 animals</strong></span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Herds, Breeding & Medical logs</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Pasture rotation & Harvest tracking</span>
                  </li>
                  <li className="flex items-start gap-2 text-stone-400 line-through">
                    <X className="w-4 h-4 text-stone-400 shrink-0 mt-0.5" />
                    <span>QR Code Ear Tags</span>
                  </li>
                </ul>
              </div>

              <button
                onClick={() => handleGooglePlayPurchase('basic')}
                disabled={isProcessing || subscription.plan === 'basic'}
                className={`w-full py-2.5 px-3 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-colors shadow-sm ${
                  subscription.plan === 'basic'
                    ? 'bg-emerald-600 text-white cursor-default'
                    : 'bg-stone-900 hover:bg-stone-800 dark:bg-stone-700 dark:hover:bg-stone-600 text-white'
                }`}
              >
                {subscription.plan === 'basic' ? 'Current Plan' : 'Select Basic ($9.99/mo)'}
              </button>
            </div>

            {/* TIER 2: Basic + QR Code Add-On ($14.99/mo) */}
            <div className={`bg-white dark:bg-stone-800 border-2 rounded-2xl p-5 space-y-4 flex flex-col justify-between shadow-md relative ${
              subscription.plan === 'basic_qr' ? 'border-amber-500 ring-2 ring-amber-400/30' : 'border-amber-300 dark:border-amber-700/60'
            }`}>
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-400 text-purple-950 font-black text-[10px] uppercase px-3 py-0.5 rounded-full shadow-sm flex items-center gap-1">
                <QrCode className="w-3 h-3" /> Most Popular
              </div>

              <div className="space-y-3 pt-1">
                <span className="text-[10px] font-bold bg-amber-100 dark:bg-amber-950 text-amber-900 dark:text-amber-300 px-2.5 py-0.5 rounded-full uppercase">
                  100 Animals + QR Tags
                </span>
                
                <div>
                  <h3 className="font-bold text-stone-900 dark:text-stone-100 text-lg flex items-center gap-1.5">
                    Basic + QR Add-On
                  </h3>
                  <div className="flex items-baseline gap-1 mt-1">
                    <span className="text-2xl font-extrabold text-stone-900 dark:text-stone-100">$14.99</span>
                    <span className="text-xs text-stone-500">/ month</span>
                  </div>
                </div>

                <ul className="text-xs space-y-2 text-stone-600 dark:text-stone-300 pt-2 border-t border-stone-100 dark:border-stone-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Up to <strong>100 animals</strong></span>
                  </li>
                  <li className="flex items-start gap-2 text-purple-700 dark:text-purple-300 font-bold">
                    <QrCode className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                    <span>Printable & Scannable QR Ear Tags</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Herds, Pastures & Medical logs</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Batch print tags for whole herd</span>
                  </li>
                </ul>
              </div>

              <button
                onClick={() => handleGooglePlayPurchase('basic_qr')}
                disabled={isProcessing || subscription.plan === 'basic_qr'}
                className={`w-full py-2.5 px-3 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-transform active:scale-95 shadow-sm ${
                  subscription.plan === 'basic_qr'
                    ? 'bg-emerald-600 text-white cursor-default'
                    : 'bg-amber-400 hover:bg-amber-300 text-purple-950 font-black'
                }`}
              >
                {subscription.plan === 'basic_qr' ? 'Current Plan' : 'Select Basic + QR ($14.99/mo)'}
              </button>
            </div>

            {/* TIER 3: Pro Unlimited Plan ($19.99/mo) */}
            <div className={`bg-gradient-to-b from-purple-900 via-purple-950 to-stone-900 text-white border-2 rounded-2xl p-5 space-y-4 flex flex-col justify-between shadow-xl relative ${
              subscription.plan === 'pro_unlimited' || subscription.plan === 'pro_unlimited_yearly' ? 'border-amber-400 ring-2 ring-amber-400' : 'border-purple-800'
            }`}>
              <div className="space-y-3">
                <span className="text-[10px] font-black bg-yellow-400 text-purple-950 px-2.5 py-0.5 rounded-full uppercase flex items-center gap-1 w-fit">
                  <Crown className="w-3 h-3 text-purple-950" /> Over 100 Animals
                </span>
                
                <div>
                  <h3 className="font-bold text-amber-300 text-lg">Pro Unlimited</h3>
                  <div className="flex items-baseline gap-1 mt-1">
                    <span className="text-2xl font-black text-white">$19.99</span>
                    <span className="text-xs text-purple-200">/ month</span>
                  </div>
                  <span className="text-[10px] text-purple-300 block">or $199.99/yr (Save 17%)</span>
                </div>

                <ul className="text-xs space-y-2 text-purple-100 pt-2 border-t border-purple-800">
                  <li className="flex items-start gap-2 font-bold text-amber-300">
                    <Sparkles className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <span><strong>UNLIMITED animals</strong> (&gt;100 animals)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <QrCode className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <span>Included QR Code Ear Tags</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <span>Google Drive, Sheets & Docs exports</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <span>Voice dictation & multi-user sync</span>
                  </li>
                </ul>
              </div>

              <div className="space-y-2">
                <button
                  onClick={() => handleGooglePlayPurchase('pro_unlimited')}
                  disabled={isProcessing || subscription.plan === 'pro_unlimited'}
                  className={`w-full py-2.5 px-3 rounded-xl font-black text-xs flex items-center justify-center gap-1.5 transition-transform active:scale-95 shadow-lg ${
                    subscription.plan === 'pro_unlimited'
                      ? 'bg-emerald-500 text-white cursor-default'
                      : 'bg-yellow-400 hover:bg-yellow-300 text-purple-950'
                  }`}
                >
                  {subscription.plan === 'pro_unlimited' ? 'Current Plan' : 'Select Pro ($19.99/mo)'}
                </button>

                <button
                  onClick={() => handleGooglePlayPurchase('pro_unlimited_yearly')}
                  disabled={isProcessing || subscription.plan === 'pro_unlimited_yearly'}
                  className="w-full py-2 px-3 bg-purple-950/80 hover:bg-purple-950 text-purple-200 text-[11px] font-semibold rounded-xl border border-purple-700/60 transition-colors"
                >
                  {subscription.plan === 'pro_unlimited_yearly' ? 'Active Yearly ($199.99/yr)' : 'Or Yearly: $199.99/yr'}
                </button>
              </div>
            </div>

          </div>

          {/* Footer Billing Details */}
          <div className="bg-purple-50 dark:bg-purple-950/30 p-4 rounded-2xl border border-purple-200 dark:border-purple-900/50 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-purple-950 dark:text-purple-200">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
              <span>Billed securely through <strong>Google Play Billing</strong> on Android & web. Cancel anytime in Google Play Store settings.</span>
            </div>

            {subscription.status === 'active' && (
              <button
                onClick={cancelSubscription}
                className="text-stone-500 hover:text-red-600 text-xs font-semibold underline shrink-0"
              >
                Cancel Auto-Renew
              </button>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};
