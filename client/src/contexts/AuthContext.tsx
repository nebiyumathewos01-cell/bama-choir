import { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import type { Admin } from '../types';

interface AuthContextType {
  admin: Admin | null;
  token: string | null;
  isAdmin: boolean;
  login: (token: string, admin: Admin) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(
    () => localStorage.getItem('bama_token')
  );
  const [admin, setAdmin] = useState<Admin | null>(() => {
    const stored = localStorage.getItem('bama_admin');
    return stored ? JSON.parse(stored) : null;
  });

  const login = useCallback((t: string, a: Admin) => {
    localStorage.setItem('bama_token', t);
    localStorage.setItem('bama_admin', JSON.stringify(a));
    setToken(t);
    setAdmin(a);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('bama_token');
    localStorage.removeItem('bama_admin');
    setToken(null);
    setAdmin(null);
  }, []);

  return (
    <AuthContext.Provider value={{ admin, token, isAdmin: !!token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
