import React, { useState, useRef } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  KeyboardAvoidingView, Platform, TouchableOpacity,
  Animated, Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth }     from '../context/AuthContext';
import { useTheme }    from '../context/ThemeContext';
import { authAPI }     from '../utils/api';
import { FONTS, W, S, R, glowShadow, cardShadow, NATIVE_DRIVER } from '../utils/theme';
import StyledInput   from '../components/StyledInput';
import PrimaryButton from '../components/PrimaryButton';
import ThemeToggle   from '../components/ThemeToggle';

const { width: SW } = Dimensions.get('window');
const CARD_W = Math.min(SW - S[4] * 2, 460);

const validateLogin  = (u, p) => {
  const e = {};
  if (!u.trim()) e.username = 'Username is required';
  if (!p)        e.password = 'Password is required';
  return e;
};
const validateSignup = (f) => {
  const e = {};
  if (!f.firstName.trim())              e.firstName = 'Required';
  if (!f.lastName.trim())               e.lastName  = 'Required';
  if (!f.email.trim())                  e.email     = 'Email is required';
  else if (!/\S+@\S+\.\S+/.test(f.email)) e.email  = 'Invalid email';
  if (!f.username.trim())               e.username  = 'Username is required';
  if (f.password.length < 6)            e.password  = 'Min 6 characters';
  if (f.password !== f.confirm)         e.confirm   = 'Passwords do not match';
  return e;
};

const PasswordStrength = ({ password, t }) => {
  if (!password) return null;
  const score = [password.length >= 8, /[A-Z]/.test(password), /[0-9]/.test(password), /[^A-Za-z0-9]/.test(password)].filter(Boolean).length;
  const labels = ['Too short', 'Weak', 'Fair', 'Good', 'Strong'];
  const cols   = ['#9A93BC', '#E11D48', '#F97316', '#FBBF24', '#34D399'];
  const col = cols[Math.min(score, 4)];
  return (
    <View style={{ marginTop: -S[2], marginBottom: S[4] }}>
      <View style={{ flexDirection: 'row', gap: 4, marginBottom: 5 }}>
        {[1,2,3,4].map(i => (
          <View key={i} style={{ flex: 1, height: 3, borderRadius: 2, backgroundColor: i <= score ? col : t.brd }} />
        ))}
      </View>
      <Text style={{ fontSize: FONTS.xs, color: col, fontWeight: W.semibold }}>{labels[score]}</Text>
    </View>
  );
};

