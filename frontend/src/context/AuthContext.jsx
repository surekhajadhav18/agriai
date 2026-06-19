import { createContext, useContext, useMemo, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('agriai_user') || 'null'));
  const login = ({ access_token, user: nextUser }) => {
    localStorage.setItem('agriai_token', access_token);
    localStorage.setItem('agriai_user', JSON.stringify(nextUser));
    setUser(nextUser);
  };
  const logout = () => {
    localStorage.removeItem('agriai_token');
    localStorage.removeItem('agriai_user');
    setUser(null);
  };
  const value = useMemo(() => ({ user, isAuthenticated: Boolean(user), login, logout }), [user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
