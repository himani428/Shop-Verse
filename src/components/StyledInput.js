import React, { useState } from 'react';
import { View, TextInput, Text, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { FONTS, W, S, R, inputShadow } from '../utils/theme';

// Injects a global <style> tag once on web to kill browser black outline
if (Platform.OS === 'web') {
  try {
    if (typeof document !== 'undefined' && !document.getElementById('sv-input-fix')) {
      const style = document.createElement('style');
      style.id = 'sv-input-fix';
      style.textContent = `
        input, textarea { outline: none !important; outline-width: 0 !important; box-shadow: none !important; }
        input:focus, textarea:focus { outline: none !important; }
      `;
      document.head.appendChild(style);
    }
  } catch (_) {}
}

const StyledInput = ({
  label, value, onChangeText, placeholder,
  secureTextEntry, keyboardType, autoCapitalize = 'none',
  leftIcon, rightIcon, onRightPress, error, style, editable = true,
}) => {
  const { theme: t } = useTheme();
  const [focused, setFocused] = useState(false);

  return (
    <View style={[{ marginBottom: S[4] }, style]}>
      {label && (
        <Text style={[styles.label, { color: focused ? t.cyan : t.t2 }]}>{label}</Text>
      )}
      <View style={[
        styles.box,
        { backgroundColor: t.bgInput, borderColor: focused ? t.cyan : error ? t.rose : t.brd },
        focused && inputShadow(t),
        !editable && { opacity: 0.5 },
      ]}>
        {leftIcon && <Text style={styles.iconTxt}>{leftIcon}</Text>}
        <TextInput
          style={[styles.input, { color: t.t1 }]}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={t.t3}
          secureTextEntry={secureTextEntry}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          selectionColor={t.cyan}
          editable={editable}
          autoCorrect={false}
          spellCheck={false}
        />
        {rightIcon && (
          <TouchableOpacity onPress={onRightPress} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
            <Text style={[styles.iconTxt, { color: t.t3 }]}>{rightIcon}</Text>
          </TouchableOpacity>
        )}
      </View>
      {!!error && <Text style={[styles.errTxt, { color: t.rose }]}>⚠ {error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  label:  { fontSize: FONTS.xs, fontWeight: W.bold, letterSpacing: 1.3, textTransform: 'uppercase', marginBottom: S[2] },
  box:    { flexDirection: 'row', alignItems: 'center', borderRadius: R.lg, borderWidth: 1.5, paddingHorizontal: S[4], paddingVertical: S[3], gap: S[2] },
  iconTxt:{ fontSize: 16 },
  input:  { flex: 1, fontSize: FONTS.base, fontWeight: W.medium, padding: 0, minHeight: 24, backgroundColor: 'transparent' },
  errTxt: { marginTop: S[1], fontSize: FONTS.xs, fontWeight: W.semibold },
});

export default StyledInput;
