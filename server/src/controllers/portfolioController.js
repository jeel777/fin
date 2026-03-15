import { PortfolioHolding } from "../models/PortfolioHolding.js";
import { indianStockIdeas } from "../data/indianMarketData.js";

function serializeHolding(holding) {
  const investedAmount = holding.quantity * holding.buyPrice;
  const currentValue = holding.quantity * holding.currentPrice;
  const profitLoss = currentValue - investedAmount;
  const profitLossPercent = investedAmount ? (profitLoss / investedAmount) * 100 : 0;

  return {
    _id: holding._id,
    symbol: holding.symbol,
    companyName: holding.companyName,
    sector: holding.sector,
    exchange: holding.exchange,
    quantity: holding.quantity,
    buyPrice: holding.buyPrice,
    currentPrice: holding.currentPrice,
    purchaseDate: holding.purchaseDate,
    thesis: holding.thesis,
    investedAmount,
    currentValue,
    profitLoss,
    profitLossPercent
  };
}

export async function getPortfolioHoldings(req, res) {
  const holdings = await PortfolioHolding.find({ user: req.user.sub }).sort({
    purchaseDate: -1,
    createdAt: -1
  });

  res.json(holdings.map(serializeHolding));
}

export async function createPortfolioHolding(req, res) {
  const holding = await PortfolioHolding.create({
    ...req.body,
    user: req.user.sub
  });

  res.status(201).json(serializeHolding(holding));
}

export async function getPortfolioOverview(req, res) {
  const holdings = await PortfolioHolding.find({ user: req.user.sub });
  const summary = holdings.map(serializeHolding).reduce(
    (acc, holding) => {
      acc.totalInvested += holding.investedAmount;
      acc.currentValue += holding.currentValue;
      acc.totalProfitLoss += holding.profitLoss;

      acc.sectorAllocation[holding.sector] = (acc.sectorAllocation[holding.sector] || 0) + holding.currentValue;
      return acc;
    },
    {
      totalInvested: 0,
      currentValue: 0,
      totalProfitLoss: 0,
      sectorAllocation: {}
    }
  );

  summary.totalProfitLossPercent = summary.totalInvested
    ? (summary.totalProfitLoss / summary.totalInvested) * 100
    : 0;

  res.json(summary);
}

export function getIndianMarketIdeas(_req, res) {
  res.json(indianStockIdeas);
}
