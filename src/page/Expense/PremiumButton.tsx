import type React from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useRazorpayPayment } from "../../hooks/useRazorPayment";

interface AuthUserCache {
  userInfo?: {
    role?: "USER" | "PREMIUM" | "ADMIN";
  };
}

const PremiumButton: React.FC = () => {
  const { checkout, isProcessing, isSuccess, error, isSdkLoading } = useRazorpayPayment();
  const queryClient = useQueryClient();

  const authData = queryClient.getQueryData<AuthUserCache>(["authUser"]);
  const userRole = authData?.userInfo?.role;
  const hasPremiumAccess =
    userRole === "PREMIUM" || userRole === "ADMIN" || isSuccess;

  return (
    <div className="h-full flex flex-col justify-center items-center gap-3 p-4 bg-slate-900/50 inset-shadow-sm inset-shadow-cyan-800">
      <button
        type="button"
        onClick={() => checkout("PREMIUM_LIFETIME")}
        disabled={isProcessing || hasPremiumAccess || isSdkLoading}
        className="px-6 py-3 font-bold text-amber-950
             bg-linear-to-r from-amber-400 via-yellow-300 to-amber-500 rounded-lg shadow-md
             hover:from-amber-500 hover:via-yellow-400 hover:to-amber-600 focus:outline-none 
             active:translate-y-1 transition-all duration-50 
             uppercase tracking-wider text-xl cursor-pointer
             disabled:opacity-60 disabled:cursor-not-allowed disabled:active:translate-y-0"
      >
        {isProcessing
          ? "Processing..."
          : userRole === "ADMIN"
            ? "★ Admin Access"
            : hasPremiumAccess
              ? "★ Premium Active"
              : "Buy Premium"}
      </button>

      {error && (
        <p className="text-sm text-red-400 font-medium text-center">{error}</p>
      )}
    </div>
  );
};

export default PremiumButton;
