import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet, Dimensions } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { S, R, NATIVE_DRIVER } from '../utils/theme';

const { width: SW } = Dimensions.get('window');

const Bone = ({ w, h, br = R.sm, style }) => {
  const { theme: t } = useTheme();
  const anim = useRef(new Animated.Value(0.25)).current;
  useEffect(() => {
    const loop = Animated.loop(Animated.sequence([
      Animated.timing(anim, { toValue: 0.9,  duration: 900, useNativeDriver: NATIVE_DRIVER }),
      Animated.timing(anim, { toValue: 0.25, duration: 900, useNativeDriver: NATIVE_DRIVER }),
    ]));
    loop.start();
    return () => loop.stop();
  }, []);
  return <Animated.View style={[{ width: w, height: h, borderRadius: br, backgroundColor: t.bgEl, opacity: anim }, style]} />;
};

const LoadingCard = () => {
  const { theme: t } = useTheme();
  const cardW = Math.min(SW - S[4] * 2, 600);
  return (
    <View style={[styles.card, { backgroundColor: t.bgCard, borderColor: t.brd, width: cardW }]}>
      <Bone w="100%" h={200} br={0} />
      <View style={styles.body}>
        <Bone w={70} h={10} style={{ marginBottom: S[2] }} />
        <Bone w="86%" h={18} style={{ marginBottom: S[2] }} />
        <Bone w="55%" h={14} style={{ marginBottom: S[3] }} />
        <Bone w={100} h={10} style={{ marginBottom: S[4] }} />
        <View style={[styles.div, { backgroundColor: t.brd }]} />
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <Bone w={76} h={26} br={R.md} />
          <Bone w={116} h={40} br={R.lg} />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: { borderRadius: R.xxl, marginHorizontal: S[4], marginBottom: S[4], borderWidth: 1, overflow: 'hidden', alignSelf: 'center' },
  body: { padding: S[4] },
  div:  { height: 1, marginBottom: S[4] },
});

export default LoadingCard;
