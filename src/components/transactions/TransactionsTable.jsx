import { useState } from 'react';
import { Search, Plus, ArrowUpDown, Pencil, Trash2, ArrowUp, ArrowDown } from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';
import { applyFilters, formatCurrency, formatDate } from '../../utils/helpers';
import { CATEGORY_COLORS } from '../../data/mockData';
import TransactionModal from './TransactionModal';

export default function TransactionsTable() {
  const { state, dispatch } = useFinance();
  const [modalOpen, setModalOpen] = useState(false);
  const [editData, setEditData] = useState(null);

  const isAdmin = state.role === 'admin';
  const { filters } = state;
  const filtered = applyFilters(state.transactions, filters);

  const setFilter = (patch) => dispatch({ type: 'SET_FILTER', payload: patch });

  const toggleSort = (field) => {
    if (filters.sortBy === field) {
      setFilter({ sortDir: filters.sortDir === 'desc' ? 'asc' : 'desc' });
    } else {
      setFilter({ sortBy: field, sortDir: 'desc' });
    }
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this transaction?')) {
      dispatch({ type: 'DELETE_TRANSACTION', payload: id });
    }
  };

  const openEdit = (tx) => { setEditData(tx); setModalOpen(true); };
  const openAdd  = ()   => { setEditData(null); setModalOpen(true); };

  const SortIcon = ({ field }) => {
    if (filters.sortBy !== field) return <ArrowUpDown size={12} className="text-slate-400" />;
    return filters.sortDir === 'desc'
      ? <ArrowDown size={12} className="text-brand-500" />
      : <ArrowUp   size={12} className="text-brand-500" />;
  };

  return (
    <div className="card fade-up fade-up-4">
      {/* Header + controls */}
      <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center gap-3">
        <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300 flex-1">Transactions</h3>

        <div className="flex flex-wrap gap-2">
          {/* Search */}
          <div className="relative">
            <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              className="input !pl-8 w-44"
              placeholder="Search..."
              value={filters.search}
              onChange={e => setFilter({ search: e.target.value })}
            />
          </div>

          {/* Type filter */}
          <select
            className="input !w-auto"
            value={filters.type}
            onChange={e => setFilter({ type: e.target.value })}
          >
            <option value="all">All</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>

          {/* Add (admin only) */}
          {isAdmin && (
            <button onClick={openAdd} className="btn-primary">
              <Plus size={14} /> Add
            </button>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-slate-400">
            <Search size={32} className="mb-2 opacity-40" />
            <p className="text-sm">No transactions found</p>
            {isAdmin && (
              <button onClick={openAdd} className="btn-primary mt-4">
                <Plus size={14} /> Add your first transaction
              </button>
            )}
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs text-slate-400 uppercase tracking-wider border-b border-slate-100 dark:border-slate-800">
                <th className="px-5 py-3 text-left font-medium">
                  <button onClick={() => toggleSort('date')} className="flex items-center gap-1 hover:text-slate-600">
                    Date <SortIcon field="date" />
                  </button>
                </th>
                <th className="px-5 py-3 text-left font-medium">Description</th>
                <th className="px-5 py-3 text-left font-medium hidden sm:table-cell">Category</th>
                <th className="px-5 py-3 text-left font-medium hidden md:table-cell">Type</th>
                <th className="px-5 py-3 text-right font-medium">
                  <button onClick={() => toggleSort('amount')} className="flex items-center gap-1 ml-auto hover:text-slate-600">
                    Amount <SortIcon field="amount" />
                  </button>
                </th>
                {isAdmin && <th className="px-5 py-3 text-right font-medium">Actions</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 dark:divide-slate-800/50">
              {filtered.map(tx => (
                <tr key={tx.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                  <td className="px-5 py-3.5 text-slate-500 whitespace-nowrap font-mono text-xs">
                    {formatDate(tx.date)}
                  </td>
                  <td className="px-5 py-3.5 font-medium text-slate-700 dark:text-slate-200">
                    {tx.description}
                  </td>
                  <td className="px-5 py-3.5 hidden sm:table-cell">
                    <span
                      className="px-2 py-0.5 rounded-full text-xs font-medium"
                      style={{
                        background: (CATEGORY_COLORS[tx.category] || '#94a3b8') + '22',
                        color: CATEGORY_COLORS[tx.category] || '#94a3b8',
                      }}
                    >
                      {tx.category}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 hidden md:table-cell">
                    <span className={tx.type === 'income' ? 'badge-income' : 'badge-expense'}>
                      {tx.type === 'income' ? '↑' : '↓'} {tx.type}
                    </span>
                  </td>
                  <td className={`px-5 py-3.5 text-right font-mono font-semibold ${
                    tx.type === 'income' ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-500 dark:text-rose-400'
                  }`}>
                    {formatCurrency(tx.amount, true)}
                  </td>
                  {isAdmin && (
                    <td className="px-5 py-3.5 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button onClick={() => openEdit(tx)} className="btn-ghost !px-2 !py-1" title="Edit">
                          <Pencil size={13} />
                        </button>
                        <button onClick={() => handleDelete(tx.id)} className="btn-ghost !px-2 !py-1 hover:!text-rose-500" title="Delete">
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Count */}
      {filtered.length > 0 && (
        <div className="px-5 py-3 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-400">
          {filtered.length} transaction{filtered.length !== 1 ? 's' : ''} shown
        </div>
      )}

      {/* Modal */}
      <TransactionModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        editData={editData}
      />
    </div>
  );
}
