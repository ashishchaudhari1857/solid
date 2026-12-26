// Dependencies are created and connected here, so all routes share the same objects.
import { PaymentController } from "./controllers/payment.controller";
import { WebhookController } from "./controllers/webhook.controller";
import { PaymentGatewayModel } from "./models/payment-gateway.model";
import { InMemoryPaymentRepository } from "./repositories/payment.repository";
import { PaymentFactory } from "./services/payment.factory";
import { PaymentService } from "./services/payment.service";
import { WebhookFactory } from "./services/webhooks/webhook.factory";
import { WebhookService } from "./services/webhooks/webhook.service";

export const paymentRepository = new InMemoryPaymentRepository();

const paymentService = new PaymentService(new PaymentFactory(), PaymentGatewayModel, paymentRepository);
const webhookService = new WebhookService(new WebhookFactory(), paymentRepository);

export const paymentController = new PaymentController(paymentService);
export const webhookController = new WebhookController(webhookService);
