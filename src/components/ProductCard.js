import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../context/ThemeContext';
import { FONTS, W, S, R, cardShadow } from '../utils/theme';
import { RatingStars, StockBadge } from './Common';

const { width: SW } = Dimensions.get('window');

const ProductCard = ({ product, onViewDetails }) => {
  const { theme: t } = useTheme();
  const [imgErr, setImgErr] = useState(false);
  const cardW = Math.min(SW - S[4] * 2, 600);
  const hasDisc = product.discountPercentage > 0;
  const origPrice = hasDisc ? (product.price / (1 - product.discountPercentage / 100)).toFixed(2) : null;

  return (
    <View style={[styles.card, { backgroundColor: t.bgCard, borderColor: t.brd, width: cardW }, cardShadow(t)]}>

      {/* Image */}
      <View style={styles.imgWrap}>
        {!imgErr
          ? <Image source={{ uri: product.thumbnail }} style={styles.img} resizeMode="cover" onError={() => setImgErr(true)} />
          : <View style={[styles.imgFallback, { backgroundColor: t.bgEl }]}><Text style={{ fontSize: 48 }}>📦</Text></View>
        }
        <LinearGradient colors={['transparent', t.bgCard]} style={styles.imgFade} />

        {hasDisc && (
          <View style={[styles.discPill, { backgroundColor: t.rose }]}>
            <Text style={styles.discTxt}>−{Math.round(product.discountPercentage)}%</Text>
          </View>
        )}
        <View style={[styles.catPill, { backgroundColor: t.gViolet, borderColor: t.violet + '55' }]}>
          <Text style={[styles.catTxt, { color: t.violet }]} numberOfLines={1}>{product.category}</Text>
        </View>
      </View>

      {/* Body */}
      <View style={styles.body}>
        <Text style={[styles.brand, { color: t.cyan }]} numberOfLines={1}>
          {(product.brand || 'Unknown Brand').toUpperCase()}
        </Text>
        <Text style={[styles.title, { color: t.t1 }]} numberOfLines={2}>{product.title}</Text>

        <View style={styles.metaRow}>
          <RatingStars rating={product.rating} size={12} />
          <Text style={[styles.reviews, { color: t.t3 }]}>({product.reviews?.length ?? 0})</Text>
          <View style={[styles.dot, { backgroundColor: t.brdM }]} />
          <StockBadge stock={product.stock} />
        </View>

        <View style={[styles.divider, { backgroundColor: t.brd }]} />

        <View style={styles.footer}>
          <View>
            <Text style={[styles.price, { color: t.t1 }]}>${product.price.toFixed(2)}</Text>
            {origPrice && <Text style={[styles.origPrice, { color: t.t3 }]}>${origPrice}</Text>}
          </View>
          <TouchableOpacity onPress={() => onViewDetails?.(product)} activeOpacity={0.82} style={styles.ctaWrap}>
            <LinearGradient colors={t.grdBrand} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.cta}>
              <Text style={styles.ctaTxt}>View Details</Text>
              <Text style={styles.ctaTxt}>→</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card:        { borderRadius: R.xxl, marginHorizontal: S[4], marginBottom: S[4], borderWidth: 1, overflow: 'hidden', alignSelf: 'center' },
  imgWrap:     { height: 220, position: 'relative' },
  img:         { width: '100%', height: '100%' },
  imgFallback: { width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center' },
  imgFade:     { position: 'absolute', bottom: 0, left: 0, right: 0, height: 80 },
  discPill:    { position: 'absolute', top: S[3], right: S[3], borderRadius: R.sm, paddingHorizontal: S[2], paddingVertical: 3 },
  discTxt:     { color: '#FFF', fontSize: FONTS.xs, fontWeight: W.black },
  catPill:     { position: 'absolute', bottom: S[2], left: S[3], borderRadius: R.full, borderWidth: 1, paddingHorizontal: S[2], paddingVertical: 3, maxWidth: 140 },
  catTxt:      { fontSize: FONTS.xs, fontWeight: W.semibold, textTransform: 'capitalize' },
  body:        { padding: S[4] },
  brand:       { fontSize: FONTS.xxs + 1, fontWeight: W.black, letterSpacing: 2, marginBottom: S[1] },
  title:       { fontSize: FONTS.lg, fontWeight: W.bold, lineHeight: 26, letterSpacing: -0.2, marginBottom: S[2] },
  metaRow:     { flexDirection: 'row', alignItems: 'center', gap: S[2], marginBottom: S[3], flexWrap: 'wrap' },
  reviews:     { fontSize: FONTS.xs },
  dot:         { width: 3, height: 3, borderRadius: 2 },
  divider:     { height: 1, marginBottom: S[3] },
  footer:      { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  price:       { fontSize: FONTS.xxl, fontWeight: W.black, letterSpacing: -0.5 },
  origPrice:   { fontSize: FONTS.sm, textDecorationLine: 'line-through', marginTop: 1 },
  ctaWrap:     { borderRadius: R.lg, overflow: 'hidden' },
  cta:         { flexDirection: 'row', alignItems: 'center', gap: S[1], paddingVertical: S[2] + 2, paddingHorizontal: S[4] },
  ctaTxt:      { color: '#FFF', fontSize: FONTS.sm, fontWeight: W.bold },
});

export default ProductCard;
