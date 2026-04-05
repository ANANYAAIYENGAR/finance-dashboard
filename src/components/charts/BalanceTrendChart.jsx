import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer
} from 'recharts';
import { BALANCE_TREND } from '../../data/mockData';
import { useFinance } from '../../context/FinanceContext';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="card px-3 py-2 text-sm shadow-lg">
      <p className="font-medium text-slate-500 mb-1">{label}</p>
      <p className="font-mono font-semibold text-brand-500">
        ${payload[0].value.toLocaleString()}
      </p>
    </div>
  );
};

export default function BalanceTrendChart() {
  const { state } = useFinance();

  return (
    <div className="card p-5 fade-up fade-up-2">
      <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-4">
        Balance Trend
      </h3>
      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={BALANCE_TREND} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="brandGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#14b8a6" />
              <stop offset="100%" stopColor="#6366f1" />
            </linearGradient>
          </defs>
          <CartesianGrid
            strokeDasharray="3 3"
            stroke={state.darkMode ? '#1e293b' : '#f1f5f9'}
            vertical={false}
          />
          <XAxis
            dataKey="month"
            tick={{ fontSize: 11, fill: '#94a3b8' }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 11, fill: '#94a3b8' }}
            axisLine={false}
            tickLine={false}
            tickFormatter={v => `$${(v / 1000).toFixed(0)}k`}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#14b8a6', strokeWidth: 1, strokeDasharray: '4 4' }} />
          <Line
            type="monotone"
            dataKey="balance"
            stroke="url(#brandGrad)"
            strokeWidth={2.5}
            dot={{ r: 4, fill: '#14b8a6', strokeWidth: 0 }}
            activeDot={{ r: 6, fill: '#14b8a6', strokeWidth: 0 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
