import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { SubscriptionState, SubscriptionPlan } from '../types/subscription';
import { syncManager } from '../utils/syncManager';

interface SubscriptionContextType {
  subscription: SubscriptionState;
  isPro: boolean;
  hasQRCodeAccess: boolean;
  maxAnimals: number;
  trialDaysLeft: number;
  canAddAnimal: (currentCount: number) => boolean;
  upgradeToPlan: (plan: SubscriptionPlan) => void;
  cancelSubscription: () => void;
  openSubscriptionModal: () => void;
  closeSubscriptionModal: () => void;
  isModalOpen: boolean;
  googlePlayConfig: { configured: boolean; packageName: string };
}

const STORAGE_KEY = 'agricore_subscription_state_v3';

const SubscriptionContext = createContext<SubscriptionContextType | undefined>(undefined);

export const SubscriptionProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [subscription, setSubscription] = useState<SubscriptionState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error('Failed to load subscription state:', e);
    }

    // Default: Start 14-day free trial with full access
    const now = new Date();
    const trialEnd = new Date(now.getTime() + 14 * 24 * 60 * 60 * 1000);
    return {
      plan: 'trial',
      status: 'trialing',
      trialStartDate: now.toISOString(),
      trialEndDate: trialEnd.toISOString(),
      currentPeriodEnd: trialEnd.toISOString(),
      autoRenew: true,
    };
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(subscription));
      syncManager.enqueueMutation('subscriptions', 'current', 'set', subscription);
    } catch (e) {
      console.error('Failed to persist subscription state:', e);
    }
  }, [subscription]);

  // Trial countdown
  const nowMs = Date.now();
  const trialEndMs = new Date(subscription.trialEndDate).getTime();
  const trialDaysLeft = Math.max(0, Math.ceil((trialEndMs - nowMs) / (1000 * 60 * 60 * 24)));

  const isTrialActive = subscription.status === 'trialing' && trialDaysLeft > 0;
  const isActivePaid = subscription.status === 'active';

  // Pro status covers any active paid plan or active free trial
  const isPro = isActivePaid || isTrialActive;

  // QR Code access check: Trial, Basic + QR ($14.99/mo), or Pro Unlimited ($19.99/mo or yearly)
  const hasQRCodeAccess =
    isTrialActive ||
    (isActivePaid &&
      (subscription.plan === 'basic_qr' ||
        subscription.plan === 'pro_unlimited' ||
        subscription.plan === 'pro_unlimited_yearly'));

  // Maximum allowed animals based on active tier
  let maxAnimals = 100; // Basic default
  if (isTrialActive || subscription.plan === 'pro_unlimited' || subscription.plan === 'pro_unlimited_yearly') {
    maxAnimals = Infinity;
  } else if (subscription.plan === 'basic' || subscription.plan === 'basic_qr') {
    maxAnimals = 100;
  } else if (!isPro) {
    maxAnimals = 10; // Free / expired trial limit
  }

  const canAddAnimal = (currentCount: number): boolean => {
    if (maxAnimals === Infinity) return true;
    return currentCount < maxAnimals;
  };

  const [googlePlayConfig] = useState<{ configured: boolean; packageName: string }>({
    configured: true,
    packageName: 'com.qkfarm.management',
  });

  const upgradeToPlan = (plan: SubscriptionPlan) => {
    const periodMonths = plan === 'pro_unlimited_yearly' ? 12 : 1;
    const nextPeriodEnd = new Date();
    nextPeriodEnd.setMonth(nextPeriodEnd.getMonth() + periodMonths);

    const simulatedOrderId = `GPA.${Math.floor(Math.random() * 8999999 + 1000000)}-${Date.now().toString().slice(-4)}`;

    setSubscription((prev) => ({
      ...prev,
      plan,
      status: 'active',
      googlePlayOrderId: simulatedOrderId,
      currentPeriodEnd: nextPeriodEnd.toISOString(),
      autoRenew: true,
    }));
  };

  const cancelSubscription = () => {
    setSubscription((prev) => ({
      ...prev,
      autoRenew: false,
      status: 'canceled',
    }));
  };

  return (
    <SubscriptionContext.Provider
      value={{
        subscription,
        isPro,
        hasQRCodeAccess,
        maxAnimals,
        trialDaysLeft,
        canAddAnimal,
        upgradeToPlan,
        cancelSubscription,
        openSubscriptionModal: () => setIsModalOpen(true),
        closeSubscriptionModal: () => setIsModalOpen(false),
        isModalOpen,
        googlePlayConfig,
      }}
    >
      {children}
    </SubscriptionContext.Provider>
  );
};

export const useSubscription = () => {
  const context = useContext(SubscriptionContext);
  if (!context) {
    throw new Error('useSubscription must be used within a SubscriptionProvider');
  }
  return context;
};
