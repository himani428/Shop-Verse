import React, { useEffect, useCallback, useState } from 'react';
import {
  View, Text, FlatList, StyleSheet,
  TouchableOpacity, ActivityIndicator, Alert, Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth }     from '../context/AuthContext';
import { useTheme }    from '../context/ThemeContext';
import { useProducts } from '../hooks/useProducts';
import { FONTS, W, S, R, cardShadow, isWeb } from '../utils/theme';
import ProductCard   from '../components/ProductCard';
import LoadingCard   from '../components/LoadingCard';
import SearchBar     from '../components/SearchBar';
import PrimaryButton from '../components/PrimaryButton';
import ThemeToggle   from '../components/ThemeToggle';
import LogoutModal   from '../components/LogoutModal';
import { ErrorView } from '../components/Common';

const { width: SW } = Dimensions.get('window');

const StatChip = ({ icon, label, value, t, accent }) => (
  <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center', gap: S[2] }}>
    <Text style={{ fontSize: 16 }}>{icon}</Text>
    <View>
      <Text style={{ fontSize: FONTS.base, fontWeight: W.black, color: accent ? t.cyan : t.violet }}>{value}</Text>
      <Text style={{ fontSize: FONTS.xxs, fontWeight: W.bold, color: t.t3, letterSpacing: 0.8, textTransform: 'uppercase' }}>{label}</Text>
    </View>
  </View>
);

const ListHeader = ({ user, t, products, loading, total, searchQuery, handleSearch, onAvatarPress }) => (
  <View>
    <LinearGradient colors={t.grdHero} style={styles.topBar}>
      <SafeAreaView edges={['top']}>
        <View style={styles.topRow}>
          <View style={styles.topLeft}>
            <LinearGradient colors={t.grdBrand} start={{ x:0,y:0 }} end={{ x:1,y:1 }} style={styles.topLogo}>
              <Text style={{ fontSize: 18, color: '#FFF' }}>✦</Text>
            </LinearGradient>
            <View>
              <Text style={[styles.appTitle, { color: t.t1 }]}>ShopVerse</Text>
              <Text style={[{ fontSize: FONTS.xs, color: t.t2, fontWeight: W.medium }]} numberOfLines={1}>
                Hey, {user?.firstName || user?.username} 👋
              </Text>
            </View>
          </View>

          <View style={styles.topRight}>
            <ThemeToggle />
            {/* Avatar — tap to open logout */}
            <TouchableOpacity onPress={onAvatarPress} activeOpacity={0.8} style={styles.avatarWrap}>
              <LinearGradient colors={t.grdBrand} start={{ x:0,y:0 }} end={{ x:1,y:1 }} style={styles.avatar}>
                <Text style={styles.avatarChar}>
                  {(user?.firstName?.[0] || user?.username?.[0] || '?').toUpperCase()}
                </Text>
              </LinearGradient>
              <View style={[styles.onlineDot, { backgroundColor: t.emerald, borderColor: t.bg }]} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Stats strip */}
        {!loading && products.length > 0 && (
          <View style={[styles.statsStrip, { backgroundColor: t.bgCard, borderColor: t.brd }]}>
            <StatChip icon="📦" label="TOTAL"  value={total}           t={t} />
            <View style={[styles.stripDiv, { backgroundColor: t.brd }]} />
            <StatChip icon="✅" label="LOADED" value={products.length} t={t} />
            {!!searchQuery && <>
              <View style={[styles.stripDiv, { backgroundColor: t.brd }]} />
              <StatChip icon="🔍" label="QUERY" value={`"${searchQuery}"`} t={t} accent />
            </>}
          </View>
        )}
      </SafeAreaView>
    </LinearGradient>

    <SearchBar value={searchQuery} onChangeText={handleSearch} onClear={() => handleSearch('')} />

    <View style={styles.sectionRow}>
      <Text style={[styles.sectionTitle, { color: t.t1 }]}>
        {searchQuery ? `"${searchQuery}"` : 'All Products'}
      </Text>
      {!loading && products.length > 0 && (
        <View style={[styles.countChip, { backgroundColor: t.bgChip, borderColor: t.brdM }]}>
          <Text style={[{ fontSize: FONTS.xs, fontWeight: W.semibold, color: t.t2 }]}>{products.length} items</Text>
        </View>
      )}
    </View>
  </View>
);

