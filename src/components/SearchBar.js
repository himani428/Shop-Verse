import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet, Platform } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { FONTS, W, S, R, inputShadow } from '../utils/theme';

const SearchBar = ({ value, onChangeText, onClear, placeholder = 'Search products, brands…' }) => {
  const { theme: t } = useTheme();
  const [focused, setFocused] = useState(false);

  return (
    <View style={[
      styles.bar,
      { backgroundColor: t.bgInput, borderColor: focused ? t.cyan : t.brd },
      focused && inputShadow(t),
    ]}>
      <Text style={styles.searchIcon}>🔍</Text>
      <TextInput
        style={[styles.input, { color: t.t1 }]}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={t.t3}
        autoCapitalize="none"
        returnKeyType="search"
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        selectionColor={t.cyan}
        autoCorrect={false}
        spellCheck={false}
      />
      {value.length > 0 && (
        <TouchableOpacity
          onPress={onClear}
          style={[styles.clearBtn, { backgroundColor: t.bgChip }]}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Text style={[styles.clearTxt, { color: t.t2 }]}>✕</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row', alignItems: 'center',
    marginHorizontal: S[4], marginVertical: S[2],
    borderRadius: R.xl, borderWidth: 1.5,
    paddingHorizontal: S[4], paddingVertical: S[3], gap: S[2],
  },
  searchIcon:{ fontSize: 14 },
  input:     { flex: 1, fontSize: FONTS.base, fontWeight: W.medium, padding: 0, backgroundColor: 'transparent' },
  clearBtn:  { width: 22, height: 22, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  clearTxt:  { fontSize: FONTS.xs, fontWeight: W.bold },
});

export default SearchBar;
