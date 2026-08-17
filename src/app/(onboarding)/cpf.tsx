import { router } from 'expo-router';
import { useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { Card, Field, PrimaryButton, Screen, SecondaryButton, Subtitle, Title } from '@/components/ui';
import { Colors, Radius, Space } from '@/constants/theme';
import { useBank } from '@/context/BankContext';
import { formatCpf, isValidCpf } from '@/lib/cpf';

export default function CpfScreen() {
  const { state, update } = useBank();
  const [cpf, setCpf] = useState(state.cpf);
  const [confirm, setConfirm] = useState(false);

  return (
    <Screen onBack={() => router.back()}>
      <Title>Insira seu CPF</Title>
      <Subtitle>
        Por exigência legal, precisamos do seu domicílio fiscal. Informe seus dados fiscais do
        Brasil. Suas informações serão processadas com segurança.
      </Subtitle>
      <Field style={styles.field}>
        <Text style={styles.label}>CPF</Text>
        <View style={styles.row}>
          <TextInput
            value={formatCpf(cpf)}
            onChangeText={setCpf}
            keyboardType="number-pad"
            style={styles.input}
            placeholder="000.000.000-00"
            placeholderTextColor={Colors.textMuted}
          />
          {cpf ? (
            <Pressable onPress={() => setCpf('')}>
              <Text style={styles.clear}>×</Text>
            </Pressable>
          ) : null}
        </View>
      </Field>
      <Card style={styles.info}>
        <Text style={styles.bullet}>✓  O CPF consta no seu passaporte, documento de identificação e carteira de habilitação e certidão de nascimento.</Text>
        <Text style={styles.bullet}>✓  Consiste em 11 dígitos.</Text>
      </Card>
      <View style={styles.flex} />
      <PrimaryButton
        label="Continuar"
        disabled={!isValidCpf(cpf)}
        onPress={() => {
          update({ cpf });
          setConfirm(true);
        }}
      />
      <Modal visible={confirm} animationType="slide" transparent>
        <View style={styles.overlay}>
          <View style={styles.sheet}>
            <View style={styles.handle} />
            <Text style={styles.warn}>⚠</Text>
            <Text style={styles.sheetTitle}>Antes de continuar</Text>
            <Text style={styles.sheetBody}>
              Você confirma que todas as declarações feitas nesta autocertificação estão corretas e
              completas e concorda em enviar uma nova autocertificação em até 90 dias se houver
              alterações em seu domicílio fiscal.
            </Text>
            <PrimaryButton
              label="Aceitar"
              onPress={() => {
                setConfirm(false);
                router.push('/(onboarding)/purpose');
              }}
            />
            <SecondaryButton label="Cancelar" onPress={() => setConfirm(false)} />
          </View>
        </View>
      </Modal>
    </Screen>
  );
}

const styles = StyleSheet.create({
  field: { marginTop: Space.xl, minHeight: 72, justifyContent: 'center' },
  label: { color: Colors.textMuted, fontSize: 12 },
  row: { flexDirection: 'row', alignItems: 'center' },
  input: { flex: 1, color: Colors.white, fontSize: 20, paddingVertical: 4 },
  clear: { color: Colors.white, fontSize: 22 },
  info: { marginTop: Space.md, gap: 12 },
  bullet: { color: Colors.textSecondary, lineHeight: 20 },
  flex: { flex: 1 },
  overlay: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.45)' },
  sheet: {
    backgroundColor: '#2A2A2E',
    borderTopLeftRadius: Radius.xl,
    borderTopRightRadius: Radius.xl,
    padding: 20,
    paddingBottom: 32,
    gap: 12,
  },
  handle: {
    alignSelf: 'center',
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#666',
    marginBottom: 8,
  },
  warn: { color: Colors.white, fontSize: 36, textAlign: 'center' },
  sheetTitle: { color: Colors.white, fontSize: 22, fontWeight: '800', textAlign: 'center' },
  sheetBody: { color: Colors.white, fontSize: 15, lineHeight: 22, textAlign: 'center', marginBottom: 8 },
});
