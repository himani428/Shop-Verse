import React, { createContext, useContext, useState, useEffect } from 'react';
import { useColorScheme } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { DARK, LIGHT } from '../utils/theme';
const Ctx = createContext(null);

export const ThemeProvider = ({ children }) => {
  const sys = useColorScheme();
  const [mode, setMode] = useState(null);
  useEffect(() => { AsyncStorage.getItem('themeMode').then(v => { if (v === 'dark' || v === 'light') setMode(v); }); }, []);
  const resolved = mode ?? sys ?? 'light';
  const theme = resolved === 'dark' ? DARK : LIGHT;
  const toggleTheme = async () => { const n = resolved === 'dark' ? 'light' : 'dark'; setMode(n); await AsyncStorage.setItem('themeMode', n); };
  return <Ctx.Provider value={{ theme, themeMode: resolved, toggleTheme }}>{children}</Ctx.Provider>;
};

export const useTheme = () => { const c = useContext(Ctx); if (!c) throw new Error('outside ThemeProvider'); return c; };
