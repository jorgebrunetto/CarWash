import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';

import { Field, PrimaryButton, Screen, Subtitle, Title } from '@/components/ui';
import { Colors, Space } from '@/constants/theme';
import { useBank } from '@/context/BankContext';
import { digitsOnly, formatPhoneBr } from '@/lib/cpf';

export default function PhoneScreen() {
  const { state, update } = useBank();
  const [phone, setPhone] = useState(state.phone);

  const valid = digitsOnly(phone).length >= 10;

  return (
    <Screen
      footer={
        <PrimaryButton
          label="Continuar"
          disabled={!valid}
          onPress={() => {
            update({ phone: digitsOnly(phone) });
            router.push('/(onboarding)/otp');
          }}
        />
      }>
      <Title>Número de celular</Title>
      <Subtitle>Usaremos este número para proteger sua conta e enviar o código de verificação.</Subtitle>
      <View style={styles.row}>
        <Field style={styles.code}>
          <Text style={styles.value}>🇧🇷 +55</Text>
        </Field>
        <Field style={styles.phone}>
          <TextInput
            value={formatPhoneBr(phone)}
            onChangeText={setPhone}
            keyboardType="phone-pad"
            placeholder="(11) 90000-0000"
            placeholderTextColor={Colors.textMuted}
            style={styles.input}
            autoFocus
          />
        </Field>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 10, marginTop: Space.xl },
  code: { width: 110 },
  phone: { flex: 1 },
  value: { color: Colors.white, fontSize: 16, fontWeight: '600' },
  input: { color: Colors.white, fontSize: 16, paddingVertical: 8 },
});
