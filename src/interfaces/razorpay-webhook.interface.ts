export type RazorpayWebhookEvent =
    | "payment.captured"
    | "payment.failed";

export interface RazorpayPaymentEntity {
    id: string;
    entity: "payment";
    amount: number;
    currency: string;
    status: "captured" | "failed" | "authorized";
    order_id: string;
    method: string;
    captured: boolean;
}

export interface RazorpayWebhookPayload {
    entity: "event";
    account_id: string;
    event: RazorpayWebhookEvent;
    contains: string[];
    payload: {
        payment: {
            entity: RazorpayPaymentEntity;
        };
    };
    created_at: number;
}

export interface RazorpayWebhookVerifier {
    verifyWebhookSignature(
        rawBody: Buffer,
        signature: string
    ): boolean;
}
