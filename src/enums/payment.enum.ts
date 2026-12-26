export enum Currency {
    INR = "INR",
}

// The company that processes the payment
export enum PaymentGatewayType {
    RAZORPAY = "RAZORPAY",
    CASH = "CASH",
}

export enum PaymentStatus {
    PENDING = "PENDING",
    SUCCESS = "SUCCESS",
    FAILED = "FAILED",
}
