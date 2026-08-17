import { router } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { Screen, Subtitle, Title } from '@/components/ui';
import { Colors, Radius, Space } from '@/constants/theme';
import { useBank } from '@/context/BankContext';
import { maskPhone } from '@/lib/cpf';

export default function OtpScreen() {
  const { state } = useBank();
  const [code, setCode] = useState('');
  const [seconds, setSeconds] = useState(58);
  const inputRef = useRef<TextInput>(null);

  useEffect(() => {
    const timer = setInterval(() => setSeconds((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (code.length === 6) {
      router.push('/(onboarding)/notifications');
    }
  }, [code]);

  const digits = code.split('');

  return (
    <Screen onBack={() => router.back()}>
      <Title>Código de seis dígitos</Title>
      <Subtitle>Insira o código enviado para {maskPhone(state.phone)}</Subtitle>
      <Pressable onPress={() => inputRef.current?.focus()} style={styles.boxes}>
        {Array.from({ length: 6 }).map((_, index) => (
          <View key={index} style={styles.group}>
            <View style={styles.box}>
              <Text style={styles.digit}>{digits[index] ?? (index === code.length ? '|' : '')}</Text>
            </View>
            {index === 2 ? <Text style={styles.dash}>-</Text> : null}
          </View>
        ))}
      </Pressable>
      <TextInput
        ref={inputRef}
        value={code}
        onChangeText={(value) => setCode(value.replace(/\D/g, '').slice(0, 6))}
        keyboardType="number-pad"
        autoFocus
        style={styles.hidden}
      />
      <Text style={styles.timer}>
        {seconds > 0
          ? `Reenviar código em 00:${String(seconds).padStart(2, '0')}`
          : 'Reenviar código'}
      </Text>
      {seconds === 0 ? (
        <Pressable onPress={() => setSeconds(58)}>
          <Text style={styles.resend}>Enviar novamente</Text>
        </Pressable>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  boxes: { flexDirection: 'row', marginTop: Space.xl, gap: 6, alignItems: 'center' },
  group: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  box: {
    width: 44,
    height: 56,
    borderRadius: Radius.md,
    backgroundColor: Colors.input,
    alignItems: 'center',
    justifyContent: 'center',
  },
  digit: { color: Colors.white, fontSize: 22, fontWeight: '600' },
  dash: { color: Colors.white, fontSize: 22, marginHorizontal: 2 },
  hidden: { position: 'absolute', opacity: 0, height: 0, width: 0 },
  timer: { color: Colors.white, marginTop: Space.lg, fontSize: 16 },
  resend: { color: Colors.link, marginTop: 8, fontSize: 16, fontWeight: '600' },
});
