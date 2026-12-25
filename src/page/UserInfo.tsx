import { useQuery } from "@tanstack/react-query";
import type React from "react";
import API from "../axios";

const fetchCurrentUser = async () => {
  const response = await API.get("/users/current-user");
  return response.data;
};

const UserInfo: React.FC = () => {
  const { data: authUser, isLoading } = useQuery({
    queryKey: ["authUser"],
    queryFn: fetchCurrentUser,
    enabled: true,
    staleTime: 16 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
    retry: false,
  });

  if (isLoading) {
    return <div className="text-center text-white py-10">Loading profile...</div>;
  }

  return (
    <article className="w-full max-w-2xl mx-auto my-8 p-6 sm:p-8 rounded-2xl bg-slate-900/60 border border-indigo-500/30 backdrop-blur-md shadow-xl text-white">
      
      {/* Header section with clean circular avatar */}
      <header className="flex flex-col items-center text-center pb-6 mb-6 border-b border-indigo-500/30">
        <figure className="relative mb-4">
          
          {/*  SVG Avatar   */}
          <div className="w-24 h-24 rounded-full bg-indigo-600/30 border-2 border-indigo-400 flex items-center justify-center overflow-hidden shadow-lg">
            <svg
              className="w-14 h-14 text-indigo-200"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
            </svg>
          </div>


        </figure>

        <div className="user-meta">
          <h1 className="text-2xl font-bold tracking-wide text-white">
            {authUser?.userInfo?.name}
          </h1>
          <p className="text-sm text-indigo-300 mt-1">
            {authUser?.userInfo?.email}
          </p>
        </div>
      </header>

      {/* Main body */}
      <section className="w-full overflow-hidden rounded-xl border border-indigo-500/30">
        <table className="w-full border-collapse text-left text-sm sm:text-base">
          <thead>
            <tr className="bg-indigo-600/30 border-b border-indigo-500/30">
              <th
                colSpan={2}
                className="py-3 px-5 text-center font-semibold tracking-wider text-indigo-100 uppercase text-sm"
              >
                Account Details
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-indigo-500/20 bg-slate-900/40">
            <tr className="hover:bg-indigo-500/10 transition-colors">
              <td className="py-3.5 px-5 font-medium text-indigo-300 w-1/3">
                Role
              </td>
              <td className="py-3.5 px-5 text-white">
                <span className="px-2.5 py-0.5 text-xs font-semibold rounded-full bg-indigo-500/30 border border-indigo-400/40 text-indigo-200">
                  {authUser?.userInfo?.role}
                </span>
              </td>
            </tr>
            <tr className="hover:bg-indigo-500/10 transition-colors">
              <td className="py-3.5 px-5 font-medium text-indigo-300">
                ID Number
              </td>
              <td className="py-3.5 px-5 text-gray-200">
                #{authUser?.userInfo?.id}
              </td>
            </tr>
            <tr className="hover:bg-indigo-500/10 transition-colors">
              <td className="py-3.5 px-5 font-medium text-indigo-300">
                Name
              </td>
              <td className="py-3.5 px-5 text-gray-200">
                {authUser?.userInfo?.name}
              </td>
            </tr>
            <tr className="hover:bg-indigo-500/10 transition-colors">
              <td className="py-3.5 px-5 font-medium text-indigo-300">
                Email
              </td>
              <td className="py-3.5 px-5 text-gray-200 break-all">
                {authUser?.userInfo?.email}
              </td>
            </tr>
            <tr className="hover:bg-indigo-500/10 transition-colors">
              <td className="py-3.5 px-5 font-medium text-indigo-300">
                Phone
              </td>
              <td className="py-3.5 px-5 text-gray-200">
                {authUser?.userInfo?.phone}
              </td>
            </tr>
          </tbody>
        </table>
      </section>
    </article>
  );
};

export default UserInfo;
