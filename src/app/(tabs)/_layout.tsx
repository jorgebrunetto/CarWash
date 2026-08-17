import { Tabs } from 'expo-router';

import { FloatingTabBar } from '@/components/FloatingTabBar';

export default function TabsLayout() {
  return (
    <Tabs
      tabBar={(props) => <FloatingTabBar {...props} />}
      screenOptions={{
        headerShown: false,
        sceneStyle: { backgroundColor: '#000' },
      }}>
      <Tabs.Screen name="index" options={{ title: 'Início' }} />
      <Tabs.Screen name="invest" options={{ title: 'Investir' }} />
      <Tabs.Screen name="pay" options={{ title: 'Pagar' }} />
      <Tabs.Screen name="crypto" options={{ title: 'Cripto' }} />
      <Tabs.Screen name="points" options={{ title: 'Aurea Points' }} />
    </Tabs>
  );
}
