import { router } from 'expo-router';
import { useState } from 'react';
import {
  FlatList,
  Pressable,
  Share,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';

import { FavoriteVehicleCard } from '@/components/FavoriteVehicleCard';
import { EmptyState, Icon, Screen } from '@/components/ui';
import { useApp } from '@/context/AppContext';
import { vehicles } from '@/data/vehicles';

/** Favorites tab: the saved Calgary vehicle list. */
export default function FavoritesScreen() {
  const { favorites, colors } = useApp();
  const { width } = useWindowDimensions();
  const [settings, setSettings] = useState(false);
  const [notice, setNotice] = useState('');

  const saved = vehicles.filter((vehicle) => favorites.includes(vehicle.id));

  const shareFavorites = () => {
    Share.share({
      message: 'My Calgary favorite cars in the Turo Explorer classroom demo.',
    }).catch(() => setNotice('Sharing is unavailable on this device.'));
  };

  const addTripDates = () => {
    if (saved[0]) {
      router.push({
        pathname: '/checkout/[vehicleId]',
        params: { vehicleId: saved[0].id },
      });
    } else {
      setNotice('Save a vehicle first to choose trip dates.');
    }
  };

  const header = (
    <>
      <View style={styles.toolbar}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Back to search"
          onPress={() => router.navigate('/')}
          style={[styles.circle, { backgroundColor: colors.surface }]}>
          <Icon name="arrow-back" size={26} />
        </Pressable>
        <View style={[styles.actions, { backgroundColor: colors.surface }]}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Share favorites"
            onPress={shareFavorites}
            style={styles.action}>
            <Icon name="share-outline" size={26} />
          </Pressable>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Favorite list settings"
            onPress={() => setSettings((value) => !value)}
            style={styles.action}>
            <Icon name="settings-outline" size={26} />
          </Pressable>
        </View>
      </View>

      <Text style={[styles.title, { color: colors.text }]}>Calgary</Text>
      <Text style={[styles.count, { color: colors.text }]}>
        {saved.length} {saved.length === 1 ? 'vehicle' : 'vehicles'}
      </Text>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Add trip dates"
        onPress={addTripDates}
        style={[
          styles.dates,
          { borderColor: colors.border, backgroundColor: colors.surface },
        ]}>
        <Icon name="calendar-outline" size={21} />
        <Text style={[styles.datesLabel, { color: colors.text }]}>
          Add trip dates
        </Text>
      </Pressable>

      {settings ? (
        <View style={styles.settings}>
          <Text style={{ color: colors.muted }}>
            Tap a car’s heart to remove it from this list.
          </Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Close settings"
            onPress={() => setSettings(false)}>
            <Icon name="close-outline" />
          </Pressable>
        </View>
      ) : null}

      {notice ? (
        <Text style={[styles.notice, { color: colors.muted }]}>{notice}</Text>
      ) : null}

      <View style={styles.headerSpacer} />
    </>
  );

  return (
    <Screen>
      <FlatList
        data={saved}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.content}
        ListHeaderComponent={header}
        renderItem={({ item }) => (
          <FavoriteVehicleCard vehicle={item} width={width} />
        )}
        ListEmptyComponent={
          <EmptyState
            icon="heart-outline"
            title="Your favorites start here"
            message="Tap a heart on a car to save it for later."
            action="Explore cars"
            onPress={() => router.navigate('/')}
          />
        }
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 14,
    paddingBottom: 115,
  },
  toolbar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 10,
    marginBottom: 25,
  },
  circle: {
    padding: 11,
    borderRadius: 30,
  },
  actions: {
    flexDirection: 'row',
    borderRadius: 30,
  },
  action: {
    padding: 11,
  },
  title: {
    fontSize: 33,
    fontWeight: '800',
    letterSpacing: -0.6,
  },
  count: {
    fontSize: 17,
    marginTop: 8,
  },
  dates: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 10,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 11,
    paddingVertical: 8,
    marginTop: 7,
  },
  datesLabel: {
    fontSize: 17,
    fontWeight: '600',
  },
  settings: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
    marginTop: 15,
  },
  notice: {
    marginTop: 12,
  },
  headerSpacer: {
    height: 23,
  },
});
