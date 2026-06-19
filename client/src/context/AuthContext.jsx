import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { authApi } from '../services/api.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('agriai_token') || sessionStorage.getItem('agriai_token');
    if (!token) {
      setLoading(false);
      return;
    }
    authApi.me()
      .then(({ data }) => setUser(data.user))
      .catch(() => {
        localStorage.removeItem('agriai_token');
        sessionStorage.removeItem('agriai_token');
      })
      .finally(() => setLoading(false));
  }, []);

  const login = async (payload, remember) => {
    const { data } = await authApi.login(payload);
    const store = remember ? localStorage : sessionStorage;
    store.setItem('agriai_token', data.token);
    store.setItem('agriai_refresh_token', data.refreshToken);
    setUser(data.user);
    return data.user;
  };

  const register = async (payload) => {
    const { data } = await authApi.register(payload);
    localStorage.setItem('agriai_token', data.token);
    localStorage.setItem('agriai_refresh_token', data.refreshToken);
    setUser(data.user);
    return data.user;
  };

  const logout = () => {
    const refreshToken = localStorage.getItem('agriai_refresh_token') || sessionStorage.getItem('agriai_refresh_token');
    if (refreshToken) authApi.logout(refreshToken).catch(() => {});
    localStorage.removeItem('agriai_token');
    sessionStorage.removeItem('agriai_token');
    localStorage.removeItem('agriai_refresh_token');
    sessionStorage.removeItem('agriai_refresh_token');
    setUser(null);
  };

  const value = useMemo(() => ({ user, setUser, loading, login, register, logout }), [user, loading]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
