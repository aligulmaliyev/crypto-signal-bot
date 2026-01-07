import { useState } from 'react';
import { useStore } from '../store/useStore';
import { SubscriptionCard } from '../components/SubscriptionCard';
import { SubscriptionPlan, SubscriptionTier } from '../types';  // ✅ Düzgün import
import { Zap } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';
import { api } from '../services/api';
import { showTelegramAlert, hapticFeedback } from '../utils/telegram';

export const Subscription = () => {
  const { user, refreshUser } = useStore();
  const { t } = useTranslation();
  const [isProcessing, setIsProcessing] = useState(false);

  const plans: SubscriptionPlan[] = [
    {
      tier: SubscriptionTier.FREE,
      price: 0,
      signalsPerDay: 1,
      coinPairs: 3,
      features: t.plans.free.features
    },
    {
      tier: SubscriptionTier.BASIC,
      price: 10,
      signalsPerDay: 3,
      coinPairs: 10,
      features: t.plans.basic.features
    },
    {
      tier: SubscriptionTier.PRO,
      price: 20,
      signalsPerDay: 7,
      coinPairs: 20,
      features: t.plans.pro.features
    },
    {
      tier: SubscriptionTier.VIP,
      price: 50,
      signalsPerDay: 999,
      coinPairs: 999,
      features: t.plans.vip.features
    }
  ];

  const handleSubscribe = async (plan: SubscriptionPlan) => {
    if (plan.tier === SubscriptionTier.FREE) return;

    try {
      setIsProcessing(true);
      hapticFeedback('light');

      // Create payment
      const payment = await api.createPayment(plan.tier);

      showTelegramAlert(
        `Payment Link Created!\n\nAmount: ${payment.amount} TON\n\nPlease complete the payment and return to verify.`
      );

      // Open payment link
      if (payment.paymentLink) {
        window.open(payment.paymentLink, '_blank');
      }

      // TODO: Add payment verification flow
      setTimeout(() => {
        showTelegramAlert(
          'After completing payment, please provide the transaction hash to verify your subscription.'
        );
      }, 2000);

      // Refresh user data
      await refreshUser();

    } catch (error) {
      console.error('Subscription error:', error);
      showTelegramAlert(`Error: ${(error instanceof Error && error.message) || 'Failed to create payment'}`);
      hapticFeedback('error');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="pb-20 px-4">
      {/* Header */}
      <div className="pt-4 pb-6 text-center">
        <h2 className="text-2xl font-bold mb-2">{t.subscription.title}</h2>
        <p className="text-gray-400 text-sm">
          {t.subscription.subtitle}
        </p>
      </div>

      {/* Current Plan */}
      {user && (
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-4 mb-6">
          <div className="flex items-center gap-2 mb-2">
            <Zap className="w-5 h-5" />
            <span className="text-sm font-semibold">{t.subscription.currentPlan}</span>
          </div>
          <p className="text-2xl font-bold">{user.subscriptionTier}</p>
          {user.subscriptionExpiry && (
            <p className="text-xs text-gray-200 mt-1">
              {t.subscription.expiryDate}: {new Date(user.subscriptionExpiry).toLocaleDateString()}
            </p>
          )}
        </div>
      )}

      {/* Processing Indicator */}
      {isProcessing && (
        <div className="bg-blue-900/50 rounded-xl p-4 mb-6 text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white mx-auto mb-2"></div>
          <p className="text-sm">Processing payment...</p>
        </div>
      )}

      {/* Plans */}
      <div className="space-y-4">
        {plans.map((plan) => (
          <SubscriptionCard
            key={plan.tier}
            plan={plan}
            isCurrentPlan={user?.subscriptionTier === plan.tier}
            isPopular={plan.tier === SubscriptionTier.PRO}
            onSubscribe={handleSubscribe}
          />
        ))}
      </div>

      {/* FAQ */}
      <div className="mt-8 bg-gray-800 rounded-xl p-5">
        <h3 className="font-bold mb-3">{t.subscription.faq}</h3>
        <div className="space-y-3 text-sm">
          <div>
            <p className="font-semibold mb-1">{t.subscription.paymentMethod}</p>
            <p className="text-gray-400">{t.subscription.paymentAnswer}</p>
          </div>
          <div>
            <p className="font-semibold mb-1">{t.subscription.cancel}</p>
            <p className="text-gray-400">{t.subscription.cancelAnswer}</p>
          </div>
          <div>
            <p className="font-semibold mb-1">{t.subscription.refund}</p>
            <p className="text-gray-400">{t.subscription.refundAnswer}</p>
          </div>
        </div>
      </div>
    </div>
  );
};