import { router } from 'expo-router';
import { Pressable, StyleSheet, Text } from 'react-native';

import { Card, Screen, Title } from '@/components/ui';
import { Colors, Space } from '@/constants/theme';

const ITEMS = [
  { label: 'Atividade', href: '/activity' },
  { label: 'Cartões', href: '/cards' },
  { label: 'Contas', href: '/accounts' },
  { label: 'Pix', href: '/pix' },
  { label: 'Depositar', href: '/deposit' },
  { label: 'Câmbio', href: '/transfer' },
  { label: 'Configurações', href: '/settings' },
] as const;

export default function MoreScreen() {
  return (
    <Screen scroll onBack={() => router.back()}>
      <Title>Mais</Title>
      {ITEMS.map((item) => (
        <Pressable key={item.href} onPress={() => router.push(item.href)}>
          <Card style={styles.row}>
            <Text style={styles.label}>{item.label}</Text>
            <Text style={styles.chevron}>›</Text>
          </Card>
        </Pressable>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: { marginTop: Space.md, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  label: { color: Colors.white, fontSize: 16, fontWeight: '600' },
  chevron: { color: Colors.textMuted, fontSize: 22 },
});
