import React, { useState } from 'react';
import { hapticFeedback, showTelegramAlert } from '../utils/telegram';
import { api } from '../services/api';
import { Signal } from '../types';
import { RecordResultModal } from './RecordResultModal';


interface SignalCardProps {
  signal: Signal;
  onRecordResult?: () => void;
}

export const SignalCard: React.FC<SignalCardProps> = ({ signal, onRecordResult }) => {
  const [showRecordModal, setShowRecordModal] = useState(false);

  const getStatusColor = () => {
    switch (signal.status) {
      case 'ACTIVE':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'HIT_TP1':
      case 'HIT_TP2':
      case 'HIT_TP3':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'STOPPED':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      case 'CLOSED':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
    }
  };

  const handleShare = () => {
    const text = `${signal.type === 'LONG' ? '📈' : '📉'} ${signal.coin} Signal

Entry: $${signal.entry}
Targets: ${signal.targets.map((t, i) => `TP${i + 1}: $${t}`).join(', ')}
Stop Loss: $${signal.stopLoss}
${signal.leverage ? `Leverage: ${signal.leverage}x` : ''}

${signal.analysis ? `\nAnalysis: ${signal.analysis}` : ''}`;

    if (navigator.share) {
      navigator.share({ text });
    } else {
      navigator.clipboard.writeText(text);
      showTelegramAlert('Signal copied to clipboard!');
    }
    hapticFeedback('success');
  };

  const handleRecordResult = async (result: 'WIN' | 'LOSS' | 'BREAKEVEN', profitLoss: number) => {
    try {
      await api.recordSignalResult({
        signalId: signal.id,
        result,
        profitLossPercentage: profitLoss,
        entryPrice: signal.entry,
        exitPrice: signal.currentPrice || signal.entry,
      });

      hapticFeedback('success');
      showTelegramAlert('Result recorded successfully!');
      setShowRecordModal(false);
      onRecordResult?.();
    } catch (error) {
      console.error('Error recording result:', error);
      showTelegramAlert('Failed to record result. Please try again.');
      hapticFeedback('error');
    }
  };

  return (
    <>
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-4 transition-all hover:shadow-lg">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-xl font-bold flex items-center gap-2 text-gray-900 dark:text-white">
              {signal.type === 'LONG' ? '📈' : '📉'}
              {signal.coin}
              <span className="text-sm font-normal text-gray-500 dark:text-gray-400">
                {signal.type}
              </span>
            </h3>
            <span
              className={`inline-block px-2 py-1 rounded text-xs font-medium mt-2 ${getStatusColor()}`}
            >
              {signal.status.replace('_', ' ')}
            </span>
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleShare}
              className="p-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
              aria-label="Share signal"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
                />
              </svg>
            </button>
            {(signal.status === 'CLOSED' || signal.status === 'STOPPED') && (
              <button
                onClick={() => setShowRecordModal(true)}
                className="px-3 py-1 text-xs bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
              >
                Record Result
              </button>
            )}
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600 dark:text-gray-400">Entry:</span>
            <span className="font-semibold text-gray-900 dark:text-white">
              ${signal.entry.toFixed(2)}
            </span>
          </div>

          <div>
            <span className="text-gray-600 dark:text-gray-400 text-sm block mb-2">Targets:</span>
            <div className="space-y-1">
              {signal.targets.map((target, index) => (
                <div
                  key={index}
                  className={`flex justify-between p-2 rounded text-sm ${
                    signal.hitTargets.includes(index)
                      ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                      : 'bg-gray-50 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                  }`}
                >
                  <span>TP{index + 1}:</span>
                  <span className="font-semibold">
                    ${target.toFixed(2)}
                    {signal.hitTargets.includes(index) && ' ✓'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-between text-sm">
            <span className="text-gray-600 dark:text-gray-400">Stop Loss:</span>
            <span className="font-semibold text-red-600 dark:text-red-400">
              ${signal.stopLoss.toFixed(2)}
            </span>
          </div>

          {signal.currentPrice && (
            <div className="flex justify-between text-sm">
              <span className="text-gray-600 dark:text-gray-400">Current Price:</span>
              <span className="font-semibold text-gray-900 dark:text-white">
                ${signal.currentPrice.toFixed(2)}
              </span>
            </div>
          )}

          {signal.leverage && (
            <div className="flex justify-between text-sm">
              <span className="text-gray-600 dark:text-gray-400">Leverage:</span>
              <span className="font-semibold text-gray-900 dark:text-white">
                {signal.leverage}x
              </span>
            </div>
          )}

          {signal.analysis && (
            <div className="mt-4 p-3 bg-gray-50 dark:bg-gray-700 rounded">
              <p className="text-sm text-gray-700 dark:text-gray-300">{signal.analysis}</p>
            </div>
          )}

          <div className="text-xs text-gray-400 dark:text-gray-500 mt-4">
            {new Date(signal.createdAt).toLocaleString()}
          </div>
        </div>
      </div>

      {/* Record Result Modal */}
      {showRecordModal && (
        <RecordResultModal
          signal={signal}
          onClose={() => setShowRecordModal(false)}
          onSubmit={handleRecordResult}
        />
      )}
    </>
  );
};
