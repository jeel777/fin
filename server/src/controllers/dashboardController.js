import { Transaction } from "../models/Transaction.js";

export async function getDashboardSummary(req, res) {
  const transactions = await Transaction.find({ user: req.user.sub });

  const summary = transactions.reduce(
    (acc, transaction) => {
      if (transaction.type === "income") {
        acc.totalIncome += transaction.amount;
      } else {
        acc.totalExpenses += transaction.amount;
      }

      const currentCategoryTotal = acc.categoryBreakdown[transaction.category] || 0;
      acc.categoryBreakdown[transaction.category] = currentCategoryTotal + transaction.amount;
      return acc;
    },
    {
      totalIncome: 0,
      totalExpenses: 0,
      balance: 0,
      categoryBreakdown: {}
    }
  );

  summary.balance = summary.totalIncome - summary.totalExpenses;

  res.json(summary);
}

export async function getChartData(req, res) {
  const transactions = await Transaction.find({ user: req.user.sub }).sort({ transactionDate: 1 });

  const monthlyMap = new Map();
  for (const transaction of transactions) {
    const date = new Date(transaction.transactionDate);
    const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
    const current = monthlyMap.get(monthKey) || {
      month: monthKey,
      income: 0,
      expenses: 0
    };

    if (transaction.type === "income") {
      current.income += transaction.amount;
    } else {
      current.expenses += transaction.amount;
    }

    monthlyMap.set(monthKey, current);
  }

  const categoryData = Object.entries(
    transactions.reduce((acc, transaction) => {
      if (transaction.type !== "expense") {
        return acc;
      }

      acc[transaction.category] = (acc[transaction.category] || 0) + transaction.amount;
      return acc;
    }, {})
  ).map(([category, amount]) => ({ category, amount }));

  res.json({
    monthly: Array.from(monthlyMap.values()),
    categories: categoryData
  });
}
