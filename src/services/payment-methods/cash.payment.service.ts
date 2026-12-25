import { PaymentRequest, PaymentResponse, Payment } from "../../interfaces/payment.interface";

export class CashPayment implements Payment {
    async pay(request: PaymentRequest): Promise<PaymentResponse> {
        // No real gateway yet, so we just report success.
        return { success: true, transactionId: `CASH-${request.orderId}`, data: request };
    }
}
