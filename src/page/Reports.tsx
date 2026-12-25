import { LucideDownload, LucideRotateCcw } from "lucide-react";
import type React from "react";
import { useState } from "react";
import { useCategoryExpenseHook } from "../hooks/useExpenseHook";
import { useExpenseHook } from "../hooks/useLoginHook";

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

interface ExpenseData {
  id: number;
  infoOf: string;
  description: string;
  date: string;
  amount: number;
  category: string;
  totalExp: number;
  totalIncome: number;
}

const Reports: React.FC = () => {
  const [display, setDisplay] = useState<number>(1);
  const { monthlyData } = useCategoryExpenseHook();
  const { allExpenses, isLoading, error, totalIncom, totalExpense } =
    useExpenseHook();

  if (isLoading) {
    return <div className="text-center py-8 font-semibold">Loading expenses...</div>;
  }
  if (error) {
    return (
      <div className="text-center text-red-500 py-8 font-semibold">
        Something went wrong!
      </div>
    );
  }

  const expenseList: ExpenseData[] = allExpenses.expenses || [];
  console.log(monthlyData.toString());

  const requiredExp = {
    1: "Daily Basis",
    2: "Monthly",
    4: "Yearly",
    7: "All",
  };

  const customBtn =
    "w-full sm:w-auto px-2 py-1.5 sm:px-5 sm:pb-2 bg-linear-to-tr from-cyan-700/60 to-yellow-100/50 rounded-b-xl sm:rounded-b-3xl transform active:translate-y-1 duration-100 text-xs sm:text-base lg:text-xl font-semibold flex items-center justify-center";

  const rangeStyle =
    "border border-white/30 rounded-xl px-2 py-1.5 bg-linear-to-tr from-cyan-700 to-orange-700 text-white text-xs sm:text-sm w-full min-w-0";

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-hidden">
      {/* -------------------------- Action Buttons -------------------------- */}
      <div className="grid grid-cols-5 sm:flex sm:flex-wrap gap-1 sm:gap-3 lg:gap-5 justify-center px-2 pb-3 max-w-4xl mx-auto">
        <button
          className={`${customBtn} ${display === 7 ? "ring-2 ring-cyan-300" : ""}`}
          onClick={() => setDisplay(7)}
        >
          All
        </button>
        <button
          className={`${customBtn} ${display === 1 ? "ring-2 ring-cyan-300" : ""}`}
          onClick={() => setDisplay(1)}
        >
          Daily
        </button>
        <button
          className={`${customBtn} ${display === 2 ? "ring-2 ring-cyan-300" : ""}`}
          onClick={() => setDisplay(2)}
        >
          Monthly
        </button>
        <button
          className={`${customBtn} ${display === 4 ? "ring-2 ring-cyan-300" : ""}`}
          onClick={() => setDisplay(4)}
        >
          Yearly
        </button>
        <button className={customBtn} title="Download Report">
          <LucideDownload size={16} />
        </button>
      </div>

      {/* -------------------------- Expense Report -------------------------- */}
      <div className="min-h-screen w-full bg-amber-500/20 backdrop-blur-sm px-2.5 py-4 sm:px-6">
        {/* Filters & Summary Header */}
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row justify-between items-stretch lg:items-center gap-4 pb-4 border-b border-white/20">
          {/* Date Range Picker - Mobile par clean 2 column + reset button */}
          <div className="grid grid-cols-[1fr_1fr_auto] sm:flex items-end sm:items-center gap-2 w-full lg:w-auto">
            <label className="flex flex-col sm:flex-row sm:items-center gap-1 text-xs sm:text-sm font-medium min-w-0">
              <span>From:</span>
              <input
                type="date"
                name="fromDate"
                id="fromDate"
                className={rangeStyle}
              />
            </label>

            <label className="flex flex-col sm:flex-row sm:items-center gap-1 text-xs sm:text-sm font-medium min-w-0">
              <span>To:</span>
              <input
                type="date"
                name="toDate"
                id="toDate"
                className={rangeStyle}
              />
            </label>

            <button
              type="button"
              title="Reset Dates"
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 active:-rotate-45 transition cursor-pointer flex items-center justify-center"
            >
              <LucideRotateCcw size={16} />
            </button>
          </div>

          {/* Radio Filters */}
          <div className="flex flex-wrap justify-between sm:justify-center gap-2 sm:gap-5 text-xs sm:text-base font-medium px-1">
            <label className="flex items-center gap-1 cursor-pointer">
              <input type="radio" name="salaryRadio" value="both" />
              <span>Both</span>
            </label>
            <label className="flex items-center gap-1 cursor-pointer">
              <input
                type="radio"
                name="salaryRadio"
                value="expense"
                defaultChecked
              />
              <span>Expense Only</span>
            </label>
            <label className="flex items-center gap-1 cursor-pointer">
              <input type="radio" name="salaryRadio" value="salary" />
              <span>Salary Only</span>
            </label>
          </div>

          {/* Balance & Expense Summary Box */}
          <div className="w-full lg:w-auto text-xs sm:text-base lg:text-lg px-3 py-2 border border-white/30 rounded-xl bg-slate-900/30">
            <div className="flex justify-between gap-4">
              <span className="font-medium">Available Balance:</span>
              <span className="font-bold text-emerald-300">{totalIncom}</span>
            </div>
            <div className="flex justify-between gap-4 mt-1">
              <span className="font-medium">Total Expenses:</span>
              <span className="font-bold text-rose-300">{totalExpense}</span>
            </div>
          </div>
        </div>

        {/* Report Title & Table */}
        <div className="max-w-6xl mx-auto flex flex-col items-center mt-5">
          <h2 className="text-center text-xl sm:text-3xl font-bold mb-3">
            {requiredExp[display as keyof typeof requiredExp]} Expenses
          </h2>

          {/* Mobile par bina scroll ke fit hone wala responsive table */}
          <div className="w-full rounded-xl border border-white/30 shadow-lg overflow-hidden">
            <table className="w-full text-left border-collapse table-auto">
              <thead className="bg-cyan-700/70 text-[11px] sm:text-sm uppercase">
                <tr className="border-b border-white/30">
                  <th className="py-2.5 px-1.5 sm:px-3 text-center w-8 sm:w-14">
                    #
                  </th>
                  <th className="py-2.5 px-1.5 sm:px-3">Date</th>
                  <th className="py-2.5 px-1.5 sm:px-3">Category</th>
                  <th className="py-2.5 px-1.5 sm:px-3 text-right">Amt</th>
                  <th className="py-2.5 px-1.5 sm:px-3 text-right">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/20 text-[11px] sm:text-sm">
                {expenseList.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-6 text-center opacity-75">
                      No expenses found for this period.
                    </td>
                  </tr>
                ) : (
                  expenseList.map((data, index) => (
                    <tr
                      className="hover:bg-white/10 transition-colors"
                      key={data.id || index}
                    >
                      <td className="py-2 px-1.5 sm:px-3 text-center font-medium">
                        {index + 1}
                      </td>
                      <td className="py-2 px-1.5 sm:px-3 wrap-break-words">
                        {formatDate(data.date)}
                      </td>
                      <td className="py-2 px-1.5 sm:px-3 wrap-break-words">
                        <div className="font-semibold">{data.category}</div>
                        {data.description && (
                          <div className="text-[10px] sm:text-xs opacity-80 border-t border-white/20 mt-0.5 pt-0.5 wrap-break-words">
                            {data.description}
                          </div>
                        )}
                      </td>
                      <td className="py-2 px-1.5 sm:px-3 text-right font-medium">
                        {data.amount}
                      </td>
                      <td className="py-2 px-1.5 sm:px-3 text-right font-semibold">
                        {data.totalExp}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
              <tfoot className="bg-cyan-700/70 font-bold text-xs sm:text-sm">
                <tr className="border-t border-white/30">
                  <td colSpan={3} className="py-2.5 px-2 sm:px-3"></td>
                  <th className="py-2.5 px-1.5 sm:px-3 text-right">Total:</th>
                  <th className="py-2.5 px-1.5 sm:px-3 text-right">
                    {totalExpense}
                  </th>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
