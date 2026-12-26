import { createHmac, timingSafeEqual } from "node:crypto";
import type { IncomingHttpHeaders } from "node:http";
import { PaymentStatus } from "../../enums/payment.enum";
import { RazorpayWebhookPayload } from "../../interfaces/razorpay-webhook.interface";
import { WebhookEvent, WebhookHandler } from "../../interfaces/webhook.interface";

export class RazorpayWebhook implements WebhookHandler {

    verify(rawBody: Buffer, headers: IncomingHttpHeaders): boolean {
        const secret = process.env.RAZORPAY_WEBHOOK_SECRET;
        if (!secret) {
            throw new Error("RAZORPAY_WEBHOOK_SECRET is not set");
        }

        const signature = headers["x-razorpay-signature"];
        return typeof signature === "string" && RazorpayWebhook.isValidSignature(rawBody, signature, secret);
    }

    parse(rawBody: Buffer): WebhookEvent | null {
        const { event, payload }: RazorpayWebhookPayload = JSON.parse(rawBody.toString("utf8"));

        if (event !== "payment.captured" && event !== "payment.failed") return null;

        const { order_id, amount, currency } = payload.payment.entity;

        return {
            gatewayOrderId: order_id,
            status: event === "payment.captured" ? PaymentStatus.SUCCESS : PaymentStatus.FAILED,
            amount,
            currency,
        };
    }

    static isValidSignature(data: string | Buffer, signature: string, secret: string): boolean {
        const expected = Buffer.from(createHmac("sha256", secret).update(data).digest("hex"));
        const received = Buffer.from(signature);

        // timingSafeEqual stops attackers guessing the signature from response times.
        return expected.length === received.length && timingSafeEqual(expected, received);
    }
}
