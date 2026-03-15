import { formatCurrency } from "../utils/currency";

export function BudgetsPage({ session, budgetForm, setBudgetForm, budgets, onBudgetSubmit }) {
  return (
    <section className="content-grid">
      <div className="card">
        <p className="eyebrow">Budgets</p>
        <h2>Create Budget</h2>
        <p className="section-copy">
          {session
            ? "Set category targets and compare them against your spending."
            : "Log in first to create budgets for your account."}
        </p>
        <form className="transaction-form" onSubmit={onBudgetSubmit}>
          <input
            placeholder="Category"
            value={budgetForm.category}
            onChange={(event) => setBudgetForm({ ...budgetForm, category: event.target.value })}
            required
          />
          <input
            placeholder="Limit amount (INR)"
            type="number"
            min="0"
            step="0.01"
            value={budgetForm.limitAmount}
            onChange={(event) => setBudgetForm({ ...budgetForm, limitAmount: event.target.value })}
            required
          />
          <select
            value={budgetForm.period}
            onChange={(event) => setBudgetForm({ ...budgetForm, period: event.target.value })}
          >
            <option value="monthly">Monthly</option>
            <option value="weekly">Weekly</option>
          </select>
          <button type="submit" disabled={!session}>
            Save budget
          </button>
        </form>
      </div>

      <div className="card">
        <p className="eyebrow">Performance</p>
        <h2>Budget Tracking</h2>
        <div className="budget-list">
          {budgets.length === 0 ? (
            <p className="empty-state">No budgets yet. Create one to compare limits against spending.</p>
          ) : (
            budgets.map((budget) => (
              <article className="budget-item" key={budget.id}>
                <div>
                  <h3>{budget.category}</h3>
                  <p>
                    Limit {formatCurrency(budget.limitAmount)} • Spent {formatCurrency(budget.spent)}
                  </p>
                </div>
                <strong className={budget.status === "over" ? "expense" : "income"}>
                  {formatCurrency(budget.remaining)} left
                </strong>
              </article>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
