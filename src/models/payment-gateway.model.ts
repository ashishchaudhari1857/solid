import { PaymentGatewayType, PaymentMethod } from "../interfaces/payment.interface";

export interface PaymentGatewayConfig {
    name: PaymentGatewayType;
    isActive: boolean;
    supportedMethods: PaymentMethod[];
}


// Temporary in-memory data. Replace this file with a database model later.
const gateways: PaymentGatewayConfig[] = [
    { name: PaymentGatewayType.RAZORPAY, isActive: true, supportedMethods: [PaymentMethod.UPI, PaymentMethod.CARD, PaymentMethod.NETBANKING, PaymentMethod.WALLET] },
    { name: PaymentGatewayType.CASH, isActive: true, supportedMethods: [PaymentMethod.CASH] },
];

export const PaymentGatewayModel = {
    async findOne(query: {
        name: PaymentGatewayType;
        isActive: boolean;
        supportedMethods: PaymentMethod;
    }): Promise<PaymentGatewayConfig | null> {
        const config = gateways.find(
            (gateway) =>
                gateway.name === query.name &&
                gateway.isActive === query.isActive &&
                gateway.supportedMethods.includes(query.supportedMethods),
        );

        return config ?? null;
    },
};
