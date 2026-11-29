// 5
// Shree

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./main.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "./page/Login.tsx";
import Signup from "./page/Signup.tsx";
import ForgotPassword from "./page/ForgotPassword.tsx";
import UserInfo from "./page/UserInfo.tsx";
import ProtectedRoutes from "./routes/ProtectedRoutes.tsx";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import OpenRoutes from "./routes/OpenRoutes.tsx";
import Portfolio from "./page/Portfolio.tsx";
import Gallery from "./page/Gallery.tsx";
import ExpensePage from "./page/ExpensePage.tsx";
import Reports from "./page/Reports.tsx";
import { ExpenseProvider } from "./context/expenseContext.tsx";
import SkillSet from "./page/SkillSet.tsx";
import ScrollToTop from "./components/ScrollToTop.tsx";

const queryClient = new QueryClient();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
      <ScrollToTop/>
        <Routes>
          <Route element={<App />}>
            <Route
              element={
                <ExpenseProvider>
                  <ProtectedRoutes />
                </ExpenseProvider>
              }
            >
              <Route path="/" element={<ExpensePage />} />
              <Route path="/report" element={<Reports />} />
              <Route path="/user-profile" element={<UserInfo />} />
            </Route>
            <Route element={<OpenRoutes />}>
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
            </Route>
            <Route path="/profile" element={<Portfolio />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/skills" element={<SkillSet />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  </StrictMode>,
);
