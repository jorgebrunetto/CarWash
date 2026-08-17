import { router } from 'expo-router';
import { useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';

import { Field, PrimaryButton, Screen, Subtitle, Title } from '@/components/ui';
import { COUNTRIES } from '@/constants/countries';
import { Colors, Radius, Space } from '@/constants/theme';
import { useBank } from '@/context/BankContext';

export default function CountryScreen() {
  const { state, update } = useBank();
  const [open, setOpen] = useState(false);
  const selected = COUNTRIES.find((item) => item.code === state.residenceCountry) ?? COUNTRIES[0];

  return (
    <Screen
      footer={
        <>
          <Text style={styles.legal}>
            Ao pressionar em Inscrever-se com segurança, você concorda com nossos{' '}
            <Text style={styles.link}>Termos e condições</Text>, nosso{' '}
            <Text style={styles.link}>Aviso de privacidade</Text> e com o{' '}
            <Text style={styles.link}>Contrato do titular da conta Aurea</Text>. Atendimento
            disponível 24 horas por dia, sete dias por semana via chat no app, apenas online. Seus
            dados estão seguros com criptografia TLS. 🔒
          </Text>
          <PrimaryButton
            label="Inscrever-se com segurança"
            onPress={() => router.push('/(onboarding)/email')}
          />
        </>
      }>
      <Title>País de residência</Title>
      <Subtitle>
        Sua conta principal ficará atrelada a este país. Aplicaremos os Termos e serviços conforme
        seu país de residência legal e fiscal.
      </Subtitle>
      <Pressable onPress={() => setOpen(true)}>
        <Field style={styles.field}>
          <Text style={styles.value}>{selected.name}</Text>
          <Text style={styles.chevron}>⌄</Text>
        </Field>
      </Pressable>
      <Modal visible={open} animationType="slide" transparent>
        <Pressable style={styles.overlay} onPress={() => setOpen(false)}>
          <View style={styles.sheet}>
            {COUNTRIES.filter((item) => item.suggested || ['BR', 'PT', 'US'].includes(item.code)).map(
              (item) => (
                <Pressable
                  key={item.code}
                  style={styles.option}
                  onPress={() => {
                    update({ residenceCountry: item.code });
                    setOpen(false);
                  }}>
                  <Text style={styles.optionLabel}>
                    {item.flag}  {item.name}
                  </Text>
                </Pressable>
              ),
            )}
          </View>
        </Pressable>
      </Modal>
    </Screen>
  );
}

const styles = StyleSheet.create({
  field: { marginTop: Space.xl, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  value: { color: Colors.white, fontSize: 17 },
  chevron: { color: Colors.white, fontSize: 18 },
  legal: { color: Colors.white, fontSize: 12, lineHeight: 18, textAlign: 'center', marginBottom: 8 },
  link: { color: Colors.link },
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  sheet: {
    backgroundColor: Colors.cardElevated,
    borderTopLeftRadius: Radius.xl,
    borderTopRightRadius: Radius.xl,
    padding: 16,
    paddingBottom: 32,
  },
  option: { paddingVertical: 14 },
  optionLabel: { color: Colors.white, fontSize: 17 },
});
