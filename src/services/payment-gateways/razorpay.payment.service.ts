import {
    CreatePaymentOrderResponse,
    Payment,
    PaymentRequest,
    VerifyPaymentRequest,
} from "../../interfaces/payment.interface";

export class RazorpayPayment implements Payment {
    async createOrder({ orderId, amount, currency }: PaymentRequest): Promise<CreatePaymentOrderResponse> {
        // The real Razorpay call is not added yet, so this order ID is a placeholder.
        return { gatewayOrderId: `razorpay_${orderId}`, amount, currency };
    }

    async verifyPayment(request: VerifyPaymentRequest): Promise<boolean> {
        // Signature check not added yet. Never return true without checking it.
        return false;
    }
}
