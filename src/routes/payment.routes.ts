import { Router } from "express";
import { PaymentController } from "../controllers/payment.controller";
import { PaymentFactory } from "../services/payment.factory";
import { PaymentService } from "../services/payment.service";

const router = Router();

// Dependencies are created and connected here.
const paymentService = new PaymentService(new PaymentFactory());
const paymentController = new PaymentController(paymentService);

router.post("/create", paymentController.createPayment);

export default router;
