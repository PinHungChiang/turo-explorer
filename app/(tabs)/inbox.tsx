import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { MessageBubble, type Message } from '@/components/MessageBubble';
import { Heading, Icon, Screen } from '@/components/ui';
import { useApp } from '@/context/AppContext';

const WELCOME_MESSAGE: Message = {
  id: 'welcome',
  text: 'Hi! Let me know if you have any questions about your demo trip.',
  outgoing: false,
};

/**
 * Inbox tab: a local demo conversation. Messages stay on this
 * screen and are never sent to anyone.
 */
export default function InboxScreen() {
  const { colors } = useApp();
  const [messages, setMessages] = useState<Message[]>([WELCOME_MESSAGE]);
  const [draft, setDraft] = useState('');

  const send = () => {
    if (!draft.trim()) {
      return;
    }
    setMessages((current) => [
      ...current,
      { id: String(Date.now()), text: draft.trim(), outgoing: true },
    ]);
    setDraft('');
  };

  return (
    <Screen>
      <Heading subtitle="Demo conversation with Alex">Inbox</Heading>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.messages}>
          {messages.map((message) => (
            <MessageBubble key={message.id} message={message} />
          ))}
        </ScrollView>

        <Text style={[styles.disclaimer, { color: colors.muted }]}>
          Messages stay in this demo screen; they are not sent to anyone.
        </Text>

        <View style={styles.composer}>
          <TextInput
            accessibilityLabel="Demo message"
            placeholder="Write a message"
            placeholderTextColor={colors.muted}
            value={draft}
            onChangeText={setDraft}
            maxLength={500}
            style={[
              styles.input,
              { color: colors.text, backgroundColor: colors.surface },
            ]}
          />
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Send demo message"
            onPress={send}
            disabled={!draft.trim()}
            style={[
              styles.send,
              {
                backgroundColor: colors.primary,
                opacity: draft.trim() ? 1 : 0.5,
              },
            ]}>
            <Icon name="send-outline" color="white" />
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  messages: {
    padding: 18,
    gap: 14,
  },
  disclaimer: {
    fontSize: 12,
    paddingHorizontal: 18,
  },
  composer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    paddingBottom: 100,
    gap: 10,
  },
  input: {
    flex: 1,
    padding: 14,
    borderRadius: 12,
    fontSize: 16,
  },
  send: {
    padding: 14,
    borderRadius: 12,
  },
});
