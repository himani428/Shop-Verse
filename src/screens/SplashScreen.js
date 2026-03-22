import React, { useEffect, useRef } from 'react';
import { View, Text, Animated, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../context/ThemeContext';
import { FONTS, W, NATIVE_DRIVER } from '../utils/theme';

const SplashScreen = () => {
  const { theme: t } = useTheme();
  const fade  = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.7)).current;
  const ty    = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fade,  { toValue: 1, duration: 600, useNativeDriver: NATIVE_DRIVER }),
      Animated.spring(scale, { toValue: 1, friction: 5, tension: 80, useNativeDriver: NATIVE_DRIVER }),
      Animated.timing(ty,    { toValue: 0, duration: 600, delay: 150, useNativeDriver: NATIVE_DRIVER }),
    ]).start();
  }, []);

  return (
    <View style={[styles.root, { backgroundColor: t.bg }]}>
      <LinearGradient colors={t.grdHero} style={StyleSheet.absoluteFill} />
      <View style={[styles.orb, { backgroundColor: t.violet, opacity: t.mode === 'dark' ? 0.07 : 0.05 }]} />
      <Animated.View style={{ opacity: fade, transform: [{ scale }], marginBottom: 24 }}>
        <LinearGradient colors={t.grdBrand} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.logo}>
          <Text style={styles.glyph}>✦</Text>
        </LinearGradient>
      </Animated.View>
      <Animated.View style={{ opacity: fade, transform: [{ translateY: ty }], alignItems: 'center', gap: 8 }}>
        <Text style={[styles.name, { color: t.t1 }]}>ShopVerse</Text>
        <Text style={[styles.tag, { color: t.t3 }]}>THE FUTURE OF DISCOVERY</Text>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  orb:  { position: 'absolute', width: 400, height: 400, borderRadius: 200, top: -150 },
  logo: { width: 90, height: 90, borderRadius: 45, alignItems: 'center', justifyContent: 'center' },
  glyph:{ fontSize: 38, color: '#FFF' },
  name: { fontSize: FONTS.hero, fontWeight: W.black, letterSpacing: -2 },
  tag:  { fontSize: FONTS.xs,   fontWeight: W.semibold, letterSpacing: 4 },
});

export default SplashScreen;
