import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Colors } from '@/constants/theme';

const ICONS: Record<string, string> = {
  index: 'A',
  invest: '▦',
  pay: '↔',
  crypto: '₿',
  points: '★',
};

type TabBarProps = {
  state: {
    index: number;
    routes: { key: string; name: string }[];
  };
  navigation: {
    navigate: (name: string) => void;
  };
};

export function FloatingTabBar({ state, navigation }: TabBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.wrap, { paddingBottom: Math.max(insets.bottom, 10) }]} pointerEvents="box-none">
      <View style={styles.bar}>
        {state.routes.map((route, index) => {
          const focused = state.index === index;
          const icon = ICONS[route.name] ?? '•';
          return (
            <Pressable
              key={route.key}
              onPress={() => navigation.navigate(route.name)}
              style={[styles.item, focused && styles.itemActive]}>
              <Text style={[styles.icon, focused && styles.iconActive]}>{icon}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
  },
  bar: {
    flexDirection: 'row',
    backgroundColor: Colors.tabBar,
    borderRadius: 999,
    padding: 6,
    gap: 6,
    minWidth: 280,
  },
  item: {
    width: 52,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemActive: {
    backgroundColor: Colors.tabActive,
  },
  icon: {
    color: '#9A9A9E',
    fontSize: 18,
    fontWeight: '800',
  },
  iconActive: {
    color: Colors.white,
  },
});
