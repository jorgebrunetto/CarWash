import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { Card, PrimaryButton, Screen, Subtitle, Title } from '@/components/ui';
import { Colors } from '@/constants/theme';

export default function DocumentTipsScreen() {
  return (
    <Screen
      onBack={() => router.back()}
      footer={<PrimaryButton label="Continuar" onPress={() => router.push('/(onboarding)/tax-residency')} />}>
      <Title>Antes de continuar</Title>
      <Subtitle>Certifique-se de que seu documento atenda aos seguintes critérios.</Subtitle>
      <View style={styles.iconWrap}>
        <View style={styles.passport}>
          <View style={styles.globe} />
          <View style={styles.bar} />
        </View>
      </View>
      <Card>
        <View style={styles.row}>
          <Text style={styles.icon}>📅</Text>
          <Text style={styles.text}>Seu documento deve estar dentro da validade.</Text>
        </View>
        <View style={[styles.row, { marginTop: 16 }]}>
          <Text style={styles.icon}>💡</Text>
          <Text style={styles.text}>O documento deve estar nítido e bem iluminado</Text>
        </View>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  iconWrap: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  passport: {
    width: 92,
    height: 120,
    borderRadius: 16,
    backgroundColor: Colors.white,
    alignItems: 'center',
    paddingTop: 22,
    gap: 18,
  },
  globe: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: '#111',
  },
  bar: { width: 42, height: 6, borderRadius: 3, backgroundColor: '#111' },
  row: { flexDirection: 'row', gap: 12, alignItems: 'center' },
  icon: { fontSize: 18 },
  text: { color: Colors.white, flex: 1, fontSize: 15, lineHeight: 20 },
});
