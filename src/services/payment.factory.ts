import { PaymentGatewayType } from "../enums/payment.enum";
import { Payment, PaymentProvider } from "../interfaces/payment.interface";
import { CashPayment, RazorpayPayment } from "./payment-gateways";

// To support a new gateway, add one line here.
const gatewayRegistry: Record<PaymentGatewayType, Payment> = {
    [PaymentGatewayType.RAZORPAY]: new RazorpayPayment(),
    [PaymentGatewayType.CASH]: new CashPayment(),
};

export class PaymentFactory implements PaymentProvider {
    get(gateway: PaymentGatewayType): Payment {
        return gatewayRegistry[gateway];
    }
}
