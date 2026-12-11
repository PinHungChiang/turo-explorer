import { StyleSheet, Text, View } from 'react-native';

import { useApp } from '@/context/AppContext';

export type Message = {
  id: string;
  text: string;
  outgoing: boolean;
};

type MessageBubbleProps = {
  message: Message;
};

/** One chat bubble in the demo Inbox conversation. */
export function MessageBubble({ message }: MessageBubbleProps) {
  const { colors } = useApp();
  return (
    <View
      style={[
        styles.bubble,
        {
          backgroundColor: message.outgoing ? colors.primary : colors.surface,
          alignSelf: message.outgoing ? 'flex-end' : 'flex-start',
        },
      ]}>
      <Text
        style={[
          styles.text,
          { color: message.outgoing ? colors.onPrimary : colors.text },
        ]}>
        {message.text}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  bubble: {
    padding: 15,
    borderRadius: 15,
    maxWidth: '85%',
  },
  text: {
    lineHeight: 22,
  },
});
