import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import { TrendingUp, TrendingDown, AlertCircle, Star } from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';
import { computeCategoryBreakdown, computeMonthlyComparison, formatCurrency } from '../../utils/helpers';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="card px-3 py-2 text-xs shadow-lg space-y-1">
      <p className="font-semibold text-slate-600 dark:text-slate-300 mb-1">{label}</p>
      {payload.map(p => (
        <p key={p.name} style={{ color: p.fill }}>
          {p.name}: <span className="font-mono">${p.value.toLocaleString()}</span>
        </p>
      ))}
    </div>
  );
};

export default function InsightsSection() {
  const { state } = useFinance();
  const breakdown = computeCategoryBreakdown(state.transactions);
  const monthly   = computeMonthlyComparison(state.transactions);

  const topCategory = breakdown[0];

  // Compare last two months
  let trend = null;
  if (monthly.length >= 2) {
    const last  = monthly[monthly.length - 1];
    const prev  = monthly[monthly.length - 2];
    if (prev.expenses > 0) {
      const pct = ((last.expenses - prev.expenses) / prev.expenses) * 100;
      trend = { pct: Math.abs(pct).toFixed(1), dir: pct >= 0 ? 'up' : 'down', last, prev };
    }
  }

  return (
    <div className="space-y-4 fade-up fade-up-4">
      <h2 className="text-base font-semibold text-slate-700 dark:text-slate-200">Insights</h2>

      {/* Insight cards row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

        {/* Top category */}
        {topCategory ? (
          <div className="card p-4 flex gap-3 items-start">
            <div className="w-9 h-9 rounded-xl bg-amber-50 dark:bg-amber-900/20 flex items-center justify-center flex-shrink-0">
              <Star size={16} className="text-amber-500" />
            </div>
            <div>
              <p className="text-xs text-slate-400 mb-0.5">Top Spending Category</p>
              <p className="font-semibold text-slate-800 dark:text-white">{topCategory.name}</p>
              <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-0.5">
                {formatCurrency(topCategory.value)} total
              </p>
            </div>
          </div>
        ) : null}

        {/* Spending trend */}
        {trend ? (
          <div className="card p-4 flex gap-3 items-start">
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${
              trend.dir === 'up'
                ? 'bg-rose-50 dark:bg-rose-900/20'
                : 'bg-emerald-50 dark:bg-emerald-900/20'
            }`}>
              {trend.dir === 'up'
                ? <TrendingUp  size={16} className="text-rose-500" />
                : <TrendingDown size={16} className="text-emerald-500" />}
            </div>
            <div>
              <p className="text-xs text-slate-400 mb-0.5">Monthly Spending</p>
              <p className={`font-semibold ${trend.dir === 'up' ? 'text-rose-500' : 'text-emerald-600'}`}>
                {trend.dir === 'up' ? '▲' : '▼'} {trend.pct}%
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                vs previous month
              </p>
            </div>
          </div>
        ) : null}

        {/* Savings rate */}
        {monthly.length > 0 && (() => {
          const last = monthly[monthly.length - 1];
          const rate = last.income > 0 ? (((last.income - last.expenses) / last.income) * 100).toFixed(0) : 0;
          const isGood = rate >= 20;
          return (
            <div className="card p-4 flex gap-3 items-start">
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${
                isGood ? 'bg-brand-50 dark:bg-brand-900/20' : 'bg-slate-100 dark:bg-slate-800'
              }`}>
                <AlertCircle size={16} className={isGood ? 'text-brand-500' : 'text-slate-400'} />
              </div>
              <div>
                <p className="text-xs text-slate-400 mb-0.5">Savings Rate (latest)</p>
                <p className={`font-semibold ${isGood ? 'text-brand-600 dark:text-brand-400' : 'text-slate-600 dark:text-slate-300'}`}>
                  {rate}%
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {isGood ? 'Great job! 🎉' : 'Aim for 20%+'}
                </p>
              </div>
            </div>
          );
        })()}
      </div>

      {/* Monthly comparison bar chart */}
      {monthly.length > 0 && (
        <div className="card p-5">
          <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-4">
            Monthly Comparison — Income vs Expenses
          </h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={monthly} margin={{ top: 4, right: 8, left: -20, bottom: 0 }} barCategoryGap="30%">
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="label" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v/1000).toFixed(0)}k`} />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: '#f8fafc' }} />
              <Legend wrapperStyle={{ fontSize: 12, color: '#94a3b8' }} />
              <Bar dataKey="income"   fill="#10b981" radius={[4,4,0,0]} name="Income"   />
              <Bar dataKey="expenses" fill="#f43f5e" radius={[4,4,0,0]} name="Expenses" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
