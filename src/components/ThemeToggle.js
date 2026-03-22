import React, { useRef, useEffect } from 'react';
import { TouchableOpacity, Animated, Text, StyleSheet } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { R, NATIVE_DRIVER } from '../utils/theme';

const ThemeToggle = ({ style }) => {
  const { toggleTheme, themeMode } = useTheme();
  const isDark = themeMode === 'dark';
  const anim = useRef(new Animated.Value(isDark ? 0 : 1)).current;

  useEffect(() => {
    Animated.spring(anim, { toValue: isDark ? 0 : 1, friction: 7, tension: 100, useNativeDriver: NATIVE_DRIVER }).start();
  }, [isDark]);

  const tx = anim.interpolate({ inputRange: [0, 1], outputRange: [3, 27] });

  return (
    <TouchableOpacity
      onPress={toggleTheme}
      activeOpacity={0.85}
      style={[styles.track, { backgroundColor: isDark ? '#1E1E38' : '#E2DCF8', borderColor: isDark ? '#2C2C4A' : '#C4BBE8' }, style]}
    >
      <Text style={[styles.emoji, { left: 5 }]}>🌙</Text>
      <Text style={[styles.emoji, { right: 4 }]}>☀️</Text>
      <Animated.View style={[styles.thumb, { backgroundColor: isDark ? '#9B6DFF' : '#F59E0B', transform: [{ translateX: tx }] }]} />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  track: { width: 56, height: 30, borderRadius: R.full, borderWidth: 1.5, justifyContent: 'center', position: 'relative', overflow: 'hidden' },
  thumb: { position: 'absolute', width: 22, height: 22, borderRadius: 11, zIndex: 2 },
  emoji: { position: 'absolute', fontSize: 10, zIndex: 1 },
});

export default ThemeToggle;
