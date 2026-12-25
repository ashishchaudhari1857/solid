import { Payment, PaymentMethod, PaymentProvider } from "../interfaces/payment.interface";
import { CardPayment, CashPayment, UpiPayment } from "./payment-methods";

// To support a new payment method, add one line here.
// Example: [PaymentMethod.NEW_METHOD]: new NewPayment(),

const paymentRegistry: Record<PaymentMethod, Payment> = {
    [PaymentMethod.CASH]: new CashPayment(),
    [PaymentMethod.UPI]: new UpiPayment(),
    [PaymentMethod.CARD]: new CardPayment(),
};

export class PaymentFactory implements PaymentProvider {
    
    get(method: PaymentMethod): Payment {
        return paymentRegistry[method];
    }
}
