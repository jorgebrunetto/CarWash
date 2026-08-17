import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { Field, PrimaryButton, Screen, Subtitle, Title } from '@/components/ui';
import { Colors, Space } from '@/constants/theme';
import { useBank } from '@/context/BankContext';
import { digitsOnly } from '@/lib/cpf';
import { formatMoney } from '@/lib/format';
import type { Currency } from '@/types/bank';

const CURRENCIES: Currency[] = ['BRL', 'USD', 'EUR'];

export default function TransferScreen() {
  const { state, transfer } = useBank();
  const [from, setFrom] = useState<Currency>('BRL');
  const [to, setTo] = useState<Currency>('USD');
  const [amount, setAmount] = useState('10000');
  const [message, setMessage] = useState('');

  return (
    <Screen onBack={() => router.back()}>
      <Title>Movimentar</Title>
      <Subtitle>Converta entre BRL, USD e EUR com cotação simulada em tempo real.</Subtitle>
      <Text style={styles.label}>De</Text>
      <View style={styles.row}>
        {CURRENCIES.map((item) => (
          <Pressable key={item} onPress={() => setFrom(item)} style={[styles.chip, from === item && styles.chipOn]}>
            <Text style={[styles.chipText, from === item && styles.chipTextOn]}>
              {item} · {formatMoney(state.balances[item], item)}
            </Text>
          </Pressable>
        ))}
      </View>
      <Text style={styles.label}>Para</Text>
      <View style={styles.row}>
        {CURRENCIES.map((item) => (
          <Pressable key={item} onPress={() => setTo(item)} style={[styles.chip, to === item && styles.chipOn]}>
            <Text style={[styles.chipText, to === item && styles.chipTextOn]}>{item}</Text>
          </Pressable>
        ))}
      </View>
      <Field style={styles.field}>
        <TextInput
          value={formatMoney(Number(amount || '0'), from)}
          onChangeText={(value) => setAmount(digitsOnly(value))}
          keyboardType="number-pad"
          style={styles.input}
        />
      </Field>
      {message ? <Text style={styles.msg}>{message}</Text> : null}
      <View style={styles.flex} />
      <PrimaryButton
        label="Converter"
        onPress={() => {
          const error = transfer(from, to, Number(amount));
          setMessage(error ?? 'Conversão realizada.');
        }}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  label: { color: Colors.textMuted, marginTop: Space.lg, marginBottom: 8 },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    backgroundColor: Colors.cardElevated,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  chipOn: { backgroundColor: Colors.white },
  chipText: { color: Colors.white, fontSize: 12 },
  chipTextOn: { color: Colors.black, fontWeight: '700' },
  field: { marginTop: Space.lg },
  input: { color: Colors.white, fontSize: 24, fontWeight: '800', paddingVertical: 8 },
  msg: { color: Colors.textSecondary, marginTop: 12 },
  flex: { flex: 1 },
});
