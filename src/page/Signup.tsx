import type React from "react";
import { Link } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { useSignupHook } from "../hooks/useSignupHook";

const Signup: React.FC = () => {
  const {
    handleSubmit,
    onSubmit,
    apiError,
    errors,
    register,
    isSubmitting,
    inputFields,
  } = useSignupHook();

  return (
    <div className="w-full flex flex-col items-center justify-center px-4 py-6 md:py-12 overflow-x-hidden">
      <div className="w-full max-w-md">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="w-full mx-auto border py-4 px-4 rounded-2xl shadow-2xl shadow-blue-400 backdrop-blur-sm mb-4 md:px-6 md:py-6"
        >
          <h2 className="text-2xl md:text-3xl text-center font-bold mb-2">
            Join us Today
          </h2>

          <div className="text-center text-red-800 min-h-7 w-full font-semibold">
            {apiError && (
              <div className="rounded-2xl bg-amber-100/50 px-2 py-1 text-sm">
                {apiError}
              </div>
            )}
          </div>

          <div>
            {inputFields &&
              inputFields.map((fields, index) => {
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
              className="btn-secondry w-full flex items-center justify-center gap-2 mt-2"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="animate-spin" size={18} />
                  <span>Processing...</span>
                </>
              ) : (
                <span>Create Account</span>
              )}
            </button>
          </div>
        </form>

        <div className="text-center font-semibold text-lg sm:text-xl">
          <Link to="/login" className="hover:underline">
            Already have an account? Login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Signup;
