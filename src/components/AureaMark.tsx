import { StyleSheet, Text, View } from 'react-native';

import { Colors } from '@/constants/theme';

export function AureaMark({ size = 88 }: { size?: number }) {
  const barH = Math.round(size * 0.18);
  const gap = Math.round(size * 0.08);
  const box = Math.round(size * 0.22);

  return (
    <View style={{ width: size, alignItems: 'center', gap }}>
      <View style={[styles.bar, { width: size, height: barH, backgroundColor: '#EDEDED' }]}>
        <View style={[styles.badge, { width: box, height: box, borderRadius: 4 }]}>
          <Text style={[styles.letter, { fontSize: Math.max(10, size * 0.12) }]}>A</Text>
        </View>
      </View>
      <View style={[styles.bar, { width: size * 0.82, height: barH * 0.92, backgroundColor: '#C8C8C8' }]} />
      <View style={[styles.bar, { width: size * 0.64, height: barH * 0.84, backgroundColor: '#A3A3A3' }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    borderRadius: 7,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 5,
  },
  badge: {
    backgroundColor: '#111111',
    alignItems: 'center',
    justifyContent: 'center',
  },
  letter: {
    color: Colors.white,
    fontWeight: '800',
  },
});
