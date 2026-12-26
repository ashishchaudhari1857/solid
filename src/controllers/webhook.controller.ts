import { Request, Response } from "express";
import { PaymentGatewayType } from "../enums/payment.enum";
import { WebhookService } from "../services/webhooks/webhook.service";

export class WebhookController {
    constructor(private readonly webhookService: WebhookService) {}

    razorpay = async (req: Request, res: Response): Promise<void> => {
        // The signature is checked against the raw bytes, so the body must be a Buffer.
        if (!Buffer.isBuffer(req.body)) {
            res.status(400).json({ errors: ["Expected a JSON body"] });
            return;
        }

        await this.webhookService.handle(PaymentGatewayType.RAZORPAY, req.body, req.headers);

        res.status(200).json({ received: true });
    };
}
