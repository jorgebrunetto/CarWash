import { Redirect } from 'expo-router';
import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { Colors } from '@/constants/theme';
import { useBank } from '@/context/BankContext';

export default function Gate() {
  const { ready, state } = useBank();

  if (!ready) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color={Colors.white} />
      </View>
    );
  }

  if (state.onboarded && !state.unlocked) {
    return <Redirect href="/unlock" />;
  }

  if (state.onboarded) {
    return <Redirect href="/(tabs)" />;
  }

  return <Redirect href="/(onboarding)/phone" />;
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    backgroundColor: Colors.black,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
