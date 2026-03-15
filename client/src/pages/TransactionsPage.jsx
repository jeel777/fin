import { formatCurrency } from "../utils/currency";

export function TransactionsPage({
  session,
  transactionForm,
  setTransactionForm,
  transactions,
  onTransactionSubmit
}) {
  return (
    <>
      <section className="content-grid">
        <div className="card">
          <p className="eyebrow">Transactions</p>
          <h2>Add Transaction</h2>
          <p className="section-copy">
            {session
              ? "Log income and expenses here."
              : "Log in first to start adding transactions to your account."}
          </p>
          <form className="transaction-form" onSubmit={onTransactionSubmit}>
            <input
              placeholder="Title"
              value={transactionForm.title}
              onChange={(event) => setTransactionForm({ ...transactionForm, title: event.target.value })}
              required
            />
            <input
              placeholder="Amount (INR)"
              type="number"
              min="0"
              step="0.01"
              value={transactionForm.amount}
              onChange={(event) => setTransactionForm({ ...transactionForm, amount: event.target.value })}
              required
            />
            <select
              value={transactionForm.type}
              onChange={(event) => setTransactionForm({ ...transactionForm, type: event.target.value })}
            >
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
            <input
              placeholder="Category"
              value={transactionForm.category}
              onChange={(event) => setTransactionForm({ ...transactionForm, category: event.target.value })}
              required
            />
            <input
              type="date"
              value={transactionForm.transactionDate}
              onChange={(event) =>
                setTransactionForm({ ...transactionForm, transactionDate: event.target.value })
              }
              required
            />
            <textarea
              placeholder="Note"
              value={transactionForm.note}
              onChange={(event) => setTransactionForm({ ...transactionForm, note: event.target.value })}
              rows="3"
            />
            <button type="submit" disabled={!session}>
              Save transaction
            </button>
          </form>
        </div>

        <div className="card">
          <p className="eyebrow">History</p>
          <h2>Recent Transactions</h2>
          <div className="transaction-list">
            {transactions.length === 0 ? (
              <p className="empty-state">No transactions yet. Add your first one to populate the dashboard.</p>
            ) : (
              transactions.map((transaction) => (
                <article className="transaction-item" key={transaction._id}>
                  <div>
                    <h3>{transaction.title}</h3>
                    <p>
                      {transaction.category} • {new Date(transaction.transactionDate).toLocaleDateString()}
                    </p>
                  </div>
                  <strong className={transaction.type === "income" ? "income" : "expense"}>
                    {transaction.type === "income" ? "+" : "-"}
                    {formatCurrency(transaction.amount)}
                  </strong>
                </article>
              ))
            )}
          </div>
        </div>
      </section>
    </>
  );
}
