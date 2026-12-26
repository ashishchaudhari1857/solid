import type { IncomingHttpHeaders } from "node:http";
import { PaymentGatewayType, PaymentStatus } from "../enums/payment.enum";

// A webhook event in our own format, the same for every gateway.
export interface WebhookEvent {
    gatewayOrderId: string;
    status: PaymentStatus.SUCCESS | PaymentStatus.FAILED;
    amount: number;
    currency: string;
}

// Each gateway with webhooks follows this contract.
export interface WebhookHandler {
    verify(rawBody: Buffer, headers: IncomingHttpHeaders): boolean;
    parse(rawBody: Buffer): WebhookEvent | null;
}

export interface WebhookProvider {
    get(gateway: PaymentGatewayType): WebhookHandler | undefined;
}
