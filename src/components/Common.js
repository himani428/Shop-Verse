import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { FONTS, W, S, R } from '../utils/theme';

export const RatingStars = ({ rating = 0, size = 12, showNumber = true }) => {
  const { theme: t } = useTheme();
  const full  = Math.floor(Math.min(rating, 5));
  const empty = 5 - full;
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
      <View style={{ flexDirection: 'row' }}>
        {[...Array(full) ].map((_, i) => <Text key={`f${i}`} style={{ fontSize: size, color: t.amber }}>★</Text>)}
        {[...Array(empty)].map((_, i) => <Text key={`e${i}`} style={{ fontSize: size, color: t.brdM  }}>★</Text>)}
      </View>
      {showNumber && <Text style={{ fontSize: size, color: t.t2, fontWeight: W.semibold }}>{Number(rating).toFixed(1)}</Text>}
    </View>
  );
};

export const StockBadge = ({ stock = 0 }) => {
  const { theme: t } = useTheme();
  const oos = stock <= 0, low = stock > 0 && stock <= 10;
  const col = oos ? t.rose : low ? t.amber : t.emerald;
  const bg  = oos ? t.gRose : low ? t.gAmber : t.gEmerald;
  return (
    <View style={{ flexDirection:'row', alignItems:'center', backgroundColor: bg, borderRadius: R.full, paddingHorizontal: S[2], paddingVertical: 3, gap: 4, borderWidth: 1, borderColor: col + '44' }}>
      <View style={{ width: 5, height: 5, borderRadius: 3, backgroundColor: col }} />
      <Text style={{ fontSize: FONTS.xxs + 1, fontWeight: W.bold, color: col }}>
        {oos ? 'Out of Stock' : low ? `Only ${stock} left` : 'In Stock'}
      </Text>
    </View>
  );
};

export const ErrorView = ({ message, onRetry }) => {
  const { theme: t } = useTheme();
  const PrimaryButton = require('./PrimaryButton').default;
  return (
    <View style={{ flex:1, alignItems:'center', justifyContent:'center', padding: S[10], gap: S[4] }}>
      <View style={{ width:72, height:72, borderRadius:36, backgroundColor: t.gRose, borderWidth:1.5, borderColor: t.rose+'44', alignItems:'center', justifyContent:'center' }}>
        <Text style={{ fontSize: 30 }}>⚡</Text>
      </View>
      <Text style={{ fontSize: FONTS.xl, fontWeight: W.bold, color: t.t1, textAlign:'center' }}>Something went wrong</Text>
      <Text style={{ fontSize: FONTS.base, color: t.t2, textAlign:'center', lineHeight: 22 }}>{message}</Text>
      {onRetry && <PrimaryButton title="Try Again" onPress={onRetry} variant="outline" size="sm" icon="↺" />}
    </View>
  );
};
