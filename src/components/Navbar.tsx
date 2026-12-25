import { Link, useLocation, useNavigate } from "react-router-dom";
import type React from "react";
import logo from "../Images/logo.png";
import { useState } from "react";
import {
  LucideCircleUser,
  LucideCircleX,
  LucideMenu,
  SquarePower,
} from "lucide-react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import API from "../axios";

interface NavLinkItem {
  title: string | React.ReactNode;
  path: string;
}

const fetchCurrentUser = async () => {
  const response = await API.get("/users/current-user");
  return response.data;
};

const Navbar: React.FC = () => {
  const [displayNav, setDisplayNav] = useState<boolean>(false);
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const location = useLocation();

  const { data: authUser } = useQuery({
    queryKey: ["authUser"],
    queryFn: fetchCurrentUser,
    enabled: true,
    staleTime: 16 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
    retry: false,
  });

  const isLoggedIn = !!authUser;

  const handleLogout = async () => {
    try {
      await API.post("/users/logout");
    } catch (error) {
      console.log("Logout API Failed: ", error);
    } finally {
      queryClient.clear();
      navigate("/login");
      setDisplayNav(false);
    }
  };

  const commonLinks: NavLinkItem[] = [
    { title: "Portfolio", path: "/profile" },
    { title: "Gallery", path: "/gallery" },
  ];

  const conditionallinks: NavLinkItem[] = isLoggedIn
    ? [
        { title: "Expense", path: "/" },
        { title: "Report", path: "/report" },
        {
          title: (
            <span className="flex flex-col items-center gap-0.5">
              <LucideCircleUser size={24} />
              <span className="text-xs">{authUser?.userInfo?.name}</span>
            </span>
          ),
          path: "/user-profile",
        },
      ]
    : [
        { title: "Expense Tracker", path: "/login" },
        { title: "SignUp", path: "/signup" },
      ];

  const navlinks: NavLinkItem[] = [...commonLinks, ...conditionallinks];

  return (
    <nav className="relative max-w-6xl mx-auto">
      {/* Aapka original bg-blue-950/50 background rakha hai */}
      <div className="w-full items-center flex justify-between px-4 sm:px-6 py-2 bg-blue-950/50">
        {/* Logo */}
        <Link to="/" onClick={() => setDisplayNav(false)}>
          <img src={logo} className="w-28 sm:w-32" alt="logo" />
        </Link>

        {/* Mobile Menu Toggle */}
        <div className="block md:hidden relative z-50 text-white">
          {displayNav ? (
            <LucideCircleX
              onClick={() => setDisplayNav(!displayNav)}
              size={36}
              className="cursor-pointer"
            />
          ) : (
            <LucideMenu
              onClick={() => setDisplayNav(!displayNav)}
              size={36}
              className="cursor-pointer"
            />
          )}
        </div>

        {/* Desktop Navigation Bar (pr-40 hatakar proper gap diya hai) */}
        <div className="hidden md:flex items-center gap-6 text-white">
          {navlinks.map((data, index) => (
            <Link
              key={index}
              className={`link-style transition-colors hover:text-blue-300 ${
                location.pathname === data.path ? "text-blue-300 font-semibold" : ""
              }`}
              to={data.path}
            >
              {data.title}
            </Link>
          ))}

          {/* Desktop Logout Button (Profile icon ke barabar align kiya) */}
          {isLoggedIn && (
            <button
              onClick={handleLogout}
              className="flex flex-col items-center gap-0.5 text-red-400 hover:text-red-300 pl-2 cursor-pointer"
            >
              <SquarePower size={24} />
              <span className="text-xs">Logout</span>
            </button>
          )}
        </div>
      </div>

      {/* Mobile View Navigation (Blue theme ke saath) */}
      <div
        className={`${
          displayNav ? "flex" : "hidden"
        } md:hidden flex-col items-center pt-10 gap-8 w-full bg-blue-950/95 backdrop-blur-md z-40 fixed inset-x-0 h-screen text-white`}
      >
        {navlinks.map((items, index) => (
          <Link
            key={index}
            className="link-style block w-full text-center py-2 hover:bg-blue-900/60"
            to={items.path}
            onClick={() => setDisplayNav(false)}
          >
            {items.title}
          </Link>
        ))}

        {/* Mobile Logout Button */}
        {isLoggedIn && (
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-red-400 hover:text-red-300 cursor-pointer"
          >
            <SquarePower size={22} />
            <span>Logout</span>
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
