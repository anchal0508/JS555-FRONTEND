import React from "react";
import type { ExpenseData } from "./MainExpTable";
import { useForm } from "react-hook-form";
import { updateSchema, type UdpatedExpData } from "../../schemas/UpdateSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, X } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import API from "../../axios";

interface UpdateFormProps {
  expenseData: ExpenseData;
  onClose: () => void;
}

const UpdateForm: React.FC<UpdateFormProps> = ({ expenseData, onClose }) => {
  const queryClient = useQueryClient();

  const formattedInitialDate = expenseData.date
    ? new Date(expenseData.date).toISOString().split("T")[0]
    : "";

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<UdpatedExpData>({
    resolver: zodResolver(updateSchema),
    mode: "onTouched",
    defaultValues: {
      date: formattedInitialDate,
      category: expenseData.category || "",
      amount: String(expenseData.amount ?? ""), // detects only null and undefined, OR use it's data available on the field
      description: expenseData.description || "",
      infoOf: expenseData.infoOf || "EXPENSE",
    },
  });

  // Update Expense API Mutation
  const updateMutation = useMutation({
    mutationFn: async (data: UdpatedExpData) => {
      const response = await API.put(`/expenses/update/${expenseData.id}`, {
        category: data.category,
        amount: Number(data.amount),
        description: data.description,
        date: new Date(data.date),
        infoOf: data.infoOf,
      });
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["expenses"] });
      onClose();
    },
  });

  let apiError: string | null = null;
  if (updateMutation.error) {
    apiError =
      (updateMutation.error as any).response?.data?.message ||
      "Failed to update expense";
  }

  const onSubmit = (data: UdpatedExpData) => {
    updateMutation.mutate(data);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="w-80 md:w-96 max-h-[90vh] overflow-y-auto p-4 pt-3 bg-amber-500 rounded-lg shadow-xl text-left text-gray-900 flex flex-col gap-2.5"
    >
      <div className="flex items-center justify-between border-b border-gray-700 pb-2">
        <h2 className="text-lg font-bold">Update Expense</h2>
        <button
          type="button"
          onClick={onClose}
          disabled={updateMutation.isPending}
          className="p-1 rounded hover:bg-amber-600 cursor-pointer"
        >
          <X size={18} />
        </button>
      </div>

      {/* API Error Message */}
      {apiError && (
        <div className="p-1.5 text-center text-sm font-semibold text-red-900 bg-red-200 rounded">
          {apiError}
        </div>
      )}

      {/* Information Of */}
      <div>
        <label className="block text-sm font-medium">Information Of</label>
        <select
          {...register("infoOf")}
          className="w-full p-1.5 rounded bg-white border border-gray-300"
        >
          <option value="EXPENSE">Expense</option>
          <option value="SALARY">Salary</option>
        </select>
        {errors.infoOf && (
          <p className="text-xs text-red-900 font-semibold mt-0.5">
            {errors.infoOf.message}
          </p>
        )}
      </div>

      {/* Date */}
      <div>
        <label className="block text-sm font-medium">Date</label>
        <input
          type="date"
          {...register("date")}
          className="w-full p-1.5 rounded bg-white border border-gray-300"
        />
        {errors.date && (
          <p className="text-xs text-red-900 font-semibold mt-0.5">
            {errors.date.message}
          </p>
        )}
      </div>

      {/* Category */}
      <div>
        <label className="block text-sm font-medium">Category</label>
        <input
          type="text"
          {...register("category")}
          className="w-full p-1.5 rounded bg-white border border-gray-300"
        />
        {errors.category && (
          <p className="text-xs text-red-900 font-semibold mt-0.5">
            {errors.category.message}
          </p>
        )}
      </div>

      {/* Amount */}
      <div>
        <label className="block text-sm font-medium">Amount</label>
        <input
          type="number"
          {...register("amount")}
          className="w-full p-1.5 rounded bg-white border border-gray-300"
        />
        {errors.amount && (
          <p className="text-xs text-red-900 font-semibold mt-0.5">
            {errors.amount.message}
          </p>
        )}
      </div>

      {/* Description */}
      <div>
        <label className="block text-sm font-medium">Description</label>
        <textarea
          {...register("description")}
          className="w-full p-1.5 rounded bg-white border border-gray-300"
          rows={2}
        />
        {errors.description && (
          <p className="text-xs text-red-900 font-semibold mt-0.5">
            {errors.description.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={updateMutation.isPending}
        className="mt-2 w-full bg-blue-600 hover:bg-blue-900 disabled:bg-blue-400 text-white font-semibold py-2 rounded cursor-pointer flex items-center justify-center gap-2"
      >
        {updateMutation.isPending ? (
          <>
            <Loader2 className="animate-spin" size={18} />
            <span>Updating...</span>
          </>
        ) : (
          <span>Save Changes</span>
        )}
      </button>
    </form>
  );
};

export default UpdateForm;
