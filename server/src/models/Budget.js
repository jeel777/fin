import mongoose from "mongoose";

const budgetSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    category: {
      type: String,
      required: true,
      trim: true
    },
    limitAmount: {
      type: Number,
      required: true
    },
    period: {
      type: String,
      enum: ["monthly", "weekly"],
      default: "monthly"
    }
  },
  {
    timestamps: true
  }
);

export const Budget = mongoose.model("Budget", budgetSchema);
