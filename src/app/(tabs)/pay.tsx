import { useState } from 'react';
import { StyleSheet, Text, TextInput } from 'react-native';

import { Card, Field, PrimaryButton, Screen, Subtitle, Title } from '@/components/ui';
import { Colors, Space } from '@/constants/theme';
import { useBank } from '@/context/BankContext';
import { digitsOnly } from '@/lib/cpf';
import { formatMoney } from '@/lib/format';

export default function PayScreen() {
  const { state, payBill } = useBank();
  const [barcode, setBarcode] = useState('');
  const [amount, setAmount] = useState('12000');
  const [message, setMessage] = useState('');

  return (
    <Screen scroll>
      <Title>Pagar</Title>
      <Subtitle>Pague boletos, contas e QR Codes com o saldo da sua conta Aurea.</Subtitle>
      <Card style={styles.card}>
        <Text style={styles.label}>Saldo disponível</Text>
        <Text style={styles.balance}>{formatMoney(state.balances.BRL)}</Text>
      </Card>
      <Text style={styles.label}>Código de barras</Text>
      <Field>
        <TextInput
          value={barcode}
          onChangeText={setBarcode}
          placeholder="00000.00000 00000.000000..."
          placeholderTextColor={Colors.textMuted}
          style={styles.input}
        />
      </Field>
      <Text style={styles.label}>Valor (centavos)</Text>
      <Field>
        <TextInput
          value={formatMoney(Number(digitsOnly(amount) || '0'))}
          onChangeText={(value) => setAmount(digitsOnly(value))}
          keyboardType="number-pad"
          style={styles.input}
        />
      </Field>
      {message ? <Text style={styles.msg}>{message}</Text> : null}
      <PrimaryButton
        label="Pagar agora"
        disabled={!barcode || Number(amount) <= 0}
        onPress={() => {
          const error = payBill(barcode.slice(0, 18) || 'Boleto', Number(amount));
          setMessage(error ?? 'Pagamento realizado.');
        }}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: { marginTop: Space.lg, marginBottom: Space.md },
  label: { color: Colors.textMuted, marginBottom: 8, marginTop: 12 },
  balance: { color: Colors.white, fontSize: 24, fontWeight: '800' },
  input: { color: Colors.white, fontSize: 16, paddingVertical: 8 },
  msg: { color: Colors.textSecondary, marginVertical: 8 },
});
