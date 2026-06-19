/**
 * AuthContext.tsx
 *
 * Stores the authenticated user and JWT token returned by the login endpoint:
 *   { token: string, user: UserData }
 *
 * Exposes: { user, token, login, logout, isAuthenticated, isAdmin,
 *            isTeacher, isParent, isStudent, loading }
 *
 * Wrap your app root with <AuthProvider> and consume with useAuth().
 */

import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";
import type { UserData } from "../services/authService";

// ─── Context shape ────────────────────────────────────────────────────────────

interface AuthContextValue {
  user:            UserData | null;
  token:           string   | null;
  loading:         boolean;
  isAuthenticated: boolean;
  isAdmin:         boolean;
  isTeacher:       boolean;
  isParent:        boolean;
  isStudent:       boolean;
  login:           (token: string, user: UserData) => void;
  logout:          () => void;
  getDashboardRoute: () => string;
}

// ─── Constants ────────────────────────────────────────────────────────────────

const TOKEN_KEY = "auth_token";
const USER_KEY  = "auth_user";

// ─── Context ──────────────────────────────────────────────────────────────────

const AuthContext = createContext<AuthContextValue | null>(null);

// ─── Provider ─────────────────────────────────────────────────────────────────

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [token,   setToken]   = useState<string   | null>(null);
  const [user,    setUser]    = useState<UserData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  // Rehydrate on mount
  useEffect(() => {
    try {
      const storedToken = localStorage.getItem(TOKEN_KEY);
      const storedUser  = localStorage.getItem(USER_KEY);

      if (storedToken && storedUser) {
        setToken(storedToken);
        setUser(JSON.parse(storedUser) as UserData);
      }
    } catch {
      // Corrupted storage — start fresh
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_KEY);
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Persist auth state after a successful login response.
   * Matches the backend response: { token, user }
   */
  const login = (jwtToken: string, userData: UserData): void => {
    setToken(jwtToken);
    setUser(userData);
    localStorage.setItem(TOKEN_KEY, jwtToken);
    localStorage.setItem(USER_KEY, JSON.stringify(userData));
  };

  /** Clear all auth state and storage. */
  const logout = (): void => {
    setToken(null);
    setUser(null);
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  };

  /** Get dashboard route based on user role */
  const getDashboardRoute = (): string => {
    if (!user) return "/signin";
    
    switch (user.role) {
      case "admin":
        return "/dashboard/admin";
      case "teacher":
        return "/dashboard/teacher";
      case "parent":
        return "/dashboard/parent";
      case "student":
        return "/dashboard/student";
      default:
        return "/";
    }
  };

  const value: AuthContextValue = {
    user,
    token,
    login,
    logout,
    getDashboardRoute,
    loading,
    isAuthenticated: Boolean(token),
    isAdmin:         user?.role === "admin",
    isTeacher:       user?.role === "teacher",
    isParent:        user?.role === "parent",
    isStudent:       user?.role === "student",
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// ─── Hook ─────────────────────────────────────────────────────────────────────

/**
 * useAuth — consume auth state anywhere inside <AuthProvider>.
 *
 * @example
 * const { user, token, login, logout, isAuthenticated } = useAuth();
 */
export const useAuth = (): AuthContextValue => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an <AuthProvider>.");
  }
  return context;
};

export default AuthContext;