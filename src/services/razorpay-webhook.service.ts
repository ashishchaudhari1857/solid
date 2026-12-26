import { PaymentGatewayType, PaymentStatus } from "../enums/payment.enum";
import { PaymentRepository } from "../interfaces/payment.interface";
import { RazorpayWebhookPayload } from "../interfaces/razorpay-webhook.interface";

export class RazorpayWebhookService {
    constructor(private readonly paymentRepository: PaymentRepository) {}

    async handle({ event, payload }: RazorpayWebhookPayload): Promise<void> {
        
        if (event !== "payment.captured" && event !== "payment.failed") return;

        const { order_id, amount, currency } = payload.payment.entity;
        const payment = await this.paymentRepository.findByGatewayOrderId(order_id);

        // Returning normally answers 200, so Razorpay does not keep retrying.
        if (!payment || payment.gateway !== PaymentGatewayType.RAZORPAY) {
            console.warn(`Webhook for unknown order: ${order_id}`);
            return;
        }

        // A late or repeated event must never undo a successful payment.
        if (payment.status === PaymentStatus.SUCCESS) return;

        if (event === "payment.failed") {
            await this.paymentRepository.updateStatus(order_id, PaymentStatus.FAILED);
            return;
        }

        if (amount !== payment.amount || currency !== payment.currency) {
            console.error(`Webhook amount or currency does not match order: ${order_id}`);
            return;
        }

        await this.paymentRepository.updateStatus(order_id, PaymentStatus.SUCCESS);
    }
}
