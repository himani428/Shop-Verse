import React from 'react';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAuth }  from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import AuthScreen           from '../screens/AuthScreen';
import ProductListingScreen from '../screens/ProductListingScreen';
import SplashScreen         from '../screens/SplashScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  const { isAuthenticated, loading } = useAuth();
  const { theme: t, themeMode }      = useTheme();
  if (loading) return <SplashScreen />;

  const navTheme = themeMode === 'dark'
    ? { ...DarkTheme,    colors: { ...DarkTheme.colors,    background: t.bg, card: t.bgCard, border: t.brd } }
    : { ...DefaultTheme, colors: { ...DefaultTheme.colors, background: t.bg, card: t.bgCard, border: t.brd } };

  return (
    <NavigationContainer theme={navTheme}>
      <Stack.Navigator screenOptions={{ headerShown: false, animation: 'fade_from_bottom' }}>
        {isAuthenticated
          ? <Stack.Screen name="Products" component={ProductListingScreen} />
          : <Stack.Screen name="Auth"     component={AuthScreen} />
        }
      </Stack.Navigator>
    </NavigationContainer>
  );
}
