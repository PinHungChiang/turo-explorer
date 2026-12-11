import { Ionicons } from '@expo/vector-icons';
import type { ComponentProps } from 'react';
import type { ColorValue } from 'react-native';

import { useApp } from '@/context/AppContext';

/** Any valid Ionicons glyph name, e.g. "search-outline". */
export type IconName = ComponentProps<typeof Ionicons>['name'];

type IconProps = {
  name: IconName;
  size?: number;
  color?: ColorValue;
};

/** Themed Ionicons wrapper; defaults to the current text colour. */
export function Icon({ name, size = 22, color }: IconProps) {
  const { colors } = useApp();
  return (
    <Ionicons
      accessible={false}
      name={name}
      size={size}
      color={color ?? colors.text}
    />
  );
}
