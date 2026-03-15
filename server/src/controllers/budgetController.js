import { Budget } from "../models/Budget.js";
import { Transaction } from "../models/Transaction.js";

export async function getBudgets(req, res) {
  const budgets = await Budget.find({ user: req.user.sub }).sort({ createdAt: -1 });
  res.json(budgets);
}

export async function createBudget(req, res) {
  const budget = await Budget.create({
    ...req.body,
    user: req.user.sub
  });
  res.status(201).json(budget);
}

export async function getBudgetPerformance(req, res) {
  const [budgets, transactions] = await Promise.all([
    Budget.find({ user: req.user.sub }),
    Transaction.find({ user: req.user.sub, type: "expense" })
  ]);

  const performance = budgets.map((budget) => {
    const spent = transactions
      .filter((transaction) => transaction.category === budget.category)
      .reduce((sum, transaction) => sum + transaction.amount, 0);

    return {
      id: budget._id,
      category: budget.category,
      limitAmount: budget.limitAmount,
      spent,
      remaining: budget.limitAmount - spent,
      status: spent > budget.limitAmount ? "over" : "within"
    };
  });

  res.json(performance);
}
