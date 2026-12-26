import { Router } from "express";
import { paymentController } from "../container";

const router = Router();

router.post("/create", paymentController.createPayment);
router.post("/verify", paymentController.verifyPayment);

export default router;
