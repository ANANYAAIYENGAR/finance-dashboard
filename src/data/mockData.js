// ── Mock Transactions ────────────────────────────────────────────────────────
export const INITIAL_TRANSACTIONS = [
  { id: 1,  date: '2024-01-03', description: 'Salary',           category: 'Income',      amount: 5200,  type: 'income'  },
  { id: 2,  date: '2024-01-05', description: 'Rent',             category: 'Housing',     amount: -1500, type: 'expense' },
  { id: 3,  date: '2024-01-07', description: 'Grocery Store',    category: 'Food',        amount: -120,  type: 'expense' },
  { id: 4,  date: '2024-01-10', description: 'Netflix',          category: 'Utilities',   amount: -15,   type: 'expense' },
  { id: 5,  date: '2024-01-12', description: 'Freelance Work',   category: 'Income',      amount: 800,   type: 'income'  },
  { id: 6,  date: '2024-01-15', description: 'Gym Membership',   category: 'Health',      amount: -50,   type: 'expense' },
  { id: 7,  date: '2024-01-18', description: 'Restaurant',       category: 'Food',        amount: -65,   type: 'expense' },
  { id: 8,  date: '2024-01-20', description: 'Electric Bill',    category: 'Utilities',   amount: -90,   type: 'expense' },
  { id: 9,  date: '2024-01-22', description: 'Amazon Purchase',  category: 'Shopping',    amount: -210,  type: 'expense' },
  { id: 10, date: '2024-01-25', description: 'Bus Pass',         category: 'Transport',   amount: -45,   type: 'expense' },
  { id: 11, date: '2024-02-03', description: 'Salary',           category: 'Income',      amount: 5200,  type: 'income'  },
  { id: 12, date: '2024-02-05', description: 'Rent',             category: 'Housing',     amount: -1500, type: 'expense' },
  { id: 13, date: '2024-02-08', description: 'Pharmacy',         category: 'Health',      amount: -35,   type: 'expense' },
  { id: 14, date: '2024-02-10', description: 'Grocery Store',    category: 'Food',        amount: -145,  type: 'expense' },
  { id: 15, date: '2024-02-14', description: 'Valentine Dinner', category: 'Food',        amount: -95,   type: 'expense' },
  { id: 16, date: '2024-02-18', description: 'Consulting Fee',   category: 'Income',      amount: 1200,  type: 'income'  },
  { id: 17, date: '2024-02-20', description: 'Spotify',          category: 'Utilities',   amount: -10,   type: 'expense' },
  { id: 18, date: '2024-02-22', description: 'Clothing Store',   category: 'Shopping',    amount: -180,  type: 'expense' },
  { id: 19, date: '2024-02-25', description: 'Taxi',             category: 'Transport',   amount: -30,   type: 'expense' },
  { id: 20, date: '2024-03-03', description: 'Salary',           category: 'Income',      amount: 5200,  type: 'income'  },
  { id: 21, date: '2024-03-05', description: 'Rent',             category: 'Housing',     amount: -1500, type: 'expense' },
  { id: 22, date: '2024-03-09', description: 'Grocery Store',    category: 'Food',        amount: -130,  type: 'expense' },
  { id: 23, date: '2024-03-12', description: 'Doctor Visit',     category: 'Health',      amount: -80,   type: 'expense' },
  { id: 24, date: '2024-03-15', description: 'Side Project',     category: 'Income',      amount: 600,   type: 'income'  },
  { id: 25, date: '2024-03-18', description: 'Internet Bill',    category: 'Utilities',   amount: -60,   type: 'expense' },
  { id: 26, date: '2024-03-20', description: 'Online Shopping',  category: 'Shopping',    amount: -155,  type: 'expense' },
  { id: 27, date: '2024-03-24', description: 'Uber',             category: 'Transport',   amount: -25,   type: 'expense' },
  { id: 28, date: '2024-03-28', description: 'Book Store',       category: 'Shopping',    amount: -40,   type: 'expense' },
];

// ── Balance Trend (monthly) ───────────────────────────────────────────────────
export const BALANCE_TREND = [
  { month: 'Aug', balance: 8200 },
  { month: 'Sep', balance: 9100 },
  { month: 'Oct', balance: 8600 },
  { month: 'Nov', balance: 10200 },
  { month: 'Dec', balance: 9500 },
  { month: 'Jan', balance: 11350 },
  { month: 'Feb', balance: 12980 },
  { month: 'Mar', balance: 14210 },
];

// ── Categories with colors ────────────────────────────────────────────────────
export const CATEGORY_COLORS = {
  Housing:   '#6366f1',
  Food:      '#f59e0b',
  Utilities: '#3b82f6',
  Health:    '#10b981',
  Shopping:  '#f43f5e',
  Transport: '#8b5cf6',
  Income:    '#14b8a6',
  Other:     '#94a3b8',
};

export const ROLES = ['viewer', 'admin'];

export const CATEGORIES = ['Housing', 'Food', 'Utilities', 'Health', 'Shopping', 'Transport', 'Other'];
