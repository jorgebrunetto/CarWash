import * as Haptics from 'expo-haptics';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Colors } from '@/constants/theme';

const LETTERS = ['', 'ABC', 'DEF', 'GHI', 'JKL', 'MNO', 'PQRS', 'TUV', 'WXYZ'];

export function NumericKeypad({
  onDigit,
  onBackspace,
  showLetters = false,
}: {
  onDigit: (digit: string) => void;
  onBackspace?: () => void;
  showLetters?: boolean;
}) {
  const rows = [
    ['1', '2', '3'],
    ['4', '5', '6'],
    ['7', '8', '9'],
    ['', '0', 'back'],
  ];

  return (
    <View style={styles.wrap}>
      {rows.map((row) => (
        <View key={row.join('-')} style={styles.row}>
          {row.map((key) => {
            if (!key) return <View key="empty" style={styles.key} />;
            if (key === 'back') {
              return (
                <Pressable key="back" onPress={onBackspace} style={styles.key}>
                  <Text style={styles.back}>⌫</Text>
                </Pressable>
              );
            }
            return (
              <Pressable
                key={key}
                onPress={() => {
                  Haptics.selectionAsync().catch(() => undefined);
                  onDigit(key);
                }}
                style={styles.circleWrap}>
                <View style={styles.circle}>
                  <Text style={styles.digit}>{key}</Text>
                  {showLetters ? <Text style={styles.letters}>{LETTERS[Number(key) - 1] ?? ''}</Text> : null}
                </View>
              </Pressable>
            );
          })}
        </View>
      ))}
    </View>
  );
}

export function PinDots({ length, filled }: { length: number; filled: number }) {
  return (
    <View style={styles.dots}>
      {Array.from({ length }).map((_, index) => (
        <View key={index} style={[styles.dot, index < filled && styles.dotFilled]} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 12, paddingBottom: 8 },
  row: { flexDirection: 'row', justifyContent: 'space-around' },
  key: { width: 86, height: 72, alignItems: 'center', justifyContent: 'center' },
  circleWrap: { width: 86, height: 72, alignItems: 'center', justifyContent: 'center' },
  circle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: 'rgba(255,255,255,0.08)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  digit: { color: Colors.white, fontSize: 28, fontWeight: '500' },
  letters: { color: Colors.textMuted, fontSize: 9, letterSpacing: 1, marginTop: -2 },
  back: { color: Colors.white, fontSize: 22 },
  dots: { flexDirection: 'row', justifyContent: 'center', gap: 16 },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#4A4A4C',
  },
  dotFilled: { backgroundColor: Colors.white },
});
