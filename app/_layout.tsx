import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ScanProvider } from '../src/context/ScanContext';
import { colors } from '../src/constants/theme';

export default function RootLayout() {
  return (
    <ScanProvider>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: colors.accent,
          headerTitleStyle: { fontWeight: '600', color: colors.textPrimary },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="scan"
          options={{ title: 'Scan Food', presentation: 'modal' }}
        />
        <Stack.Screen
          name="scan-result"
          options={{ title: 'Scan Result', headerBackTitle: 'Back' }}
        />
        <Stack.Screen
          name="meal/[id]"
          options={{ title: 'Meal Details', headerBackTitle: 'Back' }}
        />
      </Stack>
    </ScanProvider>
  );
}