const ProductListingScreen = () => {
  const { user, logout }   = useAuth();
  const { theme: t }       = useTheme();
  const [showLogout, setShowLogout] = useState(false);
  const {
    products, loading, loadingMore, error, hasMore, total,
    searchQuery, fetchProducts, handleSearch, loadMore, refresh,
  } = useProducts();

  useEffect(() => { fetchProducts('', 0, true); }, []);

  const handleConfirmLogout = useCallback(async () => {
    setShowLogout(false);
    // small delay for animation to complete
    setTimeout(() => logout(), 200);
  }, [logout]);

  const handleViewDetails = useCallback((p) => {
    Alert.alert(
      p.title,
      `💰 $${p.price?.toFixed(2)}\n🏷 ${p.brand || 'N/A'}\n📂 ${p.category}\n⭐ ${p.rating}/5\n📦 ${p.stock} in stock\n\n${p.description}`,
      [{ text: 'Close' }]
    );
  }, []);

  const renderFooter = () => {
    if (loadingMore) return (
      <View style={{ flexDirection:'row', alignItems:'center', justifyContent:'center', gap: S[2], paddingVertical: S[6] }}>
        <ActivityIndicator color={t.violet} size="small" />
        <Text style={{ fontSize: FONTS.sm, color: t.t2 }}>Loading more…</Text>
      </View>
    );
    if (!loading && hasMore && products.length > 0) return (
      <PrimaryButton title="Load More" onPress={loadMore} variant="outline" size="sm" icon="↓"
        style={{ alignSelf: 'center', marginVertical: S[4], minWidth: 160 }} />
    );
    if (!hasMore && products.length > 0) return (
      <View style={{ flexDirection:'row', alignItems:'center', marginHorizontal: S[4], marginVertical: S[6], gap: S[3] }}>
        <View style={{ flex:1, height:1, backgroundColor: t.brd }} />
        <Text style={{ fontSize: FONTS.xxs + 1, fontWeight: W.bold, color: t.t3, letterSpacing: 2 }}>ALL CAUGHT UP</Text>
        <View style={{ flex:1, height:1, backgroundColor: t.brd }} />
      </View>
    );
    return null;
  };

  const renderEmpty = () => {
    if (loading) return <View>{[0,1,2].map(i => <LoadingCard key={i} />)}</View>;
    return (
      <View style={{ alignItems:'center', paddingVertical: S[12], paddingHorizontal: S[8] }}>
        <View style={{ width:80, height:80, borderRadius:40, backgroundColor: t.bgEl, borderWidth:1, borderColor: t.brdM, alignItems:'center', justifyContent:'center', marginBottom: S[4] }}>
          <Text style={{ fontSize: 34 }}>🔍</Text>
        </View>
        <Text style={{ fontSize: FONTS.xl, fontWeight: W.bold, color: t.t1, textAlign:'center', marginBottom: S[2] }}>No products found</Text>
        <Text style={{ fontSize: FONTS.base, color: t.t2, textAlign:'center', lineHeight:23 }}>Try a different search.</Text>
        <PrimaryButton title="Clear Search" onPress={() => handleSearch('')}
          variant="outline" size="sm" icon="✕" style={{ marginTop: S[4] }} />
      </View>
    );
  };

  if (error && products.length === 0) return (
    <View style={[styles.root, { backgroundColor: t.bg }]}>
      <LinearGradient colors={t.grdHero} style={StyleSheet.absoluteFill} />
      <ErrorView message={error} onRetry={refresh} />
    </View>
  );

  return (
    <View style={[styles.root, { backgroundColor: t.bg }]}>
      <FlatList
        data={loading ? [] : products}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => <ProductCard product={item} onViewDetails={handleViewDetails} />}
        ListHeaderComponent={
          <ListHeader user={user} t={t} products={products} loading={loading}
            total={total} searchQuery={searchQuery}
            handleSearch={handleSearch} onAvatarPress={() => setShowLogout(true)} />
        }
        ListFooterComponent={renderFooter}
        ListEmptyComponent={renderEmpty}
        onEndReached={loadMore}
        onEndReachedThreshold={0.3}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.listContent,
          isWeb && { maxWidth: 680, alignSelf: 'center', width: '100%' },
        ]}
      />

      {/* Logout bottom sheet modal */}
      <LogoutModal
        visible={showLogout}
        user={user}
        onConfirm={handleConfirmLogout}
        onCancel={() => setShowLogout(false)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  root:        { flex: 1 },
  listContent: { paddingBottom: S[16] },
  topBar:      { paddingHorizontal: S[4], paddingBottom: S[4] },
  topRow:      { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: S[4] },
  topLeft:     { flexDirection: 'row', alignItems: 'center', gap: S[3] },
  topLogo:     { width: 42, height: 42, borderRadius: 21, alignItems: 'center', justifyContent: 'center' },
  appTitle:    { fontSize: FONTS.lg, fontWeight: W.black, letterSpacing: -0.5 },
  topRight:    { flexDirection: 'row', alignItems: 'center', gap: S[3] },
  avatarWrap:  { position: 'relative' },
  avatar:      { width: 42, height: 42, borderRadius: 21, alignItems: 'center', justifyContent: 'center' },
  avatarChar:  { color: '#FFF', fontSize: FONTS.lg, fontWeight: W.black },
  onlineDot:   { position: 'absolute', bottom: 1, right: 1, width: 10, height: 10, borderRadius: 5, borderWidth: 2 },
  statsStrip:  { flexDirection: 'row', alignItems: 'center', borderRadius: R.xl, borderWidth: 1, paddingVertical: S[3], paddingHorizontal: S[4] },
  stripDiv:    { width: 1, height: 28, marginHorizontal: S[3] },
  sectionRow:  { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: S[4], paddingVertical: S[2] },
  sectionTitle:{ fontSize: FONTS.base, fontWeight: W.bold },
  countChip:   { borderRadius: R.full, borderWidth: 1, paddingHorizontal: S[2], paddingVertical: 3 },
});

export default ProductListingScreen;
