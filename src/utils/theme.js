import { Platform, Dimensions } from 'react-native';
const { width: SW } = Dimensions.get('window');

export const isWeb = Platform.OS === 'web';
export const NATIVE_DRIVER = !isWeb;

// Platform-safe shadow — NO shadow* on web, uses boxShadow CSS
export const mkShadow = (hex, y = 4, blur = 16, alpha = 0.25) => {
  if (isWeb) {
    const a = Math.round(alpha * 255).toString(16).padStart(2, '0');
    return { boxShadow: `0 ${y}px ${blur}px 0 ${hex}${a}` };
  }
  return { shadowColor: hex, shadowOffset: { width: 0, height: y }, shadowOpacity: alpha, shadowRadius: blur / 2, elevation: Math.max(2, y * 2) };
};

export const DARK = {
  mode: 'dark',
  bg: '#0B0B18', bgCard: '#12121F', bgEl: '#18182C', bgInput: '#1E1E30', bgChip: '#22223A',
  violet: '#9B6DFF', violetD: '#7C3AED', cyan: '#22D3EE', cyanD: '#06B6D4',
  rose: '#FB7185', amber: '#FBBF24', emerald: '#34D399',
  t1: '#F0ECFF', t2: '#8A84B0', t3: '#454168', tInv: '#0B0B18',
  brd: '#20203A', brdM: '#2C2C4A',
  gViolet: 'rgba(155,109,255,0.18)', gCyan: 'rgba(34,211,238,0.15)',
  gRose: 'rgba(251,113,133,0.14)', gAmber: 'rgba(251,191,36,0.14)', gEmerald: 'rgba(52,211,153,0.14)',
  grdBrand: ['#9B6DFF', '#22D3EE'], grdHero: ['#1A0A3C', '#0B0B18'],
  grdSuccess: ['#34D399', '#22D3EE'], grdRose: ['#FB7185', '#F97316'],
};

export const LIGHT = {
  mode: 'light',
  bg: '#F0EEFF', bgCard: '#FFFFFF', bgEl: '#E8E4F8', bgInput: '#EDE9FC', bgChip: '#E2DCF8',
  violet: '#7C3AED', violetD: '#6D28D9', cyan: '#0891B2', cyanD: '#0E7490',
  rose: '#E11D48', amber: '#D97706', emerald: '#059669',
  t1: '#1A1040', t2: '#52477A', t3: '#9A93BC', tInv: '#FFFFFF',
  brd: '#D8D2F0', brdM: '#C4BBE8',
  gViolet: 'rgba(124,58,237,0.10)', gCyan: 'rgba(8,145,178,0.09)',
  gRose: 'rgba(225,29,72,0.09)', gAmber: 'rgba(217,119,6,0.09)', gEmerald: 'rgba(5,150,105,0.09)',
  grdBrand: ['#7C3AED', '#0891B2'], grdHero: ['#EDE8FF', '#F0EEFF'],
  grdSuccess: ['#059669', '#0891B2'], grdRose: ['#E11D48', '#EA580C'],
};

export const FONTS = { xxs: 9, xs: 11, sm: 13, md: 14, base: 16, lg: 18, xl: 22, xxl: 28, hero: 36 };
export const W = { thin:'200', light:'300', regular:'400', medium:'500', semibold:'600', bold:'700', extrabold:'800', black:'900' };
export const S = { 1:4, 2:8, 3:12, 4:16, 5:20, 6:24, 7:28, 8:32, 10:40, 12:48, 16:64 };
export const R = { xs:4, sm:8, md:12, lg:16, xl:20, xxl:28, full:999 };

export const cardShadow = (t) => mkShadow(t.violet, 4, 20, 0.14);
export const glowShadow = (t) => mkShadow(t.violet, 0, 28, 0.42);
export const inputShadow = (t) => mkShadow(t.cyan, 0, 14, 0.22);
