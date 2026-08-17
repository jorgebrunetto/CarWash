import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { Card, Screen, Subtitle, Title } from '@/components/ui';
import { Colors, Space } from '@/constants/theme';
import { useBank } from '@/context/BankContext';
import { formatDate, formatMoney } from '@/lib/format';

export default function ActivityScreen() {
  const { state } = useBank();

  return (
    <Screen scroll onBack={() => router.back()}>
      <Title>Atividade</Title>
      <Subtitle>Tudo o que entra e sai da sua conta Aurea.</Subtitle>
      {state.transactions.length === 0 ? (
        <Card style={styles.empty}>
          <Text style={styles.muted}>Nenhuma movimentação ainda. Faça um depósito para começar.</Text>
        </Card>
      ) : (
        state.transactions.map((tx) => (
          <Card key={tx.id} style={styles.row}>
            <View style={styles.flex}>
              <Text style={styles.title}>{tx.title}</Text>
              <Text style={styles.muted}>{tx.subtitle}</Text>
              <Text style={styles.date}>{formatDate(tx.createdAt)}</Text>
            </View>
            <Text style={[styles.amt, tx.amount > 0 && styles.credit]}>
              {tx.amount > 0 ? '+' : ''}
              {formatMoney(tx.amount, tx.currency)}
            </Text>
          </Card>
        ))
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  empty: { marginTop: Space.lg },
  row: { marginTop: Space.md, flexDirection: 'row', justifyContent: 'space-between', gap: 12 },
  flex: { flex: 1 },
  title: { color: Colors.white, fontWeight: '700' },
  muted: { color: Colors.textMuted, marginTop: 4 },
  date: { color: Colors.textMuted, marginTop: 6, fontSize: 12 },
  amt: { color: Colors.white, fontWeight: '800' },
  credit: { color: Colors.success },
});
