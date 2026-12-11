import { StyleSheet, Text, View } from 'react-native';

import { Icon, type IconName } from '@/components/ui';
import { useApp } from '@/context/AppContext';

type SpecChipProps = {
  icon: IconName;
  label: string;
};

/** Small icon + label chip used for vehicle specs on the details screen. */
export function SpecChip({ icon, label }: SpecChipProps) {
  const { colors } = useApp();
  return (
    <View style={[styles.spec, { backgroundColor: colors.surface }]}>
      <Icon name={icon} size={19} />
      <Text style={[styles.label, { color: colors.text }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  spec: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 8,
    paddingVertical: 8,
    borderRadius: 4,
  },
  label: {
    fontSize: 16,
  },
});
