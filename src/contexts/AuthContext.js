import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { DEMO_USERS } from '../data/demoData';

const AuthContext = createContext(null);
const SESSION_KEY = '@studenthub/session_v1';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    async function restoreSession() {
      try {
        const saved = await AsyncStorage.getItem(SESSION_KEY);
        if (saved && active) setUser(JSON.parse(saved));
      } catch (error) {
        console.warn('Session tidak dapat dipulihkan:', error);
      } finally {
        if (active) setLoading(false);
      }
    }
    restoreSession();
    return () => { active = false; };
  }, []);

  const signIn = async (username, password) => {
    const normalizedUsername = username.trim().toLowerCase();
    const found = DEMO_USERS.find(
      (item) => item.username.toLowerCase() === normalizedUsername && item.password === password
    );

    if (!found) {
      return { success: false, message: 'Username atau password tidak sesuai.' };
    }

    const { password: omittedPassword, ...safeUser } = found;
    await AsyncStorage.setItem(SESSION_KEY, JSON.stringify(safeUser));
    setUser(safeUser);
    return { success: true, user: safeUser };
  };

  const signOut = async () => {
    await AsyncStorage.removeItem(SESSION_KEY);
    setUser(null);
  };

  const value = useMemo(() => ({ user, loading, signIn, signOut }), [user, loading]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth harus digunakan di dalam AuthProvider');
  return context;
}
