💰 FinFlow — Finance Dashboard
A clean, modern, and interactive Finance Dashboard built with React, Tailwind CSS, and Recharts. This is a frontend-only project with mock data, role-based access control, dark mode, and persistent state.

🚀 Live Features

Dashboard Overview — Summary cards for Balance, Income & Expenses
Charts — Line chart (balance trend) + Donut chart (spending by category)
Transactions Table — Searchable, filterable, sortable transaction list
Role-Based Access — Viewer (read-only) vs Admin (full CRUD)
Insights — Top spending category, monthly comparison, savings rate
Dark Mode — Toggle between light and dark themes
Persistent State — Data saved to localStorage across sessions
Responsive — Works on mobile, tablet, and desktop


🛠️ Tech Stack
ToolPurposeReact 18UI frameworkViteBuild tool & dev serverTailwind CSSUtility-first stylingRechartsChart visualizationsLucide ReactIcon libraryReact Context + useReducerState managementlocalStorageData persistence

📦 Setup Instructions
Prerequisites

Node.js v16+ installed
npm v7+ installed

Steps
bash# 1. Extract the zip and navigate into the project
cd finance-dashboard

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev

# 4. Open in browser
# http://localhost:5173
Build for Production
bashnpm run build
npm run preview

🗂️ Folder Structure
finance-dashboard/
├── index.html                  # HTML entry point
├── vite.config.js              # Vite configuration
├── tailwind.config.js          # Tailwind CSS configuration
├── postcss.config.js           # PostCSS configuration
├── package.json                # Project dependencies
└── src/
    ├── main.jsx                # React DOM entry point
    ├── App.jsx                 # Root component & layout
    ├── index.css               # Global styles & utility classes
    ├── data/
    │   └── mockData.js         # Mock transactions, chart data, constants
    ├── context/
    │   └── FinanceContext.jsx  # Global state (Context + useReducer)
    ├── utils/
    │   └── helpers.js          # Pure utility/helper functions
    └── components/
        ├── layout/
        │   └── Navbar.jsx              # Top navigation bar
        ├── ui/
        │   └── SummaryCards.jsx        # Balance / Income / Expense cards
        ├── charts/
        │   ├── BalanceTrendChart.jsx   # Line chart
        │   └── SpendingPieChart.jsx    # Donut/pie chart
        ├── transactions/
        │   ├── TransactionsTable.jsx   # Table with search/filter/sort
        │   └── TransactionModal.jsx    # Add/Edit modal form
        └── insights/
            └── InsightsSection.jsx     # Insights cards + bar chart

🧠 State Management Approach
State is managed using React Context + useReducer — a lightweight, built-in alternative to Redux.
Global State Shape
js{
  transactions: [...],       // All transaction records
  role: 'viewer' | 'admin',  // Current user role
  darkMode: false,           // Theme preference
  filters: {
    search: '',              // Search query
    type: 'all',             // income | expense | all
    sortBy: 'date',          // date | amount
    sortDir: 'desc'          // asc | desc
  }
}
Actions
ActionDescriptionSET_ROLESwitch between viewer and adminTOGGLE_DARKToggle dark/light modeSET_FILTERUpdate search, filter, or sortADD_TRANSACTIONAdd a new transactionEDIT_TRANSACTIONUpdate an existing transactionDELETE_TRANSACTIONRemove a transaction
All state changes are persisted to localStorage automatically so data survives page refreshes.

🔐 Role-Based Access Control (RBAC)
Roles are simulated on the frontend — no backend required.
FeatureViewerAdminView dashboard & charts✅✅View transactions✅✅Search, filter, sort✅✅Add transaction❌✅Edit transaction❌✅Delete transaction❌✅
Switch roles using the dropdown in the top navigation bar.

📊 Features in Detail
1. Dashboard Overview
Three summary cards display real-time computed totals from the transactions list:

Total Balance = Income − Expenses
Total Income = Sum of all income transactions
Total Expenses = Sum of all expense transactions

2. Charts

Balance Trend (Line Chart) — Shows 8-month historical balance with a gradient line and custom tooltip
Spending Breakdown (Donut Chart) — Visual split of expenses by category with color-coded legend

3. Transactions Table

Search by description or category
Filter by type (All / Income / Expense)
Sort by Date or Amount (ascending/descending)
Admin users see Edit ✏️ and Delete 🗑️ buttons per row
Empty state shown when no results match

4. Add/Edit Modal (Admin only)

Form fields: Type, Description, Amount, Category, Date
Client-side validation with inline error messages
Dispatches to global state on submit

5. Insights

Top Spending Category — Highest expense category by total amount
Monthly Spending Trend — % change in expenses vs previous month
Savings Rate — (Income − Expenses) / Income × 100 for the latest month
Monthly Bar Chart — Side-by-side income vs expenses per month

6. Dark Mode

Toggle via the moon/sun icon in the navbar
Applied via Tailwind's dark: class variant on <html>
Preference saved in localStorage


🎨 Design Decisions

Font: Sora (display) + JetBrains Mono (numbers) — chosen for clarity and a modern feel
Color Palette: Teal (brand-500: #14b8a6) as the primary accent — conveys finance/trust
Card-based layout with subtle borders and shadows for visual hierarchy
Fade-up animations on page load for a polished feel
Category color coding consistent across pie chart, table badges, and insight cards
Responsive grid collapses from 3-column → 1-column on mobile


⚠️ Edge Cases Handled

Empty transaction list → empty state UI with prompt to add
No search results → "No transactions found" message
Zero income → savings rate shows 0% safely (no divide-by-zero)
Single month of data → monthly comparison skipped gracefully
Viewer tries to edit → buttons are hidden (not just disabled)
Form validation → amount must be positive, description and date required


📝 Mock Data

28 transactions across January–March 2024
8-month balance trend from August 2023 to March 2024
7 expense categories: Housing, Food, Utilities, Health, Shopping, Transport, Other
All data lives in src/data/mockData.js and can be freely modified


🔮 Possible Future Enhancements

Export transactions to CSV
Date range filter
Budget goals per category
Notifications for overspending
Backend/API integration
Authentication with real user sessions


👨‍💻 Author
Built as a frontend assignment demonstrating React best practices, component modularity, state management, and UI/UX design.