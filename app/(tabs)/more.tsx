import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button, Heading, Icon, Screen, SectionTitle } from '@/components/ui';
import { useApp } from '@/context/AppContext';

type StatItemProps = {
  value: number;
  label: string;
};

/** One count in the favorites/trips stats row. */
function StatItem({ value, label }: StatItemProps) {
  const { colors } = useApp();
  return (
    <View style={styles.stat}>
      <Text style={[styles.number, { color: colors.text }]}>{value}</Text>
      <Text style={{ color: colors.muted }}>{label}</Text>
    </View>
  );
}

/**
 * More tab: demo profile with editing and validation, saved counts,
 * and the light/dark theme toggle.
 */
export default function MoreScreen() {
  const {
    colors,
    dark,
    toggleTheme,
    profile,
    updateProfile,
    favorites,
    bookings,
    storageError,
  } = useApp();
  const insets = useSafeAreaInsets();

  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(profile.name);
  const [email, setEmail] = useState(profile.email);
  const [message, setMessage] = useState('');

  const startEditing = () => {
    setName(profile.name);
    setEmail(profile.email);
    setEditing(true);
    setMessage('');
  };

  const cancelEditing = () => {
    setEditing(false);
    setMessage('');
  };

  const saveProfile = () => {
    const emailIsValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!name.trim() || !emailIsValid) {
      setMessage('Enter a name and a valid email address.');
      return;
    }
    updateProfile({ name: name.trim(), email: email.trim() });
    setEditing(false);
    setMessage('Profile saved.');
  };

  return (
    <Screen>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{
            paddingBottom: Math.max(insets.bottom, 20) + 100,
          }}>
          <Heading subtitle="A little about you.">More</Heading>

          <View style={styles.content}>
            {/* Profile summary */}
            <View style={styles.person}>
              <View style={[styles.avatar, { backgroundColor: colors.accent }]}>
                <Text style={[styles.avatarLetter, { color: colors.primary }]}>
                  {profile.name.charAt(0).toUpperCase()}
                </Text>
              </View>
              <Text style={[styles.name, { color: colors.text }]}>
                {profile.name}
              </Text>
              <Text style={{ color: colors.muted }}>{profile.email}</Text>
              <Text style={[styles.role, { color: colors.primary }]}>
                Demo traveler
              </Text>
            </View>

            <View style={[styles.stats, { backgroundColor: colors.surface }]}>
              <StatItem value={favorites.length} label="Favorites" />
              <StatItem value={bookings.length} label="Trips" />
            </View>

            {/* Profile editor */}
            {editing ? (
              <View style={styles.editor}>
                <Text style={{ color: colors.text }}>Name</Text>
                <TextInput
                  accessibilityLabel="Profile name"
                  value={name}
                  onChangeText={setName}
                  maxLength={40}
                  style={[
                    styles.input,
                    { color: colors.text, borderColor: colors.border },
                  ]}
                />
                <Text style={{ color: colors.text }}>Email</Text>
                <TextInput
                  accessibilityLabel="Profile email"
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  maxLength={100}
                  style={[
                    styles.input,
                    { color: colors.text, borderColor: colors.border },
                  ]}
                />
                <Button title="Save profile" onPress={saveProfile} />
                <Button
                  title="Cancel editing"
                  secondary
                  onPress={cancelEditing}
                />
              </View>
            ) : (
              <Button title="Edit profile" secondary onPress={startEditing} />
            )}

            {message ? (
              <Text
                accessibilityRole="alert"
                style={[styles.message, { color: colors.text }]}>
                {message}
              </Text>
            ) : null}

            {/* Preferences */}
            <View style={styles.preferences}>
              <SectionTitle>Preferences</SectionTitle>
              <View style={[styles.themeRow, { borderColor: colors.border }]}>
                <Icon name="moon-outline" />
                <Text style={[styles.themeLabel, { color: colors.text }]}>
                  Dark mode
                </Text>
                <Switch
                  accessibilityLabel="Dark mode"
                  value={dark}
                  onValueChange={toggleTheme}
                  trackColor={{ false: '#C9C4CE', true: colors.primary }}
                />
              </View>
            </View>

            <SectionTitle>About this app</SectionTitle>
            <Text style={[styles.about, { color: colors.muted }]}>
              Turo Explorer is an educational interface recreation. Cars, hosts,
              ratings and bookings are fictional. Your preferences are stored
              only on this device.
            </Text>

            {storageError ? (
              <Text
                accessibilityRole="alert"
                style={[styles.message, { color: colors.muted }]}>
                {storageError}
              </Text>
            ) : null}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 24,
  },
  person: {
    alignItems: 'center',
    paddingVertical: 12,
    marginBottom: 22,
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  avatarLetter: {
    fontSize: 35,
    fontWeight: '700',
  },
  name: {
    fontSize: 26,
    fontWeight: '800',
    marginBottom: 8,
  },
  role: {
    marginTop: 8,
    fontWeight: '600',
  },
  stats: {
    flexDirection: 'row',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
  },
  stat: {
    flex: 1,
    alignItems: 'center',
    gap: 6,
  },
  number: {
    fontSize: 27,
    fontWeight: '800',
  },
  editor: {
    gap: 10,
  },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 14,
    fontSize: 16,
  },
  message: {
    marginTop: 12,
  },
  preferences: {
    marginTop: 30,
    marginBottom: 28,
  },
  themeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    borderBottomWidth: 1,
    paddingBottom: 18,
  },
  themeLabel: {
    flex: 1,
    fontSize: 16,
  },
  about: {
    fontSize: 14,
    lineHeight: 23,
  },
});
