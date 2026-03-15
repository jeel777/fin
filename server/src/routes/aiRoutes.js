import { Router } from "express";
import { generateAiInsight, generatePortfolioAiInsight } from "../controllers/aiController.js";
import { requireAuth } from "../middleware/authMiddleware.js";

const router = Router();

router.use(requireAuth);
router.post("/insights", generateAiInsight);
router.post("/portfolio-insights", generatePortfolioAiInsight);

export default router;
