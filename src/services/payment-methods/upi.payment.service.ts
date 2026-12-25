import { PaymentRequest, PaymentResponse, Payment } from "../../interfaces/payment.interface";

export class UpiPayment implements Payment {
    async pay(request: PaymentRequest): Promise<PaymentResponse> {
        // No real gateway yet, so we just report success.
        return { success: true, transactionId: `UPI-${request.orderId}`, data: request };
    }
}
