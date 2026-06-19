import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';
import { ComprasProvider } from '@/contexts/ComprasContext';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ComprasProvider>
      <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
        <Stack>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="cadastrar" options={{ title: 'Cadastrar compra' }} />
          <Stack.Screen name="historico" options={{ title: 'Histórico' }} />
          <Stack.Screen name="detalhes" options={{ title: 'Detalhes da compra' }} />
          <Stack.Screen name="comparacao-produto" options={{ title: 'Comparação por produto' }} />
          <Stack.Screen name="comparacao-mes" options={{ title: 'Comparação por mês' }} />
          <Stack.Screen name="resumo-geral" options={{ title: 'Resumo Geral' }} />
          <Stack.Screen name="+not-found" />
        </Stack>
        <StatusBar style="auto" />
      </ThemeProvider>
    </ComprasProvider>
  );
}