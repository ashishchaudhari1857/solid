import {
  CreatePaymentOrderResponse,
  Payment,
  PaymentRequest,
  VerifyPaymentRequest,
} from "../../interfaces/payment.interface";
import { RazorpayWebhookVerifier } from "../../interfaces/razorpay-webhook.interface";
import { createHmac, timingSafeEqual } from "node:crypto";
import Razorpay from "razorpay";

export class RazorpayPayment implements Payment, RazorpayWebhookVerifier {
  private razorpay: Razorpay;

  constructor() {
    this.razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID!,
      key_secret: process.env.RAZORPAY_KEY_SECRET!,
    });
  }


  async createOrder(
        request: PaymentRequest
    ): Promise<CreatePaymentOrderResponse> {

        const order = await this.razorpay.orders.create({
            amount: request.amount,
            currency: request.currency,
            receipt: request.orderId
        });

        return {
            gatewayOrderId: order.id,
            amount: Number(order.amount),
            currency: request.currency
        };
    }


  // Razorpay signs "orderId|paymentId" with our key secret.
  async verifyPayment({ gatewayOrderId, paymentId, signature }: VerifyPaymentRequest): Promise<boolean> {
    return this.isValidSignature(`${gatewayOrderId}|${paymentId}`, signature, process.env.RAZORPAY_KEY_SECRET!);
  }

  // Webhooks are signed over the raw request body with a separate webhook secret.
  verifyWebhookSignature(rawBody: Buffer, signature: string): boolean {
    const secret = process.env.RAZORPAY_WEBHOOK_SECRET;
    if (!secret) {
      throw new Error("RAZORPAY_WEBHOOK_SECRET is not set");
    }

    return this.isValidSignature(rawBody, signature, secret);
  }

  // Signs the same data ourselves and compares.
  private isValidSignature(data: string | Buffer, signature: string, secret: string): boolean {
    const expected = Buffer.from(createHmac("sha256", secret).update(data).digest("hex"));
    const received = Buffer.from(signature);

    // timingSafeEqual stops attackers guessing the signature from response times.
    return expected.length === received.length && timingSafeEqual(expected, received);
  }
}
