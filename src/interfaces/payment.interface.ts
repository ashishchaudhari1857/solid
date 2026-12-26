import { Currency, PaymentGatewayType, PaymentStatus } from "../enums/payment.enum";

export interface PaymentRequest {
    orderId: string;
    customerId: string;
    amount: number; // Amount in paise
    currency: Currency;
    gateway: PaymentGatewayType;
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

// A payment as we store it
export interface PaymentRecord {
    orderId: string;
    customerId: string;
    gatewayOrderId: string;
    amount: number;
    currency: Currency;
    gateway: PaymentGatewayType;
    status: PaymentStatus;
}

export interface PaymentRepository {
    create(payment: PaymentRecord): Promise<PaymentRecord>;
    findByGatewayOrderId(gatewayOrderId: string): Promise<PaymentRecord | null>;
    updateStatus(gatewayOrderId: string, status: PaymentStatus): Promise<void>;
}
