// Except hardcode API in hook, keep here in dedicated service file


import API from "../axios";
import type{
    CreateOrderPayload,
    CreateOrderResponse,
    VerifyPaymentPayload,
    VerifyPaymentResponse
} from "../types/payment.types";


export const paymentService = {
    createOrder: async (payload: CreateOrderPayload): Promise<CreateOrderResponse> => {
        const { data } = await API.post<CreateOrderResponse>('/payments/create-order', payload);
        return data;
    },

    verifyPayment: async (payload:VerifyPaymentPayload): Promise<VerifyPaymentResponse> => {
        const {data} = await API.post<VerifyPaymentResponse>('/payments/verify', payload);
        return data;
    }
}