import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
const Ctx = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser]       = useState(null);
  const [token, setToken]     = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => { restore(); }, []);

  const restore = async () => {
    try {
      const [t, u] = await AsyncStorage.multiGet(['authToken', 'authUser']);
      if (t[1] && u[1]) { setToken(t[1]); setUser(JSON.parse(u[1])); }
    } catch (_) {} finally { setLoading(false); }
  };

  const login = async (userData, authToken) => {
    const tok = authToken || `local_${Date.now()}`;
    await AsyncStorage.multiSet([['authToken', tok], ['authUser', JSON.stringify(userData)]]);
    setToken(tok); setUser(userData);
  };

  const logout = async () => {
    await AsyncStorage.multiRemove(['authToken', 'authUser']);
    setToken(null); setUser(null);
  };

  return (
    <Ctx.Provider value={{ user, token, loading, login, logout, isAuthenticated: !!token }}>
      {children}
    </Ctx.Provider>
  );
};

export const useAuth = () => { const c = useContext(Ctx); if (!c) throw new Error('outside AuthProvider'); return c; };
