import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { Card, Field, Screen, Title } from '@/components/ui';
import { Colors, Space } from '@/constants/theme';
import { useBank } from '@/context/BankContext';
import { formatMoney } from '@/lib/format';

const SHORTCUTS = [
  { label: 'Pix', href: '/pix' },
  { label: 'Depositar', href: '/deposit' },
  { label: 'Cartões', href: '/cards' },
  { label: 'Cripto', href: '/(tabs)/crypto' },
];

export default function SearchScreen() {
  const { state } = useBank();
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return state.transactions.slice(0, 8);
    return state.transactions.filter((tx) =>
      `${tx.title} ${tx.subtitle}`.toLowerCase().includes(q),
    );
  }, [query, state.transactions]);

  return (
    <Screen scroll onBack={() => router.back()}>
      <Title>Pesquisar</Title>
      <Field style={styles.search}>
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Pix, boleto, contato..."
          placeholderTextColor={Colors.textMuted}
          style={styles.input}
          autoFocus
        />
      </Field>
      <View style={styles.row}>
        {SHORTCUTS.map((item) => (
          <Pressable key={item.href} onPress={() => router.push(item.href)} style={styles.chip}>
            <Text style={styles.chipText}>{item.label}</Text>
          </Pressable>
        ))}
      </View>
      {results.map((tx) => (
        <Card key={tx.id} style={styles.tx}>
          <View>
            <Text style={styles.title}>{tx.title}</Text>
            <Text style={styles.sub}>{tx.subtitle}</Text>
          </View>
          <Text style={styles.amt}>{formatMoney(tx.amount, tx.currency)}</Text>
        </Card>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  search: { marginTop: Space.lg, borderRadius: 999 },
  input: { color: Colors.white, fontSize: 16, paddingVertical: 8 },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: Space.md },
  chip: {
    backgroundColor: Colors.cardElevated,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  chipText: { color: Colors.white },
  tx: { marginTop: Space.sm, flexDirection: 'row', justifyContent: 'space-between' },
  title: { color: Colors.white, fontWeight: '700' },
  sub: { color: Colors.textMuted, marginTop: 4, fontSize: 12 },
  amt: { color: Colors.white, fontWeight: '700' },
});
