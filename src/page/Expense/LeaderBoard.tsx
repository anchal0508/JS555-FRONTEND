import { LucideFileText, LucideSearch } from "lucide-react";
import React from "react";
import { useQuery } from "@tanstack/react-query";
import { useExpense } from "../../context/expenseContext";
import { useExpenseHook } from "../../hooks/useExpenseHook";
import { Link } from "react-router-dom";
import PremiumButton from "./PremiumButton";
import API from "../../axios";

interface AuthUserResponse {
  userInfo?: {
    role?: "USER" | "PREMIUM" | "ADMIN";
  };
}

const LeaderBoard: React.FC = () => {
  const { setLimit, setSearch } = useExpense();
  const { topLeaders, isLoading } = useExpenseHook();
  const leaderList = topLeaders || [];

  // ['authUser'] cache ko subscribe karein taaki role update hote hi component re-render ho
  const { data: authUser, isLoading: isAuthLoading } =
    useQuery<AuthUserResponse>({
      queryKey: ["authUser"],
      queryFn: async () => {
        const res = await API.get("/users/current-user");
        return res.data;
      },
      staleTime: 16 * 60 * 1000,
      retry: false,
    });

  const userRole = authUser?.userInfo?.role;
  const hasPremiumAccess = userRole === "PREMIUM" || userRole === "ADMIN";

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setTimeout(() => {
      setSearch(value);
    }, 1000);
  };

  const handleLimitChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setLimit(Number(e.target.value));
  };

  return (
    <div className="h-full relative">
      <div className="flex justify-between h-full flex-col items-center">
        <table className=" w-full sm:w-120 text-center border ">
          <caption className="caption-top py-4 text-2xl font-semibold">
            Top Expense Leaders (Current Period)
            <div className="text-sm">Last Updated: 13:32:15 GMT</div>
          </caption>
          <thead className="bg-slate-800 text-amber-400">
            <tr>
              <th>Name</th>
              <th>Max Expense</th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <tr>
                <td colSpan={2} className="py-4 text-gray-500">
                  Loading Leaders...
                </td>
              </tr>
            ) : leaderList.length > 0 ? (
              leaderList.map((data: any, index: number) => (
                <tr
                  key={index}
                  className="border-b hover:bg-slate-50 hover:text-blue-950"
                >
                  <td className="px-4 py-2 font-medium">
                    {data?.User?.name || "Anonymous User"}
                  </td>
                  <td className="px-4 py-2 text-amber-600">
                    {data?.totalAmount || 0}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={2} className="py-4 text-gray-500">
                  No leaders found
                </td>
              </tr>
            )}
          </tbody>
        </table>

        <div
          className="flex gap-5 flex-col justify-center items-center h-full py-8
          sm:gap-5  sm:py-4 
          md:py-0"
        >
          <div className="mt-4 flex">
            <input
              type="search"
              name="searchBar"
              id="searchBar"
              onChange={handleSearch}
              placeholder="Search Expense Here"
              className="  
                max-h-fit rounded-2xl px-4 py-1 shadow-2xl shadow-amber-100 ring-1 ring-amber-400 focus:bg-cyan-500/10
                md:w-full
                "
            />

            <LucideSearch className="  m-1 " />
          </div>
          <Link to="/report">
            <button className=" cursor-pointer transform active:translate-y-1 py-1  bg-linear-to-tr from-blue-900/50 to-blue-700/50 shadow-xl hover:shadow-amber-200/20  w-80 rounded-2xl flex justify-center gap-5">
              <span>Download Expense Report</span>
              <span>
                <LucideFileText />
              </span>
            </button>
          </Link>

          <div>
            <span>Select Number of Rows </span>
            <select
              name="rows"
              id="rows"
              onChange={handleLimitChange}
              className="text-amber-600 px-4 border rounded-md "
            >
              <option value="5">5</option>
              <option value="10">10</option>
              <option value="15">15</option>
            </select>
          </div>
        </div>
      </div>

      {!isAuthLoading && !hasPremiumAccess && (
        <div className="absolute inset-0 bg-amber-300/50 rounded-3xl backdrop-blur-sm z-10">
          <PremiumButton />
        </div>
      )}
    </div>
  );
};

export default LeaderBoard;
