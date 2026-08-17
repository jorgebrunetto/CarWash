import { router } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

import { Screen, Subtitle, Title } from '@/components/ui';
import { Colors, Radius, Space } from '@/constants/theme';
import { useBank } from '@/context/BankContext';

const WEEKDAYS = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];

function monthGrid(year: number, month: number) {
  const first = new Date(year, month, 1).getDay();
  const days = new Date(year, month + 1, 0).getDate();
  const cells: (number | null)[] = [...Array(first).fill(null), ...Array.from({ length: days }, (_, i) => i + 1)];
  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
}

export default function InvoiceDateScreen() {
  const { update, completeOnboarding } = useBank();
  const [cursor, setCursor] = useState(new Date(2026, 8, 1));
  const [day, setDay] = useState(10);
  const [verifying, setVerifying] = useState(false);

  const cells = useMemo(
    () => monthGrid(cursor.getFullYear(), cursor.getMonth()),
    [cursor],
  );

  useEffect(() => {
    if (!verifying) return;
    const timer = setTimeout(() => {
      update({ invoiceDueDay: day });
      completeOnboarding();
      router.replace('/(tabs)');
    }, 2200);
    return () => clearTimeout(timer);
  }, [completeOnboarding, day, update, verifying]);

  const label = cursor.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });

  return (
    <Screen onBack={() => router.back()} closeIcon>
      <Title>Data de vencimento da fatura</Title>
      <Subtitle>Qual é o dia do mês mais conveniente para você?</Subtitle>
      <View style={styles.cal}>
        <View style={styles.calHead}>
          <Pressable onPress={() => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() - 1, 1))}>
            <Text style={styles.nav}>‹</Text>
          </Pressable>
          <Text style={styles.month}>{label}</Text>
          <Pressable onPress={() => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() + 1, 1))}>
            <Text style={styles.nav}>›</Text>
          </Pressable>
        </View>
        <View style={styles.week}>
          {WEEKDAYS.map((item, index) => (
            <Text key={`${item}-${index}`} style={styles.wd}>{item}</Text>
          ))}
        </View>
        <View style={styles.grid}>
          {cells.map((value, index) => (
            <Pressable
              key={index}
              style={styles.cell}
              onPress={() => value && (setDay(value), setVerifying(true))}>
              <View style={[styles.day, value === day && styles.dayOn]}>
                <Text style={[styles.dayText, value === day && styles.dayTextOn]}>{value ?? ''}</Text>
              </View>
            </Pressable>
          ))}
        </View>
      </View>
      {verifying ? (
        <View style={styles.overlay}>
          <View style={styles.sheet}>
            <View style={styles.handle} />
            <ActivityIndicator color={Colors.accent} size="large" />
            <Text style={styles.sheetTitle}>Estamos verificando sua identidade</Text>
            <Text style={styles.sheetSub}>Não feche o app durante o processo.</Text>
          </View>
        </View>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  cal: { marginTop: Space.xl },
  calHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  nav: { color: Colors.white, fontSize: 28, paddingHorizontal: 8 },
  month: { color: Colors.white, fontSize: 16, textTransform: 'lowercase' },
  week: { flexDirection: 'row', marginTop: 16 },
  wd: { flex: 1, textAlign: 'center', color: Colors.textMuted },
  grid: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 8 },
  cell: { width: '14.28%', alignItems: 'center', paddingVertical: 6 },
  day: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  dayOn: { backgroundColor: Colors.selected },
  dayText: { color: Colors.white },
  dayTextOn: { fontWeight: '800' },
  overlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: '#1C1C1E',
    borderTopLeftRadius: Radius.xl,
    borderTopRightRadius: Radius.xl,
    padding: 24,
    paddingBottom: 48,
    alignItems: 'center',
    gap: 12,
  },
  handle: { width: 40, height: 4, borderRadius: 2, backgroundColor: '#555', marginBottom: 12 },
  sheetTitle: { color: Colors.white, fontSize: 20, fontWeight: '800', textAlign: 'center' },
  sheetSub: { color: Colors.textMuted, textAlign: 'center' },
});
