import { StyleSheet, Text } from 'react-native';

import { Card, Screen, Subtitle, Title } from '@/components/ui';
import { Colors, Space } from '@/constants/theme';
import { useBank } from '@/context/BankContext';

export default function PointsScreen() {
  const { state } = useBank();

  return (
    <Screen scroll>
      <Title>Aurea Points</Title>
      <Subtitle>Ganhe pontos em depósitos, Pix e compras no cartão. Troque por milhas e cashback.</Subtitle>
      <Card style={styles.hero}>
        <Text style={styles.kicker}>Seu saldo</Text>
        <Text style={styles.points}>{state.points}</Text>
        <Text style={styles.muted}>pontos disponíveis</Text>
      </Card>
      {[
        { title: 'Pix enviado', pts: '+5' },
        { title: 'Depósito', pts: '+1 a cada R$ 10' },
        { title: 'Cartão Metal', pts: '1,5x em compras' },
      ].map((item) => (
        <Card key={item.title} style={styles.row}>
          <Text style={styles.rowTitle}>{item.title}</Text>
          <Text style={styles.pts}>{item.pts}</Text>
        </Card>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: { marginTop: Space.lg, alignItems: 'center', gap: 4 },
  kicker: { color: Colors.textMuted },
  points: { color: Colors.white, fontSize: 48, fontWeight: '800' },
  muted: { color: Colors.textSecondary },
  row: { marginTop: Space.md, flexDirection: 'row', justifyContent: 'space-between' },
  rowTitle: { color: Colors.white, fontWeight: '700' },
  pts: { color: Colors.success, fontWeight: '700' },
});
