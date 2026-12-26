import {
  CreatePaymentOrderResponse,
  Payment,
  PaymentRequest,
  VerifyPaymentRequest,
} from "../../interfaces/payment.interface";
import { RazorpayWebhook } from "../webhooks/razorpay.webhook";
import Razorpay from "razorpay";

export class RazorpayPayment implements Payment {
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


  async verifyPayment({ gatewayOrderId, paymentId, signature }: VerifyPaymentRequest): Promise<boolean> {
    return RazorpayWebhook.isValidSignature(`${gatewayOrderId}|${paymentId}`, signature, process.env.RAZORPAY_KEY_SECRET!);
  }
}
