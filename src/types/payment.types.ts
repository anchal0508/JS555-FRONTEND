export interface CreateOrderPayload {
    // Bcs price should not be send form frontend, it should be sent from planId
    // Otherwise hacker can edit and send 1rs/- only, to get premium
    planId: 'PREMIUM_MONTHLY' | 'PREMIUM_LIFETIME';
};

export interface CreateOrderResponse {
    success: boolean;
    data: {
        orderId: string;
        amount: number;
        currency: "INR";
        keyId: string;
    };
}


export interface VerifyPaymentPayload{
    razorpay_order_id: string;
    razorpay_payment_id: string;
    razorpay_signature: string;
};

export interface VerifyPaymentResponse{
    success: boolean;
    message: string;
};

