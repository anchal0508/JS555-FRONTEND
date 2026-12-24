export type UserRole = "USER" | "PREMIUM" | "ADMIN";

export const isAdmin = (role?: string): boolean => role === "ADMIN";
export const isPremiumOrAdmin = (role?: string): boolean =>
  role === "PREMIUM" || role === "ADMIN";
