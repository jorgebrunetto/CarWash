import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { Card, PrimaryButton, Screen, Subtitle, Title } from '@/components/ui';
import { Colors, Radius, Space } from '@/constants/theme';
import { useBank } from '@/context/BankContext';

export default function CardsScreen() {
  const { state } = useBank();
  const last4 = (state.phone.slice(-4) || '4281').padStart(4, '0');

  return (
    <Screen scroll onBack={() => router.back()}>
      <Title>Cartões</Title>
      <Subtitle>Um cartão virtual já está pronto. O físico chega após a verificação.</Subtitle>
      <View style={styles.cardVisual}>
        <Text style={styles.brand}>AUREA</Text>
        <Text style={styles.pan}>••••  ••••  ••••  {last4}</Text>
        <View style={styles.cardRow}>
          <Text style={styles.muted}>Virtual</Text>
          <Text style={styles.muted}>Válido 08/30</Text>
        </View>
      </View>
      <Card style={styles.row}>
        <Text style={styles.label}>Vencimento da fatura</Text>
        <Text style={styles.value}>Dia {state.invoiceDueDay}</Text>
      </Card>
      <Card style={styles.row}>
        <Text style={styles.label}>Compras internacionais</Text>
        <Text style={styles.value}>Ativas</Text>
      </Card>
      <PrimaryButton label="Mostrar dados do cartão" onPress={() => router.push('/activity')} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  cardVisual: {
    marginTop: Space.lg,
    backgroundColor: '#1E3A8A',
    borderRadius: Radius.xl,
    padding: 20,
    height: 180,
    justifyContent: 'space-between',
  },
  brand: { color: Colors.white, fontWeight: '800', letterSpacing: 2 },
  pan: { color: Colors.white, fontSize: 20, letterSpacing: 2 },
  cardRow: { flexDirection: 'row', justifyContent: 'space-between' },
  muted: { color: '#DBEAFE' },
  row: { marginTop: Space.md, flexDirection: 'row', justifyContent: 'space-between' },
  label: { color: Colors.textMuted },
  value: { color: Colors.white, fontWeight: '700' },
});
