import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { useFinance } from '../../context/FinanceContext';
import { computeCategoryBreakdown } from '../../utils/helpers';
import { CATEGORY_COLORS } from '../../data/mockData';

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const { name, value } = payload[0];
  return (
    <div className="card px-3 py-2 text-sm shadow-lg">
      <p className="font-medium text-slate-500">{name}</p>
      <p className="font-mono font-semibold text-slate-800 dark:text-white">${value.toLocaleString()}</p>
    </div>
  );
};

const renderLegend = (props) => {
  const { payload } = props;
  return (
    <ul className="flex flex-wrap justify-center gap-x-3 gap-y-1 mt-2">
      {payload.map((entry, i) => (
        <li key={i} className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
          <span className="w-2.5 h-2.5 rounded-full inline-block flex-shrink-0" style={{ background: entry.color }} />
          {entry.value}
        </li>
      ))}
    </ul>
  );
};

export default function SpendingPieChart() {
  const { state } = useFinance();
  const data = computeCategoryBreakdown(state.transactions);

  if (!data.length) {
    return (
      <div className="card p-5 flex items-center justify-center h-[280px] text-slate-400 text-sm">
        No expense data yet
      </div>
    );
  }

  return (
    <div className="card p-5 fade-up fade-up-3">
      <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
        Spending by Category
      </h3>
      <ResponsiveContainer width="100%" height={220}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="45%"
            innerRadius={55}
            outerRadius={80}
            paddingAngle={3}
            dataKey="value"
          >
            {data.map((entry) => (
              <Cell key={entry.name} fill={CATEGORY_COLORS[entry.name] || CATEGORY_COLORS.Other} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend content={renderLegend} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
