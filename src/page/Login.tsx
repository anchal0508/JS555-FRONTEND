import type React from "react";
import { Link } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { useLoginHook } from "../hooks/useLoginHook";

const Login: React.FC = () => {
  const {
    register,
    handleSubmit,
    apiError,
    errors,
    inputFields,
    isSubmitting,
    handleGuestLogin,
  } = useLoginHook();

  return (
    <div className="flex flex-col items-center justify-center w-full px-4 py-6 md:py-12 overflow-x-hidden">
      <div className="w-full max-w-md">
        <button
          type="button"
          onClick={handleGuestLogin}
          disabled={isSubmitting}
          className="btn-primary w-fit block mx-auto mb-3 px-4"
        >
          {isSubmitting ? "Logging in..." : "Guest Login"}
        </button>

        <form
          onSubmit={handleSubmit}
          className="w-full border py-4 px-4 rounded-2xl shadow-2xl shadow-blue-400 backdrop-blur-sm mb-4 md:px-6 md:py-6"
        >
          <h2 className="text-2xl md:text-3xl text-center font-bold mb-2">
            Welcome Back
          </h2>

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
                <span>Login Account</span>
              )}
            </button>
          </div>
        </form>

        <div className="flex justify-between items-center w-full text-base sm:text-xl font-semibold px-1">
          <Link to="/signup" className="hover:underline">
            SignUp
          </Link>
          <Link to="/forgot-password" className="hover:underline">
            Forgot Password?
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
