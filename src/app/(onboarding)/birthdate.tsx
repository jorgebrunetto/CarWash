import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { NumericKeypad } from '@/components/Keypad';
import { Field, PrimaryButton, Screen, Title } from '@/components/ui';
import { Colors, Space } from '@/constants/theme';
import { useBank } from '@/context/BankContext';

function isAdult(day: string, month: string, year: string) {
  if (day.length < 2 || month.length < 2 || year.length < 4) return false;
  const birth = new Date(Number(year), Number(month) - 1, Number(day));
  if (Number.isNaN(birth.getTime())) return false;
  const now = new Date();
  const age = now.getFullYear() - birth.getFullYear();
  const hadBirthday =
    now.getMonth() > birth.getMonth() ||
    (now.getMonth() === birth.getMonth() && now.getDate() >= birth.getDate());
  return age > 18 || (age === 18 && hadBirthday);
}

export default function BirthdateScreen() {
  const { state, update } = useBank();
  const [day, setDay] = useState(state.birthDay);
  const [month, setMonth] = useState(state.birthMonth);
  const [year, setYear] = useState(state.birthYear);
  const [focus, setFocus] = useState<'day' | 'month' | 'year'>('day');

  const onDigit = (digit: string) => {
    if (focus === 'day') {
      const next = (day + digit).slice(0, 2);
      setDay(next);
      if (next.length === 2) setFocus('month');
    } else if (focus === 'month') {
      const next = (month + digit).slice(0, 2);
      setMonth(next);
      if (next.length === 2) setFocus('year');
    } else {
      setYear((value) => (value + digit).slice(0, 4));
    }
  };

  const onBackspace = () => {
    if (focus === 'year' && year) {
      setYear((value) => value.slice(0, -1));
      return;
    }
    if (focus === 'year') {
      setFocus('month');
      return;
    }
    if (focus === 'month' && month) {
      setMonth((value) => value.slice(0, -1));
      return;
    }
    if (focus === 'month') {
      setFocus('day');
      return;
    }
    setDay((value) => value.slice(0, -1));
  };

  const valid = isAdult(day, month, year);

  return (
    <Screen
      footer={
        <PrimaryButton
          label="Continuar"
          disabled={!valid}
          onPress={() => {
            update({ birthDay: day, birthMonth: month, birthYear: year });
            router.push('/(onboarding)/nationality');
          }}
        />
      }>
      <Title>Data de nascimento</Title>
      <View style={styles.row}>
        {[
          { key: 'day', label: 'Dia', value: day },
          { key: 'month', label: 'Mês', value: month },
          { key: 'year', label: 'Ano', value: year },
        ].map((item) => (
          <Field key={item.key} style={styles.box}>
            <Text style={styles.label}>{item.label}</Text>
            <Text style={styles.value}>
              {item.value}
              {focus === item.key ? '|' : ''}
            </Text>
          </Field>
        ))}
      </View>
      <View style={styles.flex} />
      <NumericKeypad onDigit={onDigit} onBackspace={onBackspace} showLetters />
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 10, marginTop: Space.xl },
  box: { flex: 1, minHeight: 72, justifyContent: 'flex-start', paddingVertical: 10 },
  label: { color: Colors.textMuted, fontSize: 12 },
  value: { color: Colors.white, fontSize: 22, marginTop: 6 },
  flex: { flex: 1 },
});
