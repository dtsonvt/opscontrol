import { createContext, useContext } from "react";
import type { User } from "./api";

export type AuthState = {
  user: User | null;
  needsSetup: boolean;
  loading: boolean;
  login: (u: string, p: string) => Promise<void>;
  setup: (u: string, p: string, token: string) => Promise<void>;
  logout: () => Promise<void>;
};

export const AuthContext = createContext<AuthState | null>(null);

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth outside AuthProvider");
  return ctx;
}

