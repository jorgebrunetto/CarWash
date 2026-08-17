import type { ReactNode } from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { BankProvider } from '@/context/BankContext';

import '@/global.css';

export default function RootLayout() {
  return (
    <BankProvider>
      <StatusBar style="light" />
      <WebShell>
        <Stack
          screenOptions={{
            headerShown: false,
            animation: 'slide_from_right',
            contentStyle: { backgroundColor: '#000' },
          }}
        />
      </WebShell>
    </BankProvider>
  );
}

function WebShell({ children }: { children: ReactNode }) {
  if (Platform.OS !== 'web') return children;
  return (
    <View style={styles.shell}>
      <View style={styles.phone}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  shell: {
    flex: 1,
    backgroundColor: '#050505',
    alignItems: 'center',
  },
  phone: {
    flex: 1,
    width: '100%',
    maxWidth: 430,
    overflow: 'hidden',
  },
});
