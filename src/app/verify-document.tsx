import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Card, PrimaryButton, Screen, Subtitle, Title } from '@/components/ui';
import { Colors, Space } from '@/constants/theme';
import { useBank } from '@/context/BankContext';

export default function VerifyDocumentScreen() {
  const { setKyc } = useBank();
  const [captured, setCaptured] = useState(false);

  return (
    <Screen onBack={() => router.back()}>
      <Title>Enviar documento</Title>
      <Subtitle>Posicione o documento em uma superfície plana, com boa luz e sem reflexos.</Subtitle>
      <View style={styles.frame}>
        <View style={styles.inner}>
          <Text style={styles.cam}>{captured ? 'Documento capturado' : 'Câmera pronta'}</Text>
        </View>
      </View>
      <Card>
        <Text style={styles.tip}>Dica: evite sombras e recortes. O envio nesta versão demo é simulado.</Text>
      </Card>
      <View style={styles.flex} />
      <PrimaryButton
        label={captured ? 'Enviar para análise' : 'Simular captura'}
        onPress={() => {
          if (!captured) {
            setCaptured(true);
            return;
          }
          setKyc('verified');
          router.replace('/(tabs)');
        }}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  frame: {
    marginTop: Space.xl,
    height: 220,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: Colors.white,
    padding: 12,
  },
  inner: {
    flex: 1,
    borderRadius: 12,
    backgroundColor: '#111827',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cam: { color: Colors.white, fontWeight: '700' },
  tip: { color: Colors.textSecondary, lineHeight: 20 },
  flex: { flex: 1 },
});
