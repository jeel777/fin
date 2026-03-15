import { StatCard } from "../components/StatCard";
import { ChartsPanel } from "../components/ChartsPanel";
import { formatCurrency } from "../utils/currency";

export function OverviewPage({ session, summary, chartData }) {
  return (
    <>
      <section className="page-intro">
        <div className="card intro-card">
          <p className="eyebrow">Overview</p>
          <h2>Financial command center</h2>
          <p className="section-copy">
            {session
              ? "See your balance, cash flow, and expense mix at a glance."
              : "Create an account or log in to unlock the live finance dashboard."}
          </p>
        </div>
      </section>

      <section className="stats-grid">
        <StatCard label="Balance" value={formatCurrency(summary.balance)} />
        <StatCard label="Income" value={formatCurrency(summary.totalIncome)} />
        <StatCard label="Expenses" value={formatCurrency(summary.totalExpenses)} />
      </section>

      <ChartsPanel chartData={chartData} />
    </>
  );
}
