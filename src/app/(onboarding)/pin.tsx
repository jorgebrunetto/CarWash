import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { NumericKeypad, PinDots } from '@/components/Keypad';
import { Screen, Title } from '@/components/ui';
import { Space } from '@/constants/theme';
import { useBank } from '@/context/BankContext';

export default function PinScreen() {
  const { update } = useBank();
  const [pin, setPin] = useState('');

  const onDigit = (digit: string) => {
    const next = (pin + digit).slice(0, 6);
    setPin(next);
    if (next.length === 6) {
      update({ pin: next });
      router.push('/(onboarding)/pin-confirm');
    }
  };

  return (
    <Screen onBack={() => router.back()}>
      <Title>Crie uma senha</Title>
      <View style={styles.center}>
        <PinDots length={6} filled={pin.length} />
      </View>
      <NumericKeypad onDigit={onDigit} onBackspace={() => setPin((value) => value.slice(0, -1))} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', paddingBottom: Space.xl },
});
