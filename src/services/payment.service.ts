import { CreatePaymentOrderResponse, PaymentProvider, PaymentRequest } from "../interfaces/payment.interface";
import { PaymentGatewayModel } from "../models/payment-gateway.model";
import { AppError } from "../utils/app.error";

// Business logic for payments. It knows nothing about HTTP routes.
export class PaymentService {
    constructor(
        private readonly factory: PaymentProvider,
        private readonly gatewayModel: typeof PaymentGatewayModel,
    ) {}

    async process(request: PaymentRequest): Promise<CreatePaymentOrderResponse> {
        const config = await this.gatewayModel.findOne({
            name: request.gateway,
            isActive: true,
            supportedMethods: request.method,
        });

        if (!config) {
            throw new AppError("Gateway unavailable for this payment method", 400);
        }

        return this.factory.get(request.gateway).createOrder(request);
    }
}
