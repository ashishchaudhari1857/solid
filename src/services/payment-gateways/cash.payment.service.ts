import { Payment, PaymentRequest, PaymentResponse } from "../../interfaces/payment.interface";

export class CashPayment implements Payment {
    async pay(request: PaymentRequest): Promise<PaymentResponse> {
        // Cash has no external gateway.
        return { success: true, transactionId: `CASH-${request.orderId}`, data: request };
    }
}
