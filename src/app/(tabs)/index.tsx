import { router } from 'expo-router';
import { ImageBackground, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

import { Colors, Radius, Space } from '@/constants/theme';
import { useBank } from '@/context/BankContext';
import { formatMoney } from '@/lib/format';

const ACTIONS = [
  { id: 'deposit', label: 'Depositar', icon: '+', href: '/deposit' },
  { id: 'pix', label: 'Pix', icon: '◇', href: '/pix' },
  { id: 'move', label: 'Movimentar', icon: '⇄', href: '/transfer' },
  { id: 'more', label: 'Mais', icon: '···', href: '/more' },
] as const;

export default function HomeScreen() {
  const { state, initials, setKyc } = useBank();
  const total = state.balances.BRL;

  return (
    <LinearGradient colors={['#1A213D', '#000']} style={styles.flex}>
      <SafeAreaView style={styles.flex}>
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <View style={styles.header}>
            <Pressable onPress={() => router.push('/settings')} style={styles.avatar}>
              <Text style={styles.avatarText}>{initials}</Text>
            </Pressable>
            <Pressable onPress={() => router.push('/search')} style={styles.search}>
              <Text style={styles.searchText}>⌕  Pesquisar</Text>
            </Pressable>
            <Pressable onPress={() => router.push('/(tabs)/invest')} style={styles.round}>
              <Text style={styles.roundIcon}>▦</Text>
            </Pressable>
            <Pressable onPress={() => router.push('/cards')} style={styles.round}>
              <Text style={styles.roundIcon}>▣</Text>
            </Pressable>
          </View>

          <View style={styles.hero}>
            {total > 0 ? (
              <>
                <Text style={styles.heroLabel}>Saldo em BRL</Text>
                <Text style={styles.heroTitle}>{formatMoney(total)}</Text>
              </>
            ) : (
              <Text style={styles.heroTitle}>Descubra todas as contas</Text>
            )}
            <Pressable onPress={() => router.push('/accounts')} style={styles.accountsBtn}>
              <Text style={styles.accountsBtnText}>Contas</Text>
            </Pressable>
          </View>

          <View style={styles.actions}>
            {ACTIONS.map((action) => (
              <Pressable key={action.id} onPress={() => router.push(action.href)} style={styles.action}>
                <View style={styles.actionIcon}>
                  <Text style={styles.actionGlyph}>{action.icon}</Text>
                </View>
                <Text style={styles.actionLabel}>{action.label}</Text>
              </Pressable>
            ))}
          </View>

          {state.kycStatus === 'failed' ? (
            <View style={styles.alert}>
              <View style={styles.alertHead}>
                <Text style={styles.docIcon}>🪪</Text>
                <Pressable onPress={() => setKyc('pending')}>
                  <Text style={styles.close}>×</Text>
                </Pressable>
              </View>
              <Text style={styles.alertTitle}>Verification failed</Text>
              <Text style={styles.alertBody}>
                Unfortunately, we couldn&apos;t verify your document. Tap to try again
              </Text>
              <Pressable onPress={() => router.push('/verify-document')} style={styles.upload}>
                <Text style={styles.uploadText}>Upload document</Text>
              </Pressable>
            </View>
          ) : null}

          <Pressable onPress={() => router.push('/accounts')} style={styles.promo}>
            <ImageBackground
              source={{ uri: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200' }}
              style={styles.promoBg}
              imageStyle={{ borderRadius: Radius.lg }}>
              <LinearGradient colors={['transparent', 'rgba(0,0,0,0.75)']} style={styles.promoShade}>
                <Text style={styles.promoText}>Até 100,00% do CDI nas contas remuneradas</Text>
              </LinearGradient>
            </ImageBackground>
          </Pressable>

          {state.transactions.slice(0, 4).map((tx) => (
            <Pressable key={tx.id} onPress={() => router.push('/activity')} style={styles.tx}>
              <View>
                <Text style={styles.txTitle}>{tx.title}</Text>
                <Text style={styles.txSub}>{tx.subtitle}</Text>
              </View>
              <Text style={[styles.txAmt, tx.amount < 0 && styles.txDebit]}>
                {tx.amount > 0 ? '+' : ''}
                {formatMoney(tx.amount, tx.currency)}
              </Text>
            </Pressable>
          ))}
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { padding: Space.lg, paddingBottom: 120, gap: 18 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.homeAvatar,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: Colors.white, fontWeight: '800' },
  search: {
    flex: 1,
    height: 40,
    borderRadius: 999,
    backgroundColor: Colors.card,
    justifyContent: 'center',
    paddingHorizontal: 14,
  },
  searchText: { color: Colors.textMuted },
  round: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  roundIcon: { color: Colors.white, fontSize: 16 },
  hero: { alignItems: 'center', paddingVertical: 28, gap: 12 },
  heroLabel: { color: Colors.textMuted },
  heroTitle: { color: Colors.white, fontSize: 32, fontWeight: '800', textAlign: 'center' },
  accountsBtn: {
    backgroundColor: Colors.cardElevated,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 999,
  },
  accountsBtnText: { color: Colors.white, fontWeight: '600' },
  actions: { flexDirection: 'row', justifyContent: 'space-around' },
  action: { alignItems: 'center', gap: 8, width: 76 },
  actionIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionGlyph: { color: Colors.white, fontSize: 22 },
  actionLabel: { color: Colors.white, fontSize: 12 },
  alert: { backgroundColor: Colors.card, borderRadius: Radius.lg, padding: 16, gap: 8 },
  alertHead: { flexDirection: 'row', justifyContent: 'space-between' },
  docIcon: { fontSize: 22 },
  close: { color: Colors.white, fontSize: 22 },
  alertTitle: { color: Colors.white, fontSize: 18, fontWeight: '800' },
  alertBody: { color: Colors.textSecondary, lineHeight: 20 },
  upload: {
    backgroundColor: '#D4D4D8',
    borderRadius: Radius.md,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 6,
  },
  uploadText: { color: Colors.black, fontWeight: '700' },
  promo: { height: 160, borderRadius: Radius.lg, overflow: 'hidden' },
  promoBg: { flex: 1 },
  promoShade: { flex: 1, justifyContent: 'flex-end', padding: 16 },
  promoText: { color: Colors.white, fontSize: 22, fontWeight: '800' },
  tx: {
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  txTitle: { color: Colors.white, fontWeight: '700' },
  txSub: { color: Colors.textMuted, marginTop: 4, fontSize: 12 },
  txAmt: { color: Colors.success, fontWeight: '700' },
  txDebit: { color: Colors.white },
});
