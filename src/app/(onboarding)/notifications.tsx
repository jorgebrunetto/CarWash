import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { AureaMark } from '@/components/AureaMark';
import { PrimaryButton, Screen, SecondaryButton, Subtitle, Title } from '@/components/ui';
import { useBank } from '@/context/BankContext';

export default function NotificationsScreen() {
  const { update } = useBank();

  return (
    <Screen
      footer={
        <>
          <PrimaryButton
            label="Ativar notificações por push"
            onPress={() => {
              update({ notificationsEnabled: true });
              router.push('/(onboarding)/country');
            }}
          />
          <SecondaryButton
            label="Ignorar"
            onPress={() => {
              update({ notificationsEnabled: false });
              router.push('/(onboarding)/country');
            }}
          />
        </>
      }>
      <View style={styles.center}>
        <AureaMark />
        <View style={styles.copy}>
          <Title center>Notificações em tempo real</Title>
          <Subtitle center>
            Receba alertas imediatos após cada gasto com seu cartão e acompanhe seu saldo na hora.
          </Subtitle>
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 36 },
  copy: { alignItems: 'center' },
});
