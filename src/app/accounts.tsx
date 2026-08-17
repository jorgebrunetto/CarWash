import { router } from 'expo-router';
import { StyleSheet, Text } from 'react-native';

import { Card, Screen, Subtitle, Title } from '@/components/ui';
import { Colors, Space } from '@/constants/theme';
import { useBank } from '@/context/BankContext';
import { formatMoney } from '@/lib/format';
import type { Currency } from '@/types/bank';

const ACCOUNTS: { currency: Currency; name: string }[] = [
  { currency: 'BRL', name: 'Conta principal' },
  { currency: 'USD', name: 'Dólar americano' },
  { currency: 'EUR', name: 'Euro' },
];

export default function AccountsScreen() {
  const { state } = useBank();

  return (
    <Screen scroll onBack={() => router.back()}>
      <Title>Suas contas</Title>
      <Subtitle>Saldo disponível em cada moeda da Aurea.</Subtitle>
      {ACCOUNTS.map((account) => (
        <Card key={account.currency} style={styles.card}>
          <Text style={styles.name}>{account.name}</Text>
          <Text style={styles.bal}>{formatMoney(state.balances[account.currency], account.currency)}</Text>
        </Card>
      ))}
      <Card style={styles.card}>
        <Text style={styles.name}>Rendimento estimado</Text>
        <Text style={styles.muted}>Até 100% do CDI sobre o saldo em BRL na conta remunerada.</Text>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: { marginTop: Space.md },
  name: { color: Colors.white, fontWeight: '800' },
  bal: { color: Colors.white, fontSize: 24, marginTop: 8, fontWeight: '700' },
  muted: { color: Colors.textSecondary, marginTop: 6 },
});
