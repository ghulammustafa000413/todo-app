"use client";

/**
 * Auth context: users and session stored in localStorage
 * Provides login, signup, logout and current user.
 */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import bcrypt from "bcryptjs";
import {
  getUsers,
  saveUsers,
  getSession,
  setSession,
  type StoredUser,
  type SessionUser,
} from "@/lib/storage";

interface AuthContextValue {
  user: SessionUser | null;
  login: (email: string, password: string) => Promise<{ error?: string }>;
  signup: (email: string, password: string) => Promise<{ error?: string }>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function generateId(): string {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<SessionUser | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const session = getSession();
    setUser(session);
    setMounted(true);
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    const normalized = email.trim().toLowerCase();
    const users = getUsers();
    const found = users.find((u) => u.email === normalized);
    if (!found) {
      return { error: "Invalid email or password." };
    }
    const valid = await bcrypt.compare(password, found.password);
    if (!valid) {
      return { error: "Invalid email or password." };
    }
    const sessionUser: SessionUser = { id: found.id, email: found.email };
    setSession(sessionUser);
    setUser(sessionUser);
    return {};
  }, []);

  const signup = useCallback(async (email: string, password: string) => {
    const normalized = email.trim().toLowerCase();
    const users = getUsers();
    if (users.some((u) => u.email === normalized)) {
      return { error: "An account with this email already exists." };
    }
    if (password.length < 6) {
      return { error: "Password must be at least 6 characters." };
    }
    const hashed = await bcrypt.hash(password, 10);
    const newUser: StoredUser = {
      id: generateId(),
      email: normalized,
      password: hashed,
      createdAt: new Date().toISOString(),
    };
    saveUsers([...users, newUser]);
    const sessionUser: SessionUser = { id: newUser.id, email: newUser.email };
    setSession(sessionUser);
    setUser(sessionUser);
    return {};
  }, []);

  const logout = useCallback(() => {
    setSession(null);
    setUser(null);
  }, []);

  const value: AuthContextValue = {
    user: mounted ? user : null,
    login,
    signup,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return ctx;
}
