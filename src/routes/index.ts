import { Router } from "express";
import healthRoutes from "./health.routes";
import paymentRoutes from "./payment.routes";
import webhookRoutes from "./webhook.routes";

const router = Router();

router.use("/health", healthRoutes);
router.use("/payments", paymentRoutes);
router.use("/webhooks", webhookRoutes);

export default router;
