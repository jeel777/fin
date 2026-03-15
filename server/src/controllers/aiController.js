import { Transaction } from "../models/Transaction.js";
import { Budget } from "../models/Budget.js";
import { PortfolioHolding } from "../models/PortfolioHolding.js";
import { indianStockIdeas } from "../data/indianMarketData.js";
import { generateFinanceInsight, generatePortfolioInsight } from "../services/openaiService.js";

function buildFallbackInsight(prompt, transactions) {
  const expenses = transactions.filter((item) => item.type === "expense");
  const income = transactions.filter((item) => item.type === "income");

  const totalExpenses = expenses.reduce((sum, item) => sum + item.amount, 0);
  const totalIncome = income.reduce((sum, item) => sum + item.amount, 0);

  const highestExpense = expenses.sort((a, b) => b.amount - a.amount)[0];

  return {
    prompt,
    reply: [
      `You currently have ${transactions.length} tracked transactions.`,
      `Total income is INR ${totalIncome.toFixed(2)} and total expenses are INR ${totalExpenses.toFixed(2)}.`,
      highestExpense
        ? `Your biggest recorded expense is "${highestExpense.title}" in ${highestExpense.category} for INR ${highestExpense.amount.toFixed(2)}.`
        : "No expense records are available yet.",
      "Next step: connect a real LLM provider and feed structured summaries instead of raw records."
    ].join(" ")
  };
}

function buildFallbackPortfolioInsight({ holdings, totalIncome, totalExpenses, prompt }) {
  const monthlySurplus = Math.max(totalIncome - totalExpenses, 0);
  const suggestedInvestment = monthlySurplus * 0.25;
  const topHolding = [...holdings].sort((a, b) => b.currentValue - a.currentValue)[0];

  return {
    prompt,
    reply: [
      `This India-only portfolio view tracks ${holdings.length} holdings.`,
      `Based on recorded income of INR ${totalIncome.toFixed(2)} and expenses of INR ${totalExpenses.toFixed(2)}, your current monthly surplus is INR ${monthlySurplus.toFixed(2)}.`,
      `A cautious starting point is to invest around INR ${suggestedInvestment.toFixed(2)} per month and keep the rest as cash buffer.`,
      topHolding
        ? `Your biggest current position is ${topHolding.companyName} in the ${topHolding.sector} sector.`
        : "You have not added any stock holdings yet.",
      "Use the sector ideas as research starting points for Indian equities, not as live trading signals."
    ].join(" ")
  };
}

export async function generateAiInsight(req, res) {
  const { prompt } = req.body;
  const [transactions, budgets] = await Promise.all([
    Transaction.find({ user: req.user.sub }).sort({ transactionDate: -1 }).limit(20),
    Budget.find({ user: req.user.sub })
  ]);

  const budgetHealth = budgets.map((budget) => ({
    category: budget.category,
    limitAmount: budget.limitAmount,
    period: budget.period
  }));

  const promptText = prompt || "Give me a financial summary";
  const modelReply = await generateFinanceInsight({
    prompt: promptText,
    transactions,
    budgetHealth
  });

  const insight = modelReply
    ? { prompt: promptText, reply: modelReply }
    : buildFallbackInsight(promptText, transactions);

  res.json(insight);
}

export async function generatePortfolioAiInsight(req, res) {
  const { prompt } = req.body;
  const [transactions, holdings] = await Promise.all([
    Transaction.find({ user: req.user.sub }).sort({ transactionDate: -1 }).limit(50),
    PortfolioHolding.find({ user: req.user.sub }).sort({ purchaseDate: -1 })
  ]);

  const totalIncome = transactions
    .filter((item) => item.type === "income")
    .reduce((sum, item) => sum + item.amount, 0);
  const totalExpenses = transactions
    .filter((item) => item.type === "expense")
    .reduce((sum, item) => sum + item.amount, 0);

  const portfolioSummary = holdings.reduce(
    (acc, holding) => {
      const investedAmount = holding.quantity * holding.buyPrice;
      const currentValue = holding.quantity * holding.currentPrice;

      acc.totalInvested += investedAmount;
      acc.currentValue += currentValue;
      return acc;
    },
    {
      totalInvested: 0,
      currentValue: 0
    }
  );

  const promptText =
    prompt || "Suggest how much I should invest monthly in Indian stocks based on my finances.";
  const modelReply = await generatePortfolioInsight({
    prompt: promptText,
    incomeSummary: { totalIncome },
    expenseSummary: { totalExpenses },
    portfolioSummary,
    holdings,
    marketIdeas: indianStockIdeas
  });

  const insight = modelReply
    ? { prompt: promptText, reply: modelReply }
    : buildFallbackPortfolioInsight({
        holdings: holdings.map((holding) => ({
          companyName: holding.companyName,
          currentValue: holding.quantity * holding.currentPrice,
          sector: holding.sector
        })),
        totalIncome,
        totalExpenses,
        prompt: promptText
      });

  res.json(insight);
}
