import { useState } from "react";
import { Signal } from "../types";
import { hapticFeedback, showTelegramAlert } from "../utils/telegram";

interface RecordResultModalProps {
  signal: Signal;
  onClose: () => void;
  onSubmit: (result: 'WIN' | 'LOSS' | 'BREAKEVEN', profitLoss: number) => void;
}

export const RecordResultModal: React.FC<RecordResultModalProps> = ({
  onClose,
  onSubmit,
}) => {
  const [result, setResult] = useState<'WIN' | 'LOSS' | 'BREAKEVEN'>('WIN');
  const [profitLoss, setProfitLoss] = useState('0');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const pl = parseFloat(profitLoss);
    if (isNaN(pl)) {
      showTelegramAlert('Please enter a valid profit/loss percentage');
      return;
    }
    onSubmit(result, pl);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-lg max-w-md w-full p-6">
        <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
          Record Signal Result
        </h3>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Result
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(['WIN', 'LOSS', 'BREAKEVEN'] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => {
                    setResult(r);
                    hapticFeedback('light');
                  }}
                  className={`p-2 rounded text-sm font-medium transition-colors ${
                    result === r
                      ? r === 'WIN'
                        ? 'bg-green-500 text-white'
                        : r === 'LOSS'
                        ? 'bg-red-500 text-white'
                        : 'bg-gray-500 text-white'
                      : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Profit/Loss %
            </label>
            <input
              type="number"
              step="0.01"
              value={profitLoss}
              onChange={(e) => setProfitLoss(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
              placeholder="Enter percentage (e.g., 5.5 or -3.2)"
            />
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              Positive for profit, negative for loss
            </p>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 text-gray-700 dark:text-gray-300 bg-gray-200 dark:bg-gray-700 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};  