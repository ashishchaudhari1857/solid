import type { IncomingHttpHeaders } from "node:http";
import { PaymentGatewayType, PaymentStatus } from "../../enums/payment.enum";
import { PaymentRepository } from "../../interfaces/payment.interface";
import { WebhookProvider } from "../../interfaces/webhook.interface";
import { AppError } from "../../utils/app.error";

// Status rules shared by all gateways.
export class WebhookService {
    constructor(
        private readonly factory: WebhookProvider,
        private readonly paymentRepository: PaymentRepository,
    ) {}

    async handle(gateway: PaymentGatewayType, rawBody: Buffer, headers: IncomingHttpHeaders): Promise<void> {
        const webhook = this.factory.get(gateway);

        if (!webhook) {
            throw new AppError("Webhook not supported", 404);
        }

        if (!webhook.verify(rawBody, headers)) {
            throw new AppError("Invalid webhook signature", 400);
        }

        const event = webhook.parse(rawBody);
        if (!event) return;

        const payment = await this.paymentRepository.findByGatewayOrderId(event.gatewayOrderId);

        if (!payment || payment.gateway !== gateway) {
            console.warn(`Webhook for unknown order: ${event.gatewayOrderId}`);
            return;
        }

        // A late or repeated event must never undo a successful payment.
        if (payment.status === PaymentStatus.SUCCESS) return;

        if (
            event.status === PaymentStatus.SUCCESS &&
            (event.amount !== payment.amount || event.currency !== payment.currency)
        ) {
            console.error(`Webhook amount or currency does not match order: ${event.gatewayOrderId}`);
            return;
        }

        await this.paymentRepository.updateStatus(event.gatewayOrderId, event.status);
    }
}
