import { Router } from "express";
import { requireAuth } from "../middleware/authMiddleware.js";
import {
  createPortfolioHolding,
  getIndianMarketIdeas,
  getPortfolioHoldings,
  getPortfolioOverview
} from "../controllers/portfolioController.js";

const router = Router();

router.use(requireAuth);
router.get("/", getPortfolioHoldings);
router.post("/", createPortfolioHolding);
router.get("/overview", getPortfolioOverview);
router.get("/ideas", getIndianMarketIdeas);

export default router;
