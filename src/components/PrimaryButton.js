import React from 'react';
import { TouchableOpacity, Text, View, ActivityIndicator, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../context/ThemeContext';
import { FONTS, W, S, R, glowShadow } from '../utils/theme';

const PY = { xs: S[1]+1, sm: S[2]+1, md: S[3]+2, lg: S[5] };
const PX = { xs: S[3],   sm: S[4],   md: S[6],   lg: S[8] };
const FS = { xs: FONTS.xs, sm: FONTS.sm, md: FONTS.base, lg: FONTS.lg };

const PrimaryButton = ({ title, onPress, loading, disabled, variant = 'gradient', size = 'md', icon, fullWidth, style, textStyle }) => {
  const { theme: t } = useTheme();
  const off = disabled || loading;
  const pad = { paddingVertical: PY[size], paddingHorizontal: PX[size] };
  const fs  = FS[size];

  const inner = loading
    ? <ActivityIndicator color={variant === 'gradient' ? '#FFF' : t.violet} size="small" />
    : (
      <View style={styles.row}>
        {icon && <Text style={{ fontSize: fs + 2 }}>{icon}</Text>}
        <Text style={[styles.txt, { fontSize: fs, color: variant === 'gradient' ? '#FFF' : t.violet }, textStyle]}>{title}</Text>
      </View>
    );

  if (variant === 'gradient') return (
    <TouchableOpacity onPress={onPress} disabled={off} activeOpacity={0.82}
      style={[styles.gradWrap, fullWidth && styles.full, off && styles.off, style, !off && glowShadow(t)]}>
      <LinearGradient colors={off ? [t.bgChip, t.bgEl] : t.grdBrand} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={[styles.grad, pad]}>
        {inner}
      </LinearGradient>
    </TouchableOpacity>
  );

  if (variant === 'outline') return (
    <TouchableOpacity onPress={onPress} disabled={off} activeOpacity={0.75}
      style={[styles.outline, pad, { borderColor: t.violet }, off && styles.off, fullWidth && styles.full, style]}>
      {inner}
    </TouchableOpacity>
  );

  return (
    <TouchableOpacity onPress={onPress} disabled={off} activeOpacity={0.6}
      style={[pad, off && styles.off, fullWidth && styles.full, style]}>
      <Text style={[{ fontSize: fs, color: t.t2, fontWeight: W.semibold }, textStyle]}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  gradWrap: { borderRadius: R.xl, overflow: 'hidden', alignSelf: 'flex-start' },
  grad:     { alignItems: 'center', justifyContent: 'center', borderRadius: R.xl },
  outline:  { borderWidth: 1.5, borderRadius: R.xl, alignItems: 'center', justifyContent: 'center', alignSelf: 'flex-start' },
  row:      { flexDirection: 'row', alignItems: 'center', gap: S[2] },
  txt:      { fontWeight: W.bold, letterSpacing: 0.3 },
  off:      { opacity: 0.45 },
  full:     { alignSelf: 'stretch' },
});

export default PrimaryButton;
