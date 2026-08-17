import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { PrimaryButton, Screen, Subtitle, Title } from '@/components/ui';
import { PURPOSE_CATEGORIES } from '@/constants/purposes';
import { Colors, Radius, Space } from '@/constants/theme';
import { useBank } from '@/context/BankContext';

export default function PurposeScreen() {
  const { state, update } = useBank();
  const selected = new Set(state.purposes);

  const toggle = (id: string) => {
    const next = selected.has(id)
      ? state.purposes.filter((item) => item !== id)
      : [...state.purposes, id];
    update({ purposes: next });
  };

  return (
    <Screen
      scroll
      footer={
        <PrimaryButton
          label="Continuar"
          disabled={state.purposes.length === 0}
          onPress={() => router.push('/(onboarding)/profile')}
        />
      }>
      <Title>Você pretende usar a Aurea para qual finalidade?</Title>
      <Subtitle>Precisamos dessa informação por questões regulatórias e para fins de pesquisa.</Subtitle>
      {PURPOSE_CATEGORIES.map((category) => (
        <View key={category.id} style={styles.block}>
          <Text style={styles.cat}>{category.title}</Text>
          <View style={styles.wrap}>
            {category.items.map((item) => {
              const on = selected.has(item.id);
              return (
                <Pressable
                  key={item.id}
                  onPress={() => toggle(item.id)}
                  style={[styles.chip, on && styles.chipOn]}>
                  <Text style={[styles.chipText, on && styles.chipTextOn]}>
                    {item.emoji}  {item.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  block: { marginTop: Space.lg },
  cat: { color: Colors.white, fontWeight: '700', marginBottom: 10 },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    backgroundColor: Colors.cardElevated,
    borderRadius: Radius.md,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  chipOn: { backgroundColor: Colors.white },
  chipText: { color: Colors.white, fontSize: 14 },
  chipTextOn: { color: Colors.black, fontWeight: '700' },
});
