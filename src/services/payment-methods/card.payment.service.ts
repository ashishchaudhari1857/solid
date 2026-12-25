import { PaymentRequest, PaymentResponse, Payment } from "../../interfaces/payment.interface";

export class CardPayment implements Payment {
    async pay(request: PaymentRequest): Promise<PaymentResponse> {
        // No real gateway yet, so we just report success.
        return { success: true, transactionId: `CARD-${request.orderId}`, data: request };
    }
}
