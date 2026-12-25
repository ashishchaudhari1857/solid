import { PaymentProvider, PaymentRequest, PaymentResponse } from "../interfaces/payment.interface";

// Business logic for payments. It knows nothing about HTTP.
export class PaymentService {
    constructor(private readonly factory: PaymentProvider) {}

    process(request: PaymentRequest): Promise<PaymentResponse> {
        const payment = this.factory.get(request.paymentMethod);
        return payment ? payment.pay(request) : Promise.reject(new Error("Invalid payment method"));
    }
}
