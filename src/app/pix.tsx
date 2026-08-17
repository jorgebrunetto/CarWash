import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { Card, Field, PrimaryButton, Screen, Subtitle, Title } from '@/components/ui';
import { Colors, Space } from '@/constants/theme';
import { useBank } from '@/context/BankContext';
import { digitsOnly } from '@/lib/cpf';
import { formatMoney } from '@/lib/format';
import { CONTACTS } from '@/types/bank';

export default function PixScreen() {
  const { state, sendPix, receivePix } = useBank();
  const [mode, setMode] = useState<'send' | 'receive'>('send');
  const [contactId, setContactId] = useState(CONTACTS[0].id);
  const [amount, setAmount] = useState('5000');
  const [message, setMessage] = useState('');

  return (
    <Screen scroll onBack={() => router.back()}>
      <Title>Pix</Title>
      <Subtitle>Envie e receba na hora. Seu saldo atual é {formatMoney(state.balances.BRL)}.</Subtitle>
      <View style={styles.switch}>
        <Pressable onPress={() => setMode('send')} style={[styles.tab, mode === 'send' && styles.tabOn]}>
          <Text style={[styles.tabText, mode === 'send' && styles.tabTextOn]}>Enviar</Text>
        </Pressable>
        <Pressable onPress={() => setMode('receive')} style={[styles.tab, mode === 'receive' && styles.tabOn]}>
          <Text style={[styles.tabText, mode === 'receive' && styles.tabTextOn]}>Receber</Text>
        </Pressable>
      </View>
      {mode === 'send' ? (
        <>
          {CONTACTS.map((contact) => (
            <Pressable key={contact.id} onPress={() => setContactId(contact.id)}>
              <Card style={[styles.contact, contactId === contact.id && styles.contactOn]}>
                <View style={styles.av}><Text style={styles.avText}>{contact.initials}</Text></View>
                <View style={styles.flex}>
                  <Text style={styles.name}>{contact.name}</Text>
                  <Text style={styles.key}>{contact.pixKey}</Text>
                </View>
              </Card>
            </Pressable>
          ))}
          <Text style={styles.label}>Valor</Text>
          <Field>
            <TextInput
              value={formatMoney(Number(amount || '0'))}
              onChangeText={(value) => setAmount(digitsOnly(value))}
              keyboardType="number-pad"
              style={styles.input}
            />
          </Field>
          {message ? <Text style={styles.msg}>{message}</Text> : null}
          <PrimaryButton
            label="Enviar Pix"
            onPress={() => {
              const error = sendPix(contactId, Number(amount));
              setMessage(error ?? 'Pix enviado com sucesso.');
            }}
          />
        </>
      ) : (
        <>
          <Card>
            <Text style={styles.label}>Sua chave</Text>
            <Text style={styles.name}>@{state.handle || 'aurea'}</Text>
            <Text style={styles.key}>{state.cpf ? state.cpf : state.email}</Text>
          </Card>
          <PrimaryButton
            label="Simular Pix recebido (R$ 150)"
            onPress={() => {
              receivePix(15_000);
              setMessage('Pix de R$ 150,00 recebido.');
            }}
          />
          {message ? <Text style={styles.msg}>{message}</Text> : null}
        </>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  switch: { flexDirection: 'row', backgroundColor: Colors.card, borderRadius: 999, padding: 4, marginTop: Space.lg },
  tab: { flex: 1, paddingVertical: 10, alignItems: 'center', borderRadius: 999 },
  tabOn: { backgroundColor: Colors.white },
  tabText: { color: Colors.white, fontWeight: '700' },
  tabTextOn: { color: Colors.black },
  contact: { flexDirection: 'row', gap: 12, alignItems: 'center', marginTop: 10 },
  contactOn: { borderWidth: 1, borderColor: Colors.white },
  av: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.avatar,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avText: { color: Colors.white, fontWeight: '800' },
  flex: { flex: 1 },
  name: { color: Colors.white, fontWeight: '700' },
  key: { color: Colors.textMuted, marginTop: 2 },
  label: { color: Colors.textMuted, marginTop: 16, marginBottom: 8 },
  input: { color: Colors.white, fontSize: 18, paddingVertical: 8 },
  msg: { color: Colors.textSecondary, marginVertical: 8 },
});
