import { Request, Response } from "express";
import { RazorpayWebhookVerifier } from "../interfaces/razorpay-webhook.interface";
import { RazorpayWebhookService } from "../services/razorpay-webhook.service";

export class WebhookController {
    constructor(
        private readonly verifier: RazorpayWebhookVerifier,
        private readonly webhookService: RazorpayWebhookService,
    ) {}

    razorpay = async (req: Request, res: Response): Promise<void> => {
        const signature = req.get("x-razorpay-signature");
        // req.body is a Buffer here: the signature is checked against the exact bytes sent.
        const rawBody: unknown = req.body;

        if (!signature || !Buffer.isBuffer(rawBody) || !this.verifier.verifyWebhookSignature(rawBody, signature)) {
            res.status(400).json({ errors: ["Invalid webhook signature"] });
            return;
        }

        await this.webhookService.handle(JSON.parse(rawBody.toString("utf8")));

        res.status(200).json({ received: true });
    };
}
