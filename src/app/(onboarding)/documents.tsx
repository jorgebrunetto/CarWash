import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Card, Field, PrimaryButton, Screen, Subtitle, Title } from '@/components/ui';
import { countryByCode } from '@/constants/countries';
import { Colors, Radius, Space } from '@/constants/theme';
import { useBank } from '@/context/BankContext';

const DOCS = [
  { id: 'cnh' as const, label: 'Carteira de habilitação', fast: true },
  { id: 'rg' as const, label: 'Documento de identificação nacional', fast: false },
  { id: 'passport' as const, label: 'Passaporte', fast: false },
];

export default function DocumentsScreen() {
  const { state, update } = useBank();
  const country = countryByCode(state.nationality);

  return (
    <Screen
      onBack={() => router.back()}
      footer={
        <PrimaryButton label="Continuar" onPress={() => router.push('/(onboarding)/document-tips')} />
      }>
      <Title>Escolha uma opção de verificação de identidade e residência</Title>
      <Subtitle>
        Selecione um documento para verificarmos sua identidade e residência. Documentos
        digitalizados ou cópias não serão aceitos.
      </Subtitle>
      <Field style={styles.citizenship}>
        <Text style={styles.small}>Sua cidadania</Text>
        <View style={styles.citRow}>
          <Text style={styles.value}>{country.nationality}</Text>
          <Text style={styles.chevron}>⌄</Text>
        </View>
      </Field>
      <Text style={styles.section}>Documentos aceitos</Text>
      <Card style={styles.list}>
        {DOCS.map((doc) => {
          const selected = state.documentType === doc.id;
          return (
            <Pressable
              key={doc.id}
              style={[styles.row, selected && styles.rowSelected]}
              onPress={() => update({ documentType: doc.id })}>
              <View style={[styles.radio, selected && styles.radioOn]}>
                {selected ? <View style={styles.radioDot} /> : null}
              </View>
              <Text style={styles.label}>
                {country.flag}  {doc.label}
              </Text>
              {doc.fast ? <View style={styles.badge}><Text style={styles.badgeText}>Mais rápido</Text></View> : null}
            </Pressable>
          );
        })}
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  citizenship: { marginTop: Space.lg, minHeight: 68, justifyContent: 'center' },
  small: { color: Colors.textMuted, fontSize: 12 },
  citRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  value: { color: Colors.white, fontSize: 17, marginTop: 4 },
  chevron: { color: Colors.white, fontSize: 18 },
  section: { color: Colors.white, marginTop: Space.lg, marginBottom: 8 },
  list: { padding: 6 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderRadius: Radius.md,
  },
  rowSelected: { backgroundColor: '#2A2A2E' },
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioOn: { backgroundColor: Colors.white },
  radioDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: Colors.black },
  label: { color: Colors.white, flex: 1, fontSize: 15 },
  badge: { backgroundColor: Colors.white, borderRadius: 999, paddingHorizontal: 8, paddingVertical: 4 },
  badgeText: { color: Colors.black, fontSize: 11, fontWeight: '700' },
});
