import { Request, Response } from "express";
import { PaymentRequest, VerifyPaymentRequest } from "../interfaces/payment.interface";
import { PaymentService } from "../services/payment.service";
import { PaymentValidator } from "../validators/payment.validator";

export class PaymentController {

    constructor(private readonly paymentService: PaymentService) {}

    createPayment = async (req: Request, res: Response): Promise<void> => {
        const errors = PaymentValidator.validate(req.body);

        if (errors.length > 0) {
            res.status(400).json({ errors });
            return;
        }

        const { orderId, customerId, amount, currency, gateway }: PaymentRequest = req.body;

        const result = await this.paymentService.process({ orderId, customerId, amount, currency, gateway });

        res.status(200).json(result);
    };

    verifyPayment = async (req: Request, res: Response): Promise<void> => {
        const errors = PaymentValidator.validateVerification(req.body);

        if (errors.length > 0) {
            res.status(400).json({ errors });
            return;
        }

        const { gatewayOrderId, paymentId, signature }: VerifyPaymentRequest = req.body;

        const verified = await this.paymentService.verify({ gatewayOrderId, paymentId, signature });

        res.status(verified ? 200 : 400).json({ verified });
    };
}
