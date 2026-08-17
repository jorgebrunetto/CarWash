import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { NumericKeypad, PinDots } from '@/components/Keypad';
import { Screen, Title } from '@/components/ui';
import { Space } from '@/constants/theme';
import { useBank } from '@/context/BankContext';

export default function PinConfirmScreen() {
  const { state } = useBank();
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');

  const onDigit = (digit: string) => {
    const next = (pin + digit).slice(0, 6);
    setPin(next);
    setError('');
    if (next.length === 6) {
      if (next === state.pin) {
        router.push('/(onboarding)/birthdate');
      } else {
        setError('As senhas não coincidem.');
        setPin('');
      }
    }
  };

  return (
    <Screen onBack={() => router.back()}>
      <Title>Confirme sua senha</Title>
      <View style={styles.center}>
        <PinDots length={6} filled={pin.length} />
        {error ? <Text style={styles.error}>{error}</Text> : null}
      </View>
      <NumericKeypad onDigit={onDigit} onBackspace={() => setPin((value) => value.slice(0, -1))} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', paddingBottom: Space.xl, gap: 16 },
  error: { color: '#F87171', textAlign: 'center' },
});
