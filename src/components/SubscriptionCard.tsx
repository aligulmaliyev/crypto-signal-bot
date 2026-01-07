import { Check } from 'lucide-react';
import { type SubscriptionPlan } from '../types';

interface SubscriptionCardProps {
  plan: SubscriptionPlan;
  isCurrentPlan: boolean;
  isPopular?: boolean;
  onSubscribe: (plan: SubscriptionPlan) => void;
}

export const SubscriptionCard = ({ 
  plan, 
  isCurrentPlan, 
  isPopular = false,
  onSubscribe 
}: SubscriptionCardProps) => {
  return (
    <div
      className={`bg-gray-800 rounded-xl p-5 relative ${
        isPopular ? 'ring-2 ring-blue-500' : ''
      }`}
    >
      {isPopular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-500 px-3 py-1 rounded-full text-xs font-bold">
          ⭐ POPULYAR
        </div>
      )}

      {/* Header */}
      <div className="mb-4">
        <h3 className="text-xl font-bold mb-1">{plan.tier}</h3>
        <div className="flex items-baseline gap-1">
          <span className="text-3xl font-bold">
            ${plan.price}
          </span>
          {plan.price > 0 && (
            <span className="text-gray-400 text-sm">/ay</span>
          )}
        </div>
      </div>

      {/* Signal Info */}
      <div className="flex gap-4 mb-4 text-sm">
        <div>
          <p className="text-gray-400">Siqnallar</p>
          <p className="font-semibold">
            {plan.signalsPerDay === 999 ? 'Limitsiz' : `${plan.signalsPerDay}/gün`}
          </p>
        </div>
        <div>
          <p className="text-gray-400">Coin Pairs</p>
          <p className="font-semibold">
            {plan.coinPairs === 999 ? 'Hamısı' : plan.coinPairs}
          </p>
        </div>
      </div>

      {/* Features */}
      <ul className="space-y-3 mb-5">
        {plan.features.map((feature, idx) => (
          <li key={idx} className="flex items-start gap-2">
            <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
            <span className="text-sm text-gray-300">{feature}</span>
          </li>
        ))}
      </ul>

      {/* CTA Button */}
      <button
        onClick={() => onSubscribe(plan)}
        disabled={isCurrentPlan}
        className={`w-full py-3 rounded-lg font-semibold transition ${
          isCurrentPlan
            ? 'bg-gray-700 text-gray-400 cursor-not-allowed'
            : isPopular
            ? 'bg-blue-600 hover:bg-blue-700 text-white'
            : 'bg-gray-700 hover:bg-gray-600 text-white'
        }`}
      >
        {isCurrentPlan ? 'Cari Plan' : plan.tier === 'FREE' ? 'Pulsuz Başla' : 'Abunə Ol'}
      </button>
    </div>
  );
};