import { Router } from "express";
import { createBudget, getBudgetPerformance, getBudgets } from "../controllers/budgetController.js";
import { requireAuth } from "../middleware/authMiddleware.js";

const router = Router();

router.use(requireAuth);
router.get("/", getBudgets);
router.post("/", createBudget);
router.get("/performance", getBudgetPerformance);

export default router;
