import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  avatar?: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => { success: boolean; error?: string };
  register: (name: string, email: string, password: string) => { success: boolean; error?: string };
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function getUsers(): User[] {
  const stored = localStorage.getItem("tripfiesta_users");
  if (stored) return JSON.parse(stored);
  const defaultUsers: User[] = [
    { id: "1", name: "Travel Explorer", email: "demo@tripfiesta.com", password: "demo123" },
  ];
  localStorage.setItem("tripfiesta_users", JSON.stringify(defaultUsers));
  return defaultUsers;
}

function saveUsers(users: User[]) {
  localStorage.setItem("tripfiesta_users", JSON.stringify(users));
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem("tripfiesta_current_user");
    if (stored) setUser(JSON.parse(stored));
  }, []);

  const login = (email: string, password: string) => {
    const users = getUsers();
    const found = users.find((u) => u.email === email && u.password === password);
    if (!found) return { success: false, error: "Invalid email or password" };
    setUser(found);
    localStorage.setItem("tripfiesta_current_user", JSON.stringify(found));
    return { success: true };
  };

  const register = (name: string, email: string, password: string) => {
    const users = getUsers();
    if (users.find((u) => u.email === email)) {
      return { success: false, error: "Email already registered" };
    }
    const newUser: User = { id: Date.now().toString(), name, email, password };
    users.push(newUser);
    saveUsers(users);
    setUser(newUser);
    localStorage.setItem("tripfiesta_current_user", JSON.stringify(newUser));
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("tripfiesta_current_user");
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
