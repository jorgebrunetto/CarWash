import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { NumericKeypad, PinDots } from '@/components/Keypad';
import { Screen, Title } from '@/components/ui';
import { Colors, Space } from '@/constants/theme';
import { useBank } from '@/context/BankContext';

export default function UnlockScreen() {
  const { unlock } = useBank();
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');

  const onDigit = (digit: string) => {
    const next = (pin + digit).slice(0, 6);
    setPin(next);
    setError('');
    if (next.length === 6) {
      if (unlock(next)) {
        router.replace('/(tabs)');
      } else {
        setError('Senha incorreta.');
        setPin('');
      }
    }
  };

  return (
    <Screen>
      <Title>Digite sua senha</Title>
      <View style={styles.center}>
        <PinDots length={6} filled={pin.length} />
        {error ? <Text style={styles.error}>{error}</Text> : null}
      </View>
      <NumericKeypad onDigit={onDigit} onBackspace={() => setPin((value) => value.slice(0, -1))} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', gap: 16, paddingBottom: Space.xl },
  error: { color: '#F87171', textAlign: 'center' },
});
