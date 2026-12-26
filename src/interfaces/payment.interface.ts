import { Currency, PaymentGatewayType, PaymentMethod } from "../enums/payment.enum";

export interface PaymentRequest {
    orderId: string;
    customerId: string;
    amount: number; // Amount in paise
    currency: Currency;
    gateway: PaymentGatewayType;
    method: PaymentMethod;
}

export interface CreatePaymentOrderResponse {
    gatewayOrderId: string;
    amount: number;
    currency: Currency;
}

export interface VerifyPaymentRequest {
    gatewayOrderId: string;
    paymentId: string;
    signature: string;
}

// Contract followed by every payment gateway.
export interface Payment {
    createOrder(
        request: PaymentRequest
    ): Promise<CreatePaymentOrderResponse>;

    verifyPayment(
        request: VerifyPaymentRequest
    ): Promise<boolean>;
}

// Anything that can give back the handler for a gateway
export interface PaymentProvider {
    get(gateway: PaymentGatewayType): Payment;
}
