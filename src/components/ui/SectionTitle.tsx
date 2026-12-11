import type { ReactNode } from 'react';
import { StyleSheet, Text } from 'react-native';

import { useApp } from '@/context/AppContext';

type SectionTitleProps = {
  children: ReactNode;
};

/** Heading for a content section within a screen. */
export function SectionTitle({ children }: SectionTitleProps) {
  const { colors } = useApp();
  return (
    <Text style={[styles.sectionTitle, { color: colors.text }]}>{children}</Text>
  );
}

const styles = StyleSheet.create({
  sectionTitle: {
    fontSize: 21,
    fontWeight: '700',
    marginBottom: 16,
  },
});
