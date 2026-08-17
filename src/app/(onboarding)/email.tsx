import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, TextInput } from 'react-native';

import { Field, PrimaryButton, Screen, Title } from '@/components/ui';
import { Colors, Space } from '@/constants/theme';
import { useBank } from '@/context/BankContext';
import { isValidEmail } from '@/lib/cpf';

export default function EmailScreen() {
  const { state, update } = useBank();
  const [email, setEmail] = useState(state.email);

  return (
    <Screen
      onBack={() => router.back()}
      footer={
        <PrimaryButton
          label="Continuar"
          disabled={!isValidEmail(email)}
          onPress={() => {
            update({ email: email.trim().toLowerCase() });
            router.push('/(onboarding)/pin');
          }}
        />
      }>
      <Title>E-mail</Title>
      <Field style={styles.field}>
        <TextInput
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
          autoComplete="email"
          placeholder="Endereço de e-mail"
          placeholderTextColor={Colors.textMuted}
          style={styles.input}
          autoFocus
        />
      </Field>
    </Screen>
  );
}

const styles = StyleSheet.create({
  field: { marginTop: Space.xl, borderRadius: 999, height: 56 },
  input: { color: Colors.white, fontSize: 16, paddingVertical: 8 },
});
