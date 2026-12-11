import { router } from 'expo-router';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { Icon } from '@/components/ui';
import { useApp } from '@/context/AppContext';
import type { Vehicle } from '@/types';

type FavoriteVehicleCardProps = {
  vehicle: Vehicle;
  /** Card width, used to size the photo to a 1.77 aspect ratio. */
  width: number;
};

/** Saved-vehicle card on the Favorites tab, with a remove-heart button. */
export function FavoriteVehicleCard({ vehicle, width }: FavoriteVehicleCardProps) {
  const { colors, toggleFavorite } = useApp();

  const openDetails = () =>
    router.push({
      pathname: '/vehicle/[vehicleId]',
      params: { vehicleId: vehicle.id },
    });

  return (
    <View
      style={[
        styles.card,
        { borderColor: colors.border, backgroundColor: colors.surface },
      ]}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`View ${vehicle.name}`}
        onPress={openDetails}>
        <Image
          source={vehicle.image}
          style={[styles.photo, { height: (width - 30) / 1.77 }]}
        />
        <View style={styles.body}>
          <Text style={[styles.name, { color: colors.text }]}>{vehicle.name}</Text>
          <View style={styles.rating}>
            <Text style={[styles.info, { color: colors.text }]}>
              {vehicle.year} · {vehicle.rating}
            </Text>
            <Icon name="star" size={16} color="#A89AFF" />
            <Text style={[styles.info, { color: colors.muted }]}>
              ({vehicle.trips})
            </Text>
          </View>
          <Text style={[styles.details, { color: colors.text }]}>
            View details
          </Text>
        </View>
      </Pressable>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Remove ${vehicle.name} from favorites`}
        onPress={() => toggleFavorite(vehicle.id)}
        style={[styles.heart, { backgroundColor: colors.surface }]}>
        <Icon name="heart" color="#FF4949" size={22} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: 13,
    overflow: 'hidden',
    marginBottom: 20,
  },
  photo: {
    width: '100%',
    aspectRatio: 1.77,
  },
  body: {
    padding: 14,
  },
  name: {
    fontSize: 23,
    fontWeight: '800',
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 5,
  },
  info: {
    fontSize: 17,
  },
  details: {
    fontSize: 17,
    fontWeight: '700',
    textAlign: 'right',
    marginTop: 34,
    marginBottom: 3,
  },
  heart: {
    position: 'absolute',
    right: 7,
    top: 7,
    padding: 8,
    borderRadius: 10,
  },
});
