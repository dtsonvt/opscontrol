import { useCallback, useEffect, useState, type ReactNode } from "react";
import { api, ApiError, type User } from "./api";
import { AuthContext } from "./authContext";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [needsSetup, setNeedsSetup] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const { needsSetup: isSetupNeeded } = await api.setupStatus();
        setNeedsSetup(isSetupNeeded);
        if (!isSetupNeeded) setUser(await api.me());
      } catch (e) {
        if (!(e instanceof ApiError && e.status === 401)) {
          // SonarQube: Không nuốt lỗi ngầm
          console.error("Authentication check failed:", e);
        }
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const login = useCallback(async (u: string, p: string) => setUser(await api.login(u, p)), []);
  const setup = useCallback(async (u: string, p: string, token: string) => {
    setUser(await api.setup(u, p, token));
    setNeedsSetup(false);
  }, []);
  const logout = useCallback(async () => {
    await api.logout();
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, needsSetup, loading, login, setup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
