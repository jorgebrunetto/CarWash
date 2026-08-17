import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import type { ReactNode } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { Colors, Gradient, Radius, Space } from '@/constants/theme';

export function Screen({
  children,
  footer,
  onBack,
  scroll = false,
  padded = true,
  closeIcon = false,
}: {
  children: ReactNode;
  footer?: ReactNode;
  onBack?: () => void;
  scroll?: boolean;
  padded?: boolean;
  closeIcon?: boolean;
}) {
  const insets = useSafeAreaInsets();
  const goBack = onBack ?? (() => router.back());

  const body = scroll ? (
    <ScrollView
      contentContainerStyle={[styles.scroll, padded && styles.padded]}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}>
      {children}
    </ScrollView>
  ) : (
    <View style={[styles.body, padded && styles.padded]}>{children}</View>
  );

  return (
    <LinearGradient colors={[...Gradient]} style={styles.flex}>
      <SafeAreaView style={styles.flex} edges={['top', 'left', 'right']}>
        <KeyboardAvoidingView
          style={styles.flex}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          {onBack !== undefined ? (
            <Pressable onPress={goBack} style={[styles.back, { marginLeft: Space.lg }]} hitSlop={12}>
              <Text style={styles.backGlyph}>{closeIcon ? '×' : '‹'}</Text>
            </Pressable>
          ) : null}
          {body}
          {footer ? (
            <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 16) }]}>{footer}</View>
          ) : null}
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
}

export function Title({ children, center }: { children: ReactNode; center?: boolean }) {
  return <Text style={[styles.title, center && styles.center]}>{children}</Text>;
}

export function Subtitle({ children, center }: { children: ReactNode; center?: boolean }) {
  return <Text style={[styles.subtitle, center && styles.center]}>{children}</Text>;
}

export function PrimaryButton({
  label,
  onPress,
  disabled,
  dark,
}: {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  dark?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={[
        styles.button,
        dark && styles.buttonDark,
        disabled && styles.buttonDisabled,
      ]}>
      <Text style={[styles.buttonLabel, dark && styles.buttonLabelDark, disabled && styles.buttonLabelDisabled]}>
        {label}
      </Text>
    </Pressable>
  );
}

export function SecondaryButton({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={styles.secondary}>
      <Text style={styles.secondaryLabel}>{label}</Text>
    </Pressable>
  );
}

export function Field({
  children,
  style,
}: {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  return <View style={[styles.field, style]}>{children}</View>;
}

export function Card({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  body: { flex: 1 },
  padded: { paddingHorizontal: Space.lg },
  scroll: { paddingBottom: Space.xl, gap: Space.md },
  back: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.08)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Space.md,
  },
  backGlyph: { color: Colors.white, fontSize: 28, marginTop: -2, fontWeight: '300' },
  center: { textAlign: 'center' },
  title: {
    color: Colors.white,
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: -0.6,
    lineHeight: 38,
  },
  subtitle: {
    color: Colors.textSecondary,
    fontSize: 16,
    lineHeight: 22,
    marginTop: 8,
  },
  footer: {
    paddingHorizontal: Space.lg,
    gap: 10,
    paddingTop: 8,
  },
  button: {
    height: 56,
    borderRadius: Radius.pill,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonDark: {
    backgroundColor: Colors.cardElevated,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  buttonDisabled: {
    backgroundColor: Colors.disabled,
  },
  buttonLabel: {
    color: Colors.black,
    fontSize: 17,
    fontWeight: '700',
  },
  buttonLabelDark: { color: Colors.white },
  buttonLabelDisabled: { color: Colors.disabledText },
  secondary: {
    height: 56,
    borderRadius: Radius.pill,
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryLabel: {
    color: Colors.white,
    fontSize: 17,
    fontWeight: '600',
  },
  field: {
    backgroundColor: Colors.input,
    borderRadius: Radius.lg,
    minHeight: 56,
    paddingHorizontal: 16,
    justifyContent: 'center',
  },
  card: {
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    padding: 16,
  },
});
