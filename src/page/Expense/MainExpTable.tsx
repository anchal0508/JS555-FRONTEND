import type React from "react";
import { useExpenseHook } from "../../hooks/useExpenseHook";
import { useExpense } from "../../context/expenseContext";
import { LucidePencil, Trash } from "lucide-react";
import UpdateForm from "./UpdateForm";
import { useState } from "react";
import { createPortal } from "react-dom";

const formatDate = (dateStr: string) => {
  if (!dateStr) return "N/A";
  const dateObj = new Date(dateStr);
  return dateObj
    .toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    })
    .toUpperCase();
};

export interface ExpenseData {
  id: number;
  infoOf: string;
  description: string;
  date: string;
  amount: number;
  category: string;
  totalExp: number;
  totalIncome: number;
}

const MainExpTable: React.FC = () => {
  const { limit, currentPage } = useExpense();
  const [SelectedExp, setSelectedExp] = useState<ExpenseData | null>(null);
  const { allExpenses, isLoading, error, deleteExpense, isDeleting } =
    useExpenseHook();

  if (isLoading) {
    return <div className="text-center py-4">Loading expenses...</div>;
  }

  if (error) {
    return (
      <div className="text-center text-red-500 py-4">Something went wrong!</div>
    );
  }

  const expenseList: ExpenseData[] = allExpenses.expenses || [];

  const handleDelete = (id: number) => {
    if (window.confirm("Please confirm if you want to delete Expense")) {
      deleteExpense(id);
    }
  };

  const updateOpen = (item: ExpenseData) => {
    setSelectedExp(item);
  };

  const handleClose = () => {
    setSelectedExp(null);
  };

  return (
    <div className="w-full text-center">
      {/* -------------------------- Expense Data -------------------------- */}
      <div className="w-full bg-amber-500/20 backdrop-blur-sm">
        <div className="flex flex-col items-center">
          <table className="w-full md:max-w-300 border table-auto md:table-fixed">
            <caption className="caption-bottom py-4">
              Table: Expense short Preview: ( {limit} per page)
            </caption>
            <thead className="bg-cyan-700/50">
              <tr className="border-b-2">
                <th>S.NO.</th>
                <th>Date</th>
                <th>Category</th>
                <th>Amount</th>
                <th className="hidden md:table-cell">Total Expense</th>
                <th className="hidden md:table-cell">Available Balance</th>
                <th>Edit</th>
                <th>Delete</th>
              </tr>
            </thead>
            <tbody>
              {expenseList.map((data, index) => (
                <tr className="border-b-2" key={data.id || index}>
                  <td>{index + 1 + limit * (currentPage - 1)}</td>
                  <td>{formatDate(data.date)}</td>
                  <td>
                    {data.category}
                    <div className="text-xs border-t">
                      <span className="hidden md:inline">Description:</span>{" "}
                      {data.description}
                    </div>
                  </td>
                  <td>{data.amount}</td>
                  <td className="hidden md:table-cell">{data.totalExp}</td>
                  <td className="hidden md:table-cell">{data.totalIncome}</td>
                  <td>
                    <button
                      onClick={() => updateOpen(data)}
                      className="cursor-pointer m-2 text-yellow-500 active:translate-y-0.5"
                    >
                      <LucidePencil />
                    </button>
                  </td>
                  <td>
                    <button
                      onClick={() => handleDelete(data.id)}
                      disabled={isDeleting}
                      className="cursor-pointer m-2 text-red-500 active:translate-y-0.5"
                    >
                      <Trash />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Portal: to show form in the center of screen */}
      {SelectedExp &&
        createPortal(
          <div className="fixed inset-0 z-30 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
            <div className="relative my-auto">
              <UpdateForm expenseData={SelectedExp} onClose={handleClose} />
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};

export default MainExpTable;
