// Format currency
export const formatCurrency = (amount, showSign = false) => {
  const abs = Math.abs(amount);
  const formatted = new Intl.NumberFormat('en-US', {
    style: 'currency', currency: 'USD', minimumFractionDigits: 0,
  }).format(abs);
  if (showSign && amount > 0) return `+${formatted}`;
  if (amount < 0) return `-${formatted}`;
  return formatted;
};

// Format date nicely
export const formatDate = (dateStr) => {
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
  });
};

// Compute summary stats from transactions
export const computeStats = (transactions) => {
  const income   = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const expenses = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + Math.abs(t.amount), 0);
  const balance  = income - expenses;
  return { income, expenses, balance };
};

// Compute spending by category (expense only)
export const computeCategoryBreakdown = (transactions) => {
  const map = {};
  transactions
    .filter(t => t.type === 'expense')
    .forEach(t => {
      map[t.category] = (map[t.category] || 0) + Math.abs(t.amount);
    });
  return Object.entries(map)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);
};

// Compute monthly summary (income vs expense)
export const computeMonthlyComparison = (transactions) => {
  const map = {};
  transactions.forEach(t => {
    const month = t.date.slice(0, 7); // "2024-01"
    if (!map[month]) map[month] = { month, income: 0, expenses: 0 };
    if (t.type === 'income') map[month].income += t.amount;
    else map[month].expenses += Math.abs(t.amount);
  });
  return Object.values(map)
    .sort((a, b) => a.month.localeCompare(b.month))
    .map(m => ({
      ...m,
      label: new Date(m.month + '-01').toLocaleDateString('en-US', { month: 'short', year: '2-digit' }),
    }));
};

// Apply filters & sorting
export const applyFilters = (transactions, filters) => {
  let result = [...transactions];
  if (filters.search) {
    const q = filters.search.toLowerCase();
    result = result.filter(t =>
      t.category.toLowerCase().includes(q) ||
      t.description.toLowerCase().includes(q)
    );
  }
  if (filters.type !== 'all') {
    result = result.filter(t => t.type === filters.type);
  }
  result.sort((a, b) => {
    if (filters.sortBy === 'date') {
      return filters.sortDir === 'desc'
        ? b.date.localeCompare(a.date)
        : a.date.localeCompare(b.date);
    } else {
      return filters.sortDir === 'desc'
        ? Math.abs(b.amount) - Math.abs(a.amount)
        : Math.abs(a.amount) - Math.abs(b.amount);
    }
  });
  return result;
};
