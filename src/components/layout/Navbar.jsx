import { Moon, Sun, TrendingUp } from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';
import { ROLES } from '../../data/mockData';

export default function Navbar() {
  const { state, dispatch } = useFinance();

  return (
    <header className="sticky top-0 z-30 bg-white/80 dark:bg-slate-950/80 backdrop-blur border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">

        {/* Logo */}
        <div className="flex items-center gap-2 font-semibold text-lg">
          <div className="w-8 h-8 rounded-xl bg-brand-500 flex items-center justify-center">
            <TrendingUp size={16} className="text-white" />
          </div>
          <span className="hidden sm:block text-slate-800 dark:text-white tracking-tight">
            Fin<span className="text-brand-500">Flow</span>
          </span>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-2">
          {/* Role switcher */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400 hidden sm:block">Role:</span>
            <select
              value={state.role}
              onChange={e => dispatch({ type: 'SET_ROLE', payload: e.target.value })}
              className="input !w-auto text-xs py-1.5 px-2 cursor-pointer"
            >
              {ROLES.map(r => (
                <option key={r} value={r}>{r.charAt(0).toUpperCase() + r.slice(1)}</option>
              ))}
            </select>
          </div>

          {/* Role badge */}
          <span className={`hidden sm:flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full ${
            state.role === 'admin'
              ? 'bg-brand-100 text-brand-700 dark:bg-brand-900/30 dark:text-brand-400'
              : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
          }`}>
            {state.role === 'admin' ? '● Admin' : '◎ Viewer'}
          </span>

          {/* Dark mode */}
          <button
            onClick={() => dispatch({ type: 'TOGGLE_DARK' })}
            className="btn-ghost !px-2"
            aria-label="Toggle dark mode"
          >
            {state.darkMode ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </div>
      </div>
    </header>
  );
}
