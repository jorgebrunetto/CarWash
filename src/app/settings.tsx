import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { Card, PrimaryButton, Screen, SecondaryButton, Title } from '@/components/ui';
import { countryByCode } from '@/constants/countries';
import { Colors, Space } from '@/constants/theme';
import { useBank } from '@/context/BankContext';
import { formatCpf } from '@/lib/cpf';

export default function SettingsScreen() {
  const { state, initials, lock, reset } = useBank();
  const country = countryByCode(state.residenceCountry);

  return (
    <Screen scroll onBack={() => router.back()}>
      <Title>Perfil</Title>
      <View style={styles.hero}>
        <View style={styles.avatar}>
          <Text style={styles.initials}>{initials}</Text>
        </View>
        <Text style={styles.handle}>@{state.handle || 'aurea'}</Text>
        <Text style={styles.email}>{state.email}</Text>
      </View>
      <Card style={styles.row}><Text style={styles.k}>Telefone</Text><Text style={styles.v}>+55 {state.phone}</Text></Card>
      <Card style={styles.row}><Text style={styles.k}>CPF</Text><Text style={styles.v}>{formatCpf(state.cpf)}</Text></Card>
      <Card style={styles.row}><Text style={styles.k}>País</Text><Text style={styles.v}>{country.flag} {country.name}</Text></Card>
      <Card style={styles.row}><Text style={styles.k}>KYC</Text><Text style={styles.v}>{state.kycStatus}</Text></Card>
      <View style={styles.gap} />
      <PrimaryButton
        label="Bloquear app"
        onPress={() => {
          lock();
          router.replace('/unlock');
        }}
      />
      <SecondaryButton
        label="Apagar dados e recomeçar"
        onPress={async () => {
          await reset();
          router.replace('/');
        }}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: { alignItems: 'center', marginVertical: Space.lg, gap: 6 },
  avatar: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: Colors.homeAvatar,
    alignItems: 'center',
    justifyContent: 'center',
  },
  initials: { color: Colors.white, fontWeight: '800', fontSize: 24 },
  handle: { color: Colors.white, fontWeight: '700' },
  email: { color: Colors.textMuted },
  row: { marginTop: Space.sm, flexDirection: 'row', justifyContent: 'space-between' },
  k: { color: Colors.textMuted },
  v: { color: Colors.white, fontWeight: '600' },
  gap: { height: Space.lg },
});
