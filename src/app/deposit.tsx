import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { Field, PrimaryButton, Screen, Subtitle, Title } from '@/components/ui';
import { Colors, Space } from '@/constants/theme';
import { useBank } from '@/context/BankContext';
import { digitsOnly } from '@/lib/cpf';
import { formatMoney } from '@/lib/format';

const PRESETS = [10_000, 50_000, 100_000, 500_000];

export default function DepositScreen() {
  const { deposit } = useBank();
  const [amount, setAmount] = useState('10000');
  const [done, setDone] = useState('');

  return (
    <Screen
      onBack={() => router.back()}
      footer={
        <PrimaryButton
          label="Depositar"
          disabled={Number(amount) <= 0}
          onPress={() => {
            deposit(Number(amount));
            setDone(`Depósito de ${formatMoney(Number(amount))} confirmado.`);
          }}
        />
      }>
      <Title>Depositar</Title>
      <Subtitle>Adicione saldo via Pix para começar a usar a conta, o cartão e o câmbio.</Subtitle>
      <Field style={styles.field}>
        <TextInput
          value={formatMoney(Number(amount || '0'))}
          onChangeText={(value) => setAmount(digitsOnly(value))}
          keyboardType="number-pad"
          style={styles.input}
        />
      </Field>
      <View style={styles.presets}>
        {PRESETS.map((value) => (
          <Pressable key={value} onPress={() => setAmount(String(value))} style={styles.preset}>
            <Text style={styles.presetText}>{formatMoney(value)}</Text>
          </Pressable>
        ))}
      </View>
      {done ? <Text style={styles.done}>{done}</Text> : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  field: { marginTop: Space.xl },
  input: { color: Colors.white, fontSize: 28, fontWeight: '800', paddingVertical: 8 },
  presets: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: Space.md },
  preset: {
    backgroundColor: Colors.cardElevated,
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  presetText: { color: Colors.white, fontWeight: '600' },
  done: { color: Colors.success, marginTop: Space.lg },
});
