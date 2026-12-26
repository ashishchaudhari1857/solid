import {
    CreatePaymentOrderResponse,
    Payment,
    PaymentRequest,
    VerifyPaymentRequest,
} from "../../interfaces/payment.interface";

export class CashPayment implements Payment {
    async createOrder({ orderId, amount, currency }: PaymentRequest): Promise<CreatePaymentOrderResponse> {
        // Cash has no external gateway.
        return { gatewayOrderId: `cash_${orderId}`, amount, currency };
    }

    async verifyPayment(request: VerifyPaymentRequest): Promise<boolean> {
        // Cash has no signature to verify online.
        return false;
    }
}
