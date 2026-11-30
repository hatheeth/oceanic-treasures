"use client";

import { createContext, useContext, useState, ReactNode } from "react";

interface User {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  memberSince: string;
}

interface AuthContextType {
  user: User | null;
  login: () => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  // For now, we mock the logged-in state as requested
  const [user, setUser] = useState<User | null>({
    firstName: "Emma",
    lastName: "Wilson",
    email: "emma.wilson@example.com",
    phone: "+1 (415) 555-0128",
    memberSince: "September 2024",
  });

  const login = () => {
    setUser({
      firstName: "Emma",
      lastName: "Wilson",
      email: "emma.wilson@example.com",
      phone: "+1 (415) 555-0128",
      memberSince: "September 2024",
    });
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
}