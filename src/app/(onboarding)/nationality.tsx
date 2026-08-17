import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { Card, Field, Screen, Subtitle, Title } from '@/components/ui';
import { COUNTRIES } from '@/constants/countries';
import { Colors, Space } from '@/constants/theme';
import { useBank } from '@/context/BankContext';

export default function NationalityScreen() {
  const { state, update } = useBank();
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return COUNTRIES;
    return COUNTRIES.filter(
      (item) =>
        item.name.toLowerCase().includes(q) || item.nationality.toLowerCase().includes(q),
    );
  }, [query]);

  const suggested = filtered.filter((item) => item.suggested);
  const rest = filtered.filter((item) => !item.suggested);

  const select = (code: string) => {
    update({ nationality: code });
    router.push('/(onboarding)/documents');
  };

  return (
    <Screen scroll onBack={() => router.back()}>
      <Title>Sua nacionalidade</Title>
      <Subtitle>
        Selecione uma nacionalidade para verificarmos sua identidade e residência, isso determinará
        quais documentos você poderá apresentar.
      </Subtitle>
      <Field style={styles.search}>
        <Text style={styles.icon}>⌕</Text>
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Pesquisar"
          placeholderTextColor={Colors.textMuted}
          style={styles.input}
        />
      </Field>
      {suggested.length > 0 ? (
        <>
          <Text style={styles.section}>Nacionalidades sugeridas</Text>
          <Card style={styles.list}>
            {suggested.map((item) => (
              <Pressable key={item.code} style={styles.row} onPress={() => select(item.code)}>
                <Text style={styles.flag}>{item.flag}</Text>
                <View style={styles.copy}>
                  <Text style={styles.name}>{item.name}</Text>
                  <Text style={styles.nat}>{item.nationality}</Text>
                </View>
                {state.nationality === item.code ? <Text style={styles.check}>✓</Text> : null}
              </Pressable>
            ))}
          </Card>
        </>
      ) : null}
      <Text style={styles.section}>Todas as nacionalidades</Text>
      <Card style={styles.list}>
        {rest.map((item) => (
          <Pressable key={item.code} style={styles.row} onPress={() => select(item.code)}>
            <Text style={styles.flag}>{item.flag}</Text>
            <View style={styles.copy}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.nat}>{item.nationality}</Text>
            </View>
          </Pressable>
        ))}
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  search: { marginTop: Space.lg, flexDirection: 'row', alignItems: 'center', gap: 8, borderRadius: 999 },
  icon: { color: Colors.textMuted, fontSize: 18 },
  input: { flex: 1, color: Colors.white, fontSize: 16, paddingVertical: 8 },
  section: { color: Colors.textMuted, marginTop: Space.lg, marginBottom: 8 },
  list: { paddingVertical: 4, paddingHorizontal: 8 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 12, paddingHorizontal: 8 },
  flag: { fontSize: 28 },
  copy: { flex: 1 },
  name: { color: Colors.white, fontSize: 16, fontWeight: '700' },
  nat: { color: Colors.textMuted, marginTop: 2 },
  check: { color: Colors.white, fontSize: 18 },
});
