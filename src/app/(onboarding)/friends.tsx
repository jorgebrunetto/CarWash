import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { PrimaryButton, Screen, SecondaryButton, Subtitle, Title } from '@/components/ui';
import { Colors } from '@/constants/theme';

export default function FriendsScreen() {
  return (
    <Screen
      footer={
        <>
          <PrimaryButton label="Notificar amigos" onPress={() => router.push('/(onboarding)/invoice-date')} />
          <SecondaryButton label="Ignorar" onPress={() => router.push('/(onboarding)/invoice-date')} />
        </>
      }>
      <View style={styles.center}>
        <View style={styles.icon}>
          <Text style={styles.people}>👥</Text>
        </View>
        <Title center>Diga &quot;olá&quot; aos seus amigos</Title>
        <Subtitle center>Diga aos seus amigos na Aurea quando você estiver pronto(a) para usar o app.</Subtitle>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
  icon: {
    width: 88,
    height: 88,
    borderRadius: 44,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  people: { fontSize: 56, color: Colors.white },
});
