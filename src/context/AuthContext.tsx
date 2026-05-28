import { createContext, useContext, useState, type ReactNode } from 'react';

interface User {
  name: string;
  email: string;
  role: string;
  phone: string;
  initials: string;
  avatarColor: string;
}

interface AuthCtx {
  user: User | null;
  isAuthed: boolean;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  updateUser: (patch: Partial<User>) => void;
}

const AuthContext = createContext<AuthCtx | undefined>(undefined);

const DEFAULT_USER: User = {
  name: 'Martin Krajči',
  email: 'admin@fightshop.sk',
  role: 'Administrátor',
  phone: '+421 905 123 456',
  initials: 'MK',
  avatarColor: 'bg-brand-600',
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('fs-auth');
    return saved ? JSON.parse(saved) : null;
  });

  const login = (email: string, _password: string) => {
    const u: User = {
      ...DEFAULT_USER,
      email: email || DEFAULT_USER.email,
    };
    setUser(u);
    localStorage.setItem('fs-auth', JSON.stringify(u));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('fs-auth');
  };

  const updateUser = (patch: Partial<User>) => {
    if (!user) return;
    const next = { ...user, ...patch };
    setUser(next);
    localStorage.setItem('fs-auth', JSON.stringify(next));
  };

  return (
    <AuthContext.Provider value={{ user, isAuthed: !!user, login, logout, updateUser }}>{children}</AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
