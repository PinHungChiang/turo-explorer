import type { ReactNode } from 'react';
import { StyleSheet, type ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useApp } from '@/context/AppContext';

type ScreenProps = {
  children: ReactNode;
  style?: ViewStyle;
};

/** Full-screen container with safe-area insets and the themed background. */
export function Screen({ children, style }: ScreenProps) {
  const { colors } = useApp();
  return (
    <SafeAreaView
      edges={['top', 'left', 'right']}
      style={[styles.screen, { backgroundColor: colors.background }, style]}>
      {children}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
});
