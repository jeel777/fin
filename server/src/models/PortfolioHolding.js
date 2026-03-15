import mongoose from "mongoose";

const portfolioHoldingSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    symbol: {
      type: String,
      required: true,
      trim: true,
      uppercase: true
    },
    companyName: {
      type: String,
      required: true,
      trim: true
    },
    sector: {
      type: String,
      required: true,
      trim: true
    },
    exchange: {
      type: String,
      enum: ["NSE", "BSE"],
      default: "NSE"
    },
    quantity: {
      type: Number,
      required: true
    },
    buyPrice: {
      type: Number,
      required: true
    },
    currentPrice: {
      type: Number,
      required: true
    },
    purchaseDate: {
      type: Date,
      required: true
    },
    thesis: {
      type: String,
      default: ""
    }
  },
  {
    timestamps: true
  }
);

export const PortfolioHolding = mongoose.model("PortfolioHolding", portfolioHoldingSchema);
