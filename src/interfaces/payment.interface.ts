export enum Currency {
    INR = "INR",
}

export enum PaymentMethod {
    UPI = "UPI",
    CARD = "CARD",
    CASH = "CASH"
}

export interface PaymentRequest {
    orderId: string;
    customerId: string;
    amount: number;
    currency: Currency;
    paymentMethod: PaymentMethod;
}


export interface PaymentResponse {
    success: boolean;
    transactionId?: string;
    error?: string;
    data?: PaymentRequest;
}


// Contract for the payment service
export interface Payment {
    pay(request: PaymentRequest): Promise<PaymentResponse>;
}

// Anything that can give back the handler for a payment method
export interface PaymentProvider {
    get(method: PaymentMethod): Payment;
}