export default function AuthScreen() {
  const { login }    = useAuth();
  const { theme: t } = useTheme();

  const [tab, setTab] = useState(0);
  const tabAnim       = useRef(new Animated.Value(0)).current;

  // Login state
  const [lUser, setLUser]       = useState('');
  const [lPass, setLPass]       = useState('');
  const [lShowPass, setLShow]   = useState(false);

  // Signup state
  const [sFirst,   setSFirst]   = useState('');
  const [sLast,    setSLast]    = useState('');
  const [sEmail,   setSEmail]   = useState('');
  const [sUser,    setSUser]    = useState('');
  const [sPass,    setSPass]    = useState('');
  const [sConfirm, setSConfirm] = useState('');
  const [showSP,   setShowSP]   = useState(false);
  const [showCP,   setShowCP]   = useState(false);

  const [loading,    setLoading]    = useState(false);
  const [errs,       setErrs]       = useState({});
  const [bannerErr,  setBannerErr]  = useState('');

  const switchTab = (idx) => {
    setTab(idx); setErrs({}); setBannerErr('');
    Animated.spring(tabAnim, { toValue: idx, friction: 8, tension: 110, useNativeDriver: NATIVE_DRIVER }).start();
  };

  const handleLogin = async () => {
    const e = validateLogin(lUser, lPass);
    if (Object.keys(e).length) { setErrs(e); return; }
    setLoading(true); setBannerErr(''); setErrs({});
    try {
      const data = await authAPI.login(lUser.trim(), lPass);
      await login(
        { id: data.id, username: data.username, email: data.email,
          firstName: data.firstName, lastName: data.lastName, image: data.image },
        data.token || data.accessToken,
      );
    } catch (err) {
      const st = err?.response?.status;
      setBannerErr(st === 400 || st === 401
        ? 'Invalid credentials. Try: kminchelle / 0lelplR'
        : 'Network error. Check your connection.');
    } finally { setLoading(false); }
  };

  const handleSignup = async () => {
    const e = validateSignup({ firstName: sFirst, lastName: sLast, email: sEmail, username: sUser, password: sPass, confirm: sConfirm });
    if (Object.keys(e).length) { setErrs(e); return; }
    setLoading(true); setBannerErr(''); setErrs({});
    try {
      const newUser = await authAPI.signup({
        firstName: sFirst.trim(), lastName: sLast.trim(),
        email: sEmail.trim(), username: sUser.trim(),
        password: sPass, age: 25, phone: '+1-000-000-0000',
      });
      await login(
        { id: newUser.id, username: newUser.username || sUser.trim(),
          email: newUser.email || sEmail.trim(),
          firstName: newUser.firstName || sFirst.trim(),
          lastName: newUser.lastName   || sLast.trim() },
        `signup_${Date.now()}`,
      );
    } catch (err) {
      setBannerErr(err?.response?.status === 400 ? 'Username already taken.' : 'Signup failed. Please try again.');
    } finally { setLoading(false); }
  };

  const indicatorX = tabAnim.interpolate({ inputRange: [0, 1], outputRange: [2, CARD_W / 2 - S[4] / 2] });

  return (
    <View style={[styles.root, { backgroundColor: t.bg }]}>
      <LinearGradient colors={t.grdHero} style={StyleSheet.absoluteFill} />
      {/* Decorative blobs */}
      <View style={[styles.blob1, { backgroundColor: t.violet, opacity: t.mode === 'dark' ? 0.07 : 0.05 }]} />
      <View style={[styles.blob2, { backgroundColor: t.cyan,   opacity: t.mode === 'dark' ? 0.05 : 0.03 }]} />

      {/* Theme toggle — top right */}
      <SafeAreaView style={styles.toggleSafe} edges={['top']}>
        <ThemeToggle />
      </SafeAreaView>

      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <ScrollView
          contentContainerStyle={[styles.scroll, { paddingHorizontal: Math.max(S[4], (SW - CARD_W) / 2) }]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* ── HERO ── */}
          <View style={styles.hero}>
            <View style={[styles.logoWrap, glowShadow(t)]}>
              <LinearGradient colors={t.grdBrand} start={{ x:0,y:0 }} end={{ x:1,y:1 }} style={styles.logo}>
                <Text style={styles.logoGlyph}>✦</Text>
              </LinearGradient>
            </View>
            <Text style={[styles.brandName, { color: t.t1 }]}>ShopVerse</Text>
            <Text style={[styles.brandTag, { color: t.t3 }]}>THE FUTURE OF DISCOVERY</Text>
          </View>

          {/* ── CARD ── */}
          <View style={[styles.card, { backgroundColor: t.bgCard, borderColor: t.brd }, cardShadow(t)]}>
            {/* Top accent strip */}
            <LinearGradient colors={t.grdBrand} start={{ x:0,y:0 }} end={{ x:1,y:0 }} style={styles.strip} />

            {/* Tab bar */}
            <View style={[styles.tabBar, { backgroundColor: t.bgEl, borderColor: t.brd }]}>
              {['Sign In','Sign Up'].map((label, idx) => (
                <TouchableOpacity key={label} onPress={() => switchTab(idx)} style={styles.tabBtn} activeOpacity={0.7}>
                  <Text style={[styles.tabTxt, { color: tab === idx ? t.t1 : t.t3, fontWeight: tab === idx ? W.bold : W.medium }]}>
                    {label}
                  </Text>
                </TouchableOpacity>
              ))}
              <Animated.View
                style={[styles.tabIndicator, { backgroundColor: t.bgCard, borderColor: t.brdM, transform: [{ translateX: indicatorX }] }]}
              />
            </View>

            <View style={styles.formBody}>
              {/* Error banner */}
              {!!bannerErr && (
                <View style={[styles.banner, { backgroundColor: t.gRose, borderColor: t.rose + '44' }]}>
                  <Text>⚠️</Text>
                  <Text style={[styles.bannerTxt, { color: t.rose }]}>{bannerErr}</Text>
                </View>
              )}

              {/* ── LOGIN ── */}
              {tab === 0 && (
                <View>
                  <StyledInput label="Username" value={lUser}
                    onChangeText={v => { setLUser(v); setErrs(p => ({ ...p, username: '' })); }}
                    placeholder="e.g. kminchelle" leftIcon="👤" error={errs.username} />

                  <StyledInput label="Password" value={lPass}
                    onChangeText={v => { setLPass(v); setErrs(p => ({ ...p, password: '' })); }}
                    placeholder="Enter your password" leftIcon="🔒"
                    secureTextEntry={!lShowPass} rightIcon={lShowPass ? '🙈' : '👁️'}
                    onRightPress={() => setLShow(p => !p)} error={errs.password} />

                  <PrimaryButton title={loading ? 'Signing in…' : 'Sign In'}
                    onPress={handleLogin} loading={loading} fullWidth style={{ marginBottom: S[4] }} />

                  {/* Demo autofill */}
                  <TouchableOpacity
                    style={[styles.demoBtn, { backgroundColor: t.bgEl, borderColor: t.brdM }]}
                    onPress={() => { setLUser('kminchelle'); setLPass('0lelplR'); setErrs({}); setBannerErr(''); }}
                    activeOpacity={0.75}
                  >
                    <Text style={{ fontSize: 18 }}>⚡</Text>
                    <View>
                      <Text style={[styles.demoTitle, { color: t.cyan }]}>Use Demo Credentials</Text>
                      <Text style={[styles.demoSub, { color: t.t3 }]}>kminchelle / 0lelplR</Text>
                    </View>
                  </TouchableOpacity>

                  <TouchableOpacity onPress={() => switchTab(1)} style={styles.switchRow}>
                    <Text style={[{ fontSize: FONTS.sm, color: t.t2 }]}>No account? </Text>
                    <Text style={[{ fontSize: FONTS.sm, fontWeight: W.bold, color: t.violet }]}>Sign Up →</Text>
                  </TouchableOpacity>
                </View>
              )}

              {/* ── SIGNUP ── */}
              {tab === 1 && (
                <View>
                  <View style={styles.nameRow}>
                    <View style={{ flex: 1 }}>
                      <StyledInput label="First Name" value={sFirst}
                        onChangeText={v => { setSFirst(v); setErrs(p=>({...p,firstName:''})); }}
                        placeholder="John" leftIcon="👤" error={errs.firstName} autoCapitalize="words" />
                    </View>
                    <View style={{ flex: 1 }}>
                      <StyledInput label="Last Name" value={sLast}
                        onChangeText={v => { setSLast(v); setErrs(p=>({...p,lastName:''})); }}
                        placeholder="Doe" leftIcon="👥" error={errs.lastName} autoCapitalize="words" />
                    </View>
                  </View>

                  <StyledInput label="Email" value={sEmail}
                    onChangeText={v => { setSEmail(v); setErrs(p=>({...p,email:''})); }}
                    placeholder="john@example.com" leftIcon="📧" keyboardType="email-address" error={errs.email} />

                  <StyledInput label="Username" value={sUser}
                    onChangeText={v => { setSUser(v); setErrs(p=>({...p,username:''})); }}
                    placeholder="Choose a username" leftIcon="🆔" error={errs.username} />

                  <StyledInput label="Password" value={sPass}
                    onChangeText={v => { setSPass(v); setErrs(p=>({...p,password:''})); }}
                    placeholder="Min 6 characters" leftIcon="🔒"
                    secureTextEntry={!showSP} rightIcon={showSP ? '🙈' : '👁️'}
                    onRightPress={() => setShowSP(p=>!p)} error={errs.password} />

                  <PasswordStrength password={sPass} t={t} />

                  <StyledInput label="Confirm Password" value={sConfirm}
                    onChangeText={v => { setSConfirm(v); setErrs(p=>({...p,confirm:''})); }}
                    placeholder="Re-enter password" leftIcon="🔐"
                    secureTextEntry={!showCP} rightIcon={showCP ? '🙈' : '👁️'}
                    onRightPress={() => setShowCP(p=>!p)} error={errs.confirm} />

                  <PrimaryButton title={loading ? 'Creating account…' : 'Create Account'}
                    onPress={handleSignup} loading={loading} fullWidth icon="🚀" style={{ marginBottom: S[4] }} />

                  <TouchableOpacity onPress={() => switchTab(0)} style={styles.switchRow}>
                    <Text style={[{ fontSize: FONTS.sm, color: t.t2 }]}>Have an account? </Text>
                    <Text style={[{ fontSize: FONTS.sm, fontWeight: W.bold, color: t.violet }]}>Sign In →</Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>
          </View>

          {/* Hint */}
          <View style={[styles.hintBox, { backgroundColor: t.bgCard, borderColor: t.brd }]}>
            <View style={[styles.hintDot, { backgroundColor: t.amber }]} />
            <View style={{ flex: 1 }}>
              <Text style={[styles.hintTitle, { color: t.amber }]}>DEMO ACCOUNT</Text>
              <Text style={[styles.hintLine, { color: t.t2 }]}>
                Login: <Text style={{ fontWeight: W.bold, color: t.violet }}>kminchelle</Text>
                {' / '}<Text style={{ fontWeight: W.bold, color: t.violet }}>0lelplR</Text>
              </Text>
              <Text style={[styles.hintLine, { color: t.t3, marginTop: 2 }]}>
                Or create a new account via Sign Up tab.
              </Text>
            </View>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  root:        { flex: 1 },
  scroll:      { flexGrow: 1, paddingBottom: S[12] },

  toggleSafe:  { position: 'absolute', top: 0, right: S[4], zIndex: 20, alignItems: 'flex-end', paddingTop: Platform.OS === 'ios' ? 54 : 14 },

  blob1: { position: 'absolute', width: 340, height: 340, borderRadius: 170, top: -100, right: -80 },
  blob2: { position: 'absolute', width: 240, height: 240, borderRadius: 120, bottom: 80, left: -60 },

  hero:       { alignItems: 'center', paddingTop: S[16], paddingBottom: S[7] },
  logoWrap:   { marginBottom: S[4] },
  logo:       { width: 88, height: 88, borderRadius: 44, alignItems: 'center', justifyContent: 'center' },
  logoGlyph:  { fontSize: 36, color: '#FFF' },
  brandName:  { fontSize: FONTS.hero, fontWeight: W.black, letterSpacing: -2.5, marginBottom: S[1] },
  brandTag:   { fontSize: FONTS.xs, fontWeight: W.semibold, letterSpacing: 4 },

  card:       { borderRadius: R.xxl, borderWidth: 1, overflow: 'hidden', marginBottom: S[4] },
  strip:      { height: 4 },

  tabBar:     { flexDirection: 'row', margin: S[4], borderRadius: R.xl, borderWidth: 1, padding: 3, position: 'relative', overflow: 'hidden' },
  tabBtn:     { flex: 1, alignItems: 'center', paddingVertical: S[2] + 1, zIndex: 2 },
  tabTxt:     { fontSize: FONTS.base },
  tabIndicator:{ position: 'absolute', top: 3, left: 3, width: '50%', height: '100%', borderRadius: R.lg - 1, borderWidth: 1, zIndex: 1 },

  formBody:   { paddingHorizontal: S[5], paddingBottom: S[5] },

  banner:     { flexDirection: 'row', alignItems: 'flex-start', borderRadius: R.lg, borderWidth: 1, padding: S[3], marginBottom: S[4], gap: S[2] },
  bannerTxt:  { flex: 1, fontSize: FONTS.sm, lineHeight: 19, fontWeight: W.medium },

  nameRow:    { flexDirection: 'row', gap: S[3] },

  demoBtn:    { flexDirection: 'row', alignItems: 'center', borderRadius: R.lg, borderWidth: 1, padding: S[3], gap: S[3], marginBottom: S[4] },
  demoTitle:  { fontSize: FONTS.sm, fontWeight: W.bold },
  demoSub:    { fontSize: FONTS.xs, marginTop: 1 },

  switchRow:  { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingTop: S[2] },

  hintBox:    { flexDirection: 'row', alignItems: 'flex-start', borderRadius: R.xl, borderWidth: 1, padding: S[4], gap: S[3] },
  hintDot:    { width: 8, height: 8, borderRadius: 4, marginTop: 4 },
  hintTitle:  { fontSize: FONTS.xxs + 1, fontWeight: W.black, letterSpacing: 2, marginBottom: S[1] },
  hintLine:   { fontSize: FONTS.sm, lineHeight: 20 },
});
