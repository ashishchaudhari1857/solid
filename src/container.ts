// Dependencies are created and connected here, so all routes share the same objects.
import { PaymentController } from "./controllers/payment.controller";
import { WebhookController } from "./controllers/webhook.controller";
import { PaymentGatewayModel } from "./models/payment-gateway.model";
import { InMemoryPaymentRepository } from "./repositories/payment.repository";
import { RazorpayPayment } from "./services/payment-gateways";
import { PaymentFactory } from "./services/payment.factory";
import { PaymentService } from "./services/payment.service";
import { RazorpayWebhookService } from "./services/razorpay-webhook.service";

export const paymentRepository = new InMemoryPaymentRepository();

const paymentService = new PaymentService(new PaymentFactory(), PaymentGatewayModel, paymentRepository);
const razorpayWebhookService = new RazorpayWebhookService(paymentRepository);

export const paymentController = new PaymentController(paymentService);
export const webhookController = new WebhookController(new RazorpayPayment(), razorpayWebhookService);
