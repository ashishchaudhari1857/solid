import { PaymentGatewayType } from "../enums/payment.enum";

export interface PaymentGatewayConfig {
    name: PaymentGatewayType;
    isActive: boolean;
}


// Temporary in-memory data. Replace this file with a database model later.
const gateways: PaymentGatewayConfig[] = [
    { name: PaymentGatewayType.RAZORPAY, isActive: true },
    { name: PaymentGatewayType.CASH, isActive: true },
];

export const PaymentGatewayModel = {
    async findOne(query: {
        name: PaymentGatewayType;
        isActive: boolean;
    }): Promise<PaymentGatewayConfig | null> {
        const config = gateways.find(
            (gateway) =>
                gateway.name === query.name &&
                gateway.isActive === query.isActive,
        );

        return config ?? null;
    },
};
