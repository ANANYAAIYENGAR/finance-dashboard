import { Wallet, ArrowDownCircle, ArrowUpCircle } from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';
import { computeStats, formatCurrency } from '../../utils/helpers';

const CARDS = [
  {
    key: 'balance',
    label: 'Total Balance',
    icon: Wallet,
    color: 'text-brand-500',
    bg: 'bg-brand-50 dark:bg-brand-900/20',
    border: 'border-brand-200 dark:border-brand-800',
  },
  {
    key: 'income',
    label: 'Total Income',
    icon: ArrowUpCircle,
    color: 'text-emerald-500',
    bg: 'bg-emerald-50 dark:bg-emerald-900/20',
    border: 'border-emerald-200 dark:border-emerald-800',
  },
  {
    key: 'expenses',
    label: 'Total Expenses',
    icon: ArrowDownCircle,
    color: 'text-rose-500',
    bg: 'bg-rose-50 dark:bg-rose-900/20',
    border: 'border-rose-200 dark:border-rose-800',
  },
];

export default function SummaryCards() {
  const { state } = useFinance();
  const stats = computeStats(state.transactions);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {CARDS.map(({ key, label, icon: Icon, color, bg, border }, i) => (
        <div
          key={key}
          className={`card p-5 border ${border} fade-up fade-up-${i + 1}`}
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-1">{label}</p>
              <p className="text-2xl font-semibold font-mono tracking-tight text-slate-800 dark:text-white">
                {formatCurrency(stats[key])}
              </p>
            </div>
            <div className={`w-10 h-10 rounded-xl ${bg} flex items-center justify-center`}>
              <Icon size={18} className={color} />
            </div>
          </div>

          {/* Subtle progress bar */}
          {key !== 'balance' && (
            <div className="mt-4 h-1 rounded-full bg-slate-100 dark:bg-slate-800">
              <div
                className={`h-1 rounded-full transition-all duration-500 ${key === 'income' ? 'bg-emerald-400' : 'bg-rose-400'}`}
                style={{ width: `${Math.min(100, (stats[key] / (stats.income || 1)) * 100)}%` }}
              />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
