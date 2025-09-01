import { useThemeColors } from 'app/contexts/ThemeColors';
import { TabButton } from 'components/TabButton';
import { Tabs, TabList, TabTrigger, TabSlot } from 'expo-router/ui';
import { View } from 'react-native';
import React from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import ActionTab from '@/components/ActionTab';

export default function Layout() {
  const colors = useThemeColors();
  const insets = useSafeAreaInsets();
  return (
    <Tabs>
      <TabSlot />
      <TabList
        style={{
          alignItems: 'center',
          backgroundColor: colors.secondary,
          borderTopColor: colors.border,
          borderTopWidth: 1,
          paddingBottom: insets.bottom,
        }}
      >
        {/* Scan Tab */}
        <TabTrigger
          name="index"
          href="/"
          asChild
        >
          <TabButton labelAnimated={true} icon="Scan">Scan</TabButton>
        </TabTrigger>

        {/* History Tab */}
        <TabTrigger
          name="history"
          href="/history"
          asChild
        >
          <TabButton labelAnimated={true} icon="History">History</TabButton>
        </TabTrigger>

        <View className='w-1/5 items-center justify-center'>
          <ActionTab />
        </View>

        {/* Top Picks Tab */}
        <TabTrigger
          name="top-picks"
          href="/top-picks"
          asChild
        >
          <TabButton labelAnimated={true} icon="Star">Top Picks</TabButton>
        </TabTrigger>

        {/* Insights Tab */}
        <TabTrigger
          name="insights"
          href="/insights"
          asChild
        >
          <TabButton labelAnimated={true} icon="BarChart3">Insights</TabButton>
        </TabTrigger>


      </TabList>
    </Tabs>
  );
}
