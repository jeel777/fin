import OpenAI from "openai";

let clientInstance;

function getClient() {
  if (!process.env.OPENAI_API_KEY) {
    return null;
  }

  if (!clientInstance) {
    clientInstance = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    });
  }

  return clientInstance;
}

export async function generateFinanceInsight({ prompt, transactions, budgetHealth }) {
  const client = getClient();

  if (!client) {
    return null;
  }

  const model = process.env.OPENAI_MODEL || "gpt-5";
  const transactionDigest = transactions.map((item) => ({
    title: item.title,
    amount: item.amount,
    type: item.type,
    category: item.category,
    transactionDate: item.transactionDate
  }));

  const response = await client.responses.create({
    model,
    reasoning: { effort: "low" },
    instructions:
      "You are a finance assistant inside a personal finance dashboard. Give concise, practical, non-legal, non-tax professional guidance. Use the supplied transaction and budget summary only.",
    input: [
      {
        role: "user",
        content: [
          {
            type: "input_text",
            text: JSON.stringify({
              prompt,
              budgetHealth,
              recentTransactions: transactionDigest
            })
          }
        ]
      }
    ]
  });

  return response.output_text;
}

export async function generatePortfolioInsight({
  prompt,
  incomeSummary,
  expenseSummary,
  portfolioSummary,
  holdings,
  marketIdeas
}) {
  const client = getClient();

  if (!client) {
    return null;
  }

  const model = process.env.OPENAI_MODEL || "gpt-5";
  const response = await client.responses.create({
    model,
    reasoning: { effort: "low" },
    instructions:
      "You are an Indian stock market portfolio assistant. Keep all money in INR. Do not claim live prices. Use only the supplied portfolio, income, expense, and Indian market idea data. Provide cautious educational guidance, not guaranteed returns.",
    input: [
      {
        role: "user",
        content: [
          {
            type: "input_text",
            text: JSON.stringify({
              prompt,
              incomeSummary,
              expenseSummary,
              portfolioSummary,
              holdings,
              indianMarketIdeas: marketIdeas
            })
          }
        ]
      }
    ]
  });

  return response.output_text;
}
