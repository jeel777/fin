import { Router } from "express";
import { getChartData, getDashboardSummary } from "../controllers/dashboardController.js";
import { requireAuth } from "../middleware/authMiddleware.js";

const router = Router();

router.use(requireAuth);
router.get("/summary", getDashboardSummary);
router.get("/charts", getChartData);

export default router;
