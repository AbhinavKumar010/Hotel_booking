import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import axios from 'axios';

const AuthContext = createContext(null);

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080',
});

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('demoUser');
    return savedUser ? { name: savedUser, roles: ['HotelManager'] } : null;
  });
  const [accessToken, setAccessToken] = useState(() => localStorage.getItem('accessToken'));
  const [isLoading, setIsLoading] = useState(true);

  const isAuthenticated = !!accessToken;

  const hasRole = useCallback(
    (role) => {
      if (!user?.roles) return false;
      return user.roles.includes(role);
    },
    [user]
  );

  const logout = useCallback(() => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('demoUser');
    setAccessToken(null);
    setUser(null);
  }, []);

  const loadMe = useCallback(async () => {
    try {
      const demoUser = localStorage.getItem('demoUser');

      if (!accessToken) {
        setIsLoading(false);
        return;
      }

      if (accessToken === 'demo-access-token' || demoUser) {
        setUser({ name: demoUser || 'Demo User', roles: ['HotelManager'] });
        setIsLoading(false);
        return;
      }

      const { data } = await api.get('/api/auth/me', {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      setUser(data);
    } catch {
      logout();
    } finally {
      setIsLoading(false);
    }
  }, [accessToken, logout]);

  useEffect(() => {
    loadMe();
  }, [loadMe]);

  const value = useMemo(
    () => ({
      user,
      accessToken,
      isAuthenticated,
      isLoading,
      hasRole,
      logout,
      setAccessToken,
      setUser,
    }),
    [accessToken, hasRole, isAuthenticated, isLoading, logout, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

