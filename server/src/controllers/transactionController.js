import { Transaction } from "../models/Transaction.js";

export async function getTransactions(req, res) {
  const transactions = await Transaction.find({ user: req.user.sub }).sort({
    transactionDate: -1,
    createdAt: -1
  });
  res.json(transactions);
}

export async function createTransaction(req, res) {
  const transaction = await Transaction.create({
    ...req.body,
    user: req.user.sub
  });
  res.status(201).json(transaction);
}
