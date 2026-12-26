export enum Currency {
    INR = "INR",
}

// The company that processes the payment
export enum PaymentGatewayType {
    RAZORPAY = "RAZORPAY",
    CASH = "CASH",
}

// How the customer pays
export enum PaymentMethod {
    UPI = "UPI",
    CARD = "CARD",
    NETBANKING = "NETBANKING",
    WALLET = "WALLET",
    CASH = "CASH",
}

export interface PaymentRequest {
    orderId: string;
    customerId: string;
    amount: number; // in paise: 50000 = ₹500
    currency: Currency;
    gateway: PaymentGatewayType;
    method: PaymentMethod;
}

export interface PaymentResponse {
    success: boolean;
    transactionId?: string;
    error?: string;
    data?: PaymentRequest;
}

// Every gateway class follows this contract.
export interface Payment {
    pay(request: PaymentRequest): Promise<PaymentResponse>;
}

// Anything that can give back the handler for a gateway
export interface PaymentProvider {
    get(gateway: PaymentGatewayType): Payment;
}
