import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { useApp } from '@/context/AppContext';

type HeadingProps = {
  children: ReactNode;
  subtitle?: string;
};

/** Large screen title with an optional muted subtitle. */
export function Heading({ children, subtitle }: HeadingProps) {
  const { colors } = useApp();
  return (
    <View style={styles.heading}>
      <Text style={[styles.title, { color: colors.text }]}>{children}</Text>
      {subtitle ? (
        <Text style={[styles.subtitle, { color: colors.muted }]}>{subtitle}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  heading: {
    paddingHorizontal: 24,
    paddingTop: 18,
    paddingBottom: 20,
  },
  title: {
    fontSize: 30,
    fontWeight: '800',
    letterSpacing: -0.8,
  },
  subtitle: {
    fontSize: 15,
    lineHeight: 22,
    marginTop: 6,
  },
});
