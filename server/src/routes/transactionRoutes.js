import { Router } from "express";
import { createTransaction, getTransactions } from "../controllers/transactionController.js";
import { requireAuth } from "../middleware/authMiddleware.js";

const router = Router();

router.use(requireAuth);
router.get("/", getTransactions);
router.post("/", createTransaction);

export default router;
