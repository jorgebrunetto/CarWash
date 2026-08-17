import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { Field, PrimaryButton, Screen, Subtitle, Title } from '@/components/ui';
import { Colors, Radius, Space } from '@/constants/theme';
import { useBank } from '@/context/BankContext';
import { initialsFromEmail } from '@/lib/cpf';

function suggestHandles(email: string) {
  const local = email.split('@')[0]?.replace(/[^a-z0-9]/gi, '') || 'aurea';
  return [local.slice(0, 16), `${local.slice(0, 10)}88`, `${local}br`].map((item) =>
    item.toLowerCase(),
  );
}

export default function ProfileScreen() {
  const { state, update } = useBank();
  const suggestions = useMemo(() => suggestHandles(state.email), [state.email]);
  const [handle, setHandle] = useState(state.handle || suggestions[0]);
  const initials = initialsFromEmail(state.email);
  const available = handle.length >= 3 && handle.length <= 32;

  return (
    <Screen
      footer={
        <PrimaryButton
          label="Continuar"
          disabled={!available}
          onPress={() => {
            update({ handle });
            router.push('/(onboarding)/friends');
          }}
        />
      }>
      <View style={styles.top}>
        <Pressable onPress={() => router.push('/(onboarding)/friends')} style={styles.skip}>
          <Text style={styles.skipText}>Ignorar</Text>
        </Pressable>
      </View>
      <View style={styles.header}>
        <View style={styles.copy}>
          <Title>Seu perfil</Title>
          <Subtitle>
            Defina sua Aureatag e sua foto de perfil para receber pagamentos dos seus amigos
            facilmente.
          </Subtitle>
        </View>
        <View style={styles.avatar}>
          <Text style={styles.initials}>{initials}</Text>
          <View style={styles.edit}>
            <Text style={styles.editGlyph}>✎</Text>
          </View>
        </View>
      </View>
      <Text style={styles.label}>Aureatag</Text>
      <Field style={styles.field}>
        <TextInput
          value={`@${handle.replace(/^@/, '')}`}
          onChangeText={(value) => setHandle(value.replace(/[^a-z0-9]/gi, '').slice(0, 32))}
          autoCapitalize="none"
          style={styles.input}
        />
      </Field>
      <View style={styles.meta}>
        <Text style={styles.ok}>{available ? '✓  Aureatag disponível' : 'Mínimo de 3 caracteres'}</Text>
        <Text style={styles.count}>{handle.length}/32</Text>
      </View>
      <View style={styles.chips}>
        {suggestions.map((item) => (
          <Pressable
            key={item}
            onPress={() => setHandle(item)}
            style={[styles.chip, handle === item && styles.chipOn]}>
            <Text style={[styles.chipText, handle === item && styles.chipTextOn]}>{item}</Text>
          </Pressable>
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  top: { alignItems: 'flex-end' },
  skip: {
    backgroundColor: '#24315A',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
  },
  skipText: { color: Colors.link, fontWeight: '600' },
  header: { flexDirection: 'row', gap: 12, marginTop: Space.md },
  copy: { flex: 1 },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: Colors.avatar,
    alignItems: 'center',
    justifyContent: 'center',
  },
  initials: { color: Colors.white, fontWeight: '800', fontSize: 22 },
  edit: {
    position: 'absolute',
    right: -2,
    bottom: -2,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  editGlyph: { fontSize: 12, color: Colors.black },
  label: { color: Colors.textMuted, marginTop: Space.xl, marginBottom: 8 },
  field: { borderRadius: Radius.md },
  input: { color: Colors.white, fontSize: 16, paddingVertical: 8 },
  meta: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 },
  ok: { color: Colors.success },
  count: { color: Colors.textMuted },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: Space.md },
  chip: {
    backgroundColor: Colors.cardElevated,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  chipOn: { backgroundColor: Colors.white },
  chipText: { color: Colors.white },
  chipTextOn: { color: Colors.black, fontWeight: '700' },
});
