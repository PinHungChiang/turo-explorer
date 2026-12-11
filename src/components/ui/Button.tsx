import { Pressable, StyleSheet, Text } from 'react-native';

import { useApp } from '@/context/AppContext';

type ButtonProps = {
  title: string;
  onPress: () => void;
  /** Renders the muted surface style instead of the primary colour. */
  secondary?: boolean;
  disabled?: boolean;
};

/** Primary call-to-action button used across checkout, trips and profile. */
export function Button({
  title,
  onPress,
  secondary = false,
  disabled = false,
}: ButtonProps) {
  const { colors } = useApp();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: secondary ? colors.surface : colors.primary,
          opacity: disabled ? 0.45 : pressed ? 0.75 : 1,
        },
      ]}>
      <Text
        style={[
          styles.buttonText,
          { color: secondary ? colors.text : colors.onPrimary },
        ]}>
        {title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '700',
  },
});
