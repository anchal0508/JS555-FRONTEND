import { useMutation, useQueryClient } from "@tanstack/react-query"
import {useRazorpay, type RazorpayOrderOptions} from "react-razorpay";

import type { CreateOrderPayload, VerifyPaymentPayload } from "../types/payment.types";
import { paymentService } from "../services/payment.service";
import type { AxiosError } from "axios";
import { useState } from "react";
 
interface AuthUserResponse {
  userInfo?: {
    id: number;
    name: string;
    email: string;
    phone?: string;
    role?: string;
    isPremium?: boolean;
  };
}



export const useRazorpayPayment = () =>{

    const {error: sdkError, isLoading: isSdkLoading, Razorpay} = useRazorpay();
    const queryClient = useQueryClient();
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    // Payment verify Mutaiton (TanStack Query v5)
    const verifyMutation = useMutation({
    mutationFn: (payload: VerifyPaymentPayload) => paymentService.verifyPayment(payload),
    onSuccess: () => {
      setErrorMessage(null);
      // Navbar & UserInfo both will automatic update 
      queryClient.invalidateQueries({ queryKey: ['authUser'] });
      queryClient.invalidateQueries({ queryKey: ['expenses'] });
    },
    onError: (error: AxiosError<{ message?: string }>) => {
      setErrorMessage(error.response?.data?.message || 'Payment verification failed.');
    },
  });

// Step 1: Order Creation & Razorpay Popup
  const orderMutation = useMutation({
    mutationFn: (payload: CreateOrderPayload) => paymentService.createOrder(payload),
    onSuccess: (response) => {
      const { orderId, amount, currency, keyId } = response.data;

      // Exact ['authUser'] -> taking  nikalein from userInfo structure
      const authData = queryClient.getQueryData<AuthUserResponse>(['authUser']);
      const userInfo = authData?.userInfo;

      const options: RazorpayOrderOptions = {
        key: keyId || import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount,
        currency,
        name: 'ABCROB Nexus',
        description: 'Premium Subscription',
        order_id: orderId,
        prefill: {
          name: userInfo?.name || '',
          email: userInfo?.email || '',
          contact: userInfo?.phone || '',
        },
        handler: (rzpResponse) => {
          verifyMutation.mutate({
            razorpay_order_id: rzpResponse.razorpay_order_id,
            razorpay_payment_id: rzpResponse.razorpay_payment_id,
            razorpay_signature: rzpResponse.razorpay_signature,
          });
        },
        modal: {
          ondismiss: () => {
            setErrorMessage('Payment cancelled by user.');
          },
        },
        theme: {
          color: '#2563eb',
        },
      };

      const rzp = new Razorpay(options);

      rzp.on('payment.failed', (failureResponse: { error: { description: string } }) => {
        setErrorMessage(failureResponse.error?.description || 'Transaction declined by bank.');
      });

      rzp.open();
    },
    onError: (error: AxiosError<{ message?: string }>) => {
      setErrorMessage(error.response?.data?.message || 'Unable to create payment order.');
    },
  });

  return {
    checkout: (planId: CreateOrderPayload['planId']) => {
      setErrorMessage(null);
      orderMutation.mutate({ planId });
    },
    isProcessing: orderMutation.isPending || verifyMutation.isPending,
    isSdkLoading,
    isSuccess: verifyMutation.isSuccess,
    error: errorMessage || sdkError,
  };

};