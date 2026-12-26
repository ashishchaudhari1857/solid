import { PaymentStatus } from "../enums/payment.enum";
import { PaymentRecord, PaymentRepository } from "../interfaces/payment.interface";

// Temporary in-memory storage: data is lost when the server restarts.
export class InMemoryPaymentRepository implements PaymentRepository {
    private readonly payments: PaymentRecord[] = [];

    async create(payment: PaymentRecord): Promise<PaymentRecord> {
        this.payments.push(payment);
        console.log("Payment record created:", payment);
        return payment;
    }

    async findByGatewayOrderId(gatewayOrderId: string): Promise<PaymentRecord | null> {
        return this.payments.find((payment) => payment.gatewayOrderId === gatewayOrderId) ?? null;
    }

    async updateStatus(gatewayOrderId: string, status: PaymentStatus): Promise<void> {
        const payment = await this.findByGatewayOrderId(gatewayOrderId);
        if (payment) payment.status = status;
    }
}
