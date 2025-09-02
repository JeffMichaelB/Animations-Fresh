import '../global.css';
import { Stack } from 'expo-router';
import React from 'react';
import { Platform } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import ErrorBoundary from '../components/ErrorBoundary';
import ToastProvider from '../components/ToastProvider';
import useThemeColors from '../contexts/ThemeColors';
import { ThemeProvider } from '../contexts/ThemeContext';

export default function RootLayout() {
  const colors = useThemeColors();
  return (
    <GestureHandlerRootView
      className={`bg-background  ${Platform.OS === 'ios' ? 'pb-0 ' : ''}`}
      style={{ flex: 1 }}
    >
      <ErrorBoundary>
        <ThemeProvider>
          <ToastProvider>
            <Stack
              screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.bg } }}
            />
          </ToastProvider>
        </ThemeProvider>
      </ErrorBoundary>
    </GestureHandlerRootView>
  );
}
