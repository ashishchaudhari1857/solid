import { Currency, PaymentMethod } from "../interfaces/payment.interface";
import { isEnumValue, isNonEmptyString, isObject, isPositiveInteger } from "../utils/validation.utils";

export class PaymentValidator {
    // Returns a list of problems. An empty list means the request is valid.
    static validate(body: unknown): string[] {
        if (!isObject(body)) {
            return ["Request body must be a JSON object"];
        }

        const errors: string[] = [];

        if (!isNonEmptyString(body.orderId)) {
            errors.push("orderId is required");
        }
        if (!isNonEmptyString(body.customerId)) {
            errors.push("customerId is required");
        }
        if (!isPositiveInteger(body.amount)) {
            errors.push("amount must be a positive whole number");
        }
        if (!isEnumValue(Currency, body.currency)) {
            errors.push(`currency must be one of: ${Object.values(Currency).join(", ")}`);
        }
        if (!isEnumValue(PaymentMethod, body.paymentMethod)) {
            errors.push(`paymentMethod must be one of: ${Object.values(PaymentMethod).join(", ")}`);
        }

        return errors;
    }
}
