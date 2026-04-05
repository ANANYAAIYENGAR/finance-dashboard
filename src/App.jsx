import { FinanceProvider } from './context/FinanceContext';
import Navbar from './components/layout/Navbar';
import SummaryCards from './components/ui/SummaryCards';
import BalanceTrendChart from './components/charts/BalanceTrendChart';
import SpendingPieChart from './components/charts/SpendingPieChart';
import TransactionsTable from './components/transactions/TransactionsTable';
import InsightsSection from './components/insights/InsightsSection';

function Dashboard() {
  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">

        {/* Summary cards */}
        <section>
          <h2 className="text-base font-semibold text-slate-700 dark:text-slate-200 mb-4">Overview</h2>
          <SummaryCards />
        </section>

        {/* Charts row */}
        <section>
          <h2 className="text-base font-semibold text-slate-700 dark:text-slate-200 mb-4">Visualizations</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <BalanceTrendChart />
            <SpendingPieChart />
          </div>
        </section>

        {/* Insights */}
        <section>
          <InsightsSection />
        </section>

        {/* Transactions */}
        <section>
          <TransactionsTable />
        </section>

      </main>
    </div>
  );
}

export default function App() {
  return (
    <FinanceProvider>
      <Dashboard />
    </FinanceProvider>
  );
}
