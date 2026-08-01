import React from 'react';
import {StatusBar} from 'react-native';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {NavigationContainer} from '@react-navigation/native';
import {QueryClient, QueryClientProvider} from '@tanstack/react-query';
import {ThemeProvider, useTheme} from '@shared/theme';
import {colors} from '@shared/theme';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {staleTime: 1000 * 60 * 5, retry: 2},
  },
});

const linking = {
  prefixes: ['vendora://', 'https://vendora.app'],
  config: {
    screens: {
      Main: {
        screens: {
          HomeTab: {
            screens: {
              ProductDetails: 'product/:productId',
              VendorStore: 'vendor/:vendorId',
            },
          },
          OrdersTab: {
            screens: {
              OrderDetails: 'order/:orderId',
            },
          },
        },
      },
    },
  },
};

function NavigationThemeWrapper({children}: {children: React.ReactNode}) {
  const {theme, isDark} = useTheme();

  const navTheme = {
    dark: isDark,
    colors: {
      primary: theme.colors.primary,
      background: theme.colors.background,
      card: theme.colors.surface,
      text: theme.colors.text,
      border: theme.colors.border,
      notification: colors.accent[500],
    },
    fonts: {
      regular: {fontFamily: 'System', fontWeight: '400' as const},
      medium: {fontFamily: 'System', fontWeight: '500' as const},
      bold: {fontFamily: 'System', fontWeight: '700' as const},
      heavy: {fontFamily: 'System', fontWeight: '800' as const},
    },
  };

  return (
    <>
      <StatusBar
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor={theme.colors.background}
      />
      <NavigationContainer linking={linking as any} theme={navTheme}>
        {children}
      </NavigationContainer>
    </>
  );
}

export default function AppProviders({children}: {children: React.ReactNode}) {
  return (
    <GestureHandlerRootView style={{flex: 1}}>
      <SafeAreaProvider>
        <QueryClientProvider client={queryClient}>
          <ThemeProvider>
            <NavigationThemeWrapper>{children}</NavigationThemeWrapper>
          </ThemeProvider>
        </QueryClientProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
