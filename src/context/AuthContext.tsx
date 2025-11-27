import React, { createContext, useContext, useEffect, useState } from "react";

type User = { id: string; name: string; email: string } | null;

type AuthContextType = {
  user: User;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User>(null);

  useEffect(() => {
    const raw = localStorage.getItem("cs_user");
    if (raw) setUser(JSON.parse(raw));
  }, []);

  useEffect(() => {
    if (user) localStorage.setItem("cs_user", JSON.stringify(user));
    else localStorage.removeItem("cs_user");
  }, [user]);

  const login = async (email: string, password: string) => {
    // Mock login: accept any non-empty password for demo
    if (!email || !password) return false;
    const mockUser = { id: Date.now().toString(), name: email.split("@")[0], email };
    setUser(mockUser);
    return true;
  };

  const signup = async (name: string, email: string, password: string) => {
    if (!name || !email || !password) return false;
    const mockUser = { id: Date.now().toString(), name, email };
    setUser(mockUser);
    return true;
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>{children}</AuthContext.Provider>
  );
};

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

export default AuthContext;
