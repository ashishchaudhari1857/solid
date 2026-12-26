import { PaymentGatewayType } from "../../enums/payment.enum";
import { WebhookHandler, WebhookProvider } from "../../interfaces/webhook.interface";
import { RazorpayWebhook } from "./razorpay.webhook";

// To support another gateway's webhook, add one line here. Cash has no webhook.
const webhookRegistry: Partial<Record<PaymentGatewayType, WebhookHandler>> = {
    [PaymentGatewayType.RAZORPAY]: new RazorpayWebhook(),
};

export class WebhookFactory implements WebhookProvider {
    get(gateway: PaymentGatewayType): WebhookHandler | undefined {
        return webhookRegistry[gateway];
    }
}
