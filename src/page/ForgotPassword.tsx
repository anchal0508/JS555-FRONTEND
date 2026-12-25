import type React from "react";
import { useForm } from "react-hook-form";
import {
  forgotPasswordSchema,
  type ForgotPasswordData,
} from "../schemas/AuthSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import API from "../axios";
import { Loader2 } from "lucide-react";

const ForgotPassword: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ForgotPasswordData>({
    resolver: zodResolver(forgotPasswordSchema),
    mode: "onTouched",
  });

  const onSubmit = async (data: ForgotPasswordData) => {
    setIsSubmitting(true);
    setApiError(null);
    try {
      const response = await API.post("/users/login-user", {
        email: data.email,
      });
      if (response.status === 200) {
        reset();
        navigate("/");
      }
    } catch (error: any) {
      const msg = error.response?.data?.message || "Something went wrong";
      setApiError(msg);
      console.log(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputFields: {
    fieldName: string;
    inputType: string;
    nameId: keyof ForgotPasswordData;
    placeHolder: string;
  }[] = [
    {
      fieldName: "Email",
      inputType: "email",
      nameId: "email",
      placeHolder: "xyz@domain.com",
    },
  ];

  return (
    <div className="w-full flex flex-col items-center justify-center px-4 py-6 md:py-12 overflow-x-hidden">
      <div className="w-full max-w-md">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="w-full border py-4 px-4 rounded-2xl shadow-2xl shadow-blue-400 bg-blue-800/30 backdrop-blur-sm mb-4 md:px-6 md:py-6"
        >
          <h2 className="text-2xl md:text-3xl text-center font-bold mb-2">
            Request Password Reset
          </h2>

          {/* w-80 hata kar w-full kiya gaya hai */}
          <div className="text-center text-red-800 min-h-7 w-full font-semibold">
            {apiError && (
              <div className="rounded-2xl bg-amber-100/50 px-2 py-1 text-sm">
                {apiError}
              </div>
            )}
          </div>

          <div>
            {inputFields.map((fields, index) => {
              const fieldError = errors[fields.nameId];

              return (
                <div key={index} className="mb-1">
                  <label className="block mb-1">{fields.fieldName}</label>

                  <input
                    type={fields.inputType}
                    {...register(fields.nameId)}
                    placeholder={fields.placeHolder}
                    className="rounded-lg bg-slate-700 border w-full border-slate-600 px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />

                  {/* w-80 hata kar w-full kiya gaya hai */}
                  <div className="text-center text-red-800 min-h-6 w-full font-semibold mt-1">
                    {fieldError && (
                      <p className="rounded-2xl bg-amber-100/50 px-2 py-0.5 text-sm">
                        {fieldError.message}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary w-full flex items-center justify-center gap-2 mt-2"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="animate-spin" size={18} />
                  <span>Processing...</span>
                </>
              ) : (
                <span>Request</span>
              )}
            </button>
          </div>
        </form>

        <div className="flex justify-between items-center w-full text-base sm:text-xl font-semibold px-1">
          <Link to="/signup" className="hover:underline">
            SignUp
          </Link>
          <Link to="/login" className="hover:underline">
            Login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
