import { create } from "zustand";

type AuthState = {
  token: string | null;
  user?: { id: string; email?: string; name?: string } | null;
  setAuth: (token: string | null, user?: any) => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  token: localStorage.getItem("token"),
  user: JSON.parse(localStorage.getItem("user") || "null"),
  setAuth: (token, user) => {
    if (token) {
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user ?? null));
    } else {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
    }
    set({ token, user });
  },
}));
