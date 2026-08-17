import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { PrimaryButton, Screen, SecondaryButton, Subtitle, Title } from '@/components/ui';
import { Colors, Space } from '@/constants/theme';
import { useBank } from '@/context/BankContext';

export default function TaxResidencyScreen() {
  const { update } = useBank();

  return (
    <Screen
      footer={
        <>
          <PrimaryButton
            label="Sim, apenas no Brasil"
            onPress={() => {
              update({ taxBrazilOnly: true });
              router.push('/(onboarding)/cpf');
            }}
          />
          <SecondaryButton
            label="Não, deixe-me especificar"
            onPress={() => {
              update({ taxBrazilOnly: false });
              router.push('/(onboarding)/cpf');
            }}
          />
        </>
      }>
      <Title>Você tem domicílio fiscal apenas no Brasil?</Title>
      <Subtitle>
        De acordo com a lei, somos obrigados a coletar informações sobre seu domicílio fiscal, que
        depende do local onde você mora e do tempo que passa nesse país.
      </Subtitle>
      <Pressable>
        <Text style={styles.link}>Saber mais</Text>
      </Pressable>
      <View style={styles.iconWrap}>
        <View style={styles.doc}>
          <View style={styles.fold} />
          <View style={styles.glass} />
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  link: { color: Colors.link, marginTop: Space.md, fontSize: 16, fontWeight: '600' },
  iconWrap: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  doc: {
    width: 84,
    height: 104,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: Colors.white,
  },
  fold: {
    position: 'absolute',
    right: -1,
    top: -1,
    width: 22,
    height: 22,
    borderLeftWidth: 2,
    borderBottomWidth: 2,
    borderColor: Colors.white,
    backgroundColor: '#000',
  },
  glass: {
    position: 'absolute',
    right: -10,
    bottom: -10,
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 3,
    borderColor: Colors.white,
  },
});
