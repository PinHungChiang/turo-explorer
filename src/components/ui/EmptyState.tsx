import { StyleSheet, Text, View } from 'react-native';

import { useApp } from '@/context/AppContext';
import { Button } from './Button';
import { Icon, type IconName } from './Icon';

type EmptyStateProps = {
  icon: IconName;
  title: string;
  message: string;
  /** Optional call-to-action button label. */
  action?: string;
  onPress?: () => void;
};

/** Centered placeholder for empty lists and unavailable content. */
export function EmptyState({ icon, title, message, action, onPress }: EmptyStateProps) {
  const { colors } = useApp();
  return (
    <View style={styles.empty}>
      <View style={[styles.emptyIcon, { backgroundColor: colors.accent }]}>
        <Icon name={icon} size={36} color={colors.primary} />
      </View>
      <Text style={[styles.emptyTitle, { color: colors.text }]}>{title}</Text>
      <Text style={[styles.emptyMessage, { color: colors.muted }]}>{message}</Text>
      {action && onPress ? <Button title={action} onPress={onPress} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  empty: {
    padding: 30,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
  },
  emptyIcon: {
    width: 84,
    height: 84,
    borderRadius: 42,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyTitle: {
    fontSize: 23,
    fontWeight: '700',
    textAlign: 'center',
  },
  emptyMessage: {
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'center',
    marginBottom: 8,
  },
});
