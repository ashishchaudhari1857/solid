import { Router } from "express";
import { webhookController } from "../container";

const router = Router();

router.post("/razorpay", webhookController.razorpay);

export default router;
