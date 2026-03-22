import React, { useRef, useEffect } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, Animated,
  Modal, TouchableWithoutFeedback, Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../context/ThemeContext';
import { FONTS, W, S, R, NATIVE_DRIVER, cardShadow } from '../utils/theme';

const { height: SH } = Dimensions.get('window');

const LogoutModal = ({ visible, user, onConfirm, onCancel }) => {
  const { theme: t } = useTheme();
  const slideY  = useRef(new Animated.Value(300)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.timing(opacity, { toValue: 1, duration: 250, useNativeDriver: NATIVE_DRIVER }),
        Animated.spring(slideY,  { toValue: 0, friction: 8, tension: 100, useNativeDriver: NATIVE_DRIVER }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(opacity, { toValue: 0, duration: 200, useNativeDriver: NATIVE_DRIVER }),
        Animated.timing(slideY,  { toValue: 300, duration: 200, useNativeDriver: NATIVE_DRIVER }),
      ]).start();
    }
  }, [visible]);

  if (!visible) return null;

  return (
    <Modal transparent visible={visible} animationType="none" onRequestClose={onCancel}>
      <TouchableWithoutFeedback onPress={onCancel}>
        <Animated.View style={[styles.backdrop, { opacity }]} />
      </TouchableWithoutFeedback>

      <Animated.View
        style={[styles.sheet, { backgroundColor: t.bgCard, borderColor: t.brd, transform: [{ translateY: slideY }] }, cardShadow(t)]}
      >
        {/* Handle bar */}
        <View style={[styles.handle, { backgroundColor: t.brdM }]} />

        {/* Avatar + name */}
        <View style={styles.profile}>
          <LinearGradient colors={t.grdBrand} start={{ x:0,y:0 }} end={{ x:1,y:1 }} style={styles.avatar}>
            <Text style={styles.avatarTxt}>
              {(user?.firstName?.[0] || user?.username?.[0] || '?').toUpperCase()}
            </Text>
          </LinearGradient>
          <View>
            <Text style={[styles.profileName, { color: t.t1 }]}>
              {user?.firstName} {user?.lastName}
            </Text>
            <Text style={[styles.profileUser, { color: t.t3 }]}>@{user?.username}</Text>
          </View>
        </View>

        <View style={[styles.divider, { backgroundColor: t.brd }]} />

        <Text style={[styles.title, { color: t.t1 }]}>Sign Out?</Text>
        <Text style={[styles.subtitle, { color: t.t2 }]}>
          You'll need to sign in again to access your account.
        </Text>

        {/* Logout button */}
        <TouchableOpacity onPress={onConfirm} activeOpacity={0.82} style={styles.logoutBtnWrap}>
          <LinearGradient colors={t.grdRose} start={{ x:0,y:0 }} end={{ x:1,y:0 }} style={styles.logoutBtn}>
            <Text style={styles.logoutIcon}>🚪</Text>
            <Text style={styles.logoutTxt}>Sign Out</Text>
          </LinearGradient>
        </TouchableOpacity>

        {/* Cancel */}
        <TouchableOpacity onPress={onCancel} style={[styles.cancelBtn, { backgroundColor: t.bgEl, borderColor: t.brdM }]} activeOpacity={0.75}>
          <Text style={[styles.cancelTxt, { color: t.t2 }]}>Cancel</Text>
        </TouchableOpacity>
      </Animated.View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop:    { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.5)' },
  sheet: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    borderTopLeftRadius: R.xxl + 4, borderTopRightRadius: R.xxl + 4,
    borderWidth: 1, borderBottomWidth: 0,
    padding: S[6], paddingBottom: S[10],
  },
  handle:    { width: 40, height: 4, borderRadius: 2, alignSelf: 'center', marginBottom: S[6] },
  profile:   { flexDirection: 'row', alignItems: 'center', gap: S[4], marginBottom: S[5] },
  avatar:    { width: 56, height: 56, borderRadius: 28, alignItems: 'center', justifyContent: 'center' },
  avatarTxt: { color: '#FFF', fontSize: FONTS.xl, fontWeight: W.black },
  profileName:{ fontSize: FONTS.lg, fontWeight: W.bold },
  profileUser:{ fontSize: FONTS.sm, marginTop: 2 },
  divider:    { height: 1, marginBottom: S[5] },
  title:      { fontSize: FONTS.xl, fontWeight: W.black, marginBottom: S[1] },
  subtitle:   { fontSize: FONTS.base, lineHeight: 22, marginBottom: S[6] },
  logoutBtnWrap: { borderRadius: R.xl, overflow: 'hidden', marginBottom: S[3] },
  logoutBtn:  { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: S[2], paddingVertical: S[4] },
  logoutIcon: { fontSize: 18 },
  logoutTxt:  { color: '#FFF', fontSize: FONTS.base, fontWeight: W.bold },
  cancelBtn:  { borderRadius: R.xl, borderWidth: 1.5, paddingVertical: S[3] + 2, alignItems: 'center' },
  cancelTxt:  { fontSize: FONTS.base, fontWeight: W.semibold },
});

export default LogoutModal;
