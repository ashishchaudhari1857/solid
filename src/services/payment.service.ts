import { PaymentStatus } from "../enums/payment.enum";
import {
    CreatePaymentOrderResponse,
    PaymentProvider,
    PaymentRepository,
    PaymentRequest,
    VerifyPaymentRequest,
} from "../interfaces/payment.interface";
import { PaymentGatewayModel } from "../models/payment-gateway.model";
import { AppError } from "../utils/app.error";

// Business logic for payments. It knows nothing about HTTP routes.
export class PaymentService {
    constructor(
        private readonly factory: PaymentProvider,
        private readonly gatewayModel: typeof PaymentGatewayModel,
        private readonly paymentRepository: PaymentRepository,
    ) {}

    async process(request: PaymentRequest): Promise<CreatePaymentOrderResponse> {
        const config = await this.gatewayModel.findOne({
            name: request.gateway,
            isActive: true,
        });

        if (!config) {
            throw new AppError("Gateway unavailable", 400);
        }

        const gateway = this.factory.get(request.gateway);
        const result = await gateway.createOrder(request);

        await this.paymentRepository.create({
            orderId: request.orderId,
            customerId: request.customerId,
            gatewayOrderId: result.gatewayOrderId,
            amount: result.amount,
            currency: result.currency,
            gateway: request.gateway,
            status: PaymentStatus.PENDING,
        });

        return result;
    }

    async verify(request: VerifyPaymentRequest): Promise<boolean> {

        const payment = await this.paymentRepository.findByGatewayOrderId(request.gatewayOrderId);

        if (!payment) {
            throw new AppError("Payment not found", 404);
        }

        const verified = await this.factory.get(payment.gateway).verifyPayment(request);

        if (verified) {
            await this.paymentRepository.updateStatus(request.gatewayOrderId, PaymentStatus.SUCCESS);
        }

        return verified;
    }
}
