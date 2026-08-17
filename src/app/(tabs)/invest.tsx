import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { Card, PrimaryButton, Screen, Subtitle, Title } from '@/components/ui';
import { Colors, Space } from '@/constants/theme';
import { useBank } from '@/context/BankContext';
import { formatMoney } from '@/lib/format';

export default function InvestScreen() {
  const { state } = useBank();
  const yieldBalance = Math.round(state.balances.BRL * 0.35);

  return (
    <Screen scroll>
      <Title>Investir</Title>
      <Subtitle>Contas remuneradas, ações e metais — comece com o saldo da sua conta principal.</Subtitle>
      <Card style={styles.hero}>
        <Text style={styles.kicker}>Conta remunerada</Text>
        <Text style={styles.big}>Até 100% do CDI</Text>
        <Text style={styles.muted}>Estimativa sobre seu saldo: {formatMoney(yieldBalance)}</Text>
        <PrimaryButton label="Depositar agora" onPress={() => router.push('/deposit')} />
      </Card>
      {[
        { title: 'Ações', body: 'Invista em empresas globais a partir de R$ 10.' },
        { title: 'Ouro e prata', body: 'Exposição a metais com liquidez diária.' },
        { title: 'Fundos', body: 'Carteiras prontas para diferentes perfis.' },
      ].map((item) => (
        <Card key={item.title} style={styles.row}>
          <View>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.muted}>{item.body}</Text>
          </View>
        </Card>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: { marginTop: Space.lg, gap: 10 },
  kicker: { color: Colors.textMuted },
  big: { color: Colors.white, fontSize: 28, fontWeight: '800' },
  muted: { color: Colors.textSecondary },
  row: { marginTop: Space.md },
  title: { color: Colors.white, fontWeight: '800', marginBottom: 4 },
});
