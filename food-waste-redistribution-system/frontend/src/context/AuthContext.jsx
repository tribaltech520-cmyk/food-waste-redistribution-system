import { createContext, startTransition, useContext, useEffect, useMemo, useState } from "react";
import { apiRequest } from "../lib/api.js";

const STORAGE_KEY = "foodloop-session";
const AuthContext = createContext(null);

function readStoredSession() {
  const rawValue = localStorage.getItem(STORAGE_KEY);

  if (!rawValue) {
    return null;
  }

  try {
    return JSON.parse(rawValue);
  } catch {
    localStorage.removeItem(STORAGE_KEY);
    return null;
  }
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(readStoredSession);
  const [loading, setLoading] = useState(Boolean(readStoredSession()?.token));

  const applySession = (nextSession) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextSession));
    startTransition(() => setSession(nextSession));
  };

  const clearSession = () => {
    localStorage.removeItem(STORAGE_KEY);
    startTransition(() => setSession(null));
  };

  useEffect(() => {
    async function hydrateUser() {
      if (!session?.token) {
        setLoading(false);
        return;
      }

      try {
        const data = await apiRequest("/api/auth/me", { token: session.token });
        applySession({ token: session.token, user: data.user });
      } catch {
        clearSession();
      } finally {
        setLoading(false);
      }
    }

    hydrateUser();
  }, [session?.token]);

  const value = useMemo(
    () => ({
      token: session?.token ?? null,
      currentUser: session?.user ?? null,
      loading,
      isAuthenticated: Boolean(session?.token && session?.user),
      async login(credentials) {
        const data = await apiRequest("/api/auth/login", {
          method: "POST",
          body: credentials,
        });
        applySession(data);
        return data;
      },
      async signup(payload) {
        const data = await apiRequest("/api/auth/signup", {
          method: "POST",
          body: payload,
        });
        applySession(data);
        return data;
      },
      logout() {
        clearSession();
      },
    }),
    [session, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider.");
  }

  return context;
}
