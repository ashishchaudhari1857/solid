import { Payment, PaymentRequest, PaymentResponse } from "../../interfaces/payment.interface";

export class RazorpayPayment implements Payment {
    async pay(request: PaymentRequest): Promise<PaymentResponse> {
        // The real Razorpay call is not added yet, so we just report success.
        return { success: true, transactionId: `RAZORPAY-${request.orderId}`, data: request };
    }
}
